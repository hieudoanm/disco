# AGENTS.md — assets

Rules for working in `assets/`.

## Structure

- `branding/svg/*.svg` — canonical sources: `logo-mark-{light,dark}`,
  `logo-text-{light,dark}`, `og.svg`, `icon.svg`
- `branding/png/` — generated output (never edit PNGs directly)
- `svg-to-png.sh`, `sync-assets.sh` — regeneration scripts

## Commands

```bash
./assets/svg-to-png.sh    # regenerate branding/png/ (requires rsvg-convert)
./assets/sync-assets.sh   # copy branding into packages/landing/public/
```

## Conventions

- SVGs are the sources of truth; PNGs are generated — after editing an SVG, run
  `svg-to-png.sh`, and `sync-assets.sh` too if it feeds the app.
- `sync-assets.sh` maps `og.svg` → `public/og/og.svg` + `og.png` (1200×630),
  `icon.svg` → `public/icons/icon.svg` + every `icon-*.png` at its filename
  size, and rebuilds `public/favicon.ico` via ImageMagick.
- Palette: DISCO blue `#2563EB` tile with white mark strokes; light/dark logo
  variants differ only in wordmark colour.
- `og.svg` is a 1280×630 viewBox rendered at 1200×630; keep text inside the safe
  margins.

## Validation

Regenerated PNGs committed alongside the SVG change; `packages/landing/public/`
assets in sync after `sync-assets.sh`.

## Brand mark

- The logo/favicon glyph must come from a **`react-icons/pi` (Phosphor) icon
  SVG** — the same icon set the landing page uses — not a hand-drawn path. Keep
  the existing background/stroke styling when swapping glyphs.
