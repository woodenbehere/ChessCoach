---
title: A position is a list of 64 squares
summary: How the engine stores a position: one list of 64 letters, whose turn it is, castling rights, and the en passant square.
---
Everything the app knows about a position fits in one small object, made by [[initialState]] and copied by [[cloneS]]:

| Field | Holds | Starting value |
|---|---|---|
| `b` | 64 squares, each a piece letter or `null` | the usual starting position |
| `turn` | `'w'` or `'b'` | `'w'` |
| `castle` | which castlings are still allowed: `K`, `Q` (White's king- and queenside), `k`, `q` (Black's) | all `true` |
| `ep` | the square a pawn just skipped over with a double step (for en passant), or `-1` | `-1` |

## Squares are numbers

Square 0 is **a1** and square 63 is **h8**, counting along each rank from the a-file, rank 1 first. So:

- the file is `i % 8` (0 = a … 7 = h),
- the rank is `i >> 3`, i.e. `i` divided by 8 (0 = rank 1 … 7 = rank 8),
- one square up the board is `+8`, one to the right is `+1`.

[[sqName]] turns a number into a name (`12` → `e2`), using [[FILES]], the string `'abcdefgh'`.

## Pieces are letters

`K Q R B N P` for king, queen, rook, bishop, knight and pawn; **uppercase is White, lowercase is Black**. [[colorOf]] reads the colour from the case. This is the same convention as FEN, the standard text form of a chess position.

```try
id: square-numbers
title: Every square's number and name
kind: rules
show: sqName
inputs: Numbers = 0 | Names = 1 | Both = 2
ideas: Show only the dark squares: skip a square when `(r + f) % 2` is 1 | Change `i >> 3` to `i / 8` in sqName and see the names break: dividing doesn't drop the fraction | Show the knight's eight jumps from e4 (square 28): add 6, 10, 15, 17 and subtract them
---
let g = '';
for (let r = 7; r >= 0; r--)
  for (let f = 0; f < 8; f++) {
    const i = r * 8 + f, x = f * 20, y = (7 - r) * 20;
    g += `<rect x="${x}" y="${y}" width="20" height="20" class="${(r + f) % 2 ? 'lt' : 'dk'}"/>`;
    const label = input === 0 ? i : input === 1 ? sqName(i) : '';
    if (input < 2) g += `<text x="${x + 10}" y="${y + 10}" class="lbl" style="font-size:7px">${label}</text>`;
    else g += `<text x="${x + 10}" y="${y + 7}" class="lbl" style="font-size:6px">${i}</text><text x="${x + 10}" y="${y + 14}" class="lbl" style="font-size:5.5px">${sqName(i)}</text>`;
  }
svg(`<svg viewBox="0 0 160 160" width="320">${g}</svg>`, { caption: 'Square 0 is a1 (bottom left), 63 is h8. Up one rank is +8.' });
```

## Why a flat list

A flat list of 64 makes a position cheap to copy (one `slice()`), and every move rule becomes simple arithmetic on file and rank. The move generator works in file and rank (`f`, `r`) to check the board's edges, then turns them back into a square number with `r * 8 + f`. Boards stored as 0..63 like this are the simplest common layout; faster engines use tricks such as a padded 10 × 12 board or bitboards, which this app doesn't need for one game.

## Directions

Four small tables list the steps each kind of piece can take, as `[file step, rank step]`:

| Table | Steps | Used by |
|---|---|---|
| [[KN]] | the eight knight jumps | knights |
| [[KG]] | the eight neighbours | the king |
| [[DI]] | the four diagonals | bishops and queens |
| [[OR]] | the four straight lines | rooks and queens |
