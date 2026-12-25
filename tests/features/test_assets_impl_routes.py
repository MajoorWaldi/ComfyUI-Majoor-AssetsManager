import asyncio
import json
from pathlib import Path

import pytest
from aiohttp import web
from aiohttp.test_utils import make_mocked_request
from mjr_am_backend.routes.handlers import assets_impl as m
from mjr_am_backend.routes.handlers.asset_docs import register_asset_docs_routes
from mjr_am_backend.shared import Result


def _app():
    app = web.Application()
    routes = web.RouteTableDef()
    m.register_asset_routes(routes)
    register_asset_docs_routes(routes)
    app.add_routes(routes)
    return app


@pytest.mark.asyncio
async def test_assets_list_routes_success():
    app = _app()
    req = make_mocked_request("GET", "/mjr/am/routes", app=app)
    match = await app.router.resolve(req)
    resp = await match.handler(req)
    payload = json.loads(resp.text)
    assert payload.get("ok") is True
    assert any((r or {}).get("path") == "/mjr/am/asset/tags" for r in payload.get("data", {}).get("routes", []))


@pytest.mark.asyncio
async def test_retry_services_csrf_and_success_and_failure(monkeypatch):
    app = _app()

    monkeypatch.setattr(m, "_csrf_error", lambda _request: "bad")
    req1 = make_mocked_request("POST", "/mjr/am/retry-services", app=app)
    match1 = await app.router.resolve(req1)
    resp1 = await match1.handler(req1)
    payload1 = json.loads(resp1.text)
    assert payload1.get("code") == "CSRF"

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    async def _build_services_ok(force=True):
        _ = force
        return {"ok": True}

    monkeypatch.setattr(m, "_build_services", _build_services_ok)
    req2 = make_mocked_request("POST", "/mjr/am/retry-services", app=app)
    match2 = await app.router.resolve(req2)
    resp2 = await match2.handler(req2)
    payload2 = json.loads(resp2.text)
    assert payload2.get("ok") is True

    async def _build_services_fail(force=True):
        _ = force
        return None

    monkeypatch.setattr(m, "_build_services", _build_services_fail)
    monkeypatch.setattr(m, "get_services_error", lambda: "boom")
    req3 = make_mocked_request("POST", "/mjr/am/retry-services", app=app)
    match3 = await app.router.resolve(req3)
    resp3 = await match3.handler(req3)
    payload3 = json.loads(resp3.text)
    assert payload3.get("code") == "SERVICE_UNAVAILABLE"


@pytest.mark.asyncio
async def test_asset_tags_validation_branches(monkeypatch):
    app = _app()

    class _Index:
        called = None

        async def update_asset_tags(self, asset_id, tags):
            self.called = (asset_id, tags)
            return Result.Err("UPDATE_FAILED", "forced")

    idx = _Index()

    async def _require_services():
        return {"index": idx}, None

    async def _read_json_not_list(_request):
        return Result.Ok({"asset_id": 1, "tags": "x"})

    async def _read_json_too_many(_request):
        return Result.Ok({"asset_id": 1, "tags": [str(i) for i in range(m.MAX_TAGS_PER_ASSET + 1)]})

    async def _read_json_sanitize(_request):
        return Result.Ok(
            {
                "asset_id": "7",
                "tags": [" Cat ", "cat", "", "Dog", 42, "x" * 300],
            }
        )

    async def _prefs(_svc):
        return {}

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _require_services)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))

    monkeypatch.setattr(m, "_read_json", _read_json_not_list)
    req1 = make_mocked_request("POST", "/mjr/am/asset/tags", app=app)
    match1 = await app.router.resolve(req1)
    resp1 = await match1.handler(req1)
    payload1 = json.loads(resp1.text)
    assert payload1.get("code") == "INVALID_INPUT"

    monkeypatch.setattr(m, "_read_json", _read_json_too_many)
    req2 = make_mocked_request("POST", "/mjr/am/asset/tags", app=app)
    match2 = await app.router.resolve(req2)
    resp2 = await match2.handler(req2)
    payload2 = json.loads(resp2.text)
    assert payload2.get("code") == "INVALID_INPUT"

    monkeypatch.setattr(m, "_read_json", _read_json_sanitize)
    req3 = make_mocked_request("POST", "/mjr/am/asset/tags", app=app)
    match3 = await app.router.resolve(req3)
    resp3 = await match3.handler(req3)
    payload3 = json.loads(resp3.text)
    assert payload3.get("ok") is False
    assert idx.called == (7, ["Cat", "Dog"])


@pytest.mark.asyncio
async def test_asset_tags_limit_applies_after_sanitization(monkeypatch):
    app = _app()

    class _Index:
        called = None

        async def update_asset_tags(self, asset_id, tags):
            self.called = (asset_id, tags)
            return Result.Ok({"asset_id": asset_id, "tags": tags})

    idx = _Index()

    async def _require_services():
        return {"index": idx}, None

    async def _prefs(_svc):
        return {}

    sanitized_unique = [f"tag-{i}" for i in range(m.MAX_TAGS_PER_ASSET)]
    raw_tags = sanitized_unique + ["tag-0", "", "x" * 300, "tag-1"]

    async def _read_json(_request):
        return Result.Ok({"asset_id": 9, "tags": raw_tags})

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _require_services)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_read_json", _read_json)

    req = make_mocked_request("POST", "/mjr/am/asset/tags", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)

    assert payload.get("ok") is True
    assert idx.called == (9, sanitized_unique)


@pytest.mark.asyncio
async def test_download_asset_not_found(monkeypatch, tmp_path: Path):
    app = web.Application()
    app.router.add_get("/mjr/am/asset/download", m.download_asset)
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(
        m,
        "resolve_download_path",
        lambda _filepath, *, normalize_path, is_resolved_path_allowed, logger: web.Response(
            status=404,
            text="File not found",
        ),
    )

    req = make_mocked_request("GET", "/mjr/am/asset/download?filepath=x.png", app=app)
    match = await app.router.resolve(req)
    resp = await match.handler(req)
    assert resp.status == 404


def _json(resp):
    return json.loads(resp.text)


class _DummyTx:
    async def __aenter__(self):
        return self

    async def __aexit__(self, exc_type, exc, tb):
        return False


class _DummyDB:
    def __init__(self):
        self.queries = []
        self.execs = []
        self.query_rows = []

    async def aquery(self, sql, params=()):
        self.queries.append((sql, params))
        if "FROM assets WHERE id" in sql:
            return Result.Ok(self.query_rows)
        if "FROM asset_metadata" in sql:
            return Result.Ok([{"rating": 4, "tags": '["a","b"]'}])
        return Result.Ok([])

    async def aquery_in(self, _sql, _column, values):
        return Result.Ok([{"id": int(v), "filepath": str(Path("tmp") / f"{int(v)}.png")} for v in values])

    async def aexecute(self, sql, params=()):
        self.execs.append((sql, params))
        return Result.Ok(1)

    def atransaction(self, mode="immediate"):
        _ = mode
        return _DummyTx()


