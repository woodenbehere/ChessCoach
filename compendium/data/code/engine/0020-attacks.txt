/* Is a square attacked? Used for check and castling */
function attacked(b, t, by) {
  const tf = t % 8,
    tr = t >> 3;
  const pawn = by === 'w' ? 'P' : 'p',
    d = by === 'w' ? 1 : -1;
  for (const df of [-1, 1]) {
    const f = tf + df,
      r = tr - d;
    if (f >= 0 && f < 8 && r >= 0 && r < 8 && b[r * 8 + f] === pawn) return true;
  }
  const N = by === 'w' ? 'N' : 'n',
    K = by === 'w' ? 'K' : 'k',
    B = by === 'w' ? 'B' : 'b',
    R = by === 'w' ? 'R' : 'r',
    Q = by === 'w' ? 'Q' : 'q';
  for (const [df, dr] of KN) {
    const f = tf + df,
      r = tr + dr;
    if (f >= 0 && f < 8 && r >= 0 && r < 8 && b[r * 8 + f] === N) return true;
  }
  for (const [df, dr] of KG) {
    const f = tf + df,
      r = tr + dr;
    if (f >= 0 && f < 8 && r >= 0 && r < 8 && b[r * 8 + f] === K) return true;
  }
  for (const [dirs, pcs] of [
    [DI, [B, Q]],
    [OR, [R, Q]],
  ]) {
    for (const [df, dr] of dirs) {
      let f = tf + df,
        r = tr + dr;
      while (f >= 0 && f < 8 && r >= 0 && r < 8) {
        const p = b[r * 8 + f];
        if (p) {
          if (pcs.includes(p)) return true;
          break;
        }
        f += df;
        r += dr;
      }
    }
  }
  return false;
}
