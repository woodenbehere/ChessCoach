/* Every move each piece could make (before the check test) */
function pseudo(s) {
  const m = [],
    b = s.b,
    me = s.turn,
    opp = me === 'w' ? 'b' : 'w';
  for (let i = 0; i < 64; i++) {
    const p = b[i];
    if (!p || colorOf(p) !== me) continue;
    const f = i % 8,
      r = i >> 3,
      t = p.toUpperCase();
    const add = (to, ex = {}) => m.push(Object.assign({ from: i, to, piece: t, capture: !!b[to] }, ex));
    if (t === 'P') {
      const d = me === 'w' ? 1 : -1,
        start = me === 'w' ? 1 : 6,
        last = me === 'w' ? 7 : 0,
        r1 = r + d;
      const pp = (to, ex) => {
        if (to >> 3 === last) {
          for (const q of 'QRBN') add(to, Object.assign({}, ex, { promo: q }));
        } else add(to, ex);
      };
      if (r1 >= 0 && r1 < 8 && !b[r1 * 8 + f]) {
        pp(r1 * 8 + f, {});
        const r2 = r + 2 * d;
        if (r === start && !b[r2 * 8 + f]) add(r2 * 8 + f, { double: true });
      }
      for (const df of [-1, 1]) {
        const ff = f + df;
        if (ff < 0 || ff > 7 || r1 < 0 || r1 > 7) continue;
        const to = r1 * 8 + ff;
        if (b[to] && colorOf(b[to]) === opp) pp(to, {});
        else if (to === s.ep) add(to, { ep: true, capture: true });
      }
    } else if (t === 'N' || t === 'K') {
      for (const [df, dr] of t === 'N' ? KN : KG) {
        const ff = f + df,
          rr = r + dr;
        if (ff < 0 || ff > 7 || rr < 0 || rr > 7) continue;
        const to = rr * 8 + ff;
        if (!b[to] || colorOf(b[to]) === opp) add(to);
      }
      if (t === 'K') {
        const base = me === 'w' ? 0 : 56,
          ks = me === 'w' ? 'K' : 'k',
          qs = me === 'w' ? 'Q' : 'q',
          R = me === 'w' ? 'R' : 'r';
        if (i === base + 4 && !attacked(b, base + 4, opp)) {
          if (
            s.castle[ks] &&
            b[base + 7] === R &&
            !b[base + 5] &&
            !b[base + 6] &&
            !attacked(b, base + 5, opp) &&
            !attacked(b, base + 6, opp)
          )
            add(base + 6, { castle: 'K' });
          if (
            s.castle[qs] &&
            b[base] === R &&
            !b[base + 1] &&
            !b[base + 2] &&
            !b[base + 3] &&
            !attacked(b, base + 3, opp) &&
            !attacked(b, base + 2, opp)
          )
            add(base + 2, { castle: 'Q' });
        }
      }
    } else {
      const dirs = t === 'B' ? DI : t === 'R' ? OR : DI.concat(OR);
      for (const [df, dr] of dirs) {
        let ff = f + df,
          rr = r + dr;
        while (ff >= 0 && ff < 8 && rr >= 0 && rr < 8) {
          const to = rr * 8 + ff;
          if (b[to]) {
            if (colorOf(b[to]) === opp) add(to);
            break;
          }
          add(to);
          ff += df;
          rr += dr;
        }
      }
    }
  }
  return m;
}
