---
title: The game's moves
summary: The 58 moves of Spryze713 vs jdparden in standard notation, as one string split into a list.
---
@@ ^
The title, and the `DATA START` marker from the single-file version.

@@ GAME
The whole game, written as chess players write it, split on spaces into a list of 58 move names (`'e4'`, `'e5'`, `'f3'`, … `'Bg2#'`). Even indexes are White's moves, odd ones Black's. The check marks (`+`, `#`) here are ignored when the moves are read: [[playSan]] works out its own. Nothing else about the game is stored; [[review/0210-replay-game.js]] replays these into positions. A mistyped move stops the app with an error rather than showing a wrong game.
