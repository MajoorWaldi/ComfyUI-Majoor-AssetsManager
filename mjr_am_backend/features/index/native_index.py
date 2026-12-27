"""Persist independent, resumable native tasks without changing historical or manual metadata."""
import json

from ...shared import Result
from .vector_service import vector_to_blob


def pending_sql(service):
    if getattr(service, "native", False) is not True:
        return "(ae.asset_id IS NULL OR ae.vector IS NULL OR length(ae.vector) = 0)"
    tasks = []
    if service.available("vision"):
        tasks.append("ae.vector IS NULL")
    if service.wants_text and service.available("caption"):
        tasks.append("ae.native_caption IS NULL")
    if not tasks:
        return "0"
    kinds = "" if service.selection.prefs.video else "a.kind='image' AND "
    return kinds + "(" + " OR ".join(tasks) + ")"


async def describe(db, service, asset_id, path, video, prompt=""):
    result = await service.infer("caption", path, video, prompt)
    if not result.ok or not result.data:
        return result
    if service.retired:
        return Result.Ok(None)
    caption, tags = result.data
    write = await db.aexecute(
        "INSERT INTO vec.ai_labels(asset_id,space,caption,auto_tags) "
        "SELECT id,?,?,? FROM assets WHERE id=? AND filepath=? "
        "ON CONFLICT(space,asset_id) DO UPDATE SET caption=excluded.caption,auto_tags=excluded.auto_tags",
        (service.selection.caption.space, caption, json.dumps(tags, ensure_ascii=False), asset_id, path),
    )
    if not write.ok:
        return Result.Err("DB_ERROR", write.error or "Failed to write caption")
    return Result.Ok(caption)


async def index_native(db, service, asset_id, path, kind, prompt, force=False):
    video = kind == "video"
    if service.retired or (video and not service.selection.prefs.video):
        return Result.Ok(False)
    existing = await db.aquery(
        "SELECT vector IS NOT NULL AS visual, native_caption IS NOT NULL AS labeled "
        "FROM vec.active_embeddings WHERE asset_id=?", (asset_id,),
    )
    if not existing.ok:
        return Result.Err("DB_ERROR", existing.error or "AI index unavailable")
    state = {} if force else (existing.data or [{}])[0]
    saved = False
    if not state.get("visual") and service.available("vision"):
        features = await service.infer("vision", path, video)
        if features.ok and features.data and not service.retired:
            write = await db.aexecute(
                "INSERT INTO vec.ai_vectors(asset_id,space,vector) "
                "SELECT id,?,? FROM assets WHERE id=? AND filepath=? "
                "ON CONFLICT(space,asset_id) DO UPDATE SET vector=excluded.vector",
                (service.selection.vision.space, vector_to_blob(features.data), asset_id, path),
            )
            if not write.ok:
                return Result.Err("DB_ERROR", write.error or "Failed to write visual features")
            saved = True
    if not state.get("labeled") and service.wants_text and service.available("caption"):
        result = await describe(db, service, asset_id, path, video, prompt)
        if result.ok and result.data:
            saved = True
        elif not result.ok and result.code == "DB_ERROR":
            return result
    return Result.Ok(saved)
