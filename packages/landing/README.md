# @disco/landing

"I Learn" — Duolingo-style language learning: vocabulary flashcards, dictionary,
sign-language recognition and ear-training games. Next.js 16 + React 19 +
Tailwind CSS 4 (DaisyUI 5), static export packaged with Tauri 2 for desktop.
Deployed to GitHub Pages under `/disco/` (`BASE_PATH`).

## Commands

```bash
pnpm install
pnpm dev             # dev server on :3000
pnpm build           # static export → out/
pnpm test            # Vitest (80% coverage thresholds)
pnpm test:e2e        # Playwright
pnpm lint
pnpm tauri dev|build # desktop shell
```

## Structure

- `src/app/` — routes: marketing home `/`, `/games` hub + subject routes under
  `/games/<subject>`.
- `src/games/` — self-contained games grouped by subject
  (`arts|health|humanities|stem`); each has `index.tsx` + `utils.ts`, stateful
  ones add `use<Name>.ts` + `constants.ts`.
- `src/components/` — atomic design: atoms → molecules → organisms → templates.
- `src/lib/` — `progress.ts` (IndexedDB XP/streak), `publicPaths.ts`
  (BASE_PATH-aware asset URLs).
- `src-tauri/` — Tauri 2 shell (updater, dialog, notification).
- `public/` — manifest, sw.js, icons, `data/`, `models/`, `audio/`.
- `e2e/` — Playwright specs.
- `docs/` — numbered spec set + `routes.md`.

## Conventions

- Arrow functions only; `FC` for components; `@/*` path aliases.
- DaisyUI classes; themes `disco-light` (default) / `disco-dark` via
  `data-theme`, persisted in `localStorage['disco:theme']`.
- Progress scoring is pure (`applyActivity`) — never recompute in components.
- Static assets go through `src/lib/publicPaths.ts` so `BASE_PATH=/disco` works
  on GitHub Pages.
- See `AGENTS.md` for the full game/layout rules.
