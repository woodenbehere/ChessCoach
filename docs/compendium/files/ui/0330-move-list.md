---
title: The move list
summary: renderList() writes every move with its rating mark and 💡, highlights the current one, and keeps it in view.
---
@@ ^
Rebuilds the list in rows of three grid cells: the move number, White's move, Black's move. Each move shows its notation, its rating mark in the rating's colour, and 💡 if it was an inaccuracy, mistake or blunder with a better line. The current move gets `cur`. Tapping a move leaves any better line and jumps to it.

@@ renderList / const cur = el.querySelector('.cur');
Keeps the current move in view by scrolling **only the list** (`el.scrollTop`), centring the move when it has gone out of sight. The earlier `scrollIntoView` scrolled the whole page too, so on a phone each tap of ▶ jumped the page down to the list.
