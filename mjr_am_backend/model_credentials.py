"""Keep Majoor's model credential out of the process environment and subprocesses."""

from __future__ import annotations

from pathlib import Path

from mjr_am_shared.runtime_env import get_env

_model_token = ""


def set_model_token(token: str) -> None:
    global _model_token
    _model_token = str(token or "").strip()


def model_auth_kwargs(model_name: str) -> dict[str, str | bool]:
    """Pass the credential explicitly only to the official Hugging Face client."""
    endpoint = str(get_env("HF_ENDPOINT") or "https://huggingface.co").rstrip("/")
    if endpoint != "https://huggingface.co":
        return {"token": False}
    if not _model_token:
        return {}
    if "://" in model_name or Path(model_name).is_absolute() or Path(model_name).is_dir():
        return {"token": False}
    return {"token": _model_token}
