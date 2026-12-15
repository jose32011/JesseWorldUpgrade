// The rivals play a simple strong card: hits first, wilds last.
import {COLORS, canPlay, isWild} from './deck.js';

function score(card, state) {
  if (isWild(card)) return card.value === 'wild4' ? 3 : 2;
  let base = card.value === 'draw2' ? 9 : card.value === 'skip' || card.value === 'reverse' ? 7 : 5;
  if (card.color === state.currentColor) base += 2;
  return base;
}

export function chooseCard(state, player) {
  const hand = state.hands[player];
  const top = state.discard[state.discard.length - 1];
  const options = hand.filter(card => canPlay(card, top, state.currentColor));
  if (!options.length) return null;
  return options.reduce((best, card) => (score(card, state) > score(best, state) ? card : best), options[0]);
}

// The rival picks the colour it holds the most of.
export function chooseColor(state, player) {
  const counts = Object.fromEntries(COLORS.map(color => [color, 0]));
  for (const card of state.hands[player]) {
    if (counts[card.color] !== undefined) counts[card.color] += 1;
  }
  return COLORS.reduce((best, color) => (counts[color] > counts[best] ? color : best), COLORS[0]);
}
