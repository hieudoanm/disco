#!/usr/bin/env bash
#
# install.sh — download the latest disco desktop release for this machine.
#
# Usage:
#   ./scripts/install.sh [--macos|--linux|--windows|--all] [DEST]
#
# Assets are expected on the rolling "latest" GitHub release as Tauri
# bundles (Disco_<version>_<target>.<ext>). Until desktop CI publishes
# them, use scripts/install-local.sh to build from source.

set -euo pipefail

REPO="hieudoanm/disco"
BASE="https://github.com/${REPO}/releases/latest/download"
DEST="${HOME}/Downloads"
OS=""

usage() {
  sed -n '3,9p' "$0" >&2
  exit 1
}

while [ $# -gt 0 ]; do
  case "$1" in
    --macos|--osx|--mac) OS="macos" ;;
    --linux) OS="linux" ;;
    --windows|--win) OS="windows" ;;
    --all) OS="all" ;;
    -h|--help) usage ;;
    -*) echo "unknown flag: $1" >&2; usage ;;
    *) DEST="$1" ;;
  esac
  shift
done

[ -z "$OS" ] && OS="$(uname -s | tr '[:upper:]' '[:lower:]')"
mkdir -p "$DEST"

fetch() {
  local url="$1" out="$2"
  echo "downloading $out"
  curl -fL --retry 3 -o "$DEST/$out" "$url"
}

case "$OS" in
  darwin|macos|osx)
    arch="$(uname -m)"
    [ "$arch" = "arm64" ] && target="aarch64" || target="x64"
    fetch "$BASE/Disco_latest_${target}.dmg" "Disco-${target}.dmg" ;;
  linux)
    arch="$(uname -m)"
    fetch "$BASE/disco_latest_${arch}.AppImage" "disco-${arch}.AppImage"
    chmod +x "$DEST/disco-${arch}.AppImage" ;;
  msys*|mingw*|cygwin*|windows|win)
    fetch "$BASE/Disco_latest_x64-setup.exe" "Disco-setup.exe" ;;
  all)
    fetch "$BASE/Disco_latest_aarch64.dmg" "Disco-aarch64.dmg"
    fetch "$BASE/Disco_latest_x64.dmg" "Disco-x64.dmg"
    fetch "$BASE/disco_latest_amd64.AppImage" "disco-amd64.AppImage"
    chmod +x "$DEST/disco-amd64.AppImage"
    fetch "$BASE/Disco_latest_x64-setup.exe" "Disco-setup.exe" ;;
  *)
    echo "unsupported OS: $OS" >&2
    exit 1 ;;
esac

echo "installed to $DEST"
