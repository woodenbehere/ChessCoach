---
title: Attacks and check
summary: One question, "is this square attacked by that side?", answered by looking outward from the square. Check, castling and the legality test all rest on it.
---
[[attacked]]`(b, t, by)` answers one question: is square `t` attacked by side `by` on board `b`? The engine asks it in three places:

| Question | Asked by |
|---|---|
| Is the side to move in check? | [[inCheck]] (for `+`, `#` and the red glow) |
| Would this move leave my own king attacked? | [[legalMoves]], once per candidate move |
| Is the king, or a square it crosses, attacked? (no castling out of, through or into check) | the castling part of [[pseudo]] |

## Looking outward from the square

Instead of generating every enemy move and seeing if one lands on `t`, `attacked` looks **outward from `t`** for an enemy piece that could reach it:

1. **Pawns:** a White pawn attacks diagonally upward, so it would sit one rank *below* `t`, one file to either side. (`r = tr - d`, with `d` = +1 for White.)
2. **Knights:** any of the eight knight jumps from `t` ([[KN]]) landing on an enemy knight.
3. **King:** any of the eight neighbours ([[KG]]) holding the enemy king. This is what stops two kings standing side by side.
4. **Sliders:** walk each diagonal ([[DI]]) and each straight line ([[OR]]) until the first piece. If it's an enemy bishop or queen (on a diagonal) or rook or queen (on a straight line), the square is attacked. Any piece, of either colour, blocks the line, which is the `break`.

This works because attacks are symmetrical: if a knight on f3 attacks e5, a knight's jump from e5 lands on f3. It's quick, and it never needs to know whose turn it is.

```try
id: attack-map
title: Every square White attacks
kind: rules
show: attacked
inputs: Start = 0 | After 12...axb5 = 24 | After 23.Qg5 = 45 | Final position = 58
ideas: Show Black's attacks instead: change `'w'` to `'b'` in the call | Count how many squares each side attacks after 12...axb5: add a counter for each side and print both | Take the slider loop out (delete the `for (const [dirs, pcs] …` part) and watch the queen, rooks and bishops stop attacking
---
const G = { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟' };
let s = initialState();
for (const m of GAME.slice(0, input)) s = playSan(s, m).state;
let g = '', n = 0;
for (let r = 7; r >= 0; r--)
  for (let f = 0; f < 8; f++) {
    const i = r * 8 + f, x = f * 20, y = (7 - r) * 20, p = s.b[i];
    g += `<rect x="${x}" y="${y}" width="20" height="20" class="${(r + f) % 2 ? 'lt' : 'dk'}"/>`;
    if (attacked(s.b, i, 'w')) { g += `<rect x="${x}" y="${y}" width="20" height="20" class="at"/>`; n++; }
    if (p) g += `<text x="${x + 10}" y="${y + 10.5}" font-size="16" class="${p === p.toUpperCase() ? 'pw' : 'pb'}">${G[p.toUpperCase()]}</text>`;
  }
svg(`<svg viewBox="0 0 160 160" width="320">${g}</svg>`, { caption: `Red: the ${n} squares White attacks` });
```

After 23.Qg5 (the third button) the red covers g7: with the pawn on h6 also guarding it, that was White's Qg7# threat.

## Check

[[inCheck]] finds the side to move's king with `indexOf` and asks whether the other side attacks that square. Mate and stalemate are both "no legal moves"; check decides which. See [[legal-moves|Legal moves, check and mate]].
