---
title: Drawing the board
summary: How renderBoard turns a position into 64 squares on screen, flipped or not, with highlights, the check glow and the material count.
shots: 390-dark-2-move-12 390-dark-3-better-line 390-dark-4-mate
---
[[renderBoard]] redraws the whole board from scratch every time: it empties `#board` and adds 64 `div`s, one per square, in screen order (top-left first).

## Screen order and flipping

The board's grid fills left to right, top to bottom. Each screen cell `(row, col)` is mapped back to a real square:

| | rank `r` | file `f` |
|---|---|---|
| White at the bottom (`flipped` false) | `7 - row` | `col` |
| Black at the bottom (`flipped` true, the default) | `row` | `7 - col` |

So flipping is just which way the two loops count; the position itself never changes. [[flipped]] starts `true` because JD played Black.

## What each square gets

- **Colour:** `(r + f) % 2 === 0` is a dark square (a1 is dark). Classes `d` and `l` take the board colours from the stylesheet.
- **Highlight:** the two squares of the move just played get class `hl` (yellow, at 45%). In a better line they get `ha` (blue, at 55%) instead, so you can always tell which you're looking at.
- **Check:** if the side to move is in check, its king's square gets class `chk`, a red radial glow.
- **Piece:** a `span` with the piece's symbol from [[GLYPH]], classed `w` or `b`. Both colours use the same solid chess symbols, coloured white with a dark outline or black with a light one, so they look alike on every phone.
- **Coordinates:** the bottom row of squares shows the file letter, the left column the rank number, so they follow the flip.

!shot 390-dark-3-better-line | A better line: blue highlights instead of yellow, with the better-line bar above the coaching panel.

## The material count

Under the board, each player's line shows the pieces they've captured and, for whoever is ahead, `+N` in points ([[VAL]]: pawn 1, knight and bishop 3, rook 5, queen 9). It's worked out by counting each piece letter on the board and subtracting from the starting numbers (8 pawns, 2 knights and so on).

That subtraction assumes no piece was ever added. A promotion adds one, so in the better line after 29.Rh2 fxg1=Q+ the captured-piece rows come out wrong. The `+N` is still right, because it sums what's on the board. See [Optimizations & corrections](#/issues).

!shot 390-dark-4-mate | Mate: the king glows red; Black's line shows its captures and +2, the material lead at the end.
