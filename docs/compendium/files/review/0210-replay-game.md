---
title: Replaying the game
summary: Plays the 58 moves into 59 positions when the page opens, does the same for every better line, and writes move labels.
---
The first code in the app that does work as it runs. The chapter [[replaying-the-game|Replaying the game]] explains it with a live chart.

@@ ^
[[positions]] starts with the starting position and [[played]] empty.

@@ "{"
A block of its own (so `s` stays private) replays [[GAME]]: each move goes through [[playSan]], its result (move object and checked notation) is added to [[played]], and the new position to [[positions]]. Afterwards there are 59 positions and 58 played moves. An illegal move throws here and stops the app.

@@ variations
For each note with a better line, replays that line from `positions[i]`, the position before move `i`, keeping every position (`states`, starting with that one) and every move's result (`res`). Notes without one get `null`, so [[variations]] lines up with the moves.

@@ moveLabel
A ply's label in book style: `12. Bh3` for White, `12... axb5` for Black. Ply `i` (from 0) is move `floor(i / 2) + 1`.
