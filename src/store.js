import {cleanLook, cleanName} from './profile-data.js';
import {isAccessBlocked, showAccessDenied} from './access.js';

// Trainers (characters), their JesseWorld save and their Pokémon live in the
// JesseWorld database. The lobby reads the shared player list from the profile
// API and writes every change back to it.
const ACTIVE_KEY = 'jesse-games-active-trainer-v1';
const IDENTITY_KEY = 'jesse-games-identity-v1';

const BASE_APPEARANCE = {
  avatar: 'charcoal', avatarHair: 'curly', avatarCap: 'none',
  outfitTop: '#ffffff', outfitBottom: '#ffffff',
  gender: 'male', skin: '#b98b69', hair: '#402c24', shirt: '#c96b48',
  pants: '#345b60', outfit: 'cargo', accessory: 'none', hairstyle: 'auto', jacket: 'hoodie',
};

let trainers = [];
let activeId = readActive();
let error = '';

function readActive() {
  try { return localStorage.getItem(ACTIVE_KEY) || null; } catch { return null; }
}

function writeActive() {
  try {
    if (activeId) localStorage.setItem(ACTIVE_KEY, activeId);
    else localStorage.removeItem(ACTIVE_KEY);
  } catch {}
}

async function api(path, {method = 'GET', token, body} = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers['X-Player-Library'] = token;
  let response;
  try {
    response = await fetch('/api/profiles' + path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw Error('The game server is not reachable. Start the JesseWorld server and try again.');
  }
  if (isAccessBlocked(response.status)) {
    showAccessDenied();
    throw Error('Access is restricted in your region.');
  }
  let data;
  try { data = await response.json(); } catch { throw Error('Player storage is unavailable. Check the /api/profiles route.'); }
  if (!response.ok) throw Error(data?.error || 'Player storage request failed.');
  return data;
}

// The lobby shows a small look (rig, hair, cap, two colours). The database
// appearance has more fields; keep the rest when a trainer is edited.
export function lookFromAppearance(appearance) {
  return cleanLook({
    avatar: appearance?.avatar === 'classic' ? 'trail' : 'charcoal',
    avatarHair: appearance?.avatarHair,
    avatarCap: appearance?.avatarCap,
    outfitTop: appearance?.outfitTop,
    outfitBottom: appearance?.outfitBottom,
  });
}

export function appearanceFromLook(look, base = {}) {
  const clean = cleanLook(look);
  return {
    ...BASE_APPEARANCE,
    ...(base && typeof base === 'object' ? base : {}),
    avatar: clean.avatar === 'trail' ? 'classic' : 'charcoal',
    avatarHair: clean.avatarHair,
    avatarCap: clean.avatarCap,
    outfitTop: clean.outfitTop,
    outfitBottom: clean.outfitBottom,
  };
}

function toTrainer(profile) {
  return {
    id: profile.id,
    name: cleanName(profile.name),
    look: lookFromAppearance(profile.appearance),
    level: Number.isFinite(profile.level) ? profile.level : 1,
    pokemonCount: Number.isFinite(profile.pokemonCount) ? profile.pokemonCount : 0,
    credits: Number.isFinite(profile.credits) ? profile.credits : 0,
    gameMode: profile.gameMode || null,
    hasSoloWorld: Boolean(profile.hasSoloWorld),
    updatedAt: profile.updatedAt || null,
  };
}

export async function loadTrainers() {
  try {
    const data = await api('/shared');
    trainers = (Array.isArray(data?.profiles) ? data.profiles : []).map(toTrainer);
    error = '';
  } catch (err) {
    error = err.message || 'Could not load JesseWorld players.';
  }
  if (!trainers.some(trainer => trainer.id === activeId)) activeId = trainers[0]?.id || null;
  writeActive();
  return trainers;
}

export function trainersError() {
  return error;
}

export function listTrainers() {
  return trainers;
}

export function activeTrainer() {
  return trainers.find(trainer => trainer.id === activeId) || trainers[0] || null;
}

export function setActiveTrainer(id) {
  if (!trainers.some(trainer => trainer.id === id)) return;
  activeId = id;
  writeActive();
}

export async function saveTrainer({id, name, look}) {
  const clean = cleanName(name);
  if (id) {
    const existing = trainers.find(trainer => trainer.id === id);
    if (!existing) throw Error('Trainer not found in the database.');
    const selection = await api(`/${id}/select`, {method: 'POST'});
    const appearance = appearanceFromLook(look, selection.profile?.appearance);
    const saved = await api(`/${id}`, {
      method: 'PUT',
      token: selection.accessToken,
      body: {
        name: clean,
        snapshot: selection.profile?.snapshot || {},
        appearance,
        soloWorld: selection.profile?.soloWorld || {},
      },
    });
    await loadTrainers();
    const updated = trainers.find(trainer => trainer.id === id) || toTrainer({id, name: saved.name, appearance});
    activeId = updated.id;
    writeActive();
    return updated;
  }
  const data = await api('', {
    method: 'POST',
    token: identityToken(),
    body: {name: clean, appearance: appearanceFromLook(look)},
  });
  await loadTrainers();
  const created = trainers.find(trainer => trainer.id === data.id) || toTrainer(data);
  if (!trainers.some(trainer => trainer.id === created.id)) trainers.unshift(created);
  activeId = created.id;
  writeActive();
  return created;
}

export async function removeTrainer(id) {
  const selection = await api(`/${id}/select`, {method: 'POST'});
  await api(`/${id}`, {method: 'DELETE', token: selection.accessToken});
  trainers = trainers.filter(trainer => trainer.id !== id);
  if (activeId === id) activeId = trainers[0]?.id || null;
  writeActive();
}

// One stable identity token per browser, sent when the lobby connects to the
// game server. The server expects 64 lowercase hex characters.
export function identityToken() {
  let token = '';
  try { token = localStorage.getItem(IDENTITY_KEY) || ''; } catch {}
  if (!/^[a-f0-9]{64}$/.test(token)) {
    token = Array.from(crypto.getRandomValues(new Uint8Array(32)), b => b.toString(16).padStart(2, '0')).join('');
    try { localStorage.setItem(IDENTITY_KEY, token); } catch {}
  }
  return token;
}
