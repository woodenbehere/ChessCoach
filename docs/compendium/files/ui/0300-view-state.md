---
title: The viewer's state
summary: Three variables: the current ply, whether the board is flipped, and the better line being explored.
---
@@ ^
- [[ply]]: how many moves into the game you are (0 = start, 58 = the mate). An index into [[positions]].
- [[flipped]]: `true` puts Black at the bottom. It starts `true` because JD played Black.
- [[varMode]]: `null` while following the game; `{ ply, idx }` while exploring a better line (see [[better-lines|Exploring a better line]]).

Nothing is saved: reopening the app starts at the beginning, from Black's side.
