// The board links from JesseWorld's Snakes and Ladders island, so the 3D table
// and the rules use the same squares.
// Square 1 sits at the near right corner and square 100 at the far right corner.
// Each row runs the other way to the row below it.

export const LAST = 100;

// [bottom square, top square]
export const LADDERS = [
  [1, 38],
  [4, 14],
  [9, 31],
  [21, 42],
  [28, 84],
  [36, 44],
  [51, 67],
  [71, 91],
  [80, 100],
];

// [head square, tail square]
export const SNAKES = [
  [16, 6],
  [47, 26],
  [49, 11],
  [56, 53],
  [62, 19],
  [64, 60],
  [87, 24],
  [93, 73],
  [95, 75],
  [98, 78],
];

// The middle of a square on the board. The board is 21 units wide.
export function square(n) {
  const row = Math.floor((n - 1) / 10);
  const step = (n - 1) % 10;
  const col = row % 2 === 0 ? 9 - step : step;
  return {x: col * 2 - 9, z: 9 - row * 2};
}
