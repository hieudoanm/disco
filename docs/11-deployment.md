# Disco

> Duolingo-style language learning — vocabulary, dictionary, sign-language
> recognition, and music. Run vocabulary drills, look up words, learn ASL, or
> train your ear. Runs everywhere: phone, tablet, laptop, desktop.

![Android 14+](https://img.shields.io/badge/Android-14%2B-green)
![Linux](https://img.shields.io/badge/Linux-22.04%2B-blue)
![macOS](https://img.shields.io/badge/macOS-13%2B-lightgrey)
![Windows](https://img.shields.io/badge/Windows-10%2B-blue)

![disco screenshot](https://raw.githubusercontent.com/hieudoanm/hieudoanm.github.io/refs/heads/master/packages/app/hybrid/shopping/store/public/screenshots/disco/home.png)

---

## Latest release

- **Version:** `latest` — updates ship continuously.
- **What's new:** see the [roadmap](ROADMAP) and [CONTRIBUTING](CONTRIBUTING).

---

## Installation

Pick the file that matches your platform.

### Downloads

| No  | Platform | Distro | Architecture | Requirements | Download Link                              | Note             |
| --- | -------- | ------ | ------------ | ------------ | ------------------------------------------ | ---------------- |
| 1   | Android  |        | Universal    | 14.+         | [Download `.apk`][download-apk]            | Install directly |
| 2   | Android  |        | Universal    | 14.+         | [Download `.aab`][download-aab]¹           | For store upload |
| 3   | Linux    | Ubuntu | amd64        | 22.04.+      | [Download `.AppImage`][download-app-image] | Run — no install |
| 4   | Linux    | Fedora | amd64        | 40.+         | [Download `.rpm`][download-rpm]            |                  |
| 5   | Linux    | Debian | amd64        | 13.+         | [Download `.deb`][download-deb]            |                  |
| 6   | macOS    |        | aarch64      | 13.+         | [Download `.dmg`][download-dmg]²           | Apple Silicon    |
| 7   | Windows  |        | x64          | 10.+         | [Download `.msi`][download-msi]            |                  |
| 8   | Windows  |        | x64          | 10.+         | [Download `.exe`][download-exe]            | Portable         |

[download-apk]:
  https://github.com/hieudoanm/disco/releases/download/latest/disco.apk
[download-aab]:
  https://github.com/hieudoanm/disco/releases/download/latest/disco.aab
[download-app-image]:
  https://github.com/hieudoanm/disco/releases/download/latest/disco.AppImage
[download-deb]:
  https://github.com/hieudoanm/disco/releases/download/latest/disco.deb
[download-rpm]:
  https://github.com/hieudoanm/disco/releases/download/latest/disco.rpm
[download-dmg]:
  https://github.com/hieudoanm/disco/releases/download/latest/disco.dmg
[download-msi]:
  https://github.com/hieudoanm/disco/releases/download/latest/disco.msi
[download-exe]:
  https://github.com/hieudoanm/disco/releases/download/latest/disco.exe

¹ The `.aab` bundle is used when submitting to the Google Play Store; install
the `.apk` directly on devices instead. ² The `.dmg` is built for Apple Silicon
(M-series) Macs.

### Checksums

> 🛡️ **Verify your download.** Every asset is published with a SHA-256 digest so
> you can confirm the file you got is exactly the file we shipped. See
> [SHA256SUMS.txt][checksums].

[checksums]:
  https://github.com/hieudoanm/disco/releases/download/latest/SHA256SUMS.txt

### Build from Source

Prefer to build it yourself? Clone, install, and build in three steps:

```bash
git clone https://github.com/hieudoanm/disco.git
cd packages/app/hybrid/education/disco
pnpm install
pnpm tauri build
```

See [PACKAGING](PACKAGING) for per-platform build checklists and
[CONTRIBUTING](CONTRIBUTING) for setup and dev commands.

---

## About

Your pocket language coach.

- **Flashcard drills** — drill vocabulary with flashcards.
- **Built-in dictionary** — look words up as you learn them.
- **Sign-language recognition** — recognise signs in real time.
- **Ear-training piano game** — train your ear on the piano.

All in a beautiful hybrid web/desktop app that runs on any device.

---

## Features

Learn words, look them up, and recognise signs — all in one app.

### 🔨 Project Foundation

- Monorepo scaffold following the `psychology` app conventions
  (`packages/app/hybrid/education/disco`)
- Next.js static export validated against Tauri's `dist` expectations
- Tauri desktop shell boots and loads the exported Next.js build
- Shared design system: DaisyUI `disco` theme (light default) with `disco-dark`
  toggle, base layout, navigation shell
- CI: lint, typecheck, build web export, build Tauri desktop artifact
- Unit test coverage thresholds enforced at 80% global

### 🏠 Home & Navigation

- Card grid listing the four tools with icons and descriptions
- Tool routes rendered directly, opened from the home card grid; closing returns
  to `/`
- Error shells: 404 / 403 / 401 / 500 templates plus loading state
- Offline badge driven by `useOffline`
- Theme toggle in every template header; choice persisted in localStorage

### 🃏 Flashcards

- Vocabulary cards fetched at runtime from `/data/words.json` via TanStack Query
  (kept out of the JS bundle)
- Language filter derived from the dataset (`getLanguages` / `filterByLanguage`)
- Shuffle, flip-to-reveal and keyboard navigation
- Awards 10 XP per 10 navigated cards through the shared progress store

### 📖 English Dictionary

- Word lookup with part-of-speech grouped definitions
- Clickable synonym/antonym badges that navigate between words
- Graceful handling of missing/blank input

### ✋ Sign Recognition

- Real-time webcam letter recognition: MediaPipe Hands landmarks → ONNX model
  inference (`sign-model.onnx`)
- Mirrored video rendering with landmark overlay drawing
- Pure feature extraction in utils: 126-dim vector = 63 landmark offsets + 21
  hand connections × 3 bone vectors, scale-normalised
- Start/stop lifecycle with camera + inference cleanup on unmount

### 🎵 Music

- Piano note recognition ear-training game (migrated from the `music` app)
- 12 progressive levels: 1–7 use white keys only, black keys introduced in
  levels 8–12
- Game modes: score-based guessing, practice scale, and a Twinkle Twinkle
  singalong, each with key highlighting feedback
- Per-note audio samples from `public/audio/3/`, served via `PUBLIC_BASE`
- High score persisted in localStorage (`music-high-score`)

### 📊 Progress

- XP and daily streak persisted in IndexedDB (`idb`)
- Pure scoring function (`applyActivity`) — streak increments once per day
- Home hub displays current XP and streak badges

### 🔗 Platform Integration

- Tauri updater plugin with signed releases
- Native notifications via `nativeNotify`
- PWA manifest + network-first service worker for web installs

---

## First run

- **macOS:** Right-click the `.dmg` → "Open" to bypass Gatekeeper, then drag the
  app to your Applications folder.
- **Linux (AppImage):** `chmod +x disco.AppImage` then run it — no install
  needed.
- **Windows:** SmartScreen may flag the `.msi` — click "More info" → "Run
  anyway".
- **Android:** Play Protect may warn about the `.apk` — tap "Install anyway".

---

## Next steps

- Want to contribute? Read [CONTRIBUTING](CONTRIBUTING).
- Curious what's coming? Check the [ROADMAP](ROADMAP).

---

## License

See [LICENSE](LICENSE).

# Packaging

Disco ships as a Tauri 2 desktop app and a static web export.

## Desktop (Tauri)

```bash
pnpm build          # static export to out/
pnpm tauri build    # platform bundles into src-tauri/target/release/bundle/
```

CI (`.github/workflows/ci-app-hybrid-education-disco.yaml`) builds every
platform on pushes touching this app:

| Platform | Artifacts           |
| -------- | ------------------- |
| Android  | `.apk`, `.aab`      |
| Linux    | `.AppImage`, `.deb` |
| macOS    | `.dmg` (aarch64)    |
| Windows  | `.msi` (x64)        |

Artifacts attach to the `latest` release tag with
versions stripped from filenames; `SHA256SUMS.txt` accompanies them.

## Updater

`tauri.conf.json` points the updater plugin at the rolling release:

```
https://github.com/hieudoanm/disco/releases/latest/download/latest.json
```

Releases must be signed with the key whose public half is embedded in
`tauri.conf.json` (`pubkey`).

## Web

The site's root post-build script rebuilds each hybrid app with
`BASE_PATH=/downloads/<slug>` and copies `out/` to `docs/downloads/<slug>/`. For
disco this yields <https://hieudoanm.github.io/downloads/disco/>.

Because of the base path:

- runtime asset URLs are prefixed via `src/lib/publicPaths.ts`
- CI builds never set `BASE_PATH`, so Tauri bundles use root-relative paths

## Checklist

1. `pnpm test` green (coverage ≥ 80%)
2. `pnpm lint` clean
3. `pnpm build` exports without errors
4. `python3 packages/app/hybrid/scripts/generate-downloads-md.py` up to date
5. Version bumped in `package.json` + `tauri.conf.json`
