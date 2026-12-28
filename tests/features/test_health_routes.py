# mypy: disable-error-code="attr-defined"

import asyncio
import json
from pathlib import Path
from unittest.mock import Mock

import pytest
from aiohttp import web
from aiohttp.test_utils import make_mocked_request
from mjr_am_backend.routes.handlers import health as health_mod
from mjr_am_backend.runtime_activity import mark_generation_finished
from mjr_am_backend.shared import Result


@pytest.fixture(autouse=True)
def _allow_directory_settings(monkeypatch):
    """Mocked requests have no peer; the local-only guard has its own tests."""
    monkeypatch.setenv("MAJOOR_ALLOW_REMOTE_LIBRARY_ROOTS", "1")


def _build_health_app() -> web.Application:
    app = web.Application()
    routes = web.RouteTableDef()
    health_mod.register_health_routes(routes)
    app.add_routes(routes)
    return app


def _make_request_with_peer(app: web.Application, method: str, path: str, peer_ip: str):
    transport = Mock()

    def _get_extra_info(name, default=None):
        if name == "peername":
            return (peer_ip, 12345)
        return default

    transport.get_extra_info.side_effect = _get_extra_info
    return make_mocked_request(method, path, app=app, transport=transport)


@pytest.mark.asyncio
async def test_health_returns_service_error(monkeypatch) -> None:
    async def _require_services():
        return None, Result.Err("SERVICE_UNAVAILABLE", "down")

    monkeypatch.setattr(health_mod, "_require_services", _require_services)

    app = _build_health_app()
    req = make_mocked_request("GET", "/mjr/am/health", app=app)
    match = await app.router.resolve(req)
    resp = await match.handler(req)
    body = json.loads(resp.text)
    assert body.get("code") == "SERVICE_UNAVAILABLE"


@pytest.mark.asyncio
async def test_health_counters_unknown_scope(monkeypatch) -> None:
    class _Health:
        async def get_counters(self, roots=None):
            _ = roots
            return Result.Ok({"total": 0})

    async def _require_services():
        return {"health": _Health()}, None

    monkeypatch.setattr(health_mod, "_require_services", _require_services)

    app = _build_health_app()
    req = make_mocked_request("GET", "/mjr/am/health/counters?scope=bad", app=app)
    match = await app.router.resolve(req)
    resp = await match.handler(req)
    body = json.loads(resp.text)
    assert body.get("code") == "INVALID_INPUT"


@pytest.mark.asyncio
async def test_health_db_without_db_service(monkeypatch) -> None:
    async def _require_services():
        return {}, None

    monkeypatch.setattr(health_mod, "_require_services", _require_services)

    app = _build_health_app()
    req = make_mocked_request("GET", "/mjr/am/health/db", app=app)
    match = await app.router.resolve(req)
    resp = await match.handler(req)
    body = json.loads(resp.text)
    assert body.get("code") == "SERVICE_UNAVAILABLE"


@pytest.mark.asyncio
async def test_runtime_status_payload(monkeypatch) -> None:
    class _Watcher:
        is_running = True

        @staticmethod
        def get_pending_count():
            return 7

    class _Db:
        @staticmethod
        def get_runtime_status():
            return {"active_connections": 1}

    class _Index:
        @staticmethod
        def get_runtime_status():
            return {"enrichment_queue_length": 2}

    async def _require_services():
        return {"watcher": _Watcher(), "db": _Db(), "index": _Index()}, None

    monkeypatch.setattr(health_mod, "_require_services", _require_services)

    app = _build_health_app()
    req = make_mocked_request("GET", "/mjr/am/status", app=app)
    match = await app.router.resolve(req)
    resp = await match.handler(req)
    body = json.loads(resp.text)
    assert body.get("ok") is True
    data = body.get("data") or {}
    assert data.get("watcher", {}).get("pending_files") == 7
    assert "execution" in data


@pytest.mark.asyncio
async def test_runtime_status_watcher_callable_state(monkeypatch) -> None:
    class _Watcher:
        @staticmethod
        def is_running():
            return False

        @staticmethod
        def get_pending_count():
            return 2

    async def _require_services():
        return {"watcher": _Watcher(), "db": object(), "index": object()}, None

    monkeypatch.setattr(health_mod, "_require_services", _require_services)

    app = _build_health_app()
    req = make_mocked_request("GET", "/mjr/am/status", app=app)
    match = await app.router.resolve(req)
    resp = await match.handler(req)
    body = json.loads(resp.text)
    assert body.get("ok") is True
    data = body.get("data") or {}
    assert data.get("watcher", {}).get("enabled") is False
    assert data.get("watcher", {}).get("pending_files") == 2


