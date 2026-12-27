"""Use the pinned Comfy CLI Registry client without repacking the scanned ZIP."""

import hashlib
import os
import zipfile
from pathlib import Path


def verify(archive: Path, expected: str) -> None:
    if hashlib.sha256(archive.read_bytes()).hexdigest() != expected:
        raise ValueError("Artifact differs from the audited node.zip")
    with zipfile.ZipFile(archive) as package:
        if package.read("pyproject.toml") != Path("pyproject.toml").read_bytes():
            raise ValueError("Registry metadata differs from the audited package")


def main():
    from comfy_cli.command.custom_nodes.command import registry_api, validate_node_for_publishing
    from comfy_cli.file_utils import upload_file_to_signed_url

    archive = Path("node.zip")
    verify(archive, os.environ["AUDITED_SHA256"])
    config = validate_node_for_publishing()
    try:
        response = registry_api.publish_node_version(config, os.environ["REGISTRY_ACCESS_TOKEN"])
        upload_file_to_signed_url(response.signedUrl, str(archive))
    except Exception as exc:
        # Never log the signed upload URL or request body.
        raise SystemExit(f"Registry upload failed ({type(exc).__name__})") from None


if __name__ == "__main__":
    main()
