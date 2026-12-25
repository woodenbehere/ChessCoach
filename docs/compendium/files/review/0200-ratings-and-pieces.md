---
title: Ratings and pieces
summary: The nine move ratings with their labels, marks and colours; the piece symbols; the piece values.
---
@@ ^
The rating scale: each key a note's `q` can hold, with the badge's label, the annotation mark (`!`, `?!`, …) and a colour from the stylesheet's custom properties. See [[the-rating-scale|The rating scale]].

@@ GLYPH
The symbol for each piece type. Both colours use the solid symbols, coloured by CSS ([[src/css/0040-board.css]]), so White and Black pieces have the same shape on every phone. The pawn has a variation selector after it (`U+FE0E`) asking for the text symbol, because some phones would otherwise draw the black pawn as a colour emoji.

@@ VAL
Points for the material count under the board: pawn 1, knight and bishop 3, rook 5, queen 9, king 0 (both kings are always there).
