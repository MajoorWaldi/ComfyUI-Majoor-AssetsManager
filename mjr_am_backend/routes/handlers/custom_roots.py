"""
Custom roots management endpoints.
"""

import asyncio
import errno
import os
import shutil
import stat
import sys
from collections.abc import Sequence
from pathlib import Path

from aiohttp import web
from mjr_am_backend.adapters.comfy_core import get_input_directory
from mjr_am_backend.config import OUTPUT_ROOT, get_runtime_output_root
from mjr_am_backend.custom_roots import (
    add_custom_root,
    list_custom_roots,
    remove_custom_root,
    resolve_custom_root,
)
from mjr_am_backend.shared import Result, get_logger, sanitize_error_message
from mjr_am_shared.runtime_env import get_env

from ..core import (
    _csrf_error,
    _guess_content_type_for_file,
    _is_allowed_view_media_file,
    _is_loopback_request,
    _is_path_allowed,
    _is_path_allowed_custom,
    _is_within_root,
    _json_response,
    _normalize_path,
    _read_json,
    _require_authenticated_user,
    _require_operation_enabled,
    _require_services,
    _require_write_access,
    _resolve_security_prefs,
    _safe_rel_path,
    audit_log_write,
)
from ..core.security import _check_rate_limit, _require_library_admin
from .filesystem import _invalidate_fs_list_cache, _kickoff_background_scan

# Import tkinter only when needed to avoid startup issues
tk = None
filedialog = None
try:
    import tkinter as tk_module
    from tkinter import filedialog as fd_module
    tk = tk_module
    filedialog = fd_module
except ImportError:
    pass  # tkinter not available, native browser will not work

logger = get_logger(__name__)


def _resolve_scan_input_root() -> Path:
    input_dir = get_input_directory()
    if input_dir:
        return Path(input_dir).resolve(strict=False)
    return (Path(__file__).resolve().parents[3] / "input").resolve(strict=False)


def _find_matching_custom_root_id(path: Path) -> str | None:
    roots_res = list_custom_roots()
    if not roots_res.ok:
        return None
    for rid, root_path in _iter_custom_root_rows(roots_res.data or []):
        if _is_within_root(path, root_path):
            return rid
    return None


def _iter_custom_root_rows(rows: Sequence[object]) -> list[tuple[str, Path]]:
    out: list[tuple[str, Path]] = []
    for item in rows:
        if not isinstance(item, dict):
            continue
        rid = str(item.get("id") or "").strip()
        rp_raw = str(item.get("path") or "").strip()
        if not rid or not rp_raw:
            continue
        try:
            out.append((rid, Path(rp_raw).resolve(strict=False)))
        except Exception:
            continue
    return out


def _parse_add_custom_root_body(body: dict) -> tuple[str, str | None]:
    path = body.get("path") or body.get("directory") or body.get("root")
    label = body.get("label")
    return str(path or ""), (str(label) if label is not None else None)


async def _attach_custom_root_watcher(root_path: str, root_id: str) -> None:
    try:
        svc, _ = await _require_services()
        watcher = svc.get("watcher") if svc else None
        if watcher and root_path:
            watcher.add_path(root_path, source="custom", root_id=root_id)
    except Exception:
        return


async def _kickoff_custom_root_scan(root_path: str, root_id: str) -> None:
    if not root_path or not root_id:
        return
    try:
        await _kickoff_background_scan(
            root_path,
            source="custom",
            root_id=root_id,
            recursive=True,
            incremental=True,
            respect_bg_scan_on_list=False,
        )
    except Exception as exc:
        logger.debug("Background scan kickoff skipped: %s", exc)


def _resolve_custom_root_path_safe(root_id: object) -> str | None:
    try:
        resolved = resolve_custom_root(str(root_id or ""))
        if resolved.ok:
            value = resolved.data
            return str(value) if value is not None else None
    except Exception:
        return None
    return None


