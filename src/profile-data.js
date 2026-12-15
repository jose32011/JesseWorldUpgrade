// Appearance choices shared with the JesseWorld player profile, trimmed to the
// parts this lobby can show on the real rigged models.
export const MODELS = {
  charcoal: {label: 'Charcoal Adventurer', note: 'Hoodie, cargo trousers and gloves. Hair and cap can change.', height: 2.05},
  trail: {label: 'Red Trail Adventurer', note: 'Fixed red-and-black streetwear look.', height: 1.8},
};

export const HAIRSTYLES = {curly: 'Short curls', swept: 'Side-swept', none: 'No hair'};
export const CAPS = {none: 'No cap', red: 'Backward red cap'};
export const MODES = {
  adventure: {label: 'Adventure', note: 'Quests, creatures and collecting. Keep your gear on a knockout.'},
  creative: {label: 'Creative', note: 'Build freely and fly. Nothing can hurt you.'},
};

export const DEFAULT_LOOK = {
  avatar: 'charcoal',
  avatarHair: 'curly',
  avatarCap: 'none',
  outfitTop: '#ffffff',
  outfitBottom: '#ffffff',
};

const HEX = /^#[0-9a-f]{6}$/i;

export function cleanLook(value = {}) {
  const look = {...DEFAULT_LOOK};
  if (Object.hasOwn(MODELS, value?.avatar)) look.avatar = value.avatar;
  if (Object.hasOwn(HAIRSTYLES, value?.avatarHair)) look.avatarHair = value.avatarHair;
  if (Object.hasOwn(CAPS, value?.avatarCap)) look.avatarCap = value.avatarCap;
  for (const key of ['outfitTop', 'outfitBottom']) if (HEX.test(value?.[key] || '')) look[key] = value[key];
  return look;
}

export function cleanName(value, fallback = 'Trainer') {
  const name = String(value ?? '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 24);
  return name || fallback;
}

export function initials(name) {
  return cleanName(name, '?').trim().charAt(0).toUpperCase();
}
