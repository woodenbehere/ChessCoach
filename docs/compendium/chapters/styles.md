---
title: Colours and styles
summary: One dark palette of custom properties, the board colours, and how the nine stylesheets divide the page.
shots: 390-dark-1-home 390-light-1-home
---
The app has **one theme, dark**. Every colour that matters is a custom property at the top of [[src/css/0010-base.css]]:

| Property | Colour | Used for |
|---|---|---|
| `--bg`, `--panel`, `--panel2` | near-black greys | page, panels, inner boxes and buttons |
| `--text`, `--muted` | off-white, grey | text, secondary text |
| `--light`, `--dark` | cream `#ebd9b4`, brown `#b18862` | the board's squares |
| `--last` | yellow | the last move's two squares |
| `--alt` | blue | better lines: highlights, the 💡 box, chips |
| `--best` … `--brill` | green, yellow, orange, red, teal | the rating badges and marks ([[the-rating-scale|The rating scale]]) |

A few colours are written directly in rules instead: the primary button blue `#2b6cb0`, the better-line boxes' `#1b2633`, the footer link `#90cdf4`, and the check glow's reds.

The app doesn't follow the phone's light mode: the smoke test's "light" screenshots look the same as the dark ones.

!shot 390-light-1-home | Taken with the phone in light mode: still dark.

## The stylesheets

The nine files are joined in number order, and their order matters (a later rule wins over an earlier one):

| File | Styles |
|---|---|
| [[src/css/0010-base.css]] | Palette, page, header, one-column layout |
| [[src/css/0020-side-by-side.css]] | Two columns in landscape or on wide screens |
| [[src/css/0030-phone-landscape.css]] | Compact title and controls on a phone held sideways |
| [[src/css/0040-board.css]] | Player lines, the board, squares, pieces, coordinates |
| [[src/css/0050-controls.css]] | Buttons and the slider |
| [[src/css/0060-coaching-panel.css]] | Panel, badges, the two views, the better-line box |
| [[src/css/0070-better-line.css]] | The better-line bar and chips |
| [[src/css/0080-move-list-and-summary.css]] | Move list, tabs, legend, summary |
| [[src/css/0090-footer-and-install.css]] | Footer, install button, installed-app spacing |

[[board-layout|Keeping the board square]] explains the layout rules in detail.
