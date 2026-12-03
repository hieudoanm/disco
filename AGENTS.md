# AGENTS.md — disco

"I Learn" — a Duolingo-style language learning app: vocabulary flashcards,
dictionary, sign-language recognition and an ear-training music game. Next.js
16 + React 19 + Tailwind CSS 4 (DaisyUI 5) static export, packaged with Tauri 2
for desktop.

## Structure

```text
disco/
├── packages/
│   └── landing/          # the app — Next.js static export + Tauri shell
│       ├── src/          # app/ routes (marketing home + games/), components/, games/
│       ├── src-tauri/    # Tauri 2 shell (updater, dialog, notification)
│       ├── public/       # manifest, sw.js, icons, data/, models/, audio/
│       └── e2e/          # Playwright specs
├── docs/                 # numbered spec docs (00-overview … 12-operations)
├── assets/branding/      # logo SVG sources + svg-to-png.sh/sync-assets.sh rasterisers
└── scripts/              # install.sh / install-local.sh for end users
```

## Commands

Run from the repo root (pnpm 12 + Node 26, Turborepo):

```bash
pnpm install
pnpm dev            # turbo dev — web app on :3000
pnpm build          # turbo build → packages/landing/out/
pnpm typecheck      # tsc --noEmit
pnpm lint           # eslint
pnpm test           # vitest (serialised)
pnpm format         # prettier --write
```

App specifics (`packages/landing`):

```bash
pnpm --filter @disco/landing test:e2e   # Playwright
pnpm --filter @disco/landing tauri dev  # desktop shell
pnpm --filter @disco/landing tauri build
./scripts/install-local.sh              # build web export + desktop bundle
./scripts/install.sh                    # download latest release installer
```

## Conventions

- Arrow functions for all function declarations and component exports; `FC` type
  for components; `@/*` path aliases.
- DaisyUI component classes; themes `disco-dark` (default) / `disco-light` via
  `data-theme`, persisted in `localStorage['disco:theme']`.
- Each game is a self-contained folder under `src/games/`: `index.tsx` (UI) and
  `utils.ts` (pure logic); stateful games also split `use<Name>.ts` +
  `constants.ts`.
- Progress (XP + streak) lives in IndexedDB via `src/lib/progress.ts`; scoring
  is pure (`applyActivity`).
- Static assets are fetched at runtime through `src/lib/publicPaths.ts`, which
  respects `BASE_PATH` (GitHub Pages project site → `/disco`).
- `console.*` stripped in production via `compiler.removeConsole`.
- Shared repo conventions: Conventional Commits (commitlint), lint-staged +
  Prettier on commit, Renovate with pinned ranges.

## CI

- `.github/workflows/ci.yaml` — `Landing - Build` (typecheck/lint/vitest with
  coverage thresholds, `next build` with `BASE_PATH=/disco`, Playwright e2e) and
  `Landing - Deploy` to GitHub Pages on `master`.
- No release job — desktop installers are not built by CI; `pnpm tauri build`
  locally.

## Validation

- `pnpm typecheck`, `pnpm lint`, `pnpm test` (Vitest, 80% coverage thresholds),
  `pnpm test:e2e` (Playwright), `pnpm build` → static `out/` export.
