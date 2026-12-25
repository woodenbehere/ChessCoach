---
title: Is a square attacked?
summary: attacked() looks outward from a square for an enemy pawn, knight, king, or sliding piece with a clear line.
---
One function that check, castling and the legality test all depend on. The chapter [[attacks-and-check|Attacks and check]] explains the idea, with a live map of attacked squares.

@@ ^
`attacked(b, t, by)`: is square `t` attacked by side `by`? It starts with the square's file `tf` and rank `tr`.

**Pawns first.** Pawns attack diagonally forward, so an attacking White pawn sits one rank *below* the square (`tr - d`, with `d` = 1 for White) on either neighbouring file; for Black, one rank above. The edge checks keep the search on the board.

@@ attacked / const N = by === 'w'
**Knights and the king.** The attacker's letters are set up for its colour. Then each knight jump ([[KN]]) and each neighbouring square ([[KG]]) is checked for an enemy knight or the enemy king.

@@ attacked / for (const [dirs, pcs] of [
**Sliding pieces.** Along each diagonal ([[DI]]) the first piece met is checked against bishop or queen, and along each straight line ([[OR]]) against rook or queen. The first piece of either colour ends that direction (`break`), which is what blocking means. If nothing was found, the square is safe.
