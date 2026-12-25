# Chess Game Coach

A move-by-move coaching review of one game, **Spryze713 vs jdparden** (Chess.com, 22 Nov 2026, 0-1). Step through the game on a board. Every move is rated and explained, with what White and Black should each be thinking, and with better lines you can play out on the board. It works offline and installs to the home screen.

Use it: https://woodenbehere.github.io/chesscoach/

Parden Web Apps 2026 · jdparden@gmail.com

**Code Compendium:** https://woodenbehere.github.io/chesscoach/compendium/ explains every line of the code, with live examples of the chess logic you can edit and run (legal moves from a position, attacked squares, move notation). It installs as its own app (the knight with a CC seal).

## Working on the code

The app is one page, `index.html`, but that file is **built** from the sources in `src/`. Edit `src/`, never `index.html`.

```
src/
  index.template.html      the page: head, all the markup, the game summary text
  css/NNNN-name.css        the styles, one file per part of the page
  js/engine/               the chess rules: board, attacks, legal moves, check, notation (SAN)
  js/data/                 the game's moves and the coaching note for every move
  js/review/               replaying the game and its better lines; rating scale; piece symbols
  js/ui/                   the board, coaching panel, move list, better-line bar, render()
  js/app/                  buttons and keys, start-up, offline and install
tools/                     build, code map, version bump, smoke test
CODEMAP.md                 every file and every function, with links (generated)
compendium/                the Code Compendium app (built; its data is generated)
docs/compendium/           the compendium's chapters and explanations (written by hand)
sw.js                      offline cache; VERSION here is the app's version
```

The script files all run in one shared scope, in the order of their numbers, exactly as if they were one script. So a function in `ui/` can call one in `engine/` with no imports. Numbers go up in tens, so a new file can slot in between two others.

**[CODEMAP.md](CODEMAP.md)** lists every file and every top-level name with a link to its line. In VS Code, Ctrl+P and a file name, or Ctrl+Shift+O and a function name, gets you anywhere fast.

### In VS Code

Open the folder and accept the recommended extensions (Prettier and ESLint). Then:

- **Ctrl+Shift+B** builds `index.html`.
- **Terminal › Run Task** has the rest: unminified build for debugging, lint, code map, and a local server.
- Saving a `.js` or `.css` file formats it with Prettier.
- `index.html` and `CODEMAP.md` open read-only, as a reminder that they're generated.

### Commands

| Command | What it does |
|---|---|
| `node tools/build.mjs` | Build `index.html` (minified, names kept) |
| `node tools/build.mjs --dev` | Build it unminified, easier to debug in the browser |
| `node tools/version.mjs` | Bump the version (in `sw.js`; the footer follows) and rebuild |
| `node tools/codemap.mjs` | Refresh CODEMAP.md and the linter's list of names |
| `npx eslint src/js` | Lint: undefined names, duplicate keys and the like |
| `node tools/smoke.mjs` | Open the app at 344, 390 and 884 px in light and dark and walk through the game |

### Releasing a change

1. Edit `src/`.
2. `node tools/version.mjs` (bumps `sw.js` and rebuilds).
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/smoke.mjs`.
4. Update the compendium: `node tools/compendium.mjs --status` lists explanations to review; see CLAUDE.md.
5. Add a line to `CHANGELOG.md`, commit and push. GitHub runs the same checks on every push.

### Where to change things

- **Commentary, ratings, both sides' views, better lines:** `src/js/data/0110-move-notes.js` (one entry per move, in order).
- **The game's moves:** `src/js/data/0100-game-moves.js`.
- **Game summary and lessons:** the Game summary section of `src/index.template.html`.
- **Rating labels and colours:** `src/js/review/0200-ratings-and-pieces.js` and the top of `src/css/0010-base.css`.
- **Chess rules:** `src/js/engine/`.
- **Board size and layout:** `src/css/0010-base.css` to `0040-board.css`.
