// Pokémon UNO rules for one table. Seat 0 is the player, seats 1 to 3 are rivals.
import {COLORS, COLOR_NAMES, buildDeck, canPlay, cardLabel, isWild, shuffle} from './deck.js';

export function createGame(names) {
  const deck = shuffle(buildDeck());
  const hands = names.map(() => []);
  for (let round = 0; round < 7; round++) {
    for (const hand of hands) hand.push(deck.pop());
  }
  // The first card starts the game, so it is never a wild.
  let top = deck.pop();
  while (top && isWild(top)) {
    deck.unshift(top);
    top = deck.pop();
  }
  return {
    names: names.slice(),
    deck,
    discard: [top],
    hands,
    turn: 0,
    dir: 1,
    currentColor: top.color,
    phase: 'play',
    drawnId: null,
    over: null,
    log: [`The first card is ${COLOR_NAMES[top.color]} ${cardLabel(top.value)}.`],
  };
}

export function nextIndex(state, steps = 1) {
  const count = state.hands.length;
  return ((state.turn + state.dir * steps) % count + count) % count;
}

function advance(state, steps = 1) {
  state.turn = nextIndex(state, steps);
}

export function drawOne(state) {
  if (!state.deck.length) {
    const rest = state.discard.slice(0, -1);
    if (!rest.length) return null;
    state.deck = shuffle(rest);
    state.discard = state.discard.slice(-1);
  }
  return state.deck.pop() || null;
}

export function topCard(state) {
  return state.discard[state.discard.length - 1];
}

export function playCard(state, player, cardId, chosenColor) {
  if (state.over) return {ok: false, reason: 'The game is over.'};
  if (state.turn !== player) return {ok: false, reason: 'It is not your turn.'};
  const hand = state.hands[player];
  const index = hand.findIndex(card => card.id === cardId);
  if (index < 0) return {ok: false, reason: 'That card is not in your hand.'};
  const card = hand[index];
  if (!canPlay(card, topCard(state), state.currentColor)) {
    return {ok: false, reason: 'That card does not match the table.'};
  }

  const victim = nextIndex(state);
  hand.splice(index, 1);
  state.discard.push(card);
  const color = isWild(card) ? (COLORS.includes(chosenColor) ? chosenColor : COLORS[0]) : card.color;
  state.currentColor = color;
  state.phase = 'play';
  state.drawnId = null;
  state.log.unshift(`${state.names[player]} played ${isWild(card)
    ? `${cardLabel(card.value)} and chose ${COLOR_NAMES[color]}`
    : `${COLOR_NAMES[card.color]} ${cardLabel(card.value)}`}.`);

  if (!hand.length) {
    state.over = {winner: player};
    state.log.unshift(`${state.names[player]} wins the round!`);
    return {ok: true, card};
  }

  if (card.value === 'skip') {
    state.log.unshift(`${state.names[victim]} loses a turn.`);
    advance(state, 2);
  } else if (card.value === 'reverse') {
    state.dir *= -1;
    state.log.unshift('The turn order turns around.');
    advance(state, 1);
  } else if (card.value === 'draw2' || card.value === 'wild4') {
    const count = card.value === 'draw2' ? 2 : 4;
    const extra = [];
    for (let i = 0; i < count; i++) {
      const drawn = drawOne(state);
      if (drawn) extra.push(drawn);
    }
    state.hands[victim].push(...extra);
    state.log.unshift(`${state.names[victim]} draws ${count} and loses a turn.`);
    advance(state, 2);
  } else {
    advance(state, 1);
  }
  return {ok: true, card};
}

// Draw one card. If the card can be played the player may play it or pass.
export function drawTurn(state, player) {
  if (state.over) return {ok: false, reason: 'The game is over.'};
  if (state.turn !== player) return {ok: false, reason: 'It is not your turn.'};
  if (state.phase === 'afterDraw') return {ok: false, reason: 'Play the card you drew, or pass.'};

  const card = drawOne(state);
  if (!card) {
    state.log.unshift(`${state.names[player]} cannot draw. The turn passes.`);
    advance(state, 1);
    return {ok: true, card: null, pass: true};
  }
  state.hands[player].push(card);
  state.log.unshift(`${state.names[player]} draws a card.`);

  if (canPlay(card, topCard(state), state.currentColor)) {
    state.phase = 'afterDraw';
    state.drawnId = card.id;
    return {ok: true, card, playable: true};
  }
  state.log.unshift(`${state.names[player]} has no play and passes.`);
  advance(state, 1);
  return {ok: true, card, playable: false, pass: true};
}

export function passTurn(state, player) {
  if (state.over) return {ok: false, reason: 'The game is over.'};
  if (state.turn !== player) return {ok: false, reason: 'It is not your turn.'};
  if (state.phase !== 'afterDraw') return {ok: false, reason: 'You can only pass after a draw.'};
  state.log.unshift(`${state.names[player]} passes.`);
  state.phase = 'play';
  state.drawnId = null;
  advance(state, 1);
  return {ok: true};
}
