---
title: Side by side
summary: Board left, commentary right, in landscape or on wide screens, with the board sized to the screen's height.
shots: 884-light-6-landscape
---
See [[board-layout|Keeping the board square]].

@@ ^
**`--bw`**, the board column's width: the smallest of 520 px, the screen height minus 210 px (room for the title, player lines and controls), and 56% of the width. It's written twice, with `vh` and then `dvh`, the height allowing for the browser's bars; a browser that doesn't know `dvh` keeps the first.

@@ "@media (orientation: landscape)"
**Two columns** when the screen is landscape and at least 560 px wide, or at least 900 px wide whichever way up: the board column is `--bw` (never under 220 px), the commentary takes the rest (`minmax(0, 1fr)` so long text can't push it wider). The board column is **sticky**, 8 px from the top, so it stays in view while the commentary scrolls.
