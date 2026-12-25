---
title: Buttons, slider and the move list
summary: Every way of moving through the game ends in go() and render(): how the controls, keys, tabs and move list are wired.
shots: 390-dark-5-summary
---
The app has a single redraw, [[render]], and a single way to move in the game, [[go]]. Everything else calls one of them.

## go and render

[[go]]`(n)` leaves any better line, clamps `n` between 0 and 58, sets [[ply]] and calls [[render]]. [[render]] then:

1. draws the board, from the better line or the game ([[renderBoard]]),
2. fills the coaching panel ([[renderCoach]]),
3. shows or hides the better-line bar ([[renderVar]]),
4. rebuilds the move list ([[renderList]]),
5. moves the slider to [[ply]], and greys out ◀ at the start and ▶ at the end. While a line is open, both stay enabled, because they leave the line.

Redrawing everything on every move is simple and fast enough: a board of 64 squares and a list of 58 moves.

## The controls

| Control | Does | Wired in |
|---|---|---|
| ⏮ ◀ ▶ ⏭ | `go(0)`, `go(ply - 1)`, `go(ply + 1)`, `go(58)` | [[app/0400-controls.js]] |
| Slider | `go(value)` as it moves | |
| ⇅ Flip | toggles [[flipped]], then [[render]] | |
| → ← keys | step in the game, or in the line if one is open | |
| Escape | leaves a better line | |
| Moves / Game summary tabs | show one pane and hide the other | |

One clash, found while writing this book: when the slider has focus, an arrow key moves the slider (one ply) **and** reaches the page's own key handler (another ply), so one press moves two plies. See [Optimizations & corrections](#/issues).

## The move list

[[renderList]] writes the moves in rows of three cells: the move number, White's move, Black's move. Each move shows its notation and its rating mark in the rating's colour (`!`, `?!`, `?`, `??`), and 💡 when it was an inaccuracy, mistake or blunder with a better line. Tapping a move jumps there. The current move is outlined, and the list scrolls itself to keep it in view. It sets only the list's own `scrollTop`, not the page's, so tapping ▶ on a phone doesn't jump the page down to the list.

Under the list, the legend shows five of the ratings (see [[the-rating-scale|The rating scale]]).

!shot 390-dark-5-summary | The Game summary tab: the short version, the turning points and the lessons for each side.
