/* Buttons, slider, arrow keys and tabs */
function go(n) {
  exitVar();
  ply = Math.max(0, Math.min(played.length, n));
  render();
}
document.getElementById('bStart').onclick = () => go(0);
document.getElementById('bPrev').onclick = () => go(ply - 1);
document.getElementById('bNext').onclick = () => go(ply + 1);
document.getElementById('bEnd').onclick = () => go(played.length);
document.getElementById('bFlip').onclick = () => {
  flipped = !flipped;
  render();
};
document.getElementById('slider').oninput = e => go(+e.target.value);
document.getElementById('vPrev').onclick = () => {
  if (varMode && varMode.idx > 0) {
    varMode.idx--;
    render();
  }
};
document.getElementById('vNext').onclick = () => {
  if (varMode && varMode.idx < variations[varMode.ply].res.length) {
    varMode.idx++;
    render();
  }
};
document.getElementById('vExit').onclick = () => {
  exitVar();
  render();
};
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') {
    if (varMode) document.getElementById('vNext').click();
    else go(ply + 1);
  } else if (e.key === 'ArrowLeft') {
    if (varMode) document.getElementById('vPrev').click();
    else go(ply - 1);
  } else if (e.key === 'Escape' && varMode) {
    exitVar();
    render();
  }
});
const tabs = [
  ['tMoves', 'paneMoves'],
  ['tSummary', 'paneSummary'],
];
tabs.forEach(
  ([t, p]) =>
    (document.getElementById(t).onclick = () => {
      tabs.forEach(([t2, p2]) => {
        document.getElementById(t2).classList.toggle('on', t2 === t);
        document.getElementById(p2).classList.toggle('hidden', p2 !== p);
      });
    })
);
document.getElementById('legend').innerHTML = ['excellent', 'good', 'inaccuracy', 'mistake', 'blunder']
  .map(k => `<span class="badge" style="background:${Q[k].col}">${Q[k].label} ${Q[k].ann}</span>`)
  .join('');
