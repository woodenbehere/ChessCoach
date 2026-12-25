---
title: Redrawing everything
summary: render() draws the board from the game or the better line, then the panel, the bar, the list, the slider and the buttons.
---
@@ ^
The one redraw. In a better line it draws that line's position with blue highlights on its last move; otherwise the game's position after [[ply]] moves with yellow ones. Then the coaching panel, the better-line bar and the move list, the slider's position, and the ◀ and ▶ buttons (greyed at the start and end of the game, but not while a line is open, since they leave it). See [[controls-and-move-list|Buttons, slider and the move list]].
