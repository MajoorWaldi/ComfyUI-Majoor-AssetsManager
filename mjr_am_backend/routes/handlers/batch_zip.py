"""
Batch ZIP builder for drag-out (AssetsManager -> OS).

Used by the frontend to support multi-selection drag-out via "DownloadURL".
"""

from __future__ import annotations

import asyncio
import os
import re
import shutil
import stat
import tempfile
import threading
import time
import uuid
import zipfile
from collections import OrderedDict
from pathlib import Path
from typing import Any

from aiohttp import web
from mjr_am_backend.adapters.comfy_core import get_input_directory
from mjr_am_backend.config import OUTPUT_ROOT_PATH
from mjr_am_backend.custom_roots import resolve_custom_root
from mjr_am_backend.features.assets.download_service import (
    STRIP_SUPPORTED_EXTS,
    strip_png_comfyui_chunks,
    strip_tags_for_ext,
)
from mjr_am_backend.path_utils import is_library_media
from mjr_am_backend.routes.core.paths import _is_within_root, _safe_rel_path
from mjr_am_backend.routes.core.request_json import _read_json
from mjr_am_backend.routes.core.response import _json_response
from mjr_am_backend.routes.core.security import (
    _check_rate_limit,
    _csrf_error,
    _require_write_access,
)
from mjr_am_backend.routes.core.services import _require_services
from mjr_am_backend.shared import Result, get_logger, sanitize_error_message
from mjr_am_shared.runtime_env import get_env

logger = get_logger(__name__)

_BATCH_DIR = Path(
    get_env("MAJOOR_BATCH_ZIP_DIR") or str(OUTPUT_ROOT_PATH / "_mjr_batch_zips")
)
_BATCH_LOCK = threading.Lock()
_BATCH_CACHE: dict[str, dict[str, Any]] = {}
_TOKEN_LOCKS: OrderedDict[str, threading.Lock] = OrderedDict()
_TOKEN_LOCKS_LOCK = threading.Lock()
_CLEANUP_THREAD: threading.Thread | None = None
_CLEANUP_THREAD_LOCK = threading.Lock()
_CLEANUP_STOP = threading.Event()


_TOKEN_LOCKS_MAX = 200  # Hard cap to prevent unbounded memory growth


def _get_token_lock(token: str) -> threading.Lock:
    with _TOKEN_LOCKS_LOCK:
        lock = _TOKEN_LOCKS.get(token)
        if lock is None:
            # Prune stale locks not associated with active cache entries
            if len(_TOKEN_LOCKS) >= _TOKEN_LOCKS_MAX:
                stale = [k for k in _TOKEN_LOCKS if k not in _BATCH_CACHE]
                for k in stale:
                    _TOKEN_LOCKS.pop(k, None)
                # If still at capacity after pruning, evict oldest entry
                if len(_TOKEN_LOCKS) >= _TOKEN_LOCKS_MAX:
                    try:
                        _TOKEN_LOCKS.popitem(last=False)
                    except KeyError:
                        pass
            lock = threading.Lock()
            _TOKEN_LOCKS[token] = lock
        return lock


def _release_token_lock(token: str) -> None:
    with _TOKEN_LOCKS_LOCK:
        if token in _TOKEN_LOCKS:
            _TOKEN_LOCKS.pop(token, None)

_DEFAULT_BATCH_TTL_SECONDS = 300  # 5 minutes
_DEFAULT_BATCH_MAX = 50
_DEFAULT_MAX_ITEMS = 1000
_DEFAULT_BUILD_TIMEOUT_S = 120.0
_DEFAULT_ZIP_COPY_CHUNK_BYTES = 1024 * 1024  # 1MB

_TOKEN_MAX_LEN = 200
_TOKEN_MIN_LEN = 32
_ZIP_NAME_MAX_LEN = 255
_MAX_REQUEST_BYTES = 5 * 1024 * 1024
_MAX_ZIP_BYTES = 5 * 1024 * 1024 * 1024  # 5 GB

class _ZipSizeLimitExceeded(Exception):
    pass


_RATE_LIMIT_MAX_REQUESTS = 30
_RATE_LIMIT_WINDOW_SECONDS = 60

def _env_int(name: str, default: int, *, minimum: int | None = None) -> int:
    try:
        value = int(get_env(name, str(default)))
    except Exception:
        value = default
    if minimum is not None:
        value = max(minimum, value)
    return value