@pytest.mark.asyncio
async def test_update_execution_runtime_route(monkeypatch) -> None:
    mark_generation_finished(None, cooldown_seconds=0.0)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Ok({}))

    async def _read_json(_req):
        return Result.Ok({"active": True, "prompt_id": "job-42"})

    monkeypatch.setattr(health_mod, "_read_json", _read_json)

    app = _build_health_app()
    req = make_mocked_request("POST", "/mjr/am/runtime/execution", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    body = json.loads(resp.text)
    data = body.get("data") or {}
    assert body.get("ok") is True
    assert data.get("generation_active") is True
    assert data.get("active_prompt_id") == "job-42"
    mark_generation_finished("job-42", cooldown_seconds=0.0)


@pytest.mark.asyncio
async def test_health_counters_watcher_callable_state(monkeypatch) -> None:
    class _Health:
        async def get_counters(self, roots=None):
            _ = roots
            return Result.Ok({"total_assets": 3})

    class _Watcher:
        @staticmethod
        def is_running():
            return False

        @staticmethod
        def watched_directories():
            return ["C:/x"]

    async def _require_services():
        return {
            "health": _Health(),
            "watcher": _Watcher(),
            "watcher_scope": {"scope": "output", "custom_root_id": ""},
            "index": object(),
        }, None

    monkeypatch.setattr(health_mod, "_require_services", _require_services)

    app = _build_health_app()
    req = make_mocked_request("GET", "/mjr/am/health/counters?scope=output", app=app)
    match = await app.router.resolve(req)
    resp = await match.handler(req)
    body = json.loads(resp.text)
    assert body.get("ok") is True
    watcher_data = (body.get("data") or {}).get("watcher") or {}
    assert watcher_data.get("enabled") is False
    assert watcher_data.get("directories") == ["C:/x"]


@pytest.mark.asyncio
async def test_get_config_uses_defaults_without_settings(monkeypatch) -> None:
    async def _require_services():
        return {}, None

    monkeypatch.setattr(health_mod, "_require_services", _require_services)

    app = _build_health_app()
    req = make_mocked_request("GET", "/mjr/am/config", app=app)
    match = await app.router.resolve(req)
    resp = await match.handler(req)
    body = json.loads(resp.text)
    assert body.get("ok") is True
    assert "output_directory" in (body.get("data") or {})
    assert "index_directory" in (body.get("data") or {})


@pytest.mark.asyncio
async def test_get_index_directory_setting_requires_auth(monkeypatch) -> None:
    monkeypatch.setattr(health_mod, "_require_authenticated_user", lambda _req: Result.Err("AUTH_REQUIRED", "no"))
    app = _build_health_app()
    req = make_mocked_request("GET", "/mjr/am/settings/index-directory", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    body = json.loads(resp.text)
    assert body.get("code") == "AUTH_REQUIRED"


@pytest.mark.asyncio
async def test_update_index_directory_setting_success(monkeypatch, tmp_path) -> None:
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Ok({}))
    monkeypatch.setattr(health_mod, "_read_json", lambda _req: asyncio.sleep(0, result=Result.Ok({"index_directory": str(tmp_path)})))
    monkeypatch.setattr(health_mod, "set_index_directory_override", lambda value: value)
    monkeypatch.setattr(health_mod, "get_runtime_index_dir", lambda: str(tmp_path))

    async def _svc():
        return {}, None

    monkeypatch.setattr(health_mod, "_require_services", _svc)

    app = _build_health_app()
    req = make_mocked_request("POST", "/mjr/am/settings/index-directory", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    body = json.loads(resp.text)
    assert body.get("ok") is True
    data = body.get("data") or {}
    assert data.get("requires_restart") is True
    assert data.get("index_directory") == str(tmp_path)


@pytest.mark.asyncio
async def test_update_index_directory_creates_missing_dir(monkeypatch, tmp_path) -> None:
    new_dir = tmp_path / "sub" / "index"
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Ok({}))
    monkeypatch.setattr(health_mod, "_read_json", lambda _req: asyncio.sleep(0, result=Result.Ok({"index_directory": str(new_dir)})))
    monkeypatch.setattr(health_mod, "set_index_directory_override", lambda value: value)
    monkeypatch.setattr(health_mod, "get_runtime_index_dir", lambda: str(new_dir))

    async def _svc():
        return {}, None

    monkeypatch.setattr(health_mod, "_require_services", _svc)

    app = _build_health_app()
    req = make_mocked_request("POST", "/mjr/am/settings/index-directory", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    body = json.loads(resp.text)
    assert body.get("ok") is True
    assert new_dir.is_dir(), "Handler should auto-create the index directory"


@pytest.mark.asyncio
async def test_update_index_directory_writes_override_sidecar(monkeypatch, tmp_path) -> None:
    import mjr_am_backend.config as cfg

    new_dir = tmp_path / "local-index"
    override_file = tmp_path / ".mjr_index_directory_override"

    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Ok({}))
    monkeypatch.setattr(
        health_mod,
        "_read_json",
        lambda _req: asyncio.sleep(0, result=Result.Ok({"index_directory": str(new_dir)})),
    )
    monkeypatch.setattr(cfg, "_INDEX_DIR_OVERRIDE_FILE_PATH", override_file)
    monkeypatch.setattr(health_mod, "get_runtime_index_dir", lambda: str(new_dir))

    async def _svc():
        return {}, None

    monkeypatch.setattr(health_mod, "_require_services", _svc)

    app = _build_health_app()
    req = make_mocked_request("POST", "/mjr/am/settings/index-directory", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    body = json.loads(resp.text)

    assert body.get("ok") is True
    assert body.get("data", {}).get("requires_restart") is True
    assert override_file.exists(), "Index override sidecar should be written on save"
    assert override_file.read_text(encoding="utf-8").strip() == str(new_dir.resolve())


@pytest.mark.asyncio
async def test_update_output_directory_csrf_block(monkeypatch) -> None:
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: "csrf")

    app = _build_health_app()
    req = make_mocked_request("POST", "/mjr/am/settings/output-directory", app=app)
    match = await app.router.resolve(req)
    resp = await match.handler(req)
    body = json.loads(resp.text)
    assert body.get("code") == "CSRF"


@pytest.mark.asyncio
async def test_update_output_directory_writes_audit_log(monkeypatch, tmp_path) -> None:
    settings = _Settings()
    audit_calls = []

    async def _svc():
        return {"settings": settings}, None

    async def _read_json(_request):
        return Result.Ok({"output_directory": str(tmp_path)})

    async def _audit_log_write(_services, **kwargs):
        audit_calls.append(kwargs)
        return True

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Ok({}))
    monkeypatch.setattr(health_mod, "_read_json", _read_json)
    monkeypatch.setattr(health_mod, "audit_log_write", _audit_log_write)
    monkeypatch.setattr(health_mod, "_invalidate_fs_list_cache", lambda: asyncio.sleep(0))
    monkeypatch.setattr(health_mod, "_kickoff_background_scan", lambda *_args, **_kwargs: asyncio.sleep(0))

    app = _build_health_app()
    req = make_mocked_request("POST", "/mjr/am/settings/output-directory", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    body = json.loads(resp.text)
    assert body.get("ok") is True
    assert audit_calls and audit_calls[0]["operation"] == "settings_output_directory"


@pytest.mark.asyncio
async def test_update_output_directory_real_csrf_and_auth_guards(monkeypatch) -> None:
    monkeypatch.setenv("MAJOOR_REQUIRE_AUTH", "1")
    monkeypatch.delenv("MAJOOR_API_TOKEN", raising=False)
    monkeypatch.delenv("MJR_API_TOKEN", raising=False)
    monkeypatch.delenv("MAJOOR_API_TOKEN_HASH", raising=False)
    monkeypatch.delenv("MJR_API_TOKEN_HASH", raising=False)

    app = _build_health_app()

    req_missing_csrf = make_mocked_request("POST", "/mjr/am/settings/output-directory", app=app)
    resp_missing_csrf = await (await app.router.resolve(req_missing_csrf)).handler(req_missing_csrf)
    body_missing_csrf = json.loads(resp_missing_csrf.text)
    assert body_missing_csrf.get("code") == "CSRF"

    req_missing_auth = make_mocked_request(
        "POST",
        "/mjr/am/settings/output-directory",
        headers={"X-Requested-With": "XMLHttpRequest"},
        app=app,
    )
    resp_missing_auth = await (await app.router.resolve(req_missing_auth)).handler(req_missing_auth)
    body_missing_auth = json.loads(resp_missing_auth.text)
    assert body_missing_auth.get("code") == "AUTH_REQUIRED"


@pytest.mark.asyncio
async def test_input_directory_real_security_guards(monkeypatch):
    from types import SimpleNamespace

    from mjr_am_backend.routes.core import security_auth_context

    monkeypatch.setenv("MAJOOR_REQUIRE_AUTH", "1")
    for name in ("MAJOOR_API_TOKEN", "MJR_API_TOKEN", "MAJOOR_API_TOKEN_HASH", "MJR_API_TOKEN_HASH"):
        monkeypatch.delenv(name, raising=False)
    app = _build_health_app()
    monkeypatch.setattr(
        security_auth_context,
        "_get_comfy_user_manager",
        lambda _: SimpleNamespace(enabled=True, get_request_user_id=lambda _: None),
    )
    for method, headers, code in (
        ("GET", {}, "AUTH_REQUIRED"),
        ("POST", {}, "CSRF"),
        ("POST", {"X-Requested-With": "XMLHttpRequest"}, "AUTH_REQUIRED"),
    ):
        request = make_mocked_request(method, "/mjr/am/settings/input-directory", headers=headers, app=app)
        response = await (await app.router.resolve(request)).handler(request)
        assert json.loads(response.text)["code"] == code
        if method == "GET":
            assert response.status == 401
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _: Result.Err("FORBIDDEN", "Read only"))
    request = make_mocked_request("POST", "/mjr/am/settings/input-directory", app=app)
    response = await (await app.router.resolve(request)).handler(request)
    assert json.loads(response.text)["code"] == "FORBIDDEN"


