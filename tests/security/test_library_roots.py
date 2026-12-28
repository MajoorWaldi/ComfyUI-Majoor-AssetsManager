"""Directory boundaries, exercised through real loopback HTTP requests."""

import os
import re
from pathlib import Path
from unittest.mock import AsyncMock

import pytest
from aiohttp import web
from aiohttp.test_utils import TestClient, TestServer
from mjr_am_backend import custom_roots as store
from mjr_am_backend import library_roots
from mjr_am_backend.library_roots import library_root_problem
from mjr_am_backend.routes.core import paths, security, security_prefs_snapshot
from mjr_am_backend.routes.handlers import assets_impl, custom_roots, health, metadata, workflows

REPO = Path(__file__).resolve().parents[2]
CSRF = {"X-Requested-With": "XMLHttpRequest"}
PNG = b"\x89PNG\r\n\x1a\n"


@pytest.fixture
def libraries(monkeypatch, tmp_path):
    """An empty store plus separate output and input folders."""
    monkeypatch.delenv("MAJOOR_ALLOW_REMOTE_LIBRARY_ROOTS", raising=False)
    monkeypatch.delenv("MAJOOR_REQUIRE_AUTH", raising=False)
    # Preferences and rate limits are process-wide; do not inherit another test's.
    security_prefs_snapshot.reset_snapshot_for_tests()
    security._reset_security_state_for_tests()
    monkeypatch.setattr(library_roots, "_home_dir", lambda: tmp_path / "home")
    for name in ("output", "input", "home", "media", "outside"):
        (tmp_path / name).mkdir()
    data = {"roots": []}
    monkeypatch.setattr(store, "_read_store", lambda **_: data)
    monkeypatch.setattr(store, "_write_store", lambda *_, **__: store.Result.Ok(True))
    monkeypatch.setattr(store, "_resolve_builtin_roots", lambda: (tmp_path / "output", tmp_path / "input"))
    monkeypatch.setattr(paths, "_get_allowed_directories", lambda: [tmp_path / "output", tmp_path / "input"])
    monkeypatch.setattr(custom_roots, "_kickoff_background_scan", AsyncMock())
    monkeypatch.setattr(custom_roots, "_require_services", AsyncMock(return_value=({}, None)))
    return tmp_path


def _client() -> TestClient:
    app = web.Application()
    routes = web.RouteTableDef()
    custom_roots.register_custom_roots_routes(routes)
    metadata.register_metadata_routes(routes)
    app.add_routes(routes)
    return TestClient(TestServer(app))


async def _add(client, path, **headers):
    resp = await client.post("/mjr/am/custom-roots", json={"path": str(path)}, headers={**CSRF, **headers})
    return await resp.json()


@pytest.mark.asyncio
@pytest.mark.parametrize("flag", ["", "&browser_mode=1"])
async def test_media_is_only_served_from_registered_libraries(libraries, flag):
    inside, outside = libraries / "media" / "a.png", libraries / "outside" / "b.png"
    inside.write_bytes(PNG)
    outside.write_bytes(PNG)
    async with _client() as client:
        assert (await _add(client, libraries / "media"))["ok"]

        ok = await client.get(f"/mjr/am/custom-view?filepath={inside}{flag}")
        assert (ok.status, await ok.read()) == (200, PNG)
        for target in (outside, libraries / "media" / ".." / "outside" / "b.png"):
            refused = await client.get(f"/mjr/am/custom-view?filepath={target}{flag}")
            assert (await refused.json())["code"] == "FORBIDDEN"

        assert (await (await client.get(f"/mjr/am/folder-info?filepath={inside.parent}{flag}")).json())["ok"]
        refused = await client.get(f"/mjr/am/folder-info?filepath={outside.parent}{flag}")
        assert (await refused.json())["code"] == "FORBIDDEN"


@pytest.mark.asyncio
async def test_symlink_inside_library_cannot_reach_outside(libraries):
    outside = libraries / "outside" / "b.png"
    outside.write_bytes(PNG)
    link = libraries / "media" / "link"
    try:
        link.symlink_to(outside.parent, target_is_directory=True)
    except OSError:
        pytest.skip("symlinks unavailable")
    async with _client() as client:
        assert (await _add(client, libraries / "media"))["ok"]
        view = await client.get(f"/mjr/am/custom-view?filepath={link / 'b.png'}")
        assert (await view.json())["code"] == "FORBIDDEN"
        info = await client.get(f"/mjr/am/folder-info?filepath={link}")
        assert (await info.json())["code"] == "FORBIDDEN"


@pytest.mark.asyncio
async def test_libraries_are_chosen_locally_unless_the_server_opts_in(libraries, monkeypatch):
    async with _client() as client:
        proxied = {"X-Forwarded-For": "127.0.0.1"}
        assert (await _add(client, libraries / "media", **proxied))["code"] == "FORBIDDEN"
        monkeypatch.setenv("MAJOOR_ALLOW_REMOTE_LIBRARY_ROOTS", "1")
        assert (await _add(client, libraries / "media", **proxied))["ok"]


