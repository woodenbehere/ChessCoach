/* Where the viewer is: current move, board flip, better-line mode */
let ply = 0,
  flipped = true,
  varMode = null; // varMode: {ply, idx}