def _env_float(name: str, default: float, *, minimum: float | None = None) -> float:
    try:
        value = float(get_env(name, str(default)))
    except Exception:
        value = default
    if minimum is not None:
        value = max(minimum, value)
    return value


_BATCH_TTL_SECONDS = _env_int("MAJOOR_BATCH_ZIP_TTL_SECONDS", _DEFAULT_BATCH_TTL_SECONDS, minimum=1)
_BATCH_MAX = _env_int("MAJOOR_BATCH_ZIP_MAX", _DEFAULT_BATCH_MAX, minimum=1)
_MAX_ITEMS = _env_int("MAJOOR_MAX_BATCH_SIZE", _DEFAULT_MAX_ITEMS, minimum=1)
_BUILD_TIMEOUT_S = _env_float("MAJOOR_BATCH_ZIP_BUILD_TIMEOUT_S", _DEFAULT_BUILD_TIMEOUT_S, minimum=1.0)
_ZIP_COPY_CHUNK_BYTES = _env_int("MAJOOR_BATCH_ZIP_CHUNK_BYTES", _DEFAULT_ZIP_COPY_CHUNK_BYTES, minimum=16 * 1024)


def _cleanup_interval_seconds() -> float:
    return max(30.0, min(float(_BATCH_TTL_SECONDS), 300.0))


def _run_cleanup_loop() -> None:
    interval = _cleanup_interval_seconds()
    consecutive_errors = 0
    while True:
        wait_seconds = min(interval * (2 ** min(consecutive_errors, 6)), 120.0)
        if _CLEANUP_STOP.wait(timeout=wait_seconds):
            break
        try:
            _cleanup_batch_zips()
            consecutive_errors = 0
        except Exception as exc:
            consecutive_errors += 1
            logger.warning(
                "Batch ZIP cleanup failed (attempt %s): %s",
                consecutive_errors,
                exc,
                exc_info=True,
            )
            _log_orphaned_batch_zips()


def _log_orphaned_batch_zips() -> None:
    try:
        if not _BATCH_DIR.is_dir():
            return
        orphaned = _orphaned_batch_zip_names()
        if orphaned:
            logger.warning(
                "Found %s orphaned batch zip file(s) during cleanup error: %s",
                len(orphaned),
                ", ".join(orphaned[:10]),
            )
    except Exception:
        logger.debug("_log_orphaned_batch_zips: suppressed exception", exc_info=True)


def _orphaned_batch_zip_names() -> list[str]:
    cached_paths = {
        (path.name if path is not None and isinstance(path, Path) else "")
        for entry in _BATCH_CACHE.values()
        for path in [entry.get("path")]
    }
    return [
        p.name
        for p in _BATCH_DIR.glob(".mjr_batch_*.zip")
        if p.name not in cached_paths
    ]


def _ensure_cleanup_thread() -> None:
    global _CLEANUP_THREAD
    with _CLEANUP_THREAD_LOCK:
        if _CLEANUP_THREAD and _CLEANUP_THREAD.is_alive():
            return
        _CLEANUP_STOP.clear()
        _CLEANUP_THREAD = threading.Thread(
            target=_run_cleanup_loop,
            name="mjr-batch-zip-cleaner",
            daemon=True,
        )
        _CLEANUP_THREAD.start()


def stop_cleanup_thread(timeout: float = 2.0) -> None:
    global _CLEANUP_THREAD
    with _CLEANUP_THREAD_LOCK:
        _CLEANUP_STOP.set()
        thread = _CLEANUP_THREAD
    if thread and thread.is_alive():
        try:
            thread.join(timeout=max(0.1, float(timeout)))
        except Exception as exc:
            logger.debug("Batch ZIP cleanup thread join interrupted: %s", exc)
    with _CLEANUP_THREAD_LOCK:
        if _CLEANUP_THREAD is thread and (thread is None or not thread.is_alive()):
            _CLEANUP_THREAD = None


def _sanitize_token(token: Any) -> str:
    raw = str(token or "").strip()
    if not raw:
        return ""
    if len(raw) > _TOKEN_MAX_LEN:
        return ""
    allowed = []
    for ch in raw:
        if ch.isalnum() or ch in ("_", "-"):
            allowed.append(ch)
    out = "".join(allowed)
    if not out:
        return ""
    # Prevent trivially-guessable tokens (very short / enumerable).
    if len(out) < _TOKEN_MIN_LEN:
        return ""
    return out


