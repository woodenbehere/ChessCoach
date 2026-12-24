/* Move notation (SAN): naming a move, and reading one back */
function sanBase(mv, all) {
  if (mv.castle) return mv.castle === 'K' ? 'O-O' : 'O-O-O';
  if (mv.piece === 'P') {
    let x = mv.capture ? FILES[mv.from % 8] + 'x' + sqName(mv.to) : sqName(mv.to);
    if (mv.promo) x += '=' + mv.promo;
    return x;
  }
  let x = mv.piece;
  const others = all.filter(o => o.piece === mv.piece && o.to === mv.to && o.from !== mv.from);
  if (others.length) {
    const sameF = others.some(o => o.from % 8 === mv.from % 8),
      sameR = others.some(o => o.from >> 3 === mv.from >> 3);
    if (!sameF) x += FILES[mv.from % 8];
    else if (!sameR) x += (mv.from >> 3) + 1;
    else x += sqName(mv.from);
  }
  if (mv.capture) x += 'x';
  return x + sqName(mv.to);
}
function playSan(s, str) {
  const clean = str.replace(/[+#!?]/g, '').replace(/0/g, 'O');
  const all = legalMoves(s);
  const mv = all.find(m => sanBase(m, all) === clean);
  if (!mv) throw new Error('Illegal or unknown move: ' + str);
  const n = make(s, mv);
  const chk = inCheck(n);
  const suffix = chk ? (legalMoves(n).length ? '+' : '#') : '';
  return { state: n, mv, san: sanBase(mv, all) + suffix };
}
/*ENGINE END*/
