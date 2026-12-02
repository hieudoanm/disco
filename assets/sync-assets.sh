#!/usr/bin/env bash
# Sync canonical branding SVGs into packages/landing/public/.
#
#   assets/branding/svg/og.svg   -> public/og/og.svg + public/og/og.png (1200x630)
#   assets/branding/svg/icon.svg -> public/icons/icon.svg + public/icons/icon-*.png
#                                + public/favicon.ico
#
# Requires rsvg-convert (librsvg); ImageMagick (magick) for favicon.ico.
# No-op when the repo has no packages/landing/public directory.

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BRANDING_SVG="$REPO_ROOT/assets/branding/svg"
PUBLIC_DIR="$REPO_ROOT/packages/landing/public"

if [ ! -d "$PUBLIC_DIR" ]; then
  echo "no packages/landing/public — nothing to sync"
  exit 0
fi

command -v rsvg-convert >/dev/null 2>&1 || {
  echo "rsvg-convert is required but not installed" >&2
  echo "  macOS:  brew install librsvg" >&2
  exit 1
}

mkdir -p "$PUBLIC_DIR/og" "$PUBLIC_DIR/icons"

if [ -f "$BRANDING_SVG/og.svg" ]; then
  cp "$BRANDING_SVG/og.svg" "$PUBLIC_DIR/og/og.svg"
  rsvg-convert -w 1200 -h 630 -o "$PUBLIC_DIR/og/og.png" "$BRANDING_SVG/og.svg"
  echo "synced og.svg + rendered og.png (1200x630)"
fi

if [ -f "$BRANDING_SVG/icon.svg" ]; then
  cp "$BRANDING_SVG/icon.svg" "$PUBLIC_DIR/icons/icon.svg"
  for size_file in "$PUBLIC_DIR"/icons/icon-*.png; do
    [ -f "$size_file" ] || continue
    size="$(basename "$size_file" .png | sed -E 's/icon-([0-9]+)x[0-9]+/\1/')"
    rsvg-convert -w "$size" -h "$size" -o "$size_file" "$BRANDING_SVG/icon.svg"
  done
  echo "synced icon.svg + re-rendered icon PNGs"
fi

if command -v magick >/dev/null 2>&1 && [ -f "$PUBLIC_DIR/icons/icon.svg" ]; then
  magick -background none "$PUBLIC_DIR/icons/icon.svg" \
    \( -clone 0 -resize 16x16 \) \
    \( -clone 0 -resize 32x32 \) \
    \( -clone 0 -resize 48x48 \) \
    -delete 0 "$PUBLIC_DIR/favicon.ico"
  echo "rendered $PUBLIC_DIR/favicon.ico (16/32/48)"
elif [ -f "$PUBLIC_DIR/icons/icon.svg" ]; then
  echo "note: 'magick' not found — favicon.ico left unchanged" >&2
fi
