#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
REPO_ROOT="$(cd "$SKILL_DIR/../.." && pwd)"
SOURCE_DIR="$REPO_ROOT/Crspy"
REFERENCE_DIR="$SKILL_DIR/references"

CN_SOURCE="$SOURCE_DIR/Crspy DesignSystem-CN-v1.0.md"
EN_SOURCE="$SOURCE_DIR/Crspy DesignSystem-Default.md"

if [[ ! -f "$CN_SOURCE" || ! -f "$EN_SOURCE" ]]; then
  echo "Canonical Crspy design-system files were not found under: $SOURCE_DIR" >&2
  exit 1
fi

cp "$CN_SOURCE" "$REFERENCE_DIR/design-system-cn.md"
cp "$EN_SOURCE" "$REFERENCE_DIR/design-system-en.md"

(
  cd "$REFERENCE_DIR"
  shasum -a 256 design-system-cn.md design-system-en.md > spec-snapshot.sha256
)

echo "Crspy design-system snapshots synchronized."