async def _remove_custom_root_runtime_artifacts(root_path: str, rid: object) -> dict:
    """
    Remove watcher binding and DB rows for a custom root.

    Returns a dict with `watcher_ok`, `db_ok`, `deleted_rows` and `errors`
    so the caller (and audit log) can record partial-failure modes.  On a
    DELETE failure we retry once after a short delay before giving up.
    """
    report: dict = {
        "watcher_ok": True,
        "db_ok": True,
        "deleted_rows": 0,
        "errors": [],
    }
    try:
        svc, _ = await _require_services()
    except Exception as exc:
        report["watcher_ok"] = False
        report["db_ok"] = False
        report["errors"].append(f"services_unavailable:{exc.__class__.__name__}")
        return report
    if not svc:
        report["errors"].append("services_unavailable")
        report["watcher_ok"] = False
        report["db_ok"] = False
        return report

    watcher = svc.get("watcher")
    if watcher:
        try:
            watcher.remove_path(str(root_path))
        except Exception as exc:
            report["watcher_ok"] = False
            report["errors"].append(f"watcher:{exc.__class__.__name__}")
            logger.warning(
                "Custom root watcher removal failed for %s: %s", root_path, exc
            )

    db = svc.get("db")
    if not db:
        report["db_ok"] = False
        report["errors"].append("db_unavailable")
        return report

    sql = "DELETE FROM assets WHERE source = 'custom' AND root_id = ?"
    rid_param = (str(rid or ""),)
    last_exc: Exception | None = None
    for attempt in range(2):
        try:
            cursor = await db.aexecute(sql, rid_param)
            try:
                report["deleted_rows"] = int(getattr(cursor, "rowcount", 0) or 0)
            except Exception:
                report["deleted_rows"] = 0
            report["db_ok"] = True
            last_exc = None
            break
        except Exception as exc:
            last_exc = exc
            logger.warning(
                "Custom root DB cleanup attempt %d failed for %s: %s",
                attempt + 1,
                rid,
                exc,
            )
            if attempt == 0:
                try:
                    await asyncio.sleep(0.25)
                except Exception:
                    logger.debug("_remove_custom_root_runtime_artifacts: suppressed exception", exc_info=True)
    if last_exc is not None:
        report["db_ok"] = False
        report["errors"].append(f"db:{last_exc.__class__.__name__}")
    return report


def _compute_folder_stats(folder_path: Path, *, max_entries: int = 200000) -> dict:
    files = 0
    folders = 0
    total_size = 0
    scanned = 0
    truncated = False

    stack = [folder_path]
    while stack:
        cur = stack.pop()
        if truncated:
            break
        files, folders, total_size, scanned, truncated = _scan_single_folder(
            cur,
            stack=stack,
            files=files,
            folders=folders,
            total_size=total_size,
            scanned=scanned,
            max_entries=max_entries,
        )

    try:
        st = folder_path.stat()
        mtime = int(st.st_mtime)
        ctime = int(st.st_ctime)
    except Exception:
        mtime = 0
        ctime = 0

    return {
        "path": str(folder_path),
        "name": folder_path.name or str(folder_path),
        "files": int(files),
        "folders": int(folders),
        "size": int(total_size),
        "mtime": int(mtime),
        "ctime": int(ctime),
        "scanned_entries": int(scanned),
        "truncated": bool(truncated),
    }


def _scan_single_folder(
    cur: Path,
    *,
    stack: list[Path],
    files: int,
    folders: int,
    total_size: int,
    scanned: int,
    max_entries: int,
) -> tuple[int, int, int, int, bool]:
    truncated = False
    try:
        with os.scandir(cur) as it:
            for entry in it:
                scanned += 1
                if scanned > max_entries:
                    truncated = True
                    break
                if _is_symlink_entry(entry):
                    continue
                entry_stats = _folder_entry_stats(entry)
                if entry_stats is None:
                    continue
                files += entry_stats.get("files", 0)
                folders += entry_stats.get("folders", 0)
                total_size += entry_stats.get("size", 0)
                next_path = entry_stats.get("next_path")
                if isinstance(next_path, Path):
                    stack.append(next_path)
    except Exception:
        return files, folders, total_size, scanned, False
    return files, folders, total_size, scanned, truncated


def _is_symlink_entry(entry) -> bool:
    try:
        return bool(entry.is_symlink())
    except Exception:
        return True


def _folder_entry_stats(entry) -> dict | None:
    try:
        if entry.is_dir(follow_symlinks=False):
            try:
                return {"files": 0, "folders": 1, "size": 0, "next_path": Path(entry.path)}
            except Exception:
                return {"files": 0, "folders": 1, "size": 0, "next_path": None}
        if entry.is_file(follow_symlinks=False):
            try:
                size = int(entry.stat(follow_symlinks=False).st_size or 0)
            except Exception:
                size = 0
            return {"files": 1, "folders": 0, "size": size, "next_path": None}
    except Exception:
        return None
    return None


