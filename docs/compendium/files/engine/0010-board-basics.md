---
title: Board basics
summary: Square names, the four direction tables, the starting position, and copying a position.
---
The engine's vocabulary: how squares are named and numbered, which way each piece moves, and what a position looks like. See [[board-array|A position is a list of 64 squares]].

@@ ^
The title, and a marker comment (`ENGINE START`) left from the single-file version, where it showed where the engine began.

@@ FILES
The file letters in order. `FILES[i % 8]` is a square's file letter, and `FILES.indexOf('e')` goes the other way.

@@ KN
The eight knight jumps, as `[file step, rank step]`: two one way and one the other. Used by [[pseudo]] to list knight moves and by [[attacked]] to look for knights.

@@ KG
The eight squares around a piece: the king's moves, and how [[attacked]] stops two kings standing side by side.

@@ DI
Two tables in one statement: the four diagonals ([[DI]], for bishops and queens) and the four straight lines ([[OR]], for rooks and queens). Sliding pieces walk along these until they hit something.

@@ colorOf
A piece's colour from the case of its letter: uppercase White (`'w'`), lowercase Black (`'b'`), and `null` for an empty square, so `colorOf(b[to]) === opp` doubles as "is there an enemy piece here".

@@ sqName
Square number to name: `12` → `e2`. The file is `i % 8`; the rank is `i >> 3` (divide by 8, dropping the fraction) plus one.

@@ initialState
The starting position. White's back rank (`RNBQKBNR`) goes on squares 0–7, pawns on 8–15, Black's pawns on 48–55 and its back rank, in lowercase, on 56–63. White to move, all four castlings allowed, no en passant square. Every replay in the app starts here.

@@ cloneS
A copy of a position. The board list and the castling object are copied too, so changing the copy can't change the original. [[make]] copies before it moves, which is why the game's 59 positions can all be kept at once.
