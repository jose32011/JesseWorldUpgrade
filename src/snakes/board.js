// Which squares carry you up or pull you down. The links come from JesseWorld,
// so the picture on the table and the rules always agree.
import {LADDERS, LAST, SNAKES, square} from './links.js';

const UP = Object.fromEntries(LADDERS);
const DOWN = Object.fromEntries(SNAKES);

// The new square when a shortcut starts here, or null for a plain square.
export function shortcut(squareNumber) {
  if (UP[squareNumber]) return {square: UP[squareNumber], kind: 'ladder'};
  if (DOWN[squareNumber]) return {square: DOWN[squareNumber], kind: 'snake'};
  return null;
}

export {LAST, square};
