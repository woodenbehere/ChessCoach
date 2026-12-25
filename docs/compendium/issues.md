Found by hand while writing this book, and checked in a real browser where they're about behaviour. None has been fixed yet. Each says where to look and what could be done.

## [medium] [Controls] With the slider focused, one arrow-key press moves two plies
After you touch the slider, it keeps keyboard focus. An arrow key then moves the slider one step, whose `oninput` calls [[go]], **and** reaches the page-wide key handler in [[app/0400-controls.js]], which calls [[go]] again. Checked: from the start, one → press lands on ply 2. It matters on a tablet or computer with a keyboard, and with some Bluetooth page-turners.

**Fix:** in the key handler, return early when `e.target` is the slider (or any `input`).

## [medium] [Board] Captured-piece rows go wrong after a promotion
[[renderBoard]] finds captures by subtracting what's on the board from the starting numbers. A promotion adds a piece, so in the better line 29.Rh2 fxg1=Q+ the promoted pawn shows as captured on White's row, and Black's queen taken on move 24 disappears from it once the new queen appears. The `+N` lead is still right. Only this one better line has a promotion today, but any future game could.

**Fix:** work out captures from the moves played (each `played[i].mv.capture`, and the piece on the target square before the move), or count promotions along the way and allow for them.

## [medium] [Data] Notes line up with moves by position only
`NOTES[i]` belongs to `GAME[i]` because they're in the same order ([[data/0110-move-notes.js]]). Adding or removing one move without its note would shift every later note, rating and better line onto the wrong move. The app wouldn't stop, unless a shifted better line happened to become illegal. The `/*12...axb5*/` comments are the only guard.

**Fix:** at start-up, check `NOTES.length === GAME.length` and stop with a clear error if not. Better still, give each note its move (`san: 'axb5'`) and check it against `GAME[i]` when replaying ([[review/0210-replay-game.js]]).

## [medium] [Layout] The Fold unfolded and held upright gets a board taller than the screen
Two columns start at 900 px wide, or in landscape. The Fold's inner screen held upright is about 884 px wide in portrait, so it gets one column with an 860 px board. Checked at 884 × 1000: the slider ends at 1067 px, below the screen, and the commentary is further down still. See [[board-layout|Keeping the board square]].

**Fix:** use two columns from a lower width when the screen is nearly square (for example `(min-width: 760px) and (min-aspect-ratio: 3/4)`), or cap the one-column board's width by the screen height, as `--bw` already does in two columns.

## [low] [Layout] On a phone held sideways, the controls start just off the screen
In landscape under 600 px tall, the board is sized to fit with the controls, and the board column is sticky, so once the page scrolls everything fits. At the very top of the page the header sits above the column, and on a 915 × 412 screen the slider ends at 420 px, about 8 px off the bottom. See [[src/css/0030-phone-landscape.css]].

**Fix:** subtract a little more from the height in `--bw` (about 160 px instead of 150), or hide the header entirely in phone landscape.

## [low] [Engine] Stalemate and other draws aren't recognised
[[playSan]] marks checkmate (`#`) and check (`+`), but a stalemate (no legal moves, not in check) gets no mark, and repetition, the fifty-move rule and insufficient material aren't known at all. This game didn't need them; a review of another game might. See [[legal-moves|Legal moves, check and mate]].

**Fix:** in [[playSan]], when the opponent has no legal moves and isn't in check, flag it as stalemate (for example a `stalemate: true` in the result), and say so in the coaching panel.

## [low] [Reuse] The game is written into the code in several places
The player names and ratings are in the page heading and description ([[src/index.template.html]]), the player lines in [[renderBoard]], and "White · Spryze713" / "Black · jdparden" in [[renderCoach]]. The phase boundaries (Opening to ply 24, Middlegame to 40) suit this game only. Reviewing another game means finding all of these.

**Fix:** one game record in [[data]] (players, ratings, date, result, phase boundaries) that the heading, player lines and panel read from.

## [low] [Look] The app ignores the phone's light mode
There's one dark palette ([[src/css/0010-base.css]]) and no `prefers-color-scheme` rule, so the smoke test's light screenshots match the dark ones. That may well be deliberate, since a chess board reads well on dark, but it's the only Parden app without a light look.

**Fix:** if wanted, a light palette under `@media (prefers-color-scheme: light)` overriding the custom properties; the board colours can stay.

## [low] [Clarity] The legend leaves out four ratings
The legend under the move list ([[app/0400-controls.js]]) shows Excellent, Good, Inaccuracy, Mistake and Blunder. Book, OK, Best and Forced also appear as grey or green badges in the panel, unexplained. See [[the-rating-scale|The rating scale]].

**Fix:** add them to the legend in a second, quieter row.

## [low] [Controls] ◀ in a better line leaves the line and goes back a game move
While exploring a line from move 12, ◀ under the board doesn't step back in the line: it leaves the line and shows the game after move 11. ◀ Step (in the bar) is the one that steps back. Reasonable, but easy to tap by mistake on a phone.

**Fix:** while a line is open, make ◀ and ▶ under the board step within it (as the arrow keys already do).

## [low] [Robustness] The error catcher reacts to every error on the page
The small script in [[src/index.template.html]] replaces the coaching panel with "Something went wrong loading the board" on **any** error event, including one from a browser extension or a failed image, even after the app has loaded fine.

**Fix:** only show it if the board hasn't been drawn (`!document.querySelector('#board .sq')`), or only for errors from the page's own script.

## [low] [Accessibility] The board can't be read by a screen reader
The squares are `div`s holding chess symbols, with no labels, so a screen reader hears symbols or nothing. The control buttons do have titles ("Start", "Previous", …).

**Fix:** give each square an `aria-label` such as "e4, white pawn", and the board `role="grid"`; announce the current move from the coaching panel with `aria-live`.

## [low] [Tidiness] Leftovers from the single-file version
The `ENGINE START`/`ENGINE END` and `DATA START`/`DATA END` marker comments ([[engine/0010-board-basics.js]], [[engine/0050-notation.js]], the data files) marked sections of the old single file; the folders do that now. The first note's `phase: 'Opening'` is never read.

**Fix:** remove them.
