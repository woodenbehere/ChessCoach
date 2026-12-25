---
title: Welcome to the compendium
summary: What this book is, how it's organised, and the quickest ways to find your way around.
shots: 390-dark-2-move-12
---
This compendium is a companion to **Chess Game Coach**. It holds every line of the app's code and explains what it does, from the list of 64 squares that stores a position to the coaching note on 29...Bg2#.

It's built from the app's own source files each time the app is released, so the code you read here is always the code that's running on your phone. When a file changes, any explanation written for the old version is flagged **needs review** until it has been re-read and updated.

## How the book is organised

The book follows how the app works, not just the folders on disk:

| Part | What's in it |
|---|---|
| 📖 **Start here** | What the app does, how the code is laid out, how it's built, and a short primer on the JavaScript it uses. |
| ♟️ **The board** | How a position is stored (one list of 64 squares), how it's drawn, flipped and highlighted, and how the board stays square on every screen. |
| ⚖️ **Move rules** | The chess engine: attacks, every move each piece can make, castling, en passant and promotion, the check test, mate, and move notation. |
| 🔁 **Game review** | Replaying the game's 58 moves into positions, exploring better lines on the board, and the buttons, slider and move list. |
| 🎓 **The coaching** | The rating scale, how each move's note gives both White's and Black's view, and the game summary. |
| 📲 **Around the app** | Working offline and installing to the home screen. |
| 🎨 **The look** | The colours, the one- and two-column layouts, and every stylesheet. |

Each part opens with **concept chapters** that explain how that area works overall, followed by its **folders**. Each folder lists its files in the order they run, and every file has its own page.

## Reading a file

A file's page shows the code on the left (or on top, on a phone) and the explanation beside it. Each explanation block covers the lines from where it starts to where the next one begins; tap a block to jump to its lines. Names in the code are links: tap `legalMoves` anywhere to see where it's defined and who uses it. The list of a file's functions (the ☰ button above the code) jumps straight to one.

Screenshots taken by the smoke test sit beside the code that draws them.

## Live examples

Many chapters have **live examples**: a piece of the app's real code in an editor, with what it does shown underneath. Change a number, a square or a move, and the result updates as you type.

- **The top part** is the app's own code, copied from its file on every release (the names link to it). **Below `Try it`** is a little code that uses it and shows the result: a board, a table, a chart or text. You can change either part.
- **Your edits are kept** on this device until you press **Reset**. The **Live examples** page in the appendices lists every example and marks the ones you've changed.
- **Mistakes are safe.** Each run happens in a sealed-off worker that can't touch the app or this page, and is stopped after a few seconds. A mistake shows its message and the line it's on.
- **Things to try** under each example suggests edits worth making.

Here is one to start with: the starting position, built by the app's own [[initialState]] and drawn as a board.

```try
id: first-board
title: Your first edit: the starting position
kind: art
show: initialState
ideas: Play Chess960: change `'RNBQKBNR'` to `'BNRQKRNB'` (both sides follow it) | Take White's queen away: after the loop, add `b[3] = null;` | Give each side an extra row of pawns: add `b[16 + f] = 'P';` and `b[40 + f] = 'p';` inside the loop
---
const G = { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟' };
const s = initialState();
let g = '';
for (let r = 7; r >= 0; r--)
  for (let f = 0; f < 8; f++) {
    const i = r * 8 + f, x = f * 20, y = (7 - r) * 20, p = s.b[i];
    g += `<rect x="${x}" y="${y}" width="20" height="20" class="${(r + f) % 2 ? 'lt' : 'dk'}"/>`;
    if (p) g += `<text x="${x + 10}" y="${y + 10.5}" font-size="16" class="${p === p.toUpperCase() ? 'pw' : 'pb'}">${G[p.toUpperCase()]}</text>`;
  }
svg(`<svg viewBox="0 0 160 160" width="300">${g}</svg>`, { caption: 'initialState(): White at the bottom, ' + s.turn + ' to move' });
```

## Finding things

- **Search** (⌕ at the top) finds files, functions, chapters and any word in the explanations or the code.
- **The index** in the appendices lists every function and value the app defines, A to Z.
- **What's explained so far** shows how much of each file has an explanation, and which ones need review.
- **[Optimizations & corrections](#/issues)** lists problems and ideas found while writing this book, some by hand and some by the build. None of them has been fixed yet.
