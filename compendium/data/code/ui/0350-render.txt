/* Redrawing everything */
function render() {
  if (varMode) {
    const v = variations[varMode.ply],
      st = v.states[varMode.idx];
    const mv = varMode.idx > 0 ? v.res[varMode.idx - 1].mv : null;
    renderBoard(st, mv ? mv.from : -1, mv ? mv.to : -1, true);
  } else {
    const mv = ply > 0 ? played[ply - 1].mv : null;
    renderBoard(positions[ply], mv ? mv.from : -1, mv ? mv.to : -1, false);
  }
  renderCoach();
  renderVar();
  renderList();
  document.getElementById('slider').value = ply;
  document.getElementById('bPrev').disabled = ply === 0 && !varMode;
  document.getElementById('bNext').disabled = ply === played.length && !varMode;
}
