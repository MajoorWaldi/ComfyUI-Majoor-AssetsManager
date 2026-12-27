"""
Dependency injection - builds services.
Simple, debug-friendly DI without framework magic.
"""

import asyncio
from pathlib import Path, PureWindowsPath

from .adapters.db.schema import migrate_schema
from .adapters.db.sqlite import Sqlite
from .adapters.tools import ExifTool, FFProbe
from .config import (
    DB_MAX_CONNECTIONS,
    DB_TIMEOUT,
    EXIFTOOL_BIN,
    EXIFTOOL_TIMEOUT,
    FFPROBE_BIN,
    FFPROBE_TIMEOUT,
    WATCHER_ENABLED,
    WATCHER_START_ON_BOOT,
    get_runtime_index_db_path,
    get_runtime_vectors_db_path,
    initialize_directories,
    is_vector_search_enabled,
)
from .data.repositories import TagsRepository
from .features.duplicates import DuplicatesService
from .features.health import HealthService
from .features.index import IndexService
from .features.index.vector_runtime import ensure_vector_runtime
from .features.index.watcher import OutputWatcher
from .features.index.watcher_scope import build_watch_paths, load_watcher_scope
from .features.metadata import MetadataService
from .features.runtime import apply_startup_settings
from .features.tags import RatingTagsSyncWorker
from .settings import AppSettings
from .shared import Result, get_logger
from .startup_logging import startup_log_info, startup_log_success

logger = get_logger(__name__)

def _resolve_db_path(db_path: str | None) -> str:
    return db_path if db_path is not None else str(get_runtime_index_db_path())


def _resolve_vectors_db_path(db_path: str) -> str:
    runtime_index_db = str(get_runtime_index_db_path())
    runtime_vectors_db = str(get_runtime_vectors_db_path())
    # On POSIX runners, pathlib.Path treats "C:/..." as a relative path.
    # Detect Windows drive paths explicitly so we can preserve correct sibling
    # path semantics in cross-platform tests and CI.
    if len(db_path) >= 3 and db_path[1] == ":" and db_path[2] in ("\\", "/"):
        win_db = PureWindowsPath(db_path)
        win_index = PureWindowsPath(runtime_index_db)
        if win_db == win_index:
            return runtime_vectors_db
        return str(win_db.with_name("vectors.sqlite"))

    try:
        resolved_db = Path(db_path).expanduser().resolve()
        resolved_index = Path(runtime_index_db).expanduser().resolve()
    except Exception as _e:
        logger.debug("_resolve_vectors_db_path: path resolution fallback for %r: %s", db_path, _e)
        resolved_db = Path(db_path)
        resolved_index = Path(runtime_index_db)

    if resolved_db == resolved_index:
        return runtime_vectors_db
    return str(resolved_db.with_name("vectors.sqlite"))


def _init_db_or_error(db_path: str) -> Result[Sqlite]:
    startup_log_info(logger, "Initializing database: %s", db_path, db_path=db_path)
    try:
        vectors_db = _resolve_vectors_db_path(db_path)
        return Result.Ok(
            Sqlite(
                db_path,
                max_connections=DB_MAX_CONNECTIONS,
                timeout=DB_TIMEOUT,
                attach={"vec": vectors_db},
            )
        )
    except Exception as exc:
        logger.error("Failed to initialize database: %s", exc)
        return Result.Err("DB_ERROR", "Failed to initialize database")


async def _migrate_db_or_error(db: Sqlite) -> Result[bool]:
    migrate_result = await migrate_schema(db)
    if not migrate_result.ok:
        logger.error(f"Schema migration failed: {migrate_result.error}")
        return Result.Err(migrate_result.code or "DB_ERROR", f"Failed to initialize database: {migrate_result.error}")

    # Phase 3.2: apply versioned, additive migrations (v17+) on top of the
    # legacy schema. Failures here are also fatal — we refuse to start with a
    # half-migrated database.
    from .adapters.db.migrations import MigrationRunner
    from .adapters.db.migrations.registry import MIGRATIONS

    runner_result = await MigrationRunner(MIGRATIONS).run(db)
    if not runner_result.ok:
        logger.error(f"Versioned migrations failed: {runner_result.error}")
        return Result.Err(
            runner_result.code or "DB_ERROR",
            f"Failed to apply versioned migrations: {runner_result.error}",
        )
    for record in runner_result.data or []:
        logger.info(
            "Applied versioned migration v%d (%s) in %d ms",
            record.version,
            record.name,
            record.duration_ms,
        )
    return Result.Ok(True)


