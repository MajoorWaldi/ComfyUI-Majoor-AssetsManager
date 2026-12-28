import json
from pathlib import Path

import pytest
from aiohttp import web
from aiohttp.test_utils import make_mocked_request
from mjr_am_backend.routes.core import security as sec
from mjr_am_backend.routes.handlers import collections as collections_mod
from mjr_am_backend.routes.handlers import custom_roots as custom_roots_mod
from mjr_am_backend.routes.handlers import health as health_mod
from mjr_am_backend.routes.handlers import integration as integration_mod
from mjr_am_backend.routes.handlers import metadata_catalog as metadata_catalog_mod
from mjr_am_backend.shared import Result


def _app(register_fn):
    app = web.Application()
    routes = web.RouteTableDef()
    register_fn(routes)
    app.add_routes(routes)
    return app


def _json(resp):
    return json.loads(resp.text)


def _clear_write_auth_env(monkeypatch) -> None:
    for key in (
        "MAJOOR_API_TOKEN",
        "MJR_API_TOKEN",
        "MAJOOR_API_TOKEN_HASH",
        "MJR_API_TOKEN_HASH",
        "MAJOOR_REQUIRE_AUTH",
        "MAJOOR_ALLOW_REMOTE_WRITE",
        "MAJOOR_ALLOW_INSECURE_TOKEN_TRANSPORT",
    ):
        monkeypatch.delenv(key, raising=False)
    # Reset cached security state (lru caches + persisted prefs snapshot) so
    # tests that toggle env vars are not influenced by an earlier test that
    # caused `ensure_security_bootstrap()` to publish a snapshot.
    sec._reset_security_state_for_tests()


