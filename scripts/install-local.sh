#!/usr/bin/env bash
#
# install-local.sh — build disco from this checkout and launch the desktop app.
#
# Usage:
#   ./scripts/install-local.sh [--web-only]

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

pnpm install --frozen-lockfile

if [ "${1:-}" = "--web-only" ]; then
  pnpm --filter @disco/landing build
  echo "static export at packages/landing/out/ — serve it with any static server"
  exit 0
fi

# Build the web export, then bundle the Tauri desktop app.
pnpm --filter @disco/landing build
pnpm --filter @disco/landing exec tauri build

echo "bundles written under packages/landing/src-tauri/target/release/bundle/"
