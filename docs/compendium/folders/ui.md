---
title: The ui folder
summary: The viewer's state and the drawing functions: board, coaching panel, move list, better-line bar, and render().
shots: 390-dark-3-better-line
---
These files only declare things; nothing draws until [[app/0410-start-up.js]] calls [[render]].

| File | Does |
|---|---|
| [[ui/0300-view-state.js]] | [[ply]], [[flipped]], [[varMode]]: where the viewer is |
| [[ui/0310-board-drawing.js]] | [[renderBoard]]: squares, pieces, highlights, check, material |
| [[ui/0320-coaching-panel.js]] | [[renderCoach]]: the note for the current move |
| [[ui/0330-move-list.js]] | [[renderList]]: the clickable move list |
| [[ui/0340-better-line.js]] | [[enterVar]], [[exitVar]], [[renderVar]] |
| [[ui/0350-render.js]] | [[render]]: redraws all of it |
