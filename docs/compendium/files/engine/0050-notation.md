---
title: Move notation
summary: sanBase() writes a move in standard notation; playSan() reads a name by matching it against every legal move, plays it, and adds + or #.
---
The chapter [[move-notation|Move notation (SAN)]] explains SAN with two live examples.

@@ ^
Writes a move in Standard Algebraic Notation, without the check mark.

- Castling is `O-O` or `O-O-O`.
- A pawn move is its target (`e4`); a pawn capture adds its file and `x` (`dxc4`); a promotion adds `=` and the piece (`fxg1=Q`).

@@ sanBase / let x = mv.piece;
A piece move starts with the piece letter. If another legal move takes a piece of the same kind to the same square, it adds the file it came from, or the rank if the file is shared, or both if both are. Then `x` for a capture and the target square. `all` must be the list of **legal** moves, so a piece that can't really go there doesn't count as a rival.

@@ playSan
Reads a move name and plays it. It strips `+ # ! ?` and turns zeros into letter O, writes every legal move with [[sanBase]], and takes the one that matches exactly. No match means an illegal or mistyped move, and it throws an error naming the move. It then plays the move and adds the true suffix: `#` if the opponent is in check with no legal moves, `+` if just in check. It returns the new position, the move object and the checked notation.

@@ "/*ENGINE END*/"
The marker for the end of the engine, from the single-file version.
