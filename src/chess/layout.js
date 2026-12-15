// Board geometry, shared by the board view and the piece library.
// Squares are two units wide, the same ratio as the JesseWorld chess garden,
// so the carved characters keep their size against the squares.
export const SQUARE = 2;

export const PIECE_HEIGHTS = {p: 1.65, r: 2.15, n: 2.6, b: 2.7, q: 2.9, k: 3.15};

// a1 sits at the near left corner. White plays from the near side.
export function squarePosition(square) {
  const file = square.charCodeAt(0) - 97;
  const rank = Number(square[1]) - 1;
  return {x: (file - 3.5) * SQUARE, y: 0, z: (3.5 - rank) * SQUARE};
}

export function pieceHeight(type) {
  return PIECE_HEIGHTS[type] || 2;
}
