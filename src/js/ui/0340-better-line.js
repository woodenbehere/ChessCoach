/* Exploring a better line on the board */
function enterVar(i) {
  varMode = { ply: i, idx: 1 };
  render();
}
function exitVar() {
  varMode = null;
}

function renderVar() {
  const bar = document.getElementById('varbar');
  if (!varMode) {
    bar.classList.remove('on');
    return;
  }
  bar.classList.add('on');
  const v = variations[varMode.ply],
    chips = document.getElementById('varChips');
  chips.innerHTML = '';
  v.res.forEach((r, k) => {
    const p = varMode.ply + k;
    const c = document.createElement('span');
    c.className = 'chip' + (varMode.idx === k + 1 ? ' cur' : '');
    c.textContent = moveLabel(p, r.san);
    c.onclick = () => {
      varMode.idx = k + 1;
      render();
    };
    chips.appendChild(c);
  });
  document.getElementById('varInfo').textContent = `instead of ${moveLabel(varMode.ply, played[varMode.ply].san)}`;
  document.getElementById('vPrev').disabled = varMode.idx <= 0;
  document.getElementById('vNext').disabled = varMode.idx >= v.res.length;
}
