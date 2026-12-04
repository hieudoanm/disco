# disco

[![CI](https://github.com/hieudoanm/disco/actions/workflows/ci.yaml/badge.svg)](https://github.com/hieudoanm/disco/actions/workflows/ci.yaml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

> "I Learn" — Duolingo-style language learning as a hybrid web/desktop app.

Disco bundles language-learning tools in one offline-first app:

| Feature        | What it does                                                                        |
| -------------- | ----------------------------------------------------------------------------------- |
| **Flashcards** | Spaced-repetition style card browser over a vocabulary dataset, keyboard navigable  |
| **Dictionary** | Word lookup with definitions grouped by part of speech and linked synonyms/antonyms |
| **Languages**  | 100+ language decks under `/games/languages`                                        |
| **Sign**       | Real-time sign-language letter recognition from the webcam (MediaPipe Hands + ONNX) |
| **Games**      | Theory pages and mini-games across economics, engineering, maths, neuroscience, …   |

A shared gamification layer tracks XP and daily streaks in IndexedDB.

## Tech stack

- Next.js 16 (App Router, static export) + React 19 + TypeScript strict
- Tailwind CSS 4 with DaisyUI 5 custom themes (`disco-light` / `disco-dark`)
- TanStack Query, IndexedDB (`idb`), ONNX Runtime Web + MediaPipe Hands
- Tauri 2 desktop shell (updater, dialog, notification plugins)

## Quickstart

```bash
pnpm install          # pnpm 12 + Node 26
pnpm dev              # http://localhost:3000
pnpm build            # static export → packages/landing/out/
pnpm test             # Vitest unit tests
pnpm test:e2e         # Playwright (from packages/landing)
```

Desktop app: `pnpm --filter @disco/landing tauri dev|build`, or
`./scripts/install-local.sh` to build installers from source /
`./scripts/install.sh` to fetch the latest release.

Deployed web export: <https://hieudoanm.github.io/disco/>

See [`docs/`](./docs/) for the spec docs and [`AGENTS.md`](./AGENTS.md) for repo
conventions.

## License

[MIT](LICENSE)
