/* Playing a move, keeping only legal moves, and detecting check */
function make(s, mv) {
  const n = cloneS(s),
    b = n.b,
    p = b[mv.from];
  b[mv.to] = mv.promo ? (s.turn === 'w' ? mv.promo : mv.promo.toLowerCase()) : p;
  b[mv.from] = null;
  if (mv.ep) b[mv.to + (s.turn === 'w' ? -8 : 8)] = null;
  if (mv.castle) {
    const base = s.turn === 'w' ? 0 : 56;
    if (mv.castle === 'K') {
      b[base + 5] = b[base + 7];
      b[base + 7] = null;
    } else {
      b[base + 3] = b[base];
      b[base] = null;
    }
  }
  n.ep = mv.double ? (mv.from + mv.to) / 2 : -1;
  if (p === 'K') {
    n.castle.K = n.castle.Q = false;
  }
  if (p === 'k') {
    n.castle.k = n.castle.q = false;
  }
  for (const [sq, k] of [
    [0, 'Q'],
    [7, 'K'],
    [56, 'q'],
    [63, 'k'],
  ])
    if (mv.from === sq || mv.to === sq) n.castle[k] = false;
  n.turn = s.turn === 'w' ? 'b' : 'w';
  return n;
}
function legalMoves(s) {
  return pseudo(s).filter(mv => {
    const n = make(s, mv);
    const k = n.b.indexOf(s.turn === 'w' ? 'K' : 'k');
    return !attacked(n.b, k, n.turn);
  });
}
function inCheck(s) {
  const k = s.b.indexOf(s.turn === 'w' ? 'K' : 'k');
  return attacked(s.b, k, s.turn === 'w' ? 'b' : 'w');
}
