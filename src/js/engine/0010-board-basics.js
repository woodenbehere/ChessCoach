/* Board basics: square names, move directions, the starting position */
/*ENGINE START*/
const FILES = 'abcdefgh';
const KN = [
  [1, 2],
  [2, 1],
  [-1, 2],
  [-2, 1],
  [1, -2],
  [2, -1],
  [-1, -2],
  [-2, -1],
];
const KG = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];
const DI = [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ],
  OR = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
const colorOf = p => (p ? (p === p.toUpperCase() ? 'w' : 'b') : null);
const sqName = i => FILES[i % 8] + ((i >> 3) + 1);
function initialState() {
  const b = Array(64).fill(null);
  const back = 'RNBQKBNR';
  for (let f = 0; f < 8; f++) {
    b[f] = back[f];
    b[8 + f] = 'P';
    b[48 + f] = 'p';
    b[56 + f] = back[f].toLowerCase();
  }
  return { b, turn: 'w', castle: { K: true, Q: true, k: true, q: true }, ep: -1 };
}
function cloneS(s) {
  return { b: s.b.slice(), turn: s.turn, castle: { ...s.castle }, ep: s.ep };
}
