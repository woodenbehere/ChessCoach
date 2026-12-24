/* Drawing the board, highlights, check and the material count */
function renderBoard(state, hlFrom, hlTo, altMode) {
  const el = document.getElementById('board');
  el.innerHTML = '';
  const chk = inCheck(state) ? state.b.indexOf(state.turn === 'w' ? 'K' : 'k') : -1;
  for (let row = 0; row < 8; row++)
    for (let col = 0; col < 8; col++) {
      const r = flipped ? row : 7 - row,
        f = flipped ? 7 - col : col,
        i = r * 8 + f;
      const d = document.createElement('div');
      d.className = 'sq ' + ((r + f) % 2 === 0 ? 'd' : 'l');
      if (i === hlFrom || i === hlTo) d.classList.add(altMode ? 'ha' : 'hl');
      if (i === chk) d.classList.add('chk');
      const p = state.b[i];
      if (p) {
        const s = document.createElement('span');
        s.className = 'pc ' + colorOf(p);
        s.textContent = GLYPH[p.toUpperCase()];
        d.appendChild(s);
      }
      if (row === 7) {
        const c = document.createElement('span');
        c.className = 'coord f';
        c.textContent = FILES[f];
        d.appendChild(c);
      }
      if (col === 0) {
        const c = document.createElement('span');
        c.className = 'coord r';
        c.textContent = r + 1;
        d.appendChild(c);
      }
      el.appendChild(d);
    }
  // material
  let w = 0,
    b = 0;
  const capW = [],
    capB = [];
  const start = { P: 8, N: 2, B: 2, R: 2, Q: 1 };
  const cnt = {};
  for (const p of state.b) if (p) cnt[p] = (cnt[p] || 0) + 1;
  for (const t of 'QRBNP') {
    const wm = start[t] - (cnt[t] || 0),
      bm = start[t] - (cnt[t.toLowerCase()] || 0);
    for (let k = 0; k < bm; k++) capW.push(GLYPH[t]); // white has captured black pieces
    for (let k = 0; k < wm; k++) capB.push(GLYPH[t]);
    w += (cnt[t] || 0) * VAL[t];
    b += (cnt[t.toLowerCase()] || 0) * VAL[t];
  }
  const diff = w - b;
  const wLine = `<span><b>Spryze713</b> (White) · 735</span><span class="mat">${capW.join('')} ${diff > 0 ? '+' + diff : ''}</span>`;
  const bLine = `<span><b>jdparden</b> (Black) · 772</span><span class="mat">${capB.join('')} ${diff < 0 ? '+' + -diff : ''}</span>`;
  document.getElementById('topPlayer').innerHTML = flipped ? wLine : bLine;
  document.getElementById('botPlayer').innerHTML = flipped ? bLine : wLine;
}
