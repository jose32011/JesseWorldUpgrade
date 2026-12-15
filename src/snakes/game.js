// Pokémon Snakes and Ladders rules for one table.
// Seat 0 is the player, seats 1 to 3 are rivals. Everyone starts on square 1.
import {LAST, shortcut} from './board.js';

export const DICE_FACES = 6;

export function rollDie() {
  return 1 + Math.floor(Math.random() * DICE_FACES);
}

export function createGame(names) {
  return {
    names: names.slice(),
    positions: names.map(() => 1),
    turn: 0,
    dice: null,
    over: null,
    log: ['Everyone starts on square 1. Roll the dice to move.'],
  };
}

// Roll, move, then take a ladder or a snake. A roll past 100 still wins.
export function takeTurn(state, player, die = rollDie()) {
  if (state.over) return {ok: false, reason: 'The game is over.'};
  if (state.turn !== player) return {ok: false, reason: 'It is not your turn.'};

  const name = state.names[player];
  const from = state.positions[player];
  const finished = from + die >= LAST;
  const landing = finished ? LAST : from + die;

  state.dice = die;
  state.positions[player] = landing;
  state.log.unshift(finished
    ? `${name} rolls ${die} and reaches the top square!`
    : `${name} rolls ${die} and moves to square ${landing}.`);

  let jump = null;
  if (!finished) {
    const link = shortcut(landing);
    if (link) {
      jump = link.square;
      state.positions[player] = link.square;
      state.log.unshift(link.kind === 'ladder'
        ? `${name} climbs a ladder to square ${link.square}.`
        : `${name} slides down a snake to square ${link.square}.`);
    }
  }

  if (state.positions[player] === LAST) {
    state.over = {winner: player};
    state.log.unshift(`${name} wins the race!`);
    return {ok: true, die, from, landing, jump, to: LAST, over: state.over};
  }

  state.turn = (player + 1) % state.names.length;
  return {ok: true, die, from, landing, jump, to: state.positions[player]};
}