def _init_tools_and_settings(db: Sqlite) -> tuple[ExifTool, FFProbe, AppSettings]:
    exiftool = ExifTool(bin_name=EXIFTOOL_BIN or "exiftool", timeout=EXIFTOOL_TIMEOUT)
    ffprobe = FFProbe(bin_name=FFPROBE_BIN or "ffprobe", timeout=FFPROBE_TIMEOUT)
    settings_service = AppSettings(db)
    return exiftool, ffprobe, settings_service


def _log_tool_availability(exiftool: ExifTool, ffprobe: FFProbe) -> None:
    if exiftool.is_available():
        startup_log_success(logger, "ExifTool is available")
    else:
        logger.warning("ExifTool not found - metadata extraction will be limited")
    if ffprobe.is_available():
        startup_log_success(logger, "ffprobe is available")
    else:
        logger.warning("ffprobe not found - video metadata will be limited")


def _build_services_dict(
    db: Sqlite,
    exiftool: ExifTool,
    ffprobe: FFProbe,
    metadata_service: MetadataService,
    health_service: HealthService,
    index_service: IndexService,
    settings_service: AppSettings,
) -> dict:
    services: dict = {
        "db": db,
        "exiftool": exiftool,
        "ffprobe": ffprobe,
        "metadata": metadata_service,
        "health": health_service,
        "index": index_service,
        "settings": settings_service,
        "duplicates": DuplicatesService(db),
        "tags_repo": TagsRepository(db),
    }
    # ── Vector / multimodal search (opt-in) ───────────────────────────
    if is_vector_search_enabled():
        try:
            startup_log_success(logger, "SigLIP2/X-CLIP vector search enabled (lazy init)")
        except Exception as exc:
            logger.warning("Vector search disabled: %s", exc)
    return services


async def _load_watcher_scope_or_default(db: Sqlite) -> dict[str, str]:
    try:
        return await load_watcher_scope(db)
    except Exception as exc:
        logger.debug("Falling back to default watcher scope: %s", exc)
        return {"scope": "output", "custom_root_id": ""}


async def _record_tag_drift_bootstrap_counter(db: Sqlite) -> None:
    try:
        cols = await db.aquery("PRAGMA table_info(asset_metadata)")
        if not cols.ok:
            return
        has_legacy_tags = "tags" in {str(row.get("name")) for row in (cols.data or [])}
        count = 0
        if has_legacy_tags:
            res = await db.aquery(
                "SELECT COUNT(*) AS n "
                "FROM asset_metadata m "
                "WHERE COALESCE(m.tags, '') NOT IN ('', '[]') "
                "AND NOT EXISTS (SELECT 1 FROM asset_tags at WHERE at.asset_id = m.asset_id)"
            )
            if res.ok and res.data:
                count = int(res.data[0].get("n") or 0)
        from .bootstrap_report import record_stage

        record_stage(
            "tag_drift",
            "ok" if count == 0 else "degraded",
            "degraded" if count else "none",
            f"legacy_nonempty_without_asset_tags={count}",
        )
    except Exception as exc:
        logger.debug("Tag drift bootstrap counter skipped: %s", exc)


def _attach_rating_tags_sync_worker(services: dict, exiftool: ExifTool) -> None:
    try:
        services["rating_tags_sync"] = RatingTagsSyncWorker(exiftool)
    except Exception as exc:
        logger.debug("RatingTagsSyncWorker disabled: %s", exc)


async def _attach_watcher_if_enabled(services: dict, index_service: IndexService) -> None:
    if not WATCHER_ENABLED or not WATCHER_START_ON_BOOT:
        return
    try:
        watcher = await _create_watcher(index_service)
        services["watcher"] = watcher
        startup_log_success(logger, "File watcher enabled")
    except Exception as exc:
        logger.warning("File watcher disabled: %s", exc)