def register_custom_roots_routes(routes: web.RouteTableDef) -> None:
    """Register custom root directory routes."""

    async def _audit_custom_root_write(
        request: web.Request,
        operation: str,
        target: str,
        result: Result,
        **details: object,
    ) -> None:
        try:
            services, error = await _require_services()
        except Exception:
            services, error = None, None
        if error or not isinstance(services, dict):
            services = {}
        try:
            await audit_log_write(
                services,
                request=request,
                operation=operation,
                target=target,
                result=result,
                details=details or None,
            )
        except Exception as exc:
            logger.debug("Custom root audit logging skipped for %s: %s", operation, exc)

    def _is_filesystem_root(path: Path) -> bool:
        try:
            p = path.resolve(strict=True)
        except Exception:
            return True
        try:
            if os.name == "nt":
                text = str(p).replace("\\", "/").rstrip("/")
                return len(text) == 2 and text[1] == ":"
            return str(p) == "/"
        except Exception:
            return True

    def _safe_folder_name(value: str) -> str:
        name = str(value or "").strip()
        if not name or "\x00" in name:
            return ""
        if name in (".", ".."):
            return ""
        if "/" in name or "\\" in name:
            return ""
        return name

    def _infer_scan_scope(path: Path) -> tuple[str, str | None]:
        try:
            p = path.resolve(strict=False)
        except Exception:
            p = path
        try:
            out_root = Path(OUTPUT_ROOT).resolve(strict=False)
        except Exception:
            out_root = Path(OUTPUT_ROOT)
        in_root = _resolve_scan_input_root()

        if _is_within_root(p, out_root):
            return "output", None
        if _is_within_root(p, in_root):
            return "input", None

        custom_root_id = _find_matching_custom_root_id(p)
        if custom_root_id:
            return "custom", custom_root_id
        return "output", None

    @routes.post("/mjr/sys/browse-folder")
    async def browse_folder_dialog(request):
        csrf = _csrf_error(request)
        if csrf:
            return _json_response(Result.Err("CSRF", csrf))
        user_auth = _require_authenticated_user(request)
        if not user_auth.ok:
            return _json_response(
                Result.Err(user_auth.code or "AUTH_REQUIRED", user_auth.error or "Authentication required"),
                status=401,
            )
        auth = _require_write_access(request)
        if not auth.ok:
            return _json_response(auth)
        if not _is_loopback_request(request):
            return _json_response(
                Result.Err(
                    "FORBIDDEN",
                    "Native folder browser is only available from the local ComfyUI host",
                ),
                status=403,
            )

        allowed, retry_after = _check_rate_limit(request, "browse_folder", max_requests=3, window_seconds=30)
        if not allowed:
            return _json_response(Result.Err("RATE_LIMIT", "Too many browse requests", retry_after=retry_after))

        # Check if tkinter is available
        if tk is None or filedialog is None:
            logger.error("Tkinter is not available in this environment")
            return _json_response(Result.Err("TKINTER_UNAVAILABLE", "Tkinter is not available"))

        # Check if we're in a headless environment (Linux only).
        # macOS does not rely on DISPLAY for native dialogs.
        if get_env("DISPLAY") is None and sys.platform.startswith("linux"):
            # On Linux systems without a display, tkinter won't work.
            logger.info("Running in headless environment, skipping tkinter dialog")
            return _json_response(Result.Err("HEADLESS_ENV", "No display available for folder browser"))

        # Check if tkinter is working properly
        try:
            # For tkinter to work properly in some environments, we may need to ensure it runs in main thread
            def run_tkinter():
                # Initialize tkinter in a way that works better with web servers
                root = tk.Tk()
                root.withdraw()  # Hide the main window
                root.attributes('-topmost', True)  # Bring window to front

                # Open the selector
                directory = filedialog.askdirectory(title="Select Folder for Majoor Assets")

                root.destroy()  # Close the Tkinter instance
                return directory

            # Run tkinter in the current thread (for web server compatibility)
            directory = run_tkinter()

            if directory:
                return _json_response(Result.Ok({"path": directory}))
            else:
                return _json_response(Result.Err("CANCELLED", "Selection cancelled"))
        except Exception as e:
            logger.error(f"Tkinter browse dialog failed: {e}")
            # Return an error that the frontend can handle
            return _json_response(Result.Err("TKINTER_ERROR", "Browse dialog failed"))

    @routes.get("/mjr/am/custom-roots")
    async def get_custom_roots(request):
        result = list_custom_roots()
        return _json_response(result)

    @routes.post("/mjr/am/custom-roots")
    async def post_custom_roots(request):
        csrf = _csrf_error(request)
        if csrf:
            return _json_response(Result.Err("CSRF", csrf))
        auth = _require_write_access(request)
        if not auth.ok:
            return _json_response(auth)

        body_res = await _read_json(request)
        if not body_res.ok:
            return _json_response(body_res)
        body = body_res.data or {}
        admin = _require_library_admin(request)
        if not admin.ok:
            return _json_response(admin)

        path, label = _parse_add_custom_root_body(body)
        result = add_custom_root(path, label=label)
        if result.ok and isinstance(result.data, dict):
            root_path = str(result.data.get("path") or "")
            root_id = str(result.data.get("id") or "")
            await _attach_custom_root_watcher(root_path, root_id)
            await _kickoff_custom_root_scan(root_path, root_id)
        target = f"custom_root:{(result.data or {}).get('id') or path or 'unknown'}" if isinstance(result.data, dict) else f"custom_root:{path or 'unknown'}"
        await _audit_custom_root_write(request, "custom_root_add", target, result, path=path, label=label)
        return _json_response(result)

    @routes.post("/mjr/am/custom-roots/remove")
    async def post_custom_roots_remove(request):
        csrf = _csrf_error(request)
        if csrf:
            return _json_response(Result.Err("CSRF", csrf))
        auth = _require_write_access(request)
        if not auth.ok:
            return _json_response(auth)

        # Rate-limit destructive ops to mitigate accidental / scripted abuse.
        allowed, retry_after = _check_rate_limit(
            request, "custom_root_remove", max_requests=10, window_seconds=60
        )
        if not allowed:
            return _json_response(
                Result.Err("RATE_LIMIT", "Too many remove requests", retry_after=retry_after)
            )

        body_res = await _read_json(request)
        if not body_res.ok:
            return _json_response(body_res)
        body = body_res.data or {}

        rid = body.get("id") or body.get("root_id")
        root_path = _resolve_custom_root_path_safe(rid)

        result = remove_custom_root(str(rid or ""))
        cleanup_report: dict | None = None
        if result.ok and root_path:
            cleanup_report = await _remove_custom_root_runtime_artifacts(str(root_path), rid)
            # Surface partial cleanup failures in the response payload so the
            # frontend can warn the user (DB rows may linger and reappear in
            # the grid until restart).
            if isinstance(result.data, dict):
                result.data["cleanup"] = cleanup_report
            else:
                result = Result.Ok({"removed": True, "cleanup": cleanup_report})
        await _audit_custom_root_write(
            request,
            "custom_root_remove",
            f"custom_root:{rid or 'unknown'}",
            result,
            root_id=str(rid or ""),
            path=root_path or "",
            cleanup=cleanup_report or {},
        )
        return _json_response(result)

    @routes.get("/mjr/am/custom-view")
    async def custom_view(request):
        """
        Serve a media file for custom scope.

        Query params:
          root_id: custom root id
          filename: file name
          subfolder: optional subfolder under the root
          filepath: absolute path of a file inside a registered library
        """
        root_id = request.query.get("root_id", "").strip()
        filename = request.query.get("filename", "").strip()
        subfolder = request.query.get("subfolder", "").strip()
        filepath = request.query.get("filepath", "").strip()

        if filepath:
            candidate = _normalize_path(filepath)
            if not candidate:
                return _json_response(Result.Err("INVALID_INPUT", "Invalid filepath"))
            if not (_is_path_allowed(candidate, must_exist=True) or _is_path_allowed_custom(candidate)):
                return _json_response(Result.Err("FORBIDDEN", "Path is not within allowed roots"))
            root_dir = None
        else:
            if not root_id or not filename:
                return _json_response(Result.Err("INVALID_INPUT", "Missing root_id or filename"))

            root_result = resolve_custom_root(root_id)
            if not root_result.ok:
                return _json_response(root_result)

            root_dir_raw = root_result.data
            if root_dir_raw is None:
                return _json_response(Result.Err("INVALID_INPUT", "Custom root not found"))
            root_dir = Path(root_dir_raw).resolve(strict=False)
            rel = _safe_rel_path(subfolder)
            if rel is None:
                return _json_response(Result.Err("INVALID_INPUT", "Invalid subfolder"))

            # Ensure filename is a basename (no traversal)
            if Path(filename).name != filename:
                return _json_response(Result.Err("INVALID_INPUT", "Invalid filename"))

            candidate = (root_dir / rel / filename)

            # SECURITY: Validate path is within root before any file operations
            if not _is_within_root(candidate, root_dir):
                return _json_response(Result.Err("INVALID_INPUT", "Path outside root"))

        def _validate_no_symlink_open(path: Path) -> str:
            """Check that *path* is not a symlink.

            Returns:
                "ok"      - not a symlink.
                "symlink" - symlink detected.
                "error"   - unexpected error during check.
            """
            # On Windows O_NOFOLLOW is unavailable; fall back to explicit checks.
            if os.name == "nt" or not hasattr(os, "O_NOFOLLOW"):
                try:
                    if os.path.islink(str(path)):
                        return "symlink"
                    resolved = Path(os.path.realpath(str(path)))
                    if resolved != path and resolved != path.resolve():
                        return "symlink"
                    return "ok"
                except Exception:
                    return "error"
            # Unix: use O_NOFOLLOW for an atomic open-time check.
            try:
                flags = os.O_RDONLY | os.O_NOFOLLOW
                fd = os.open(str(path), flags)
                os.close(fd)
                return "ok"
            except OSError as exc:
                if getattr(exc, "errno", None) in (errno.ELOOP, errno.EACCES, errno.EPERM):
                    return "symlink"
                return "error"
            except Exception:
                return "error"

        try:
            resolved_path = candidate.resolve(strict=True)
            # Prevent symlink/junction escapes for rooted mode.
            if root_dir is not None and not _is_within_root(resolved_path, root_dir):
                return _json_response(Result.Err("FORBIDDEN", "Path escapes root"))
            if root_dir is None and not (
                _is_path_allowed(resolved_path, must_exist=True) or _is_path_allowed_custom(resolved_path)
            ):
                return _json_response(Result.Err("FORBIDDEN", "Path is not within allowed roots"))
            if not resolved_path.is_file():
                return _json_response(Result.Err("NOT_FOUND", "File not found or not a regular file"))
            symlink_status = _validate_no_symlink_open(resolved_path)
            if symlink_status == "symlink":
                return _json_response(Result.Err("FORBIDDEN", "Symlinked file not allowed"))
            if symlink_status == "error":
                return _json_response(Result.Err("FORBIDDEN", "Unable to verify file safety"))

            # Viewer hardening: only serve image/video media files from custom roots.
            if not _is_allowed_view_media_file(resolved_path):
                return _json_response(Result.Err("UNSUPPORTED", "Unsupported file type for viewer"))

            # TOCTOU narrowing: re-verify lstat / realpath / inode immediately
            # before handing the path to FileResponse.  If anything changed
            # since `_validate_no_symlink_open`, abort.
            try:
                st_after = os.lstat(str(resolved_path))
                if stat.S_ISLNK(st_after.st_mode):
                    return _json_response(Result.Err("FORBIDDEN", "Symlinked file not allowed"))
                # Detect parent-component swap: realpath must still equal the
                # validated resolved_path string (case-insensitive on Windows).
                real_after = os.path.realpath(str(resolved_path))
                if os.path.normcase(real_after) != os.path.normcase(str(resolved_path)):
                    return _json_response(Result.Err("FORBIDDEN", "Path changed during validation"))
                if root_dir is not None and not _is_within_root(Path(real_after), root_dir):
                    return _json_response(Result.Err("FORBIDDEN", "Path escapes root"))
            except FileNotFoundError:
                return _json_response(Result.Err("NOT_FOUND", "File not found"))
            except OSError:
                return _json_response(Result.Err("FORBIDDEN", "Unable to verify file safety"))

            content_type = _guess_content_type_for_file(resolved_path)
            resp = web.FileResponse(path=str(resolved_path))
            try:
                resp.headers["Content-Type"] = content_type
                resp.headers["Cache-Control"] = "no-cache"
                resp.headers["X-Content-Type-Options"] = "nosniff"
                resp.headers["Content-Security-Policy"] = "sandbox; default-src 'none'"
                resp.headers["X-Frame-Options"] = "DENY"
            except Exception:
                logger.debug("_validate_no_symlink_open: suppressed exception", exc_info=True)
            return resp
        except FileNotFoundError:
            return _json_response(Result.Err("NOT_FOUND", "File not found"))
        except (OSError, RuntimeError, ValueError) as exc:
            return _json_response(
                Result.Err("VIEW_FAILED", sanitize_error_message(exc, "Failed to serve file"))
            )

    @routes.get("/mjr/am/folder-info")
    async def folder_info(request):
        """
        Return folder details for sidebar metadata panel.

        Query params:
          - filepath: absolute path of a folder inside a registered library
          - root_id + subfolder: folder under a configured custom root
        """
        filepath = str(request.query.get("filepath", "") or "").strip()
        root_id = str(request.query.get("root_id", "") or "").strip()
        subfolder = str(request.query.get("subfolder", "") or "").strip()

        target = None
        base_root = None

        if filepath:
            try:
                normalized = _normalize_path(filepath)
                if not normalized:
                    return _json_response(Result.Err("INVALID_INPUT", "Invalid filepath"))
                if not (_is_path_allowed(normalized, must_exist=True) or _is_path_allowed_custom(normalized)):
                    return _json_response(Result.Err("FORBIDDEN", "Path is not within allowed roots"))
                target = normalized.resolve(strict=True)
                if not (_is_path_allowed(target, must_exist=True) or _is_path_allowed_custom(target)):
                    return _json_response(Result.Err("FORBIDDEN", "Path is not within allowed roots"))
            except Exception:
                return _json_response(Result.Err("DIR_NOT_FOUND", "Directory not found"))
        else:
            if not root_id:
                return _json_response(Result.Err("INVALID_INPUT", "Missing filepath or root_id"))
            root_result = resolve_custom_root(root_id)
            if not root_result.ok:
                return _json_response(root_result)
            base_root_raw = root_result.data
            if base_root_raw is None:
                return _json_response(Result.Err("INVALID_INPUT", "Custom root not found"))
            base_root = Path(base_root_raw).resolve(strict=False)
            rel = _safe_rel_path(subfolder or "")
            if rel is None:
                return _json_response(Result.Err("INVALID_INPUT", "Invalid subfolder"))
            target = (base_root / rel)
            try:
                target = target.resolve(strict=True)
            except Exception:
                return _json_response(Result.Err("DIR_NOT_FOUND", "Directory not found"))
            if not _is_within_root(target, base_root):
                return _json_response(Result.Err("FORBIDDEN", "Path outside root"))

        if not target or not target.exists() or not target.is_dir():
            return _json_response(Result.Err("DIR_NOT_FOUND", "Directory not found"))

        try:
            stats = await asyncio.to_thread(_compute_folder_stats, target)
        except Exception:
            stats = _compute_folder_stats(target)

        if base_root is not None:
            try:
                stats["root_id"] = root_id
                stats["relative_path"] = str(target.relative_to(base_root)).replace("\\", "/")
            except Exception:
                logger.debug("folder_info: suppressed exception", exc_info=True)
        return _json_response(Result.Ok(stats))

    @routes.post("/mjr/am/browser/folder-op")
    async def browser_folder_op(request):
        csrf = _csrf_error(request)
        if csrf:
            return _json_response(Result.Err("CSRF", csrf))
        auth = _require_write_access(request)
        if not auth.ok:
            return _json_response(auth)

        allowed, retry_after = _check_rate_limit(request, "browser_folder_op", max_requests=20, window_seconds=30)
        if not allowed:
            return _json_response(Result.Err("RATE_LIMIT", "Too many folder operations", retry_after=retry_after))

        body_res = await _read_json(request)
        if not body_res.ok:
            return _json_response(body_res)
        body = body_res.data or {}

        op = str(body.get("op") or "").strip().lower()
        if op in {"delete", "rename", "move", "move_file"}:
            prefs = None
            try:
                svc, _ = await _require_services()
                if isinstance(svc, dict):
                    prefs = await _resolve_security_prefs(svc)
            except Exception:
                prefs = None
            if prefs is not None:
                gate_op = "delete" if op == "delete" else "rename"
                op_res = _require_operation_enabled(gate_op, prefs=prefs)
                if not op_res.ok:
                    return _json_response(op_res)
            else:
                logger.warning("browser/folder-op(%s): security prefs unavailable, skipping operation gate", op)
        source_raw = str(body.get("path") or body.get("filepath") or "").strip()
        # Resolve scope markers into actual root paths
        if source_raw.startswith("mjr://"):
            parts = source_raw[len("mjr://"):].split("/", 1)
            scope = parts[0]
            rel = parts[1] if len(parts) > 1 else ""
            if scope == "input":
                root = get_input_directory()
                if not root:
                    return _json_response(Result.Err("DIR_NOT_FOUND", "Input directory not available"))
                source_raw = str(Path(root) / rel) if rel else str(root)
            elif scope == "output":
                source_raw = str(Path(get_runtime_output_root()) / rel) if rel else str(get_runtime_output_root())
        source = _normalize_path(source_raw)
        if not source:
            return _json_response(Result.Err("INVALID_INPUT", "Invalid folder path"))

        # move_file uses path for the SOURCE file (not a folder), so skip the
        # common folder-directory validation and handle it separately.
        if op == "move_file":
            src_file = str(source)
            dst_dir_raw = str(body.get("destination") or "").strip()
            logger.debug("Move file requested: src=%s dst=%s", src_file, dst_dir_raw)
            if not dst_dir_raw:
                return _json_response(Result.Err("INVALID_INPUT", "Missing destination"))
            dst_dir = _normalize_path(dst_dir_raw)
            if not dst_dir:
                return _json_response(Result.Err("INVALID_INPUT", "Invalid destination path"))
            try:
                dst_dir = dst_dir.resolve(strict=True)
            except Exception:
                return _json_response(Result.Err("DIR_NOT_FOUND", "Destination directory not found"))
            if not dst_dir.is_dir():
                return _json_response(Result.Err("INVALID_INPUT", "Destination is not a directory"))
            if not (_is_path_allowed(dst_dir) or _is_path_allowed_custom(dst_dir)):
                return _json_response(Result.Err("FORBIDDEN", "Destination is not within allowed roots"))
            try:
                src_path = Path(src_file).resolve(strict=True)
            except Exception:
                return _json_response(Result.Err("FILE_NOT_FOUND", "Source file not found"))
            if not src_path.is_file():
                return _json_response(Result.Err("INVALID_INPUT", "Source is not a file"))
            if not (_is_path_allowed(src_path) or _is_path_allowed_custom(src_path)):
                return _json_response(Result.Err("FORBIDDEN", "Source is not within allowed roots"))
            if not _is_allowed_view_media_file(src_path):
                return _json_response(Result.Err("UNSUPPORTED", "Only library media files can be moved"))
            try:
                target = dst_dir / src_path.name
                if target.exists():
                    return _json_response(Result.Err("ALREADY_EXISTS", "File already exists at destination"))
                await asyncio.to_thread(shutil.move, str(src_path), str(dst_dir))
                await _invalidate_fs_list_cache()
                try:
                    src_scope, src_root_id = _infer_scan_scope(src_path.parent)
                    await _kickoff_background_scan(
                        str(src_path.parent), source=src_scope, root_id=src_root_id,
                        recursive=False, incremental=True, respect_bg_scan_on_list=False,
                    )
                except Exception:
                    logger.debug("browser_folder_op: suppressed exception", exc_info=True)
                result = Result.Ok({"path": str(target.resolve(strict=False))})
            except Exception as exc:
                result = Result.Err("MOVE_FAILED", sanitize_error_message(exc, "Failed to move file"))
            return _json_response(result)

        try:
            source = source.resolve(strict=True)
        except Exception:
            return _json_response(Result.Err("DIR_NOT_FOUND", "Directory not found"))
        if not source.is_dir():
            return _json_response(Result.Err("INVALID_INPUT", "Path is not a directory"))
        if not (_is_path_allowed(source, must_exist=True) or _is_path_allowed_custom(source)):
            return _json_response(Result.Err("FORBIDDEN", "Path is not within allowed roots"))

        if op == "create":
            parent = source
            name = _safe_folder_name(str(body.get("name") or ""))
            if not name:
                return _json_response(Result.Err("INVALID_INPUT", "Invalid folder name"))
            target = (parent / name)
            try:
                target.mkdir(parents=False, exist_ok=False)
                await _invalidate_fs_list_cache()
                result = Result.Ok({"path": str(target.resolve(strict=False))})
            except FileExistsError:
                result = Result.Err("ALREADY_EXISTS", "Folder already exists")
            except Exception as exc:
                result = Result.Err("CREATE_FAILED", sanitize_error_message(exc, "Failed to create folder"))
            await _audit_custom_root_write(
                request,
                "folder_create",
                str(target.resolve(strict=False)),
                result,
                parent=str(parent),
                name=name,
            )
            return _json_response(result)

        if _is_filesystem_root(source):
            return _json_response(Result.Err("FORBIDDEN", "Operation not allowed on filesystem root"))

        if op == "rename":
            name = _safe_folder_name(str(body.get("name") or ""))
            if not name:
                return _json_response(Result.Err("INVALID_INPUT", "Invalid folder name"))
            target = source.parent / name
            try:
                if target.exists():
                    result = Result.Err("ALREADY_EXISTS", "Target folder already exists")
                    await _audit_custom_root_write(
                        request,
                        "folder_rename",
                        str(target.resolve(strict=False)),
                        result,
                        source=str(source),
                        name=name,
                    )
                    return _json_response(result)
                source.rename(target)
                await _invalidate_fs_list_cache()
                try:
                    src_parent = target.parent
                    src_scope, src_root_id = _infer_scan_scope(src_parent)
                    await _kickoff_background_scan(
                        str(src_parent),
                        source=src_scope,
                        root_id=src_root_id,
                        recursive=False,
                        incremental=True,
                        respect_bg_scan_on_list=False,
                    )
                    tgt_scope, tgt_root_id = _infer_scan_scope(target)
                    await _kickoff_background_scan(
                        str(target),
                        source=tgt_scope,
                        root_id=tgt_root_id,
                        recursive=True,
                        incremental=True,
                        respect_bg_scan_on_list=False,
                    )
                except Exception as exc:
                    logger.debug("Folder rename targeted scan kickoff skipped: %s", exc)
                result = Result.Ok({"path": str(target.resolve(strict=False))})
            except Exception as exc:
                result = Result.Err("RENAME_FAILED", sanitize_error_message(exc, "Failed to rename folder"))
            await _audit_custom_root_write(
                request,
                "folder_rename",
                str(target.resolve(strict=False)),
                result,
                source=str(source),
                name=name,
            )
            return _json_response(result)

        if op == "move":
            destination_raw = str(body.get("destination") or body.get("dest") or "").strip()
            dest_dir = _normalize_path(destination_raw)
            if not dest_dir:
                return _json_response(Result.Err("INVALID_INPUT", "Invalid destination path"))
            try:
                dest_dir = dest_dir.resolve(strict=True)
            except Exception:
                return _json_response(Result.Err("DIR_NOT_FOUND", "Destination directory not found"))
            if not dest_dir.is_dir():
                return _json_response(Result.Err("INVALID_INPUT", "Destination is not a directory"))
            if not (_is_path_allowed(dest_dir, must_exist=True) or _is_path_allowed_custom(dest_dir)):
                return _json_response(Result.Err("FORBIDDEN", "Destination is not within allowed roots"))
            try:
                src_res = source.resolve(strict=True)
                dst_res = dest_dir.resolve(strict=True)
                if src_res == dst_res or _is_within_root(dst_res, src_res):
                    return _json_response(Result.Err("INVALID_INPUT", "Cannot move folder into itself"))
                target = dst_res / source.name
                if target.exists():
                    result = Result.Err("ALREADY_EXISTS", "Target folder already exists")
                    await _audit_custom_root_write(
                        request,
                        "folder_move",
                        str(target.resolve(strict=False)),
                        result,
                        source=str(src_res),
                        destination=str(dst_res),
                    )
                    return _json_response(result)
                moved = await asyncio.to_thread(shutil.move, str(src_res), str(dst_res))
                await _invalidate_fs_list_cache()
                try:
                    src_parent = src_res.parent
                    src_scope, src_root_id = _infer_scan_scope(src_parent)
                    await _kickoff_background_scan(
                        str(src_parent),
                        source=src_scope,
                        root_id=src_root_id,
                        recursive=False,
                        incremental=True,
                        respect_bg_scan_on_list=False,
                    )
                    moved_path = Path(str(moved)).resolve(strict=False)
                    tgt_scope, tgt_root_id = _infer_scan_scope(moved_path)
                    await _kickoff_background_scan(
                        str(moved_path),
                        source=tgt_scope,
                        root_id=tgt_root_id,
                        recursive=True,
                        incremental=True,
                        respect_bg_scan_on_list=False,
                    )
                except Exception as exc:
                    logger.debug("Folder move targeted scan kickoff skipped: %s", exc)
                result = Result.Ok({"path": str(Path(str(moved)).resolve(strict=False))})
            except Exception as exc:
                result = Result.Err("MOVE_FAILED", sanitize_error_message(exc, "Failed to move folder"))
            await _audit_custom_root_write(
                request,
                "folder_move",
                str((dest_dir / source.name).resolve(strict=False)),
                result,
                source=str(source),
                destination=str(dest_dir),
            )
            return _json_response(result)

        if op == "delete":
            recursive = bool(body.get("recursive", False))
            try:
                if recursive:
                    await asyncio.to_thread(shutil.rmtree, str(source))
                else:
                    source.rmdir()
                await _invalidate_fs_list_cache()
                result = Result.Ok({"deleted": True})
            except Exception as exc:
                result = Result.Err("DELETE_FAILED", sanitize_error_message(exc, "Failed to delete folder"))
            await _audit_custom_root_write(
                request,
                "folder_delete",
                str(source),
                result,
                recursive=recursive,
            )
            return _json_response(result)



        return _json_response(Result.Err("INVALID_INPUT", "Unsupported folder operation"))
