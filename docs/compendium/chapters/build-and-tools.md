---
title: The build and the tools
summary: How index.html is made from src/, how the version is kept in one place, and the checks run on every push.
---
None of the tools are needed to *run* the app. They make it easy to change safely.

| Command | What it does | File |
|---|---|---|
| `node tools/build.mjs` | Joins `src/css` and `src/js` in number order into the template, minifies whitespace (names are kept), writes `index.html` | [[tools/build.mjs]] |
| `node tools/build.mjs --dev` | The same, unminified, for debugging in the browser | |
| `node tools/build.mjs --check` | Fails if `index.html` doesn't match `src/` (CI runs this) | |
| `node tools/version.mjs` | Raises `VERSION` in `sw.js` by one and rebuilds | [[tools/version.mjs]] |
| `node tools/codemap.mjs` | Writes CODEMAP.md: every file and top-level name, with links | [[tools/codemap.mjs]] |
| `npx eslint src/js` | Lint: undefined names, duplicate keys and the like | [[eslint.config.mjs]] |
| `node tools/smoke.mjs` | Opens the app in headless Chrome at 344, 390 and 884 px and walks through the game | [[tools/smoke.mjs]] |
| `node tools/compendium.mjs` | Builds this compendium | [[tools/compendium.mjs]] |

## The version lives in one place

`VERSION = "chess-coach-vN"` in [[sw.js]] is the only place the version is written. The build copies the number into the footer (`v@@VERSION@@` in the template). A new version also gives the offline cache a new name, which is how installed copies pick up the update.

## What the smoke test checks

The smoke test is a real walk through the app, at three phone widths in light and dark:

1. The footer shows the version from `sw.js`.
2. The board has 64 squares, all the same size.
3. Stepping 24 moves reaches 12...axb5, and the squares still haven't changed size.
4. **Show on board** opens the better line, and one step reaches 13. Qc2.
5. Back to the game and to the end: the last move is 29...Bg2#, with the king marked in check.
6. Flip puts Black at the top; the summary tab opens.
7. On the unfolded width, a 915 × 412 phone held sideways: the controls fit and the squares stay equal.

Any script error at any point fails it. Its screenshots are the ones in this book.

## The GitHub check

[[.github/workflows/check.yml]] runs on every push to `main`: the build check, lint, the smoke test, the compendium check and the live examples. GitHub Pages then serves the repository as the website.
