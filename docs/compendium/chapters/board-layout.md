---
title: Keeping the board square
summary: How the stylesheet locks the 64 squares to one size and fits the board to the screen, stacked or side by side.
shots: 884-light-6-landscape 884-light-1-home
---
Two layout problems came up as the app was used on real phones, and both are solved in CSS alone.

## Every square the same size

The board is a CSS grid of 8 × 8. At first its rows sized themselves to their contents, so an empty rank (nothing but coordinates) came out shorter than a rank full of pieces, and the board changed shape from move to move. Now [[src/css/0040-board.css]] fixes it:

| Rule | Why |
|---|---|
| `grid-template-columns` and `grid-template-rows: repeat(8, minmax(0, 1fr))` | Eight equal shares each way; `minmax(0, …)` lets a share shrink below its contents |
| `#board { aspect-ratio: 1/1 }` | The whole board is square |
| `.sq { aspect-ratio: 1/1; min-width: 0; min-height: 0; overflow: hidden }` | Each square stays square and can't be pushed bigger by a glyph |
| `.boardbox { container-type: inline-size }` and `.pc { font-size: 10cqw }` | Pieces are sized from the **board's** width (10% of it; a square is 12.5%), not the screen's |

`font-size: min(10.5vw, 56px)` comes first as a fallback for browsers without container units. The smoke test checks that all 64 squares measure the same at every width and after stepping through moves.

## Stacked or side by side

| Screen | Layout | Rule |
|---|---|---|
| Portrait phone (and anything under 900 px wide held upright) | One column: board, controls, then the commentary | `.wrap` in [[src/css/0010-base.css]] |
| Landscape from 560 px wide, or anything 900 px and wider | Two columns: board left, commentary right | [[src/css/0020-side-by-side.css]] |
| Landscape and under 600 px tall (a phone held sideways) | Two columns, with a smaller title, no subtitle and tighter buttons | [[src/css/0030-phone-landscape.css]] |

In two columns, the board column's width is `--bw`: the smallest of 520 px, the screen height minus room for the title and controls (210 px, or 150 px on a phone sideways), and 56% of the width. It is never less than 220 px. Sizing the board from the **height** is what keeps the board and its buttons on screen together. The board column is `position: sticky`, so it stays in view while the commentary scrolls.

!shot 884-light-6-landscape | A phone held sideways (915 × 412): the board fits the height and the commentary scrolls beside it.

`--bw` is written twice: first with `vh`, then with `dvh` (the height that allows for the browser's address bar). A browser that doesn't know `dvh` ignores the second line and keeps the first.

Two edge cases are listed in [Optimizations & corrections](#/issues): on a phone held sideways, at the very top of the page, the controls start about 8 px below the screen until you scroll; and the Fold unfolded and held upright (884 px wide) gets the one-column layout with an 860 px board, so the controls are below the screen.

!shot 884-light-1-home | 884 px wide held upright: one column, so the board alone fills the screen.
