---
title: Replaying the game
summary: At start-up the engine plays the 58 moves into 59 positions, keeps each move's details, and does the same for every better line.
---
The game is stored as plain text: 58 move names in [[GAME]], from `e4` to `Bg2#`. Nothing about the positions is stored. [[review/0210-replay-game.js]] works them all out when the page opens.

## Positions and played moves

```
positions[0]   the starting position
positions[n]   the position after n plies (half-moves)
played[n-1]    what playSan returned for the n-th ply: the move object, and its checked notation
```

The block that fills them starts from [[initialState]] and calls [[playSan]] for each move, pushing the result. So:

- `positions` has **59** entries and `played` has **58**.
- The viewer's [[ply]] is an index into `positions`: 0 is the start, 58 the final mate.
- The notation shown everywhere comes from `played[i].san`, with `+` and `#` worked out by the engine.

If any move in [[GAME]] were illegal or mistyped, [[playSan]] would throw an error here, the page's error handler would show "Something went wrong loading the board", and nothing would draw. A wrong game can't be shown quietly.

## Better lines

[[variations]] does the same for each note's better line ([[NOTES]]`[i].alt.line`), starting from `positions[i]`, the position **before** move `i`. Notes with no better line get `null`, so `variations[i]` lines up with the move it belongs to. 27 of the 58 moves have one.

## Move labels

[[moveLabel]] writes a ply's number the way chess books do: White's moves as `12. Bh3`, Black's as `12... axb5`. Ply `i` (from 0) is move `floor(i / 2) + 1`, and odd plies are Black's.

```try
id: material-chart
title: The material balance, move by move
kind: rules
show: VAL
ideas: Count a bishop as 3.25, as many players do, and see the curve shift slightly | Plot only the pieces, without pawns: skip 'P' | Make the king worth 100 and see nothing change: both kings stay on the board all game
---
let s = initialState();
const mat = st => st.b.reduce((a, p) => (p ? a + (p === p.toUpperCase() ? 1 : -1) * VAL[p.toUpperCase()] : a), 0);
const values = [mat(s)], labels = ['start'];
GAME.forEach((m, i) => {
  s = playSan(s, m).state;
  values.push(mat(s));
  labels.push(Math.floor(i / 2) + 1 + (i % 2 ? '…' : '.'));
});
chart({ title: 'White minus Black, in points (above 0: White ahead)', labels, series: [{ name: 'Material', values }] });
```

The chart tells the game's story. The spike to +3 at 8.Bxe7 and the drop at 12...axb5 are trades in progress (the recapture follows the next ply). White leads after 13.Qxa8, the lead melts after 19.Bxf5 gxf5, and the one-ply spike to +7 is 24.Qxd8 before 24...Rxd8. Black finishes **2 points ahead**: material was never what won the game. The mating net was.
