---
title: Exploring a better line
summary: How "Show on board" switches the board to a better line, how stepping through it works, and how it returns to the game.
shots: 390-dark-3-better-line
---
When a move's note has a better line, the coaching panel shows it under **💡 Better was** (or **Also possible**, for a move that was fine). **Show on board** plays it out.

!shot 390-dark-3-better-line | Exploring 12...Bxb5 instead of 12...axb5: the bar above the panel, the line's moves as chips, blue highlights.

## One variable decides the mode

[[varMode]] is `null` while you're following the game. Exploring a line sets it to `{ ply, idx }`:

| Field | Meaning |
|---|---|
| `ply` | which move the line replaces (an index into [[variations]] and [[NOTES]]) |
| `idx` | how far into the line: 0 is the position before the move, 1 after the line's first move, and so on |

[[enterVar]] starts at `idx: 1`, so the first better move is already on the board. [[render]] checks [[varMode]] first: if it's set, it draws `variations[ply].states[idx]` with blue highlights; otherwise the game position with yellow ones.

## Stepping and leaving

| Control | In a better line |
|---|---|
| **Step ▶** / **◀ Step**, or the arrow keys | `idx` up or down, within the line |
| A move chip | jumps to that move of the line |
| **↩ Back to game**, or Escape | [[exitVar]] sets [[varMode]] back to `null` |
| ⏮ ◀ ▶ ⏭, the slider, the move list | leave the line and move in the game (each calls [[exitVar]] first) |

[[renderVar]] draws the bar: it's hidden with no line, otherwise it shows "instead of 12... axb5", one chip per move, and greys out a step button at either end.

```try
id: every-better-line
title: Every better line, replayed from its position
kind: logic
show: moveLabel
ideas: Break a line on purpose: change `n.alt.line` to `n.alt.line.concat('Ke2')` and see which lines stop being legal | Show only Black's better lines: keep `i % 2 === 1` | Show the position count of each line (`line.length + 1`)
---
let s = initialState();
const pos = [s];
for (const m of GAME) pos.push((s = playSan(s, m).state));
const rows = [];
NOTES.forEach((n, i) => {
  if (!n.alt) return;
  let t = pos[i], text = [];
  try {
    n.alt.line.forEach((m, k) => {
      const r = playSan(t, m);
      text.push(moveLabel(i + k, r.san));
      t = r.state;
    });
    rows.push([moveLabel(i, GAME[i]), n.q, text.join('  ')]);
  } catch (e) {
    rows.push([moveLabel(i, GAME[i]), n.q, 'ILLEGAL: ' + e.message]);
  }
});
table(rows, ['Instead of', 'Rated', 'Better line']);
```
