/* The clickable move list */
function renderList() {
  const el = document.getElementById('movelist');
  el.innerHTML = '';
  for (let i = 0; i < played.length; i += 2) {
    const n = document.createElement('div');
    n.className = 'n';
    n.textContent = i / 2 + 1 + '.';
    el.appendChild(n);
    for (const j of [i, i + 1]) {
      const d = document.createElement('div');
      if (j < played.length) {
        const q = Q[NOTES[j].q];
        d.className = 'm' + (ply === j + 1 ? ' cur' : '');
        d.innerHTML = `<span>${played[j].san}<span class="ann" style="color:${q.col}">${q.ann}</span></span>${NOTES[j].alt && ['inaccuracy', 'mistake', 'blunder'].includes(NOTES[j].q) ? '<span title="Better move available" style="color:var(--alt)">💡</span>' : ''}`;
        d.onclick = () => {
          exitVar();
          ply = j + 1;
          render();
        };
      }
      el.appendChild(d);
    }
  }
  const cur = el.querySelector('.cur');
  if (cur) {
    const t = cur.offsetTop - el.offsetTop;
    if (t < el.scrollTop || t + cur.offsetHeight > el.scrollTop + el.clientHeight)
      el.scrollTop = t - el.clientHeight / 2;
  }
}