def _cleanup_batch_zips() -> None:
    now = time.time()
    with _BATCH_LOCK:
        _cleanup_stale_batch_entries(now)
        _cleanup_batch_cache_cap()


def _get_batch_entry(token: str) -> dict[str, Any] | None:
    with _BATCH_LOCK:
        entry = _BATCH_CACHE.get(token)
    return entry if isinstance(entry, dict) else None


async def _wait_batch_entry_ready(entry: dict[str, Any]) -> Result[bool]:
    event = entry.get("event")
    if not isinstance(event, asyncio.Event) or entry.get("ready"):
        return Result.Ok(True)
    try:
        await asyncio.wait_for(event.wait(), timeout=15.0)
        return Result.Ok(True)
    except asyncio.TimeoutError:
        return Result.Err("NOT_READY", "Zip not ready")
    except Exception:
        return Result.Err("NOT_READY", "Zip not ready")


def _batch_entry_ready_or_error(entry: dict[str, Any] | None) -> Result[dict[str, Any]]:
    if not entry or not entry.get("ready"):
        err = str((entry or {}).get("error") or "Not ready")
        return Result.Err("NOT_READY", err)
    return Result.Ok(entry)


def _batch_file_response(entry: dict[str, Any], token: str) -> web.StreamResponse:
    path = entry.get("path")
    if not isinstance(path, Path) or not path.exists():
        return _json_response(Result.Err("NOT_FOUND", "File missing"), status=404)
    name = entry.get("filename") or f"{token}.zip"
    safe_name = re.sub(r'[^\x20-\x7e]', "_", str(name)).strip()
    safe_name = safe_name.replace('"', "_").replace(";", "_")[:_ZIP_NAME_MAX_LEN]
    if not safe_name:
        safe_name = f"{token}.zip"
    headers = {"Content-Disposition": f'attachment; filename="{safe_name}"'}
    try:
        return web.FileResponse(path, headers=headers)
    except Exception as exc:
        logger.debug("FileResponse failed: %s", exc)
        return _json_response(Result.Err("IO_ERROR", "Failed to serve zip"), status=500)


def _cleanup_stale_batch_entries(now: float) -> None:
    stale: list[str] = []
    for token, entry in list(_BATCH_CACHE.items()):
        created_at = float(entry.get("created_at") or 0)
        if created_at and now - created_at > _BATCH_TTL_SECONDS:
            stale.append(token)
    for token in stale:
        entry = _BATCH_CACHE.pop(token, {})
        _release_token_lock(token)
        _delete_batch_zip_path(entry, token, "Cleaned up stale batch zip: %s")


def _cleanup_batch_cache_cap() -> None:
    if len(_BATCH_CACHE) <= _BATCH_MAX:
        return
    items = sorted(_BATCH_CACHE.items(), key=lambda kv: float(kv[1].get("created_at") or 0))
    to_drop = items[: max(0, len(items) - _BATCH_MAX)]
    for token, entry in to_drop:
        _BATCH_CACHE.pop(token, None)
        _release_token_lock(token)
        _delete_batch_zip_path(entry, token, "Cleaned up batch zip (cache cap): %s")


def _delete_batch_zip_path(entry: Any, token: str, success_log: str) -> None:
    path = entry.get("path") if isinstance(entry, dict) else None
    if not isinstance(path, Path):
        return
    try:
        if path.exists():
            path.unlink()
            logger.debug(success_log, path.name)
    except Exception as exc:
        logger.warning("Failed to cleanup batch zip %s: %s", path.name if path else token, exc)


def _resolve_item_path(item: dict[str, Any]) -> tuple[Path | None, Path | None]:
    # Older collection entries can store an absolute subfolder. Convert it only
    # against the item's authorized root; never trust an arbitrary absolute path.
    typ = str(item.get("type") or "output").lower()
    base_dir = _resolve_base_dir(item, typ)
    if base_dir is None:
        return None, None
    try:
        subfolder = Path(str(item.get("subfolder") or ""))
        if subfolder.is_absolute():
            subfolder = subfolder.resolve(strict=True).relative_to(base_dir)
            item = {**item, "subfolder": str(subfolder)}
    except (OSError, ValueError, RuntimeError):
        return None, None
    filename_rel, subfolder_rel, typ = _normalized_batch_zip_item_parts(item)
    if filename_rel is None or subfolder_rel is None:
        return None, None
    candidate = _resolve_candidate_path(base_dir, subfolder_rel, filename_rel)
    if not _is_valid_candidate_path(candidate, base_dir):
        return None, None
    return candidate, base_dir


