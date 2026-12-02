# disco (latest)

Rolling release of the disco web export — the static Next.js build served at
<https://hieudoanm.github.io/disco/>.

## Assets

| Asset | Contents |
| ----- | -------- |
| `disco-web.tar.gz` | Static site export (`out/`) — extract and serve with any static file server |

Desktop installers (Tauri: `.dmg`, `.exe`, `.AppImage`, `.deb`) are not yet
published by CI — build them locally with `pnpm tauri build` in
`packages/landing`.
