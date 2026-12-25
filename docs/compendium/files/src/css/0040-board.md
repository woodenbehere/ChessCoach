---
title: The board
summary: Player lines, the board grid locked to 64 equal squares, the squares' colours and highlights, pieces sized from the board, coordinates.
shots: 390-dark-2-move-12 390-dark-4-mate
---
See [[board-layout|Keeping the board square]] and [[drawing-the-board|Drawing the board]].

@@ ^
**Player lines**: name and rating on the left, captures and `+N` on the right, in muted grey with the name in full white.

@@ ".boardbox {"
**The board's box** is a size container (`container-type: inline-size`), so the pieces can be sized from its width.

@@ "#board {"
**The grid**: eight equal columns and eight equal rows (`minmax(0, 1fr)` lets a row shrink below its contents), square overall, with rounded corners and a shadow. Text can't be selected, so taps don't highlight pieces.

@@ ".sq {"
**Each square** centres its piece, is square itself, can shrink to nothing (`min-width/min-height: 0`) and hides anything that would overflow. Together with the grid, this is what keeps every square the same size. Light and dark squares take the board colours.

@@ ".sq.hl::after {"
**Highlights** are a layer over the square: yellow at 45% for the last move (`hl`), blue at 55% in a better line (`ha`). A king in check (`chk`) gets a red radial glow behind it.

@@ ".pc {"
**Pieces**: drawn above the highlight, sized to 10% of the board's width (`10cqw`; a square is 12.5%), with `min(10.5vw, 56px)` first as a fallback, in fonts known to have good chess symbols. White pieces are white with a dark outline (three text shadows); black ones near-black with a faint light edge.

@@ ".coord {"
**Coordinates**: small bold letters in the corner of the edge squares, file letters bottom right, rank numbers top left, each in the opposite square colour.