async def build_services(db_path: str | None = None) -> Result[dict]:
    """
    Build all services (DI container).

    Args:
        db_path: Path to SQLite database (default: from config.INDEX_DB)

    Returns:
        Result[dict] of service instances
    """
    startup_log_info(logger, "Building services...", db_path=_resolve_db_path(db_path))
    try:
        initialize_directories()
    except Exception as exc:
        logger.error("Failed to initialize directories: %s", exc)
        return Result.Err("DB_ERROR", f"Failed to initialize directories: {exc}")

    db_path = _resolve_db_path(db_path)
    db_res = _init_db_or_error(db_path)
    if not db_res.ok:
        return Result.Err(db_res.code or "DB_ERROR", db_res.error or "Failed to initialize database")
    db = db_res.data
    if db is None:
        return Result.Err("DB_ERROR", "Failed to initialize database")

    migrate_result = await _migrate_db_or_error(db)
    if not migrate_result.ok:
        return migrate_result  # type: ignore[return-value]
    await _record_tag_drift_bootstrap_counter(db)

    exiftool, ffprobe, settings_service = _init_tools_and_settings(db)
    await apply_startup_settings(
        settings_service,
        warn=lambda message, exc: logger.warning(message, exc),
    )

    _log_tool_availability(exiftool, ffprobe)

    # Build services
    metadata_service = MetadataService(
        exiftool=exiftool,
        ffprobe=ffprobe,
        settings=settings_service,
    )

    health_service = HealthService(
        db=db,
        exiftool=exiftool,
        ffprobe=ffprobe
    )

    index_service = IndexService(
        db=db,
        metadata_service=metadata_service,
        has_tags_text_column=False
    )

    services = _build_services_dict(
        db,
        exiftool,
        ffprobe,
        metadata_service,
        health_service,
        index_service,
        settings_service,
    )
    try:
        from .features.index.native_config import configure

        configured = await configure(services)
        if not configured.ok:
            logger.warning("AI settings unavailable: %s", configured.error)
    except Exception as exc:
        logger.warning("AI initialization skipped: %s", exc)
    if callable(getattr(index_service, "set_vector_services_resolver", None)):
        index_service.set_vector_services_resolver(
            lambda: ensure_vector_runtime(
                services,
                logger=logger,
                reason="automatic-indexing",
            )
        )
    services["watcher_scope"] = await _load_watcher_scope_or_default(db)
    services["watcher_scope_by_user"] = {}
    services["watcher_scope_active_user_id"] = ""
    _attach_rating_tags_sync_worker(services, exiftool)
    await _attach_watcher_if_enabled(services, index_service)

    startup_log_success(logger, "All services initialized")
    return Result.Ok(services)


async def _create_watcher(index_service: IndexService) -> OutputWatcher:
    """Create and start the file watcher for output directories."""

    async def index_callback(
        filepaths: list,
        base_dir: str,
        source: str | None = None,
        root_id: str | None = None,
    ) -> None:
        """Called by watcher when files are ready to index."""
        if not filepaths:
            return
        # Mirror the same recent-generated guard used in scan_watcher._build_watcher_callbacks
        # so the startup watcher also skips files that ComfyUI just generated (BUG-02).
        try:
            from .features.index.watcher import _RECENT_GENERATED, is_recent_generated
            if _RECENT_GENERATED:
                await asyncio.sleep(0.2)
            filepaths = [f for f in filepaths if f and not is_recent_generated(f)]
        except Exception as exc:
            logger.debug("Recent-generated filter failed, indexing all files: %s", exc)
        if not filepaths:
            return
        paths = [Path(f) for f in filepaths if f]
        if paths:
            await index_service.index_paths(
                paths=paths,
                base_dir=base_dir,
                incremental=True,
                source=source or "watcher",
                root_id=root_id,
            )

    async def remove_callback(
        filepaths: list,
        _base_dir: str,
        _source: str | None = None,
        _root_id: str | None = None,
    ) -> None:
        if not filepaths:
            return
        for fp in filepaths:
            try:
                await index_service.remove_file(str(fp))
            except Exception as exc:
                logger.debug("Watcher remove callback failed for %s: %s", fp, exc)
                continue

    async def move_callback(
        moves: list,
        _base_dir: str,
        _source: str | None = None,
        _root_id: str | None = None,
    ) -> None:
        if not moves:
            return
        for move in moves:
            try:
                old_fp, new_fp = move
            except Exception as exc:
                logger.debug("Watcher move payload invalid (%r): %s", move, exc)
                continue
            try:
                res = await index_service.rename_file(str(old_fp), str(new_fp))
                if not res.ok:
                    await index_service.remove_file(str(old_fp))
                    await index_service.index_paths(
                        paths=[Path(str(new_fp))],
                        base_dir=str(_base_dir),
                        incremental=True,
                        source=_source or "watcher",
                        root_id=_root_id,
                    )
            except Exception as exc:
                logger.debug("Watcher move callback failed (%s -> %s): %s", old_fp, new_fp, exc)
                continue

    from .routes.handlers.scan_watcher import build_sidecar_reindex_callback

    watcher = OutputWatcher(
        index_callback,
        remove_callback=remove_callback,
        move_callback=move_callback,
        reindex_callback=build_sidecar_reindex_callback(index_service),
    )

    # Collect directories to watch
    try:
        scope_cfg = await load_watcher_scope(index_service.db)
    except Exception as exc:
        logger.debug("Failed to load watcher scope; using defaults: %s", exc)
        scope_cfg = {"scope": "output", "custom_root_id": ""}

    scope = str((scope_cfg or {}).get("scope") or "output")
    custom_root_id = (scope_cfg or {}).get("custom_root_id")
    watch_paths = build_watch_paths(scope, custom_root_id)

    if watch_paths:
        loop = asyncio.get_running_loop()
        await watcher.start(watch_paths, loop)

    return watcher
