# assets

Canonical branding sources for disco.

## Layout

```text
assets/
├── branding/
│   ├── svg/           # canonical sources (logo variants, og.svg, icon.svg)
│   └── png/           # generated output — never edit
├── svg-to-png.sh      # svg/* -> png/* via rsvg-convert
└── sync-assets.sh     # branding -> packages/landing/public/
```

## SVG sources

- `logo-mark-{light,dark}.svg` — 256×256 app mark (rounded blue tile + wordmark
  cut-out), used in docs and marketing.
- `logo-text-{light,dark}.svg` — 528×256 lockup (mark + "DISCO" wordmark).
- `og.svg` — 1200×630 Open Graph card; synced to `public/og/`.
- `icon.svg` — 192×192 PWA/Tauri icon; synced to `public/icons/` and used for
  `favicon.ico`.

## Regenerating

```bash
assets/svg-to-png.sh     # requires rsvg-convert (brew install librsvg)
assets/sync-assets.sh    # copies SVGs into public/, renders og.png, icon PNGs,
                         # favicon.ico (magick for the .ico)
```

`sync-assets.sh` renders `public/og/og.png` at 1200×630, re-renders every
`public/icons/icon-*.png` at its filename size, and rebuilds `favicon.ico`
(16/32/48) when ImageMagick is installed.

## Content rules

- SVGs are the source of truth; PNGs under `branding/png/` and
  `packages/landing/public/` are generated — never edit them by hand.
- Palette: DISCO blue `#2563EB` tile, white mark strokes; light/dark variants
  differ only in wordmark colour.
- `og.svg` is 1280×630 viewBox rendered at 1200×630; keep text inside the
  safe margins.
