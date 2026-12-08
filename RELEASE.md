# disco (latest)

Rolling release of the disco web export — the static Next.js build served at
<https://hieudoanm.github.io/disco/>.

"disco" (I Learn) is a Duolingo-style language learning app: vocabulary
flashcards, dictionary, sign-language recognition, and an ear-training music
game. Built with Next.js 16 + React 19 + Tailwind CSS 4 (DaisyUI 5), packaged
with Tauri 2 for desktop. Static export only — no server, no API routes.

## Assets

| Asset              | Contents                                                                    |
| ------------------ | --------------------------------------------------------------------------- |
| `disco-web.tar.gz` | Static site export (`out/`) — extract and serve with any static file server |

Desktop installers (Tauri: `.dmg`, `.exe`, `.AppImage`, `.deb`) are not yet
published by CI — build them locally with `pnpm tauri build` in
`packages/landing`.

## Install

```sh
# Download the latest static export
curl -fLO https://github.com/hieudoanm/disco/releases/latest/download/disco-web.tar.gz

# Extract and serve
tar xzf disco-web.tar.gz
cd out
npx serve .
```

Or build from source:

```sh
git clone https://github.com/hieudoanm/disco
cd disco
pnpm install
pnpm build          # → packages/landing/out/
pnpm tauri build    # desktop installers (not published by CI)
```

## Quick start

```sh
# Open the landing page
open packages/landing/out/index.html

# Or run the dev server
pnpm dev            # web app on :3000
```

## Documentation

- [README](https://github.com/hieudoanm/disco#readme)
- [Site](https://hieudoanm.github.io/disco/)
- [Design docs](https://github.com/hieudoanm/disco/tree/master/docs) — numbered
  spec docs (`00-overview` … `12-operations`)

## Contributing

- Conventional Commits (commitlint) via git hooks
- `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build` before committing
- No changes to byte-identical shared molecules across `hieudoanm/*` landing
  sites
