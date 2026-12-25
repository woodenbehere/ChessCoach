---
title: How a move's note is built
summary: The five parts of a coaching note, how they appear in the panel, how notes line up with moves, and the game summary.
shots: 390-dark-2-move-12 390-dark-5-summary
---
Each of the 58 moves has one entry in [[NOTES]], in the same order as [[GAME]]. A note has up to five parts:

| Field | Shown as | Example (12...axb5) |
|---|---|---|
| `q` | rating badge and mark ([[the-rating-scale|The rating scale]]) | `'blunder'` |
| `c` | the commentary paragraph | "The wrong capture. Taking with the pawn opens the a-file…" |
| `w` | **⚪ White's view**: what White should be thinking now | "Qxa8 wins the rook." |
| `b` | **⚫ Black's view**: what Black should be thinking now | "Before any capture, ask: what line does this open?" |
| `alt` | the better line: `line` (moves in notation, from the position **before** this move) and `why` | `['Bxb5', 'Qc2']` |

!shot 390-dark-2-move-12 | The panel for 12...axb5: phase and move number, the move with its mark, the badge, the commentary and both views.

## Both sides, every move

The two views are the heart of the coaching. Whoever moved, each note says what **both** players should take from the position: the mover's mistake is the opponent's chance. On 12...axb5 White's view is the immediate win (Qxa8), and Black's is the habit that would have prevented it.

## How the panel is filled

[[renderCoach]] picks the note for the current move (`NOTES[ply - 1]`) and builds the panel:

1. A small heading: the phase and the move number. The phase is decided by the ply alone: the first 24 plies (12 moves) are the **Opening**, up to ply 40 the **Middlegame**, after that the **Endgame**.
2. The move with its mark, the badge, and whose move it was.
3. The commentary and the two views.
4. The better line, if any: the line written out with move numbers, the reason, and **Show on board**.

At the start (ply 0) it shows a short how-to instead.

## Notes line up by position

`NOTES[i]` belongs to `GAME[i]` only because they're in the same order. Nothing checks that, so inserting or removing one move without its note would shift every later note onto the wrong move, with no error. The comments at the head of each note (`/*12...axb5*/`) are the only guard. See [Optimizations & corrections](#/issues).

The first note also has a `phase: 'Opening'` field, which nothing reads: the panel works out the phase itself.

## The game summary

The **Game summary** tab is plain HTML in [[src/index.template.html]]: the short version, five turning points, and lessons for Black and for White. It's the one piece of coaching not driven by data.

!shot 390-dark-5-summary | The Game summary tab.

## Writing notes for another game

To review a different game, replace [[GAME]] and [[NOTES]] (keeping them the same length and order), and the summary. The player names and ratings would also need changing in the page heading, the board's player lines ([[renderBoard]]) and the panel's "whose move" text ([[renderCoach]]).
