"""Path and download guards — thin wrapper re-exporting from features.assets."""
from pathlib import Path

from mjr_am_backend.custom_roots import list_custom_roots
from mjr_am_backend.features.assets.delete_service import (  # noqa: F401
    delete_file_best_effort,
)
from mjr_am_backend.features.assets.download_service import (  # noqa: F401
    build_download_response,
    safe_download_filename,
    validate_no_symlink_open,
)

from ..core import _get_allowed_directories, _is_path_allowed, _is_path_allowed_custom


def library_path_candidate(value: str) -> Path | None:
    """Reject paths outside configured libraries before any filesystem lookup.

    Keep the final component intact for symlink checks. Callers must also check
    the strictly resolved target with is_resolved_path_allowed.
    """
    if not value or "\x00" in value:
        return None
    path = Path(value)
    if not path.is_absolute() or ".." in path.parts or any(":" in part for part in path.parts[1:]):
        return None
    if any(path.is_relative_to(root) for root in _get_allowed_directories()):
        return path
    custom = list_custom_roots()
    for item in (custom.data or []) if custom.ok else []:
        root = item.get("path") if isinstance(item, dict) else None
        if root and path.is_relative_to(Path(root)):
            return path
    return None


def is_resolved_path_allowed(path: Path) -> bool:
    try:
        return bool(_is_path_allowed(path) or _is_path_allowed_custom(path))
    except Exception:
        return False


__all__ = [
    "build_download_response",
    "delete_file_best_effort",
    "is_resolved_path_allowed",
    "library_path_candidate",
    "safe_download_filename",
    "validate_no_symlink_open",
]
