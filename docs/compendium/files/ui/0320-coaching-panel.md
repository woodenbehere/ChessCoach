---
title: The coaching panel
summary: renderCoach() fills the panel for the current move: phase, move and badge, commentary, both views, and the better line.
shots: 390-dark-2-move-12
---
The chapter [[writing-a-move-note|How a move's note is built]] explains the parts of a note.

@@ ^
At the start (ply 0) the panel shows how to use the app instead of a note: step with ▶ or the arrow keys, read the ratings and both views, tap "Show on board", and that the board starts from Black's side.

@@ renderCoach / const i = ply - 1,
For a move, it picks the note, its rating from [[Q]], and whose move it was (even plies White, odd Black). The phase comes from the ply alone: the first 24 plies are the Opening, up to 40 the Middlegame, then the Endgame. The heading, the move with its mark, the badge in the rating's colour, the commentary and the two views are written as HTML.

@@ renderCoach / if (n.alt) {
If there's a better line, it's written out with move numbers (Black's first move gets `12...`), under **Better was** for an inaccuracy, mistake or blunder, or **Also possible** otherwise, with the reason and a **Show on board** button that calls [[enterVar]].
