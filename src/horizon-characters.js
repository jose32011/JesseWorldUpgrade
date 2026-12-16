// The playable trainers in Pokémon Horizon. The lobby's character step shows
// this list when Pokémon Horizon is the selected game. The ids match the
// character styles inside the Horizon game bundle.
export const HORIZON_CHARACTERS = [
  {id: 'hero', name: 'Hero', role: 'Rising Volt Tracker'},
  {id: 'liko', name: 'Liko', role: 'Rising Volt Tacklers'},
  {id: 'roy', name: 'Roy', role: 'Rising Volt Tacklers'},
  {id: 'friede', name: 'Captain Friede', role: 'Rising Volt Tacklers'},
  {id: 'orla', name: 'Orla', role: 'Rising Volt Tacklers'},
  {id: 'mollie', name: 'Mollie', role: 'Rising Volt Tacklers'},
  {id: 'murdock', name: 'Murdock', role: 'Rising Volt Tacklers'},
];

const KEY = 'jesse-games-horizon-character-v1';

export function horizonCharacter(id) {
  return HORIZON_CHARACTERS.find(character => character.id === id) || HORIZON_CHARACTERS[0];
}

export function readHorizonCharacter() {
  try {
    return horizonCharacter(localStorage.getItem(KEY));
  } catch {
    return HORIZON_CHARACTERS[0];
  }
}

// Keep the lobby choice and the Horizon game bundle in sync.
export function saveHorizonCharacter(id) {
  const character = horizonCharacter(id);
  try {
    localStorage.setItem(KEY, character.id);
    localStorage.setItem('horizon-character', character.id);
    localStorage.setItem('horizon-name', character.name);
  } catch {}
  return character;
}
