# Registry release audit

The publish workflow packs the built node with Comfy CLI 1.25.0. It scans the ZIP bytes and every decompressed file. It checks paths, duplicate names, required files, ZIP integrity, backend modules and frontend build output. Reports are available in the Actions summary and the archive-audit artifact, including on scan failures.

A new match, a changed reviewed file, an invalid package or an incomplete scan stops the release. The Registry job verifies the SHA-256 from the successful audit and checks the package metadata against the checkout. It uses the pinned Comfy CLI client to upload the same ZIP as the draft GitHub release. Standard node publish would rebuild the ZIP. Recheck the client API when upgrading Comfy CLI.

## Review a finding

1. Open report.json and inspect the named source, rule, matching lines and file digest. Binary matches and conditions without text offsets may have no line numbers.
2. Investigate the file and its origin before deciding whether to fix it or submit a false positive for review. Avoid posting private paths, credentials or unreleased source.
3. For an independently reviewed false positive, record the exact file, source rule path, rule name, SHA-256 and rationale in yara_reviews.json in a reviewed change. Do not copy the full scan into this file. No review suppresses scanning.
4. Re-run the workflow after review. The two ZIP identification rules apply only to the outer container. See [Comfy-Org report 416](https://github.com/Comfy-Org/registry-backend/issues/416) for the six initial file matches. These local classifications do not imply Registry approval.

## Reproduce locally

Use a clean checkout containing all runtime files in the Git index. Build with npm ci --ignore-scripts and npm run build. Install comfy-cli==1.25.0 and yara-python==4.5.4 in a separate Python environment. Use the sparse checkout and revision from .github/workflows/publish.yml for the scanner directory outside the package.

```sh
comfy --skip-prompt --no-enable-telemetry node pack
python scripts/audit_release.py node.zip ../rules-only tests/__reports__/registry-audit
```

When updating the scanner revision, review upstream changes and the configured exclusions. Update the workflow pin, revision and expected source count together, then verify the complete report.