def _normalized_batch_zip_item_parts(item: dict[str, Any]) -> tuple[Path | None, Path | None, str]:
    filename_raw = (item or {}).get("filename")
    subfolder_raw = (item or {}).get("subfolder", "") or ""
    typ = str((item or {}).get("type") or "output").lower()
    filename_rel = _safe_rel_path(str(filename_raw or ""))
    if not filename_rel or len(filename_rel.parts) != 1:
        return None, None, typ
    subfolder_rel = _safe_rel_path(str(subfolder_raw))
    if subfolder_rel is None:
        return None, None, typ
    return filename_rel, subfolder_rel, typ


def _is_valid_candidate_path(candidate: Path | None, base_dir: Path) -> bool:
    if candidate is None:
        return False
    if not is_library_media(candidate) or not candidate.is_file() or not _is_within_root(candidate, base_dir):
        return False
    return True


def _resolve_base_dir(item: dict[str, Any], typ: str) -> Path | None:
    if typ == "input":
        return _resolve_input_base_dir()
    if typ == "custom":
        return _resolve_custom_base_dir(item)
    try:
        return OUTPUT_ROOT_PATH.resolve(strict=True)
    except Exception:
        return None


def _resolve_input_base_dir() -> Path | None:
    try:
        return Path(str(get_input_directory())).resolve(strict=True)
    except Exception:
        return None


def _resolve_custom_base_dir(item: dict[str, Any]) -> Path | None:
    root_id = (item or {}).get("root_id") or (item or {}).get("rootId") or (item or {}).get("custom_root_id") or ""
    root_res = resolve_custom_root(str(root_id))
    if not root_res.ok or not isinstance(root_res.data, Path):
        return None
    try:
        return root_res.data.resolve(strict=True)
    except Exception:
        return None


def _resolve_candidate_path(base_dir: Path, subfolder_rel: Path, filename_rel: Path) -> Path | None:
    try:
        return (base_dir / subfolder_rel / filename_rel).resolve(strict=True)
    except Exception:
        return None


