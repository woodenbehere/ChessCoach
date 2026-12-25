---
title: The better-line bar
summary: enterVar() and exitVar() switch the board to a better line and back; renderVar() draws the bar with the line's moves.
shots: 390-dark-3-better-line
---
The chapter [[better-lines|Exploring a better line]] explains the mode.

@@ ^
Starts exploring the better line for move `i`, already one move in, so the first better move is on the board.

@@ exitVar
Back to the game. It doesn't redraw: the caller does, often after moving somewhere else.

@@ renderVar
Hides the bar when no line is open. Otherwise it shows it with one chip per move of the line (labelled with [[moveLabel]], the current one highlighted, each one jumping there when tapped), "instead of 12... axb5", and greys out ◀ Step at the start of the line and Step ▶ at its end.