@pytest.mark.asyncio
async def test_asset_rating_paths(monkeypatch):
    app = _app()

    class _Index:
        async def update_asset_rating(self, asset_id, rating):
            return Result.Ok({"id": asset_id, "rating": rating})

    async def _prefs(_svc):
        return {}

    async def _require_services():
        return {"index": _Index()}, None

    async def _read_json_bad(_request):
        return Result.Ok({"asset_id": "x", "rating": 3})

    async def _read_json_good(_request):
        return Result.Ok({"asset_id": 8, "rating": 999})

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _require_services)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))

    monkeypatch.setattr(m, "_read_json", _read_json_bad)
    req1 = make_mocked_request("POST", "/mjr/am/asset/rating", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert _json(resp1).get("code") == "INVALID_INPUT"

    monkeypatch.setattr(m, "_read_json", _read_json_good)
    req2 = make_mocked_request("POST", "/mjr/am/asset/rating", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    data2 = _json(resp2)
    assert data2.get("ok") is True


@pytest.mark.asyncio
async def test_asset_rating_writes_audit_log(monkeypatch):
    app = _app()
    calls = []

    class _Index:
        async def update_asset_rating(self, asset_id, rating):
            return Result.Ok({"id": asset_id, "rating": rating})

    async def _prefs(_svc):
        return {}

    async def _require_services():
        return {"index": _Index(), "db": object()}, None

    async def _read_json(_request):
        return Result.Ok({"asset_id": 8, "rating": 4})

    async def _audit_log_write(_services, **kwargs):
        calls.append(kwargs)
        return True

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _require_services)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_read_json", _read_json)
    monkeypatch.setattr(m, "audit_log_write", _audit_log_write)

    req = make_mocked_request("POST", "/mjr/am/asset/rating", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("ok") is True
    assert len(calls) == 1
    assert calls[0]["operation"] == "asset_rating"
    assert calls[0]["target"] == "asset:8"


@pytest.mark.asyncio
async def test_asset_tags_rate_limit_and_read_error(monkeypatch):
    app = _app()

    async def _require_services():
        return {"index": object()}, None

    async def _prefs(_svc):
        return {}

    async def _read_json_err(_request):
        return Result.Err("INVALID_JSON", "bad")

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _require_services)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))

    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (False, 9))
    req1 = make_mocked_request("POST", "/mjr/am/asset/tags", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert _json(resp1).get("code") == "RATE_LIMITED"

    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_read_json", _read_json_err)
    req2 = make_mocked_request("POST", "/mjr/am/asset/tags", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert _json(resp2).get("code") == "INVALID_JSON"


@pytest.mark.asyncio
@pytest.mark.parametrize("local,allowed,expected", [(False, True, "FORBIDDEN"), (True, False, "FORBIDDEN"), (True, True, "DEGRADED")])
async def test_open_in_folder_main_branches(monkeypatch, tmp_path: Path, local, allowed, expected):
    monkeypatch.setattr(m, "_is_direct_local_request", lambda _request: local)
    monkeypatch.setattr(m, "library_path_candidate", Path)
    app = _app()
    f = tmp_path / "a.png"
    f.write_bytes(b"x")

    db = _DummyDB()
    db.query_rows = [{"filepath": str(f)}]

    async def _require_services():
        return {"db": db}, None

    async def _prefs(_svc):
        return {}

    async def _read_json(_request):
        return Result.Ok({"asset_id": 1})

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _require_services)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_read_json", _read_json)
    monkeypatch.setattr(m, "_is_resolved_path_allowed", lambda _p: allowed)
    attempted = []
    monkeypatch.setattr("shutil.which", lambda cmd: attempted.append(cmd))

    req1 = make_mocked_request("POST", "/mjr/am/open-in-folder", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    payload = _json(resp1)
    assert payload.get("code") == expected
    assert bool(attempted) == (local and allowed)


@pytest.mark.asyncio
async def test_get_tags_success_and_error(monkeypatch):
    app = _app()

    class _Index1:
        async def get_all_tags(self):
            return Result.Ok(["x", "y"])

    async def _s1():
        return {"index": _Index1()}, None

    monkeypatch.setattr(m, "_require_services", _s1)
    req1 = make_mocked_request("GET", "/mjr/am/tags", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert _json(resp1).get("ok") is True

    class _Index2:
        async def get_all_tags(self):
            raise RuntimeError("boom")

    async def _s2():
        return {"index": _Index2()}, None

    monkeypatch.setattr(m, "_require_services", _s2)
    req2 = make_mocked_request("GET", "/mjr/am/tags", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert _json(resp2).get("code") == "DB_ERROR"

@pytest.mark.asyncio
async def test_delete_asset_validation_paths(monkeypatch, tmp_path: Path):
    app = _app()

    async def _prefs(_svc):
        return {}

    async def _svc_none():
        return {}, Result.Err("SERVICE_UNAVAILABLE", "x")

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc_none)
    req0 = make_mocked_request("POST", "/mjr/am/asset/delete", app=app)
    resp0 = await (await app.router.resolve(req0)).handler(req0)
    assert _json(resp0).get("code") == "SERVICE_UNAVAILABLE"

    db = _DummyDB()

    async def _svc_ok():
        return {"db": db}, None

    async def _read_json(_request):
        return Result.Ok({})

    monkeypatch.setattr(m, "_require_services", _svc_ok)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_read_json", _read_json)

    req1 = make_mocked_request("POST", "/mjr/am/asset/delete", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert _json(resp1).get("code") == "INVALID_INPUT"

    f = tmp_path / "d.png"
    f.write_bytes(b"z")

    async def _read_json2(_request):
        return Result.Ok({"filepath": str(f)})

    monkeypatch.setattr(m, "_read_json", _read_json2)
    monkeypatch.setattr(m, "_normalize_path", lambda v: Path(v) if v else None)
    monkeypatch.setattr(m, "_is_resolved_path_allowed", lambda _p: True)
    monkeypatch.setattr(m, "_delete_file_safe", lambda _p: Result.Ok(True))

    req2 = make_mocked_request("POST", "/mjr/am/asset/delete", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert _json(resp2).get("ok") is True


@pytest.mark.asyncio
async def test_rename_asset_validation_and_conflict(monkeypatch, tmp_path: Path):
    app = _app()
    f = tmp_path / "a.png"
    f.write_bytes(b"x")
    conflict = tmp_path / "b.png"
    conflict.write_bytes(b"y")

    db = _DummyDB()
    db.query_rows = [{"filepath": str(f), "filename": "a.png", "source": "output", "root_id": ""}]

    async def _svc_ok():
        return {"db": db, "index": object()}, None

    async def _prefs(_svc):
        return {}

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc_ok)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_is_resolved_path_allowed", lambda _p: True)

    async def _read_missing(_request):
        return Result.Ok({"asset_id": 1})

    monkeypatch.setattr(m, "_read_json", _read_missing)
    req1 = make_mocked_request("POST", "/mjr/am/asset/rename", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert _json(resp1).get("code") == "INVALID_INPUT"

    async def _read_conflict(_request):
        return Result.Ok({"asset_id": 1, "new_name": conflict.name})

    monkeypatch.setattr(m, "_read_json", _read_conflict)
    req2 = make_mocked_request("POST", "/mjr/am/asset/rename", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert _json(resp2).get("code") == "CONFLICT"


@pytest.mark.asyncio
async def test_rename_asset_conflict_writes_audit_log(monkeypatch, tmp_path: Path):
    app = _app()
    calls = []
    f = tmp_path / "a.png"
    f.write_bytes(b"x")
    conflict = tmp_path / "b.png"
    conflict.write_bytes(b"y")

    db = _DummyDB()
    db.query_rows = [{"filepath": str(f), "filename": "a.png", "source": "output", "root_id": ""}]

    async def _svc_ok():
        return {"db": db, "index": object()}, None

    async def _prefs(_svc):
        return {}

    async def _read_conflict(_request):
        return Result.Ok({"asset_id": 1, "new_name": conflict.name})

    async def _audit_log_write(_services, **kwargs):
        calls.append(kwargs)
        return True

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc_ok)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_is_resolved_path_allowed", lambda _p: True)
    monkeypatch.setattr(m, "_read_json", _read_conflict)
    monkeypatch.setattr(m, "audit_log_write", _audit_log_write)

    req = make_mocked_request("POST", "/mjr/am/asset/rename", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("code") == "CONFLICT"
    assert len(calls) == 1
    assert calls[0]["operation"] == "asset_rename"
    assert calls[0]["details"]["new_name"] == "b.png"


@pytest.mark.asyncio
async def test_assets_delete_bulk_paths(monkeypatch, tmp_path: Path):
    app = _app()

    files = []
    for i in [1, 2]:
        p = tmp_path / f"{i}.png"
        p.write_bytes(b"x")
        files.append(p)

    db = _DummyDB()

    async def _svc_ok():
        return {"db": db}, None

    async def _prefs(_svc):
        return {}

    async def _read_json_invalid(_request):
        return Result.Ok({"ids": "bad"})

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc_ok)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_normalize_path", lambda v: Path(v) if v else None)
    monkeypatch.setattr(m, "_is_path_allowed", lambda *_args, **_kwargs: True)
    monkeypatch.setattr(m, "_is_path_allowed_custom", lambda *_args, **_kwargs: False)
    monkeypatch.setattr(m, "_is_resolved_path_allowed", lambda _p: True)

    monkeypatch.setattr(m, "_read_json", _read_json_invalid)
    req1 = make_mocked_request("POST", "/mjr/am/assets/delete", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert _json(resp1).get("code") == "INVALID_INPUT"

    async def _read_json_ok(_request):
        return Result.Ok({"ids": [1, 2]})

    async def _aquery_in(_sql, _col, values):
        return Result.Ok([{"id": 1, "filepath": str(files[0])}, {"id": 2, "filepath": str(files[1])}])

    monkeypatch.setattr(db, "aquery_in", _aquery_in)
    monkeypatch.setattr(m, "_read_json", _read_json_ok)
    monkeypatch.setattr(m, "_delete_file_safe", lambda _p: Result.Ok(True))

    req2 = make_mocked_request("POST", "/mjr/am/assets/delete", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert _json(resp2).get("ok") is True


@pytest.mark.asyncio
async def test_assets_delete_bulk_not_found_reports_missing_ids(monkeypatch, tmp_path: Path):
    app = _app()

    p = tmp_path / "1.png"
    p.write_bytes(b"x")

    db = _DummyDB()

    async def _svc_ok():
        return {"db": db}, None

    async def _prefs(_svc):
        return {}

    async def _read_json_ok(_request):
        return Result.Ok({"ids": [1, 2]})

    async def _aquery_in(_sql, _col, values):
        return Result.Ok([{"id": 1, "filepath": str(p)}])

    monkeypatch.setattr(db, "aquery_in", _aquery_in)
    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc_ok)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_normalize_path", lambda v: Path(v) if v else None)
    monkeypatch.setattr(m, "_is_path_allowed", lambda *_args, **_kwargs: True)
    monkeypatch.setattr(m, "_is_path_allowed_custom", lambda *_args, **_kwargs: False)
    monkeypatch.setattr(m, "_is_resolved_path_allowed", lambda _p: True)
    monkeypatch.setattr(m, "_read_json", _read_json_ok)

    req = make_mocked_request("POST", "/mjr/am/assets/delete", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("code") == "NOT_FOUND"
    assert payload.get("error") == "Assets not found: [2]"
    assert payload.get("meta", {}).get("missing_ids") == [2]


@pytest.mark.asyncio
async def test_assets_delete_bulk_forbidden_reports_rejected_ids(monkeypatch, tmp_path: Path):
    app = _app()

    files = []
    for i in [1, 2]:
        p = tmp_path / f"{i}.png"
        p.write_bytes(b"x")
        files.append(p)

    db = _DummyDB()

    async def _svc_ok():
        return {"db": db}, None

    async def _prefs(_svc):
        return {}

    async def _read_json_ok(_request):
        return Result.Ok({"ids": [1, 2]})

    async def _aquery_in(_sql, _col, values):
        return Result.Ok(
            [{"id": 1, "filepath": str(files[0])}, {"id": 2, "filepath": str(files[1])}]
        )

    monkeypatch.setattr(db, "aquery_in", _aquery_in)
    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc_ok)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_normalize_path", lambda v: Path(v) if v else None)
    monkeypatch.setattr(m, "_is_path_allowed", lambda p: p != files[1])
    monkeypatch.setattr(m, "_is_path_allowed_custom", lambda *_args, **_kwargs: False)
    monkeypatch.setattr(m, "_is_resolved_path_allowed", lambda _p: True)
    monkeypatch.setattr(m, "_read_json", _read_json_ok)

    req = make_mocked_request("POST", "/mjr/am/assets/delete", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("code") == "FORBIDDEN"
    assert payload.get("error") == "Path for asset ID 2 is not within allowed roots"
    assert payload.get("meta", {}).get("rejected_ids") == [2]


@pytest.mark.asyncio
async def test_assets_delete_bulk_forbidden_collects_all_rejected_ids(
    monkeypatch, tmp_path: Path
):
    app = _app()

    files = []
    for i in [1, 2]:
        p = tmp_path / f"{i}.png"
        p.write_bytes(b"x")
        files.append(p)

    db = _DummyDB()

    async def _svc_ok():
        return {"db": db}, None

    async def _prefs(_svc):
        return {}

    async def _read_json_ok(_request):
        return Result.Ok({"ids": [1, 2]})

    async def _aquery_in(_sql, _col, values):
        return Result.Ok(
            [{"id": 1, "filepath": str(files[0])}, {"id": 2, "filepath": str(files[1])}]
        )

    monkeypatch.setattr(db, "aquery_in", _aquery_in)
    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc_ok)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_normalize_path", lambda v: Path(v) if v else None)
    monkeypatch.setattr(m, "_is_path_allowed", lambda _p: False)
    monkeypatch.setattr(m, "_is_path_allowed_custom", lambda *_args, **_kwargs: False)
    monkeypatch.setattr(m, "_is_resolved_path_allowed", lambda _p: True)
    monkeypatch.setattr(m, "_read_json", _read_json_ok)

    req = make_mocked_request("POST", "/mjr/am/assets/delete", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("code") == "FORBIDDEN"
    assert payload.get("error") == "Path for asset ID 1 is not within allowed roots"
    assert payload.get("meta", {}).get("rejected_ids") == [1, 2]


@pytest.mark.asyncio
async def test_assets_delete_writes_audit_log(monkeypatch, tmp_path: Path):
    app = _app()
    calls = []
    files = []
    for i in [1, 2]:
        p = tmp_path / f"{i}.png"
        p.write_bytes(b"x")
        files.append(p)

    db = _DummyDB()

    async def _svc_ok():
        return {"db": db}, None

    async def _prefs(_svc):
        return {}

    async def _read_json_ok(_request):
        return Result.Ok({"ids": [1, 2]})

    async def _aquery_in(_sql, _col, values):
        return Result.Ok([{"id": 1, "filepath": str(files[0])}, {"id": 2, "filepath": str(files[1])}])

    async def _audit_log_write(_services, **kwargs):
        calls.append(kwargs)
        return True

    monkeypatch.setattr(db, "aquery_in", _aquery_in)
    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc_ok)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_normalize_path", lambda v: Path(v) if v else None)
    monkeypatch.setattr(m, "_is_path_allowed", lambda *_args, **_kwargs: True)
    monkeypatch.setattr(m, "_is_path_allowed_custom", lambda *_args, **_kwargs: False)
    monkeypatch.setattr(m, "_is_resolved_path_allowed", lambda _p: True)
    monkeypatch.setattr(m, "_read_json", _read_json_ok)
    monkeypatch.setattr(m, "_delete_file_safe", lambda _p: Result.Ok(True))
    monkeypatch.setattr(m, "audit_log_write", _audit_log_write)

    req = make_mocked_request("POST", "/mjr/am/assets/delete", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("ok") is True
    assert len(calls) == 1
    assert calls[0]["operation"] == "assets_delete"


def test_download_helpers_unit(monkeypatch, tmp_path: Path):
    req = make_mocked_request("GET", "/mjr/am/asset/download?preview=true")
    assert m.is_preview_download_request(req) is True

    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (False, 3))
    rl = m.download_rate_limit_response_or_none(
        req,
        preview=False,
        is_loopback_request=m._is_loopback_request,
        check_rate_limit=m._check_rate_limit,
    )
    assert rl is not None and rl.status == 429

    f = tmp_path / "x.png"
    f.write_bytes(b"x")
    monkeypatch.setattr(m, "_normalize_path", lambda _v: f)
    monkeypatch.setattr(m, "_is_resolved_path_allowed", lambda _p: True)
    out = m.resolve_download_path(
        "x",
        normalize_path=m._normalize_path,
        is_resolved_path_allowed=m._is_resolved_path_allowed,
        logger=m.logger,
    )
    assert isinstance(out, Path)

    resp = m.build_download_response(f, preview=True)
    assert resp is not None
    assert m.safe_download_filename('a";\r\n') == "a"
    assert m.safe_download_filename('../x\\y:z.png') == "xyz.png"
    assert m.safe_download_filename('";\r\n') == "download"
    assert ".avif" in m.STRIP_SUPPORTED_EXTS

@pytest.mark.asyncio
async def test_asset_rating_resolve_or_create_path(monkeypatch, tmp_path: Path):
    app = _app()
    f = tmp_path / "q.png"
    f.write_bytes(b"x")

    class _Index:
        async def index_paths(self, *_args, **_kwargs):
            return Result.Ok({})

        async def update_asset_rating(self, asset_id, rating):
            return Result.Ok({"asset_id": asset_id, "rating": rating})

    db = _DummyDB()
    async def _aquery(sql, params=()):
        _ = params
        if "SELECT id FROM assets WHERE filepath" in sql:
            return Result.Ok([{"id": 42}])
        return Result.Ok([])

    monkeypatch.setattr(db, "aquery", _aquery)

    async def _svc():
        return {"index": _Index(), "db": db}, None

    async def _prefs(_svc):
        return {}

    async def _read_json(_request):
        return Result.Ok({"filepath": str(f), "type": "output", "rating": 2})

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_read_json", _read_json)
    monkeypatch.setattr(m, "_normalize_path", lambda v: Path(v) if v else None)
    monkeypatch.setattr(m, "get_runtime_output_root", lambda: str(tmp_path))
    monkeypatch.setattr(m.folder_paths, "get_input_directory", lambda: str(tmp_path / "in"))
    monkeypatch.setattr(m, "_is_within_root", lambda p, r: str(p).startswith(str(r)))

    req = make_mocked_request("POST", "/mjr/am/asset/rating", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("ok") is True


@pytest.mark.asyncio
async def test_rename_asset_success_path(monkeypatch, tmp_path: Path):
    app = _app()
    f = tmp_path / "old.png"
    f.write_bytes(b"x")

    db = _DummyDB()

    async def aquery(sql, params=()):
        if "SELECT filepath, filename, source, root_id FROM assets" in sql:
            return Result.Ok([{"filepath": str(f), "filename": "old.png", "source": "output", "root_id": ""}])
        if "SELECT a.id" in sql:
            return Result.Ok([{"id": 1, "filename": "new.png"}])
        return Result.Ok([])

    monkeypatch.setattr(db, "aquery", aquery)

    class _Index:
        async def index_paths(self, *_args, **_kwargs):
            return Result.Ok({})

    async def _svc():
        return {"db": db, "index": _Index()}, None

    async def _prefs(_svc):
        return {}

    async def _read_json(_request):
        return Result.Ok({"asset_id": 1, "new_name": "new.png"})

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_read_json", _read_json)
    monkeypatch.setattr(m, "_is_resolved_path_allowed", lambda _p: True)

    req = make_mocked_request("POST", "/mjr/am/asset/rename", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert payload.get("data", {}).get("new_name") == "new.png"


@pytest.mark.asyncio
async def test_rename_asset_db_error_rollbacks(monkeypatch, tmp_path: Path):
    app = _app()
    f = tmp_path / "old2.png"
    f.write_bytes(b"x")

    class _DB2(_DummyDB):
        async def aquery(self, sql, params=()):
            if "SELECT filepath, filename, source, root_id FROM assets" in sql:
                return Result.Ok([{"filepath": str(f), "filename": "old2.png", "source": "", "root_id": ""}])
            return Result.Ok([])

        async def aexecute(self, sql, params=()):
            if "UPDATE assets SET" in sql:
                return Result.Err("DB_ERROR", "boom")
            return Result.Ok(1)

    async def _svc():
        return {"db": _DB2(), "index": object()}, None

    async def _prefs(_svc):
        return {}

    async def _read_json(_request):
        return Result.Ok({"asset_id": 1, "new_name": "new2.png"})

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_read_json", _read_json)
    monkeypatch.setattr(m, "_is_resolved_path_allowed", lambda _p: True)

    req = make_mocked_request("POST", "/mjr/am/asset/rename", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("code") == "DB_ERROR"


@pytest.mark.asyncio
async def test_assets_delete_partial_errors(monkeypatch, tmp_path: Path):
    app = _app()

    f1 = tmp_path / "1.png"
    f2 = tmp_path / "2.png"
    f1.write_bytes(b"x")
    f2.write_bytes(b"y")

    db = _DummyDB()

    async def _aquery_in(_sql, _column, _vals):
        return Result.Ok([{"id": 1, "filepath": str(f1)}, {"id": 2, "filepath": str(f2)}])

    monkeypatch.setattr(db, "aquery_in", _aquery_in)

    async def _svc():
        return {"db": db}, None

    async def _prefs(_svc):
        return {}

    async def _read_json(_request):
        return Result.Ok({"ids": [1, 2]})

    def _del(path):
        if str(path).endswith("1.png"):
            return Result.Err("DELETE_FAILED", "nope")
        return Result.Ok(True)

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_read_json", _read_json)
    monkeypatch.setattr(m, "_normalize_path", lambda v: Path(v) if v else None)
    monkeypatch.setattr(m, "_is_path_allowed", lambda *_args, **_kwargs: True)
    monkeypatch.setattr(m, "_is_path_allowed_custom", lambda *_args, **_kwargs: False)
    monkeypatch.setattr(m, "_is_resolved_path_allowed", lambda _p: True)
    monkeypatch.setattr(m, "_delete_file_safe", _del)

    req = make_mocked_request("POST", "/mjr/am/assets/delete", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert payload.get("meta", {}).get("partial") is True


@pytest.mark.asyncio
async def test_open_in_folder_invalid_and_not_found(monkeypatch):
    monkeypatch.setattr(m, "_is_direct_local_request", lambda _request: True)
    app = _app()

    async def _svc():
        return {"db": _DummyDB()}, None

    async def _prefs(_svc):
        return {}

    async def _read_bad(_request):
        return Result.Ok({})

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_read_json", _read_bad)

    req1 = make_mocked_request("POST", "/mjr/am/open-in-folder", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert _json(resp1).get("code") == "INVALID_INPUT"

    monkeypatch.setattr(m, "library_path_candidate", Path)

    async def _read_nf(_request):
        return Result.Ok({"filepath": "C:/not_there.png"})

    monkeypatch.setattr(m, "_read_json", _read_nf)
    monkeypatch.setattr(m, "_normalize_path", lambda v: Path(v) if v else None)
    req2 = make_mocked_request("POST", "/mjr/am/open-in-folder", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert _json(resp2).get("code") == "NOT_FOUND"

@pytest.mark.asyncio
async def test_rename_infer_source_branch(monkeypatch, tmp_path: Path):
    app = _app()
    f = tmp_path / "old3.png"
    f.write_bytes(b"x")

    db = _DummyDB()

    async def aquery(sql, params=()):
        _ = params
        if "SELECT filepath, filename, source, root_id FROM assets" in sql:
            return Result.Ok([{"filepath": str(f), "filename": "old3.png", "source": "", "root_id": ""}])
        if "SELECT a.id" in sql:
            return Result.Ok([{"id": 9}])
        return Result.Ok([])

    monkeypatch.setattr(db, "aquery", aquery)

    class _Index:
        async def index_paths(self, *_args, **_kwargs):
            return Result.Ok({})

    async def _svc():
        return {"db": db, "index": _Index()}, None

    async def _prefs(_svc):
        return {}

    async def _read_json(_request):
        return Result.Ok({"asset_id": 9, "new_name": "new3.png"})

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_read_json", _read_json)
    monkeypatch.setattr(m, "_is_resolved_path_allowed", lambda _p: True)
    monkeypatch.setattr(m, "get_runtime_output_root", lambda: str(tmp_path))
    monkeypatch.setattr(m.folder_paths, "get_input_directory", lambda: str(tmp_path / "in"))
    monkeypatch.setattr(m, "_is_within_root", lambda p, r: str(p).startswith(str(r)))
    monkeypatch.setattr(m, "list_custom_roots", lambda: Result.Ok([]))

    req = make_mocked_request("POST", "/mjr/am/asset/rename", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("ok") is True


@pytest.mark.asyncio
async def test_assets_delete_more_guards(monkeypatch):
    app = _app()

    async def _svc():
        return {"db": _DummyDB()}, None

    async def _prefs(_svc):
        return {}

    async def _read_json_bad_id(_request):
        return Result.Ok({"ids": ["x"]})

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_read_json", _read_json_bad_id)

    req1 = make_mocked_request("POST", "/mjr/am/assets/delete", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert _json(resp1).get("code") == "INVALID_INPUT"


@pytest.mark.asyncio
async def test_download_asset_rate_and_missing_filepath(monkeypatch):
    app = web.Application()
    app.router.add_get("/mjr/am/asset/download", m.download_asset)

    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (False, 7))
    req1 = make_mocked_request("GET", "/mjr/am/asset/download?filepath=a.png", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert resp1.status == 429

    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    req2 = make_mocked_request("GET", "/mjr/am/asset/download", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert resp2.status == 400


@pytest.mark.asyncio
async def test_download_asset_blocks_path_traversal_query(monkeypatch):
    app = web.Application()
    app.router.add_get("/mjr/am/asset/download", m.download_asset)
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_is_resolved_path_allowed", lambda _p: False)

    req = make_mocked_request("GET", "/mjr/am/asset/download?filepath=../../etc/passwd", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert resp.status in {403, 404}


@pytest.mark.asyncio
async def test_delete_asset_forbidden_path(monkeypatch, tmp_path: Path):
    app = _app()
    f = tmp_path / "zz.png"
    f.write_bytes(b"x")

    db = _DummyDB()

    async def _svc():
        return {"db": db}, None

    async def _prefs(_svc):
        return {}

    async def _read_json(_request):
        return Result.Ok({"filepath": str(f)})

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_read_json", _read_json)
    monkeypatch.setattr(m, "_normalize_path", lambda v: Path(v) if v else None)
    monkeypatch.setattr(m, "_is_resolved_path_allowed", lambda _p: False)

    req = make_mocked_request("POST", "/mjr/am/asset/delete", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("code") == "FORBIDDEN"

@pytest.mark.asyncio
async def test_rating_resolve_or_create_not_found(monkeypatch):
    app = _app()

    class _Index:
        async def index_paths(self, *_args, **_kwargs):
            return Result.Ok({})

        async def update_asset_rating(self, asset_id, rating):
            return Result.Ok({"asset_id": asset_id, "rating": rating})

    class _DB:
        async def aquery(self, _sql, _params=()):
            return Result.Ok([])

    async def _svc():
        return {"index": _Index(), "db": _DB()}, None

    async def _prefs(_svc):
        return {}

    async def _read_json(_request):
        return Result.Ok({"filepath": "C:/missing.png", "rating": 1})

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_read_json", _read_json)
    monkeypatch.setattr(m, "_normalize_path", lambda _v: None)

    req = make_mocked_request("POST", "/mjr/am/asset/rating", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("code") == "INVALID_INPUT"


@pytest.mark.asyncio
async def test_rename_filename_validation_errors(monkeypatch, tmp_path: Path):
    app = _app()
    f = tmp_path / "a4.png"
    f.write_bytes(b"x")

    db = _DummyDB()
    db.query_rows = [{"filepath": str(f), "filename": "a4.png", "source": "output", "root_id": ""}]

    async def _svc():
        return {"db": db, "index": object()}, None

    async def _prefs(_svc):
        return {}

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))

    async def _read_json_bad(_request):
        return Result.Ok({"asset_id": 1, "new_name": "bad/name.png"})

    monkeypatch.setattr(m, "_read_json", _read_json_bad)
    req1 = make_mocked_request("POST", "/mjr/am/asset/rename", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert _json(resp1).get("code") == "INVALID_INPUT"

    async def _read_json_long(_request):
        return Result.Ok({"asset_id": 1, "new_name": "x" * (m.MAX_RENAME_LENGTH + 1)})

    monkeypatch.setattr(m, "_read_json", _read_json_long)
    req2 = make_mocked_request("POST", "/mjr/am/asset/rename", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert _json(resp2).get("code") == "INVALID_INPUT"


@pytest.mark.asyncio
async def test_delete_asset_db_error_and_delete_failure(monkeypatch, tmp_path: Path):
    app = _app()
    f = tmp_path / "k.png"
    f.write_bytes(b"x")

    class _DB3(_DummyDB):
        async def aquery(self, sql, params=()):
            if "SELECT filepath FROM assets WHERE id" in sql:
                return Result.Ok([{"filepath": str(f)}])
            if "SELECT filename, subfolder" in sql:
                return Result.Ok([{"filename": "k.png", "filepath": str(f)}])
            return Result.Ok([])

    db = _DB3()

    async def _svc():
        return {"db": db}, None

    async def _prefs(_svc):
        return {}

    async def _read_json(_request):
        return Result.Ok({"asset_id": 1})

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_read_json", _read_json)
    monkeypatch.setattr(m, "_is_resolved_path_allowed", lambda _p: True)

    monkeypatch.setattr(m, "_delete_file_safe", lambda _p: Result.Err("DELETE_FAILED", "bad"))
    req = make_mocked_request("POST", "/mjr/am/asset/delete", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("code") == "DELETE_FAILED"


@pytest.mark.asyncio
async def test_open_in_folder_db_not_found(monkeypatch):
    monkeypatch.setattr(m, "_is_direct_local_request", lambda _request: True)
    app = _app()

    class _DB4:
        async def aquery(self, _sql, _params=()):
            return Result.Ok([])

    async def _svc():
        return {"db": _DB4()}, None

    async def _prefs(_svc):
        return {}

    async def _read_json(_request):
        return Result.Ok({"asset_id": 2})

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_read_json", _read_json)

    req = make_mocked_request("POST", "/mjr/am/open-in-folder", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("code") == "NOT_FOUND"


@pytest.mark.asyncio
async def test_asset_rating_filepath_resolve_paths(monkeypatch, tmp_path: Path):
    app = _app()
    f = tmp_path / "x.png"
    f.write_bytes(b"x")

    class _Index:
        async def update_asset_rating(self, asset_id, rating):
            return Result.Ok({"id": asset_id, "rating": rating})

        async def index_paths(self, *_args, **_kwargs):
            return None

    class _DB:
        def __init__(self, rows):
            self.rows = list(rows)

        async def aquery(self, *_args, **_kwargs):
            if self.rows:
                return self.rows.pop(0)
            return Result.Ok([])

    async def _prefs(_svc):
        return {}

    async def _read_json_missing(_request):
        return Result.Ok({"rating": 4})

    async def _read_json_not_found(_request):
        return Result.Ok({"filepath": str(tmp_path / "missing.png"), "rating": 3})

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "get_runtime_output_root", lambda: str(tmp_path))
    monkeypatch.setattr(m.folder_paths, "get_input_directory", lambda: str(tmp_path / "input"))
    monkeypatch.setattr(m, "list_custom_roots", lambda: Result.Ok([]))
    monkeypatch.setattr(m, "_is_within_root", lambda p, root: str(p).startswith(str(root)))

    async def _require_services_missing():
        return {"index": _Index(), "db": _DB([])}, None

    monkeypatch.setattr(m, "_require_services", _require_services_missing)
    monkeypatch.setattr(m, "_read_json", _read_json_missing)
    req1 = make_mocked_request("POST", "/mjr/am/asset/rating", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert _json(resp1).get("code") == "INVALID_INPUT"

    async def _require_services_not_found():
        return {"index": _Index(), "db": _DB([Result.Ok([])])}, None

    monkeypatch.setattr(m, "_require_services", _require_services_not_found)
    monkeypatch.setattr(m, "_read_json", _read_json_not_found)
    req2 = make_mocked_request("POST", "/mjr/am/asset/rating", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert _json(resp2).get("code") == "NOT_FOUND"


@pytest.mark.asyncio
async def test_asset_tags_filepath_resolve_timeout_and_db_error(monkeypatch, tmp_path: Path):
    app = _app()
    f = tmp_path / "x.png"
    f.write_bytes(b"x")

    class _Index:
        async def update_asset_tags(self, asset_id, tags):
            return Result.Ok({"id": asset_id, "tags": tags})

        async def index_paths(self, *_args, **_kwargs):
            return None

    class _DBTimeout:
        async def aquery(self, *_args, **_kwargs):
            raise asyncio.TimeoutError()

    class _DBError:
        async def aquery(self, *_args, **_kwargs):
            raise RuntimeError("boom")

    async def _prefs(_svc):
        return {}

    async def _read_json(_request):
        return Result.Ok({"filepath": str(f), "tags": ["a"]})

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_read_json", _read_json)
    monkeypatch.setattr(m, "get_runtime_output_root", lambda: str(tmp_path))
    monkeypatch.setattr(m.folder_paths, "get_input_directory", lambda: str(tmp_path / "input"))
    monkeypatch.setattr(m, "list_custom_roots", lambda: Result.Ok([]))
    monkeypatch.setattr(m, "_is_within_root", lambda p, root: str(p).startswith(str(root)))

    async def _require_services_timeout():
        return {"index": _Index(), "db": _DBTimeout()}, None

    monkeypatch.setattr(m, "_require_services", _require_services_timeout)
    req1 = make_mocked_request("POST", "/mjr/am/asset/tags", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert _json(resp1).get("code") == "TIMEOUT"

    async def _require_services_dberr():
        return {"index": _Index(), "db": _DBError()}, None

    monkeypatch.setattr(m, "_require_services", _require_services_dberr)
    req2 = make_mocked_request("POST", "/mjr/am/asset/tags", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert _json(resp2).get("code") == "DB_ERROR"


class _BulkRatingIndex:
    def __init__(self, fail_ids=frozenset()):
        self.calls = []
        self.fail_ids = set(fail_ids)

    async def update_asset_rating(self, asset_id, rating):
        self.calls.append((asset_id, rating))
        if asset_id in self.fail_ids:
            return Result.Err("UPDATE_FAILED", "forced")
        return Result.Ok({"asset_id": asset_id, "rating": rating})


class _BulkRatingDB(_DummyDB):
    def __init__(self, existing_ids=None):
        super().__init__()
        self.existing_ids = set(existing_ids) if existing_ids is not None else None
        self.aquery_in_calls = []

    async def aquery_in(self, _sql, _column, values):
        self.aquery_in_calls.append(list(values))
        existing = self.existing_ids
        rows = [{"id": int(v), "filepath": str(Path("tmp") / f"{int(v)}.png")} for v in values]
        if existing is not None:
            rows = [row for row in rows if row["id"] in existing]
        return Result.Ok(rows)


def _patch_bulk_rating_common(monkeypatch, svc, read_json):
    async def _prefs(_svc):
        return {}

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", svc)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_read_json", read_json)


@pytest.mark.asyncio
async def test_assets_rating_bulk_success(monkeypatch):
    app = _app()
    idx = _BulkRatingIndex()
    db = _BulkRatingDB()

    async def _svc():
        return {"db": db, "index": idx}, None

    async def _read_json(_request):
        return Result.Ok({"ids": [1, 2, 3], "rating": 4})

    _patch_bulk_rating_common(monkeypatch, _svc, _read_json)

    req = make_mocked_request("POST", "/mjr/am/assets/rating", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    data = payload.get("data", {})
    assert data.get("updated_ids") == [1, 2, 3]
    assert data.get("failed") == []
    assert data.get("rating") == 4
    assert sorted(idx.calls) == [(1, 4), (2, 4), (3, 4)]


@pytest.mark.asyncio
async def test_assets_rating_bulk_clamps_rating(monkeypatch):
    app = _app()
    idx = _BulkRatingIndex()
    db = _BulkRatingDB()

    async def _svc():
        return {"db": db, "index": idx}, None

    async def _read_json(_request):
        return Result.Ok({"ids": [7], "rating": 9})

    _patch_bulk_rating_common(monkeypatch, _svc, _read_json)

    req = make_mocked_request("POST", "/mjr/am/assets/rating", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert payload.get("data", {}).get("rating") == 5
    assert idx.calls == [(7, 5)]


@pytest.mark.asyncio
async def test_assets_rating_bulk_missing_id_is_partial(monkeypatch):
    app = _app()
    idx = _BulkRatingIndex()
    db = _BulkRatingDB(existing_ids={1})

    async def _svc():
        return {"db": db, "index": idx}, None

    async def _read_json(_request):
        return Result.Ok({"ids": [1, 999], "rating": 2})

    _patch_bulk_rating_common(monkeypatch, _svc, _read_json)

    req = make_mocked_request("POST", "/mjr/am/assets/rating", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert payload.get("meta", {}).get("partial") is True
    data = payload.get("data", {})
    assert data.get("updated_ids") == [1]
    assert data.get("failed") == [{"id": 999, "code": "NOT_FOUND", "error": "Asset not found: 999"}]
    assert idx.calls == [(1, 2)]


@pytest.mark.asyncio
async def test_assets_rating_bulk_invalid_bodies_write_nothing(monkeypatch):
    app = _app()
    idx = _BulkRatingIndex()
    db = _BulkRatingDB()

    async def _svc():
        return {"db": db, "index": idx}, None

    async def _read_empty(_request):
        return Result.Ok({"ids": [], "rating": 3})

    async def _read_bad_id(_request):
        return Result.Ok({"ids": ["x"], "rating": 3})

    async def _read_too_many(_request):
        return Result.Ok({"ids": list(range(1, 502)), "rating": 3})

    async def _read_missing_rating(_request):
        return Result.Ok({"ids": [1]})

    _patch_bulk_rating_common(monkeypatch, _svc, _read_empty)
    req1 = make_mocked_request("POST", "/mjr/am/assets/rating", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert _json(resp1).get("code") == "INVALID_INPUT"

    monkeypatch.setattr(m, "_read_json", _read_bad_id)
    req2 = make_mocked_request("POST", "/mjr/am/assets/rating", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert _json(resp2).get("code") == "INVALID_INPUT"

    monkeypatch.setattr(m, "_read_json", _read_too_many)
    req3 = make_mocked_request("POST", "/mjr/am/assets/rating", app=app)
    resp3 = await (await app.router.resolve(req3)).handler(req3)
    assert _json(resp3).get("code") == "INVALID_INPUT"

    monkeypatch.setattr(m, "_read_json", _read_missing_rating)
    req4 = make_mocked_request("POST", "/mjr/am/assets/rating", app=app)
    resp4 = await (await app.router.resolve(req4)).handler(req4)
    assert _json(resp4).get("code") == "INVALID_INPUT"

    assert idx.calls == []
    assert db.aquery_in_calls == []


@pytest.mark.asyncio
async def test_assets_rating_bulk_rate_limit(monkeypatch):
    app = _app()
    captured = []

    def _rate_limited(_request, endpoint, max_requests, window_seconds):
        captured.append((endpoint, max_requests, window_seconds))
        return (False, 9)

    async def _svc():
        return {"db": _DummyDB(), "index": _BulkRatingIndex()}, None

    async def _read_json(_request):
        return Result.Ok({"ids": [1], "rating": 3})

    _patch_bulk_rating_common(monkeypatch, _svc, _read_json)
    monkeypatch.setattr(m, "_check_rate_limit", _rate_limited)

    req = make_mocked_request("POST", "/mjr/am/assets/rating", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("code") == "RATE_LIMITED"
    assert captured == [("assets_rating", 10, 60)]


@pytest.mark.asyncio
async def test_assets_rating_bulk_sync_enqueued_for_updated_only(monkeypatch, tmp_path: Path):
    app = _app()
    worker_calls = []
    filepaths = {1: str(tmp_path / "one.png"), 2: str(tmp_path / "two.png")}

    class _SyncDB:
        async def aquery(self, sql, params=()):
            if "FROM assets WHERE id" in sql:
                fp = filepaths.get(params[0] if params else None)
                return Result.Ok([{"filepath": fp}] if fp else [])
            return Result.Ok([{"rating": 2, "tags": "[]"}])

        async def aquery_in(self, _sql, _column, values):
            return Result.Ok([{"id": int(v)} for v in values if int(v) in filepaths])

    class _Worker:
        def enqueue(self, filepath, rating, tags, mode):
            worker_calls.append((filepath, rating, tags, mode))

    worker = _Worker()
    idx = _BulkRatingIndex()

    async def _svc():
        return {"db": _SyncDB(), "index": idx, "rating_tags_sync": worker}, None

    async def _read_json(_request):
        return Result.Ok({"ids": [1, 2, 999], "rating": 3})

    _patch_bulk_rating_common(monkeypatch, _svc, _read_json)

    req = make_mocked_request(
        "POST", "/mjr/am/assets/rating", app=app, headers={"X-MJR-RTSYNC": "on"}
    )
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert payload.get("data", {}).get("updated_ids") == [1, 2]
    assert len(worker_calls) == 2
    assert {worker_calls[0][0], worker_calls[1][0]} == set(filepaths.values())
    assert all(call[-1] == "on" for call in worker_calls)

    worker_calls.clear()
    req_off = make_mocked_request(
        "POST", "/mjr/am/assets/rating", app=app, headers={"X-MJR-RTSYNC": "off"}
    )
    _ = await (await app.router.resolve(req_off)).handler(req_off)
    assert worker_calls == []


@pytest.mark.asyncio
async def test_assets_rating_bulk_writes_audit_log(monkeypatch):
    app = _app()
    calls = []
    idx = _BulkRatingIndex()
    db = _BulkRatingDB()

    async def _svc():
        return {"db": db, "index": idx}, None

    async def _read_json(_request):
        return Result.Ok({"ids": list(range(1, 31)), "rating": 4})

    async def _audit_log_write(_services, **kwargs):
        calls.append(kwargs)
        return True

    _patch_bulk_rating_common(monkeypatch, _svc, _read_json)
    monkeypatch.setattr(m, "audit_log_write", _audit_log_write)

    req = make_mocked_request("POST", "/mjr/am/assets/rating", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("ok") is True
    assert len(calls) == 1
    assert calls[0]["operation"] == "assets_rating"
    assert calls[0]["target"] == "assets:" + ",".join(str(i) for i in range(1, 26))
    assert calls[0]["details"]["rating"] == 4
    assert calls[0]["details"]["updated"] == 30
    assert calls[0]["details"]["failed"] == 0


@pytest.mark.asyncio
async def test_assets_rating_bulk_update_failure_is_partial(monkeypatch):
    app = _app()
    idx = _BulkRatingIndex(fail_ids={2})
    db = _BulkRatingDB()

    async def _svc():
        return {"db": db, "index": idx}, None

    async def _read_json(_request):
        return Result.Ok({"ids": [1, 2], "rating": 5})

    _patch_bulk_rating_common(monkeypatch, _svc, _read_json)

    req = make_mocked_request("POST", "/mjr/am/assets/rating", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert payload.get("meta", {}).get("partial") is True
    data = payload.get("data", {})
    assert data.get("updated_ids") == [1]
    assert data.get("failed") == [{"id": 2, "code": "UPDATE_FAILED", "error": "forced"}]


@pytest.mark.asyncio
async def test_assets_rating_bulk_real_operation_gate(monkeypatch):
    app = _app()
    idx = _BulkRatingIndex()
    db = _BulkRatingDB()

    async def _svc():
        return {"db": db, "index": idx}, None

    async def _read_json(_request):
        return Result.Ok({"ids": [1, 2], "rating": 3})

    _patch_bulk_rating_common(monkeypatch, _svc, _read_json)
    # Wire the REAL operation gate (no lambda mock): safe mode + allow_write
    # must let the batch route through the write-ops tuple.
    import mjr_am_backend.routes.core.security as _sec

    monkeypatch.setattr(m, "_require_operation_enabled", _sec._require_operation_enabled)

    async def _prefs_safe_allow_write(_svc):
        return {"safe_mode": True, "allow_write": True}

    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs_safe_allow_write)

    req = make_mocked_request("POST", "/mjr/am/assets/rating", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert payload.get("data", {}).get("updated_ids") == [1, 2]


@pytest.mark.asyncio
async def test_rating_tags_sync_header_modes(monkeypatch, tmp_path: Path):
    app = _app()
    f = tmp_path / "x.png"
    f.write_bytes(b"x")

    class _Index:
        async def update_asset_rating(self, asset_id, rating):
            return Result.Ok({"id": asset_id, "rating": rating})

    class _Worker:
        def __init__(self):
            self.calls = []

        def enqueue(self, filepath, rating, tags, mode):
            self.calls.append((filepath, rating, tags, mode))

    class _DB:
        async def aquery(self, sql, _params=()):
            if "FROM assets WHERE id" in sql:
                return Result.Ok([{"filepath": str(f)}])
            return Result.Ok([{"rating": 2, "tags": '["t1"]'}])

    worker = _Worker()

    async def _prefs(_svc):
        return {}

    async def _require_services():
        return {"index": _Index(), "db": _DB(), "rating_tags_sync": worker}, None

    async def _read_json(_request):
        return Result.Ok({"asset_id": 1, "rating": 4})

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _require_services)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))
    monkeypatch.setattr(m, "_read_json", _read_json)

    req1 = make_mocked_request("POST", "/mjr/am/asset/rating", app=app, headers={"X-MJR-RTSYNC": "off"})
    _ = await (await app.router.resolve(req1)).handler(req1)
    assert worker.calls == []

    req2 = make_mocked_request("POST", "/mjr/am/asset/rating", app=app, headers={"X-MJR-RTSYNC": "on"})
    _ = await (await app.router.resolve(req2)).handler(req2)
    assert worker.calls and worker.calls[-1][-1] == "on"

    req3 = make_mocked_request("POST", "/mjr/am/asset/rating", app=app, headers={"X-MJR-RTSYNC": "both"})
    _ = await (await app.router.resolve(req3)).handler(req3)
    assert worker.calls[-1][-1] == "both"


class _BulkTagsIndex:
    """Fake index service capturing merge_asset_tags calls."""

    def __init__(self, results=None, default_tags=None):
        self.calls = []
        self._results = results or {}
        self._default_tags = list(default_tags or [])

    async def merge_asset_tags(self, asset_id, add, remove):
        self.calls.append((asset_id, list(add or []), list(remove or [])))
        preset = self._results.get(asset_id)
        if preset is not None:
            return preset
        return Result.Ok(
            {"asset_id": asset_id, "changed": True, "tags": list(self._default_tags)}
        )


def _patch_bulk_tags_common(monkeypatch, index, db=None):
    async def _svc_ok():
        services = {"index": index}
        if db is not None:
            services["db"] = db
        return services, None

    async def _prefs(_svc):
        return {}

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc_ok)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs)
    monkeypatch.setattr(m, "_require_operation_enabled", lambda *_args, **_kwargs: Result.Ok({}))
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))


@pytest.mark.asyncio
async def test_assets_tags_bulk_add_to_all(monkeypatch):
    app = _app()
    index = _BulkTagsIndex(default_tags=["b"])
    _patch_bulk_tags_common(monkeypatch, index)

    async def _read_json(_request):
        return Result.Ok({"ids": [1, 2], "add": ["b"]})

    monkeypatch.setattr(m, "_read_json", _read_json)

    req = make_mocked_request("POST", "/mjr/am/assets/tags", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert payload.get("data", {}).get("updated_ids") == [1, 2]
    assert payload.get("data", {}).get("unchanged_ids") == []
    assert payload.get("data", {}).get("failed") == []
    assert payload.get("data", {}).get("tags") == {"1": ["b"], "2": ["b"]}
    assert index.calls == [(1, ["b"], []), (2, ["b"], [])]


@pytest.mark.asyncio
async def test_assets_tags_bulk_remove_from_all(monkeypatch):
    app = _app()
    index = _BulkTagsIndex(default_tags=[])
    _patch_bulk_tags_common(monkeypatch, index)

    async def _read_json(_request):
        return Result.Ok({"ids": [1, 2], "remove": ["b"]})

    monkeypatch.setattr(m, "_read_json", _read_json)

    req = make_mocked_request("POST", "/mjr/am/assets/tags", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert payload.get("data", {}).get("updated_ids") == [1, 2]
    assert index.calls == [(1, [], ["b"]), (2, [], ["b"])]


@pytest.mark.asyncio
async def test_assets_tags_bulk_add_and_remove_in_one_request(monkeypatch):
    app = _app()
    index = _BulkTagsIndex(default_tags=["b", "c"])
    _patch_bulk_tags_common(monkeypatch, index)

    async def _read_json(_request):
        return Result.Ok({"ids": [1], "add": ["c"], "remove": ["a"]})

    monkeypatch.setattr(m, "_read_json", _read_json)

    req = make_mocked_request("POST", "/mjr/am/assets/tags", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert payload.get("data", {}).get("tags") == {"1": ["b", "c"]}
    assert index.calls == [(1, ["c"], ["a"])]


@pytest.mark.asyncio
async def test_assets_tags_bulk_case_insensitive_and_unchanged(monkeypatch):
    app = _app()
    index = _BulkTagsIndex(
        results={
            1: Result.Ok({"asset_id": 1, "changed": False, "tags": ["Cat"]}),
            2: Result.Ok({"asset_id": 2, "changed": False, "tags": ["a"]}),
        }
    )
    _patch_bulk_tags_common(monkeypatch, index)

    async def _read_json(_request):
        return Result.Ok({"ids": [1, 2], "add": [" Cat ", "cat"], "remove": ["z"]})

    monkeypatch.setattr(m, "_read_json", _read_json)

    req = make_mocked_request("POST", "/mjr/am/assets/tags", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert payload.get("data", {}).get("updated_ids") == []
    assert payload.get("data", {}).get("unchanged_ids") == [1, 2]
    assert payload.get("data", {}).get("tags") == {"1": ["Cat"], "2": ["a"]}
    assert index.calls[0] == (1, ["Cat"], ["z"])


@pytest.mark.asyncio
async def test_assets_tags_bulk_too_many_tags_partial(monkeypatch):
    app = _app()
    index = _BulkTagsIndex(
        results={
            1: Result.Err("INVALID_INPUT", "Too many tags (max 50)"),
            2: Result.Ok({"asset_id": 2, "changed": True, "tags": ["new"]}),
        }
    )
    _patch_bulk_tags_common(monkeypatch, index)

    async def _read_json(_request):
        return Result.Ok({"ids": [1, 2], "add": ["new"]})

    monkeypatch.setattr(m, "_read_json", _read_json)

    req = make_mocked_request("POST", "/mjr/am/assets/tags", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert payload.get("meta", {}).get("partial") is True
    assert payload.get("data", {}).get("updated_ids") == [2]
    assert payload.get("data", {}).get("failed") == [
        {"id": 1, "code": "INVALID_INPUT", "error": "Too many tags (max 50)"}
    ]
    assert len(index.calls) == 2


@pytest.mark.asyncio
async def test_assets_tags_bulk_missing_id_partial(monkeypatch):
    app = _app()
    index = _BulkTagsIndex(
        results={
            1: Result.Ok({"asset_id": 1, "changed": True, "tags": ["b"]}),
            999: Result.Err("NOT_FOUND", "Asset not found: 999"),
        }
    )
    _patch_bulk_tags_common(monkeypatch, index)

    async def _read_json(_request):
        return Result.Ok({"ids": [1, 999], "add": ["b"]})

    monkeypatch.setattr(m, "_read_json", _read_json)

    req = make_mocked_request("POST", "/mjr/am/assets/tags", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert payload.get("meta", {}).get("partial") is True
    assert payload.get("data", {}).get("updated_ids") == [1]
    failed = payload.get("data", {}).get("failed")
    assert failed == [{"id": 999, "code": "NOT_FOUND", "error": "Asset not found: 999"}]


@pytest.mark.asyncio
async def test_assets_tags_bulk_bad_body_variants(monkeypatch):
    app = _app()
    index = _BulkTagsIndex()
    _patch_bulk_tags_common(monkeypatch, index)

    req = make_mocked_request("GET", "/mjr/am/routes", app=app)
    routes_resp = await (await app.router.resolve(req)).handler(req)
    routes_payload = _json(routes_resp)
    assert any(
        (r or {}).get("path") == "/mjr/am/assets/tags"
        for r in routes_payload.get("data", {}).get("routes", [])
    )

    bodies = [
        {"ids": [1], "add": [], "remove": []},
        {"ids": [1], "add": ["  "], "remove": [""]},
        {"ids": [1], "add": "b"},
        {"ids": [], "add": ["b"]},
        {"ids": [i for i in range(501)], "add": ["b"]},
    ]
    for body in bodies:
        async def _read_json(_request, _body=body):
            return Result.Ok(_body)

        monkeypatch.setattr(m, "_read_json", _read_json)
        req = make_mocked_request("POST", "/mjr/am/assets/tags", app=app)
        resp = await (await app.router.resolve(req)).handler(req)
        payload = _json(resp)
        assert payload.get("ok") is False, body
        assert payload.get("code") == "INVALID_INPUT", body
    assert index.calls == []


@pytest.mark.asyncio
async def test_assets_tags_bulk_rate_limited(monkeypatch):
    app = _app()
    index = _BulkTagsIndex()
    _patch_bulk_tags_common(monkeypatch, index)
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (False, 9))

    async def _read_json(_request):
        return Result.Ok({"ids": [1], "add": ["b"]})

    monkeypatch.setattr(m, "_read_json", _read_json)

    req = make_mocked_request("POST", "/mjr/am/assets/tags", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("code") == "RATE_LIMITED"
    assert index.calls == []


@pytest.mark.asyncio
async def test_assets_tags_bulk_sync_enqueue_for_updated_only(monkeypatch, tmp_path: Path):
    app = _app()
    f = tmp_path / "sync.png"
    f.write_bytes(b"x")

    index = _BulkTagsIndex(
        results={
            1: Result.Ok({"asset_id": 1, "changed": True, "tags": ["b"]}),
            2: Result.Ok({"asset_id": 2, "changed": True, "tags": ["b"]}),
            3: Result.Ok({"asset_id": 3, "changed": False, "tags": ["b"]}),
        }
    )

    class _Worker:
        def __init__(self):
            self.calls = []

        def enqueue(self, filepath, rating, tags, mode):
            self.calls.append((filepath, rating, tags, mode))

    class _SyncDB:
        async def aquery(self, sql, _params=()):
            if "FROM assets WHERE id" in sql:
                return Result.Ok([{"filepath": str(f)}])
            if "FROM asset_metadata" in sql:
                return Result.Ok([{"rating": 3, "tags": '["b"]'}])
            return Result.Ok([])

    worker = _Worker()
    db = _SyncDB()
    _patch_bulk_tags_common(monkeypatch, index, db=db)

    async def _svc_ok():
        return {"index": index, "db": db, "rating_tags_sync": worker}, None

    monkeypatch.setattr(m, "_require_services", _svc_ok)

    async def _read_json(_request):
        return Result.Ok({"ids": [1, 2, 3], "add": ["b"]})

    monkeypatch.setattr(m, "_read_json", _read_json)

    request = make_mocked_request(
        "POST", "/mjr/am/assets/tags", app=app, headers={"X-MJR-RTSYNC": "on"}
    )
    resp = await (await app.router.resolve(request)).handler(request)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert payload.get("data", {}).get("unchanged_ids") == [3]
    assert len(worker.calls) == 2
    assert all(call[-1] == "on" for call in worker.calls)


@pytest.mark.asyncio
async def test_assets_tags_bulk_dedupes_ids(monkeypatch):
    app = _app()
    index = _BulkTagsIndex(default_tags=["b"])
    _patch_bulk_tags_common(monkeypatch, index)

    async def _read_json(_request):
        return Result.Ok({"ids": [1, 1, 2], "add": ["b"]})

    monkeypatch.setattr(m, "_read_json", _read_json)

    req = make_mocked_request("POST", "/mjr/am/assets/tags", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert index.calls == [(1, ["b"], []), (2, ["b"], [])]
    assert payload.get("data", {}).get("updated_ids") == [1, 2]
    assert payload.get("data", {}).get("tags") == {"1": ["b"], "2": ["b"]}


@pytest.mark.asyncio
async def test_assets_tags_bulk_real_gate_safe_mode_with_allow_write(monkeypatch):
    """Wires the REAL operation gate: safe mode on + allow_write -> bulk tags allowed."""
    app = _app()
    index = _BulkTagsIndex(default_tags=["b"])

    monkeypatch.delenv("MAJOOR_SAFE_MODE", raising=False)
    monkeypatch.delenv("MAJOOR_ALLOW_WRITE", raising=False)

    async def _svc_ok():
        return {"index": index}, None

    async def _prefs_allow_write(_svc):
        return {"allow_write": True}

    monkeypatch.setattr(m, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(m, "_require_services", _svc_ok)
    monkeypatch.setattr(m, "_resolve_security_prefs", _prefs_allow_write)
    monkeypatch.setattr(m, "_require_write_access", lambda _request: Result.Ok({}))
    monkeypatch.setattr(m, "_check_rate_limit", lambda *_args, **_kwargs: (True, None))

    async def _read_json(_request):
        return Result.Ok({"ids": [1], "add": ["b"]})

    monkeypatch.setattr(m, "_read_json", _read_json)

    req = make_mocked_request("POST", "/mjr/am/assets/tags", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert payload.get("data", {}).get("updated_ids") == [1]
    assert index.calls == [(1, ["b"], [])]


@pytest.mark.asyncio
async def test_assets_tags_bulk_writes_single_audit_entry(monkeypatch):
    app = _app()
    calls = []
    index = _BulkTagsIndex(
        results={
            1: Result.Ok({"asset_id": 1, "changed": True, "tags": ["b"]}),
            2: Result.Err("NOT_FOUND", "Asset not found: 2"),
        }
    )
    _patch_bulk_tags_common(monkeypatch, index)

    async def _audit_log_write(_services, **kwargs):
        calls.append(kwargs)
        return True

    monkeypatch.setattr(m, "audit_log_write", _audit_log_write)

    async def _read_json(_request):
        return Result.Ok({"ids": [1, 2], "add": ["b"], "remove": ["a"]})

    monkeypatch.setattr(m, "_read_json", _read_json)

    req = make_mocked_request("POST", "/mjr/am/assets/tags", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert len(calls) == 1
    assert calls[0]["operation"] == "assets_tags"
    assert calls[0]["target"] == "assets:1,2"
    details = calls[0]["details"]
    assert details["add_count"] == 1
    assert details["remove_count"] == 1
    assert details["updated"] == 1
    assert details["failed"] == 1


async def _call_delete_route(monkeypatch, knob_value):
    import mjr_am_backend.routes.assets.route_actions_delete as route_actions_delete

    captured = {}

    async def _capture_prepare(_request, **kwargs):
        captured.update(kwargs)
        return Result.Err("SERVICE_UNAVAILABLE", "stop")

    async def _noop(*_args, **_kwargs):
        return Result.Ok(None)

    def _noop_sync(*_args, **_kwargs):
        return Result.Ok(None)

    if knob_value is not None:
        monkeypatch.setattr(route_actions_delete, "DELETE_RATE_LIMIT_PER_MIN", knob_value)

    resp = await route_actions_delete.handle_delete_asset(
        make_mocked_request("POST", "/mjr/am/asset/delete"),
        prepare_asset_path_context=_capture_prepare,
        resolve_delete_target=_noop,
        load_asset_filepath_by_id=_noop,
        find_asset_row_by_filepath=lambda *_args, **_kwargs: None,
        filepath_db_keys=lambda _fp: {},
        filepath_where_clause=lambda _fp: "1=1",
        delete_file_safe=lambda _p: Result.Ok(True),
        audit_asset_write=_noop,
        json_response=m._json_response,
        require_services=_noop,
        resolve_security_prefs=_noop,
        require_operation_enabled=_noop_sync,
        require_write_access=_noop_sync,
        check_rate_limit=lambda *_args, **_kwargs: (True, None),
        read_json=_noop,
        csrf_error=lambda _request: None,
        normalize_path=lambda _v: None,
        is_path_allowed=lambda _p: True,
        is_path_allowed_custom=lambda _p: False,
        is_resolved_path_allowed=lambda _p: True,
    )
    _ = resp
    return captured


@pytest.mark.asyncio
async def test_delete_route_rate_limit_wiring_default(monkeypatch):
    captured = await _call_delete_route(monkeypatch, knob_value=None)
    assert captured["operation"] == "asset_delete"
    assert captured["rate_limit_endpoint"] == "asset_delete"
    assert captured["max_requests"] == 20
    assert captured["window_seconds"] == 60


@pytest.mark.asyncio
async def test_delete_route_rate_limit_wiring_uses_knob(monkeypatch):
    captured = await _call_delete_route(monkeypatch, knob_value=600)
    assert captured["max_requests"] == 600


@pytest.mark.asyncio
async def test_asset_rating_and_tags_rate_limit_wiring(monkeypatch):
    from mjr_am_backend.features.assets.models import AssetRouteContext

    captured = {}

    async def _capture_prepare(_request, **kwargs):
        captured.update(kwargs)
        return Result.Ok(AssetRouteContext(services={}, body={}))

    monkeypatch.setattr(m, "prepare_asset_route_context", _capture_prepare)
    monkeypatch.setattr(m, "ASSET_WRITE_RATE_LIMIT_PER_MIN", 600)

    req = make_mocked_request("POST", "/mjr/am/asset/rating")

    res = await m._prepare_asset_op_request(req, operation="asset_rating")
    assert res.ok
    assert captured["operation"] == "asset_rating"
    assert captured["rate_limit_endpoint"] == "asset_rating"
    assert captured["max_requests"] == 600
    assert captured["window_seconds"] == 60

    res = await m._prepare_asset_op_request(req, operation="asset_tags")
    assert res.ok
    assert captured["operation"] == "asset_tags"
    assert captured["rate_limit_endpoint"] == "asset_tags"
    assert captured["max_requests"] == 600
    assert captured["window_seconds"] == 60


@pytest.mark.asyncio
async def test_asset_rating_and_tags_rate_limit_wiring_default(monkeypatch):
    from mjr_am_backend.features.assets.models import AssetRouteContext

    captured = {}

    async def _capture_prepare(_request, **kwargs):
        captured.update(kwargs)
        return Result.Ok(AssetRouteContext(services={}, body={}))

    monkeypatch.setattr(m, "prepare_asset_route_context", _capture_prepare)

    req = make_mocked_request("POST", "/mjr/am/asset/rating")
    res = await m._prepare_asset_op_request(req, operation="asset_rating")
    assert res.ok
    assert captured["max_requests"] == 30
    assert captured["window_seconds"] == 60