def register_batch_zip_routes(routes: web.RouteTableDef) -> None:
    """Register batch-zip creation and download routes."""
    _ensure_cleanup_thread()

    @routes.post("/mjr/am/batch-zip")
    async def create_batch_zip(request: web.Request) -> web.Response:
        loop = asyncio.get_running_loop()
        csrf = _csrf_error(request)
        if csrf:
            return _json_response(Result.Err("CSRF", csrf))
        auth = _require_write_access(request)
        if not auth.ok:
            return _json_response(auth)

        allowed, retry_after = _check_rate_limit(
            request,
            "batch_zip_create",
            max_requests=_RATE_LIMIT_MAX_REQUESTS,
            window_seconds=_RATE_LIMIT_WINDOW_SECONDS,
        )
        if not allowed:
            return _json_response(Result.Err("RATE_LIMITED", "Rate limit exceeded. Please wait before retrying.", retry_after=retry_after))

        # Reject oversized payloads early (before reading the body).
        try:
            cl = request.content_length
            if cl is not None and int(cl) > _MAX_REQUEST_BYTES:
                return web.Response(
                    status=413,
                    text="Request entity too large",
                    content_type="text/plain",
                )
        except (TypeError, ValueError):
            pass

        payload_res = await _read_json(request, max_bytes=_MAX_REQUEST_BYTES)
        if not payload_res.ok:
            return _json_response(payload_res)
        payload = payload_res.data or {}

        token = _sanitize_token((payload or {}).get("token"))
        items = (payload or {}).get("items") or []
        if not token:
            return _json_response(Result.Err("INVALID_INPUT", "Invalid token"))
        if not isinstance(items, list) or not items:
            return _json_response(Result.Err("INVALID_INPUT", "No items provided"))
        if len(items) > _MAX_ITEMS:
            return _json_response(Result.Err("INVALID_INPUT", f"Batch size exceeds limit ({_MAX_ITEMS})"))
        strip_metadata = str(payload.get("strip_metadata") or "").strip().lower() in {
            "1",
            "true",
            "yes",
            "on",
        } or payload.get("strip_metadata") is True

        try:
            _BATCH_DIR.mkdir(parents=True, exist_ok=True)
        except Exception as exc:
            return _json_response(
                Result.Err("IO_ERROR", sanitize_error_message(exc, "Cannot create batch directory"))
            )

        _cleanup_batch_zips()

        token_lock = _get_token_lock(token)
        zip_path = (_BATCH_DIR / f".mjr_batch_{token}.zip").resolve()
        try:
            zip_path.relative_to(_BATCH_DIR.resolve(strict=True))
        except Exception:
            return _json_response(Result.Err("INVALID_INPUT", "Invalid zip path"))

        ready_event = asyncio.Event()
        filename = f"Majoor_{'Clean_' if strip_metadata else ''}Batch_{len(items)}.zip"
        with _BATCH_LOCK:
            _BATCH_CACHE[token] = {
                "path": zip_path,
                "event": ready_event,
                "ready": False,
                "created_at": time.time(),
                "filename": filename,
            }

        exiftool = None
        if strip_metadata:
            try:
                svc, _svc_err = await _require_services()
                candidate = (svc or {}).get("exiftool") if isinstance(svc, dict) else None
                if candidate and getattr(candidate, "_available", False):
                    exiftool = candidate
            except Exception as exc:
                logger.debug("Clean batch ZIP could not initialize ExifTool: %s", exc)

        def _build_zip() -> int:
            with token_lock:
                try:
                    if zip_path.exists():
                        zip_path.unlink()
                except Exception:
                    logger.debug("_build_zip: suppressed exception", exc_info=True)

                count = 0
                cumulative_bytes = 0
                used_names = set()
                with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
                    for raw in items:
                        if not isinstance(raw, dict):
                            continue
                        target, base_dir = _resolve_item_path(raw)
                        if not target:
                            continue

                        # Flatten: never include subfolders in the ZIP. This matches drag-out UX
                        # expectations (a simple bundle of files).
                        arc_name_rel = _safe_rel_path(str(raw.get("filename") or ""))
                        if not arc_name_rel or len(arc_name_rel.parts) != 1:
                            arc_name_rel = Path(target.name)

                        arc_base = arc_name_rel.name or target.name
                        if Path(arc_base).suffix.lower() != target.suffix.lower():
                            arc_base = target.name
                        arc_base = arc_base.replace("\x00", "").replace("\r", "").replace("\n", "")
                        arc_base = arc_base.replace("/", "_").replace("\\", "_")
                        if not arc_base:
                            arc_base = target.name

                        # Avoid collisions when multiple folders contain the same filename.
                        stem = Path(arc_base).stem
                        suffix = Path(arc_base).suffix
                        if not stem and suffix:
                            stem = arc_base[: -len(suffix)] or arc_base
                        candidate = arc_base[:_ZIP_NAME_MAX_LEN]
                        if candidate in used_names:
                            n = 2
                            max_attempts = max(32, len(items) + 200)
                            attempts = 0
                            while attempts < max_attempts:
                                attempt = f"{stem} ({n}){suffix}" if suffix else f"{stem} ({n})"
                                attempt = attempt[:_ZIP_NAME_MAX_LEN]
                                if attempt not in used_names:
                                    candidate = attempt
                                    break
                                n += 1
                                attempts += 1
                            if candidate in used_names:
                                suffix_part = suffix if suffix else ""
                                candidate = f"{uuid.uuid4().hex[:12]}{suffix_part}"[:_ZIP_NAME_MAX_LEN]
                                while candidate in used_names:
                                    candidate = f"{uuid.uuid4().hex[:12]}{suffix_part}"[:_ZIP_NAME_MAX_LEN]
                        used_names.add(candidate)

                        arc = candidate
                        try:
                            file_size = target.stat().st_size
                        except Exception:
                            continue
                        if cumulative_bytes + file_size > _MAX_ZIP_BYTES:
                            raise _ZipSizeLimitExceeded()
                        try:
                            if strip_metadata:
                                ok = _zip_add_clean_file_open_handle(
                                    zf,
                                    target,
                                    arc,
                                    base_dir=base_dir,
                                    exiftool=exiftool,
                                )
                            else:
                                ok = _zip_add_file_open_handle(zf, target, arc, base_dir=base_dir)
                            if ok:
                                cumulative_bytes += file_size
                                count += 1
                        except Exception:
                            continue
                return count

        def _zipinfo_for_path(path: Path, arcname: str) -> zipfile.ZipInfo:
            try:
                st = path.stat()
                dt = time.localtime(float(getattr(st, "st_mtime", time.time())))
                date_time = (
                    int(dt[0]), int(dt[1]), int(dt[2]),
                    int(dt[3]), int(dt[4]), int(dt[5]),
                )
            except Exception:
                dt_now = time.localtime(time.time())
                date_time = (
                    int(dt_now[0]), int(dt_now[1]), int(dt_now[2]),
                    int(dt_now[3]), int(dt_now[4]), int(dt_now[5]),
                )
            zi = zipfile.ZipInfo(filename=arcname, date_time=date_time)
            zi.compress_type = zipfile.ZIP_DEFLATED
            return zi

        def _read_clean_bytes(path: Path, exiftool: Any | None) -> bytes:
            ext = path.suffix.lower()
            if ext not in STRIP_SUPPORTED_EXTS:
                return path.read_bytes()
            if ext == ".png":
                return strip_png_comfyui_chunks(path.read_bytes())
            if not exiftool:
                return path.read_bytes()

            tmp_dir = tempfile.mkdtemp(prefix="mjr_batch_clean_")
            try:
                tmp_path = Path(tmp_dir) / path.name
                shutil.copy2(str(path), str(tmp_path))
                stripped = False
                tags_to_strip = strip_tags_for_ext(ext)
                if tags_to_strip:
                    strip_result = exiftool.write(
                        str(tmp_path),
                        {tag: None for tag in tags_to_strip},
                        False,
                    )
                    stripped = bool(getattr(strip_result, "ok", False))
                if not stripped:
                    fallback_result = exiftool.write(str(tmp_path), {"all": None}, False)
                    if not getattr(fallback_result, "ok", False):
                        return path.read_bytes()
                return tmp_path.read_bytes()
            finally:
                shutil.rmtree(tmp_dir, ignore_errors=True)

        def _zip_add_clean_file_open_handle(
            zf: zipfile.ZipFile,
            path: Path,
            arcname: str,
            *,
            base_dir: Path | None = None,
            exiftool: Any | None = None,
        ) -> bool:
            try:
                if base_dir is not None:
                    current = path.resolve(strict=True)
                    if not _is_within_root(current, base_dir):
                        return False
                data = _read_clean_bytes(path, exiftool)
                arc = str(arcname or "").replace("\x00", "")[:_ZIP_NAME_MAX_LEN]
                if not arc:
                    arc = path.name[:_ZIP_NAME_MAX_LEN]
                zi = _zipinfo_for_path(path, arc)
                zi.file_size = len(data)
                zf.writestr(zi, data)
                return True
            except Exception as exc:
                logger.debug("Clean batch ZIP add failed for %s: %s", path, exc)
                return False

        def _zip_add_file_open_handle(
            zf: zipfile.ZipFile,
            path: Path,
            arcname: str,
            *,
            base_dir: Path | None = None,
        ) -> bool:
            """
            Avoid TOCTOU by opening the file once and streaming bytes into the zip entry.

            Using `ZipFile.write(path)` re-opens the file by name, which can race with
            rename/replace between checks and reads.
            """
            try:
                arc = str(arcname or "").replace("\x00", "")[:_ZIP_NAME_MAX_LEN]
                if not arc:
                    arc = path.name[:_ZIP_NAME_MAX_LEN]
            except Exception:
                arc = path.name[:_ZIP_NAME_MAX_LEN]

            try:
                with open(path, "rb") as f:
                    try:
                        st = os.fstat(f.fileno())
                    except Exception:
                        st = path.stat()
                    try:
                        if not stat.S_ISREG(int(getattr(st, "st_mode", 0) or 0)):
                            return False
                    except Exception:
                        return False
                    try:
                        if base_dir is not None:
                            current = path.resolve(strict=True)
                            if not _is_within_root(current, base_dir):
                                return False
                        path_st = path.stat()
                        if (
                            hasattr(st, "st_ino")
                            and hasattr(path_st, "st_ino")
                            and int(getattr(st, "st_ino", -1)) != int(getattr(path_st, "st_ino", -2))
                        ):
                            return False
                    except Exception:
                        return False

                    try:
                        dt = time.localtime(float(getattr(st, "st_mtime", time.time())))
                        date_time = (
                            int(dt[0]), int(dt[1]), int(dt[2]),
                            int(dt[3]), int(dt[4]), int(dt[5]),
                        )
                    except Exception:
                        dt_now = time.localtime(time.time())
                        date_time = (
                            int(dt_now[0]), int(dt_now[1]), int(dt_now[2]),
                            int(dt_now[3]), int(dt_now[4]), int(dt_now[5]),
                        )

                    zi = zipfile.ZipInfo(filename=arc, date_time=date_time)
                    zi.compress_type = zipfile.ZIP_DEFLATED
                    try:
                        zi.file_size = int(getattr(st, "st_size", 0) or 0)
                    except Exception:
                        logger.debug("_zip_add_file_open_handle: suppressed exception", exc_info=True)

                    with zf.open(zi, "w") as out:
                        while True:
                            chunk = f.read(_ZIP_COPY_CHUNK_BYTES)
                            if not chunk:
                                break
                            out.write(chunk)
                return True
            except Exception:
                return False

        ok = False
        error = None
        count = 0
        zip_size_exceeded = False
        try:
            try:
                count = await asyncio.wait_for(asyncio.to_thread(_build_zip), timeout=_BUILD_TIMEOUT_S)
            except asyncio.TimeoutError:
                count = 0
                error = "Batch zip build timed out"
            ok = count > 0
            if not ok:
                error = "No valid files to archive"
        except _ZipSizeLimitExceeded:
            zip_size_exceeded = True
            error = "Batch zip exceeds maximum allowed size"
        except Exception as exc:
            error = sanitize_error_message(exc, "Batch zip creation failed")

        with _BATCH_LOCK:
            entry = _BATCH_CACHE.get(token)
            if entry:
                entry["ready"] = ok
                entry["error"] = error
                entry["count"] = count
                cache_event = entry.get("event")
            else:
                cache_event = None
        if isinstance(cache_event, asyncio.Event):
            try:
                loop.call_soon_threadsafe(cache_event.set)
            except Exception:
                logger.debug("_zip_add_file_open_handle: suppressed exception", exc_info=True)

        if not ok:
            try:
                if zip_path.exists():
                    zip_path.unlink()
            except Exception:
                logger.debug("_zip_add_file_open_handle: suppressed exception", exc_info=True)

        if ok:
            return _json_response(Result.Ok({"token": token, "count": count, "filename": filename}))
        if zip_size_exceeded:
            return _json_response(Result.Err("ZIP_TOO_LARGE", error or "Batch zip exceeds maximum allowed size"), status=413)
        return _json_response(Result.Err("NO_VALID_FILES", error or "No valid files to archive", token=token, count=count, filename=filename))

    @routes.get("/mjr/am/batch-zip/{token}")
    async def get_batch_zip(request: web.Request) -> web.StreamResponse:
        token = _sanitize_token(request.match_info.get("token"))
        if not token:
            return _json_response(Result.Err("INVALID_INPUT", "Invalid token"), status=404)

        _cleanup_batch_zips()

        entry = _get_batch_entry(token)
        if not entry:
            # The POST is fire-and-forget from the client side — the GET can arrive before
            # the POST has created the cache entry.  Poll for up to 15 s to handle the race.
            loop = asyncio.get_running_loop()
            deadline = loop.time() + 15.0
            while entry is None and loop.time() < deadline:
                await asyncio.sleep(0.25)
                entry = _get_batch_entry(token)
        if not entry:
            return _json_response(Result.Err("NOT_FOUND", "Not found"), status=404)

        ready_res = await _wait_batch_entry_ready(entry)
        if not ready_res.ok:
            return _json_response(ready_res, status=404)

        entry = _get_batch_entry(token)
        entry_res = _batch_entry_ready_or_error(entry)
        if not entry_res.ok:
            return _json_response(entry_res, status=404)
        return _batch_file_response(entry_res.data or {}, token)
