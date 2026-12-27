"""Audit the packaged node without extracting files or executing archive code."""

import argparse
import hashlib
import json
import stat
import zipfile
from pathlib import Path, PurePosixPath

REQUIRED = {
    "__init__.py",
    "nodes.py",
    "pyproject.toml",
    "requirements.txt",
    "dist/entry.js",
    "user_guide.html",
    "mjr_am_backend/features/index/native_ai.py",
    "mjr_am_backend/features/index/native_config.py",
    "mjr_am_backend/features/index/native_index.py",
    "mjr_am_backend/adapters/db/schema_native_ai.py",
}
DEV = {".git", ".github", ".venv", "node_modules", "ui", "tools", "scripts", "tests", "__pycache__"}
REVISION = "4906397fbf4faf34a39f65713c41075af63da2e4"


def compile_rules(root):
    import yara

    config = json.loads((root / "config.json").read_text(encoding="utf-8"))
    folder = root / config["yara_rules_relpath"]
    sources = {
        f.relative_to(folder).as_posix(): str(f)
        for f in sorted(folder.rglob("*"))
        if f.suffix.lower() in {".yar", ".yara"}
        and f.is_file()
        and f.name not in config["exclude_tests_yara"]
    }
    if len(sources) != 3290:
        raise ValueError(f"Unexpected ruleset size: {len(sources)}")
    compiled = yara.compile(filepaths=sources)
    return compiled, yara.__version__


def check_entries(entries):
    seen = set()
    errors = []
    for entry in entries:
        name = entry.filename
        path = PurePosixPath(name)
        if (
            name != entry.orig_filename
            or ":" in name
            or "\\" in name
            or path.is_absolute()
            or ".." in path.parts
            or path.as_posix() != name.rstrip("/")
            or stat.S_ISLNK(entry.external_attr >> 16)
            or name.casefold() in seen
        ):
            errors.append(f"Unsafe or duplicate path: {name!r}")
        seen.add(name.casefold())
        if (
            (path.parts and path.parts[0] in DEV)
            or "__pycache__" in path.parts
            or path.name == ".env"
            or path.suffix in {".pyc", ".zip", ".pem", ".key"}
        ):
            errors.append(f"Unexpected package entry: {name!r}")
    for missing in sorted(
        REQUIRED - {i.filename for i in entries if i.file_size and not i.is_dir()}
    ):
        errors.append(f"Missing or empty file: {missing}")
    return errors


def scan(archive, rules, reviews):
    findings = []
    inventory = {}

    def inspect(name, data, binary=False):
        digest = hashlib.sha256(data).hexdigest()
        for match in rules.match(data=data, timeout=90):
            lines = {
                data.count(b"\n", 0, instance.offset) + 1
                for string in match.strings
                for instance in string.instances
                if not binary and b"\x00" not in data[:8192]
            }
            review = next(
                (
                    r["reason"]
                    for r in reviews
                    if (r["file"], r["source"], r["rule"], r["sha256"])
                    == (name, match.namespace, match.rule, digest)
                ),
                None,
            )
            if binary and (match.namespace, match.rule) in {
                ("fsf-compressed/ft_zip.yara", "ft_zip"),
                ("yarasigs-x64dbg/packer.yara", "Zip_Archive"),
            }:
                review = "ZIP container identification only"
            findings.append(
                dict(
                    file=name,
                    source=match.namespace,
                    rule=match.rule,
                    sha256=digest,
                    lines=sorted(lines),
                    review=review,
                )
            )
        return digest

    checksum = inspect("<archive>", archive.read_bytes(), binary=True)
    with zipfile.ZipFile(archive) as package:
        entries = package.infolist()
        errors = check_entries(entries)
        for entry in entries:
            if not entry.is_dir():
                inventory[entry.filename] = inspect(entry.filename, package.read(entry))
    return dict(
        sha256=checksum,
        files=inventory,
        findings=findings,
        errors=errors,
        new=sum(not f["review"] for f in findings),
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path)
    parser.add_argument("scanner", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    report = {"revision": REVISION, "errors": [], "new": 0}
    try:
        rules, version = compile_rules(args.scanner)
        report.update(yara=version, rules=sum(1 for _ in rules))
        reviews = json.loads(
            Path(__file__).with_name("yara_reviews.json").read_text(encoding="utf-8")
        )
        report.update(scan(args.archive, rules, reviews))
        # Comfy CLI can omit new files that are still outside the Git index.
        for folder in ("mjr_am_backend", "mjr_am_shared", "dist"):
            for path in sorted(Path(folder).rglob("*")):
                if path.is_file() and (folder == "dist" or path.suffix == ".py"):
                    if (
                        report["files"].get(path.as_posix())
                        != hashlib.sha256(path.read_bytes()).hexdigest()
                    ):
                        report["errors"].append(
                            f"Missing or modified runtime file: {path.as_posix()}"
                        )
    except Exception as exc:
        report["errors"].append(f"Audit incomplete: {exc}")
    (args.output / "report.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    summary = [
        "## Registry archive audit",
        "",
        f"Files scanned: {len(report.get('files', {}))} · New findings: {report['new']} · "
        f"Errors: {len(report['errors'])}",
        "",
        f"Archive SHA-256: `{report.get('sha256', 'unavailable')}`",
        "",
        "| Status | File | Rule | Lines | Review |",
        "|---|---|---|---|---|",
    ]
    for row in report.get("findings", []):
        status = "Reviewed" if row["review"] else "NEW"
        lines = ", ".join(map(str, row["lines"])) or "No text offset"
        name = row["file"].replace("|", "&#124;").replace("\n", " ")
        summary.append(
            f"| {status} | `{name}` | `{row['rule']}` | {lines} | {row['review'] or 'Pending'} |"
        )
    if report["errors"]:
        summary.extend(["", "See report.json for validation errors."])
    (args.output / "summary.md").write_text("\n".join(summary) + "\n", encoding="utf-8")
    if report["errors"] or report["new"]:
        raise SystemExit("Release blocked. Review the archive audit artifact.")


if __name__ == "__main__":
    main()
