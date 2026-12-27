import runpy
import sys
from pathlib import Path


def test_pip_audit_command_keeps_runtime_audit_with_one_exception():
    root = Path(__file__).resolve().parents[2]
    gate = runpy.run_path(str(root / "scripts" / "run_quality_gate.py"))

    assert gate["_pip_audit_cmd"]() == [
        sys.executable,
        "-m",
        "pip_audit",
        "--strict",
        "--skip-editable",
        "--ignore-vuln",
        "CVE-2026-137940",
        "-r",
        "requirements.txt",
    ]
