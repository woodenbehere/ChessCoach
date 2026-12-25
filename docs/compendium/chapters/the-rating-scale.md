---
title: The rating scale
summary: The nine ratings a move can get, their marks and colours, and how often each side earned them.
shots: 390-dark-2-move-12
---
Every move's note has a rating, `q`, which is a key into [[Q]]. Each rating has a label for the badge, an annotation mark for the move list, and a colour from the stylesheet.

| Key | Badge | Mark | Colour | Used for |
|---|---|---|---|---|
| `book` | Book | | grey | standard opening moves |
| `ok` | OK | | grey | reasonable, nothing special |
| `best` | Best | | green | the right move, often a natural capture |
| `forced` | Forced | | grey | the only sensible move |
| `good` | Good | `!` | light green | a strong, purposeful move |
| `excellent` | Excellent | `!!` | teal | a standout move (the mating sequence) |
| `inaccuracy` | Inaccuracy | `?!` | yellow | a weaker choice, little harm done |
| `mistake` | Mistake | `?` | orange | a real loss of position or time |
| `blunder` | Blunder | `??` | red | loses material or the game |

The marks are the standard chess annotation symbols. The colours (`--good`, `--inacc`, …) are defined at the top of [[src/css/0010-base.css]].

Three things depend on the rating:

- the **badge** and **mark** in the coaching panel and move list,
- whether a better line is introduced as **Better was** (inaccuracy, mistake, blunder) or **Also possible** (anything else),
- whether the move list shows 💡 (only for those three).

!shot 390-dark-2-move-12 | 12...axb5?? with its Blunder badge.

The ratings are hand-judged coaching, not an engine's evaluation, and the app says so under the panel.

```try
id: rating-tally
title: How each side's moves were rated
kind: rules
show: Q
ideas: Give `ok` a mark of its own: change `ann: ''` to `ann: '·'` and see the column fill in | Add a percentage column: divide by 29 | Count only the moves after move 20: skip `i < 40`
---
const keys = Object.keys(Q), count = { w: {}, b: {} };
NOTES.forEach((n, i) => {
  const side = i % 2 ? 'b' : 'w';
  count[side][n.q] = (count[side][n.q] || 0) + 1;
});
table(keys.map(k => [Q[k].label, Q[k].ann, count.w[k] || 0, count.b[k] || 0]), ['Rating', 'Mark', 'White (Spryze713)', 'Black (jdparden)']);
```

Black had 12 Good and 3 Excellent moves to White's 3 and none; White had 3 blunders and 4 mistakes to Black's 1 and 1.
