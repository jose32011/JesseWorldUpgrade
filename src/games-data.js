// The games the lobby offers. This is the game menu list, in this order:
// building and world games, board and card games, then action games.
export const GAME_GROUPS = [
  {
    id: 'world',
    title: 'Build and explore',
    games: [
      {id: 'jesse-craft', name: 'Jesse Craft', tag: 'Build', players: 'both', max: 8, accent: '#c8d8a3', icon: 'craft', blurb: 'Mine blocks, build a base and craft tools with your friends.'},
      {id: 'horizon', name: 'Pokémon Horizon', tag: 'World', players: 'both', max: 8, accent: '#b7e4ff', icon: 'world', blurb: 'Explore the horizon islands solo, or sail with friends in open rooms.'},
      {id: 'jesseworld', name: 'JesseWorld', tag: 'World', players: 'both', max: 8, accent: '#f4c97a', icon: 'ship', blurb: 'Sail, build and battle in the shared open world with your trainer.'},
    ],
  },
  {
    id: 'board',
    title: 'Board and card games',
    games: [
      {id: 'chess', name: 'Chess', tag: 'Board', players: 'both', max: 2, accent: '#e7d7b1', icon: 'crown', blurb: 'Play a friend or the island champion on the garden boards.'},
      {id: 'pokechess', name: 'Pokémon Chess', tag: 'Board', players: 'both', max: 2, accent: '#ffcb05', icon: 'crown', blurb: 'Normal chess rules with walking Pokémon pieces from PokéAPI.'},
      {id: 'uno', name: 'Pokémon UNO', tag: 'Cards', players: 'both', max: 4, accent: '#ffd166', icon: 'cards', blurb: 'Match colours and numbers. Call out when you hold one card.'},
      {id: 'snakes', name: 'Pokémon Snakes and Ladders', tag: 'Board', players: 'both', max: 4, accent: '#b8e986', icon: 'ladder', blurb: 'Climb the ladders and dodge the snakes to the last square.'},
      {id: 'yugioh', name: 'Yu-Gi-Oh!', tag: 'Cards', players: 'both', max: 2, accent: '#c9b3ff', icon: 'duel', blurb: 'Build a small deck and win the duel on the island table.'},
      {id: 'monopoly', name: 'Monopoly', tag: 'Board', players: 'both', max: 8, accent: '#f2b8c6', icon: 'dice', blurb: 'Play Harbour City. Buy streets, take rent and stay out of the red.'},
    ],
  },
  {
    id: 'action',
    title: 'Action games',
    games: [
      {id: 'racing', name: 'Racing', tag: 'Race', players: 'both', max: 6, accent: '#a9c8ff', icon: 'car', blurb: 'Race cars and boats around the island tracks.'},
      {id: 'mechfall', name: 'Mechfall', tag: 'Arena', players: 'both', max: 4, accent: '#a5f3d0', icon: 'mech', blurb: 'Fight waves solo or open an online arena for friends.'},
    ],
  },
];

export const GAMES = GAME_GROUPS.flatMap(group => group.games.map(game => ({...game, group: group.title})));

const CHOICE_KEY = 'jesse-games-choice-v1';

export function gameById(id) {
  return GAMES.find(game => game.id === id) || null;
}

export function readChoice() {
  try {
    const value = JSON.parse(localStorage.getItem(CHOICE_KEY) || 'null');
    if (!value || !gameById(value.gameId)) return null;
    return {
      gameId: value.gameId,
      mode: value.mode === 'online' ? 'online' : 'solo',
    };
  } catch {
    return null;
  }
}

export function saveChoice(gameId, mode) {
  try {
    localStorage.setItem(CHOICE_KEY, JSON.stringify({gameId, mode: mode === 'online' ? 'online' : 'solo'}));
    return true;
  } catch {
    return false;
  }
}

export function modesFor(game) {
  if (!game) return [];
  if (game.players === 'solo') return ['solo'];
  if (game.players === 'online') return ['online'];
  return ['solo', 'online'];
}

export const MODE_LABELS = {solo: 'Single player', online: 'Multiplayer'};
