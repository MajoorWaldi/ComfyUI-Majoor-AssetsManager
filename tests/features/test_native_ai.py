import asyncio
import json
import sqlite3
import sys
from contextlib import nullcontext
from types import SimpleNamespace

import pytest
from mjr_am_backend.adapters.db.schema_native_ai import NATIVE_SCHEMA
from mjr_am_backend.adapters.db.schema_sql import VEC_SCHEMA
from mjr_am_backend.features.index import native_ai, native_config
from mjr_am_backend.features.index.native_ai import NativeAI, parse_caption
from mjr_am_backend.features.index.native_config import Model, Preferences, Selection
from mjr_am_backend.features.index.vector_indexer import index_asset_vector
from mjr_am_backend.features.index.vector_searcher import VectorSearcher
from mjr_am_backend.routes.db_maintenance.vector_runtime import backfill_missing_asset_vectors
from mjr_am_backend.shared import Result


class DB:
    def __init__(self):
        self.conn = sqlite3.connect(":memory:")
        self.conn.row_factory = sqlite3.Row
        self.conn.executescript("""
            ATTACH DATABASE ':memory:' AS vec;
            CREATE TABLE assets(id INTEGER PRIMARY KEY, filepath TEXT, kind TEXT, source TEXT, enhanced_caption TEXT);
            CREATE TABLE asset_metadata(asset_id INTEGER, metadata_raw TEXT);
        """ + VEC_SCHEMA + """
            INSERT INTO vec.asset_embeddings(asset_id,vector,model_name) VALUES(1,X'FF','original');
        """ + NATIVE_SCHEMA)

    async def aquery(self, sql, params=()):
        return Result.Ok([dict(r) for r in self.conn.execute(sql, params)])

    async def aexecute(self, sql, params=()):
        return Result.Ok(self.conn.execute(sql, params).rowcount)


@pytest.fixture()
def db(tmp_path, monkeypatch):
    monkeypatch.setenv("MJR_AM_ENABLE_VECTOR_SEARCH", "1")
    monkeypatch.setattr(native_ai, "is_vector_caption_on_index_enabled", lambda: True)
    database = DB()
    for i in (1, 2):
        path = tmp_path / f"{i}.png"
        path.write_bytes(b"fixture")
        database.conn.execute("INSERT INTO assets VALUES(?,?,?,?,?)", (i, str(path), "image", "output", "manual"))
    yield database
    database.conn.close()


def service(db, visual="h", text="gemma"):
    sel = Selection(Preferences(), Model(visual, visual, 2), Model(text, text))
    db.conn.execute("INSERT OR REPLACE INTO vec.ai_config VALUES(1,'{}','native',?,?)", (visual, text))
    return NativeAI(sel)


async def fill(db, ai):
    return await backfill_missing_asset_vectors(
        db, ai, normalize_scope_fn=str, wait_for_priority_window_fn=lambda: asyncio.sleep(0), batch_size=1,
    )


@pytest.mark.asyncio
async def test_backfill_separates_spaces_and_preserves_legacy(db):
    calls = []

    async def fake(role, path, *_args):
        calls.append(role)
        if role == "vision":
            return Result.Ok([1.0, 0.0])
        return Result.Ok(("green square", ["vert", "square"]))

    ai = service(db)
    ai.infer = fake
    assert (await fill(db, ai)).data["indexed"] == 2
    assert (await fill(db, ai)).data["candidate_total"] == 0
    assert calls == ["vision", "caption"] * 2
    hits = await VectorSearcher(db, ai).search_by_text('vert " OR *')
    assert hits.ok and {hit["asset_id"] for hit in hits.data} == {1, 2}
    assert (await native_ai.numpy_neighbors(db, [1.0, 0.0], 5, {1})).data == [{"asset_id": 2, "score": 1.0}]
    calls.clear()
    ai = service(db, visual="new")
    ai.infer = fake
    assert (await fill(db, ai)).data["indexed"] == 2
    assert calls == ["vision", "vision"]
    calls.clear()
    ai = service(db, text="other")
    ai.infer = fake
    assert (await native_ai.search_labels(db, "vert", 5)).data == []
    assert (await fill(db, ai)).data["indexed"] == 2
    assert calls == ["caption", "caption"]
    assert db.conn.execute("SELECT enhanced_caption FROM assets WHERE id=1").fetchone()[0] == "manual"
    db.conn.execute("UPDATE vec.ai_config SET engine='legacy'")
    assert db.conn.execute("SELECT vector FROM vec.active_embeddings WHERE asset_id=1").fetchone()[0] == b"\xff"


