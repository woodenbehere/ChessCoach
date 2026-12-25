---
title: Generating moves
summary: How pseudo lists every move each piece could make, piece by piece, before the check test, and what a move looks like.
---
[[pseudo]] goes through all 64 squares, and for each piece of the side to move lists every move that piece could make by the way it moves. These are **pseudo-legal** moves: they obey how pieces move, but some may leave the mover's own king in check. [[legalMoves]] removes those afterwards (see [[legal-moves|Legal moves, check and mate]]).

## What a move is

Each move is a small object:

| Field | Meaning | Example (12...Bxb5) |
|---|---|---|
| `from`, `to` | square numbers 0–63 | 51 (d7), 33 (b5) |
| `piece` | uppercase type, whatever the colour | `'B'` |
| `capture` | is there something on the target (or en passant)? | `true` |
| `promo` | promotion piece, for a pawn reaching the last rank | |
| `double` | a pawn's two-square first step | |
| `ep` | an en passant capture | |
| `castle` | `'K'` or `'Q'` | |

## Piece by piece

| Piece | How it's generated |
|---|---|
| Pawn | One step forward if the square is empty; two from its starting rank if both are empty; diagonal captures of enemy pieces; en passant onto `s.ep`. A move to the last rank becomes four moves, one per promotion piece (Q, R, B, N). |
| Knight | The eight [[KN]] jumps that stay on the board and don't land on its own side. |
| King | The eight [[KG]] steps, the same way, plus castling (see [[special-moves|Castling, en passant and promotion]]). |
| Bishop, rook, queen | Slide along each [[DI]] or [[OR]] direction (both for the queen) one square at a time, adding each empty square; stop at the first piece, adding it only if it's an enemy. |

The board's edges are checked in file and rank (`ff >= 0 && ff < 8 …`), not in square numbers, because a step of +1 from h4 (square 31) would otherwise wrap round to a5 (32).

```try
id: legal-from-position
title: Legal moves from a position
kind: logic
show: legalMoves
inputs: Start = 0 | After 11...a6 = 22 | After 22.Qc1 = 43 | After 28.Kf1 = 55
ideas: Mark only the knights' moves: keep moves where `m.piece === 'N'` | Show the pseudo-legal moves too: count `pseudo(s).length` and compare | Find the position in the game with the most legal moves: loop over every ply and keep the biggest count
---
const G = { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟' };
let s = initialState();
for (const m of GAME.slice(0, input)) s = playSan(s, m).state;
const moves = legalMoves(s);
let g = '';
for (let r = 7; r >= 0; r--)
  for (let f = 0; f < 8; f++) {
    const i = r * 8 + f, x = f * 20, y = (7 - r) * 20, p = s.b[i];
    g += `<rect x="${x}" y="${y}" width="20" height="20" class="${(r + f) % 2 ? 'lt' : 'dk'}"/>`;
    if (p) g += `<text x="${x + 10}" y="${y + 10.5}" font-size="16" class="${p === p.toUpperCase() ? 'pw' : 'pb'}">${G[p.toUpperCase()]}</text>`;
    else if (moves.some(m => m.to === i)) g += `<circle cx="${x + 10}" cy="${y + 10}" r="3" class="dot"/>`;
  }
svg(`<svg viewBox="0 0 160 160" width="300">${g}</svg>`, { caption: `${s.turn === 'w' ? 'White' : 'Black'} to move: ${moves.length} legal moves (dots: empty target squares)` });
const by = {};
for (const m of moves) (by[m.piece] = by[m.piece] || []).push(sanBase(m, moves));
table(Object.entries(by).map(([p, l]) => [p, l.length, l.join(' ')]), ['Piece', 'Moves', 'In notation']);
```

The third button is the position after 22.Qc1, just before 22...exf3 and the Qg5 threat. The last is the position just before 28...f2: White's king has run to f1, and Black's pawns and bishop are about to close the net.