@pytest.mark.asyncio
async def test_custom_view_filepath_mode_rejects_outside_roots(monkeypatch, tmp_path: Path) -> None:
    app = _app(custom_roots_mod.register_custom_roots_routes)
    f = tmp_path / "x.png"
    f.write_bytes(b"x")

    monkeypatch.setattr(custom_roots_mod, "_normalize_path", lambda _v: f)
    monkeypatch.setattr(custom_roots_mod, "_is_path_allowed", lambda *_a, **_k: False)
    monkeypatch.setattr(custom_roots_mod, "_is_path_allowed_custom", lambda *_a, **_k: False)

    req = make_mocked_request("GET", "/mjr/am/custom-view?filepath=x&browser_mode=0", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("code") == "FORBIDDEN"


@pytest.mark.asyncio
async def test_folder_info_filepath_mode_rejects_outside_roots(monkeypatch, tmp_path: Path) -> None:
    app = _app(custom_roots_mod.register_custom_roots_routes)
    d = tmp_path / "dir"
    d.mkdir()

    monkeypatch.setattr(custom_roots_mod, "_normalize_path", lambda _v: d)
    monkeypatch.setattr(custom_roots_mod, "_is_path_allowed", lambda *_a, **_k: False)
    monkeypatch.setattr(custom_roots_mod, "_is_path_allowed_custom", lambda *_a, **_k: False)

    req = make_mocked_request("GET", "/mjr/am/folder-info?filepath=x", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("code") == "FORBIDDEN"


@pytest.mark.asyncio
async def test_collections_mutations_require_csrf_and_write_access(monkeypatch) -> None:
    app = _app(collections_mod.register_collections_routes)

    monkeypatch.setattr(collections_mod, "_csrf_error", lambda _request: "csrf blocked")
    req1 = make_mocked_request("POST", "/mjr/am/collections", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert _json(resp1).get("code") == "CSRF"

    monkeypatch.setattr(collections_mod, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(collections_mod, "_require_write_access", lambda _request: Result.Err("AUTH_REQUIRED", "auth required"))
    req2 = make_mocked_request("POST", "/mjr/am/collections", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert _json(resp2).get("code") == "AUTH_REQUIRED"


@pytest.mark.asyncio
@pytest.mark.parametrize(
    ("module", "register_fn", "path"),
    [
        (integration_mod, integration_mod.register_integration_routes, "/mjr/am/integration/send-from-node"),
        (
            metadata_catalog_mod,
            metadata_catalog_mod.register_metadata_catalog_routes,
            "/mjr/am/metadata/backfill-parser-version",
        ),
    ],
)
async def test_new_mutation_routes_require_csrf_and_write_access(
    monkeypatch, module, register_fn, path
) -> None:
    app = _app(register_fn)
    monkeypatch.setattr(module, "_csrf_error", lambda _request: "csrf blocked")
    request = make_mocked_request("POST", path, app=app)
    response = await (await app.router.resolve(request)).handler(request)
    assert _json(response).get("code") == "CSRF"

    monkeypatch.setattr(module, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(
        module,
        "_require_write_access",
        lambda _request: Result.Err("AUTH_REQUIRED", "auth required"),
    )
    request = make_mocked_request("POST", path, app=app)
    response = await (await app.router.resolve(request)).handler(request)
    assert _json(response).get("code") == "AUTH_REQUIRED"


@pytest.mark.asyncio
async def test_settings_mutation_requires_write_access(monkeypatch) -> None:
    class _Settings:
        async def set_probe_backend(self, mode):
            return Result.Ok(mode)

    async def _require_services():
        return {"settings": _Settings()}, None

    async def _read_json(_request):
        return Result.Ok({"mode": "auto"})

    app = _app(health_mod.register_health_routes)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _request: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _request: Result.Err("AUTH_REQUIRED", "auth required"))
    monkeypatch.setattr(health_mod, "_require_services", _require_services)
    monkeypatch.setattr(health_mod, "_read_json", _read_json)

    req = make_mocked_request("POST", "/mjr/am/settings/probe-backend", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("code") == "AUTH_REQUIRED"


@pytest.mark.asyncio
async def test_browser_routes_require_csrf(monkeypatch) -> None:
    app = _app(custom_roots_mod.register_custom_roots_routes)
    monkeypatch.setattr(custom_roots_mod, "_csrf_error", lambda _request: "csrf blocked")

    req1 = make_mocked_request("POST", "/mjr/sys/browse-folder", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert _json(resp1).get("code") == "CSRF"

    req2 = make_mocked_request("POST", "/mjr/am/browser/folder-op", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert _json(resp2).get("code") == "CSRF"


@pytest.mark.asyncio
async def test_custom_roots_post_blocks_remote_write_without_token(monkeypatch, tmp_path: Path) -> None:
    _clear_write_auth_env(monkeypatch)
    app = _app(custom_roots_mod.register_custom_roots_routes)
    monkeypatch.setattr(custom_roots_mod, "add_custom_root", lambda path, label=None: Result.Ok({"id": "rid", "path": path, "label": label}))
    monkeypatch.setattr(sec, "_extract_peer_ip", lambda _request: "203.0.113.10")

    async def _read_json(_request):
        return Result.Ok({"path": str(tmp_path), "label": "Root"})

    monkeypatch.setattr(custom_roots_mod, "_read_json", _read_json)
    req = make_mocked_request(
        "POST",
        "/mjr/am/custom-roots",
        headers={"X-Requested-With": "XMLHttpRequest", "Host": "127.0.0.1:8188"},
        app=app,
    )
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("code") == "AUTH_REQUIRED"


@pytest.mark.asyncio
async def test_custom_roots_post_blocks_remote_bad_token(monkeypatch, tmp_path: Path) -> None:
    _clear_write_auth_env(monkeypatch)
    monkeypatch.setenv("MAJOOR_API_TOKEN", "good-token-secret")
    app = _app(custom_roots_mod.register_custom_roots_routes)
    monkeypatch.setattr(custom_roots_mod, "add_custom_root", lambda path, label=None: Result.Ok({"id": "rid", "path": path, "label": label}))
    monkeypatch.setattr(sec, "_extract_peer_ip", lambda _request: "203.0.113.10")

    async def _read_json(_request):
        return Result.Ok({"path": str(tmp_path), "label": "Root"})

    monkeypatch.setattr(custom_roots_mod, "_read_json", _read_json)
    req = make_mocked_request(
        "POST",
        "/mjr/am/custom-roots",
        headers={
            "X-Requested-With": "XMLHttpRequest",
            "Host": "127.0.0.1:8188",
            "X-MJR-Token": "bad-token-secret",
        },
        app=app,
    )
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("code") == "AUTH_REQUIRED"


@pytest.mark.asyncio
async def test_custom_roots_post_blocks_insecure_remote_valid_token(monkeypatch, tmp_path: Path) -> None:
    _clear_write_auth_env(monkeypatch)
    monkeypatch.setenv("MAJOOR_API_TOKEN", "good-token-secret")
    app = _app(custom_roots_mod.register_custom_roots_routes)
    monkeypatch.setattr(custom_roots_mod, "add_custom_root", lambda path, label=None: Result.Ok({"id": "rid", "path": path, "label": label}))
    monkeypatch.setattr(sec, "_extract_peer_ip", lambda _request: "203.0.113.10")

    async def _read_json(_request):
        return Result.Ok({"path": str(tmp_path), "label": "Root"})

    monkeypatch.setattr(custom_roots_mod, "_read_json", _read_json)
    req = make_mocked_request(
        "POST",
        "/mjr/am/custom-roots",
        headers={
            "X-Requested-With": "XMLHttpRequest",
            "Host": "127.0.0.1:8188",
            "X-MJR-Token": "good-token-secret",
        },
        app=app,
    )
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("code") == "FORBIDDEN"


@pytest.mark.asyncio
async def test_custom_roots_post_accepts_remote_token_via_trusted_https_proxy(monkeypatch, tmp_path: Path) -> None:
    _clear_write_auth_env(monkeypatch)
    monkeypatch.setenv("MAJOOR_ALLOW_REMOTE_LIBRARY_ROOTS", "1")
    monkeypatch.setenv("MAJOOR_API_TOKEN", "good-token-secret")
    app = _app(custom_roots_mod.register_custom_roots_routes)
    monkeypatch.setattr(custom_roots_mod, "add_custom_root", lambda path, label=None: Result.Ok({"id": "rid", "path": path, "label": label}))
    monkeypatch.setattr(sec, "_extract_peer_ip", lambda _request: "127.0.0.1")

    async def _read_json(_request):
        return Result.Ok({"path": str(tmp_path), "label": "Root"})

    monkeypatch.setattr(custom_roots_mod, "_read_json", _read_json)
    req = make_mocked_request(
        "POST",
        "/mjr/am/custom-roots",
        headers={
            "X-Requested-With": "XMLHttpRequest",
            "Host": "127.0.0.1:8188",
            "X-MJR-Token": "good-token-secret",
            "X-Forwarded-For": "203.0.113.10",
            "X-Forwarded-Proto": "https",
        },
        app=app,
    )
    resp = await (await app.router.resolve(req)).handler(req)
    payload = _json(resp)
    assert payload.get("ok") is True
    assert (payload.get("data") or {}).get("id") == "rid"


@pytest.mark.asyncio
async def test_custom_roots_post_requires_token_on_loopback_when_forced(monkeypatch, tmp_path: Path) -> None:
    _clear_write_auth_env(monkeypatch)
    monkeypatch.setenv("MAJOOR_API_TOKEN", "good-token-secret")
    monkeypatch.setenv("MAJOOR_REQUIRE_AUTH", "1")
    app = _app(custom_roots_mod.register_custom_roots_routes)
    monkeypatch.setattr(custom_roots_mod, "add_custom_root", lambda path, label=None: Result.Ok({"id": "rid", "path": path, "label": label}))
    monkeypatch.setattr(sec, "_extract_peer_ip", lambda _request: "127.0.0.1")

    async def _read_json(_request):
        return Result.Ok({"path": str(tmp_path), "label": "Root"})

    monkeypatch.setattr(custom_roots_mod, "_read_json", _read_json)
    req = make_mocked_request(
        "POST",
        "/mjr/am/custom-roots",
        headers={"X-Requested-With": "XMLHttpRequest", "Host": "127.0.0.1:8188"},
        app=app,
    )
    resp = await (await app.router.resolve(req)).handler(req)
    assert _json(resp).get("code") == "AUTH_REQUIRED"


def test_rate_limit_overflow_keeps_per_client_state(monkeypatch) -> None:
    class _Req:
        def __init__(self, cid: str):
            self.headers = {"X-Test-Client": cid}

    sec._reset_security_state_for_tests()
    monkeypatch.setattr(sec, "_MAX_RATE_LIMIT_CLIENTS", 2)
    monkeypatch.setattr(sec, "_get_client_identifier", lambda req: str(req.headers.get("X-Test-Client") or ""))

    assert sec._check_rate_limit(_Req("a"), "ep", max_requests=1, window_seconds=60)[0] is True  # type: ignore[arg-type]
    assert sec._check_rate_limit(_Req("b"), "ep", max_requests=1, window_seconds=60)[0] is True  # type: ignore[arg-type]
    assert sec._check_rate_limit(_Req("c"), "ep", max_requests=1, window_seconds=60)[0] is True  # type: ignore[arg-type]

    # "b" should still have its own tracked state and be rate-limited on second request.
    assert sec._check_rate_limit(_Req("b"), "ep", max_requests=1, window_seconds=60)[0] is False  # type: ignore[arg-type]
    # "a" was evicted as oldest, so it should be treated as new.
    assert sec._check_rate_limit(_Req("a"), "ep", max_requests=1, window_seconds=60)[0] is True  # type: ignore[arg-type]