@pytest.mark.asyncio
async def test_missing_model_skips_independently(db):
    assert (await fill(db, service(db, "", ""))).data["candidate_total"] == 0
    ai = service(db, "", "gemma")

    async def caption(role, *_args):
        assert role == "caption"
        return Result.Ok(("red square", ["red"]))

    ai.infer = caption
    assert (await fill(db, ai)).data["indexed"] == 2
    assert (await fill(db, ai)).data["candidate_total"] == 0
    assert (await native_ai.search_labels(db, "red", 5)).data
    db.conn.execute("DELETE FROM vec.ai_labels")
    assert not db.conn.execute("SELECT 1 FROM vec.ai_fts").fetchall()


@pytest.mark.asyncio
async def test_retired_service_and_missing_file_never_load_fallback(db, monkeypatch):
    ai = service(db, "missing", "")
    calls = []

    def fail(role):
        calls.append(role)
        raise FileNotFoundError()

    # Reach the missing-file path even on CI runners without ComfyUI's torch.
    monkeypatch.setitem(sys.modules, "torch", SimpleNamespace(inference_mode=nullcontext))
    monkeypatch.setattr(ai, "_load", fail)
    monkeypatch.setattr(native_ai, "_images", lambda *_args: [None])
    monkeypatch.setattr(native_ai, "is_generation_busy", lambda **_: False)
    assert (await fill(db, ai)).data["indexed"] == 0
    assert calls == ["vision"]
    assert ai.get_runtime_status()["degraded"]
    ai.retired = True
    assert not (await index_asset_vector(db, ai, 1, "x", "image")).data


@pytest.mark.asyncio
async def test_preferences_persist_and_reject_unknown_files(db, monkeypatch):
    monkeypatch.setattr(native_config, "catalog", lambda: {"vision": [], "caption": []})
    svc = {"db": db}
    assert (await native_config.configure(svc, {"mode": "fast", "vision": "off"})).ok
    for name in ("bad.safetensors", "../model", "C:/file", "https://example.org/a"):
        assert not (await native_config.configure(svc, {"vision": name})).ok
    restored = await native_config.configure({"db": db})
    assert restored.data["prefs"]["mode"] == "fast" and restored.data["prefs"]["vision"] == "off"


def test_caption_suggestions():
    raw = json.dumps({"caption": "  A square  ", "tags": ["#Blue", "blue", "X" * 100, 1]})
    assert parse_caption(raw, True) == ("A square", ["blue"])
    assert parse_caption(raw, False) == ("A square", [])
    with pytest.raises(ValueError):
        parse_caption('{"caption":', True)


def test_gallery_does_not_materialize_all_embeddings(db):
    plan = db.conn.execute("EXPLAIN QUERY PLAN SELECT a.id, e.auto_tags, length(e.vector) FROM assets a "
                           "LEFT JOIN vec.active_embeddings e ON e.asset_id=a.id WHERE a.id IN (1,2)")
    assert not any("MATERIALIZE" in row[3] for row in plan)


@pytest.mark.asyncio
async def test_native_video_and_invalid_probe(monkeypatch):
    service = NativeAI(Selection(Preferences(), Model(), Model()))
    calls = []

    async def infer(role, path=None, video=False):
        calls.append((path, video))
        return Result.Err("METADATA_FAILED", "Invalid output")

    monkeypatch.setattr(service, "infer", infer)
    for path in ("a.AVI", "b.m4v", "c.jpg"):
        await service.generate_enhanced_caption(path)
    assert calls == [("a.AVI", True), ("b.m4v", True), ("c.jpg", False)]
    assert (await service.test_models()).data == {"vision": "Invalid output", "caption": "Invalid output"}


@pytest.mark.asyncio
async def test_changing_models_stops_previous_probe(db, monkeypatch):
    monkeypatch.setattr(native_config, "catalog", lambda: {"vision": [], "caption": []})
    services = {"db": db}
    assert (await native_config.configure(services)).ok
    probe = asyncio.create_task(asyncio.sleep(60))
    services.update(_native_test=probe, native_test_status={"running": True})
    assert (await native_config.configure(services, {"mode": "quality"})).ok
    with pytest.raises(asyncio.CancelledError):
        await probe
    assert "native_test_status" not in services and "_native_test" not in services


@pytest.mark.asyncio
async def test_retired_caption_is_not_written(db, monkeypatch):
    from mjr_am_backend.features.index.native_index import describe

    ai = service(db)

    async def switch_model(*args):
        ai.retired = True
        return Result.Ok(("obsolete", ["old"]))

    monkeypatch.setattr(ai, "infer", switch_model)
    path = db.conn.execute("SELECT filepath FROM assets WHERE id=1").fetchone()[0]
    result = await describe(db, ai, 1, path, False)
    assert result.ok and result.data is None
    assert not db.conn.execute("SELECT 1 FROM vec.ai_labels").fetchall()
