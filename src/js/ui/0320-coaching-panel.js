/* The coaching panel for the current move */
function renderCoach() {
  const box = document.getElementById('coach');
  if (ply === 0) {
    box.innerHTML = `<div class="phase">Start</div><div class="movehead"><span class="mv">Starting position</span></div>
    <p class="comment">Step through the game with ▶ (or the arrow keys). Each move gets a quality rating, an explanation, and a note on what <b>White</b> and <b>Black</b> should be thinking. Where there was a better move, tap <b>“Show on board”</b> to play it out.</p>
    <p class="comment">The board is shown from Black's side (your side). Use ⇅ Flip to switch.</p>`;
    return;
  }
  const i = ply - 1,
    n = NOTES[i],
    q = Q[n.q],
    side = i % 2 === 0 ? 'White · Spryze713' : 'Black · jdparden';
  let phase = i < 24 ? 'Opening' : i < 40 ? 'Middlegame' : 'Endgame';
  let html = `<div class="phase">${phase} · move ${Math.floor(i / 2) + 1}</div>
  <div class="movehead"><span class="mv">${moveLabel(i, played[i].san)}${q.ann}</span>
  <span class="badge" style="background:${q.col}">${q.label}</span><span class="side">${side}</span></div>
  <p class="comment">${n.c}</p>
  <div class="view"><div><h4>⚪ White's view</h4>${n.w}</div><div><h4>⚫ Black's view</h4>${n.b}</div></div>`;
  if (n.alt) {
    const v = variations[i];
    const startPly = i;
    const lineTxt = v.res
      .map((r, k) => {
        const p = startPly + k;
        const num = Math.floor(p / 2) + 1;
        return (p % 2 === 0 ? num + '. ' : k === 0 ? num + '... ' : '') + r.san;
      })
      .join(' ');
    const better = ['inaccuracy', 'mistake', 'blunder'].includes(n.q) ? 'Better was' : 'Also possible';
    html += `<div class="altbox"><h3>💡 ${better}</h3><div class="line">${lineTxt}</div><div>${n.alt.why}</div>
      <div class="controls"><button class="primary" id="showAlt">Show on board</button></div></div>`;
  }
  box.innerHTML = html;
  const b = document.getElementById('showAlt');
  if (b) b.onclick = () => enterVar(i);
}