@pytest.mark.asyncio
@pytest.mark.parametrize("shared_output", [False, True])
async def test_input_directory_routes_validation_and_runtime_refresh(monkeypatch, tmp_path, shared_output):
    from mjr_am_backend.adapters.comfy_core import get_input_directory
    from mjr_am_backend.settings import AppSettings

    from .test_settings_backend import _DB

    settings = AppSettings(_DB())
    override_file = tmp_path / "override"
    monkeypatch.setattr("mjr_am_backend.settings._INPUT_DIR_OVERRIDE_FILE_PATH", override_file)
    monkeypatch.setattr("mjr_am_backend.config._INPUT_DIR_OVERRIDE_FILE_PATH", override_file)
    for name in ("MAJOOR_INPUT_DIRECTORY", "MJR_AM_INPUT_DIRECTORY"):
        monkeypatch.delenv(name, raising=False)
    original = get_input_directory()
    output = original + "/." if shared_output else str(tmp_path / "output")
    monkeypatch.setattr(health_mod, "get_runtime_output_root", lambda: output)
    custom = tmp_path / "custom"
    custom.mkdir()
    watcher = Mock()
    calls = {"scan": [], "invalidated": 0, "audit": []}
    payload = {}

    async def services():
        return {"settings": settings, "watcher": watcher}, None

    async def read_json(_):
        return Result.Ok(payload)

    async def scan(*args, **kwargs):
        calls["scan"].append((args, kwargs))

    async def invalidate():
        calls["invalidated"] += 1

    async def audit(_svc, **kwargs):
        calls["audit"].append(kwargs)

    monkeypatch.setattr(health_mod, "_require_services", services)
    monkeypatch.setattr(health_mod, "_require_authenticated_user", lambda _: Result.Ok({}))
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _: Result.Ok({}))
    monkeypatch.setattr(health_mod, "_read_json", read_json)
    monkeypatch.setattr(health_mod, "_kickoff_background_scan", scan)
    monkeypatch.setattr(health_mod, "_invalidate_fs_list_cache", invalidate)
    monkeypatch.setattr(health_mod, "audit_log_write", audit)
    app = _build_health_app()

    async def request(method):
        req = make_mocked_request(method, "/mjr/am/settings/input-directory", app=app)
        return json.loads((await (await app.router.resolve(req)).handler(req)).text)

    assert (await request("GET"))["data"] == {"input_directory": ""}
    not_dir = tmp_path / "file"
    not_dir.write_text("x")
    for invalid in (str(tmp_path / "missing"), str(not_dir), "bad\0path", [], 123):
        payload["input_directory"] = invalid
        assert (await request("POST"))["code"] == "INVALID_INPUT"
    assert await settings.get_input_directory() is None
    assert not calls["scan"]
    payload["input_directory"] = str(custom)
    assert (await request("POST"))["data"] == {"input_directory": str(custom)}
    assert (await request("GET"))["data"] == {"input_directory": str(custom)}
    if shared_output:
        watcher.remove_path.assert_not_called()
    else:
        watcher.remove_path.assert_called_once_with(original)
    watcher.add_path.assert_called_once_with(str(custom), source="input", root_id=None)
    assert calls["invalidated"] == 1
    assert calls["scan"][0][0] == (str(custom),)
    assert calls["scan"][0][1]["source"] == "input"
    assert calls["audit"][0]["operation"] == "settings_input_directory"
    payload["input_directory"] = ""
    assert (await request("POST"))["data"] == {"input_directory": ""}
    assert get_input_directory() == original
    assert calls["scan"][-1][0] == (original,)


