---
title: What the app does
summary: A coaching review of one game, Spryze713 vs jdparden, on a board you can step through.
shots: 390-dark-1-home 390-dark-4-mate 884-light-6-landscape
---
Chess Game Coach is a review of **one game**: Spryze713 (White, 735) against jdparden (Black, 772), played on Chess.com on 22 November 2026 at ten minutes a side. Black won by checkmate on move 29.

!shot 390-dark-1-home | The opening screen: the board from Black's side, the controls, and the starting note.

## What you can do

| On screen | What it does | Where in the code |
|---|---|---|
| ⏮ ◀ ▶ ⏭ and the slider | Move through the game one move (ply) at a time, or jump | [[app/0400-controls.js]], [[go]] |
| The board | Shows the position after the current move; the move just played is yellow, a king in check glows red | [[renderBoard]] |
| ⇅ Flip | Turns the board round. It starts from Black's side, since JD played Black | [[flipped]] |
| The coaching panel | The move with its rating badge, the commentary, **White's view** and **Black's view**, and a better line where there was one | [[renderCoach]], [[NOTES]] |
| **Show on board** | Plays the better line on the board, step by step, with blue highlights | [[enterVar]], [[renderVar]] |
| The move list | Every move with its rating mark (`!`, `?!`, `??`); 💡 marks moves with a better line; tap one to jump there | [[renderList]] |
| Game summary | The turning points and lessons for each side | [[src/index.template.html]] |
| ⬇ Install app | Appears where the browser offers to install it | [[app/0420-offline-and-install.js]] |

!shot 390-dark-4-mate | The last move, 29...Bg2#: the mated king glows red and the panel explains the mating net.

## What's inside

The app has no server and saves nothing. Everything is worked out on the phone when the page opens:

1. A small **chess engine** ([[engine]]) knows the rules: which moves are legal, what's check, what's mate, and how to read and write move names like `Nxe7` or `O-O`.
2. The **game** ([[data]]) is just a list of 58 move names and a coaching note for each.
3. At start-up the engine **replays** the moves into 59 positions (the start plus one after each move), and does the same for every better line ([[review/0210-replay-game.js]]). An illegal move anywhere would stop the app with an error, so a typo in a line can't slip through.
4. The **screen** ([[ui]]) is redrawn from those positions whenever you move.

Because the engine checks every move, the commentary's better lines are guaranteed to be legal moves in the positions where they're suggested. It doesn't judge whether they're *good*; that came from the hand-written analysis.

!shot 884-light-6-landscape | On a phone held sideways, the board sits left and the commentary scrolls on the right.
