# Changelog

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
