// Pokémon UNO deck: 108 cards — four colours, numbers, action cards and wilds.
export const COLORS = ['red', 'yellow', 'green', 'blue'];

export const COLOR_NAMES = {red: 'Red', yellow: 'Yellow', green: 'Green', blue: 'Blue', wild: 'Wild'};

const ACTIONS = ['skip', 'reverse', 'draw2'];

export function cardLabel(value) {
  return ({skip: 'Skip', reverse: 'Reverse', draw2: 'Draw two', wild: 'Wild', wild4: 'Wild draw four'})[value] || value;
}

// Short text drawn on the card face.
export function cardShort(value) {
  return ({skip: '⊘', reverse: '⇄', draw2: '+2', wild4: '+4'})[value] || value;
}

export function isWild(card) {
  return Boolean(card) && card.color === 'wild';
}

export function buildDeck() {
  const deck = [];
  let id = 0;
  for (const color of COLORS) {
    deck.push({id: id++, color, value: '0'});
    for (let n = 1; n <= 9; n++) {
      deck.push({id: id++, color, value: String(n)});
      deck.push({id: id++, color, value: String(n)});
    }
    for (const action of ACTIONS) {
      deck.push({id: id++, color, value: action});
      deck.push({id: id++, color, value: action});
    }
  }
  for (let i = 0; i < 4; i++) {
    deck.push({id: id++, color: 'wild', value: 'wild'});
    deck.push({id: id++, color: 'wild', value: 'wild4'});
  }
  return deck;
}

export function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// A card may go on the pile when it is a wild, or it matches the colour in
// play, or it matches the number or action on the top card.
export function canPlay(card, top, currentColor) {
  if (!card || !top) return false;
  if (isWild(card)) return true;
  return card.color === currentColor || card.value === top.value;
}
