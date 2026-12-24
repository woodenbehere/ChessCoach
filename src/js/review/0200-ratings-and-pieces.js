/* Rating scale, piece symbols and piece values */
const Q = {
  book: { label: 'Book', ann: '', col: 'var(--book)' },
  ok: { label: 'OK', ann: '', col: 'var(--book)' },
  good: { label: 'Good', ann: '!', col: 'var(--good)' },
  best: { label: 'Best', ann: '', col: 'var(--best)' },
  forced: { label: 'Forced', ann: '', col: 'var(--book)' },
  excellent: { label: 'Excellent', ann: '!!', col: 'var(--brill)' },
  inaccuracy: { label: 'Inaccuracy', ann: '?!', col: 'var(--inacc)' },
  mistake: { label: 'Mistake', ann: '?', col: 'var(--mistake)' },
  blunder: { label: 'Blunder', ann: '??', col: 'var(--blunder)' },
};
const GLYPH = { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟︎' };
const VAL = { P: 1, N: 3, B: 3, R: 5, Q: 9, K: 0 };
