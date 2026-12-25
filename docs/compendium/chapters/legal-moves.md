---
title: Legal moves, check and mate
summary: The check test that turns pseudo-legal moves into legal ones, and how mate is detected (and stalemate isn't).
---
[[legalMoves]] is three lines: take every move from [[pseudo]], play it on a copy with [[make]], and keep it only if the mover's own king isn't attacked afterwards.

That one test covers every way a move can be illegal because of the king:

- moving a **pinned** piece off the line between an attacker and its king,
- **ignoring a check** (every move that doesn't block, capture the checker or move the king fails),
- moving the **king into** an attacked square,
- **en passant** that exposes the king along a rank, a rare case many engines get wrong when they reason about pins instead of testing.

It's not the fastest method (each candidate is played out in full), but it's the hardest to get wrong, and for one game it costs nothing you'd notice.

```try
id: pins
title: A pinned knight: pseudo-legal versus legal
kind: logic
show: legalMoves
ideas: Move the black bishop from b4 to a5 and the pin still holds: the diagonal runs a5–b4–c3–d2–e1 | Put a White pawn on d2: now the pin is blocked and the knight is free | Put the white king on f1: the knight is no longer pinned
---
const s = initialState();
s.b.fill(null);
const put = (sq, p) => (s.b[FILES.indexOf(sq[0]) + (sq[1] - 1) * 8] = p);
put('e1', 'K'); put('c3', 'N'); put('h2', 'P'); put('e8', 'k'); put('b4', 'b');
s.castle = { K: false, Q: false, k: false, q: false };
const all = pseudo(s), ok = legalMoves(s);
const okSet = new Set(ok.map(m => m.from + ':' + m.to));
table(all.map(m => [sanBase(m, all), okSet.has(m.from + ':' + m.to) ? 'legal' : 'illegal: leaves the king in check']), ['Move', 'Verdict']);
print(`${all.length} pseudo-legal, ${ok.length} legal. The knight on c3 is pinned to the king by the bishop on b4.`);
```

## Mate and stalemate

When the side to move has **no legal moves**, the game is over:

| In check? | Result |
|---|---|
| Yes | Checkmate |
| No | Stalemate (a draw) |

[[playSan]] uses exactly this to add `#` to a mating move (in check, no legal moves) and `+` to a check. It doesn't recognise stalemate, or other draws such as repetition, the fifty-move rule or insufficient material: this game didn't need them. The example below shows the engine's view of three positions.

```try
id: mate-or-stalemate
title: Mate, stalemate or check?
kind: logic
show: inCheck
inputs: The game's final position = 0 | A stalemate = 1 | A plain check = 2
ideas: In the stalemate, move the black king from h8 to g8 and White's queen now checks it | Give the stalemated side a pawn that can move (put a black pawn on a6) and the stalemate goes away | Try your own: set up any position and see the verdict
---
let s = initialState();
if (input === 0) for (const m of GAME) s = playSan(s, m).state;
else {
  s.b.fill(null);
  const put = (sq, p) => (s.b[FILES.indexOf(sq[0]) + (sq[1] - 1) * 8] = p);
  s.castle = { K: false, Q: false, k: false, q: false };
  if (input === 1) { put('h8', 'k'); put('f7', 'Q'); put('g6', 'K'); s.turn = 'b'; }
  else { put('h8', 'k'); put('d8', 'R'); put('e1', 'K'); s.turn = 'b'; }
}
const chk = inCheck(s), n = legalMoves(s).length;
const verdict = n === 0 ? (chk ? 'Checkmate' : 'Stalemate') : chk ? 'Check' : 'Neither';
table([[s.turn === 'w' ? 'White' : 'Black', chk ? 'yes' : 'no', n, verdict]], ['To move', 'In check?', 'Legal moves', 'Verdict']);
```

The verdict here is worked out by the example, not the app: in the app, a stalemate would simply show no mark on the last move.
