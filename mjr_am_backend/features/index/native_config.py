"""Local-only model discovery. No torch imports or weight loading during discovery."""
from __future__ import annotations

import asyncio
import hashlib
import json
import re
from dataclasses import asdict, dataclass
from pathlib import Path

from ...shared import Result, get_logger

logger = get_logger(__name__)
AUTO = "auto"
OFF = "off"


@dataclass(frozen=True)
class Preferences:
    engine: str = "native"
    mode: str = "balanced"
    vision: str = AUTO
    caption: str = AUTO
    tags: bool = True
    video: bool = True
    prompt: bool = False


def parse_preferences(raw: dict) -> Preferences:
    if not isinstance(raw, dict):
        raise ValueError("Invalid AI settings")
    prefs = Preferences(**raw)
    if prefs.engine not in ("native", "legacy") or prefs.mode not in ("fast", "balanced", "quality"):
        raise ValueError("Invalid engine or mode")
    if any(type(x) is not bool for x in (prefs.tags, prefs.video, prefs.prompt)):
        raise ValueError("Invalid option")
    for value in (prefs.caption, prefs.vision):
        if not isinstance(value, str) or not value or len(value) > 512 or re.search(r"[:\x00-\x1f]", value):
            raise ValueError("Invalid model name")
        if any(part in ("", ".", "..") for part in re.split(r"[/\\]", value)):
            raise ValueError("Expected relative model name")
    return prefs


@dataclass(frozen=True)
class Model:
    name: str = ""
    space: str = ""
    dim: int = 0


@dataclass(frozen=True)
class Selection:
    prefs: Preferences
    vision: Model
    caption: Model


def catalog() -> dict[str, list[str]]:
    result: dict[str, list[str]] = {"vision": [], "caption": []}
    for role, category in (("vision", "clip_vision"), ("caption", "text_encoders")):
        try:
            import folder_paths

            result[role] = sorted(
                name for name in folder_paths.get_filename_list(category)
                if name.lower().endswith(".safetensors")
            )
        except (ImportError, AttributeError, OSError, KeyError, RuntimeError, TypeError):
            logger.debug("Comfy model catalog unavailable for %s", category)
    return result


def _auto(options: list[str], role: str, mode: str) -> str:
    priority: tuple[str, ...]
    if role == "vision":
        priority = ("clip_vision_h", "sigclip_vision_patch14_384", "siglip_vision_patch14_384")
    else:
        small = ("gemma4_e2b_it_int8_convrot", "qwen3vl_4b_int8_convrot", "gemma4_e2b_it_bf16")
        large = ("gemma4_e4b_it_fp8_scaled", "gemma4_e4b_it_int8_convrot", "gemma4_e4b_it_bf16")
        priority = large + small if mode == "quality" else small + large
    for stem in priority:
        for option in options:
            if Path(option).stem.lower() == stem:
                return option
    return ""


def _vision_dimension(path: Path) -> int:
    with path.open("rb") as stream:
        size = int.from_bytes(stream.read(8), "little")
        if not 0 < size <= 16_000_000:
            return 0
        header = json.loads(stream.read(size))
    for suffix in ("visual_projection.weight", "vision_model.embeddings.patch_embedding.weight"):
        for key, tensor in header.items():
            if key.endswith(suffix):
                dim = int(tensor["shape"][0])
                return dim if 0 < dim <= 8192 else 0
    return 0


def resolve(prefs: Preferences, options: dict[str, list[str]]) -> Selection:
    def model(role: str) -> Model:
        selected = getattr(prefs, role)
        if selected == OFF or prefs.engine != "native":
            return Model()
        name = _auto(options[role], role, prefs.mode) if selected == AUTO else selected
        if not name or name not in options[role]:
            return Model()
        try:
            import folder_paths

            category = "clip_vision" if role == "vision" else "text_encoders"
            path = Path(folder_paths.get_full_path_or_raise(category, name))
            stat = path.stat()
            dim = _vision_dimension(path) if role == "vision" else 0
            if role == "vision" and not dim:
                return Model()
            recipe = "rgb-center-mean-l2-v1" if dim else f"describe-v1:{prefs.mode}:{prefs.tags}:{prefs.prompt}"
            identity = (str(path.resolve()), stat.st_size, stat.st_mtime_ns, dim, recipe)
            key = hashlib.sha256(repr(identity).encode()).hexdigest()
            return Model(name, key, dim)
        except (ImportError, OSError, ValueError, TypeError, KeyError, IndexError, AttributeError, RuntimeError):
            return Model()

    return Selection(prefs, model("vision"), model("caption"))


def public_config(selection: Selection, options: dict) -> dict:
    return {"prefs": asdict(selection.prefs), "models": options,
            "resolved": {"vision": selection.vision.name, "caption": selection.caption.name},
            "dim": selection.vision.dim}


async def configure(services: dict, patch: dict | None = None) -> Result:
    from .vector_runtime import _get_vector_runtime_lock

    async with _get_vector_runtime_lock(services):
        db = services["db"]
        current = services.get("ai_selection")
        prefs = current.prefs if current else Preferences()
        if current is None:
            row = await db.aquery("SELECT prefs FROM vec.ai_config WHERE id=1")
            if not row.ok:
                return Result.Err("DB_ERROR", "Could not read AI preferences")
            if row.data:
                try:
                    prefs = parse_preferences(json.loads(row.data[0]["prefs"]))
                except (TypeError, KeyError, ValueError):
                    logger.warning("Invalid AI preferences, using local defaults")
        options = await asyncio.to_thread(catalog)
        if patch is not None:
            if not isinstance(patch, dict):
                return Result.Err("INVALID_INPUT", "Expected an AI settings object")
            try:
                changed = parse_preferences({**asdict(prefs), **patch})
            except (TypeError, ValueError):
                return Result.Err("INVALID_INPUT", "Invalid AI preferences")
            for role in ("vision", "caption"):
                name = getattr(changed, role)
                if name not in (AUTO, OFF, getattr(prefs, role)) and name not in options[role]:
                    return Result.Err("INVALID_INPUT", "Select an installed model or disable this feature")
            prefs = changed
        selection = await asyncio.to_thread(resolve, prefs, options)
        if current != selection:
            saved = await db.aexecute(
                "INSERT INTO vec.ai_config(id,prefs,engine,visual,linguistic) VALUES(1,?,?,?,?) "
                "ON CONFLICT(id) DO UPDATE SET prefs=excluded.prefs, engine=excluded.engine, "
                "visual=excluded.visual, linguistic=excluded.linguistic",
                (json.dumps(asdict(prefs)), prefs.engine, selection.vision.space, selection.caption.space),
            )
            if not saved.ok:
                return Result.Err("DB_ERROR", "Could not save AI preferences")
            probe = services.pop("_native_test", None)
            if probe is not None and not probe.done():
                probe.cancel()
            services.pop("native_test_status", None)
            old = services.pop("vector_service", None)
            services.pop("vector_searcher", None)
            if old is not None:
                old.retired = True
                old.unload_models()
            services["ai_selection"] = selection
            index = services.get("index")
            if index is not None and hasattr(index, "set_vector_services"):
                index.set_vector_services(None, None)
        elif patch is not None:
            service = services.get("vector_service")
            if service is not None and getattr(service, "native", False):
                service.errors.clear()
        return Result.Ok(public_config(selection, options))
