---
title: The coaching notes
summary: One note per move, in order: rating, commentary, White's and Black's views, and a better line where there was one.
shots: 390-dark-2-move-12
---
The coaching itself. The chapter [[writing-a-move-note|How a move's note is built]] explains a note's parts and how the panel shows them; [[the-rating-scale|The rating scale]] the ratings.

@@ ^
Two comments describe the fields: `q` the rating, `c` the commentary, `w` and `b` the two views, and `alt` a better line (moves played from the position **before** this move).

@@ NOTES
The list starts with the opening. Each note's comment (`/*1 e4*/`) names its move: they're the only thing that keeps a note matched to its move, since `NOTES[i]` belongs to `GAME[i]` by position alone. The first note also carries `phase: 'Opening'`, which nothing reads.

@@ NOTES / /*2 f3*/
**2.f3?!** is the first note with a better line (`alt`): 2.Nf3 Nc6 3.Bc4. From here on, every inaccuracy, mistake or blunder has one, and a few good moves have an "Also possible".

@@ NOTES / /*12 Bh3*/
**The turning point.** 12.Bh3 (blunder) leaves the b5 knight to be taken; 12...axb5 (blunder) takes it the wrong way, opening the a-file to Black's own rook; the better line 12...Bxb5 13.Qc2 wins a clean knight.

@@ NOTES / /*19 Bxf5*/
**19.Bxf5??**, White giving a bishop for a pawn, and the middlegame that follows.

@@ NOTES / /*23 Qg5*/
**23.Qg5**, White's only real threat (Qg7#), and Black's defence 23...Nf5.

@@ NOTES / /*25 Rh3*/
**The endgame**: 25.Rh3 buries White's knight, and Black's e- and f-pawns advance.

@@ NOTES / /*27...e3+*/
**The mating net**: 27...e3+ and 28...f2 (both excellent), and 29.Ne2, whose better line 29.Rh2 fxg1=Q+ ends in a promotion.

@@ NOTES / /*29...Bg2#*/
**29...Bg2#**, explaining every square of the mate. Then the `DATA END` marker from the single-file version.
