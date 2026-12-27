import hashlib
import zipfile
from types import SimpleNamespace

import pytest
from scripts import audit_release, publish_audited


def package(tmp_path):
    archive = tmp_path / "node.zip"
    with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED) as z:
        for path in audit_release.REQUIRED:
            z.writestr(path, b"example")
        z.writestr("mjr_am_backend/adapters/tools/example.py", b"first\nsecond\n")
    return archive


def test_scan_reviews_only_exact_file_and_rule(tmp_path):
    archive = package(tmp_path)
    scanned = []

    def match(data, timeout):
        scanned.append(data)
        if data != b"first\nsecond\n":
            return []
        string = SimpleNamespace(instances=[SimpleNamespace(offset=6)])
        return [SimpleNamespace(rule="sample", namespace="sample.yar", strings=[string])]

    rules = SimpleNamespace(match=match)
    result = audit_release.scan(archive, rules, [])
    assert not result["errors"]
    assert scanned[0] == archive.read_bytes()
    assert len(scanned) == len(result["files"]) + 1
    assert result["new"] == 1
    (finding,) = result["findings"]
    assert finding["lines"] == [2]
    review = dict(finding, reason="Checked fixture")
    assert audit_release.scan(archive, rules, [review])["new"] == 0
    for field in ("sha256", "file", "rule", "source"):
        assert audit_release.scan(archive, rules, [{**review, field: "changed"}])["new"] == 1


def test_reject_invalid_entries(tmp_path):
    with zipfile.ZipFile(package(tmp_path)) as z:
        entries = z.infolist()
    assert not audit_release.check_entries(entries)
    assert audit_release.check_entries(entries[1:])
    for name in ("../outside", "/absolute", "tests/dev", "tools/dev", ".env", "NODES.PY"):
        assert audit_release.check_entries([*entries, zipfile.ZipInfo(name)])


def test_publish_verifies_bytes_and_metadata(tmp_path, monkeypatch):
    monkeypatch.chdir(tmp_path)
    archive = package(tmp_path)
    digest = hashlib.sha256(archive.read_bytes()).hexdigest()
    metadata = tmp_path / "pyproject.toml"
    metadata.write_bytes(b"example")
    publish_audited.verify(archive, digest)
    metadata.write_bytes(b"different")
    with pytest.raises(ValueError, match="metadata"):
        publish_audited.verify(archive, digest)
    archive.write_bytes(b"changed")
    with pytest.raises(ValueError, match="differs"):
        publish_audited.verify(archive, digest)
