"""
Metadata extraction endpoint.
"""
import asyncio
from types import SimpleNamespace

from aiohttp import web
from mjr_am_backend.adapters.comfy_core import get_input_directory as _get_comfy_input_directory
from mjr_am_backend.config import TO_THREAD_TIMEOUT_S, get_runtime_output_root
from mjr_am_backend.custom_roots import resolve_custom_root
from mjr_am_backend.shared import Result, sanitize_error_message

from ..core import (
    _check_rate_limit,
    _is_allowed_view_media_file,
    _is_path_allowed,
    _is_path_allowed_custom,
    _is_within_root,
    _json_response,
    _normalize_path,
    _require_services,
    _safe_rel_path,
)

_METADATA_RATE_LIMIT_MAX_REQUESTS = 10
_METADATA_RATE_LIMIT_WINDOW_SECONDS = 60
folder_paths = SimpleNamespace(get_input_directory=_get_comfy_input_directory)


def get_input_directory() -> str:
    return str(folder_paths.get_input_directory())


def register_metadata_routes(routes: web.RouteTableDef) -> None:
    """Register metadata extraction routes."""
    @routes.get("/mjr/am/metadata")
    async def get_metadata(request):
        """
        Get metadata for a file.

        Query params:
            type: output|input|custom
            filename: file name
            subfolder: optional relative subfolder
            root_id: required when type=custom
        """
        svc, error_result = await _require_services()
        if error_result:
            return _json_response(error_result)

        allowed, retry_after = _check_rate_limit(
            request,
            "metadata",
            max_requests=_METADATA_RATE_LIMIT_MAX_REQUESTS,
            window_seconds=_METADATA_RATE_LIMIT_WINDOW_SECONDS,
        )
        if not allowed:
            return _json_response(Result.Err("RATE_LIMITED", "Too many metadata requests. Please wait before retrying.", retry_after=retry_after))

        # Resolve a file from (type, filename, subfolder, root_id) without absolute paths.
        file_type = (request.query.get("type") or request.query.get("scope") or "output").strip().lower()
        filename = (request.query.get("filename") or "").strip()
        subfolder = (request.query.get("subfolder") or "").strip()
        root_id = (request.query.get("root_id") or request.query.get("custom_root_id") or "").strip()
        filepath = (request.query.get("filepath") or "").strip()
        normalized = None

        if not filename:
            return _json_response(Result.Err("INVALID_INPUT", "Missing 'filename' parameter"))

        if file_type not in ("output", "input", "custom"):
            return _json_response(Result.Err("INVALID_INPUT", f"Unknown type: {file_type}"))

        safe_name = _safe_rel_path(filename)
        if not safe_name or len(safe_name.parts) != 1:
            return _json_response(Result.Err("INVALID_INPUT", "Invalid filename"))

        # Browser-mode custom identifies the file by its path inside a registered library.
        if file_type == "custom" and filepath and not root_id:
            # The scope is checked on the real target, before the file is looked up.
            candidate_path = _normalize_path(filepath)
            normalized = candidate_path.resolve(strict=False) if candidate_path else None
            if (
                normalized is None
                or not (_is_path_allowed(normalized) or _is_path_allowed_custom(normalized))
                or not _is_allowed_view_media_file(normalized)
            ):
                return _json_response(Result.Err("FORBIDDEN", "Path is not within allowed roots"))
            if not normalized.is_file():
                return _json_response(Result.Err("NOT_FOUND", "File not found"))
        else:
            safe_sub = _safe_rel_path(subfolder)
            if safe_sub is None:
                return _json_response(Result.Err("INVALID_INPUT", "Invalid subfolder"))

            # Resolve base root
            if file_type == "input":
                base_root = get_input_directory()
            elif file_type == "custom":
                if not root_id:
                    return _json_response(Result.Err("INVALID_INPUT", "Missing custom root_id"))
                root_res = resolve_custom_root(root_id)
                if not root_res.ok:
                    return _json_response(Result.Err("INVALID_INPUT", root_res.error or "Invalid custom root"))
                base_root = str(root_res.data)
            else:
                base_root = get_runtime_output_root()

            # Build candidate and validate root containment
            from pathlib import Path

            base_dir = Path(str(base_root)).resolve(strict=False)
            candidate = base_dir / (safe_sub or Path("")) / safe_name
            normalized = _normalize_path(str(candidate))
            if not normalized or not normalized.exists():
                return _json_response(Result.Err("NOT_FOUND", "File not found"))

            if file_type == "custom":
                if not _is_within_root(normalized, base_dir):
                    return _json_response(Result.Err("FORBIDDEN", "Source file outside custom root"))
            else:
                if not _is_path_allowed(normalized):
                    return _json_response(Result.Err("INVALID_INPUT", "Path not allowed"))

        try:
            mode = (request.query.get("mode") or "").strip().lower()
            workflow_only = (request.query.get("workflow_only") or "").strip().lower() in ("1", "true", "yes")
            if mode in ("workflow", "workflow_only", "workflow-only") or workflow_only:
                result = await asyncio.wait_for(svc["metadata"].get_workflow_only(str(normalized)), timeout=TO_THREAD_TIMEOUT_S)
            else:
                result = await asyncio.wait_for(svc["metadata"].get_metadata(str(normalized)), timeout=TO_THREAD_TIMEOUT_S)
        except asyncio.TimeoutError:
            result = Result.Err("TIMEOUT", "Metadata extraction timed out")
        except Exception as exc:
            result = Result.Err(
                "METADATA_FAILED",
                sanitize_error_message(exc, "Failed to extract metadata"),
            )

        return _json_response(result)
