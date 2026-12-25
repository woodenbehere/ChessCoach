---
title: Move notation (SAN)
summary: How the engine writes a move as Nxe7 or O-O, adds a file or rank when two pieces could make the same move, and reads a name back by matching.
---
Chess moves are written in **Standard Algebraic Notation** (SAN): the piece letter (none for a pawn), `x` for a capture, the target square, and extras such as `=Q` for promotion, `+` for check and `#` for mate. Castling is `O-O` or `O-O-O`.

## Writing a move

[[sanBase]] writes a move without its `+` or `#`:

| Move | Written as | Why |
|---|---|---|
| Castling | `O-O`, `O-O-O` | special form |
| Pawn push | `e4` | target only |
| Pawn capture | `dxc4` | the pawn's file, `x`, target |
| Promotion | `fxg1=Q` | then `=` and the new piece |
| Piece move | `Nf3`, `Bxe7` | letter, `x` if a capture, target |

### When two pieces could go there

If another piece of the same kind can also reach the target, SAN adds just enough to say which one moved:

1. the **file** it came from, if that's different (`Nbd2`),
2. otherwise the **rank** (`R1e2`),
3. otherwise both (`Qh1e4`, with three queens).

[[sanBase]] takes the full list of legal moves so it can see the other candidates. Using **legal** moves matters: a pinned knight that can't really move to d2 doesn't count, and SAN's rule is the same.

```try
id: disambiguation
title: Which knight goes to d2?
kind: rules
show: sanBase
inputs: Two knights = 0 | Two rooks on a file = 1 | Three queens = 2
ideas: In "Two knights", move the f3 knight to f1: the moves become Nbd2 and Nfd2, still by file | In "Two rooks", put them on a3 and h3 instead (same rank): the moves become Rae3 and Rhe3, by file | Delete the `if (others.length)` block in sanBase and see every move become ambiguous
---
const s = initialState();
s.b.fill(null);
const put = (sq, p) => (s.b[FILES.indexOf(sq[0]) + (sq[1] - 1) * 8] = p);
s.castle = { K: false, Q: false, k: false, q: false };
put('a8', 'k'); put('h8', 'K');
if (input === 0) { put('b1', 'N'); put('f3', 'N'); }
if (input === 1) { put('e1', 'R'); put('e5', 'R'); }
if (input === 2) { put('e1', 'Q'); put('h4', 'Q'); put('h1', 'Q'); put('a8', null); put('a6', 'k'); }
const all = legalMoves(s);
const target = ['d2', 'e3', 'e4'][input];
table(all.filter(m => sqName(m.to) === target).map(m => [sqName(m.from), sanBase(m, all)]), ['From', 'Written']);
```

## Reading a move back

[[playSan]] reads a move by **matching**, not by parsing: it writes every legal move with [[sanBase]] and picks the one whose name equals the input. That's short, and it can't accept an illegal or ambiguous move, because an illegal move isn't in the list and an ambiguous name never matches exactly. Before matching it strips `+ # ! ?` and turns zeros into letter O (so `0-0` reads as `O-O`).

It then plays the move and works out the true suffix: `+` if the opponent is now in check, `#` if they're in check with no legal moves. So the app's notation comes from the engine, not from whatever was typed into the data.

```try
id: read-the-game
title: The whole game, read and checked by playSan
kind: logic
show: playSan
ideas: Make a typo: change `GAME` to `GAME.map(m => m === 'Bxf5' ? 'Bf5' : m)` and see where it stops (Bf5 isn't a capture, so it doesn't match) | Count only Black's captures: filter on `i % 2 === 1` | Print the game in pairs: join "1. e4 e5 2. f3 d6…"
---
let s = initialState(), caps = 0, checks = 0;
const rows = [];
GAME.forEach((m, i) => {
  const r = playSan(s, m);
  if (r.mv.capture) caps++;
  if (/[+#]$/.test(r.san)) checks++;
  if (r.mv.capture || /[+#]/.test(r.san)) rows.push([Math.floor(i / 2) + 1 + (i % 2 ? '...' : '.'), r.san, r.mv.capture ? 'capture' : '', /#$/.test(r.san) ? 'mate' : /\+$/.test(r.san) ? 'check' : '']);
  s = r.state;
});
table(rows, ['Move', 'SAN', '', '']);
print(`${GAME.length} plies, ${caps} captures, ${checks} checks or mate.`);
```
