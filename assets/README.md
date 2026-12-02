# assets

Canonical branding sources for disco.

- `branding/svg/` — logo SVG sources (mark + wordmark, light/dark). These are
  the source of truth.
- `branding/images/` — rasterised PNGs. Regenerate with
  `assets/branding/brand.sh [width]` (requires `rsvg-convert`, `inkscape`,
  `cairosvg`, or ImageMagick).
- `branding/brand.sh` — renders every SVG in `branding/svg/` to PNG in
  `branding/images/`.
