// Pokémon Horizon has no preset playable trainers. The player always builds
// their own trainer, and the game bundle reads the same style object from
// localStorage and applies it to the player model.
export const HORIZON_CUSTOM_ID = 'custom';
export const HORIZON_CUSTOM_ROLE = 'Pokémon Horizon trainer';
export const HORIZON_CUSTOM_KEY = 'horizon-custom-character-v1';

export const HORIZON_OUTFITS = {
  jacket: 'Jacket',
  tee: 'T-shirt',
  vest: 'Vest',
  coat: 'Coat',
  overalls: 'Overalls',
  robe: 'Robe',
  hoodie: 'Hoodie',
};

export const HORIZON_HATS = {
  none: 'No hat',
  cap: 'Cap',
  brim: 'Brim hat',
  bucket: 'Bucket hat',
  straw: 'Straw hat',
  headband: 'Headband',
  beanie: 'Beanie',
};

export const HORIZON_FLAGS = {
  hairLong: 'Long hair',
  glasses: 'Glasses',
  backpack: 'Backpack',
  gloves: 'Gloves',
  pendant: 'Pendant',
  shorts: 'Shorts',
  belt: 'Belt',
  satchel: 'Satchel',
  sash: 'Sash',
};

export const HORIZON_COLORS = {
  skin: 'Skin',
  hair: 'Hair',
  top: 'Top',
  shirt: 'Shirt',
  pants: 'Trousers',
  shoe: 'Shoes',
  accent: 'Accent',
  hatColor: 'Hat',
};

export const DEFAULT_CUSTOM_STYLE = {
  height: 1.8,
  skin: '#f0c39b',
  hair: '#33241a',
  top: '#4a86c8',
  shirt: '#f2f0e6',
  pants: '#2f3f52',
  shoe: '#e0523f',
  accent: '#ffcb6b',
  hat: 'cap',
  hatColor: '#4a86c8',
  outfit: 'jacket',
  hairLong: false,
  glasses: false,
  backpack: true,
  packColor: '#c58b3f',
  gloves: false,
  glovesColor: '#20252c',
  pendant: false,
  shorts: false,
  belt: false,
  satchel: false,
  sash: false,
};

const HEX = /^#[0-9a-f]{6}$/i;
const STYLE_COLORS = ['skin', 'hair', 'top', 'shirt', 'pants', 'shoe', 'accent', 'hatColor', 'packColor', 'glovesColor'];
const STYLE_FLAGS = Object.keys(HORIZON_FLAGS);

// Keep only values the Horizon game can draw. Bad data falls back to the
// default style, so a broken save never stops the game from starting.
export function cleanHorizonCustom(value) {
  const style = {...DEFAULT_CUSTOM_STYLE};
  const source = value && typeof value.style === 'object' && value.style ? value.style : {};
  for (const key of STYLE_COLORS) {
    if (HEX.test(String(source[key] || ''))) style[key] = source[key];
  }
  if (Object.hasOwn(HORIZON_OUTFITS, source.outfit)) style.outfit = source.outfit;
  if (Object.hasOwn(HORIZON_HATS, source.hat)) style.hat = source.hat;
  for (const key of STYLE_FLAGS) {
    if (typeof source[key] === 'boolean') style[key] = source[key];
  }
  const height = Number(source.height);
  if (Number.isFinite(height)) style.height = Math.min(2.05, Math.max(1.55, height));
  const name = String(value && value.name || '').trim().slice(0, 16) || 'My Trainer';
  return {name, style};
}

export function readHorizonCustom() {
  try {
    const raw = JSON.parse(localStorage.getItem(HORIZON_CUSTOM_KEY) || 'null');
    return raw ? cleanHorizonCustom(raw) : null;
  } catch {
    return null;
  }
}

export function saveHorizonCustom(value) {
  const custom = cleanHorizonCustom(value);
  try {
    localStorage.setItem(HORIZON_CUSTOM_KEY, JSON.stringify(custom));
  } catch {}
  return custom;
}

const KEY = 'jesse-games-horizon-character-v1';

// Old saves may hold a preset id. They all map to the player's own trainer.
export function horizonCharacter() {
  const custom = readHorizonCustom();
  return {id: HORIZON_CUSTOM_ID, name: custom ? custom.name : 'My Trainer', role: HORIZON_CUSTOM_ROLE};
}

export function readHorizonCharacter() {
  return horizonCharacter();
}

// Keep the lobby choice and the Horizon game bundle in sync.
export function saveHorizonCharacter() {
  const character = horizonCharacter();
  try {
    localStorage.setItem(KEY, character.id);
    localStorage.setItem('horizon-character', character.id);
    localStorage.setItem('horizon-name', character.name);
  } catch {}
  return character;
}