@pytest.mark.asyncio
async def test_unsafe_directories_are_refused_over_http(libraries, monkeypatch):
    monkeypatch.setenv("MAJOOR_ALLOW_REMOTE_LIBRARY_ROOTS", "1")  # the opt-in does not lift this
    (libraries / "home" / ".ssh").mkdir()
    async with _client() as client:
        for path in (Path(libraries.anchor), libraries / "home", libraries / "home" / ".ssh"):
            assert (await _add(client, path))["code"] == "FORBIDDEN", path


@pytest.mark.skipif(os.name == "nt", reason="POSIX layout")
@pytest.mark.parametrize("path", ["/", "/etc", "/etc/ssl", "/usr/share", "/var", "/var/lib/x", "/proc", "/home/u/.aws/x"])
def test_posix_system_directories_are_refused(path):
    assert library_root_problem(Path(path))


@pytest.mark.skipif(os.name == "nt", reason="POSIX layout")
@pytest.mark.parametrize("path", ["/mnt/nas", "/media/u/disk/pics", "/run/media/u/disk", "/opt/library", "/data", "/var/local/x"])
def test_posix_media_directories_are_accepted(path):
    assert library_root_problem(Path(path)) is None


@pytest.mark.asyncio
@pytest.mark.parametrize(
    "setting,key", [("input", "input_directory"), ("output", "output_directory"), ("index", "index_directory")]
)
async def test_directory_settings_share_the_policy(libraries, monkeypatch, setting, key):
    app = web.Application()
    routes = web.RouteTableDef()
    health.register_health_routes(routes)
    app.add_routes(routes)
    monkeypatch.setattr(health, "_require_services", AsyncMock(return_value=({"settings": object()}, None)))
    url = f"/mjr/am/settings/{setting}-directory"
    async with TestClient(TestServer(app)) as client:
        for path, headers in ((libraries.anchor, {}), (libraries / "media", {"X-Forwarded-For": "127.0.0.1"})):
            resp = await client.post(url, json={key: str(path)}, headers={**CSRF, **headers})
            assert (await resp.json())["code"] == "FORBIDDEN", (path, headers)


def test_no_desktop_launch_routes_or_commands_are_shipped():
    routes = web.RouteTableDef()
    assets_impl.register_asset_routes(routes)
    workflows.register_workflow_routes(routes)
    assert not [r.path for r in routes if re.search(r"open-(in-folder|root)", r.path)]
    launcher = re.compile(r"startfile|xdg-open|explorer(\.exe)?[\"']|[\"']open[\"'], |webbrowser|osascript")
    for package in ("mjr_am_backend", "mjr_am_shared"):
        for source in (REPO / package).rglob("*.py"):
            assert not launcher.search(source.read_text(encoding="utf-8")), source


@pytest.mark.asyncio
async def test_metadata_is_only_read_from_registered_libraries(libraries, monkeypatch):
    read = []

    class Meta:
        async def get_metadata(self, path, **_):
            read.append(Path(path))
            return store.Result.Ok({})

    monkeypatch.setattr(metadata, "_require_services", AsyncMock(return_value=({"metadata": Meta()}, None)))
    monkeypatch.setattr(metadata, "_check_rate_limit", lambda *_, **__: (True, None))
    inside, outside = libraries / "media" / "a.png", libraries / "outside" / "b.png"
    link, script = libraries / "media" / "link.png", libraries / "media" / "a.py"
    for file in (inside, outside, script):
        file.write_bytes(PNG)
    link.symlink_to(outside)
    async with _client() as client:
        assert (await _add(client, libraries / "media"))["ok"]

        async def code(target):
            query = {"type": "custom", "filename": "x.png", "filepath": str(target)}
            return (await (await client.get("/mjr/am/metadata", params=query)).json())["code"]

        assert await code(inside) == "OK"
        missing = libraries / "outside" / "missing.png"
        for target in (outside, missing, libraries / "media" / ".." / "outside" / "b.png", link, script):
            assert await code(target) == "FORBIDDEN"
    assert read == [inside]


@pytest.mark.asyncio
async def test_only_media_files_can_be_moved_between_folders(libraries, monkeypatch):
    monkeypatch.setattr(custom_roots, "_check_rate_limit", lambda *_, **__: (True, None))
    image, script = libraries / "output" / "a.png", libraries / "output" / "a.py"
    image.write_bytes(PNG)
    script.write_text("pass")
    destination = libraries / "output" / "sub"
    destination.mkdir()
    async with _client() as client:

        async def move(file):
            body = {"op": "move_file", "path": str(file), "destination": str(destination)}
            return (await (await client.post("/mjr/am/browser/folder-op", json=body, headers=CSRF)).json())["code"]

        assert await move(script) == "UNSUPPORTED"
        assert script.exists()
        denied = store.Result.Err("FORBIDDEN", "disabled")
        with monkeypatch.context() as patch:
            patch.setattr(custom_roots, "_resolve_security_prefs", AsyncMock(return_value={"safe_mode": True}))
            patch.setattr(custom_roots, "_require_operation_enabled", lambda *_, **__: denied)
            assert await move(image) == "FORBIDDEN"
            assert image.exists()
        assert await move(image) == "OK"
        assert (destination / "a.png").exists()
