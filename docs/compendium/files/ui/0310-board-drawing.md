---
title: Drawing the board
summary: renderBoard() draws 64 squares in screen order, with pieces, coordinates, highlights and the check glow, then the material count.
shots: 390-dark-2-move-12 390-dark-4-mate
---
The chapter [[drawing-the-board|Drawing the board]] explains flipping and the material count.

@@ ^
Empties the board and finds the king to mark if the side to move is in check ([[inCheck]]). Then, for each screen row and column, it works out the real square: with [[flipped]] the rank counts down the screen from 1 and the file runs h to a; otherwise rank 8 is at the top and a is on the left.

@@ renderBoard / const d = document.createElement('div');
Each square is a `div`: dark (`d`) when rank plus file is even, light (`l`) otherwise; `hl` (yellow) for the last move's squares, or `ha` (blue) in a better line; `chk` for a king in check. A piece is a `span` with its [[GLYPH]] symbol and its colour class. The bottom row gets the file letter and the left column the rank number, so they follow the flip.

@@ renderBoard / // material
**The material count.** Counts each piece letter on the board. For each type, the starting number minus what's left is how many were captured: Black's missing pieces go on White's line and the reverse. The points ([[VAL]]) on the board give each side's total, and the side ahead gets `+N`.

The counting assumes pieces are only ever lost. After a promotion (the better line 29.Rh2 fxg1=Q+) a promoted pawn is listed as captured, and a captured queen disappears from the list once a new one appears. The `+N` stays right.

@@ renderBoard / const wLine =
The two player lines, with the names and ratings written in, are placed top and bottom according to [[flipped]].
