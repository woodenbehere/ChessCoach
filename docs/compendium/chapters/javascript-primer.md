---
title: A JavaScript primer, from this app
summary: The handful of JavaScript features the code leans on, each shown with a line from the app.
---
You don't need to know JavaScript well to follow this book. These are the features the app uses most, with real lines from it.

## Arrow functions

```js
const colorOf = p => (p ? (p === p.toUpperCase() ? 'w' : 'b') : null);
```

`p => …` is a short function: it takes `p` and returns what follows the arrow. `a ? b : c` means "if a then b, else c". So [[colorOf]] returns `'w'` for an uppercase piece letter, `'b'` for lowercase, and `null` for an empty square.

## Bit shifts for square numbers

```js
const sqName = i => FILES[i % 8] + ((i >> 3) + 1);
```

Squares are numbered 0 to 63. `i % 8` is the remainder after dividing by 8 (the file, 0 = a), and `i >> 3` shifts right by three bits, which is dividing by 8 and dropping the fraction (the rank, 0 = rank 1). [[sqName]] turns 12 into `e2`. See [[board-array|A position is a list of 64 squares]].

## Destructuring

```js
for (const [df, dr] of KN) {
```

[[KN]] is a list of pairs like `[1, 2]`. `const [df, dr]` unpacks each pair into two names (file step, rank step) as the loop goes.

## Spread and copies

```js
return { b: s.b.slice(), turn: s.turn, castle: { ...s.castle }, ep: s.ep };
```

`slice()` copies a list; `{ ...s.castle }` copies an object's fields. [[cloneS]] copies a position so a move can change the copy without touching the original. That's what lets the app keep all 59 positions of the game side by side.

## Filter, map, find

```js
return pseudo(s).filter(mv => { … });
```

`filter` keeps the items for which the function returns true; `map` turns each item into something else; `find` returns the first match. [[legalMoves]] is one `filter`, and [[playSan]] is one `find`.

## Template strings

```js
`<span class="badge" style="background:${q.col}">${q.label}</span>`
```

Back-quoted strings can hold `${…}`, which is replaced by the value inside. The coaching panel and move list are built this way and put on the page with `innerHTML`.

## One shared scope

Every file's top-level names are visible to every other file (see [[code-layout|How the code is laid out]]). `let ply = 0` in [[ui/0300-view-state.js]] is read and changed by the buttons in [[app/0400-controls.js]].
