"""Regression checks using temporary media, mocked sessions and no desktop launches."""
import json
from unittest.mock import AsyncMock, Mock

import pytest
from aiohttp import web
from aiohttp.test_utils import make_mocked_request
from mjr_am_backend.features.workflows import service
from mjr_am_backend.routes.assets import path_guard
from mjr_am_backend.routes.core.security import _is_direct_local_request
from mjr_am_backend.routes.handlers import assets_impl, batch_zip, workflows
from mjr_am_backend.shared import Result


@pytest.mark.parametrize("peer,headers,local", [
    ("127.0.0.1", {}, True),
    ("::1", {}, True),
    ("127.0.0.1", {"Forwarded": "for=192.0.2.1"}, False),
    ("127.0.0.1", {"X-Forwarded-For": "192.0.2.1"}, False),
    ("192.0.2.1", {"X-Real-IP": "127.0.0.1"}, False),
])
def test_desktop_requires_direct_loopback(peer, headers, local):
    transport = Mock()
    transport.get_extra_info.return_value = (peer, 1234)
    request = make_mocked_request("POST", "/", transport=transport, headers=headers)
    assert _is_direct_local_request(request) is local


@pytest.mark.asyncio
@pytest.mark.parametrize("local,enabled", [(False, True), (True, False), (True, True)])
async def test_workflow_folder_respects_desktop_policy(monkeypatch, tmp_path, local, enabled):
    app = web.Application()
    routes = web.RouteTableDef()
    workflows.register_workflow_routes(routes)
    app.add_routes(routes)
    monkeypatch.setattr(workflows, "_csrf_error", lambda _: None)
    monkeypatch.setattr(workflows, "_require_write_access", lambda _: Result.Ok(True))
    monkeypatch.setattr(workflows, "_is_direct_local_request", lambda _: local)
    monkeypatch.setattr(workflows, "_require_services", AsyncMock(return_value=({}, None)))
    monkeypatch.setattr(workflows, "_resolve_security_prefs", AsyncMock(return_value={"allow_open_in_folder": enabled}))
    monkeypatch.setattr(workflows, "_check_workflow_write_rate_limit", lambda *_: Result.Ok(True))
    monkeypatch.setattr(workflows, "_audit_workflow_write", AsyncMock())
    monkeypatch.setattr(workflows, "managed_workflow_root", lambda **_: tmp_path)
    monkeypatch.setattr(workflows, "workflow_roots", lambda: [tmp_path])
    launch = Mock(return_value=Result.Ok({"opened": True}))
    monkeypatch.setattr(workflows, "_open_folder_path", launch)
    req = make_mocked_request("POST", "/mjr/am/workflows/open-root", app=app)
    result = json.loads((await (await app.router.resolve(req)).handler(req)).text)
    if local and enabled:
        assert result["ok"]
        launch.assert_called_once_with(tmp_path)
    else:
        assert result["code"] == "FORBIDDEN"
        launch.assert_not_called()


def test_media_policy_applies_to_download_preview_and_zip(monkeypatch, tmp_path):
    monkeypatch.setattr(path_guard, "_get_allowed_directories", lambda: [tmp_path])
    monkeypatch.setattr(path_guard, "list_custom_roots", lambda: Result.Ok([]))
    monkeypatch.setattr(assets_impl, "_is_resolved_path_allowed", lambda p: p.is_relative_to(tmp_path))
    assert path_guard.library_path_candidate(str(tmp_path.parent / "other.png")) is None
    assert path_guard.library_path_candidate(str(tmp_path / ".." / "other.png")) is None
    for name in ("settings.json", "assets.sqlite", "archive.zip", "notes.txt"):
        path = tmp_path / name
        path.write_bytes(b"test")
        assert assets_impl._wired_resolve_download_path(str(path)).status == 403
        assert assets_impl.build_download_response(path, preview=True).status == 403
        assert not batch_zip._is_valid_candidate_path(path, tmp_path)
    image = tmp_path / "asset.svg"
    image.write_bytes(b"<svg/>")
    assert assets_impl._wired_resolve_download_path(str(image)) == image
    assert batch_zip._is_valid_candidate_path(image, tmp_path)
    assert assets_impl.build_download_response(image, preview=True).headers["Content-Security-Policy"] == "sandbox"


def test_workflow_reader_rechecks_scope_and_file_size(tmp_path, monkeypatch):
    root = tmp_path / "workflows"
    root.mkdir()
    monkeypatch.setattr(service, "workflow_roots", lambda: [root])
    inside = root / "example.json"
    outside = tmp_path / "outside.json"
    for path in (inside, outside):
        path.write_text('{"nodes":[{"id":1,"type":"KSampler"}]}', encoding="utf-8-sig")
    assert service._safe_read_workflow_json(inside)
    assert service._safe_read_workflow_json(outside) is None
    assert service._safe_read_workflow_json(root / ".." / outside.name) is None
    monkeypatch.setattr(service, "MAX_WORKFLOW_JSON_BYTES", 8)
    assert service._safe_read_workflow_json(inside) is None
