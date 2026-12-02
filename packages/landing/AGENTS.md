# AGENTS.md — packages/landing

Duolingo-style language learning: vocabulary, dictionary, sign-language
recognition and an ear-training music game. Next.js 16 + React 19 + Tailwind CSS
4 (DaisyUI 5) desktop/web app packaged with Tauri 2.

## Documentation

Reference docs live in `docs/`:

| Doc                                             | Covers                                                     |
| ----------------------------------------------- | ---------------------------------------------------------- |
| `docs/00-overview.md` … `docs/12-operations.md` | Numbered spec docs (requirements → operations)             |
| `docs/04-architecture.md`                       | Tech stack, directory structure, routing, state management |
| `docs/routes.md`                                | Full route tree (hubs, theory pages, games)                |

## Conventions

- Arrow functions for all function declarations and component exports
- `FC` type for components
- `@/*` path aliases
- DaisyUI component classes (`btn` + `btn-*`, `card`, `badge`, etc.)
- Light theme as default (`data-theme="disco-light"` on `<html>`), toggleable
  with `disco-dark`; persisted in localStorage under `disco:theme`
- `prettier-plugin-tailwindcss` for class sorting
- Atomic design: atoms → games → templates
- Each game is a self-contained folder under `src/games/`: `index.tsx` (UI) and
  `utils.ts` (pure data + logic, zero UI imports); a game with a state machine
  or a loop also splits `use<Name>.ts` (state + timers, injectable clock) and
  `constants.ts` (tunables) out, so the UI stays render-only and the loop is
  testable without a canvas
- Games are standalone — no `onClose` prop; pages render them directly
- `/games/languages` is a language hub (Duolingo-style list); the flashcard deck
  lives at `/games/languages/[language]`, pre-rendered via
  `generateStaticParams`
- Offline detection is inlined in `OfflineBadge` (no shared hook)
- Progress (XP + streak) lives in IndexedDB via `src/lib/progress.ts`; scoring
  is pure (`applyActivity`) and never recomputed in components
- Static assets are fetched at runtime from `public/data/`, `public/models/` and
  `public/audio/` through `src/lib/publicPaths.ts`, which respects the web
  deployment's `BASE_PATH`
- `console.*` stripped in production via `compiler.removeConsole`
- The `/games/music` game (migrated from the `music` app) stores its high score
  in `localStorage['music-high-score']`; levels 1–7 are white keys only, black
  keys appear from level 8

## Commands

```bash
pnpm install         # from repo root first
pnpm dev             # Next.js dev server (Turbopack)
pnpm build         # Static export to out/
pnpm test          # Vitest unit tests (80% coverage thresholds)
pnpm test:e2e      # Playwright e2e tests
pnpm lint          # ESLint with fixes
pnpm format        # Prettier
pnpm tauri dev|build # Desktop app via Tauri CLI
```

## Structure

```txt
src/app/            # App Router pages — marketing home at /, games/ subject index + all subject routes under /games/<subject>
src/components/
  atoms/            # Button, Badge, OfflineBadge, ThemeToggle
  organisms/        # Header
  templates/        # GamesTemplate, TheoryTemplate, Note/Error templates
src/games/          # grouped by subject, mirroring the app route groups:
  arts/             # music
  health/           # ophthalmology, psychology
  humanities/       # economics, geography, history, languages (incl. sign/, english/)
  stem/             # chemistry, engineering, maths, neuroscience
src/notes/          # standalone Markdown authoring docs mirroring the theory pages, one .md per page, indexed by src/notes/TREE.md — not rendered by the app
src/hooks/          # useTheme, useSWRegister, useUpdater
src/lib/            # progress (IndexedDB), native bridge, publicPaths
src/providers/      # SWProvider, NativeProvider, QueryProvider
src/styles/         # globals.css (tailwind), base.css, themes.css
src-tauri/          # Tauri shell (updater + dialog + notification plugins)
public/             # manifest.json, sw.js, icons, data/, models/, audio/
e2e/                # Playwright specs
```

## Routes

The full route tree lives in [`docs/routes.md`](./docs/routes.md) — hubs, theory
pages and games under `/games/languages`, `/games/music`, `/games/maths`,
`/games/chemistry`, `/games/engineering`, `/games/history`, `/games/economics`,
`/games/geography`, `/games/psychology`, `/games/neuroscience`,
`/games/ophthalmology`.

## Validation

`pnpm test` (Vitest, 80% coverage) + `pnpm test:e2e` (Playwright) + `pnpm lint`

- `pnpm tsc --noEmit`; `pnpm build` must produce the static `out/` export.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may
all differ from your training data. Read the relevant guide in
`node_modules/next/dist/docs/` (resolved from this file's directory; in
monorepos the `next` package may not be visible from the repo root) before
writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at
`node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a
diff only re-creates the uncommitted change; committing it with your work keeps
the tree clean.

<!-- END:nextjs-agent-rules -->
