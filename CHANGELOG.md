# Changelog

## v6 — 2026-12-27

- An update to this app no longer clears the other Parden apps' offline copies. All the apps share one address (woodenbehere.github.io) and so one set of caches; the service worker now clears only this app's own old caches.

## v5 — Code Compendium
- Added the Code Compendium at `compendium/`: every file explained (100%), chapters on the board, the move rules, game review and the coaching, 12 live examples of the chess logic, screenshots from the smoke test, and a list of 13 problems found while writing it (not yet fixed). It installs as its own app, with a CC seal on the knight icon.
- The app's service worker leaves `compendium/` alone, so the two apps' offline copies don't mix.
- The smoke test's landscape check moved to the 884 light run, so its screenshot is kept for the compendium.

## v4 — restructured for VS Code
- The code now lives in `src/` as 18 script files and 9 style files, built into `index.html` by `tools/build.mjs`. The built script and stylesheet are identical to v3's (checked by minifying both and comparing).
- The footer shows the version. `VERSION` in `sw.js` is the one place it lives.
- Added a code map, lint, a headless-Chrome smoke test (steps through the game, opens a better line, reaches the mate, checks equal board squares and the landscape layout) and a GitHub check that runs them.

## v3 — board locked to equal squares
- Rows no longer shrink when they're empty; all 64 squares are fixed and equal.

## v2 — landscape layout
- Board on the left, commentary on the right in landscape; board sized to the screen height and kept in view.

## v1 — first release
- Coaching review of Spryze713 vs jdparden with a playable board, commentary for both sides, better lines, offline support and install.
