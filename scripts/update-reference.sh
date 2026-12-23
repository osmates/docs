#!/usr/bin/env bash
# Copies docs/reference from osmates/osmates at a branch, tag, or commit (main by default) into reference/.
set -euo pipefail

cd "$(dirname "$0")/.."
ref="${1:-main}"
commit="$(git ls-remote https://github.com/osmates/osmates "$ref" | head -1 | cut -f1)"
commit="${commit:-$ref}"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

curl -fsSL "https://codeload.github.com/osmates/osmates/tar.gz/$commit" | tar -xz -C "$work" --strip-components=1
rm -rf reference
cp -R "$work/docs/reference" reference
echo "$commit" > reference/VERSION
