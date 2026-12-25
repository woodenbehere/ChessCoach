---
title: Making moves, legality and check
summary: make() plays a move on a copy; legalMoves() keeps the moves that don't leave the king attacked; inCheck() tests the side to move.
---
The chapter [[legal-moves|Legal moves, check and mate]] explains the legality test and mate, with live examples.

@@ ^
Plays a move on a **copy** of the position and returns the copy; the original is never changed.

- The piece moves; a promotion puts the new piece there instead, in the mover's colour.
- **En passant** also removes the pawn that passed by: one rank behind the landing square.
- **Castling** also moves the rook to the king's other side (h1 to f1, a1 to d1, and the same on rank 8).
- A double pawn step records the square it skipped (halfway between from and to) as the new en passant square; any other move clears it.
- **Castling rights** go when the king moves, and when anything moves from or to a rook's corner (which covers the rook moving and the rook being captured).
- Finally the turn passes to the other side.

@@ legalMoves
Every pseudo-legal move ([[pseudo]]) played on a copy; a move is kept only if, afterwards, the mover's king isn't attacked by the side now to move. This single test rules out moving a pinned piece, ignoring a check, walking into check, and the rare en passant that uncovers a check.

@@ inCheck
Is the side to move in check? Finds its king with `indexOf` and asks [[attacked]] whether the other side attacks that square. Used for `+` and `#` in [[playSan]] and the red glow in [[renderBoard]].
