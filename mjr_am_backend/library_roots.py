"""Policy for directories a request may register as a library.

Registering a directory grants every media route access to it, so the choice is
restricted to dedicated folders: never a whole filesystem, a system directory, a
user's home, or a credential store. Directories the administrator sets through
the environment, and ones registered by earlier versions, are not re-validated.
"""
from __future__ import annotations

import os
from pathlib import Path

from mjr_am_shared.runtime_env import get_env

_POSIX_SYSTEM_DIRS = (
    "/bin", "/boot", "/dev", "/etc", "/lib", "/lib32", "/lib64", "/proc",
    "/run/lock", "/run/secrets", "/run/user", "/sbin", "/sys", "/usr",
    "/var/cache", "/var/lib", "/var/log", "/var/spool",
    "/Library", "/System", "/private/etc", "/private/var/db", "/private/var/log",
)  # fmt: skip
_WINDOWS_SYSTEM_ENV = ("SystemRoot", "ProgramFiles", "ProgramFiles(x86)", "ProgramData")
_PRIVATE_HOME_DIRS = (".aws", ".azure", ".config", ".docker", ".gnupg", ".kube", ".ssh")
_CREDENTIAL_DIR_NAMES = frozenset({".aws", ".azure", ".gnupg", ".kube", ".ssh"})


def _resolved(path: Path) -> Path | None:
    try:
        return path.resolve(strict=False)
    except (OSError, RuntimeError, ValueError):
        return None


def _system_dirs() -> list[Path]:
    if os.name == "nt":
        raw = [get_env(name) for name in _WINDOWS_SYSTEM_ENV]
    else:
        raw = list(_POSIX_SYSTEM_DIRS)
    # Resolve links too (/bin -> /usr/bin, /etc -> /private/etc), but keep the
    # literal path so a missing directory still counts.
    out = [Path(item) for item in raw if item]
    out.extend(item for item in map(_resolved, list(out)) if item is not None)
    return out


def _home_dir() -> Path | None:
    try:
        return _resolved(Path.home())
    except RuntimeError:
        return None


def _is_drive_root(path: Path) -> bool:
    # A UNC share (\\server\share) is its own parent but is a dedicated export.
    return path.parent == path and not path.drive.startswith("\\\\")


def library_root_problem(path: Path) -> str | None:
    """Return why ``path`` cannot be a library directory, or None if it can."""
    target = _resolved(path)
    if target is None or not target.is_absolute():
        return "Invalid directory path"
    if _is_drive_root(target):
        return "A whole drive cannot be a library. Choose a folder inside it."
    if any(part.lower() in _CREDENTIAL_DIR_NAMES for part in target.parts):
        return "This folder can hold credentials and cannot be a library."
    for system in _system_dirs():
        if target.is_relative_to(system) or system.is_relative_to(target):
            return "System folders cannot be a library."
    home = _home_dir()
    if home is not None and home.parent != home:
        if home.is_relative_to(target):
            return "A whole user folder cannot be a library. Choose a folder inside it."
        if any(target.is_relative_to(home / name) for name in _PRIVATE_HOME_DIRS):
            return "This folder can hold private settings and cannot be a library."
    return None


__all__ = ["library_root_problem"]
