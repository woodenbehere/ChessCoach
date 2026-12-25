---
title: The controls
summary: go() moves in the game; the buttons, slider, keys, tabs and the rating legend are wired here.
---
The chapter [[controls-and-move-list|Buttons, slider and the move list]] explains how it all ends in [[go]] and [[render]].

@@ ^
Leaves any better line, clamps the move number between 0 and the game's length, and redraws.

@@ "document.getElementById('bStart').onclick = () => go(0);"
⏮ goes to the start.

@@ "document.getElementById('bPrev').onclick = () => go(ply - 1)"
◀ goes back a ply.

@@ "document.getElementById('bNext').onclick = () => go(ply + 1)"
▶ goes forward a ply.

@@ "document.getElementById('bEnd').onclick = () => go(played.length)"
⏭ goes to the end.

@@ "document.getElementById('bFlip').onclick = () => {"
⇅ Flip turns the board round.

@@ "document.getElementById('slider').oninput = e => go(+e.target.value);"
The slider moves through the game as it's dragged (`+` turns its text value into a number).

@@ "document.getElementById('vPrev').onclick = () => {"
◀ Step and Step ▶ move within the better line, staying inside it.

@@ "document.getElementById('vExit').onclick = () => {"
↩ Back to game.

@@ "document.addEventListener('keydown', e => {"
The arrow keys step through the better line if one is open, otherwise through the game; Escape leaves a line. This listens on the whole page, so when the slider has focus its own arrow-key step adds to this one and a press moves two plies (see [Optimizations & corrections](#/issues)).

@@ tabs
The two tabs and their panes. Tapping a tab marks it `on` and hides every pane but its own.

@@ "document.getElementById('legend').innerHTML"
The legend under the move list: five rating badges with their marks. Book, OK, Best and Forced aren't shown.
