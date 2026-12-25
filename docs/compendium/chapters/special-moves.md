---
title: Castling, en passant and promotion
summary: The three moves that don't follow a piece's ordinary pattern, and the position fields that make them work.
---
Three chess moves need more than the piece's ordinary pattern. Each uses one of the position's extra fields.

## Castling

The king can castle if [[pseudo]] finds all of these:

| Condition | Code |
|---|---|
| The king is on its home square (e1 or e8) | `i === base + 4` |
| That castling right hasn't been lost | `s.castle[ks]` / `s.castle[qs]` |
| The rook is on its corner | `b[base + 7] === R` / `b[base] === R` |
| The squares between are empty (two on the kingside, three on the queenside) | `!b[base + 5] && !b[base + 6]` |
| The king isn't in check, and doesn't cross or land on an attacked square | the [[attacked]] calls |

On the queenside the rook passes b1, which may be attacked; only the king's squares (d1, c1) must be safe. [[make]] moves the rook beside the king and **removes castling rights** when the king moves, or when anything moves from or to a rook's corner. That last part also covers a rook being captured on its corner.

## En passant

When a pawn makes its two-square first step, [[make]] records the square it skipped in `ep` (`(from + to) / 2`, halfway between). For the next move only, an enemy pawn may capture onto that square, and [[make]] removes the pawn that passed by, one rank behind the landing square. Every other move resets `ep` to `-1`.

## Promotion

A pawn move onto the last rank is listed four times, with `promo` set to `Q`, `R`, `B` and `N`. [[make]] puts the new piece on the square, in the mover's colour. In notation it's written `=Q` ([[sanBase]]), as in the better line 29...fxg1=Q+.

```try
id: special-moves
title: All three special moves in one position
kind: rules
show: pseudo
inputs: White to move = 0 | Black to move = 1
ideas: Put a black rook on f8 and see White's kingside castling disappear: f1 is attacked | Move White's king to f1 (then back), by setting `s.castle.K = s.castle.Q = false`, and both castlings go | Change `s.ep` to -1 and the en passant capture goes
---
const s = initialState();
s.b.fill(null);
const put = (sq, p) => (s.b[FILES.indexOf(sq[0]) + (sq[1] - 1) * 8] = p);
// White: king and both rooks at home, a pawn on e5 next to Black's d5, a pawn about to promote
put('e1', 'K'); put('a1', 'R'); put('h1', 'R'); put('e5', 'P'); put('b7', 'P');
// Black: king and rook at home, the d-pawn has just stepped d7-d5
put('e8', 'k'); put('h8', 'r'); put('d5', 'p');
s.turn = input ? 'b' : 'w';
s.castle = { K: true, Q: true, k: true, q: false };
s.ep = input ? -1 : 43; // d6: the square the black pawn skipped
const all = pseudo(s);
const kind = m => (m.castle ? 'castling' : m.ep ? 'en passant' : m.promo ? 'promotion' : '');
table(all.filter(kind).map(m => [kind(m), sanBase(m, all), sqName(m.from) + ' → ' + sqName(m.to)]), ['Special move', 'Notation', 'From → to']);
print(`${all.length} pseudo-legal moves in all, ${all.filter(kind).length} of them special.`);
```

With White to move: both castlings, the en passant capture exd6, and b8 promoting four ways. With Black to move, only Black's kingside castling: queenside isn't allowed (`q` is `false`), and there's no en passant square for Black.
