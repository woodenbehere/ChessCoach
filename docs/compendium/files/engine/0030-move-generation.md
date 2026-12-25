---
title: Generating moves
summary: pseudo() lists every move each piece of the side to move could make, before the check test.
---
[[pseudo]] produces **pseudo-legal** moves: they follow how each piece moves, but may leave the mover's king in check. [[legalMoves]] filters those out. The chapters [[generating-moves|Generating moves]] and [[special-moves|Castling, en passant and promotion]] explain it, with live examples.

@@ ^
It goes through all 64 squares and skips anything that isn't the mover's piece. For each piece it works out the file `f`, rank `r` and type `t` (uppercase, whatever the colour). `add` records a move with its from and to squares, the piece type, and whether it captures, plus any extra fields (promotion, double step, en passant, castling).

@@ pseudo / if (t === 'P') {
**Pawns.** `d` is the direction (+1 rank for White, −1 for Black), `start` the starting rank and `last` the promotion rank. `pp` adds a move, or four if it reaches the last rank, one per promotion piece. A pawn may step forward if the square is empty, and step twice from its starting rank if both squares are empty (marked `double`, so [[make]] can set the en passant square). It captures diagonally onto an enemy piece, or onto the en passant square `s.ep`.

@@ pseudo / } else if (t === 'N' || t === 'K') {
**Knights and kings.** Each of the eight jumps ([[KN]]) or steps ([[KG]]) that stays on the board and doesn't land on the mover's own piece.

@@ pseudo / if (t === 'K') {
**Castling.** Only from the king's home square, and only if the king isn't in check. Kingside: the right still held, the rook on its corner, f and g empty and not attacked. Queenside: the right, the rook, b, c and d empty, and c and d not attacked (b may be, since only the rook passes it). The move is the king's two-square step, marked `castle`.

@@ pseudo / } else {
**Bishops, rooks, queens.** For each of the piece's directions (diagonals, straight lines, or both for the queen), step one square at a time, adding every empty square, and stop at the first piece, adding it only if it's an enemy.
