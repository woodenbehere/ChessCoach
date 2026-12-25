/* Replaying the game and the better lines into board positions */
// Build the game positions
const positions = [initialState()],
  played = [];
{
  let s = positions[0];
  for (const m of GAME) {
    const r = playSan(s, m);
    played.push(r);
    s = r.state;
    positions.push(s);
  }
}

// Build variations (from the position before each move)
const variations = NOTES.map((n, i) => {
  if (!n.alt) return null;
  const states = [positions[i]],
    res = [];
  let s = positions[i];
  for (const m of n.alt.line) {
    const r = playSan(s, m);
    res.push(r);
    s = r.state;
    states.push(s);
  }
  return { states, res };
});

function moveLabel(i, san) {
  // i = 0-based ply
  const num = Math.floor(i / 2) + 1;
  return i % 2 === 0 ? num + '. ' + san : num + '... ' + san;
}
