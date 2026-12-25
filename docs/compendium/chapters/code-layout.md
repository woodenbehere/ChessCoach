---
title: How the code is laid out
summary: Five folders of script files run in number order in one shared scope, built into a single index.html.
---
The app you open is one file, `index.html`. It's **built** from the sources in `src/`, which are split into small files so each one does one job.

```
src/
  index.template.html      the page: head, all the markup, the game summary text
  css/NNNN-name.css        the styles, one file per part of the page
  js/engine/               the chess rules
  js/data/                 the game's moves and the coaching notes
  js/review/               replaying the game; rating scale; piece symbols
  js/ui/                   drawing the board, coaching panel, move list, better-line bar
  js/app/                  buttons and keys, start-up, offline and install
tools/                     build, version bump, code map, smoke test, this compendium's builder
sw.js, manifest.json       offline cache and install details
```

## One script, many files

The files run **in the order of their numbers**, across all folders, exactly as if they were one script. Everything they declare at the top level (`function legalMoves`, `const NOTES`, `let ply`) is visible to every other file, so `ui/` can call `engine/` with no imports.

| Numbers | Folder | Runs |
|---|---|---|
| 0010–0050 | [[engine]] | Only declares the rules (functions and a few tables) |
| 0100–0110 | [[data]] | Declares the moves and notes |
| 0200–0210 | [[review]] | **Replays the game** at once: this is the first code that does work |
| 0300–0350 | [[ui]] | Declares the drawing functions and the viewer's state |
| 0400–0420 | [[app]] | Wires the buttons, **draws the first screen**, registers offline support |

The order matters only for code that runs straight away. Replaying the game in `review/0210` needs the engine and the data already declared, and [[app/0410-start-up.js]] must come after everything it draws with. Function declarations are hoisted, so within that, a function may call one from a later file.

The numbers go up in tens, so a new file can slot in between two others without renaming anything. The engine comes before the data because that's the order the original single-file app had; restructuring never reordered code.

## Where to change things

| To change | Edit |
|---|---|
| A move's commentary, rating, views or better line | [[data/0110-move-notes.js]] |
| The game itself | [[data/0100-game-moves.js]] (and the notes, which line up with it) |
| The summary and lessons | the Game summary section of [[src/index.template.html]] |
| Rating labels and colours | [[review/0200-ratings-and-pieces.js]] and [[src/css/0010-base.css]] |
| Board size and layout | [[src/css/0020-side-by-side.css]], [[src/css/0030-phone-landscape.css]], [[src/css/0040-board.css]] |

The player names and ratings appear in four places (see [Optimizations & corrections](#/issues)).