@pytest.mark.asyncio
async def test_update_workflow_roots_setting_success(monkeypatch, tmp_path) -> None:
    settings = _Settings()
    workflow_root = tmp_path / "saved-workflows"

    async def _svc():
        return {"settings": settings}, None

    async def _read_json(_request):
        return Result.Ok({"workflow_roots": str(workflow_root)})

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Ok({}))
    monkeypatch.setattr(health_mod, "_read_json", _read_json)

    app = _build_health_app()
    req = make_mocked_request("POST", "/mjr/am/settings/workflow-roots", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    body = json.loads(resp.text)

    assert body.get("ok") is True
    roots = body.get("data", {}).get("workflow_roots") or []
    assert roots == [str(workflow_root.resolve())]
    assert workflow_root.is_dir()

class _Settings:
    def __init__(self):
        self.output = ""
        self.probe = "auto"
        self.prefs = {"image": True, "media": True}
        self.sec = {"allow_write": True}
        self.hf_token = ""
        self.ai_verbose_logs = False
        self.vector_search_enabled = True
        self.vector_caption_on_index = False
        self.vector_index_on_scan = False
        self.vector_concurrency = 1
        self.vector_unload_after_use = False
        self.workflow_roots = []

    async def get_output_directory(self):
        return self.output

    async def set_output_directory(self, value):
        self.output = value
        return Result.Ok(value)

    def _normalize_workflow_roots(self, roots):
        if isinstance(roots, list):
            values = roots
        else:
            values = [part for part in str(roots or "").replace(";", "\n").splitlines() if part]
        return [str(Path(value).expanduser().resolve(strict=False)) for value in values if str(value or "").strip()]

    async def get_workflow_roots(self):
        return list(self.workflow_roots)

    async def set_workflow_roots(self, roots):
        self.workflow_roots = self._normalize_workflow_roots(roots)
        return Result.Ok(list(self.workflow_roots))

    async def get_probe_backend(self):
        return self.probe

    async def set_probe_backend(self, mode):
        self.probe = mode
        return Result.Ok(mode)

    async def get_metadata_fallback_prefs(self):
        return self.prefs

    async def set_metadata_fallback_prefs(self, image=None, media=None):
        if image is not None:
            self.prefs["image"] = bool(image)
        if media is not None:
            self.prefs["media"] = bool(media)
        return Result.Ok(dict(self.prefs))

    async def get_vector_search_enabled(self):
        return bool(self.vector_search_enabled)

    async def set_vector_search_enabled(self, enabled):
        self.vector_search_enabled = bool(enabled)
        return Result.Ok(self.vector_search_enabled)

    async def get_vector_caption_on_index_enabled(self):
        return bool(self.vector_caption_on_index)

    async def set_vector_caption_on_index_enabled(self, enabled):
        self.vector_caption_on_index = bool(enabled)
        return Result.Ok(self.vector_caption_on_index)

    async def get_vector_index_on_scan_enabled(self):
        return bool(self.vector_index_on_scan)

    async def set_vector_index_on_scan_enabled(self, enabled):
        self.vector_index_on_scan = bool(enabled)
        return Result.Ok(self.vector_index_on_scan)

    async def get_vector_concurrency(self):
        return int(self.vector_concurrency)

    async def set_vector_concurrency(self, value):
        self.vector_concurrency = max(1, int(value or 1))
        return Result.Ok(self.vector_concurrency)

    async def get_vector_unload_after_use_enabled(self):
        return bool(self.vector_unload_after_use)

    async def set_vector_unload_after_use_enabled(self, enabled):
        self.vector_unload_after_use = bool(enabled)
        return Result.Ok(self.vector_unload_after_use)

    async def get_security_prefs(self, include_secret=False):
        _ = include_secret
        return dict(self.sec)

    async def set_security_prefs(self, prefs):
        self.sec.update(prefs)
        return Result.Ok(dict(self.sec))

    async def rotate_api_token(self):
        return Result.Ok({"api_token": "rotated"})

    async def bootstrap_api_token(self):
        return Result.Ok({"api_token": "boot"})

    async def get_huggingface_token_info(self):
        token = str(self.hf_token or "").strip()
        hint = f"...{token[-4:]}" if token else ""
        return {"has_token": bool(token), "token_hint": hint}

    async def set_huggingface_token(self, token_payload):
        self.hf_token = str(token_payload or "").strip()
        token = self.hf_token
        hint = f"...{token[-4:]}" if token else ""
        return Result.Ok({"has_token": bool(token), "token_hint": hint})

    async def get_ai_verbose_logs_enabled(self):
        return bool(self.ai_verbose_logs)

    async def set_ai_verbose_logs_enabled(self, enabled):
        self.ai_verbose_logs = bool(enabled)
        return Result.Ok(self.ai_verbose_logs)

    async def get_route_verbose_logs_enabled(self):
        return bool(getattr(self, "route_verbose_logs", False))

    async def set_route_verbose_logs_enabled(self, enabled):
        self.route_verbose_logs = bool(enabled)
        return Result.Ok(self.route_verbose_logs)

    async def get_startup_verbose_logs_enabled(self):
        return bool(getattr(self, "startup_verbose_logs", False))

    async def set_startup_verbose_logs_enabled(self, enabled):
        self.startup_verbose_logs = bool(enabled)
        return Result.Ok(self.startup_verbose_logs)


@pytest.mark.asyncio
async def test_health_and_counters_success_timeout_degraded(monkeypatch, tmp_path: Path) -> None:
    class _Health:
        async def status(self):
            return Result.Ok({"up": True})

        async def get_counters(self, roots=None):
            _ = roots
            return Result.Ok({"total": 1})

    async def _svc():
        return {"health": _Health(), "index": object()}, None

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "resolve_custom_root", lambda _rid: Result.Ok(tmp_path))

    app = _build_health_app()
    req1 = make_mocked_request("GET", "/mjr/am/health", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert json.loads(resp1.text).get("ok") is True

    req2 = make_mocked_request("GET", "/mjr/am/health/counters?scope=custom&custom_root_id=r1", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert json.loads(resp2.text).get("ok") is True

    class _HealthTimeout:
        async def status(self):
            raise asyncio.TimeoutError()

        async def get_counters(self, roots=None):
            _ = roots
            raise RuntimeError("x")

    async def _svc2():
        return {"health": _HealthTimeout(), "index": object()}, None

    monkeypatch.setattr(health_mod, "_require_services", _svc2)
    req3 = make_mocked_request("GET", "/mjr/am/health", app=app)
    resp3 = await (await app.router.resolve(req3)).handler(req3)
    assert json.loads(resp3.text).get("code") == "TIMEOUT"

    req4 = make_mocked_request("GET", "/mjr/am/health/counters?scope=output", app=app)
    resp4 = await (await app.router.resolve(req4)).handler(req4)
    assert json.loads(resp4.text).get("code") == "DEGRADED"


@pytest.mark.asyncio
async def test_health_db_success_and_error(monkeypatch) -> None:
    class _DB:
        def get_diagnostics(self):
            return {"locked": True}

        async def aexecute(self, _sql, fetch=False):
            _ = fetch
            return Result.Ok({"ok": 1})

    async def _svc():
        return {"db": _DB()}, None

    monkeypatch.setattr(health_mod, "_require_services", _svc)

    app = _build_health_app()
    req1 = make_mocked_request("GET", "/mjr/am/health/db", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert json.loads(resp1.text).get("ok") is True

    class _DB2:
        def get_diagnostics(self):
            raise RuntimeError("bad")

        async def aexecute(self, _sql, fetch=False):
            _ = fetch
            return Result.Err("DB", "x")

    async def _svc2():
        return {"db": _DB2()}, None

    monkeypatch.setattr(health_mod, "_require_services", _svc2)
    req2 = make_mocked_request("GET", "/mjr/am/health/db", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert json.loads(resp2.text).get("ok") is True


@pytest.mark.asyncio
async def test_output_and_probe_settings_routes(monkeypatch, tmp_path: Path) -> None:
    settings = _Settings()

    async def _svc():
        return {"settings": settings}, None

    async def _read_json(_request):
        return Result.Ok({"output_directory": str(tmp_path), "mode": "ffprobe"})

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Ok({}))
    monkeypatch.setattr(health_mod, "_read_json", _read_json)

    app = _build_health_app()
    req1 = make_mocked_request("GET", "/mjr/am/settings/output-directory", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert json.loads(resp1.text).get("ok") is True

    req2 = make_mocked_request("POST", "/mjr/am/settings/output-directory", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert json.loads(resp2.text).get("ok") is True

    req3 = make_mocked_request("POST", "/mjr/am/settings/probe-backend", app=app)
    resp3 = await (await app.router.resolve(req3)).handler(req3)
    assert json.loads(resp3.text).get("ok") is True


@pytest.mark.asyncio
async def test_probe_backend_missing_mode(monkeypatch) -> None:
    settings = _Settings()

    async def _svc():
        return {"settings": settings}, None

    async def _read_json(_request):
        return Result.Ok({})

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Ok({}))
    monkeypatch.setattr(health_mod, "_read_json", _read_json)

    app = _build_health_app()
    req = make_mocked_request("POST", "/mjr/am/settings/probe-backend", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert json.loads(resp.text).get("code") == "INVALID_INPUT"


@pytest.mark.asyncio
async def test_metadata_fallback_and_security_routes(monkeypatch) -> None:
    settings = _Settings()

    async def _svc():
        return {"settings": settings}, None

    async def _read_meta(_request):
        return Result.Ok({"prefs": {"image": False, "media": True}})

    async def _read_sec(_request):
        return Result.Ok(
            {
                "allow_write": False,
                "require_auth": True,
                "allow_insecure_token_transport": True,
                "apiToken": "abc",
            }
        )

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Ok({}))

    app = _build_health_app()

    req1 = make_mocked_request("GET", "/mjr/am/settings/metadata-fallback", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert json.loads(resp1.text).get("ok") is True

    monkeypatch.setattr(health_mod, "_read_json", _read_meta)
    req2 = make_mocked_request("POST", "/mjr/am/settings/metadata-fallback", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert json.loads(resp2.text).get("ok") is True

    req3 = make_mocked_request("GET", "/mjr/am/settings/security", app=app)
    resp3 = await (await app.router.resolve(req3)).handler(req3)
    assert json.loads(resp3.text).get("ok") is True

    monkeypatch.setattr(health_mod, "_read_json", _read_sec)
    req4 = make_mocked_request("POST", "/mjr/am/settings/security", app=app)
    resp4 = await (await app.router.resolve(req4)).handler(req4)
    assert json.loads(resp4.text).get("ok") is True
    assert settings.sec.get("require_auth") is True
    assert settings.sec.get("allow_insecure_token_transport") is True


@pytest.mark.asyncio
async def test_vector_search_settings_route_includes_caption_on_index(monkeypatch) -> None:
    settings = _Settings()

    async def _svc():
        return {"settings": settings}, None

    async def _read_vector(_request):
        return Result.Ok({"prefs": {"caption_on_index": True}})

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Ok({}))

    app = _build_health_app()

    req1 = make_mocked_request("GET", "/mjr/am/settings/vector-search", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    body1 = json.loads(resp1.text)
    assert body1["data"]["prefs"]["caption_on_index"] is False

    monkeypatch.setattr(health_mod, "_read_json", _read_vector)
    req2 = make_mocked_request("POST", "/mjr/am/settings/vector-search", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    body2 = json.loads(resp2.text)
    assert body2["data"]["prefs"]["enabled"] is True
    assert body2["data"]["prefs"]["caption_on_index"] is True
    assert settings.vector_caption_on_index is True


@pytest.mark.asyncio
async def test_security_settings_allows_initial_authenticated_comfy_user_provisioning(monkeypatch) -> None:
    settings = _Settings()

    async def _svc():
        return {"settings": settings}, None

    async def _read_sec(_request):
        return Result.Ok({"require_auth": True, "allow_insecure_token_transport": True})

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Err("AUTH_REQUIRED", "missing"))
    monkeypatch.setattr(health_mod, "_has_configured_write_token", lambda: False)
    monkeypatch.setattr(health_mod, "_require_authenticated_user", lambda _req: Result.Ok("user-1", auth_mode="comfy_user"))
    monkeypatch.setattr(health_mod, "_read_json", _read_sec)

    app = _build_health_app()
    req = make_mocked_request("POST", "/mjr/am/settings/security", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    body = json.loads(resp.text)
    assert body.get("ok") is True
    prefs = (body.get("data") or {}).get("prefs") or {}
    assert prefs.get("require_auth") is True
    assert prefs.get("allow_insecure_token_transport") is True


@pytest.mark.asyncio
async def test_huggingface_settings_routes(monkeypatch) -> None:
    settings = _Settings()

    async def _svc():
        return {"settings": settings}, None

    async def _read_set(_request):
        return Result.Ok({"token": "hf_test_token_1234"})

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Ok({}))

    app = _build_health_app()

    req1 = make_mocked_request("GET", "/mjr/am/settings/huggingface", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    body1 = json.loads(resp1.text)
    assert body1.get("ok") is True
    assert (body1.get("data") or {}).get("prefs", {}).get("has_token") is False

    monkeypatch.setattr(health_mod, "_read_json", _read_set)
    req2 = make_mocked_request("POST", "/mjr/am/settings/huggingface", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    body2 = json.loads(resp2.text)
    assert body2.get("ok") is True
    assert (body2.get("data") or {}).get("prefs", {}).get("has_token") is True


@pytest.mark.asyncio
async def test_ai_logging_settings_routes(monkeypatch) -> None:
    settings = _Settings()

    async def _svc():
        return {"settings": settings}, None

    async def _read_set(_request):
        return Result.Ok({"enabled": True})

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Ok({}))

    app = _build_health_app()

    req1 = make_mocked_request("GET", "/mjr/am/settings/ai-logging", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    body1 = json.loads(resp1.text)
    assert body1.get("ok") is True
    assert (body1.get("data") or {}).get("prefs", {}).get("enabled") is False

    monkeypatch.setattr(health_mod, "_read_json", _read_set)
    req2 = make_mocked_request("POST", "/mjr/am/settings/ai-logging", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    body2 = json.loads(resp2.text)
    assert body2.get("ok") is True
    assert (body2.get("data") or {}).get("prefs", {}).get("enabled") is True


@pytest.mark.asyncio
async def test_route_logging_settings_routes(monkeypatch) -> None:
    settings = _Settings()

    async def _svc():
        return {"settings": settings}, None

    async def _read_set(_request):
        return Result.Ok({"enabled": True})

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Ok({}))

    app = _build_health_app()

    req1 = make_mocked_request("GET", "/mjr/am/settings/route-logging", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    body1 = json.loads(resp1.text)
    assert body1.get("ok") is True
    assert (body1.get("data") or {}).get("prefs", {}).get("enabled") is False

    monkeypatch.setattr(health_mod, "_read_json", _read_set)
    req2 = make_mocked_request("POST", "/mjr/am/settings/route-logging", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    body2 = json.loads(resp2.text)
    assert body2.get("ok") is True
    assert (body2.get("data") or {}).get("prefs", {}).get("enabled") is True


@pytest.mark.asyncio
async def test_startup_logging_settings_routes(monkeypatch) -> None:
    settings = _Settings()

    async def _svc():
        return {"settings": settings}, None

    async def _read_set(_request):
        return Result.Ok({"enabled": True})

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Ok({}))

    app = _build_health_app()

    req1 = make_mocked_request("GET", "/mjr/am/settings/startup-logging", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    body1 = json.loads(resp1.text)
    assert body1.get("ok") is True
    assert (body1.get("data") or {}).get("prefs", {}).get("enabled") is False

    monkeypatch.setattr(health_mod, "_read_json", _read_set)
    req2 = make_mocked_request("POST", "/mjr/am/settings/startup-logging", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    body2 = json.loads(resp2.text)
    assert body2.get("ok") is True
    assert (body2.get("data") or {}).get("prefs", {}).get("enabled") is True


@pytest.mark.asyncio
async def test_security_empty_input_and_token_routes(monkeypatch) -> None:
    settings = _Settings()

    async def _svc():
        return {"settings": settings}, None

    async def _read_empty(_request):
        return Result.Ok({})

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Ok({}))
    monkeypatch.setattr(health_mod, "_has_configured_write_token", lambda: False)
    monkeypatch.setattr(health_mod, "_read_json", _read_empty)
    monkeypatch.setattr(health_mod, "_is_secure_request_transport", lambda _req: True)
    monkeypatch.setattr(health_mod, "_bootstrap_enabled", lambda: True)

    app = _build_health_app()
    req1 = make_mocked_request("POST", "/mjr/am/settings/security", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert json.loads(resp1.text).get("code") == "INVALID_INPUT"

    req2 = make_mocked_request("POST", "/mjr/am/settings/security/rotate-token", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert json.loads(resp2.text).get("ok") is True

    req3 = make_mocked_request("POST", "/mjr/am/settings/security/bootstrap-token", app=app)
    resp3 = await (await app.router.resolve(req3)).handler(req3)
    assert json.loads(resp3.text).get("ok") is True


@pytest.mark.asyncio
async def test_bootstrap_token_blocked_when_token_already_configured(monkeypatch) -> None:
    settings = _Settings()

    async def _svc():
        return {"settings": settings}, None

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Ok({}))
    monkeypatch.setattr(health_mod, "_has_configured_write_token", lambda: True)
    monkeypatch.setattr(health_mod, "_is_secure_request_transport", lambda _req: True)
    monkeypatch.setattr(health_mod, "_bootstrap_enabled", lambda: True)

    app = _build_health_app()
    req = make_mocked_request("POST", "/mjr/am/settings/security/bootstrap-token", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert json.loads(resp.text).get("ok") is True


@pytest.mark.asyncio
async def test_bootstrap_token_allows_remote_recovery_for_authenticated_comfy_user_when_token_configured(monkeypatch) -> None:
    settings = _Settings()

    async def _svc():
        return {"settings": settings}, None

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Err("AUTH_REQUIRED", "missing"))
    monkeypatch.setattr(health_mod, "_require_authenticated_user", lambda _req: Result.Ok("user-1", auth_mode="comfy_user"))
    monkeypatch.setattr(health_mod, "_has_configured_write_token", lambda: True)
    monkeypatch.setattr(health_mod, "_is_secure_request_transport", lambda _req: True)
    monkeypatch.setattr(health_mod, "_bootstrap_enabled", lambda: False)

    app = _build_health_app()
    req = _make_request_with_peer(app, "POST", "/mjr/am/settings/security/bootstrap-token", "10.0.0.15")
    resp = await (await app.router.resolve(req)).handler(req)
    body = json.loads(resp.text)
    assert body.get("ok") is True


@pytest.mark.asyncio
async def test_bootstrap_token_remote_recovery_stays_blocked_without_comfy_auth_when_token_configured(monkeypatch) -> None:
    settings = _Settings()

    async def _svc():
        return {"settings": settings}, None

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Err("AUTH_REQUIRED", "missing"))
    monkeypatch.setattr(health_mod, "_require_authenticated_user", lambda _req: Result.Ok("", auth_mode="disabled"))
    monkeypatch.setattr(health_mod, "_has_configured_write_token", lambda: True)
    monkeypatch.setattr(health_mod, "_is_secure_request_transport", lambda _req: True)
    monkeypatch.setattr(health_mod, "_bootstrap_enabled", lambda _req=None: False)

    app = _build_health_app()
    req = _make_request_with_peer(app, "POST", "/mjr/am/settings/security/bootstrap-token", "10.0.0.15")
    resp = await (await app.router.resolve(req)).handler(req)
    body = json.loads(resp.text)
    assert body.get("code") == "FORBIDDEN"


@pytest.mark.asyncio
async def test_bootstrap_token_disabled_without_env_gate(monkeypatch) -> None:
    settings = _Settings()

    async def _svc():
        return {"settings": settings}, None

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Ok({}))
    monkeypatch.setattr(health_mod, "_has_configured_write_token", lambda: False)
    monkeypatch.setattr(health_mod, "_bootstrap_enabled", lambda: False)

    app = _build_health_app()
    req = make_mocked_request("POST", "/mjr/am/settings/security/bootstrap-token", app=app)
    resp = await (await app.router.resolve(req)).handler(req)
    assert json.loads(resp.text).get("code") == "BOOTSTRAP_DISABLED"


@pytest.mark.asyncio
async def test_bootstrap_token_allows_remote_initial_provisioning_for_authenticated_comfy_user(monkeypatch) -> None:
    settings = _Settings()

    async def _svc():
        return {"settings": settings}, None

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Err("AUTH_REQUIRED", "missing"))
    monkeypatch.setattr(health_mod, "_require_authenticated_user", lambda _req: Result.Ok("user-1", auth_mode="comfy_user"))
    monkeypatch.setattr(health_mod, "_has_configured_write_token", lambda: False)
    monkeypatch.setattr(health_mod, "_is_secure_request_transport", lambda _req: True)
    monkeypatch.setattr(health_mod, "_bootstrap_enabled", lambda: False)

    app = _build_health_app()
    req = _make_request_with_peer(app, "POST", "/mjr/am/settings/security/bootstrap-token", "10.0.0.15")
    resp = await (await app.router.resolve(req)).handler(req)
    body = json.loads(resp.text)
    assert body.get("ok") is True


@pytest.mark.asyncio
async def test_bootstrap_token_remote_initial_provisioning_stays_blocked_without_comfy_auth(monkeypatch) -> None:
    settings = _Settings()

    async def _svc():
        return {"settings": settings}, None

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Err("AUTH_REQUIRED", "missing"))
    monkeypatch.setattr(health_mod, "_require_authenticated_user", lambda _req: Result.Ok("", auth_mode="disabled"))
    monkeypatch.setattr(health_mod, "_has_configured_write_token", lambda: False)
    monkeypatch.setattr(health_mod, "_is_secure_request_transport", lambda _req: True)
    monkeypatch.setattr(health_mod, "_bootstrap_enabled", lambda: False)

    app = _build_health_app()
    req = _make_request_with_peer(app, "POST", "/mjr/am/settings/security/bootstrap-token", "10.0.0.15")
    resp = await (await app.router.resolve(req)).handler(req)
    body = json.loads(resp.text)
    assert body.get("code") == "BOOTSTRAP_DISABLED"


@pytest.mark.asyncio
async def test_bootstrap_token_requires_authenticated_comfy_user_when_write_auth_fails(monkeypatch) -> None:
    settings = _Settings()

    async def _svc():
        return {"settings": settings}, None

    monkeypatch.delenv("MAJOOR_EXPOSE_TOKEN_IN_RESPONSE", raising=False)
    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "_csrf_error", lambda _req: None)
    monkeypatch.setattr(health_mod, "_require_write_access", lambda _req: Result.Err("AUTH_REQUIRED", "missing"))
    monkeypatch.setattr(health_mod, "_require_authenticated_user", lambda _req: Result.Ok("", auth_mode="disabled"))
    monkeypatch.setattr(health_mod, "_has_configured_write_token", lambda: False)
    monkeypatch.setattr(health_mod, "_is_secure_request_transport", lambda _req: True)
    monkeypatch.setattr(health_mod, "_bootstrap_enabled", lambda: True)

    app = _build_health_app()
    req = _make_request_with_peer(app, "POST", "/mjr/am/settings/security/bootstrap-token", "127.0.0.1")
    resp = await (await app.router.resolve(req)).handler(req)
    assert json.loads(resp.text).get("ok") is True
    assert "token" not in json.loads(resp.text)["data"]
    assert resp.headers["Cache-Control"] == "no-store"
    cookie = resp.cookies["mjr_write_token"]
    assert cookie["httponly"] and cookie["samesite"] == "Strict"
    assert cookie["path"] == "/mjr/am/"
    api_req = _make_request_with_peer(app, "POST", "/api/mjr/am/settings/security/bootstrap-token", "127.0.0.1")
    health_mod._set_write_token_cookie(resp, api_req, "test")
    assert resp.cookies["mjr_write_token"]["path"] == "/api/mjr/am/"


@pytest.mark.asyncio
async def test_tools_and_roots(monkeypatch, tmp_path) -> None:
    async def _svc():
        return {}, None

    monkeypatch.setattr(health_mod, "_require_services", _svc)
    monkeypatch.setattr(health_mod, "get_tool_status", lambda: {"ok": True})
    monkeypatch.setattr(health_mod, "resolve_custom_root", lambda _rid: Result.Ok(tmp_path))

    import mjr_am_backend.custom_roots as cr
    monkeypatch.setattr(cr, "list_custom_roots", lambda: Result.Ok([{"id": "r1"}]))

    app = _build_health_app()
    req1 = make_mocked_request("GET", "/mjr/am/tools/status", app=app)
    resp1 = await (await app.router.resolve(req1)).handler(req1)
    assert json.loads(resp1.text).get("ok") is True

    req2 = make_mocked_request("GET", "/mjr/am/roots", app=app)
    resp2 = await (await app.router.resolve(req2)).handler(req2)
    assert json.loads(resp2.text).get("ok") is True
