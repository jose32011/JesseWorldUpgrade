import * as THREE from './vendor/three.module.min.js';

/* =========================================================
   JESSE MECHFALL — 3D third-person mech survival shooter
   Built with Three.js. No build step.
   ========================================================= */

const $ = (id) => document.getElementById(id);

const canvas = $('game');
const shell = $('game-shell');
const hud = $('hud');
const menuEl = $('menu');
const pauseEl = $('pause');
const overEl = $('over');

const TAU = Math.PI * 2;
const HALF_PI = Math.PI / 2;
const ARENA_R = 31;            // playable radius on the arena floor
const PLATFORM_R = ARENA_R + 3.5; // concrete platform radius (playable floor + rim)
const DASH_TIME = 0.17;
const DASH_COOLDOWN = 1.5;
const DASH_SPEED = 27;
// Electric barrier: a dome around the mech that stops every enemy shot and contact hit.
// It stays up for 30 s, then needs 30 s to recharge.
const BARRIER_TIME = 30;
const BARRIER_CD = 30;
const BARRIER_R = 2.7;
// Sprint, like Mech Arena: push the left stick to its edge (or hold Shift) while moving
// forward. +15% speed for up to 3 s, then a 10 s cooldown.
const SPRINT_TIME = 3;
const SPRINT_CD = 10;
const SPRINT_MUL = 1.15;
const SPRINT_CHARGE = 0.3;
const COMBO_TIME = 3.2;
const COMBO_MAX = 8;
const SWORD_SWING = 0.34;

const STATE = { MENU: 'menu', PLAYING: 'playing', PAUSED: 'paused', OVER: 'over' };

/* ---------------- Palettes ---------------- */
/* ---------------- Bot customization ---------------- */
// The player picks paint, accent, glow and a hull ID. The choice is saved and
// used for the player bot in every run.
const BOT_PAINTS = [
  { id: 'vanguard', name: 'VANGUARD', base: 0x6c925e, dark: 0x364733, light: 0xb2c392 },
  { id: 'crimson', name: 'CRIMSON', base: 0xa63a2c, dark: 0x3f1a16, light: 0xd98a76 },
  { id: 'desert', name: 'DESERT', base: 0xc09a5a, dark: 0x57452a, light: 0xe6cf9e },
  { id: 'arctic', name: 'ARCTIC', base: 0xb9c7d2, dark: 0x4a5866, light: 0xe9f1f6 },
  { id: 'night', name: 'NIGHT OPS', base: 0x3e4a63, dark: 0x1b2030, light: 0x8d9bb8 },
  { id: 'royal', name: 'ROYAL', base: 0x6a4a8c, dark: 0x2c1e3e, light: 0xb697d6 },
  { id: 'obsidian', name: 'OBSIDIAN', base: 0x3c3e42, dark: 0x16171a, light: 0x8c9096 }
];
const BOT_ACCENTS = [
  { id: 'amber', name: 'AMBER', hex: 0xe07a1c },
  { id: 'red', name: 'RED', hex: 0xd6362a },
  { id: 'cyan', name: 'CYAN', hex: 0x1fa6b4 },
  { id: 'gold', name: 'GOLD', hex: 0xd4b23a },
  { id: 'violet', name: 'VIOLET', hex: 0x8a5cd6 },
  { id: 'steel', name: 'STEEL', hex: 0xcfd6dc }
];
const BOT_GLOWS = [
  { id: 'ice', name: 'ICE', hex: 0x7df6ff },
  { id: 'sun', name: 'SUN', hex: 0xffa22e },
  { id: 'toxic', name: 'TOXIC', hex: 0xa8ff38 },
  { id: 'crimson', name: 'CRIMSON', hex: 0xff3b3b },
  { id: 'violet', name: 'VIOLET', hex: 0xb07cff },
  { id: 'white', name: 'WHITE', hex: 0xeaf6ff }
];
const BOT_IDS = ['07', '12', '21', '88', 'X-9', 'K-4'];
// Cosmetic part choices for the player bot.
const BOT_PARTS = {
  head: [{ id: 'visor', name: 'VISOR' }, { id: 'cyclops', name: 'CYCLOPS' }, { id: 'command', name: 'COMMAND' }],
  body: [{ id: 'vanguard', name: 'VANGUARD' }, { id: 'bulwark', name: 'BULWARK' }, { id: 'raider', name: 'RAIDER' }],
  arms: [{ id: 'standard', name: 'STANDARD' }, { id: 'heavy', name: 'HEAVY' }, { id: 'blade', name: 'BLADE' }],
  legs: [{ id: 'standard', name: 'STANDARD' }, { id: 'tank', name: 'TANK' }, { id: 'strider', name: 'STRIDER' }],
  shield: [{ id: 'none', name: 'NONE' }, { id: 'buckler', name: 'BUCKLER' }, { id: 'tower', name: 'TOWER' }, { id: 'aegis', name: 'AEGIS' }],
  kit: [{ id: 'stock', name: 'STOCK' }, { id: 'siege', name: 'SIEGE' }, { id: 'proto', name: 'PROTO' }],
  wings: [{ id: 'none', name: 'NONE' }, { id: 'jet', name: 'JET WINGS' }, { id: 'heavy', name: 'HEAVY WINGS' }]
};
const BOT_DEFAULT = { paint: 'vanguard', accent: 'amber', glow: 'ice', id: '07', head: 'visor', body: 'vanguard', arms: 'standard', legs: 'standard', shield: 'none', kit: 'stock', wings: 'none' };
// Shield parts are real barriers: they stop enemy shots that come at the front of the bot.
// Value = block arc in radians on each side of the facing line. 0 = no shield.
const SHIELD_BLOCK = { none: 0, buckler: 0.55, tower: 0.9, aegis: 1.2 };
const botData = Object.assign({}, BOT_DEFAULT);
try {
  const saved = JSON.parse(localStorage.getItem('rba-bot') || 'null');
  if (saved) {
    if (BOT_PAINTS.some((p) => p.id === saved.paint)) botData.paint = saved.paint;
    if (BOT_ACCENTS.some((p) => p.id === saved.accent)) botData.accent = saved.accent;
    if (BOT_GLOWS.some((p) => p.id === saved.glow)) botData.glow = saved.glow;
    if (BOT_IDS.includes(saved.id)) botData.id = saved.id;
    for (const k of Object.keys(BOT_PARTS)) if (BOT_PARTS[k].some((p) => p.id === saved[k])) botData[k] = saved[k];
  }
} catch (err) { /* ignore */ }
function playerParts() { return { head: botData.head, body: botData.body, arms: botData.arms, legs: botData.legs, shield: botData.shield, kit: botData.kit, wings: botData.wings }; }
function saveBot() { try { localStorage.setItem('rba-bot', JSON.stringify(botData)); } catch (err) { /* ignore */ } markSaveDirty(); }
function botPaint() { return BOT_PAINTS.find((p) => p.id === botData.paint) || BOT_PAINTS[0]; }
function playerPalette() {
  const p = botPaint();
  const a = BOT_ACCENTS.find((x) => x.id === botData.accent) || BOT_ACCENTS[0];
  const g = BOT_GLOWS.find((x) => x.id === botData.glow) || BOT_GLOWS[0];
  return { base: p.base, dark: p.dark, light: p.light, accent: a.hex, glow: g.hex };
}
function hexCss(n) { return '#' + n.toString(16).padStart(6, '0'); }
const PAL_PLAYER = playerPalette();
const PAL_SCOUT  = { base: 0xa2442e, dark: 0x3d1e17, light: 0xd68561, accent: 0xf0b24a, glow: 0xff5b3a };
const PAL_GUNNER = { base: 0xb98636, dark: 0x4a321b, light: 0xe2b86e, accent: 0x2f8a93, glow: 0xffb13b };
const PAL_BRUTE  = { base: 0x74423a, dark: 0x2e1815, light: 0xb28168, accent: 0x8a9666, glow: 0xff4b36 };

const ENEMY_TYPES = {
  scout: {
    title: 'RAIDER', hp: 38, hpGrow: 7, speed: 7.0, speedGrow: 0.16, speedCap: 9.4,
    r: 0.95, hitR: 1.35, centerY: 1.55, score: 50, scale: 0.82, bulk: 0.9, pal: PAL_SCOUT
  },
  gunner: {
    title: 'STRIKER', hp: 76, hpGrow: 11, speed: 4.0, speedGrow: 0.08, speedCap: 5.7,
    r: 1.1, hitR: 1.5, centerY: 1.85, score: 100, scale: 0.98, bulk: 1.0, pal: PAL_GUNNER
  },
  brute: {
    title: 'JUGGERNAUT', hp: 235, hpGrow: 30, speed: 2.4, speedGrow: 0.05, speedCap: 3.5,
    r: 1.5, hitR: 1.9, centerY: 2.3, score: 250, scale: 1.24, bulk: 1.16, pal: PAL_BRUTE
  }
};

// Cosmetic parts for each enemy type (same part system as the player bot).
const ENEMY_PARTS = {
  scout: { head: 'cyclops', body: 'raider', arms: 'standard', legs: 'strider', shield: 'none', kit: 'stock' },
  gunner: { head: 'visor', body: 'vanguard', arms: 'heavy', legs: 'standard', shield: 'buckler', kit: 'siege' },
  brute: { head: 'command', body: 'bulwark', arms: 'heavy', legs: 'tank', shield: 'tower', kit: 'proto' }
};

/* ---------------- Weapons ---------------- */
// Every bot carries one of these weapons. Kills earn weapon XP; each MK level adds damage and fire rate.
const WEAPON_ORDER = ['pulse', 'scatter', 'rail', 'arc', 'minigun', 'rocket', 'laser', 'sword'];
const WEAPONS = {
  pulse: {
    name: 'PULSE RIFLE', dmg: 11, interval: 0.13, odInterval: 0.085, speed: 36, pellets: 1, spread: 0.012,
    bulletR: 0.3, bulletLife: 2.4, color: 0x7df6ff, glow: 0x35dcff, core: 0xc4fbff, flash: 1.25, shake: 1.2
  },
  scatter: {
    name: 'SCATTER CANNON', dmg: 8.5, interval: 0.44, odInterval: 0.3, speed: 31, pellets: 5, spread: 0.17,
    bulletR: 0.24, bulletLife: 0.6, color: 0xffb347, glow: 0xff7a1f, core: 0xfff0c4, flash: 2.0, shake: 3.2
  },
  rail: {
    name: 'RAIL LANCE', dmg: 44, interval: 0.72, odInterval: 0.52, speed: 82, pellets: 1, spread: 0.003,
    bulletR: 0.36, bulletLife: 1.25, color: 0xc39bff, glow: 0x8b5cff, core: 0xf4e9ff, flash: 2.2, shake: 3.6, pierce: true
  },
  arc: {
    name: 'ARC REPEATER', dmg: 5.6, interval: 0.066, odInterval: 0.048, speed: 41, pellets: 1, spread: 0.042,
    bulletR: 0.2, bulletLife: 1.4, color: 0xd8ff5c, glow: 0x9dff2e, core: 0xf8ffd6, flash: 0.95, shake: 0.8
  },
  minigun: {
    name: 'MINIGUN', dmg: 4.4, interval: 0.045, odInterval: 0.034, speed: 48, pellets: 1, spread: 0.05,
    bulletR: 0.2, bulletLife: 1.2, color: 0xffd166, glow: 0xffa62b, core: 0xfff3cc, flash: 0.75, shake: 0.5, spinUp: true
  },
  rocket: {
    name: 'ROCKET LAUNCHER', dmg: 62, interval: 1.05, odInterval: 0.8, speed: 27, pellets: 1, spread: 0.02,
    bulletR: 0.42, bulletLife: 3.4, color: 0xff8a4a, glow: 0xff521a, core: 0xffe6c4, flash: 2.4, shake: 3.8,
    rocket: true, splash: 95, splashR: 3.1
  },
  laser: {
    name: 'LASER', dmg: 20, interval: 0.17, odInterval: 0.125, speed: 0, pellets: 1, spread: 0,
    bulletR: 0, bulletLife: 0, color: 0xff4fd8, glow: 0xd42aff, core: 0xffd6fa, flash: 1.4, shake: 1.0, beam: true
  },
  sword: {
    name: 'SWORD', dmg: 58, interval: 0.5, odInterval: 0.36, speed: 0, pellets: 1, spread: 0,
    bulletR: 0, bulletLife: 0, color: 0x9fe8ff, glow: 0x5fd0ff, core: 0xffffff, flash: 1.6, shake: 2.4,
    melee: true, range: 4.3, arcHalf: 0.9
  }
};
const WEAPON_DESC = {
  pulse: 'Balanced twin pulse carbines. Good at any range.',
  scatter: 'Close-range buckshot fan. Gains pellets at MK 3 and MK 5.',
  rail: 'Long-range slug that pierces targets. More pierce at MK 3 and MK 5.',
  arc: 'Rapid-fire rotary coils with a wide spray.',
  minigun: 'Spins up to a storm of bullets. Faster spin each MK.',
  rocket: 'Slow rockets with a big blast. Twin rockets at MK 4.',
  laser: 'Instant beam that burns enemies in a line. More pierce at MK 3 and MK 5.',
  sword: 'Wide melee slash with heavy knockback. Longer reach each MK.'
};
const WEAPON_LEVEL_XP = [0, 150, 420, 820, 1400]; // total XP for MK 1..5
const weaponData = { selected: 'pulse', xp: {} };
for (const k of WEAPON_ORDER) weaponData.xp[k] = 0;
try {
  const saved = JSON.parse(localStorage.getItem('rba-weapons') || 'null');
  if (saved && saved.xp) {
    for (const k of WEAPON_ORDER) if (typeof saved.xp[k] === 'number' && saved.xp[k] >= 0) weaponData.xp[k] = saved.xp[k];
    if (WEAPONS[saved.selected]) weaponData.selected = saved.selected;
  }
} catch (err) { /* ignore */ }
function saveWeapons() { try { localStorage.setItem('rba-weapons', JSON.stringify(weaponData)); } catch (err) { /* ignore */ } markSaveDirty(); }
function weaponLevel(key) {
  const xp = weaponData.xp[key] || 0;
  let lv = 1;
  for (let i = 1; i < WEAPON_LEVEL_XP.length; i++) if (xp >= WEAPON_LEVEL_XP[i]) lv = i + 1;
  return lv;
}
function weaponXpProgress(key) {
  const xp = weaponData.xp[key] || 0, lv = weaponLevel(key);
  if (lv >= WEAPON_LEVEL_XP.length) return { p: 1, max: true, need: xp };
  const prev = WEAPON_LEVEL_XP[lv - 1], next = WEAPON_LEVEL_XP[lv];
  return { p: clamp((xp - prev) / (next - prev), 0, 1), max: false, need: next };
}
function weaponStats(key, level) {
  const w = WEAPONS[key] || WEAPONS.pulse, lv = clamp(level || 1, 1, 5), k = lv - 1;
  const st = {
    w, lv,
    dmg: w.dmg * (1 + 0.14 * k),
    interval: w.interval * (1 - 0.045 * k),
    odInterval: w.odInterval * (1 - 0.045 * k),
    speed: w.speed * (1 + 0.02 * k),
    pellets: w.pellets + ((key === 'scatter' && lv >= 3) ? 1 : 0) + ((key === 'scatter' && lv >= 5) ? 1 : 0),
    spread: w.spread, bulletR: w.bulletR, bulletLife: w.bulletLife, pierce: !!w.pierce,
    pierceCount: 2 + ((key === 'rail' && lv >= 3) ? 1 : 0) + ((key === 'rail' && lv >= 5) ? 1 : 0)
  };
  // Per-weapon upgrades: each MK level adds something special on top of damage and rate.
  if (w.rocket) { st.pellets = lv >= 4 ? 2 : 1; st.splash = w.splash * (1 + 0.22 * k); st.splashR = w.splashR + 0.3 * k; }
  if (w.spinUp) st.spinRate = 1.45 * (1 + 0.18 * k);
  if (w.beam) { st.laserPierce = (lv >= 3 ? 1 : 0) + (lv >= 5 ? 1 : 0); st.beamRange = 46; }
  if (w.melee) { st.range = w.range + 0.28 * k; st.arcHalf = w.arcHalf + ((lv >= 3) ? 0.1 : 0) + ((lv >= 5) ? 0.1 : 0); }
  return st;
}
// Short text for the HUD: what the current MK level gives.
function weaponPerkText(key, lv) {
  const k = lv - 1;
  const base = 'DMG +' + (14 * k) + '% RATE +' + (4.5 * k).toFixed(1) + '%';
  let extra = '';
  if (key === 'scatter') extra = lv >= 5 ? ' · +2 PELLETS' : (lv >= 3 ? ' · +1 PELLET' : ' · MK 3: +1 PELLET');
  else if (key === 'rail') extra = lv >= 5 ? ' · PIERCE 4' : (lv >= 3 ? ' · PIERCE 3' : ' · MK 3: PIERCE 3');
  else if (key === 'rocket') extra = lv >= 4 ? ' · TWIN ROCKETS' : ' · MK 4: TWIN ROCKETS';
  else if (key === 'minigun') extra = ' · SPIN +' + (18 * k) + '%';
  else if (key === 'laser') extra = lv >= 5 ? ' · PIERCE 3' : (lv >= 3 ? ' · PIERCE 2' : ' · MK 3: PIERCE 2');
  else if (key === 'sword') extra = lv >= 5 ? ' · WIDE ARC 2' : (lv >= 3 ? ' · WIDE ARC 1' : ' · MK 3: WIDE ARC');
  return base + extra;
}

// Pilot level: kills also add pilot XP. Each level adds +4 max hull and +2% damage.
const PILOT_XP_STEP = 500, PILOT_MAX = 25;
const pilotData = { xp: 0 };
try {
  const ps = JSON.parse(localStorage.getItem('rba-pilot') || 'null');
  if (ps && typeof ps.xp === 'number' && ps.xp >= 0) pilotData.xp = Math.min(ps.xp, PILOT_XP_STEP * PILOT_MAX);
} catch (err) { /* ignore */ }
function savePilot() { try { localStorage.setItem('rba-pilot', JSON.stringify(pilotData)); } catch (err) { /* ignore */ } markSaveDirty(); }
function pilotLevel() { return Math.min(PILOT_MAX, 1 + Math.floor(pilotData.xp / PILOT_XP_STEP)); }
// Pilot profile: name, coins and bot upgrades. Coins are earned in fights and
// spent in the mech bay on hull, damage and barrier upgrades.
const UPGRADES = {
  hull: { name: 'HULL PLATING', desc: '+6 MAX HULL PER LEVEL', base: 40, inc: 25, max: 10 },
  dmg: { name: 'WEAPON TUNING', desc: '+3% DAMAGE PER LEVEL', base: 50, inc: 30, max: 10 },
  barrier: { name: 'BARRIER CORE', desc: '-1.5 S BARRIER COOLDOWN PER LEVEL', base: 45, inc: 25, max: 10 },
  flight: { name: 'JET WINGS', desc: 'UNLOCKS FLIGHT WITH WINGS: HOLD F TO FLY AND SHOOT IN THE AIR', base: 80, inc: 50, max: 5 }
};
const UPGRADE_ORDER = ['hull', 'dmg', 'barrier', 'flight'];
function upgradeCost(key, lv) { const u = UPGRADES[key]; return u.base + lv * u.inc; }
const profileData = { name: '', created: false, coins: 0, up: { hull: 0, dmg: 0, barrier: 0, flight: 0 } };
try {
  const saved = JSON.parse(localStorage.getItem('rba-profile') || 'null');
  if (saved && typeof saved === 'object') {
    if (typeof saved.name === 'string') profileData.name = saved.name.trim().slice(0, 20);
    if (typeof saved.coins === 'number' && saved.coins >= 0) profileData.coins = Math.min(999999, Math.floor(saved.coins));
    if (saved.up) for (const k of UPGRADE_ORDER) if (typeof saved.up[k] === 'number') profileData.up[k] = clamp(Math.floor(saved.up[k]), 0, UPGRADES[k].max);
    profileData.created = saved.created === true || !!profileData.name;
  }
} catch (err) { /* ignore */ }
if (!profileData.name) { try { const old = localStorage.getItem('rba-pilot-name'); if (old) { profileData.name = old.trim().slice(0, 20); profileData.created = true; } } catch (err) { /* ignore */ } }
function saveProfile() { try { localStorage.setItem('rba-profile', JSON.stringify(profileData)); } catch (err) { /* ignore */ } markSaveDirty(); }
function profileReady() { return !!(profileData.created && profileData.name); }

// Cloud save: the pilot's progress (profile, bot look, weapons, best score) is kept
// on the JesseWorld server under a secret save code. The code lives in this browser;
// enter it on another browser to restore the same pilot.
const SAVE_KEY_STORAGE = 'rba-save-key', SAVE_STAMP_STORAGE = 'rba-save-stamp';
let saveCode = '';
let saveStamp = 0;
let savePushTimer = 0;
let saveSkipPush = false;       // true while a loaded save is being applied
let hadStoredSaveCode = false;  // true when this browser already had a save code
let lobbySaveSeed = false;      // true when the code comes from the lobby trainer id
let savePendingPush = false;    // true when a local change waits for the server
try { saveStamp = Number(localStorage.getItem(SAVE_STAMP_STORAGE) || 0) || 0; } catch (err) { saveStamp = 0; }
function randomSaveCode() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const buf = new Uint8Array(12);
  if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(buf);
  else for (let i = 0; i < buf.length; i++) buf[i] = Math.floor(Math.random() * 256);
  let code = 'MF-';
  for (let i = 0; i < buf.length; i++) { if (i === 4 || i === 8) code += '-'; code += abc[buf[i] % abc.length]; }
  return code;
}
// Stable save code from the lobby trainer id. If the game storage is cleared
// but the lobby still knows this trainer, the cloud save is found again.
function codeFromSeed(text) {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let h1 = 2166136261 >>> 0, h2 = 3735928559 >>> 0;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
    h2 = Math.imul(h2 ^ c, 2246822519) >>> 0;
  }
  let out = 'MF-';
  for (let i = 0; i < 12; i++) {
    h1 ^= h1 << 13; h1 >>>= 0; h1 ^= h1 >>> 17; h1 ^= h1 << 5; h1 >>>= 0;
    h2 = Math.imul(h2 ^ (h1 & 255), 2654435761) >>> 0;
    if (i === 4 || i === 8) out += '-';
    out += abc[(h1 ^ h2) & 31];
  }
  return out;
}
function ensureSaveCode() {
  if (saveCode) return saveCode;
  try { saveCode = localStorage.getItem(SAVE_KEY_STORAGE) || ''; } catch (err) { saveCode = ''; }
  if (/^[A-Z0-9-]{8,40}$/.test(saveCode)) { hadStoredSaveCode = true; return saveCode; }
  let seed = '';
  try { seed = localStorage.getItem('jesse-games-identity-v1') || ''; } catch (err) { seed = ''; }
  lobbySaveSeed = seed.length >= 8;
  saveCode = lobbySaveSeed ? codeFromSeed(seed) : randomSaveCode();
  try { localStorage.setItem(SAVE_KEY_STORAGE, saveCode); } catch (err) { /* ignore */ }
  return saveCode;
}
function adoptSaveCode(code) {
  saveCode = code;
  try { localStorage.setItem(SAVE_KEY_STORAGE, code); } catch (err) { /* ignore */ }
}
function localSaveStamp() {
  saveStamp = Date.now();
  try { localStorage.setItem(SAVE_STAMP_STORAGE, String(saveStamp)); } catch (err) { /* ignore */ }
}
function collectSave() {
  return {
    v: 1, savedAt: saveStamp || Date.now(),
    profile: { name: profileData.name, created: profileData.created, coins: profileData.coins, up: { hull: profileData.up.hull, dmg: profileData.up.dmg, barrier: profileData.up.barrier, flight: profileData.up.flight } },
    pilot: { xp: pilotData.xp },
    weapons: { selected: weaponData.selected, xp: Object.assign({}, weaponData.xp) },
    bot: { paint: botData.paint, accent: botData.accent, glow: botData.glow, id: botData.id, head: botData.head, body: botData.body, arms: botData.arms, legs: botData.legs, shield: botData.shield, kit: botData.kit, wings: botData.wings },
    best: best
  };
}
function botCustomized() { return Object.keys(BOT_DEFAULT).some((k) => botData[k] !== BOT_DEFAULT[k]); }
function hasProgress() { return profileData.created || profileData.coins > 0 || pilotData.xp > 0 || best > 0 || WEAPON_ORDER.some((k) => (weaponData.xp[k] || 0) > 0); }
function hasLocalData() { return hasProgress() || botCustomized(); }
function applySave(data) {
  if (!data || typeof data !== 'object') return false;
  const p = data.profile && typeof data.profile === 'object' ? data.profile : null;
  const bot = data.bot && typeof data.bot === 'object' ? data.bot : null;
  saveSkipPush = true;
  try {
    if (p) {
      if (typeof p.name === 'string') profileData.name = p.name.trim().slice(0, 20);
      if (typeof p.created === 'boolean') profileData.created = p.created || !!profileData.name;
      if (typeof p.coins === 'number' && p.coins >= 0) profileData.coins = Math.min(999999, Math.floor(p.coins));
      if (p.up) for (const k of UPGRADE_ORDER) if (typeof p.up[k] === 'number') profileData.up[k] = clamp(Math.floor(p.up[k]), 0, UPGRADES[k].max);
      saveProfile();
    }
    if (data.pilot && typeof data.pilot.xp === 'number') { pilotData.xp = clamp(Math.floor(data.pilot.xp), 0, PILOT_XP_STEP * PILOT_MAX); savePilot(); }
    if (data.weapons && typeof data.weapons === 'object') {
      const xp = data.weapons.xp || {};
      for (const k of WEAPON_ORDER) if (typeof xp[k] === 'number' && xp[k] >= 0) weaponData.xp[k] = Math.floor(xp[k]);
      if (WEAPONS[data.weapons.selected]) weaponData.selected = data.weapons.selected;
      saveWeapons();
    }
    if (bot) {
      if (BOT_PAINTS.some((x) => x.id === bot.paint)) botData.paint = bot.paint;
      if (BOT_ACCENTS.some((x) => x.id === bot.accent)) botData.accent = bot.accent;
      if (BOT_GLOWS.some((x) => x.id === bot.glow)) botData.glow = bot.glow;
      if (BOT_IDS.includes(bot.id)) botData.id = bot.id;
      for (const k of Object.keys(BOT_PARTS)) if (BOT_PARTS[k].some((x) => x.id === bot[k])) botData[k] = bot[k];
      saveBot();
    }
    if (typeof data.best === 'number' && data.best >= 0) { best = Math.floor(data.best); try { localStorage.setItem('rba-best', String(best)); } catch (err) { /* ignore */ } }
  } finally { saveSkipPush = false; }
  if (ui.menuBest) ui.menuBest.textContent = padScore(best);
  if (ui.hudBest) ui.hudBest.textContent = padScore(best);
  updateCustomUi();
  refreshWeaponUi();
  refreshProfileUi();
  if (customOpen && preview) refreshPreview();
  return true;
}
// Any local change to the pilot is stamped and pushed to the server a moment later.
// This also works in solo play: the save connection opens on demand.
function markSaveDirty() {
  if (saveSkipPush) return;
  localSaveStamp();
  savePendingPush = true;
  clearTimeout(savePushTimer);
  savePushTimer = setTimeout(() => {
    savePushTimer = 0;
    if (online.ws && online.ws.readyState === WebSocket.OPEN) pushSaveNow();
    else mpConnect().catch(() => { /* solo play still keeps the local save */ });
  }, 600);
}
function pushSaveNow() {
  if (saveSkipPush) return false;
  clearTimeout(savePushTimer); savePushTimer = 0;
  if (online.ws && online.ws.readyState === WebSocket.OPEN) {
    savePendingPush = false;
    mpSend({ type: 'mfSavePut', key: ensureSaveCode(), save: Object.assign(collectSave(), { savedAt: saveStamp || Date.now() }) });
    return true;
  }
  return false;
}
function upLevel(key) { return profileData.up[key] || 0; }
function barrierCooldown() { return Math.max(8, BARRIER_CD - upLevel('barrier') * 1.5); }
// Wing flight: needs a wing attachment AND the Jet Wings upgrade (level 1+).
// Each level adds 1 m of max altitude and 1 s of burn time.
function flightLv() { return upLevel('flight'); }
function wingsEquipped() { return botData.wings === 'jet' || botData.wings === 'heavy'; }
function flightUnlocked() { return wingsEquipped() && flightLv() >= 1; }
function flightMaxAlt() { return 8 + flightLv() * 1.0; }
function flightBurn() { return 4.5 + flightLv() * 1.0; }
function pilotXpProgress() {
  const lv = pilotLevel();
  if (lv >= PILOT_MAX) return { p: 1, max: true, text: 'MAX PILOT LEVEL' };
  const prev = (lv - 1) * PILOT_XP_STEP, next = lv * PILOT_XP_STEP;
  return { p: clamp((pilotData.xp - prev) / PILOT_XP_STEP, 0, 1), max: false, text: pilotData.xp + ' / ' + next + ' XP TO LEVEL ' + (lv + 1) };
}
function pilotMaxHp() { return 100 + (pilotLevel() - 1) * 4 + upLevel('hull') * 6; }
function pilotDmgMul() { return 1 + (pilotLevel() - 1) * 0.02 + upLevel('dmg') * 0.03; }
function pilotLevelUp(before, after) {
  if (after <= before) return;
  showToast('PILOT LEVEL ' + after + ' — +4 HULL, +2% DAMAGE', 'amber');
  Sound.overdrive();
  if (player) { addRing(player.x, 0.12, player.z, 0.8, 4.2, 0.5, 0x7df6ff, 0.9); addSparks(player.x, 2.2, player.z, 14, 0x9ff8ff, 1.0, 0, 1.6, 0); }
}
function addCoins(amount) {
  const n = Math.floor(amount || 0);
  if (n <= 0) return;
  profileData.coins = Math.min(999999, profileData.coins + n);
  runCoins += n;
  saveProfile();
  refreshProfileUi();
}
function addPilotXp(amount) {
  if (amount <= 0) return;
  const before = pilotLevel();
  pilotData.xp = Math.min(PILOT_XP_STEP * PILOT_MAX, pilotData.xp + amount);
  const after = pilotLevel();
  savePilot();
  refreshProfileUi();
  pilotLevelUp(before, after);
  if (player) {
    const mh = pilotMaxHp();
    if (mh !== player.maxHp) { player.hp += mh - player.maxHp; player.maxHp = mh; }
  }
}

function enemyWeaponFor(type, n) {
  if (type === 'scout') return 'arc';
  if (type === 'brute') return n >= 9 ? 'rocket' : 'scatter';
  return n >= 8 ? 'minigun' : (n >= 6 ? 'rail' : 'pulse');
}

/* ---------------- DOM refs ---------------- */
const ui = {
  hudWave: $('hudWave'), hudEnemies: $('hudEnemies'), hudScore: $('hudScore'), hudBest: $('hudBest'),
  hpText: $('hpText'), hpFill: $('hpFill'), boostText: $('boostText'), boostFill: $('boostFill'),
  sprintText: $('sprintText'), sprintFill: $('sprintFill'), sprintGauge: $('sprintGauge'), sprintTouchFill: $('sprintTouchFill'),
  comboPanel: $('comboPanel'), comboVal: $('comboVal'), comboFill: $('comboFill'),
  odPill: $('odPill'), odTime: $('odTime'),
  waveBanner: $('waveBanner'), toast: $('toast'), hurtFlash: $('hurtFlash'),
  crosshair: $('crosshair'), hudTips: $('hudTips'),
  menuBest: $('menuBest'), pause: $('pause'), over: $('over'), menu: $('menu'),
  resScore: $('resScore'), resWave: $('resWave'), resKills: $('resKills'), resBest: $('resBest'),
  newBest: $('newBest'), overCopy: $('overCopy'),
  btnPause: $('btnPause'), btnSoundHud: $('btnSoundHud'), btnSoundMenu: $('btnSoundMenu'),
  touchUi: $('touchUi'), joystick: $('joystick'), joyKnob: $('joyKnob'),
  btnTouchFire: $('btnTouchFire'), btnTouchDash: $('btnTouchDash'), btnTouchFly: $('btnTouchFly'),
  flightWrap: $('flightWrap'), flyHint: $('flyHint'), flyText: $('flyText'), flyFill: $('flyFill'),
  btnBarrier: $('btnBarrier'), barrierText: $('barrierText'),
  weaponPanel: $('weaponPanel'), weaponName: $('weaponName'), weaponLv: $('weaponLv'),
  weaponKeys: $('weaponKeys'), weaponXp: $('weaponXp'), weaponXpText: $('weaponXpText'), weaponPerk: $('weaponPerk'),
  loadoutList: $('loadoutList'), loadoutInfo: $('loadoutInfo'), menuWeapon: $('menuWeapon'), menuUnit: $('menuUnit'),
  menuPilot: $('menuPilot'), menuCoins: $('menuCoins'), resCoins: $('resCoins')
};
ui.hpBar = ui.hpFill.parentElement;
ui.weaponChips = Array.from(document.querySelectorAll('.weapon-chip'));

/* ---------------- Game state ---------------- */
let state = STATE.MENU;
let player = null;
let enemies = [];
let bullets = [];
let markers = [];
let pickups = [];
let particles = [];
let wave = 0;
let waveQueue = [];
let spawnTimer = 0;
let intermission = 0;
let waveActive = false;
let score = 0;
let shownScore = 0;
let kills = 0;
let runCoins = 0;
let combo = 0;
let comboTimer = 0;
let elapsed = 0;
let shake = 0;
let hurt = 0;
let deathTimer = 0;
let best = 0;
let newBestFlag = false;
let cssW = 1, cssH = 1;
let renderScale = 1;            // lowered automatically on slow GPUs
let perfAcc = 0, perfFrames = 0;
let lastTime = performance.now();
let touchMode = false;
let touchFire = false;
let touchFly = false;
let crossTimer = 0;
let customOpen = false;         // customize bot screen is open
let preview = null;             // lazy preview renderer for the customize screen
// Online arena state (see MULTIPLAYER section)
const online = { ws: null, connecting: null, selfId: null, room: null, me: null, fighters: [] };
let onlineActive = false;       // a live online match is running
let lobbyOpen = false;          // online arena lobby overlay is open
const mpViews = new Map();      // remote fighters: id -> view
let mpFire = false;             // fire flag to attach to the next network input
let mpInputTimer = 0;

try { best = parseInt(localStorage.getItem('rba-best') || '0', 10) || 0; } catch (err) { best = 0; }

const keys = {};
let mouse = { x: 800, y: 300, down: false, inside: false, locked: false };
const joy = { active: false, id: null, x: 0, y: 0 };
const tlook = { active: false, id: null, x: 0, y: 0, hold: 0 };   // swipe on the arena to aim on touch screens

/* ---------------- Renderer ---------------- */
// Only software graphics (no real graphics card) get a lighter start profile.
// Real cards, even older Intel HD ones, start at full quality: MSAA on, full
// resolution and soft shadows. The adaptive loop in frame() lowers quality only
// if the frame rate stays low.
function probeGpuName() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return '';
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const name = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    return name;
  } catch (err) { return ''; }
}
const lowGpu = /microsoft basic render|llvmpipe|swiftshader|software/i.test(probeGpuName());
// Phones and tablets: start with a lighter profile so the game runs smoothly on small GPUs.
// The adaptive loop below still lowers the resolution further if the frame rate stays low.
const touchDevice = (function () {
  try {
    return (navigator.maxTouchPoints || 0) > 0 &&
      !!(window.matchMedia && (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(hover: none)').matches));
  } catch (err) { return false; }
})();
const liteGpu = lowGpu || touchDevice;
const PIXEL_CAP = touchDevice ? 1.25 : 1.6;
const RENDER_MIN = touchDevice ? 0.6 : 0.7;
let shadowsOn = true;
let slowSamples = 0;
let fastSamples = 0;
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: !liteGpu, powerPreference: 'high-performance' });
} catch (err) {
  const lede = document.querySelector('.lede');
  if (lede) lede.textContent = 'This game needs WebGL. Enable hardware acceleration or use a newer browser.';
  const btn = $('btnDeploy');
  if (btn) btn.disabled = true;
  throw err;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, PIXEL_CAP));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = liteGpu ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.22;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.1, 420);
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x3a3d52, 0.0064);

function applyRenderSize() {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, PIXEL_CAP) * renderScale);
  renderer.setSize(cssW, cssH, false);
}
function resizeCanvas() {
  cssW = Math.max(1, window.innerWidth);
  cssH = Math.max(1, window.innerHeight);
  applyRenderSize();
  const aspect = cssW / cssH;
  camera.aspect = aspect;
  // Portrait phones: widen the view so the bot and the arena still fit.
  camera.fov = aspect < 1.2 ? Math.min(82, 2 * Math.atan(Math.tan(Math.PI / 6) / Math.max(0.3, aspect * 0.82)) * 180 / Math.PI) : 60;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resizeCanvas);

/* ---------------- Small helpers ---------------- */
function rand(a, b) { return a + Math.random() * (b - a); }
function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

function angleLerp(a, b, t) {
  let d = (b - a + Math.PI) % TAU;
  if (d < 0) d += TAU;
  d -= Math.PI;
  return a + d * t;
}

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const envRand = mulberry32(20261219);
function erand(a, b) { return a + envRand() * (b - a); }

function padScore(n) { return String(Math.max(0, Math.floor(n))).padStart(6, '0'); }
function padWave(n) { return String(Math.max(1, n)).padStart(2, '0'); }

const UP = new THREE.Vector3(0, 1, 0);
const Z_AXIS = new THREE.Vector3(0, 0, 1);
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();

/* =========================================================
   PROCEDURAL TEXTURES (canvas generated, no image files needed)
   ========================================================= */
function makeSkyTexture() {
  const W = 512, H = 1024;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0.00, '#040a16');
  gr.addColorStop(0.16, '#0a2038');
  gr.addColorStop(0.30, '#1f4567');
  gr.addColorStop(0.395, '#4f7899');
  gr.addColorStop(0.455, '#c1876c');
  gr.addColorStop(0.492, '#f2b073');
  gr.addColorStop(0.512, '#d59263');
  gr.addColorStop(0.545, '#6e5560');
  gr.addColorStop(0.62, '#2c2736');
  gr.addColorStop(0.72, '#16161f');
  gr.addColorStop(1.00, '#0b0c12');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // Stars in the dark upper sky
  const sr = mulberry32(9137);
  for (let i = 0; i < 420; i++) {
    const x = sr() * W, y = sr() * H * 0.42, rad = 0.4 + sr() * 1.1;
    const a = 0.25 + sr() * 0.7 * (1 - y / (H * 0.42));
    const tint = sr();
    g.fillStyle = tint < 0.18 ? 'rgba(150,220,255,' + a.toFixed(2) + ')' : (tint < 0.3 ? 'rgba(255,214,170,' + a.toFixed(2) + ')' : 'rgba(244,248,255,' + a.toFixed(2) + ')');
    for (const ox of [0, -W, W]) { g.beginPath(); g.arc(x + ox, y, rad, 0, TAU); g.fill(); }
    if (i % 23 === 0) {
      const gg = g.createRadialGradient(x, y, 0, x, y, 7);
      gg.addColorStop(0, 'rgba(210,235,255,0.5)'); gg.addColorStop(1, 'rgba(210,235,255,0)');
      g.fillStyle = gg; g.fillRect(x - 7, y - 7, 14, 14);
    }
  }
  // Faint teal city-glow haze in the upper sky
  const hz = g.createRadialGradient(W * 0.3, H * 0.24, 0, W * 0.3, H * 0.24, W * 0.55);
  hz.addColorStop(0, 'rgba(70,180,210,0.10)'); hz.addColorStop(1, 'rgba(70,180,210,0)');
  g.fillStyle = hz; g.fillRect(0, 0, W, H);
  // Crescent moon with soft halo
  const mx = W * 0.74, my = H * 0.17;
  const halo = g.createRadialGradient(mx, my, 0, mx, my, 46);
  halo.addColorStop(0, 'rgba(255,236,208,0.30)'); halo.addColorStop(0.4, 'rgba(255,226,190,0.08)'); halo.addColorStop(1, 'rgba(255,226,190,0)');
  g.fillStyle = halo; g.fillRect(mx - 46, my - 46, 92, 92);
  g.fillStyle = '#fff0d8';
  g.beginPath(); g.arc(mx, my, 11, 0, TAU); g.arc(mx + 6.5, my - 2.5, 10, 0, TAU, true); g.fill('evenodd');
  // Layered dusk clouds near the horizon
  const cr = mulberry32(4211);
  for (let i = 0; i < 46; i++) {
    const x = cr() * W, y = H * (0.385 + cr() * 0.115), rw = 30 + cr() * 90, rh = 3 + cr() * 6;
    const warm = cr() < 0.55;
    const cg = g.createRadialGradient(x, y, 0, x, y, rw);
    cg.addColorStop(0, warm ? 'rgba(255,190,140,0.20)' : 'rgba(36,42,64,0.34)');
    cg.addColorStop(1, warm ? 'rgba(255,170,120,0)' : 'rgba(36,42,64,0)');
    g.save(); g.translate(x, y); g.scale(1, rh / rw); g.translate(-x, -y);
    g.fillStyle = cg; g.beginPath(); g.arc(x, y, rw, 0, TAU); g.fill();
    g.restore();
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}

function makeGlowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.22, 'rgba(255,255,255,0.72)');
  gr.addColorStop(0.5, 'rgba(255,255,255,0.24)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}

function makeSmokeTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const r = mulberry32(771);
  for (let i = 0; i < 16; i++) {
    const x = 30 + r() * 68, y = 30 + r() * 68, rad = 18 + r() * 28;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, 'rgba(255,255,255,0.26)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}

function makeExclaimTexture() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 128;
  const g = c.getContext('2d');
  g.shadowColor = 'rgba(255,80,45,0.95)'; g.shadowBlur = 14;
  g.fillStyle = '#fff3df';
  g.beginPath(); g.roundRect(24, 12, 16, 66, 7); g.fill();
  g.beginPath(); g.arc(32, 100, 10, 0, TAU); g.fill();
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}

function makeFloorTexture() {
  const S = 2048, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = '#6f6d68'; g.fillRect(0, 0, S, S);
  const px = S / (PLATFORM_R * 2); // pixels per world unit on the floor

  // Fine concrete grain (kept light: no dark blobs that read as shadows)
  for (let i = 0; i < 24000; i++) {
    const x = envRand() * S, y = envRand() * S, sz = 1 + envRand() * 3;
    g.fillStyle = envRand() > 0.5 ? 'rgba(255,255,255,' + (0.015 + envRand() * 0.035).toFixed(3) + ')' : 'rgba(0,0,0,' + (0.015 + envRand() * 0.035).toFixed(3) + ')';
    g.fillRect(x, y, sz, sz);
  }
  // Soft lighter wear patches only
  for (let i = 0; i < 20; i++) {
    const x = envRand() * S, y = envRand() * S, r = 70 + envRand() * 150;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, 'rgba(196,188,172,' + (0.035 + envRand() * 0.045).toFixed(3) + ')');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Concrete slab grid (about 6 world units per slab): thin seam plus a faint catch light
  const cells = Math.round(PLATFORM_R * 2 / 6);
  for (let i = 0; i <= cells; i++) {
    const p = i * S / cells;
    g.strokeStyle = 'rgba(30,30,32,0.22)'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(p, 0); g.lineTo(p, S); g.stroke();
    g.beginPath(); g.moveTo(0, p); g.lineTo(S, p); g.stroke();
    g.strokeStyle = 'rgba(255,250,240,0.07)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(p + 5, 0); g.lineTo(p + 5, S); g.stroke();
    g.beginPath(); g.moveTo(0, p + 5); g.lineTo(S, p + 5); g.stroke();
  }

  // Random hairline cracks (short and faint)
  for (let i = 0; i < 26; i++) {
    let x = envRand() * S, y = envRand() * S, a = envRand() * TAU;
    g.strokeStyle = 'rgba(26,25,24,' + (0.15 + envRand() * 0.14).toFixed(3) + ')'; g.lineWidth = 2 + envRand() * 2;
    g.beginPath(); g.moveTo(x, y);
    const n = 5 + Math.floor(envRand() * 7);
    for (let j = 0; j < n; j++) { a += (envRand() - 0.5) * 1.1; const len = (0.5 + envRand() * 1.0) * px; x += Math.cos(a) * len; y += Math.sin(a) * len; g.lineTo(x, y); }
    g.stroke();
  }

  // Center crater (small and shallow)
  const cx = S / 2, cy = S / 2;
  const crater = 2.8 * px;
  const cg = g.createRadialGradient(cx, cy, 4, cx, cy, crater);
  cg.addColorStop(0, 'rgba(24,22,22,0.5)'); cg.addColorStop(0.45, 'rgba(28,26,24,0.24)'); cg.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = cg; g.beginPath(); g.arc(cx, cy, crater, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(34,32,30,0.4)'; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, crater * 0.82, 0, TAU); g.stroke();

  // Painted hazard ring
  const R = (ARENA_R + 1.2) * px;
  g.lineCap = 'butt';
  g.strokeStyle = 'rgba(20,16,10,0.55)'; g.lineWidth = 1.5 * px; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke();
  g.strokeStyle = 'rgba(226,158,34,0.88)'; g.lineWidth = 1.25 * px; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke();
  g.strokeStyle = 'rgba(24,21,17,0.9)'; g.lineWidth = 1.25 * px; g.setLineDash([1.15 * px, 0.95 * px]); g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke(); g.setLineDash([]);
  g.strokeStyle = 'rgba(30,24,14,0.7)'; g.lineWidth = 6;
  g.beginPath(); g.arc(cx, cy, R + 0.64 * px, 0, TAU); g.stroke();
  g.beginPath(); g.arc(cx, cy, R - 0.64 * px, 0, TAU); g.stroke();

  // Inner circle and cross lines
  g.strokeStyle = 'rgba(222,164,52,0.5)'; g.lineWidth = 10; g.beginPath(); g.arc(cx, cy, R * 0.53, 0, TAU); g.stroke();
  g.strokeStyle = 'rgba(222,164,52,0.42)'; g.lineWidth = 12;
  g.beginPath();
  g.moveTo(cx, cy - R + 0.7 * px); g.lineTo(cx, cy + R - 0.7 * px);
  g.moveTo(cx - R + 0.7 * px, cy); g.lineTo(cx + R - 0.7 * px, cy);
  g.stroke();

  // Tick marks outside the ring
  g.strokeStyle = 'rgba(20,18,16,0.5)'; g.lineWidth = 5;
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * TAU;
    g.beginPath();
    g.moveTo(cx + Math.cos(a) * (R + 0.7 * px), cy + Math.sin(a) * (R + 0.7 * px));
    g.lineTo(cx + Math.cos(a) * (R + 1.15 * px), cy + Math.sin(a) * (R + 1.15 * px));
    g.stroke();
  }

  // Radial cracks out of the crater (faint and short)
  for (let i = 0; i < 6; i++) {
    let a = i / 6 * TAU + envRand() * 0.5;
    let x = cx + Math.cos(a) * 1.2 * px, y = cy + Math.sin(a) * 1.2 * px;
    g.strokeStyle = 'rgba(30,28,26,0.26)'; g.lineWidth = 3 + envRand() * 2;
    g.beginPath(); g.moveTo(x, y);
    const n = 4 + Math.floor(envRand() * 4);
    for (let j = 0; j < n; j++) { a += (envRand() - 0.5) * 0.5; const len = (0.8 + envRand() * 1.1) * px; x += Math.cos(a) * len; y += Math.sin(a) * len; g.lineTo(x, y); }
    g.stroke();
  }

  // Small scorch marks
  for (let i = 0; i < 8; i++) {
    const a = envRand() * TAU, rr = ARENA_R * (0.42 + envRand() * 0.52), x = cx + Math.cos(a) * rr * px, y = cy + Math.sin(a) * rr * px, r = 24 + envRand() * 46;
    const sg = g.createRadialGradient(x, y, 0, x, y, r);
    sg.addColorStop(0, 'rgba(22,20,18,0.26)'); sg.addColorStop(0.6, 'rgba(22,20,18,0.1)'); sg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = sg; g.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Darken the rim
  const eg = g.createRadialGradient(cx, cy, S * 0.36, cx, cy, S * 0.5);
  eg.addColorStop(0, 'rgba(0,0,0,0)'); eg.addColorStop(0.84, 'rgba(0,0,0,0.12)'); eg.addColorStop(1, 'rgba(5,5,7,0.72)');
  g.fillStyle = eg; g.fillRect(0, 0, S, S);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return tex;
}

// Realistic office tower facade: weathered concrete and stone, reflective glass,
// floor spandrel bands and a few lit offices on an emissive map.
// far = true makes a simpler, denser pattern for distant skyline towers.
function makeTowerFacade(seed, accent, far) {
  const W = 256, H = 512;
  const mapC = document.createElement('canvas'); mapC.width = W; mapC.height = H;
  const emC = document.createElement('canvas'); emC.width = W; emC.height = H;
  const g = mapC.getContext('2d'), e = emC.getContext('2d');
  let s = (seed * 2654435761 + 97) >>> 0;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  // Concrete wall: cool grey, lighter near the top, darker and dirtier at the base
  const base = g.createLinearGradient(0, 0, 0, H);
  base.addColorStop(0, far ? '#56606c' : '#5e6874');
  base.addColorStop(0.5, '#4a525d');
  base.addColorStop(0.86, '#3b424b');
  base.addColorStop(1, '#2a3038');
  g.fillStyle = base; g.fillRect(0, 0, W, H);
  e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  const cols = far ? 5 : 6, rows = far ? 18 : 17, cw = W / cols, rh = H / rows;
  for (let r = 0; r < rows; r++) {
    const y0 = r * rh;
    // Spandrel band under the windows: lit top edge, shadow at the floor line
    const sy = y0 + rh * 0.72, sp = rh * 0.28;
    const sg = g.createLinearGradient(0, sy, 0, y0 + rh);
    sg.addColorStop(0, 'rgba(126,134,144,0.62)');
    sg.addColorStop(0.22, 'rgba(80,88,98,0.7)');
    sg.addColorStop(1, 'rgba(34,39,46,0.82)');
    g.fillStyle = sg; g.fillRect(0, sy, W, sp);
    g.fillStyle = 'rgba(0,0,0,0.34)'; g.fillRect(0, sy, W, 1.2);
    g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(0, y0 + rh - 1.6, W, 1.6);
    // Some floors have a continuous metal ledge in place of the plain band
    if (!far && rnd() < 0.22) {
      g.fillStyle = 'rgba(22,26,32,0.78)'; g.fillRect(0, sy + sp * 0.3, W, sp * 0.34);
      g.fillStyle = 'rgba(170,178,188,0.2)'; g.fillRect(0, sy + sp * 0.3, W, 1);
    }
    const litRate = (far ? 0.20 : 0.26) + rnd() * 0.08;
    for (let col = 0; col < cols; col++) {
      const gx = col * cw + cw * (far ? 0.12 : 0.11), gw = cw * (far ? 0.76 : 0.78);
      const gy = y0 + rh * 0.13, gh = rh * 0.55;
      // Unlit pane: glass reflecting the dusk sky (brighter at the top)
      const refl = rnd();
      const ref = g.createLinearGradient(0, gy, 0, gy + gh);
      if (refl < 0.22) { ref.addColorStop(0, '#a8b6c6'); ref.addColorStop(0.4, '#50657c'); ref.addColorStop(1, '#1a2634'); }
      else if (refl < 0.5) { ref.addColorStop(0, '#6f8399'); ref.addColorStop(0.45, '#38495d'); ref.addColorStop(1, '#141e2a'); }
      else { ref.addColorStop(0, '#42536a'); ref.addColorStop(0.5, '#243242'); ref.addColorStop(1, '#0e161f'); }
      g.fillStyle = ref; g.fillRect(gx, gy, gw, gh);
      if (rnd() < 0.45) {
        // Diagonal sky sheen across the pane
        g.save(); g.beginPath(); g.rect(gx, gy, gw, gh); g.clip();
        g.fillStyle = 'rgba(210,225,240,' + (0.05 + rnd() * 0.07).toFixed(2) + ')';
        g.beginPath(); g.moveTo(gx - gw * 0.2, gy + gh); g.lineTo(gx + gw * 0.55, gy); g.lineTo(gx + gw * 0.95, gy); g.lineTo(gx + gw * 0.2, gy + gh); g.closePath(); g.fill();
        g.restore();
      }
      const q = rnd();
      if (q < litRate) {
        // Lit office: warm or cool light, partial blinds, furniture silhouette
        const kind = rnd();
        let c1, c2;
        if (kind < 0.6) { c1 = '#ffefd2'; c2 = '#ffc27c'; }
        else if (kind < 0.84) { c1 = '#e6f1ff'; c2 = '#a9c4de'; }
        else if (kind < 0.94) { c1 = '#ffe0b4'; c2 = '#d69a5e'; }
        else { c1 = accent; c2 = '#7a6c5c'; }
        const bright = 0.42 + rnd() * 0.5;
        const lg = g.createLinearGradient(0, gy, 0, gy + gh);
        lg.addColorStop(0, c1); lg.addColorStop(0.55, c1); lg.addColorStop(1, c2);
        g.globalAlpha = bright * 0.9; g.fillStyle = lg; g.fillRect(gx + 1, gy + 1, gw - 2, gh - 2);
        const eg = e.createLinearGradient(0, gy, 0, gy + gh);
        eg.addColorStop(0, c1); eg.addColorStop(0.6, c1); eg.addColorStop(1, c2);
        e.globalAlpha = bright * 0.8; e.fillStyle = eg; e.fillRect(gx + 1, gy + 1, gw - 2, gh - 2);
        // Ceiling light strip and darker furniture band at the floor
        e.fillStyle = 'rgba(255,250,238,0.5)'; e.fillRect(gx + 3, gy + 2.5, gw - 6, 1.6);
        e.fillStyle = 'rgba(0,0,0,' + (0.24 + rnd() * 0.2).toFixed(2) + ')'; e.fillRect(gx + 1, gy + gh * 0.62, gw - 2, gh * 0.38);
        g.fillStyle = 'rgba(0,0,0,0.26)'; g.fillRect(gx + 1, gy + gh * 0.62, gw - 2, gh * 0.38);
        if (rnd() < 0.45) {
          // Blinds pulled part of the way down
          const bh = gh * (0.22 + rnd() * 0.36);
          e.fillStyle = 'rgba(0,0,0,0.42)'; e.fillRect(gx + 1, gy + 1, gw - 2, bh);
          g.fillStyle = 'rgba(22,20,16,0.36)'; g.fillRect(gx + 1, gy + 1, gw - 2, bh);
        }
        if (rnd() < 0.4) {
          // Desk, monitor or cabinet silhouette
          const bx = gx + gw * (0.12 + rnd() * 0.5), bw = gw * (0.14 + rnd() * 0.22), bh2 = gh * (0.12 + rnd() * 0.14);
          e.fillStyle = 'rgba(0,0,0,0.5)'; e.fillRect(bx, gy + gh * 0.62 - bh2, bw, bh2 + gh * 0.08);
        }
        g.globalAlpha = 1; e.globalAlpha = 1;
      } else if (q < litRate + 0.06) {
        // Dim room with only a screen or night light on
        e.globalAlpha = 0.22; e.fillStyle = '#8fb4dc'; e.fillRect(gx + gw * 0.2, gy + gh * 0.42, gw * 0.34, gh * 0.26); e.globalAlpha = 1;
        g.globalAlpha = 0.35; g.fillStyle = '#6f8ba8'; g.fillRect(gx + 1, gy + 1, gw - 2, gh - 2); g.globalAlpha = 1;
      }
      // Dark window frame and center mullion
      g.strokeStyle = 'rgba(9,13,18,0.92)'; g.lineWidth = 1.2; g.strokeRect(gx + 0.6, gy + 0.6, gw - 1.2, gh - 1.2);
      g.fillStyle = 'rgba(9,13,18,0.78)'; g.fillRect(gx + gw * 0.5 - 0.6, gy, 1.3, gh);
      g.fillStyle = 'rgba(0,0,0,0.5)'; e.fillRect(gx + gw * 0.5 - 0.6, gy, 1.3, gh);
      // Sill catch light under each window
      g.fillStyle = 'rgba(230,224,212,0.16)'; g.fillRect(gx, gy + gh + 0.8, gw, 1.2);
    }
  }
  // Rain streaks and grime running down the concrete
  for (let i = 0; i < (far ? 22 : 44); i++) {
    const x = rnd() * W, y = rnd() * H * 0.8, len = 20 + rnd() * 100, w = 1 + rnd() * 2.5;
    const wg = g.createLinearGradient(0, y, 0, y + len);
    wg.addColorStop(0, 'rgba(12,14,18,' + (0.10 + rnd() * 0.14).toFixed(2) + ')'); wg.addColorStop(1, 'rgba(12,14,18,0)');
    g.fillStyle = wg; g.fillRect(x, y, w, len);
  }
  // Fine surface grain
  for (let i = 0; i < 1400; i++) {
    g.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.05)';
    g.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 2, 1 + rnd() * 2);
  }
  const map = new THREE.CanvasTexture(mapC); map.colorSpace = THREE.SRGBColorSpace;
  const emis = new THREE.CanvasTexture(emC); emis.colorSpace = THREE.SRGBColorSpace;
  for (const t of [map, emis]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; t.userData.shared = true; }
  return { map, emis };
}

// Street-level storefront and lobby glass for the nearest towers (tiles sideways).
const lobbyCache = new Map();
function makeLobbyFacade(accent) {
  const hit = lobbyCache.get(accent);
  if (hit) return hit;
  const W = 512, H = 128;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ce = document.createElement('canvas'); ce.width = W; ce.height = H;
  const g = c.getContext('2d'), e = ce.getContext('2d');
  const rnd = mulberry32(4177);
  g.fillStyle = '#2b313a'; g.fillRect(0, 0, W, H);
  e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  const bays = 8, bw = W / bays;
  for (let k = 0; k < bays; k++) {
    const x = k * bw + bw * 0.11, w = bw * 0.78, y = 24, h = H - 38;
    const dark = rnd() < 0.16;
    const lg = g.createLinearGradient(0, y, 0, y + h);
    if (dark) { lg.addColorStop(0, '#33465c'); lg.addColorStop(0.5, '#1c2a3a'); lg.addColorStop(1, '#0e1620'); }
    else { lg.addColorStop(0, '#ffe2b6'); lg.addColorStop(0.32, '#eeb57a'); lg.addColorStop(0.78, '#8a5c38'); lg.addColorStop(1, '#33241c'); }
    g.fillStyle = lg; g.fillRect(x, y, w, h);
    // Emissive copy only for the lit storefronts
    if (!dark) { e.globalAlpha = 0.5; e.fillStyle = '#f2bf82'; e.fillRect(x, y, w, h); e.globalAlpha = 1; }
    if (!dark && rnd() < 0.34) { e.fillStyle = 'rgba(0,0,0,0.55)'; e.fillRect(x, y + h * 0.32, w, h * 0.68); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(x, y + h * 0.32, w, h * 0.68); }
    // Ceiling light strip, dark counter band and mullions
    if (!dark) {
      g.fillStyle = 'rgba(255,246,226,0.5)'; g.fillRect(x + 4, y + 4, w - 8, 4);
      e.fillStyle = 'rgba(255,244,220,0.85)'; e.fillRect(x + 4, y + 4, w - 8, 4);
    }
    e.fillStyle = 'rgba(0,0,0,0.5)'; e.fillRect(x, y + h * 0.72, w, h * 0.28);
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(x, y + h * 0.72, w, h * 0.28);
    g.fillStyle = '#11151b'; e.fillStyle = '#000';
    g.fillRect(x - 1.5, y, 3, h); g.fillRect(x + w - 1.5, y, 3, h); g.fillRect(x + w * 0.5 - 1.2, y, 2.4, h);
    e.fillRect(x - 1.5, y, 3, h); e.fillRect(x + w - 1.5, y, 3, h); e.fillRect(x + w * 0.5 - 1.2, y, 2.4, h);
    g.fillRect(x, y + h * 0.26, w, 2.6); e.fillRect(x, y + h * 0.26, w, 2.6);
  }
  // Canopy band with a thin accent light strip under it
  g.fillStyle = '#1c2129'; g.fillRect(0, 0, W, 20);
  g.fillStyle = 'rgba(255,255,255,0.09)'; g.fillRect(0, 19, W, 1.5);
  g.fillStyle = accent; g.globalAlpha = 0.7; g.fillRect(0, 15, W, 2.5); g.globalAlpha = 1;
  e.fillStyle = accent; e.globalAlpha = 0.65; e.fillRect(0, 15, W, 2.5); e.globalAlpha = 1;
  // Dark plinth at the pavement
  g.fillStyle = '#191d24'; g.fillRect(0, H - 14, W, 14);
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
  const emis = new THREE.CanvasTexture(ce); emis.colorSpace = THREE.SRGBColorSpace;
  for (const t of [map, emis]) { t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 4; t.userData.shared = true; }
  const out = { map, emis };
  lobbyCache.set(accent, out);
  return out;
}

// Glowing holo sign texture (transparent background, drawn with additive blending).
const holoSignCache = new Map();
function makeHoloSign(text, colorCss) {
  const key = text + '|' + colorCss;
  const hit = holoSignCache.get(key);
  if (hit) return hit;
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const g = c.getContext('2d');
  g.strokeStyle = colorCss; g.globalAlpha = 0.8; g.lineWidth = 4; g.strokeRect(8, 8, 496, 112);
  g.lineWidth = 2; g.globalAlpha = 0.55;
  g.beginPath(); g.moveTo(8, 44); g.lineTo(8, 8); g.lineTo(64, 8); g.moveTo(504, 84); g.lineTo(504, 120); g.lineTo(448, 120); g.stroke();
  g.fillStyle = colorCss; g.globalAlpha = 0.85; g.fillRect(34, 104, 444, 5);
  for (let i = 0; i < 4; i++) g.fillRect(36 + i * 16, 24, 9, 7);
  g.globalAlpha = 1; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 62px "Arial Black", Impact, "Bahnschrift", sans-serif';
  g.shadowColor = colorCss; g.shadowBlur = 20; g.fillStyle = colorCss;
  g.fillText(text, 256, 62, 448);
  g.shadowBlur = 0; g.globalAlpha = 0.5; g.fillStyle = '#ffffff';
  g.fillText(text, 256, 62, 448);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.userData.shared = true;
  holoSignCache.set(key, t); return t;
}

// Dark city-grade asphalt for the ground outside the arena platform.
function makeGroundTexture() {
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = '#171a21'; g.fillRect(0, 0, S, S);
  const r = mulberry32(601);
  for (let i = 0; i < 9000; i++) {
    const x = r() * S, y = r() * S, sz = 1 + r() * 2;
    g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,' + (0.02 + r() * 0.05).toFixed(2) + ')' : 'rgba(0,0,0,' + (0.04 + r() * 0.08).toFixed(2) + ')';
    g.fillRect(x, y, sz, sz);
  }
  // Poured asphalt plates with thin joints
  g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 3;
  for (let i = 0; i <= 4; i++) { const p = i * S / 4; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, S); g.moveTo(0, p); g.lineTo(S, p); g.stroke(); }
  g.strokeStyle = 'rgba(140,170,200,0.08)'; g.lineWidth = 1;
  for (let i = 0; i <= 4; i++) { const p = i * S / 4 + 2; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, S); g.moveTo(0, p); g.lineTo(S, p); g.stroke(); }
  // Oil and scorch patches
  for (let i = 0; i < 26; i++) {
    const x = r() * S, y = r() * S, rad = 12 + r() * 46;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, 'rgba(8,9,12,' + (0.2 + r() * 0.3).toFixed(2) + ')'); gr.addColorStop(1, 'rgba(8,9,12,0)');
    g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(16, 16); t.anisotropy = 4; t.userData.shared = true;
  return t;
}

/* ---------------- Mech surface maps (procedural, shared) ---------------- */
const texAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

// Returns a painted-metal detail map (color + bump) and a roughness map.
// kind: 'a' and 'b' are two armor plate layouts, 'metal' is brushed/raw steel.
function makeArmorMaps(seed, kind) {
  const S = 256;
  const rnd = mulberry32(seed);
  const c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = '#efece2'; g.fillRect(0, 0, S, S);

  // Fine grain in the paint
  const img = g.getImageData(0, 0, S, S), d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rnd() - 0.5) * 20;
    d[i] = clamp(d[i] + n, 0, 255); d[i + 1] = clamp(d[i + 1] + n, 0, 255); d[i + 2] = clamp(d[i + 2] + n * 0.92, 0, 255);
  }
  g.putImageData(img, 0, 0);

  // Faded paint blotches
  for (let i = 0; i < 7; i++) {
    const x = rnd() * S, y = rnd() * S, r = 30 + rnd() * 70;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, rnd() < 0.6 ? 'rgba(70,62,52,0.15)' : 'rgba(255,250,235,0.13)');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // Grime streaks running down
  for (let i = 0; i < 12; i++) {
    const x = rnd() * S, y = rnd() * S * 0.6, len = 30 + rnd() * 90;
    const gr = g.createLinearGradient(0, y, 0, y + len);
    gr.addColorStop(0, 'rgba(38,32,26,0.2)'); gr.addColorStop(1, 'rgba(38,32,26,0)');
    g.fillStyle = gr; g.fillRect(x, y, 2 + rnd() * 5, len);
  }
  // Darker edges (dirt collects in corners)
  const shadeEdge = (x0, y0, x1, y1, rx, ry, rw, rh, a) => {
    const lg = g.createLinearGradient(x0, y0, x1, y1);
    lg.addColorStop(0, 'rgba(20,18,16,' + a + ')'); lg.addColorStop(1, 'rgba(20,18,16,0)');
    g.fillStyle = lg; g.fillRect(rx, ry, rw, rh);
  };
  shadeEdge(0, 0, 0, 30, 0, 0, S, 30, 0.28); shadeEdge(0, S, 0, S - 30, 0, S - 30, S, 30, 0.28);
  shadeEdge(0, 0, 26, 0, 0, 0, 26, S, 0.25); shadeEdge(S, 0, S - 26, 0, S - 26, 0, 26, S, 0.25);

  // Panel seams: dark cut plus a thin catch-light beside it
  const seam = (x1, y1, x2, y2, w) => {
    g.lineCap = 'round';
    g.strokeStyle = 'rgba(18,17,16,0.62)'; g.lineWidth = w || 3; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    g.strokeStyle = 'rgba(255,252,244,0.22)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x1 + 1.5, y1 + 1.5); g.lineTo(x2 + 1.5, y2 + 1.5); g.stroke();
  };
  const frame = () => { seam(14, 14, 242, 14, 2.5); seam(14, 242, 242, 242, 2.5); seam(14, 14, 14, 242, 2.5); seam(242, 14, 242, 242, 2.5); };
  if (kind === 'b') {
    frame();
    seam(14, 92, 242, 92, 3); seam(14, 170, 150, 170, 2.5); seam(150, 92, 150, 242, 2.5);
    // Vent slats
    for (let i = 0; i < 5; i++) {
      g.fillStyle = 'rgba(10,10,10,0.82)'; g.fillRect(170, 108 + i * 10, 56, 5);
      g.fillStyle = 'rgba(255,255,255,0.16)'; g.fillRect(170, 113 + i * 10, 56, 1.5);
    }
    g.strokeStyle = 'rgba(18,17,16,0.65)'; g.lineWidth = 2; g.strokeRect(34, 112, 96, 38);
  } else if (kind === 'metal') {
    seam(0, 128, 256, 128, 2.5); seam(0, 16, 0, 240, 2); seam(256, 16, 256, 240, 2);
    for (let i = 0; i < 64; i++) {
      const y = rnd() * S, x = rnd() * S, len = 14 + rnd() * 60;
      g.strokeStyle = rnd() < 0.5 ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.18)'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + len, y + (rnd() - 0.5) * 3); g.stroke();
    }
  } else {
    frame();
    seam(14, 78, 242, 78, 3); seam(96, 14, 96, 242, 2.5); seam(14, 172, 242, 172, 2.5);
    g.strokeStyle = 'rgba(18,17,16,0.6)'; g.lineWidth = 2; g.strokeRect(112, 92, 112, 62);
    g.fillStyle = 'rgba(24,22,20,0.5)'; g.fillRect(28, 48, 40, 4); g.fillRect(28, 58, 24, 4);
  }

  // Rivets
  const rivet = (x, y) => {
    g.fillStyle = 'rgba(16,15,14,0.65)'; g.beginPath(); g.arc(x, y, 2.6, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,252,244,0.5)'; g.beginPath(); g.arc(x - 0.7, y - 0.7, 1.1, 0, TAU); g.fill();
  };
  for (const x of [26, 88, 168, 230]) { rivet(x, 26); rivet(x, 230); }
  for (const y of [50, 130, 210]) { rivet(26, y); rivet(230, y); }

  // Paint chips that show primer / bare metal
  for (let i = 0; i < 28; i++) {
    let x, y;
    if (rnd() < 0.6) {
      if (rnd() < 0.5) { x = 14 + rnd() * 228; y = rnd() < 0.5 ? 14 + rnd() * 16 : 226 + rnd() * 16; }
      else { y = 14 + rnd() * 228; x = rnd() < 0.5 ? 14 + rnd() * 16 : 226 + rnd() * 16; }
    } else { x = 20 + rnd() * 216; y = 20 + rnd() * 216; }
    const r = 1.2 + rnd() * 3.2;
    g.fillStyle = rnd() < 0.5 ? 'rgba(58,48,40,0.85)' : 'rgba(126,108,92,0.72)';
    g.beginPath(); g.ellipse(x, y, r * 1.6, r, rnd() * 3, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,250,240,0.25)'; g.beginPath(); g.arc(x - r * 0.4, y - r * 0.4, r * 0.35, 0, TAU); g.fill();
  }
  // Scratches
  for (let i = 0; i < 36; i++) {
    const x = rnd() * S, y = rnd() * S, a = rnd() * TAU, len = 6 + rnd() * 26;
    g.strokeStyle = rnd() < 0.5 ? 'rgba(255,252,244,0.3)' : 'rgba(20,18,16,0.3)'; g.lineWidth = rnd() < 0.25 ? 1.4 : 0.8;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); g.stroke();
  }

  // Roughness: dull paint with rougher grime and shinier scuffs
  const rc = document.createElement('canvas'); rc.width = rc.height = S;
  const rg = rc.getContext('2d');
  rg.fillStyle = '#b6b6b6'; rg.fillRect(0, 0, S, S);
  for (let i = 0; i < 16; i++) {
    const x = rnd() * S, y = rnd() * S, r = 20 + rnd() * 70;
    const gr = rg.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, 'rgba(238,238,238,0.42)'); gr.addColorStop(1, 'rgba(238,238,238,0)');
    rg.fillStyle = gr; rg.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 36; i++) {
    const x = rnd() * S, y = rnd() * S, a = rnd() * TAU, len = 8 + rnd() * 30;
    rg.strokeStyle = 'rgba(88,88,88,0.5)'; rg.lineWidth = 1; rg.beginPath(); rg.moveTo(x, y); rg.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); rg.stroke();
  }
  rg.strokeStyle = 'rgba(228,228,228,0.7)'; rg.lineWidth = 4;
  if (kind === 'metal') { rg.beginPath(); rg.moveTo(0, 128); rg.lineTo(S, 128); rg.stroke(); }
  else { rg.strokeRect(14, 14, 228, 228); if (kind === 'b') { rg.beginPath(); rg.moveTo(14, 92); rg.lineTo(242, 92); rg.moveTo(150, 92); rg.lineTo(150, 242); rg.stroke(); } else { rg.beginPath(); rg.moveTo(14, 78); rg.lineTo(242, 78); rg.moveTo(96, 14); rg.lineTo(96, 242); rg.stroke(); } }

  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
  const rough = new THREE.CanvasTexture(rc);
  for (const t of [map, rough]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = texAniso; t.userData.shared = true; }
  return { map, rough };
}

// Weathered stencil markings (cached per label)
const stencilCache = new Map();
function makeStencilTexture(label, colorCss) {
  const key = label + '|' + colorCss;
  if (stencilCache.has(key)) return stencilCache.get(key);
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = colorCss; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 84px "Arial Black", Impact, "Bahnschrift", sans-serif';
  g.fillText(label, 128, 58, 226);
  g.fillRect(18, 106, 220, 8);
  g.fillRect(18, 118, 96, 4);
  const r = mulberry32(label.charCodeAt(0) * 97 + label.length * 31);
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 180; i++) {
    g.fillStyle = 'rgba(0,0,0,' + (0.25 + r() * 0.5).toFixed(2) + ')';
    const s = 0.6 + r() * 2.8; g.fillRect(r() * 256, r() * 128, s, s);
  }
  g.globalCompositeOperation = 'source-over';
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = texAniso; t.userData.shared = true;
  stencilCache.set(key, t); return t;
}

// Worn yellow/black hazard stripes
function makeHazardTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 64;
  const g = c.getContext('2d');
  g.save(); g.beginPath(); g.rect(4, 8, 248, 48); g.clip();
  g.fillStyle = '#e8b024'; g.fillRect(0, 0, 256, 64);
  g.fillStyle = '#181614';
  for (let x = -64; x < 280; x += 40) { g.beginPath(); g.moveTo(x, 64); g.lineTo(x + 20, 64); g.lineTo(x + 60, 0); g.lineTo(x + 40, 0); g.closePath(); g.fill(); }
  g.restore();
  const r = mulberry32(77);
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 160; i++) { g.fillStyle = 'rgba(0,0,0,' + (0.2 + r() * 0.6).toFixed(2) + ')'; const s = 1 + r() * 4; g.fillRect(r() * 256, r() * 64, s, s); }
  g.globalCompositeOperation = 'source-over';
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = texAniso; t.userData.shared = true;
  return t;
}

const armorMaps = { a: makeArmorMaps(101, 'a'), b: makeArmorMaps(207, 'b'), metal: makeArmorMaps(311, 'metal') };
const hazardTex = makeHazardTexture();

// Soft image-based lighting so metal parts pick up the dusk sky and fires.
function buildEnvMap() {
  const pm = new THREE.PMREMGenerator(renderer);
  const es = new THREE.Scene();
  const sky = new THREE.Mesh(new THREE.SphereGeometry(40, 24, 16), new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide }));
  es.add(sky);
  const card = (hex, mul, w, h, x, y, z) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(mul), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 2, 0); es.add(m);
  };
  card(0xffd9b0, 8, 12, 12, -26, 30, 16);   // sun highlight
  card(0x9cc4ff, 1.7, 28, 28, 6, 34, -6);    // cool open sky
  card(0xff7a2a, 4, 7, 3, 22, 2.5, 14);      // fire glow
  card(0xff8a35, 3, 6, 3, -20, 2.5, -16);    // fire glow
  card(0x6fb7ff, 2.2, 10, 3, -8, 6, 26);     // cool front fill
  const ground = new THREE.Mesh(new THREE.CircleGeometry(40, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x5a4634).multiplyScalar(0.7) }));
  ground.rotation.x = -HALF_PI; ground.position.y = -3; es.add(ground);
  const rt = pm.fromScene(es, 0.035, 0.1, 120);
  pm.dispose();
  es.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
  return rt.texture;
}

const skyTex = makeSkyTexture();
const glowTex = makeGlowTexture();
const smokeTex = makeSmokeTexture();
const exclaimTex = makeExclaimTexture();
const floorTex = makeFloorTexture();
const ringGeo = new THREE.RingGeometry(0.76, 1.0, 44);
const sphereGeo = new THREE.SphereGeometry(1, 12, 10);

// Reflection map used by the robots only (the world keeps its cheaper materials).
const mechEnvTex = buildEnvMap();

/* =========================================================
   WORLD: sky, lights, arena, ruined city, fires, rubble
   ========================================================= */
const skyDome = new THREE.Mesh(
  new THREE.SphereGeometry(250, 48, 24),
  new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false, depthWrite: false })
);
skyDome.renderOrder = -10;
scene.add(skyDome);

const hemi = new THREE.HemisphereLight(0xb4cdf0, 0x6a5040, 1.55);
scene.add(hemi);

const sun = new THREE.DirectionalLight(0xffd6a8, 3.4);
sun.position.set(-33, 46, 21);
sun.castShadow = true;
const SHADOW_SIZE = liteGpu ? 1024 : 2048;
sun.shadow.mapSize.set(SHADOW_SIZE, SHADOW_SIZE);
// The shadow box follows the player (see updateCamera), so it stays tight and sharp
// over the big arena. 2048 texels over 60 units is about 3 cm per texel.
const SHADOW_HALF = 30;
sun.shadow.camera.left = -SHADOW_HALF; sun.shadow.camera.right = SHADOW_HALF;
sun.shadow.camera.top = SHADOW_HALF; sun.shadow.camera.bottom = -SHADOW_HALF;
sun.shadow.camera.near = 8; sun.shadow.camera.far = 120;
sun.shadow.bias = -0.00035;
sun.shadow.normalBias = 0.03;
scene.add(sun);
scene.add(sun.target);

const fillLight = new THREE.DirectionalLight(0x82b0ec, 1.15);
fillLight.position.set(18, 14, -20);
scene.add(fillLight);

// Arena platform
const arenaMat = new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.9, metalness: 0.04, color: 0xffffff });
const platform = new THREE.Mesh(new THREE.CircleGeometry(PLATFORM_R, 128), arenaMat);
platform.rotation.x = -HALF_PI;
platform.receiveShadow = true;
scene.add(platform);

// The platform sits 6 cm above the top cap of this base cylinder. Without the gap the
// dark cap and the floor fight for the same depth pixels and paint black wedges on the floor.
const baseCyl = new THREE.Mesh(new THREE.CylinderGeometry(PLATFORM_R + 0.15, PLATFORM_R + 0.35, 0.5, 128), new THREE.MeshStandardMaterial({ color: 0x24262b, roughness: 0.85, metalness: 0.25 }));
baseCyl.position.y = -0.31;
scene.add(baseCyl);

const rim = new THREE.Mesh(new THREE.TorusGeometry(PLATFORM_R - 0.05, 0.16, 8, 160), new THREE.MeshStandardMaterial({ color: 0x34383d, roughness: 0.5, metalness: 0.75 }));
rim.rotation.x = -HALF_PI; rim.position.y = 0.03;
scene.add(rim);

// Cool light strip under the platform lip (futuristic arena edge)
const rimGlow = new THREE.Mesh(new THREE.TorusGeometry(PLATFORM_R + 0.26, 0.05, 6, 160), new THREE.MeshBasicMaterial({ color: 0x49d8ff }));
rimGlow.rotation.x = -HALF_PI; rimGlow.position.y = -0.03;
scene.add(rimGlow);

const groundTex = makeGroundTexture();
const ground = new THREE.Mesh(new THREE.CircleGeometry(190, 64), new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.84, metalness: 0.16 }));
ground.rotation.x = -HALF_PI; ground.position.y = -0.06;
ground.receiveShadow = true;
scene.add(ground);

// --- Futuristic city ring + hazy far skyline ---
const roofMat = new THREE.MeshStandardMaterial({ color: 0x1a2029, roughness: 0.82, metalness: 0.45 });
const roofTrimMat = new THREE.MeshStandardMaterial({ color: 0x2e3947, roughness: 0.55, metalness: 0.6 });
const cityMetal = new THREE.MeshStandardMaterial({ color: 0x3b4858, roughness: 0.5, metalness: 0.66 });
const brokenMat = new THREE.MeshStandardMaterial({ color: 0x3a3634, roughness: 0.96, metalness: 0.03 });
const girderMat = new THREE.MeshStandardMaterial({ color: 0x241f1c, roughness: 0.72, metalness: 0.5 });
const beaconRedMat = new THREE.MeshBasicMaterial({ color: 0xff3b2f });
const beaconCyanMat = new THREE.MeshBasicMaterial({ color: 0x63e6ff });
// Muted LED and sign colours: real city lights at dusk, not cartoon neon.
const ringAccentHex = [0x7fd0e6, 0xe89ac9, 0xf0b25e, 0x8fd8b0, 0xa6aff0];
const ringAccentCss = ['#7fd0e6', '#e89ac9', '#f0b25e', '#8fd8b0', '#a6aff0'];
const ringNeon = ringAccentHex.map((h) => new THREE.MeshBasicMaterial({ color: h }));
// Dimmer version for thin architectural strip lights on the towers
const ringNeonSoft = ringAccentHex.map((h) => new THREE.MeshBasicMaterial({ color: new THREE.Color(h).multiplyScalar(0.5) }));
const ringFacades = ringAccentCss.map((c, i) => makeTowerFacade(101 + i * 17, c, false));
const farFacades = [makeTowerFacade(500, '#8fd0e6', true), makeTowerFacade(531, '#f0b26a', true), makeTowerFacade(562, '#e89ac9', true)];
const cityBeacons = [];
const holoFlicker = [];
const skyCraft = [];
const SIGN_LABELS = ['ORBITAL', 'NOVA CORP', 'HYPERION', 'SYNTH', 'AETHER', 'KESTREL', 'VOLT', 'ZENITH', 'MECHFALL', 'AXIOM', 'NEXUS', 'HELIX'];

// Aircraft-warning beacon that blinks in updateAmbient.
function addBeacon(parent, x, y, z, cyan) {
  const m = new THREE.Mesh(sphereGeo, cyan ? beaconCyanMat : beaconRedMat);
  m.position.set(x, y, z); m.scale.setScalar(0.2);
  parent.add(m);
  cityBeacons.push({ mesh: m, phase: erand(0, TAU), speed: erand(1.6, 2.6) });
  return m;
}

// Floating additive holo sign panel that shimmers in updateAmbient.
function addHoloSign(parent, label, accentCss, w, h, x, y, z, rotY) {
  const mat = new THREE.MeshBasicMaterial({ map: makeHoloSign(label, accentCss), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.position.set(x, y, z); if (rotY) m.rotation.y = rotY;
  m.renderOrder = 3;
  parent.add(m);
  holoFlicker.push({ mat, base: 0.82, phase: erand(0, TAU), speed: erand(1.2, 2.4) });
  return m;
}

function addRoofDetails(grp, w, d, h, ni, variant) {
  // Parapet rim around the roof edge
  const ph = 0.5, pt = 0.26;
  for (const sz of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, ph, pt), roofTrimMat);
    p.position.set(0, h + ph / 2 - 0.05, sz * (d / 2 - pt / 2 + 0.1)); grp.add(p);
  }
  for (const sx of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(pt, ph, d + 0.2), roofTrimMat);
    p.position.set(sx * (w / 2 - pt / 2 + 0.1), h + ph / 2 - 0.05, 0); grp.add(p);
  }
  // Dark roof cap
  const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.12, d + 0.04), roofMat);
  cap.position.y = h + 0.04; grp.add(cap);
  // Mechanical plant: AC boxes with a glowing vent strip
  const plantN = liteGpu ? 1 : 2 + (variant % 2);
  for (let k = 0; k < plantN; k++) {
    const uw = w * erand(0.16, 0.34), ud = d * erand(0.16, 0.32), uh = erand(0.6, 1.5);
    const u = new THREE.Mesh(new THREE.BoxGeometry(uw, uh, ud), cityMetal);
    u.position.set(erand(-w * 0.26, w * 0.26), h + uh / 2 + 0.05, erand(-d * 0.26, d * 0.26));
    u.rotation.y = erand(-0.2, 0.2); grp.add(u);
    const v = new THREE.Mesh(new THREE.BoxGeometry(uw * 0.66, 0.12, ud * 0.5), girderMat);
    v.position.set(u.position.x, h + uh + 0.07, u.position.z); v.rotation.y = u.rotation.y; grp.add(v);
  }
  // Antenna mast with a blinking aircraft-warning beacon
  if (variant % 3 !== 2) {
    const mh = erand(2.6, 4.6);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.1, mh, 6), cityMetal);
    mast.position.set(w * 0.26, h + mh / 2, -d * 0.2); grp.add(mast);
    const cross = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 0.06), cityMetal);
    cross.position.set(w * 0.26, h + mh * 0.72, -d * 0.2); grp.add(cross);
    addBeacon(grp, w * 0.26, h + mh + 0.16, -d * 0.2, variant % 4 === 0);
  }
}

function addBuilding(angle, radius, w, d, h, variant, broken) {
  const ni = variant % ringFacades.length;
  const neon = ringNeonSoft[ni], accentCss = ringAccentCss[ni];
  const near = radius < PLATFORM_R + 18;
  const grp = new THREE.Group();
  // Side material with lit windows as an emissive map
  const mkSide = (tw, th) => {
    const tex = ringFacades[ni].map.clone(); tex.needsUpdate = true;
    tex.repeat.set(Math.max(1, Math.round(tw / 17)), Math.max(1, Math.round(th / 32)));
    const em = ringFacades[ni].emis.clone(); em.needsUpdate = true;
    em.repeat.set(tex.repeat.x, tex.repeat.y);
    return new THREE.MeshStandardMaterial({ map: tex, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: broken ? 0.4 : 0.95, color: 0xe8edf4, roughness: 0.62, metalness: 0.18 });
  };
  if (broken) {
    // Ruined tower: damaged top over a dark base, exposed slabs and snapped girders
    const bh = h * 0.82;
    const side = mkSide(w, bh);
    const mats = [side, side, roofMat, roofMat, side, side];
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, bh, d), side);
    body.position.y = bh / 2; body.castShadow = near; body.receiveShadow = true; grp.add(body);
    // Jagged roof stubs
    const s1 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.52, h * 0.14, d * 0.7), mats);
    s1.position.set(-w * 0.22, bh + h * 0.07, d * 0.06); s1.rotation.z = 0.015; s1.castShadow = near; grp.add(s1);
    const s2 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.27, h * 0.2, d * 0.46), mats);
    s2.position.set(w * 0.31, bh + h * 0.1, -d * 0.18); s2.castShadow = near; grp.add(s2);
    // Exposed floor slabs jutting out
    const slabM = new THREE.MeshStandardMaterial({ color: 0x6b6862, roughness: 0.92, metalness: 0.05 });
    for (let k = 0; k < 5; k++) {
      const sl = new THREE.Mesh(new THREE.BoxGeometry(w * erand(0.3, 0.8), 0.22, erand(0.5, 1.4)), slabM);
      sl.position.set(erand(-w * 0.35, w * 0.35), bh + erand(-1.2, h * 0.12), erand(-d * 0.3, d * 0.3));
      sl.rotation.z = erand(-0.12, 0.12); grp.add(sl);
    }
    // Snapped girder stubs
    for (let k = 0; k < 6; k++) {
      const gd = new THREE.Mesh(new THREE.BoxGeometry(0.12, erand(1.2, 3.4), 0.12), girderMat);
      gd.position.set(erand(-w * 0.42, w * 0.42), bh + erand(0.3, 1.6), erand(-d * 0.42, d * 0.42));
      gd.rotation.set(erand(-0.35, 0.35), erand(0, 3), erand(-0.35, 0.35)); grp.add(gd);
    }
    // Smouldering ember glow in some ruins
    if (variant % 3 === 0) {
      const ember = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xff7a2a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.42 }));
      ember.position.set(erand(-w * 0.15, w * 0.15), bh + 0.8, erand(-d * 0.15, d * 0.15)); ember.scale.set(6, 5, 1); grp.add(ember);
    }
    // Fallen debris at the base
    for (let k = 0; k < 4; k++) {
      const chunk = new THREE.Mesh(new THREE.BoxGeometry(erand(0.8, 2.2), erand(0.5, 1.3), erand(0.8, 2.0)), brokenMat);
      chunk.position.set(erand(-w * 0.44, w * 0.44), erand(0.3, 1.4), erand(-d * 0.44, d * 0.44));
      chunk.rotation.set(erand(0, 3), erand(0, 3), erand(0, 3)); chunk.castShadow = near; grp.add(chunk);
    }
  } else if (h >= 20) {
    // Stepped skyscraper: wide lower shaft, slimmer mid tier and crown
    const h1 = h * 0.6, h2 = h * 0.25, h3 = h * 0.15;
    const tiers = [
      { w: w, d: d, h: h1, y: 0 },
      { w: w * 0.78, d: d * 0.78, h: h2, y: h1 },
      { w: w * 0.56, d: d * 0.56, h: h3, y: h1 + h2 }
    ];
    for (const t of tiers) {
      const side = mkSide(t.w, t.h);
      const m = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.d), side);
      m.position.y = t.y + t.h / 2; m.castShadow = near; m.receiveShadow = true; grp.add(m);
    }
    // Glowing ledge trims between the tiers
    for (const y of [h1, h1 + h2]) {
      const tw = y === h1 ? w * 0.82 : w * 0.6;
      const trim = new THREE.Mesh(new THREE.BoxGeometry(tw, 0.26, d * (y === h1 ? 0.82 : 0.6)), roofTrimMat);
      trim.position.y = y + 0.1; grp.add(trim);
    }
    const trimLight = new THREE.Mesh(new THREE.BoxGeometry(w * 0.805, 0.08, d * 0.805), neon);
    trimLight.position.y = h1 + 0.29; grp.add(trimLight);
    addRoofDetails(grp, w * 0.56, d * 0.56, h, ni, variant);
  } else {
    // Mid-rise block with neon cornice and roof plant
    const side = mkSide(w, h);
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), side);
    body.position.y = h / 2; body.castShadow = near; body.receiveShadow = true; grp.add(body);
    const band = new THREE.Mesh(new THREE.BoxGeometry(w + 0.24, 0.22, d + 0.24), roofTrimMat);
    band.position.y = h - 0.72; grp.add(band);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(w + 0.27, 0.06, d + 0.27), neon);
    strip.position.y = h - 0.87; grp.add(strip);
    addRoofDetails(grp, w, d, h, ni, variant);
  }
  // Street-level holographic sign facing the arena
  const label = SIGN_LABELS[variant % SIGN_LABELS.length];
  const sw = Math.min(w * 0.54, 5.6);
  const sy = broken ? Math.max(4.5, h * 0.42) : Math.min(h * 0.7, 12);
  addHoloSign(grp, label, accentCss, sw, sw * 0.25, -w / 2 - 0.09, sy, 0, -HALF_PI);
  // Street-level glass lobby for the towers nearest the arena
  if (!broken && near) {
    const lb = makeLobbyFacade(accentCss);
    const rep = Math.max(1, Math.round((w + d) / 15));
    const lmap = lb.map.clone(); lmap.needsUpdate = true; lmap.repeat.set(rep, 1);
    const lemi = lb.emis.clone(); lemi.needsUpdate = true; lemi.repeat.set(rep, 1);
    const lmat = new THREE.MeshStandardMaterial({ map: lmap, emissiveMap: lemi, emissive: 0xffffff, emissiveIntensity: 0.8, color: 0xffffff, roughness: 0.5, metalness: 0.1 });
    const lobby = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, 3.4, d + 0.16), lmat);
    lobby.position.y = 1.7; lobby.receiveShadow = true; grp.add(lobby);
  }
  grp.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
  grp.rotation.y = -angle + erand(-0.25, 0.25);
  scene.add(grp);
  return grp;
}

for (let i = 0; i < 16; i++) {
  const a = (i / 16) * TAU + erand(-0.1, 0.1);
  const radius = erand(PLATFORM_R + 12, PLATFORM_R + 24);
  const h = erand(16, 36) * (i % 5 === 0 ? 0.55 : 1);
  addBuilding(a, radius, erand(7.5, 12.5), erand(7, 12), h, i, i % 3 !== 1);
}

// Far skyline towers with lit windows, stepped crowns, spires and beacons
function addFarTower(angle, radius, w, d, h, fi, spire, beacon) {
  const ff = farFacades[fi % farFacades.length];
  const tex = ff.map.clone(); tex.needsUpdate = true;
  tex.repeat.set(Math.max(1, Math.round(w / 15)), Math.max(1, Math.round(h / 34)));
  const em = ff.emis.clone(); em.needsUpdate = true; em.repeat.set(tex.repeat.x, tex.repeat.y);
  const mat = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: 0.85, color: 0xd4dde8, roughness: 0.7, metalness: 0.18 });
  const grp = new THREE.Group();
  const h1 = h * 0.7, h2 = h * 0.2, h3 = h * 0.1;
  const tiers = [
    { w: w, d: d, h: h1, y: 0 },
    { w: w * 0.72, d: d * 0.72, h: h2, y: h1 },
    { w: w * 0.46, d: d * 0.46, h: h3, y: h1 + h2 }
  ];
  for (const t of tiers) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.d), mat);
    m.position.y = t.y + t.h / 2 - 0.4; grp.add(m);
  }
  // Metal ledge on the setback with a thin strip light under it
  const band = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.5, d + 0.4), roofTrimMat);
  band.position.y = h1 - 0.35; grp.add(band);
  const strip = new THREE.Mesh(new THREE.BoxGeometry(w + 0.42, 0.1, d + 0.42), ringNeonSoft[fi % ringNeonSoft.length]);
  strip.position.y = h1 - 0.63; grp.add(strip);
  const topY = h - 0.4;
  if (spire) {
    const sh = h * erand(0.16, 0.3);
    const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.5, sh, 6), cityMetal);
    sp.position.y = topY + sh / 2; grp.add(sp);
    if (beacon) addBeacon(grp, 0, topY + sh + 0.3, 0, fi % 2 === 0);
  } else if (beacon) {
    addBeacon(grp, 0, topY + 0.5, 0, fi % 2 === 0);
  }
  grp.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
  grp.rotation.y = -angle + erand(-0.3, 0.3);
  scene.add(grp);
  return grp;
}
const farN = liteGpu ? 16 : 26;
for (let i = 0; i < farN; i++) {
  const a = (i / farN) * TAU + erand(-0.08, 0.08);
  const radius = erand(PLATFORM_R + 42, PLATFORM_R + 86);
  const h = erand(28, 82) * (i % 5 === 0 ? 1.3 : 1);
  addFarTower(a, radius, erand(11, 19), erand(11, 19), h, i, i % 2 === 0, i % 3 === 0);
}
// Landmark megatowers in the haze
const megaN = liteGpu ? 3 : 5;
for (let i = 0; i < megaN; i++) {
  const a = (i / megaN) * TAU + 0.5 + erand(-0.15, 0.15);
  const radius = erand(PLATFORM_R + 96, PLATFORM_R + 122);
  addFarTower(a, radius, erand(16, 22), erand(16, 22), erand(92, 128), i + 1, true, true);
}

// Sky traffic: elevated lanes of flying vehicles looping around the city
for (let i = 0; i < 18; i++) {
  const r = erand(PLATFORM_R + 16, PLATFORM_R + 78);
  const y = erand(16, 48);
  const dir = i % 2 === 0 ? 1 : -1;
  const speed = erand(0.045, 0.115) * dir;
  const g = new THREE.Group();
  const headMat = new THREE.SpriteMaterial({ map: glowTex, color: [0xfff1cf, 0x9fe6ff, 0xffd27a, 0xff8fb8][i % 4], blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.85 });
  const tailMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xff4a3a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.7 });
  const head = new THREE.Sprite(headMat); head.scale.set(2.4, 1.0, 1);
  const tail = new THREE.Sprite(tailMat); tail.scale.set(1.4, 0.7, 1);
  g.add(head, tail);
  scene.add(g);
  skyCraft.push({ g, head, tail, r, y, a: erand(0, TAU), speed, bob: erand(0, TAU), len: erand(0.007, 0.012) * dir });
}

// Low broken barriers just outside the ring
for (let i = 0; i < 9; i++) {
  const a = (i / 9) * TAU + 0.34 + erand(-0.08, 0.08);
  const r = erand(PLATFORM_R + 2.6, PLATFORM_R + 3.8), w = erand(3.6, 6.2), h = erand(1.0, 2.0);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.8), brokenMat);
  wall.position.set(Math.cos(a) * r, h / 2 - 0.03, Math.sin(a) * r);
  wall.rotation.y = -a - HALF_PI; wall.rotation.z = erand(-0.03, 0.03);
  wall.castShadow = true; wall.receiveShadow = true;
  scene.add(wall);
}

// Rubble chunks and broken slabs (instanced)
const dummy = new THREE.Object3D();
const rubbleMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, metalness: 0.03, flatShading: true });
const rubbleGeo = new THREE.DodecahedronGeometry(0.6, 0);
const RUBBLE_N = 220;
const rubble = new THREE.InstancedMesh(rubbleGeo, rubbleMat, RUBBLE_N);
rubble.castShadow = true; rubble.receiveShadow = true;
const _col = new THREE.Color();
for (let i = 0; i < RUBBLE_N; i++) {
  const a = erand(0, TAU);
  const nearEdge = i % 3 === 0;
  const rr = nearEdge ? erand(PLATFORM_R + 0.35, PLATFORM_R + 1.2) : erand(PLATFORM_R + 1.4, PLATFORM_R + 10);
  const s = erand(0.5, 1.7) * (nearEdge ? 0.48 : (rr > PLATFORM_R + 7 ? 1.3 : 1));
  dummy.position.set(Math.cos(a) * rr, s * 0.22, Math.sin(a) * rr);
  dummy.rotation.set(erand(0, TAU), erand(0, TAU), erand(0, TAU));
  dummy.scale.set(s * erand(0.8, 1.7), s * erand(0.5, 1.0), s * erand(0.8, 1.6));
  dummy.updateMatrix();
  rubble.setMatrixAt(i, dummy.matrix);
  _col.setHSL(0.07, 0.08, erand(0.15, 0.34));
  rubble.setColorAt(i, _col);
}
rubble.instanceMatrix.needsUpdate = true;
if (rubble.instanceColor) rubble.instanceColor.needsUpdate = true;
scene.add(rubble);

const slabMat = new THREE.MeshStandardMaterial({ color: 0x4a4540, roughness: 0.94, metalness: 0.04 });
const SLAB_N = 46;
const slabs = new THREE.InstancedMesh(new THREE.BoxGeometry(2.4, 0.28, 1.35), slabMat, SLAB_N);
slabs.castShadow = true; slabs.receiveShadow = true;
for (let i = 0; i < SLAB_N; i++) {
  const a = erand(0, TAU), rr = erand(PLATFORM_R + 1.2, PLATFORM_R + 9);
  dummy.position.set(Math.cos(a) * rr, 0.18 + erand(0, 0.25), Math.sin(a) * rr);
  dummy.rotation.set(erand(-0.3, 0.3), erand(0, TAU), erand(-0.3, 0.3));
  const s = erand(0.7, 1.5); dummy.scale.set(s, erand(0.7, 1.2), s);
  dummy.updateMatrix(); slabs.setMatrixAt(i, dummy.matrix);
}
slabs.instanceMatrix.needsUpdate = true;
scene.add(slabs);

/* =========================================================
   ARENA CITY: futuristic cover blocks on the battle field
   Bots, rockets and bullets collide with these boxes, so both
   sides can hide behind them and must move around them.
   ========================================================= */
const COVERS = [
  // Tall towers: spread in a ring with wide lanes between them
  { x: -12, z: 5, w: 6.5, d: 6.5, h: 9.5, kind: 'tower', hue: 0 },
  { x: 12, z: 5, w: 6.5, d: 6.5, h: 11, kind: 'tower', hue: 1 },
  { x: -11, z: -16, w: 7, d: 6.5, h: 8.5, kind: 'tower', hue: 2 },
  { x: 11, z: -16, w: 7, d: 6.5, h: 10.5, kind: 'tower', hue: 3 },
  { x: -23, z: -5, w: 5.5, d: 6, h: 7.5, kind: 'tower', hue: 1 },
  { x: 23, z: -5, w: 5.5, d: 6, h: 9, kind: 'tower', hue: 0 },
  { x: 0, z: -18, w: 6, d: 5, h: 9, kind: 'tower', hue: 1 },
  // Low kiosks and shops
  { x: 0, z: 0, w: 4.6, d: 4.6, h: 4.4, kind: 'kiosk', hue: 2 },
  { x: -8.5, z: 23.5, w: 5, d: 3.2, h: 3.4, kind: 'kiosk', hue: 0 },
  { x: 8.5, z: 23.5, w: 5, d: 3.2, h: 3.4, kind: 'kiosk', hue: 1 },
  // Barricades (too tall to shoot over, too short to hide the whole bot)
  { x: -3.4, z: 8.6, w: 3.6, d: 1.2, h: 3.0, kind: 'barrier', hue: 2 },
  { x: 3.4, z: 8.6, w: 3.6, d: 1.2, h: 3.0, kind: 'barrier', hue: 2 },
  { x: 0, z: 14.5, w: 4.0, d: 1.2, h: 3.0, kind: 'barrier', hue: 0 },
  { x: -4.6, z: -10, w: 1.2, d: 4.4, h: 3.0, kind: 'barrier', hue: 1 },
  { x: 4.6, z: -10, w: 1.2, d: 4.4, h: 3.0, kind: 'barrier', hue: 1 },
  { x: -15, z: 20, w: 1.2, d: 4.0, h: 3.0, kind: 'barrier', hue: 3 },
  { x: 15, z: 20, w: 1.2, d: 4.0, h: 3.0, kind: 'barrier', hue: 3 }
];

// The small fight-field blocks and shops use the same realistic facades as the ring towers.
const cityNeonMats = ringAccentHex.map((h) => new THREE.MeshBasicMaterial({ color: h }));
const citySoftMats = ringNeonSoft;
const cityRoofMat = new THREE.MeshStandardMaterial({ color: 0x1b212b, roughness: 0.85, metalness: 0.35 });
const cityBaseMat = new THREE.MeshStandardMaterial({ color: 0x4a525c, roughness: 0.78, metalness: 0.22 });
const cityMetalMat = new THREE.MeshStandardMaterial({ color: 0x27303b, roughness: 0.78, metalness: 0.35 });
const cityDarkMat = new THREE.MeshStandardMaterial({ color: 0x131920, roughness: 0.8, metalness: 0.3 });
const paneGlowMat = new THREE.MeshBasicMaterial({ color: 0xffd9a6 });
const hazardBandMat = new THREE.MeshStandardMaterial({ color: 0xc99a2e, roughness: 0.72, metalness: 0.18 });

function buildCoverBlock(c) {
  const g = new THREE.Group();
  g.position.set(c.x, 0, c.z);
  const ni = c.hue % cityNeonMats.length, neon = citySoftMats[ni];
  // Thin guide light along the curb of the dark pad under the block
  const outline = new THREE.Mesh(new THREE.BoxGeometry(c.w + 1.5, 0.04, c.d + 1.5), neon);
  outline.position.y = 0.022; g.add(outline);
  const pad = new THREE.Mesh(new THREE.BoxGeometry(c.w + 1.34, 0.12, c.d + 1.34), cityDarkMat);
  pad.position.y = 0.06; pad.receiveShadow = true; g.add(pad);

  if (c.kind === 'tower') {
    const fac = ringFacades[ni];
    const tex = fac.map.clone(); tex.needsUpdate = true;
    tex.repeat.set(Math.max(0.35, c.w / 14.4), Math.max(0.25, c.h / 32));
    const em = fac.emis.clone(); em.needsUpdate = true;
    em.repeat.set(tex.repeat.x, tex.repeat.y);
    const side = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: 0.95, color: 0xe8edf4, roughness: 0.62, metalness: 0.18 });
    const mats = [side, side, cityRoofMat, cityRoofMat, side, side];
    const body = new THREE.Mesh(new THREE.BoxGeometry(c.w, c.h, c.d), mats);
    body.position.y = c.h / 2; body.castShadow = true; body.receiveShadow = true; g.add(body);
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.5, 0.9, c.d + 0.5), cityBaseMat);
    plinth.position.y = 0.45; plinth.castShadow = true; plinth.receiveShadow = true; g.add(plinth);
    // Metal cornice with a thin light strip under it
    const band = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.34, 0.3, c.d + 0.34), cityDarkMat);
    band.position.y = c.h - 0.62; g.add(band);
    const corniceLight = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.36, 0.07, c.d + 0.36), neon);
    corniceLight.position.y = c.h - 0.82; g.add(corniceLight);
    // Roof cap, unit box, mast and beacon
    const cap = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.5, 0.4, c.d + 0.5), cityRoofMat);
    cap.position.y = c.h + 0.2; cap.castShadow = true; g.add(cap);
    const unit = new THREE.Mesh(new THREE.BoxGeometry(c.w * 0.42, 1.3, c.d * 0.42), cityMetalMat);
    unit.position.set(c.w * 0.16, c.h + 1.05, -c.d * 0.14); unit.castShadow = true; g.add(unit);
    const uCap = new THREE.Mesh(new THREE.BoxGeometry(c.w * 0.44, 0.14, c.d * 0.44), cityRoofMat);
    uCap.position.set(c.w * 0.16, c.h + 1.78, -c.d * 0.14); g.add(uCap);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 3.4, 8), cityMetalMat);
    mast.position.set(-c.w * 0.28, c.h + 2.1, c.d * 0.24); g.add(mast);
    const beacon = new THREE.Mesh(sphereGeo, beaconRedMat);
    beacon.scale.setScalar(0.15);
    beacon.position.set(-c.w * 0.28, c.h + 3.86, c.d * 0.24); g.add(beacon);
    cityBeacons.push({ mesh: beacon, phase: erand(0, TAU), speed: erand(1.6, 2.6) });
    // Holo signs on the two wide walls
    for (const s of [1, -1]) {
      const sign = new THREE.Mesh(new THREE.BoxGeometry(c.w * 0.56, 1.15, 0.16), cityDarkMat);
      sign.position.set(0, c.h - 2.2, s * (c.d / 2 + 0.09)); g.add(sign);
      const signLight = new THREE.Mesh(new THREE.BoxGeometry(c.w * 0.46, 0.06, 0.05), neon);
      signLight.position.set(0, c.h - 2.76, s * (c.d / 2 + 0.17)); g.add(signLight);
    }
    const towerLabel = ['ORBITAL', 'NOVA CORP', 'HYPERION', 'SYNTH'][ni];
    for (const s of [1, -1]) {
      addHoloSign(g, towerLabel, ringAccentCss[ni], Math.min(c.w * 0.62, 4.2), Math.min(c.w * 0.25, 1.2), 0, c.h - 3.75, s * (c.d / 2 + 0.22), s < 0 ? Math.PI : 0);
    }
  } else if (c.kind === 'kiosk') {
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.4, 0.4, c.d + 0.4), cityDarkMat);
    plinth.position.y = 0.2; plinth.receiveShadow = true; g.add(plinth);
    const body = new THREE.Mesh(new THREE.BoxGeometry(c.w, c.h - 0.9, c.d), cityBaseMat);
    body.position.y = 0.4 + (c.h - 0.9) / 2; body.castShadow = true; body.receiveShadow = true; g.add(body);
    const band = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.16, 0.18, c.d + 0.16), cityMetalMat);
    band.position.y = c.h - 0.74; g.add(band);
    const roofStrip = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.2, 0.06, c.d + 0.2), neon);
    roofStrip.position.y = c.h - 0.88; g.add(roofStrip);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.7, 0.3, c.d + 0.7), cityRoofMat);
    roof.position.y = c.h - 0.15; roof.castShadow = true; g.add(roof);
    const unit = new THREE.Mesh(new THREE.BoxGeometry(c.w * 0.3, 0.5, c.d * 0.3), cityMetalMat);
    unit.position.set(-c.w * 0.16, c.h + 0.25, 0); unit.castShadow = true; g.add(unit);
    // Shop front: dark sign board with glowing bars and lit windows
    for (const s of [1, -1]) {
      const zf = s * (c.d / 2 + 0.05);
      const pane = new THREE.Mesh(new THREE.BoxGeometry(c.w * 0.72, 0.95, 0.06), paneGlowMat);
      pane.position.set(0, 1.35, zf); g.add(pane);
      for (let k = -2; k <= 2; k++) {
        const mull = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.02, 0.08), cityDarkMat);
        mull.position.set(k * c.w * 0.165, 1.35, zf + s * 0.01); g.add(mull);
      }
      const sign = new THREE.Mesh(new THREE.BoxGeometry(c.w * 0.66, 0.78, 0.14), cityDarkMat);
      sign.position.set(0, c.h - 1.35, s * (c.d / 2 + 0.1)); g.add(sign);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(c.w * 0.52, 0.3, 0.06), neon);
      bar.position.set(0, c.h - 1.35, s * (c.d / 2 + 0.19)); g.add(bar);
      const awning = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.3, 0.1, 0.7), cityMetalMat);
      awning.position.set(0, c.h - 0.98, s * (c.d / 2 + 0.32)); awning.castShadow = true; g.add(awning);
      addHoloSign(g, ['RAMEN', '24H', 'MECHS', 'FUEL'][ni], ringAccentCss[ni], c.w * 0.54, 0.62, 0, c.h - 1.35, s * (c.d / 2 + 0.25), s < 0 ? Math.PI : 0);
    }
    // Steel corner posts
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, c.h - 1.1, 0.12), cityMetalMat);
      post.position.set(sx * (c.w / 2 - 0.05), 0.45 + (c.h - 1.1) / 2, sz * (c.d / 2 - 0.05)); g.add(post);
    }
  } else {
    // Barricade: concrete-steel block with panel lines, a hazard stripe, top rail and glowing end posts
    const body = new THREE.Mesh(new THREE.BoxGeometry(c.w, c.h - 0.4, c.d), cityBaseMat);
    body.position.y = 0.4 + (c.h - 0.4) / 2; body.castShadow = true; body.receiveShadow = true; g.add(body);
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.3, 0.42, c.d + 0.3), cityDarkMat);
    plinth.position.y = 0.21; plinth.receiveShadow = true; g.add(plinth);
    // Recessed dark bands on the two long faces
    const alongX = c.w >= c.d;
    for (const s of [1, -1]) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(alongX ? c.w * 0.72 : 0.08, 0.62, alongX ? 0.08 : c.d * 0.72), cityDarkMat);
      band.position.set(alongX ? 0 : s * (c.w / 2 + 0.03), 1.2, alongX ? s * (c.d / 2 + 0.03) : 0); g.add(band);
    }
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.05, 0.12, c.d + 0.05), hazardBandMat);
    stripe.position.y = c.h * 0.6; g.add(stripe);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.18, 0.24, c.d + 0.18), cityDarkMat);
    rail.position.y = c.h - 0.11; rail.castShadow = true; g.add(rail);
    if (alongX) {
      for (const sx of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, c.h - 0.6, c.d + 0.06), cityMetalMat);
        post.position.set(sx * (c.w / 2 - 0.12), 0.4 + (c.h - 0.62) / 2, 0); g.add(post);
      }
    } else {
      for (const sz of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.06, c.h - 0.6, 0.14), cityMetalMat);
        post.position.set(0, 0.4 + (c.h - 0.62) / 2, sz * (c.d / 2 - 0.12)); g.add(post);
      }
    }
    const railLight = new THREE.Mesh(new THREE.BoxGeometry(alongX ? c.w * 0.5 : c.d * 0.3, 0.05, alongX ? c.d * 0.3 : c.d * 0.5), neon);
    railLight.position.y = c.h + 0.02; g.add(railLight);
  }
  scene.add(g);
  return g;
}
for (const c of COVERS) buildCoverBlock(c);

// --- Cover collision helpers ---
// Any cover box at this point (bullets pass y and a small pad).
function coverHit(x, y, z, pad) {
  for (const c of COVERS) {
    if (y < c.h + 0.12 && Math.abs(x - c.x) < c.w / 2 + pad && Math.abs(z - c.z) < c.d / 2 + pad) return c;
  }
  return null;
}
// Push a round body (player, enemy, pickup) out of every cover box it overlaps.
function resolveCover(o, r, alt) {
  let hit = false;
  for (const c of COVERS) {
    // A flying bot above a block passes over it.
    if (alt && alt > c.h - 0.4) continue;
    const hx = c.w / 2 + r, hz = c.d / 2 + r, dx = o.x - c.x, dz = o.z - c.z;
    if (Math.abs(dx) < hx && Math.abs(dz) < hz) {
      if (hx - Math.abs(dx) < hz - Math.abs(dz)) o.x = c.x + (dx < 0 ? -1 : 1) * hx;
      else o.z = c.z + (dz < 0 ? -1 : 1) * hz;
      hit = true;
    }
  }
  return hit;
}
// First cover box crossed by a flat segment (slab test). Entry point is stored in _seg.
const _seg = { t: 1, c: null };
function segmentCover(x1, z1, x2, z2) {
  const dx = x2 - x1, dz = z2 - z1;
  let bt = 1, bc = null;
  for (const c of COVERS) {
    const minX = c.x - c.w / 2, maxX = c.x + c.w / 2, minZ = c.z - c.d / 2, maxZ = c.z + c.d / 2;
    let t0 = 0, t1 = 1;
    if (Math.abs(dx) < 1e-6) { if (x1 < minX || x1 > maxX) continue; }
    else { let a = (minX - x1) / dx, b = (maxX - x1) / dx; if (a > b) { const q = a; a = b; b = q; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) continue; }
    if (Math.abs(dz) < 1e-6) { if (z1 < minZ || z1 > maxZ) continue; }
    else { let a = (minZ - z1) / dz, b = (maxZ - z1) / dz; if (a > b) { const q = a; a = b; b = q; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) continue; }
    if (t0 < bt) { bt = t0; bc = c; }
  }
  _seg.t = bt; _seg.c = bc;
  return bc;
}
function hasLOS(x1, z1, x2, z2) { return !segmentCover(x1, z1, x2, z2); }
// 3D ray against the cover boxes. Returns the entry distance (clamped to maxT).
function rayCoverT(ox, oy, oz, dx, dy, dz, maxT, pad, topPad) {
  const p = pad || 0, tp = topPad || 0;
  let best = maxT;
  for (const c of COVERS) {
    const minX = c.x - c.w / 2 - p, maxX = c.x + c.w / 2 + p, minZ = c.z - c.d / 2 - p, maxZ = c.z + c.d / 2 + p, top = c.h + tp;
    let t0 = 0, t1 = best;
    if (Math.abs(dx) < 1e-6) { if (ox < minX || ox > maxX) continue; }
    else { let a = (minX - ox) / dx, b = (maxX - ox) / dx; if (a > b) { const q = a; a = b; b = q; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) continue; }
    if (Math.abs(dy) < 1e-6) { if (oy < 0 || oy > top) continue; }
    else { let a = (0 - oy) / dy, b = (top - oy) / dy; if (a > b) { const q = a; a = b; b = q; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) continue; }
    if (Math.abs(dz) < 1e-6) { if (oz < minZ || oz > maxZ) continue; }
    else { let a = (minZ - oz) / dz, b = (maxZ - oz) / dz; if (a > b) { const q = a; a = b; b = q; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) continue; }
    if (t0 < best) best = t0;
  }
  return best;
}

// Fires around the arena rim
const fires = [];
const flameDefs = [
  { ang: 0.25, r: PLATFORM_R + 3.3 }, { ang: 1.28, r: PLATFORM_R + 3.8 }, { ang: 2.38, r: PLATFORM_R + 3.2 },
  { ang: 3.55, r: PLATFORM_R + 3.7 }, { ang: 4.62, r: PLATFORM_R + 3.4 }, { ang: 5.66, r: PLATFORM_R + 3.9 }
];
for (const fd of flameDefs) {
  const x = Math.cos(fd.ang) * fd.r, z = Math.sin(fd.ang) * fd.r;
  const grp = new THREE.Group(); grp.position.set(x, 0, z); scene.add(grp);

  const pileMat = new THREE.MeshStandardMaterial({ color: 0x1d1a18, roughness: 0.9, metalness: 0.15, emissive: 0xff5a1a, emissiveIntensity: 0.12 });
  for (let k = 0; k < 4; k++) {
    const log = new THREE.Mesh(new THREE.BoxGeometry(erand(1.0, 2.0), 0.3, 0.34), pileMat);
    log.position.set(erand(-0.5, 0.5), 0.18 + k * 0.16, erand(-0.5, 0.5));
    log.rotation.set(erand(-0.4, 0.4), erand(0, 3.14), erand(-0.4, 0.4));
    grp.add(log);
  }

  const groundGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xff6a20, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.34 }));
  groundGlow.scale.set(8.5, 8.5, 1); groundGlow.position.y = 0.55; grp.add(groundGlow);

  const flames = [];
  const fdefs = [
    { x: 0, y: 1.05, z: 0, s: 2.4, c: 0xff5a18, o: 0.72 },
    { x: -0.2, y: 1.5, z: 0.1, s: 1.8, c: 0xff8a28, o: 0.8 },
    { x: 0.22, y: 1.05, z: -0.1, s: 1.5, c: 0xffc24a, o: 0.7 },
    { x: 0.0, y: 1.7, z: 0.0, s: 1.1, c: 0xffe29a, o: 0.85 }
  ];
  for (const f of fdefs) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: f.c, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: f.o }));
    sp.position.set(f.x, f.y, f.z); sp.scale.set(f.s, f.s * 1.25, 1);
    grp.add(sp);
    flames.push({ sprite: sp, baseScale: f.s, baseY: f.y, baseOpacity: f.o, phase: erand(0, TAU) });
  }

  const light = new THREE.PointLight(0xff7a2a, 58, 24, 2);
  light.position.set(x, 2.1, z); scene.add(light);

  const embers = [];
  for (let k = 0; k < 3; k++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffa040, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.7 }));
    sp.scale.set(0.3, 0.3, 1); grp.add(sp);
    embers.push({ sprite: sp, phase: erand(0, TAU), h: erand(3.5, 7), speed: erand(0.5, 0.95), dx: erand(-0.7, 0.7), dz: erand(-0.7, 0.7) });
  }
  fires.push({ x, z, grp, flames, light, baseIntensity: 58, groundGlow, embers, phase: erand(0, TAU) });
}

// Floating dust motes
const dustCount = 380;
const dustPos = new Float32Array(dustCount * 3);
const DUST_R = PLATFORM_R + 12;
for (let i = 0; i < dustCount; i++) {
  dustPos[i * 3] = erand(-DUST_R, DUST_R); dustPos[i * 3 + 1] = erand(0.3, 13); dustPos[i * 3 + 2] = erand(-DUST_R, DUST_R);
}
const dustGeo = new THREE.BufferGeometry();
dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
const dustMat = new THREE.PointsMaterial({ map: glowTex, color: 0xffd9b0, size: 0.16, sizeAttenuation: true, transparent: true, opacity: 0.42, depthWrite: false, blending: THREE.AdditiveBlending });
const dust = new THREE.Points(dustGeo, dustMat);
scene.add(dust);

/* =========================================================
   MECH MODEL (built from boxes and cylinders)
   Local forward is +Z. Root rotation.y = yaw.
   ========================================================= */
// Shared beveled unit box (scaled per part). Chamfered edges catch light like real armor.
const chamferBoxGeo = (() => {
  const half = 0.44, rad = 0.06, depth = 0.86, bevel = 0.07;
  const sh = new THREE.Shape();
  sh.moveTo(-half + rad, -half);
  sh.lineTo(half - rad, -half); sh.quadraticCurveTo(half, -half, half, -half + rad);
  sh.lineTo(half, half - rad); sh.quadraticCurveTo(half, half, half - rad, half);
  sh.lineTo(-half + rad, half); sh.quadraticCurveTo(-half, half, -half, half - rad);
  sh.lineTo(-half, -half + rad); sh.quadraticCurveTo(-half, -half, -half + rad, -half);
  const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: 0.06, bevelSegments: 2, curveSegments: 2 });
  geo.translate(0, 0, -depth / 2);
  const span = depth + bevel * 2;
  geo.scale(1, 1, 1 / span);
  geo.computeVertexNormals();
  geo.userData.shared = true;
  return geo;
})();

// Merge simple opaque meshes inside one moving group by material.
// This keeps all visual detail but cuts draw calls per mech by roughly two thirds.
function mergeGroupMeshes(group) {
  const buckets = new Map();
  for (const o of group.children) {
    if (!o.isMesh || !o.geometry || !o.material || Array.isArray(o.material)) continue;
    if (o.material.transparent) continue;
    if (!o.geometry.attributes.position || !o.geometry.attributes.normal || !o.geometry.attributes.uv) continue;
    let arr = buckets.get(o.material);
    if (!arr) { arr = []; buckets.set(o.material, arr); }
    arr.push(o);
  }
  for (const [mat, list] of buckets) {
    if (list.length < 2) continue;
    let total = 0, anyCast = false;
    const parts = [];
    for (const o of list) {
      o.updateMatrix();
      const src = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      src.applyMatrix4(o.matrix);
      parts.push(src);
      total += src.attributes.position.count;
      if (o.castShadow) anyCast = true;
    }
    const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), uv = new Float32Array(total * 2);
    let off = 0;
    for (let i = 0; i < list.length; i++) {
      const s = parts[i], p = s.attributes.position.array, n = s.attributes.normal.array, u = s.attributes.uv.array;
      pos.set(p, off * 3); nor.set(n, off * 3); uv.set(u, off * 2);
      off += s.attributes.position.count;
      s.dispose();
      const og = list[i].geometry;
      if (!(og.userData && og.userData.shared)) og.dispose();
      group.remove(list[i]);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = anyCast; mesh.receiveShadow = true;
    group.add(mesh);
  }
}

/* ---------------- Hand-held weapon models + articulated arms ---------------- */
// Builds one weapon in local space with the barrel pointing along +Z.
// Returns { group, muzzle, chargeSprite }. Materials are unique to this weapon.
function buildWeaponModel(kind, mats, glowHex, kit) {
  const C = (rt, rb, h, seg = 10) => new THREE.CylinderGeometry(rt, rb, h, seg);
  const B = (w, h, d) => ({ box: true, w, h, d });
  function add(parent, geo, mat, x, y, z, cast) {
    let m;
    if (geo && geo.box) { m = new THREE.Mesh(chamferBoxGeo, mat); m.scale.set(geo.w, geo.h, geo.d); }
    else m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (cast !== false) m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  const cylX = (parent, rt, rb, len, mat, x, y, z, seg, cast) => { const m = add(parent, C(rt, rb, len, seg || 12), mat, x, y, z, cast); m.rotation.z = HALF_PI; return m; };
  const cylZ = (parent, rt, rb, len, mat, x, y, z, seg, cast) => { const m = add(parent, C(rt, rb, len, seg || 12), mat, x, y, z, cast); m.rotation.x = HALF_PI; return m; };

  const group = new THREE.Group();
  const energy = new THREE.MeshStandardMaterial({ color: 0x0a0d0e, emissive: glowHex, emissiveIntensity: 2.6, roughness: 0.3, metalness: 0.2 });
  let mzY = 0.06, mzZ = 1.32;

  if (kind === 'scatter') {
    // Heavy wide-bore cannon with drum and choke
    add(group, B(0.36, 0.38, 0.5), mats.dark, 0, 0.04, 0.1);
    add(group, B(0.32, 0.14, 0.42), mats.base, 0, 0.27, 0.1);
    add(group, B(0.2, 0.08, 0.3), mats.accent, 0, 0.36, 0.08, false);
    cylZ(group, 0.15, 0.16, 0.62, mats.metal, 0, 0.06, 0.62);
    cylZ(group, 0.185, 0.19, 0.26, mats.accent, 0, 0.06, 0.74, 12, false);
    cylZ(group, 0.2, 0.22, 0.22, mats.metal, 0, 0.06, 1.02);
    cylZ(group, 0.13, 0.13, 0.06, energy, 0, 0.06, 1.12, 12, false);
    cylX(group, 0.17, 0.17, 0.2, mats.dark, 0, -0.22, 0.1, 12, false);
    add(group, B(0.12, 0.12, 0.26), mats.base, 0, -0.16, 0.72, false);
    add(group, B(0.14, 0.24, 0.18), mats.dark, 0, -0.16, -0.08, false);
    mzZ = 1.2;
  } else if (kind === 'rail') {
    // Long twin-rail lance with glowing core and coils
    add(group, B(0.28, 0.34, 0.62), mats.dark, 0, 0.04, 0.1);
    add(group, B(0.24, 0.12, 0.52), mats.base, 0, 0.25, 0.12);
    add(group, B(0.1, 0.09, 0.36), mats.metal, 0, 0.35, 0.06, false);
    cylZ(group, 0.035, 0.035, 0.1, energy, 0, 0.35, 0.26, 8, false);
    for (const sx of [-0.085, 0.085]) add(group, B(0.055, 0.12, 1.2), mats.metal, sx, 0.07, 0.98);
    cylZ(group, 0.04, 0.04, 1.0, energy, 0, 0.07, 0.96, 8, false);
    for (const cz of [0.56, 0.84, 1.12]) cylZ(group, 0.13, 0.13, 0.06, mats.accent, 0, 0.07, cz, 12, false);
    add(group, B(0.26, 0.08, 0.1), mats.base, 0, 0.07, 1.56);
    add(group, B(0.14, 0.24, 0.18), mats.dark, 0, -0.17, 0.02, false);
    add(group, B(0.2, 0.2, 0.24), mats.base, 0, 0, -0.3, false);
    mzZ = 1.63; mzY = 0.07;
  } else if (kind === 'arc') {
    // Compact rotary coil gun
    add(group, B(0.3, 0.34, 0.5), mats.dark, 0, 0.04, 0.08);
    add(group, B(0.26, 0.12, 0.42), mats.base, 0, 0.26, 0.08);
    cylZ(group, 0.16, 0.17, 0.46, mats.metal, 0, 0.06, 0.56, 12);
    cylZ(group, 0.06, 0.06, 0.56, energy, 0, 0.06, 0.78, 8, false);
    for (const a of [0, 1, 2, 3]) cylZ(group, 0.036, 0.038, 0.78, mats.metal, Math.cos(a * HALF_PI) * 0.095, 0.06 + Math.sin(a * HALF_PI) * 0.095, 0.86, 8);
    for (const cz of [0.58, 0.9, 1.2]) cylZ(group, 0.165, 0.165, 0.055, mats.accent, 0, 0.06, cz, 12, false);
    add(group, B(0.24, 0.26, 0.28), mats.base, 0, -0.22, 0.08, false);
    add(group, B(0.14, 0.24, 0.18), mats.dark, 0, -0.16, -0.08, false);
    mzZ = 1.27;
  } else if (kind === 'minigun') {
    // Six-barrel rotary minigun with an ammo drum
    add(group, B(0.34, 0.36, 0.56), mats.dark, 0, 0.04, 0.1);
    add(group, B(0.28, 0.12, 0.46), mats.base, 0, 0.26, 0.1);
    cylZ(group, 0.2, 0.2, 0.16, mats.metal, 0, 0.06, 0.48, 14);
    cylZ(group, 0.19, 0.19, 0.07, mats.accent, 0, 0.06, 1.2, 14, false);
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * TAU;
      cylZ(group, 0.045, 0.048, 1.1, mats.metal, Math.cos(a) * 0.105, 0.06 + Math.sin(a) * 0.105, 0.95, 8);
    }
    add(group, B(0.3, 0.3, 0.34), mats.base, 0, -0.2, 0.08, false);
    add(group, B(0.14, 0.06, 0.34), energy, 0, 0.335, 0.5, false);
    add(group, B(0.14, 0.24, 0.16), mats.dark, 0, -0.18, -0.1, false);
    mzZ = 1.5;
  } else if (kind === 'rocket') {
    // Heavy rocket tube with rear exhaust and a top optic
    cylZ(group, 0.17, 0.18, 1.3, mats.base, 0, 0.06, 0.55, 16);
    cylZ(group, 0.2, 0.2, 0.1, mats.accent, 0, 0.06, 1.18, 16);
    cylZ(group, 0.2, 0.22, 0.12, mats.dark, 0, 0.06, 0.02, 16);
    cylZ(group, 0.13, 0.13, 0.06, mats.dark, 0, 0.06, 1.24, 14, false);
    cylZ(group, 0.105, 0.105, 0.08, energy, 0, 0.06, 1.25, 12, false);
    add(group, B(0.16, 0.1, 0.42), mats.dark, 0, 0.31, 0.38, false);
    cylZ(group, 0.055, 0.055, 0.08, energy, 0, 0.31, 0.62, 10, false);
    add(group, B(0.06, 0.2, 0.5), mats.metal, 0.2, 0.06, 0.3, false);
    add(group, B(0.06, 0.2, 0.5), mats.metal, -0.2, 0.06, 0.3, false);
    add(group, B(0.14, 0.24, 0.18), mats.dark, 0, -0.16, -0.06, false);
    mzZ = 1.32;
  } else if (kind === 'laser') {
    // Box emitter with focusing rings and a crystal lens
    add(group, B(0.3, 0.34, 0.5), mats.dark, 0, 0.04, 0.08);
    add(group, B(0.24, 0.12, 0.42), mats.base, 0, 0.27, 0.08);
    cylZ(group, 0.16, 0.18, 0.3, mats.base, 0, 0.06, 0.44, 14);
    for (const cz of [0.66, 0.9, 1.14]) cylZ(group, 0.12, 0.13, 0.07, mats.accent, 0, 0.06, cz, 14, false);
    cylZ(group, 0.05, 0.06, 0.95, energy, 0, 0.06, 0.8, 10, false);
    cylZ(group, 0.09, 0.11, 0.12, mats.metal, 0, 0.06, 1.26, 14);
    cylZ(group, 0.065, 0.065, 0.06, energy, 0, 0.06, 1.31, 12, false);
    add(group, B(0.06, 0.14, 0.4), mats.metal, 0.16, 0.24, 0.2, false);
    add(group, B(0.06, 0.14, 0.4), mats.metal, -0.16, 0.24, 0.2, false);
    add(group, B(0.14, 0.24, 0.18), mats.dark, 0, -0.17, -0.04, false);
    mzZ = 1.38;
  } else if (kind === 'sword') {
    // Mech-sized blade with a heavy guard and hilt
    add(group, B(0.12, 0.14, 0.5), mats.dark, 0, 0.02, 0.06);
    add(group, B(0.24, 0.3, 0.09), mats.accent, 0, 0.02, 0.36);
    add(group, B(0.11, 0.34, 2.2), mats.metal, 0, 0.02, 1.5);
    add(group, B(0.14, 0.13, 1.5), mats.light, 0, 0.02, 1.05, false);
    add(group, B(0.03, 0.1, 2.0), energy, 0.065, 0.02, 1.52, false);
    add(group, B(0.03, 0.1, 2.0), energy, -0.065, 0.02, 1.52, false);
    add(group, B(0.08, 0.2, 0.4), mats.base, 0, 0.02, 2.68);
    add(group, B(0.2, 0.2, 0.18), mats.dark, 0, -0.16, 0.08, false);
    mzZ = 2.85;
  } else {
    // Pulse carbine: balanced receiver, shroud and energy cell
    add(group, B(0.26, 0.3, 0.56), mats.dark, 0, 0.04, 0.1);
    add(group, B(0.22, 0.12, 0.44), mats.base, 0, 0.24, 0.12);
    cylZ(group, 0.09, 0.1, 0.5, mats.base, 0, 0.06, 0.62);
    for (const cz of [0.48, 0.72]) cylZ(group, 0.12, 0.12, 0.055, mats.metal, 0, 0.06, cz, 10, false);
    cylZ(group, 0.055, 0.065, 0.44, mats.metal, 0, 0.06, 0.95, 10);
    cylZ(group, 0.085, 0.095, 0.18, mats.accent, 0, 0.06, 1.2, 10);
    add(group, B(0.07, 0.07, 0.26), energy, 0, 0.18, 0.96, false);
    add(group, B(0.15, 0.26, 0.18), mats.dark, 0, -0.18, 0.06, false);
    add(group, B(0.12, 0.22, 0.14), mats.dark, 0, -0.15, -0.1, false);
    mzZ = 1.32;
  }

  // Weapon kit (cosmetic weapon look)
  if (kit === 'siege') {
    add(group, B(0.16, 0.12, 0.42), mats.dark, 0, 0.37, 0.3, false);
    cylZ(group, 0.06, 0.06, 0.08, energy, 0, 0.37, 0.54, 10, false);
    add(group, B(0.05, 0.24, 0.5), mats.base, 0.175, 0.02, 0.12, false);
    add(group, B(0.05, 0.24, 0.5), mats.base, -0.175, 0.02, 0.12, false);
    add(group, B(0.12, 0.1, 0.46), mats.metal, 0, -0.2, 0.5, false);
    add(group, B(0.1, 0.16, 0.3), mats.accent, 0.19, 0.26, 0.18, false);
  } else if (kit === 'proto') {
    const ry = kind === 'rail' ? 0.07 : 0.06;
    for (const cz of [0.5, 0.7, 0.9]) cylZ(group, 0.17, 0.17, 0.045, energy, 0, ry, cz, 14, false);
    add(group, B(0.05, 0.22, 0.36), mats.metal, 0, 0.42, 0.12, false);
    add(group, B(0.04, 0.06, 0.3), energy, 0, 0.525, 0.12, false);
    add(group, B(0.035, 0.05, 0.42), energy, 0.19, 0.24, 0.16, false);
    add(group, B(0.035, 0.05, 0.42), energy, -0.19, 0.24, 0.16, false);
  }

  mergeGroupMeshes(group);
  const muzzle = new THREE.Object3D(); muzzle.position.set(0, mzY, mzZ); group.add(muzzle);
  const csMat = new THREE.SpriteMaterial({ map: glowTex, color: glowHex, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 });
  const cs = new THREE.Sprite(csMat); cs.position.set(0, mzY, mzZ + 0.05); cs.scale.set(0.6, 0.6, 1); cs.visible = false;
  group.add(cs);
  return { group, muzzle, chargeSprite: cs };
}

function disposeWeaponGroup(g) {
  g.traverse((o) => {
    if (o.isMesh) {
      if (o.geometry && !(o.geometry.userData && o.geometry.userData.shared)) o.geometry.dispose();
      if (o.material) o.material.dispose();
    } else if (o.isSprite && o.material) o.material.dispose();
  });
}

// Swaps the weapon held by both hands and refreshes muzzle/charge references.
function setMechWeapon(m, kind) {
  if (!WEAPONS[kind]) kind = 'pulse';
  const glowHex = WEAPONS[kind].glow;
  for (const arm of m.arms) {
    if (arm.weapon) { arm.elbow.remove(arm.weapon); disposeWeaponGroup(arm.weapon); }
    const wb = buildWeaponModel(kind, m.mats, glowHex, m.parts.kit);
    wb.group.position.set(0, -0.5, 0);
    wb.group.rotation.x = -arm.bend;
    arm.elbow.add(wb.group);
    arm.weapon = wb.group;
    arm.muzzle = wb.muzzle;
    arm.chargeSprite = wb.chargeSprite;
  }
  m.muzzles = m.arms.map((a) => a.muzzle);
  m.chargeSprites = m.arms.map((a) => a.chargeSprite);
  m.weaponKey = kind;
  poseMechArms(m, 0, 0, 0, 0, 0);
}

// Two-joint arm pose. The shoulder lifts, the elbow opens by the same angle, so the
// weapon pitch equals -elev. Kick pulls the weapon back and lifts the muzzle.
function poseMechArms(m, elev, yawOff, kick, walk, stride) {
  const e = clamp(elev || 0, -0.45, 0.6), k = clamp(kick || 0, 0, 1);
  for (let i = 0; i < m.arms.length; i++) {
    const arm = m.arms[i];
    const sway = Math.sin((walk || 0) + i * Math.PI) * 0.03 * (stride || 0);
    arm.shoulder.rotation.set(-e * 0.72 - k * 0.055 + sway, (yawOff || 0) + arm.side * 0.012, arm.side * (0.1 - k * 0.015));
    arm.elbow.rotation.x = arm.bend + e * 0.72 + k * 0.055;
    if (arm.weapon) {
      arm.weapon.rotation.x = -arm.bend;
      arm.weapon.position.set(0, -0.5 + k * 0.02, -k * 0.12);
    }
  }
}

// Point both hand-held guns at a world point. Each gun turns on its hand pivot so
// its barrel (+Z) points at the target; the shoulder and elbow still lift the
// arms. A shot then leaves the muzzle along the same line as the barrel.
const _aimHand = new THREE.Vector3(), _aimTarget = new THREE.Vector3(), _aimDir = new THREE.Vector3();
const _aimUp = new THREE.Vector3(), _aimBasisX = new THREE.Vector3(), _aimBasisY = new THREE.Vector3();
const _aimQuat = new THREE.Quaternion(), _aimRigQuat = new THREE.Quaternion(), _aimMat = new THREE.Matrix4();
function aimArmWeapon(arm, tx, ty, tz) {
  if (!arm || !arm.weapon) return;
  const rig = arm.shoulder.parent;
  rig.updateWorldMatrix(true, false);
  arm.elbow.updateWorldMatrix(false, false);
  arm.weapon.getWorldPosition(_aimHand);
  rig.worldToLocal(_aimHand);
  _aimTarget.set(tx, ty, tz);
  rig.worldToLocal(_aimTarget);
  _aimDir.copy(_aimTarget).sub(_aimHand);
  const flat = Math.hypot(_aimDir.x, _aimDir.z);
  if (flat + Math.abs(_aimDir.y) < 0.0001) return;
  // Limit the turn so a gun never twists far around the body from the hand.
  const yaw = clamp(Math.atan2(_aimDir.x, _aimDir.z), -0.52, 0.52);
  const pitch = clamp(Math.atan2(_aimDir.y, flat), -0.38, 0.55);
  const cp = Math.cos(pitch);
  _aimDir.set(Math.sin(yaw) * cp, Math.sin(pitch), Math.cos(yaw) * cp);
  rig.getWorldQuaternion(_aimRigQuat);
  arm.elbow.getWorldQuaternion(_aimQuat).invert();
  _aimDir.applyQuaternion(_aimRigQuat).applyQuaternion(_aimQuat);
  _aimUp.set(0, 1, 0).applyQuaternion(_aimQuat);
  _aimBasisX.crossVectors(_aimUp, _aimDir);
  if (_aimBasisX.lengthSq() < 0.000001) _aimBasisX.set(1, 0, 0);
  _aimBasisX.normalize();
  _aimBasisY.crossVectors(_aimDir, _aimBasisX).normalize();
  _aimMat.makeBasis(_aimBasisX, _aimBasisY, _aimDir);
  arm.weapon.quaternion.setFromRotationMatrix(_aimMat);
}
function aimMechWeapons(m, tx, ty, tz) {
  if (!m || m.weaponKey === 'sword') return;
  for (const arm of m.arms) aimArmWeapon(arm, tx, ty, tz);
}

function createMech(pal, opts) {
  const scale = opts.scale || 1;
  const bulk = opts.bulk || 1;
  const brute = !!opts.brute;
  const label = opts.label || '07';
  const P = Object.assign({ head: 'visor', body: 'vanguard', arms: 'standard', legs: 'standard', shield: 'none', kit: 'stock', wings: 'none' }, opts.parts || {});
  const root = new THREE.Group();
  root.scale.setScalar(scale);

  const TA = armorMaps.a, TB = armorMaps.b, TM = armorMaps.metal;
  const painted = (color, tex, extra) => new THREE.MeshStandardMaterial(Object.assign({
    color, map: tex.map, bumpMap: tex.map, bumpScale: 0.045, roughnessMap: tex.rough,
    roughness: 0.6, metalness: 0.42, envMap: mechEnvTex, envMapIntensity: 1.1
  }, extra || {}));
  const mats = {
    base: painted(pal.base, TA),
    light: painted(pal.light, TA),
    accent: painted(pal.accent, TB, { metalness: 0.5, roughness: 0.52 }),
    dark: new THREE.MeshStandardMaterial({ color: pal.dark, map: TM.map, bumpMap: TM.map, bumpScale: 0.04, roughnessMap: TM.rough, roughness: 0.66, metalness: 0.68, envMap: mechEnvTex, envMapIntensity: 0.85 }),
    metal: new THREE.MeshStandardMaterial({ color: 0xb4bcc4, map: TM.map, bumpMap: TM.map, bumpScale: 0.03, roughnessMap: TM.rough, roughness: 0.52, metalness: 0.96, envMap: mechEnvTex, envMapIntensity: 1.25 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.94, metalness: 0.05, envMap: mechEnvTex, envMapIntensity: 0.3 }),
    thruster: new THREE.MeshStandardMaterial({ color: 0x0c0c0c, emissive: pal.accent, emissiveIntensity: 1.3, roughness: 0.5, metalness: 0.2 }),
    glow: new THREE.MeshStandardMaterial({ color: 0x0a0d0e, emissive: pal.glow, emissiveIntensity: 2.8, roughness: 0.3, metalness: 0.2 })
  };
  const armorMats = [mats.base, mats.dark, mats.light, mats.accent, mats.metal];

  const C = (rt, rb, h, seg = 12) => new THREE.CylinderGeometry(rt, rb, h, seg);
  const B = (w, h, d) => ({ box: true, w, h, d });
  function add(parent, geo, mat, x, y, z, cast) {
    let m;
    if (geo && geo.box) { m = new THREE.Mesh(chamferBoxGeo, mat); m.scale.set(geo.w, geo.h, geo.d); }
    else m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (cast !== false) m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  // Cylinder with its axis along X (joints, hubs) or Z (barrels, glow cores)
  const cylX = (parent, rt, rb, len, mat, x, y, z, seg, cast) => { const m = add(parent, C(rt, rb, len, seg || 12), mat, x, y, z, cast); m.rotation.z = HALF_PI; return m; };
  const cylZ = (parent, rt, rb, len, mat, x, y, z, seg, cast) => { const m = add(parent, C(rt, rb, len, seg || 12), mat, x, y, z, cast); m.rotation.x = HALF_PI; return m; };
  const tube = (parent, pts, radius, mat) => {
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 8, radius, 6, false), mat);
    m.castShadow = false; m.receiveShadow = true; parent.add(m); return m;
  };

  // ---- Legs: the thigh group pivots at the hip, the shin group pivots at the knee ----
  const legs = [];
  for (const side of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(side * 0.6 * bulk, 1.55, 0);
    root.add(leg);

    // Hip ball joint
    cylX(leg, 0.25, 0.25, 0.46, mats.metal, 0, 0, 0, 14, false);

    // Thigh armor and side skirt
    add(leg, B(0.48, 0.62, 0.5), mats.base, 0, -0.4, 0.03);
    const thighPlate = add(leg, B(0.34, 0.46, 0.1), mats.light, 0, -0.4, 0.28, false);
    thighPlate.rotation.x = -0.08;
    add(leg, B(0.1, 0.5, 0.44), mats.base, side * 0.3, -0.26, 0, false);
    add(leg, B(0.08, 0.09, 0.46), mats.accent, side * 0.335, -0.08, 0, false);
    // Rear hydraulic piston
    const px = -side * 0.13;
    add(leg, C(0.04, 0.04, 0.46, 8), mats.metal, px, -0.46, -0.25, false).rotation.x = 0.2;
    add(leg, C(0.072, 0.072, 0.24, 8), mats.dark, px, -0.28, -0.29, false).rotation.x = 0.2;
    // Rear thigh pack and knee bolt (stay on the thigh)
    add(leg, B(0.26, 0.3, 0.14), mats.dark, side * 0.12, -0.36, -0.3, false);
    add(leg, B(0.18, 0.05, 0.035), mats.accent, side * 0.12, -0.3, -0.378, false);
    cylX(leg, 0.09, 0.09, 0.06, mats.metal, side * 0.285, -0.8, 0.02, 10, false);

    // Knee joint and knee guard
    cylX(leg, 0.2, 0.2, 0.5, mats.dark, 0, -0.8, 0.02, 14);
    const kneeCap = add(leg, B(0.34, 0.3, 0.18), mats.base, 0, -0.8, 0.26);
    kneeCap.rotation.x = -0.25;
    add(leg, B(0.26, 0.1, 0.06), mats.accent, 0, -0.79, 0.365, false);

    // Shin group: pivots at the knee (local y counts down from the knee)
    const shin = new THREE.Group();
    shin.position.set(0, -0.8, 0);
    leg.add(shin);

    // Shin
    add(shin, B(0.42, 0.56, 0.42), mats.base, 0, -0.28, 0);
    add(shin, B(0.34, 0.5, 0.1), mats.light, 0, -0.3, 0.23, false);
    add(shin, B(0.08, 0.34, 0.3), mats.dark, side * 0.23, -0.26, 0, false);
    add(shin, C(0.038, 0.038, 0.42, 8), mats.metal, -side * 0.1, -0.28, -0.23, false).rotation.x = -0.16;
    for (let i = 0; i < 3; i++) add(shin, B(0.2, 0.035, 0.035), mats.dark, 0, -0.2 - i * 0.075, 0.293, false);
    add(shin, B(0.16, 0.15, 0.045), mats.thruster, side * 0.12, -0.37, -0.225, false);

    // Ankle and foot (the calf thruster is part of the shin, so it moves with the knee)
    cylX(shin, 0.14, 0.14, 0.44, mats.metal, 0, -0.59, 0.01, 12, false);
    add(shin, B(0.56, 0.22, 0.96), mats.rubber, 0, -0.62, 0.14);
    add(shin, B(0.5, 0.12, 0.36), mats.base, 0, -0.5, 0.46);
    add(shin, B(0.38, 0.05, 0.1), mats.accent, 0, -0.43, 0.52, false);
    add(shin, B(0.44, 0.16, 0.24), mats.dark, 0, -0.57, -0.29);
    add(shin, B(0.5, 0.1, 0.1), mats.metal, 0, -0.68, 0.63, false);

    // Leg variant kits
    if (P.legs === 'tank') {
      leg.scale.set(1.14, 1, 1.1);
      add(leg, B(0.5, 0.26, 0.22), mats.light, 0, -0.84, 0.29, false);
      add(leg, B(0.36, 0.06, 0.06), mats.accent, 0, -0.84, 0.41, false);
      add(shin, B(0.52, 0.36, 0.14), mats.base, 0, -0.34, 0.26, false);
      add(shin, B(0.64, 0.16, 0.3), mats.base, 0, -0.6, 0.48, false);
      add(leg, B(0.2, 0.5, 0.54), mats.base, side * 0.3, -0.42, 0.0, false);
      add(leg, B(0.05, 0.4, 0.44), mats.accent, side * 0.4, -0.42, 0.0, false);
    } else if (P.legs === 'strider') {
      leg.scale.set(0.86, 1, 1.05);
      add(shin, B(0.07, 0.6, 0.34), mats.metal, side * 0.21, -0.06, -0.16, false).rotation.x = 0.35;
      add(leg, B(0.1, 0.46, 0.26), mats.accent, side * 0.26, -0.58, -0.24, false).rotation.x = 0.5;
      add(shin, B(0.34, 0.09, 0.34), mats.base, 0, -0.67, 0.74, false);
      add(leg, B(0.3, 0.06, 0.1), mats.glow, 0, -0.86, 0.36, false);
    }
    legs.push({ hip: leg, shin });
  }

  // ---- Hips and waist ----
  add(root, B(1.04 * bulk, 0.34, 0.58), mats.dark, 0, 1.62, 0);
  add(root, B(0.74 * bulk, 0.24, 0.62), mats.base, 0, 1.79, 0.03);
  add(root, B(0.3, 0.36, 0.14), mats.light, 0, 1.58, 0.31, false).rotation.x = 0.16;
  add(root, B(0.22, 0.08, 0.05), mats.accent, 0, 1.66, 0.395, false);
  add(root, C(0.52 * bulk, 0.58 * bulk, 0.14, 18), mats.metal, 0, 1.95, 0, false);
  // Hoses from pack to pelvis
  for (const side of [-1, 1]) {
    tube(root, [
      new THREE.Vector3(side * 0.3 * bulk, 1.78, -0.25),
      new THREE.Vector3(side * 0.5 * bulk, 1.9, -0.46),
      new THREE.Vector3(side * 0.44 * bulk, 2.06, -0.54),
      new THREE.Vector3(side * 0.34 * bulk, 2.14, -0.55)
    ], 0.05, mats.rubber);
  }

  // ---- Torso group (bobs while walking) ----
  const torso = new THREE.Group();
  root.add(torso);

  // Abdomen with ribbed flex joints
  add(torso, B(0.84 * bulk, 0.34, 0.66), mats.dark, 0, 1.98, 0);
  add(torso, B(0.58 * bulk, 0.055, 0.06), mats.metal, 0, 1.9, 0.34, false);
  add(torso, B(0.52 * bulk, 0.055, 0.06), mats.metal, 0, 2.02, 0.35, false);

  // Main chest block
  add(torso, B(1.42 * bulk, 0.98, 0.9), mats.base, 0, 2.48, 0);
  // Sloped upper chest plate and lower belly plate
  add(torso, B(1.04 * bulk, 0.4, 0.2), mats.light, 0, 2.76, 0.48).rotation.x = -0.22;
  add(torso, B(1.0 * bulk, 0.26, 0.18), mats.light, 0, 2.26, 0.48, false);
  add(torso, B(0.52, 0.05, 0.04), mats.accent, 0, 2.28, 0.585, false);
  add(torso, B(0.3, 0.05, 0.04), mats.metal, 0, 2.2, 0.585, false);
  // Chest reactor core in a dark housing
  add(torso, B(0.38, 0.38, 0.12), mats.dark, 0, 2.52, 0.56, false);
  cylZ(torso, 0.155, 0.155, 0.06, mats.metal, 0, 2.52, 0.6, 12, false);
  cylZ(torso, 0.115, 0.115, 0.07, mats.glow, 0, 2.52, 0.625, 12, false);

  // Flanks with side intakes
  for (const side of [-1, 1]) {
    add(torso, B(0.16, 0.62, 0.56), mats.dark, side * 0.76 * bulk, 2.46, 0.03, false);
    add(torso, B(0.2, 0.34, 0.4), mats.base, side * 0.8 * bulk, 2.76, 0.03, false);
    for (let i = 0; i < 3; i++) add(torso, B(0.05, 0.055, 0.34), mats.metal, side * 0.905 * bulk, 2.86 - i * 0.1, 0.03, false);
  }

  // Collar and neck
  add(torso, B(0.92 * bulk, 0.2, 0.78), mats.dark, 0, 3.03, 0.02, false);
  add(torso, C(0.3, 0.36, 0.14, 14), mats.dark, 0, 3.07, 0.03, false);
  add(torso, C(0.17, 0.2, 0.22, 12), mats.metal, 0, 3.14, 0.04, false);

  // Backpack: frame, twin armored thruster housings, nozzles, vents
  add(torso, B(1.04 * bulk, 0.84, 0.4), mats.dark, 0, 2.5, -0.54);
  for (const side of [-1, 1]) {
    const hx = side * 0.34 * bulk;
    add(torso, B(0.34, 0.72, 0.28), mats.base, hx, 2.54, -0.74);
    add(torso, B(0.3, 0.14, 0.3), mats.light, hx, 2.95, -0.74, false);
    add(torso, B(0.24, 0.055, 0.05), mats.accent, hx, 2.42, -0.885, false);
    add(torso, B(0.24, 0.055, 0.05), mats.accent, hx, 2.3, -0.885, false);
    add(torso, C(0.1, 0.15, 0.36, 12), mats.metal, hx, 2.03, -0.78, false).rotation.x = 0.35;
    cylZ(torso, 0.075, 0.075, 0.04, mats.thruster, hx, 1.86, -0.845, 10, false).rotation.x = 0.35;
    add(torso, B(0.05, 0.42, 0.06), mats.metal, side * 0.56 * bulk, 2.5, -0.74, false);
  }
  add(torso, B(0.26, 0.56, 0.26), mats.dark, 0, 2.62, -0.72);
  add(torso, B(0.18, 0.3, 0.08), mats.metal, 0, 2.66, -0.86, false);
  add(torso, B(0.26, 0.08, 0.34), mats.accent, 0, 2.96, -0.7, false);

  // Heat glow behind the vents
  const backGlowMat = new THREE.SpriteMaterial({ map: glowTex, color: pal.accent, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.26 });
  for (const vx of [-0.34, 0.34]) {
    const sp = new THREE.Sprite(backGlowMat);
    sp.position.set(vx * bulk, 2.36, -0.93); sp.scale.set(0.55, 0.55, 1);
    torso.add(sp);
  }

  // Stencil ID and hazard strip on the pack (facing the camera)
  const decalMat = new THREE.MeshStandardMaterial({ map: makeStencilTexture(label, '#e7e0cd'), transparent: true, roughness: 0.72, metalness: 0.15, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, opacity: 0.9 });
  const decal = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.24), decalMat);
  decal.position.set(-0.34 * bulk, 2.68, -0.888); decal.rotation.y = Math.PI; decal.receiveShadow = false; torso.add(decal);
  const hazMat = new THREE.MeshStandardMaterial({ map: hazardTex, transparent: true, roughness: 0.68, metalness: 0.2, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, opacity: 0.95 });
  const packHaz = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.085), hazMat);
  packHaz.position.set(0.34 * bulk, 2.68, -0.888); packHaz.rotation.y = Math.PI; packHaz.receiveShadow = false; torso.add(packHaz);

  // ---- Shoulder pods (layered pauldrons) ----
  const hw = 0.64 + (brute ? 0.1 : 0);
  for (const side of [-1, 1]) {
    const sx = side * 1.04 * bulk;
    add(torso, B(hw, 0.72, 0.94), mats.base, sx, 2.86, -0.02);
    add(torso, B(hw - 0.06, 0.16, 0.86), mats.light, sx, 3.27, -0.02);
    add(torso, B(0.12, 0.54, 0.84), mats.light, sx + side * (hw * 0.5 + 0.01), 2.82, -0.02, false);
    add(torso, B(0.13, 0.09, 0.86), mats.accent, sx + side * (hw * 0.5 + 0.02), 3.05, -0.02, false);
    add(torso, B(hw - 0.02, 0.11, 0.12), mats.accent, sx, 2.95, 0.43, false);
    add(torso, B(hw - 0.14, 0.3, 0.07), mats.dark, sx, 2.76, -0.48, false);
    // Top mounting bolts
    for (const bz of [-0.28, 0.28]) add(torso, C(0.05, 0.05, 0.04, 6), mats.metal, sx + side * 0.2, 3.36, bz, false);
    // Worn hazard strip along the top edge
    const hz = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.105), hazMat);
    hz.position.set(sx, 3.361, 0.25); hz.rotation.x = -HALF_PI; torso.add(hz);
    if (brute) {
      for (const k of [-1, 0, 1]) {
        const spike = add(torso, C(0.02, 0.16, 0.5, 8), mats.metal, sx + k * 0.2, 3.58, -0.05 + k * 0.18, false);
        spike.rotation.z = side * -0.22 + k * 0.1;
      }
      add(torso, B(hw + 0.06, 0.2, 0.3), mats.dark, sx + side * 0.02, 2.52, 0.38, false);
    }
  }

  // ---- Body variant kits (cosmetic add-on armor) ----
  if (P.body === 'bulwark') {
    for (const side of [-1, 1]) {
      const sx = side * 1.04 * bulk;
      add(torso, B(0.16, 0.68, 0.99), mats.base, sx + side * (hw * 0.5 + 0.1), 2.86, -0.02, false);
      add(torso, B(0.09, 0.5, 0.8), mats.accent, sx + side * (hw * 0.5 + 0.18), 2.9, -0.02, false);
      add(torso, B(hw + 0.16, 0.13, 1.0), mats.light, sx, 3.35, -0.02, false);
      add(torso, B(0.3 * bulk, 0.54, 0.12), mats.light, side * 0.46 * bulk, 2.58, 0.5, false);
      add(torso, B(0.14, 0.54, 0.62), mats.base, side * 0.64 * bulk, 1.48, 0.02, false).rotation.z = side * 0.1;
      add(torso, B(0.05, 0.44, 0.54), mats.accent, side * 0.72 * bulk, 1.48, 0.02, false).rotation.z = side * 0.1;
      add(torso, B(0.18, 0.6, 0.36), mats.base, side * (0.56 * bulk + 0.07), 2.52, -0.74, false);
    }
    add(torso, B(0.56 * bulk, 0.32, 0.13), mats.base, 0, 1.47, 0.34, false).rotation.x = 0.1;
    add(torso, B(0.42 * bulk, 0.06, 0.05), mats.accent, 0, 1.5, 0.42, false).rotation.x = 0.1;
    add(torso, B(1.04 * bulk, 0.15, 0.9), mats.base, 0, 3.11, 0.02, false);
  } else if (P.body === 'raider') {
    for (const side of [-1, 1]) {
      const sx = side * 1.04 * bulk;
      add(torso, B(0.44, 0.28, 0.52), mats.dark, sx, 3.5, -0.06, false);
      add(torso, B(0.36, 0.06, 0.44), mats.base, sx, 3.65, -0.06, false);
      for (const px of [-0.1, 0.1]) for (const py of [-0.06, 0.06]) {
        cylZ(torso, 0.062, 0.062, 0.1, mats.metal, sx + px, 3.5 + py, 0.16, 10, false);
        cylZ(torso, 0.04, 0.04, 0.04, mats.thruster, sx + px, 3.5 + py, 0.215, 8, false);
      }
      add(torso, B(0.1, 0.5, 0.3), mats.light, side * (0.74 * bulk + 0.05), 2.52, 0.2, false);
      add(torso, C(0.018, 0.022, 0.56, 6), mats.metal, side * 0.17, 3.24, -0.64, false).rotation.x = -0.22;
    }
  }

  // ---- Head (variant) ----
  const visorGlowMat = new THREE.SpriteMaterial({ map: glowTex, color: pal.glow, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.3 });
  const addVisorGlow = (x, y, z, sx, sy) => { const vg = new THREE.Sprite(visorGlowMat); vg.position.set(x, y, z); vg.scale.set(sx, sy, 1); torso.add(vg); };
  if (P.head === 'cyclops') {
    // One large round eye, flat armored hood and a fin on top
    add(torso, B(0.46, 0.34, 0.48), mats.base, 0, 3.23, 0.06);
    add(torso, B(0.4, 0.12, 0.46), mats.light, 0, 3.43, 0.04, false);
    add(torso, B(0.26, 0.07, 0.54), mats.accent, 0, 3.51, 0.02, false);
    add(torso, B(0.36, 0.3, 0.14), mats.dark, 0, 3.25, 0.29, false);
    cylZ(torso, 0.115, 0.115, 0.08, mats.metal, 0, 3.25, 0.35, 14, false);
    cylZ(torso, 0.08, 0.08, 0.09, mats.glow, 0, 3.25, 0.36, 12, false);
    add(torso, B(0.3, 0.12, 0.1), mats.dark, 0, 3.1, 0.27, false);
    add(torso, B(0.09, 0.3, 0.42), mats.base, 0.25, 3.22, 0.04, false);
    add(torso, B(0.09, 0.3, 0.42), mats.base, -0.25, 3.22, 0.04, false);
    if (brute) add(torso, B(0.58, 0.2, 0.2), mats.dark, 0, 3.09, 0.26, false);
    addVisorGlow(0, 3.25, 0.42, 0.44, 0.44);
  } else if (P.head === 'command') {
    // Wide command head with a crest fin, twin eyes and a side radar dish
    add(torso, B(0.56, 0.34, 0.5), mats.light, 0, 3.24, 0.06);
    add(torso, B(0.46, 0.09, 0.46), mats.base, 0, 3.44, 0.03, false);
    add(torso, B(0.06, 0.28, 0.64), mats.accent, 0, 3.6, 0.0, false);
    add(torso, B(0.6, 0.11, 0.22), mats.dark, 0, 3.34, 0.27, false).rotation.x = 0.12;
    add(torso, B(0.13, 0.06, 0.05), mats.glow, -0.14, 3.26, 0.35, false);
    add(torso, B(0.13, 0.06, 0.05), mats.glow, 0.14, 3.26, 0.35, false);
    add(torso, B(0.34, 0.15, 0.14), mats.base, 0, 3.13, 0.27, false);
    add(torso, B(0.16, 0.05, 0.05), mats.metal, 0, 3.15, 0.35, false);
    cylX(torso, 0.1, 0.1, 0.1, mats.dark, 0.36, 3.27, 0.02, 12, false);
    cylX(torso, 0.1, 0.1, 0.1, mats.dark, -0.36, 3.27, 0.02, 12, false);
    add(torso, C(0.13, 0.15, 0.05, 14), mats.metal, -0.42, 3.46, -0.04, false).rotation.z = 0.55;
    add(torso, B(0.03, 0.16, 0.03), mats.metal, -0.42, 3.52, -0.04, false);
    add(torso, B(0.08, 0.08, 0.08), mats.glow, -0.42, 3.58, -0.04, false);
    if (brute) add(torso, B(0.62, 0.2, 0.2), mats.dark, 0, 3.09, 0.26, false);
    addVisorGlow(0, 3.26, 0.4, 0.42, 0.2);
  } else {
    // Visor head (default)
    add(torso, B(0.5, 0.36, 0.5), mats.light, 0, 3.24, 0.06);
    add(torso, B(0.38, 0.09, 0.46), mats.base, 0, 3.43, 0.02, false);
    add(torso, B(0.26, 0.06, 0.5), mats.light, 0, 3.48, 0.04, false);
    add(torso, B(0.56, 0.11, 0.22), mats.dark, 0, 3.33, 0.26, false).rotation.x = 0.12;
    add(torso, B(0.42, 0.06, 0.05), mats.glow, 0, 3.25, 0.346, false);      // visor slit
    add(torso, B(0.3, 0.15, 0.1), mats.dark, 0, 3.14, 0.28, false);          // chin / faceplate
    add(torso, B(0.18, 0.04, 0.05), mats.metal, 0, 3.18, 0.34, false);
    add(torso, B(0.09, 0.28, 0.4), mats.base, 0.29, 3.22, 0.04, false);
    add(torso, B(0.09, 0.28, 0.4), mats.base, -0.29, 3.22, 0.04, false);
    cylX(torso, 0.075, 0.075, 0.1, mats.metal, 0.34, 3.26, 0.02, 10, false);
    cylX(torso, 0.075, 0.075, 0.1, mats.metal, -0.34, 3.26, 0.02, 10, false);
    add(torso, B(0.045, 0.5, 0.045), mats.metal, -0.25, 3.7, -0.03, false);
    add(torso, B(0.08, 0.08, 0.08), mats.accent, -0.25, 3.98, -0.03, false);
    add(torso, B(0.035, 0.32, 0.035), mats.metal, 0.24, 3.58, -0.08, false);
    if (brute) add(torso, B(0.58, 0.2, 0.2), mats.dark, 0, 3.09, 0.26, false);
    addVisorGlow(0, 3.25, 0.39, 0.6, 0.3);
  }

  // ---- Extra detail: sensor mast, brow lamps, neck cables, chest vents, exhaust stacks, shoulder decals ----
  add(torso, C(0.022, 0.03, 0.34, 8), mats.metal, 0.1, 3.64, -0.08, false);
  add(torso, new THREE.SphereGeometry(0.05, 8, 6), mats.glow, 0.1, 3.82, -0.08, false);
  add(torso, C(0.016, 0.016, 0.24, 6), mats.metal, -0.12, 3.58, -0.1, false);
  for (const side of [-1, 1]) {
    add(torso, B(0.08, 0.05, 0.05), mats.glow, side * 0.19, 3.35, 0.36, false);
    tube(torso, [
      new THREE.Vector3(side * 0.16, 3.04, -0.28),
      new THREE.Vector3(side * 0.21, 3.12, -0.44),
      new THREE.Vector3(side * 0.24, 3.02, -0.62)
    ], 0.035, mats.rubber);
    for (let i = 0; i < 5; i++) add(torso, B(0.16, 0.035, 0.05), mats.dark, side * 0.5 * bulk, 2.36 + i * 0.045, 0.465, false);
    add(torso, C(0.055, 0.07, 0.32, 10), mats.metal, side * 0.34 * bulk, 3.12, -0.82, false);
    add(torso, C(0.08, 0.08, 0.05, 10), mats.dark, side * 0.34 * bulk, 3.29, -0.82, false);
    add(torso, B(0.09, 0.09, 0.09), mats.metal, side * 0.52 * bulk, 1.86, 0.3, false);
  }
  // Antenna blade on the left shoulder pod
  add(torso, B(0.035, 0.44, 0.1), mats.metal, -1.04 * bulk - hw * 0.5 - 0.03, 3.5, -0.3, false);
  add(torso, B(0.05, 0.05, 0.12), mats.accent, -1.04 * bulk - hw * 0.5 - 0.03, 3.73, -0.3, false);
  // Hull ID decal on the outer face of both shoulder pods
  for (const side of [-1, 1]) {
    const sd = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.23), decalMat);
    sd.position.set(side * (1.04 * bulk + hw * 0.5 + 0.074), 2.86, -0.02);
    sd.rotation.y = side * HALF_PI;
    torso.add(sd);
  }

  // ---- Articulated arms: shoulder -> elbow -> hand-held weapon ----
  // The shoulder pods stay as armor; the arms hang below them and aim the guns.
  const aimRig = new THREE.Group();
  aimRig.position.set(0, 2.76, 0.05);
  torso.add(aimRig);
  const arms = [];
  const bend = -1.95;
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 1.64 * bulk, 0, 0.02);
    // Yaw first, then pitch: this lets a raised arm swing left and right around the body.
    shoulder.rotation.order = 'YXZ';
    aimRig.add(shoulder);
    // Shoulder ball joint and axle that bridges the gap to the shoulder pod
    cylX(shoulder, 0.17, 0.17, 0.3, mats.dark, 0, 0, 0, 12);
    cylX(shoulder, 0.12, 0.12, 0.38, mats.metal, -side * 0.17, 0, 0, 10, false);
    // Upper arm with armored cap and rear hydraulic line
    add(shoulder, B(0.26, 0.44, 0.3), mats.dark, 0, -0.22, 0);
    add(shoulder, B(0.36, 0.34, 0.4), mats.base, side * 0.03, -0.12, 0);
    add(shoulder, B(0.3, 0.09, 0.36), mats.accent, side * 0.03, 0.07, 0, false);
    add(shoulder, B(0.07, 0.3, 0.07), mats.metal, 0, -0.24, -0.17, false);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.46, 0);
    shoulder.add(elbow);
    // Elbow axle and forearm armor
    cylX(elbow, 0.15, 0.15, 0.34, mats.dark, 0, 0, 0, 12);
    add(elbow, B(0.28, 0.44, 0.3), mats.base, 0, -0.24, 0);
    add(elbow, B(0.22, 0.32, 0.1), mats.light, 0, -0.26, 0.17, false);
    add(elbow, B(0.08, 0.26, 0.2), mats.accent, side * 0.17, -0.24, 0, false);
    add(elbow, C(0.12, 0.13, 0.1, 12), mats.metal, 0, -0.47, 0, false);
    add(elbow, B(0.2, 0.14, 0.24), mats.dark, 0, -0.53, 0.02, false);

    // Extra arm detail: glow marker on the pauldron, side box, forearm rail and wrist lamp
    add(shoulder, B(0.22, 0.05, 0.04), mats.glow, side * 0.03, 0.07, 0.19, false);
    add(shoulder, B(0.08, 0.12, 0.2), mats.metal, side * 0.2, -0.1, -0.05, false);
    add(elbow, B(0.05, 0.36, 0.16), mats.metal, side * 0.215, -0.2, -0.04, false);
    add(elbow, B(0.055, 0.055, 0.055), mats.glow, side * 0.215, -0.4, -0.04, false);

    // Arm variant kits. There is no shield plate on the arms: shields work as a barrier only (see shieldBlocks).
    if (P.arms === 'heavy') {
      // Thick armored arms: wide shoulder cuff, bulky upper arm and a large gauntlet forearm
      add(shoulder, B(0.46, 0.44, 0.52), mats.base, side * 0.06, -0.12, 0);
      add(shoulder, B(0.56, 0.14, 0.58), mats.light, side * 0.06, 0.1, 0, false);
      add(shoulder, B(0.16, 0.44, 0.5), mats.accent, side * 0.29, -0.14, 0, false);
      add(shoulder, B(0.06, 0.2, 0.06), mats.glow, side * 0.38, -0.1, 0.14, false);
      add(shoulder, B(0.5, 0.1, 0.1), mats.metal, side * 0.06, -0.3, 0.24, false);
      add(elbow, B(0.42, 0.5, 0.44), mats.base, 0, -0.25, 0);
      add(elbow, B(0.34, 0.12, 0.38), mats.accent, 0, -0.04, 0, false);
      add(elbow, B(0.48, 0.16, 0.48), mats.dark, 0, 0.02, 0, false);
      add(elbow, B(0.1, 0.4, 0.38), mats.light, side * 0.25, -0.28, 0, false);
      add(elbow, B(0.36, 0.12, 0.12), mats.metal, 0, -0.56, 0.14, false);
      add(elbow, B(0.22, 0.06, 0.05), mats.glow, 0, -0.48, 0.25, false);
    } else if (P.arms === 'blade') {
      // Sleek fins: swept shoulder blade and long glowing forearm blades that reach past the wrist
      add(shoulder, B(0.3, 0.12, 0.78), mats.light, side * 0.16, 0.08, -0.1, false).rotation.x = -0.12;
      add(shoulder, B(0.07, 0.32, 0.5), mats.accent, side * 0.33, -0.02, -0.06, false);
      add(shoulder, B(0.04, 0.08, 0.44), mats.glow, side * 0.37, -0.02, -0.06, false);
      add(elbow, B(0.14, 0.9, 0.26), mats.metal, side * 0.26, -0.36, -0.1, false).rotation.x = 0.1;
      add(elbow, B(0.05, 0.8, 0.1), mats.glow, side * 0.34, -0.35, -0.1, false).rotation.x = 0.1;
      add(elbow, B(0.2, 0.34, 0.36), mats.base, side * 0.05, -0.24, 0, false);
      add(elbow, B(0.24, 0.08, 0.3), mats.accent, side * 0.05, -0.12, 0.02, false);
    }

    arms.push({ side, shoulder, elbow, bend, weapon: null, muzzle: null, chargeSprite: null });
    mergeGroupMeshes(shoulder);
    mergeGroupMeshes(elbow);
  }

  // ---- Wing attachments (flight pack; the Jet Wings upgrade unlocks real flight) ----
  const wingParts = [], wingFlames = [];
  if (P.wings === 'jet' || P.wings === 'heavy') {
    const jet = P.wings === 'jet';
    const wFlameGeo = new THREE.ConeGeometry(jet ? 0.1 : 0.13, jet ? 0.6 : 0.7, 8);
    wFlameGeo.rotateX(-HALF_PI);
    for (const side of [-1, 1]) {
      const wg = new THREE.Group();
      wg.position.set(side * 0.5 * bulk, 2.9, -0.6);
      torso.add(wg);
      // Mounting hinge and spar root
      cylZ(wg, 0.13, 0.13, 0.26, mats.metal, 0, 0, 0, 12, false);
      add(wg, B(0.34, 0.28, 0.3), mats.dark, side * 0.12, 0.02, -0.05, false);
      if (jet) {
        // Sleek forward-swept blade wings with a glowing leading edge
        const sweep = 0.34;
        const main = add(wg, B(1.5, 0.09, 0.52), mats.base, side * 0.95, 0.26, -0.06, false); main.rotation.z = side * sweep; main.rotation.y = side * -0.14;
        const lower = add(wg, B(1.1, 0.075, 0.4), mats.light, side * 0.72, 0.05, -0.16, false); lower.rotation.z = side * (sweep - 0.1); lower.rotation.y = side * -0.1;
        const tip = add(wg, B(0.5, 0.07, 0.62), mats.accent, side * 1.66, 0.62, -0.2, false); tip.rotation.z = side * 0.55; tip.rotation.y = side * -0.16;
        const edge = add(wg, B(1.35, 0.045, 0.07), mats.glow, side * 0.93, 0.335, 0.14, false); edge.rotation.z = side * sweep; edge.rotation.y = side * -0.14;
        // Outer thruster pod
        cylZ(wg, 0.11, 0.15, 0.62, mats.metal, side * 0.86, 0.08, -0.34, 12, false);
        cylZ(wg, 0.13, 0.13, 0.1, mats.accent, side * 0.86, 0.08, -0.02, 12, false);
        cylZ(wg, 0.075, 0.075, 0.05, mats.thruster, side * 0.86, 0.08, -0.65, 10, false);
        const flame = new THREE.Mesh(wFlameGeo, new THREE.MeshBasicMaterial({ color: pal.glow, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false }));
        flame.position.set(side * 0.86, 0.08, -0.68); wg.add(flame); wingFlames.push(flame);
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: pal.glow, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.85 }));
        halo.position.set(side * 0.86, 0.08, -0.9); halo.scale.set(1.5, 1.5, 1); wg.add(halo); wingFlames.push(halo);
      } else {
        // Heavy carrier wings: broad armored delta plates with twin thruster pods
        const main = add(wg, B(1.9, 0.13, 0.95), mats.base, side * 1.05, 0.26, -0.12, false); main.rotation.z = side * 0.24; main.rotation.y = side * -0.18;
        const plate = add(wg, B(1.35, 0.08, 0.72), mats.light, side * 0.85, 0.36, -0.1, false); plate.rotation.z = side * 0.24; plate.rotation.y = side * -0.18;
        const stripe = add(wg, B(1.5, 0.05, 0.12), mats.accent, side * 1.0, 0.4, 0.22, false); stripe.rotation.z = side * 0.24; stripe.rotation.y = side * -0.18;
        const fin = add(wg, B(0.12, 0.62, 0.62), mats.accent, side * 1.96, 0.72, -0.36, false); fin.rotation.z = side * 0.1; fin.rotation.y = side * -0.2;
        const edge = add(wg, B(1.55, 0.045, 0.08), mats.glow, side * 0.96, 0.22, 0.37, false); edge.rotation.z = side * 0.24; edge.rotation.y = side * -0.18;
        for (const z of [-0.34, 0.08]) {
          const px = side * (z < 0 ? 0.62 : 1.2);
          cylZ(wg, 0.12, 0.16, 0.7, mats.metal, px, 0.04, z - 0.18, 12, false);
          if (z < 0) {
            cylZ(wg, 0.08, 0.08, 0.05, mats.thruster, px, 0.04, z - 0.55, 10, false);
            const flame = new THREE.Mesh(wFlameGeo, new THREE.MeshBasicMaterial({ color: pal.glow, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false }));
            flame.position.set(px, 0.04, z - 0.58); wg.add(flame); wingFlames.push(flame);
            const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: pal.glow, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.85 }));
            halo.position.set(px, 0.04, z - 0.8); halo.scale.set(1.7, 1.7, 1); wg.add(halo); wingFlames.push(halo);
          }
        }
      }
      mergeGroupMeshes(wg);
      wingParts.push({ side, group: wg });
    }
  }

  // Merge static parts per moving group (hip pivots, torso, arms) for speed.
  for (const leg of legs) { mergeGroupMeshes(leg.hip); mergeGroupMeshes(leg.shin); }
  mergeGroupMeshes(root);
  mergeGroupMeshes(torso);

  const mech = { root, torso, legs, aimRig, arms, muzzles: [], chargeSprites: [], armorMats, mats, pal, parts: P, scale, bulk, wings: wingParts.length ? { parts: wingParts, flames: wingFlames, spread: 0 } : null, shoulderY: 2.76 * scale, weaponKey: null };
  setMechWeapon(mech, opts.weaponKey || 'pulse');
  return mech;
}

function setMechFlash(m, amount) {
  if (amount > 0.001) {
    const v = Math.min(1, amount / 0.07);
    for (const mat of m.armorMats) { mat.emissive.setHex(0xffffff); mat.emissiveIntensity = 0.36 * v; }
  } else {
    for (const mat of m.armorMats) {
      if (mat.emissiveIntensity !== 0) { mat.emissive.setHex(0x000000); mat.emissiveIntensity = 0; }
    }
  }
}

// Gait: hip swing, knee lift, planted feet, body bob and sway.
// walk = gait phase (radians), stride = 0..1 blend (moving or turning in place),
// extra = { roll, amp }.
function animateMech(m, walk, stride, bob, leanZ, leanX, extra) {
  const ex = extra || {};
  const st = clamp(stride || 0, 0, 1.15);
  const amp = ex.amp || 0.4;
  const fly = clamp(ex.fly || 0, 0, 1);   // 1 = airborne hover pose: knees tucked
  const TW = 0.8, SH = 0.73;              // thigh length and knee-to-sole length
  let lowFoot = Infinity;
  for (let i = 0; i < 2; i++) {
    const leg = m.legs[i];
    const ph = (walk || 0) + i * Math.PI;
    const sw = Math.sin(ph), cw = Math.cos(ph);
    // The hip swings the leg forward and back. The knee bends while the foot is lifted,
    // so the sole clears the ground in the middle of each step.
    const hip = -amp * sw * st;
    const lift = Math.max(0, cw);
    const knee = 0.8 * lift * Math.sqrt(lift) * st + 0.08 * st;
    leg.hip.rotation.x = hip * (1 - fly) + 0.3 * fly;
    leg.shin.rotation.x = knee * (1 - fly) + 0.92 * fly;
    // Height of the sole under the hip pivot (the leg hangs straight at rest).
    const hr = leg.hip.rotation.x, kr = leg.shin.rotation.x;
    const sole = 1.55 - (TW * Math.cos(hr) + SH * Math.cos(hr + kr));
    if (sole < lowFoot) lowFoot = sole;
  }
  // Lower the body so the lower foot stays on the floor. This also gives a natural
  // step bob: the torso drops a little at each heel strike and rises at mid-stance.
  m.root.position.y = clamp(0.02 - lowFoot, -0.34, 0.09);
  m.root.rotation.z = ex.roll || 0;
  m.torso.position.y = Math.abs(Math.sin(walk || 0)) * 0.04 * st + (bob || 0);
  m.torso.rotation.z = (leanZ || 0) + Math.sin(walk || 0) * 0.028 * st;   // shoulder sway per step
  m.torso.rotation.x = leanX || 0;
}

// Wing pose: folded at rest, spread while flying; thruster flames show while thrusting.
function poseMechWings(m, flying, thrust, dt) {
  const w = m.wings; if (!w) return;
  w.spread += ((flying ? 1 : 0) - w.spread) * (1 - Math.exp(-9 * dt));
  const s = w.spread;
  const flap = flying ? Math.sin(elapsed * 15) * 0.055 : 0;
  for (const wp of w.parts) {
    const side = wp.side;
    wp.group.rotation.z = side * (-0.62 + s * 0.78 + flap);
    wp.group.rotation.y = side * (0.55 - s * 0.62);
    wp.group.rotation.x = -0.1 * s;
  }
  const k = clamp(thrust, 0, 1);
  for (const f of w.flames) {
    f.visible = k > 0.02;
    if (!f.visible) continue;
    if (f.isSprite) {
      const sc = (0.85 + 1.15 * k) * (0.9 + 0.12 * Math.sin(elapsed * 48 + f.position.x * 7));
      f.scale.set(sc * 1.5, sc, 1); f.material.opacity = 0.75 * k;
    } else {
      const fl = 0.75 + 0.45 * k + 0.18 * Math.sin(elapsed * 52 + f.position.x * 9);
      f.scale.set(1, 1, fl * (0.55 + k)); f.material.opacity = 0.9 * k;
    }
  }
}

function disposeObj(obj) {
  obj.traverse((o) => {
    if (o.geometry && o.geometry !== ringGeo && o.geometry !== sphereGeo && !(o.geometry.userData && o.geometry.userData.shared)) o.geometry.dispose();
    if (o.material) {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const mat of mats) {
        if (mat.map && mat.map !== glowTex && mat.map !== smokeTex && mat.map !== exclaimTex && mat.map !== skyTex && mat.map !== floorTex) mat.map.dispose();
        mat.dispose();
      }
    }
  });
}

function disposeMech(m) {
  scene.remove(m.root);
  const mats = new Set();
  m.root.traverse((o) => {
    if (o.geometry && !(o.geometry.userData && o.geometry.userData.shared)) o.geometry.dispose();
    if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((mm) => { if (!mm.userData || !mm.userData.shared) mats.add(mm); });
  });
  mats.forEach((mm) => mm.dispose());
}

/* =========================================================
   EFFECTS: sprite particles, shockwave rings, tracers
   ========================================================= */
function removeParticle(p) {
  if (p.kind === 'ring') scene.remove(p.mesh); else scene.remove(p.sprite);
  p.mat.dispose();
}

function trimParticles() {
  const over = particles.length - 360;
  for (let i = 0; i < over; i++) { const p = particles.shift(); if (p) removeParticle(p); }
}

function addParticle(kind, x, y, z, o) {
  const p = { kind, life: o.life, maxLife: o.life, vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0, drag: o.drag || 0, grav: o.grav || 0, opacity: o.opacity === undefined ? 1 : o.opacity, scale0: o.scale || 1, scale1: o.scale1 === undefined ? (o.scale || 1) : o.scale1 };
  if (kind === 'ring') {
    const mat = new THREE.MeshBasicMaterial({ color: o.color, transparent: true, opacity: p.opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(ringGeo, mat);
    mesh.rotation.x = -HALF_PI; mesh.position.set(x, y, z); mesh.scale.setScalar(o.r0 || 1);
    scene.add(mesh);
    p.mesh = mesh; p.mat = mat; p.r0 = o.r0 || 1; p.r1 = o.r1 || 3;
  } else {
    let mat;
    if (kind === 'smoke') {
      mat = new THREE.SpriteMaterial({ map: smokeTex, color: o.color === undefined ? 0x4a453f : o.color, transparent: true, opacity: p.opacity, depthWrite: false });
    } else {
      mat = new THREE.SpriteMaterial({ map: glowTex, color: o.color === undefined ? 0xffffff : o.color, blending: THREE.AdditiveBlending, transparent: true, opacity: p.opacity, depthWrite: false });
    }
    const sp = new THREE.Sprite(mat);
    sp.position.set(x, y, z); sp.scale.set(p.scale0, p.scale0, 1);
    scene.add(sp);
    p.sprite = sp; p.mat = mat;
  }
  particles.push(p);
  trimParticles();
}

function addFlash(x, y, z, size, color, dur) {
  addParticle('flash', x, y, z, { color: color === undefined ? 0xffb347 : color, life: dur || 0.12, scale: size * 0.75, scale1: size * 1.3, opacity: 0.95 });
}

function addSparks(x, y, z, count, color, speedMul, evx, evy, evz) {
  for (let i = 0; i < count; i++) {
    const u = Math.random() * 2 - 1, a = Math.random() * TAU, q = Math.sqrt(Math.max(0, 1 - u * u));
    const sp = rand(3, 15) * (speedMul || 1);
    addParticle('spark', x, y, z, {
      color, life: rand(0.24, 0.6), scale: rand(0.18, 0.42),
      vx: q * Math.cos(a) * sp + (evx || 0), vy: u * sp + (evy || 0) + 0.8, vz: q * Math.sin(a) * sp + (evz || 0),
      drag: 2.6, grav: -6, opacity: 1
    });
  }
}

function addSmoke(x, y, z, count, speedMul) {
  const sm = speedMul || 1;
  for (let i = 0; i < count; i++) {
    addParticle('smoke', x + rand(-0.5, 0.5), y + rand(-0.2, 0.5), z + rand(-0.5, 0.5), {
      color: 0x45403a, life: rand(0.7, 1.4), scale: rand(0.8, 1.4), scale1: rand(2.4, 3.8), opacity: 0.42,
      vx: rand(-1.4, 1.4) * sm, vy: rand(0.6, 1.8) * sm, vz: rand(-1.4, 1.4) * sm, drag: 1.2
    });
  }
}

function addRing(x, y, z, r0, r1, dur, color, opacity) {
  addParticle('ring', x, y, z, { color, life: dur, r0, r1, opacity: opacity === undefined ? 0.9 : opacity });
}

function explode(x, y, z, size, color) {
  const c = color === undefined ? 0xffb347 : color;
  addFlash(x, y, z, 4.6 * size, c, 0.16);
  addFlash(x, y + 0.2, z, 2.6 * size, 0xfff0c4, 0.1);
  addRing(x, 0.14, z, 0.7, 5.4 * size, 0.46, c, 0.9);
  addRing(x, 0.1, z, 0.5, 3.2 * size, 0.3, 0xfff0d0, 0.7);
  addSparks(x, y, z, Math.floor(20 * size), c, 1.5 * size, 0, 2, 0);
  addSparks(x, y, z, Math.floor(11 * size), 0xfff0c4, 1.1 * size, 0, 1.5, 0);
  addSmoke(x, y + 0.3, z, Math.floor(7 * size), 1.1 * size);
}

function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    if (p.life <= 0) { removeParticle(p); particles.splice(i, 1); continue; }
    const f = p.life / p.maxLife;
    if (p.kind === 'ring') {
      const e = 1 - Math.pow(1 - f, 2.2);
      const r = p.r0 + (p.r1 - p.r0) * e;
      p.mesh.scale.setScalar(r);
      p.mat.opacity = p.opacity * Math.pow(f, 0.8);
    } else if (p.kind === 'spark') {
      if (p.drag) { const k = Math.exp(-p.drag * dt); p.vx *= k; p.vy *= k; p.vz *= k; }
      p.vy += p.grav * dt;
      p.sprite.position.x += p.vx * dt; p.sprite.position.y += p.vy * dt; p.sprite.position.z += p.vz * dt;
      p.mat.opacity = p.opacity * Math.pow(f, 0.7);
      const s = p.scale0 * (0.55 + 0.45 * f); p.sprite.scale.set(s, s, 1);
    } else if (p.kind === 'smoke') {
      if (p.drag) { const k = Math.exp(-p.drag * dt); p.vx *= k; p.vz *= k; }
      p.sprite.position.x += p.vx * dt; p.sprite.position.y += p.vy * dt; p.sprite.position.z += p.vz * dt;
      const s = p.scale0 + (p.scale1 - p.scale0) * (1 - f); p.sprite.scale.set(s, s, 1);
      p.mat.opacity = p.opacity * f;
    } else if (p.kind === 'flash') {
      p.mat.opacity = p.opacity * Math.pow(f, 1.3);
      const s = p.scale0 + (p.scale1 - p.scale0) * (1 - f); p.sprite.scale.set(s, s, 1);
    }
  }
}

// Bullet materials (shared) and geometry helpers
const bulletMats = {
  core: new THREE.MeshBasicMaterial({ color: 0xc4fbff }),
  glow: new THREE.SpriteMaterial({ map: glowTex, color: 0x35dcff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.9 }),
  odCore: new THREE.MeshBasicMaterial({ color: 0xfff2bd }),
  odGlow: new THREE.SpriteMaterial({ map: glowTex, color: 0xffb11b, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.9 }),
  eCore: new THREE.MeshBasicMaterial({ color: 0xffe6bd }),
  eGlow: new THREE.SpriteMaterial({ map: glowTex, color: 0xff6a2a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.95 })
};

// Small billboard health bars for damaged enemies
const barTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 8;
  const g = c.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 8, 8);
  return new THREE.CanvasTexture(c);
})();
const barBgMat = new THREE.SpriteMaterial({ map: barTex, color: 0x070b10, transparent: true, opacity: 0.82, depthTest: false, depthWrite: false });
const barEnemyMat = new THREE.SpriteMaterial({ map: barTex, color: 0xffb13b, depthTest: false, depthWrite: false });
const barBruteMat = new THREE.SpriteMaterial({ map: barTex, color: 0xff5b3a, depthTest: false, depthWrite: false });
barBgMat.userData.shared = true; barEnemyMat.userData.shared = true; barBruteMat.userData.shared = true;

// Bullet look per weapon and side (cached, shared materials per style).
// Tapered tail behind each shot so a bullet reads as a tracer, not a floating ball.
const bulletTailGeo = new THREE.ConeGeometry(1, 1, 8, 1, true);
const bulletStyles = new Map();
function bulletStyle(o) {
  if (o.od) return { core: bulletMats.odCore, glow: bulletMats.odGlow, coreScale: 0.14, coreLen: 0.42, glowScale: 1.35 };
  const wkey = WEAPONS[o.wkey] ? o.wkey : 'pulse';
  const key = (o.friendly ? 'f_' : 'e_') + wkey;
  if (bulletStyles.has(key)) return bulletStyles.get(key);
  const w = WEAPONS[wkey];
  let coreHex, glowHex, coreScale = 0.12, coreLen = 0.42, glowScale = 1.15;
  if (o.friendly) { coreHex = w.core; glowHex = w.color; }
  else {
    const es = { pulse: { c: 0xffe6bd, g: 0xff6a2a }, arc: { c: 0xfff3b0, g: 0xffb52a }, scatter: { c: 0xffdfae, g: 0xff5a1f }, rail: { c: 0xffe0ef, g: 0xff3f7a }, minigun: { c: 0xfff0c0, g: 0xffb52a }, rocket: { c: 0xffe0c0, g: 0xff5a1a } };
    const e2 = es[wkey] || es.pulse;
    coreHex = e2.c; glowHex = e2.g;
  }
  if (wkey === 'rail') { coreScale = 0.085; coreLen = 0.85; glowScale = 1.9; }
  else if (wkey === 'scatter') { coreScale = 0.075; coreLen = 0.22; glowScale = 0.75; }
  else if (wkey === 'arc') { coreScale = 0.07; coreLen = 0.22; glowScale = 0.65; }
  else if (wkey === 'minigun') { coreScale = 0.06; coreLen = 0.32; glowScale = 0.7; }
  else if (wkey === 'rocket') { coreScale = 0.2; coreLen = 1.3; glowScale = 1.9; }
  else { coreScale = 0.12; coreLen = 0.42; glowScale = 1.15; }
  const style = {
    core: new THREE.MeshBasicMaterial({ color: coreHex }),
    glow: new THREE.SpriteMaterial({ map: glowTex, color: glowHex, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.9 }),
    coreScale, coreLen, glowScale
  };
  bulletStyles.set(key, style);
  return style;
}

// Short-lived additive FX for laser beams and sword slashes.
const beams = [];
const beamGeo = new THREE.CylinderGeometry(1, 1, 1, 8, 1, true);
beamGeo.rotateX(HALF_PI);
const slashGeo = (() => {
  const half = 1.25;
  const g = new THREE.RingGeometry(0.6, 1.0, 32, 1, HALF_PI - half, half * 2);
  g.rotateX(-HALF_PI);
  g.rotateY(Math.PI);
  return g;
})();
function spawnBeam(x1, y1, z1, x2, y2, z2, color, width, life, over) {
  const dx = x2 - x1, dy = y2 - y1, dz = z2 - z1, len = Math.hypot(dx, dy, dz) || 1;
  // Beams draw over the scene (depthTest off) so the player's own bot never hides the shot.
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: !over, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(beamGeo, mat);
  if (over) mesh.renderOrder = 6;
  mesh.position.set((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2);
  _v1.set(dx / len, dy / len, dz / len);
  mesh.quaternion.setFromUnitVectors(Z_AXIS, _v1);
  mesh.scale.set(width, width, len);
  scene.add(mesh);
  beams.push({ mesh, mat, life, maxLife: life, width, base: 0, kind: 'beam' });
}
// Blade trail for the sword: a tilted arc at chest height that follows the chop.
// dir = 1 is the right arm (right to left), dir = -1 is the left arm (left to right).
function spawnSlash(x, z, yaw, range, color, dir = 1, y = 2.25) {
  const side = dir < 0 ? -1 : 1;
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(slashGeo, mat);
  mesh.position.set(x, y, z);
  mesh.rotation.set(0, yaw - 0.95 * side, -0.6 * side);
  mesh.scale.setScalar(range);
  mesh.visible = false;
  mesh.renderOrder = 5;
  scene.add(mesh);
  // The trail starts when the chop starts, after the short windup. The right arm
  // sweeps right to left and the left arm sweeps left to right.
  beams.push({ mesh, mat, life: 0.24, maxLife: 0.24, width: 0, base: range, kind: 'slash', yaw: yaw - 0.95 * side, sweep: 1.7 * side, tilt0: -0.6 * side, tilt1: -0.3 * side, delay: 0.06 });
}
function updateBeams(dt) {
  for (let i = beams.length - 1; i >= 0; i--) {
    const b = beams[i];
    if (b.delay > 0) { b.delay -= dt; if (b.delay > 0) continue; b.mesh.visible = true; }
    b.life -= dt;
    if (b.life <= 0) { scene.remove(b.mesh); b.mat.dispose(); beams.splice(i, 1); continue; }
    const f = b.life / b.maxLife;
    b.mat.opacity = (b.kind === 'slash' ? 0.85 : 0.95) * f;
    if (b.kind === 'beam') { const w = b.width * (0.55 + 0.45 * f); b.mesh.scale.x = w; b.mesh.scale.y = w; }
    else {
      const p = 1 - f;
      b.mesh.rotation.set(0, b.yaw + b.sweep * p, b.tilt0 + (b.tilt1 - b.tilt0) * p);
      b.mat.opacity = 0.9 * Math.min(1, p * 7) * Math.pow(f, 0.75);
      b.mesh.scale.setScalar(b.base * (0.9 + 0.14 * p));
    }
  }
}
function clearBeams() {
  for (const b of beams) { scene.remove(b.mesh); b.mat.dispose(); }
  beams.length = 0;
}

// Laser: instant beam from the muzzle. It burns every enemy on the line (pierce) and stops at the ground.
function fireLaser(st, ox, oy, oz, dx, dy, dz, dmg, color, pierce) {
  const MAXD = st.beamRange || 46;
  let end = rayCoverT(ox, oy, oz, dx, dy, dz, MAXD, 0, 0);
  if (dy < -0.001) { const tg = (0.06 - oy) / dy; if (tg > 0 && tg < end) end = tg; }
  const hits = [];
  for (const e of enemies) {
    const ex = e.x - ox, ey = e.centerY - oy, ez = e.z - oz;
    const along = ex * dx + ey * dy + ez * dz;
    if (along < 0.3 || along > end) continue;
    const px = ox + dx * along - e.x, py = oy + dy * along - e.centerY, pz = oz + dz * along - e.z;
    const rr = e.hitR + 0.35;
    if (px * px + py * py + pz * pz < rr * rr) hits.push({ e, along });
  }
  hits.sort((a, b) => a.along - b.along);
  if (hits.length) end = Math.min(MAXD, hits[hits.length - 1].along);
  const ex2 = ox + dx * end, ey2 = oy + dy * end, ez2 = oz + dz * end;
  // Start just ahead of the emitter lens. Three layers: soft glow, beam and white-hot core.
  const bx = ox + dx * 0.35, by = oy + dy * 0.35, bz = oz + dz * 0.35;
  spawnBeam(bx, by, bz, ex2, ey2, ez2, color, 0.42, 0.26, true);
  spawnBeam(bx, by, bz, ex2, ey2, ez2, color, 0.19, 0.28, true);
  spawnBeam(bx, by, bz, ex2, ey2, ez2, 0xffffff, 0.075, 0.22, true);
  addFlash(ox, oy, oz, 1.9, color, 0.09);
  addFlash(ex2, ey2, ez2, 2.1, color, 0.11);
  addFlash(ex2, ey2, ez2, 1.1, 0xffffff, 0.08);
  addRing(ex2, Math.max(0.25, ey2), ez2, 0.35, 2.3, 0.26, color, 0.85);
  addRing(ex2, Math.max(0.25, ey2), ez2, 0.3, 1.25, 0.18, 0xffffff, 0.8);
  addSparks(ex2, ey2, ez2, 7, color, 1.0, -dx * 2, 0.5, -dz * 2);
  let dm = dmg, n = 0;
  for (const h of hits) {
    if (n > pierce) break;
    hitEnemy(h.e, { x: ox + dx * h.along, y: oy + dy * h.along, z: oz + dz * h.along, vx: dx, vy: dy, vz: dz, dmg: dm });
    dm *= 0.65; n++;
  }
}

// Rocket blast: full damage on a direct hit, splash damage in a circle around it.
function rocketBlast(b) {
  const x = b.x, y = Math.max(0.5, b.y), z = b.z;
  const r = b.splashR || 2.5;
  explode(x, y, z, 1.3, b.friendly ? 0xffb050 : 0xff6a3a);
  addRing(x, 0.14, z, 0.6, r * 2.2, 0.42, 0xffc36b, 0.85);
  if (player) shake = Math.max(shake, Math.max(0, 12 - Math.hypot(player.x - x, player.z - z) * 0.45));
  Sound.explode(false);
  if (b.friendly) {
    for (const e of enemies.slice()) {
      const ex = e.x - x, ez = e.z - z, d = Math.hypot(ex, ez) || 1;
      if (d > r + e.hitR) continue;
      const direct = d <= e.hitR + 0.55;
      const dmg = direct ? b.dmg : b.splash * clamp(1 - (d - e.hitR) / r, 0.25, 1);
      e.hp -= dmg; e.flash = 0.09; e.recoil = 1;
      const kb = e.type === 'brute' ? 3.2 : 7;
      e.kx += ex / d * kb; e.kz += ez / d * kb;
      if (e.hp <= 0) killEnemy(e);
    }
  } else if (player && !player.dead && !b.blocked) {
    const d = Math.hypot(player.x - x, (player.y || 0) + 1.2 - y, player.z - z);
    if (d < r + 0.6) damagePlayer(b.splash * clamp(1 - d / (r + 0.6), 0.3, 1));
  }
}

// Shield barrier: true when an enemy shot reaches the bot inside its shield arc.
function shieldBlocks(b) {
  const half = SHIELD_BLOCK[botData.shield] || 0;
  if (!half || !player || player.dead) return false;
  const dx = b.x - player.x, dz = b.z - player.z, d = Math.hypot(dx, dz);
  if (d < 0.001) return false;
  const cosA = (dx * Math.sin(player.yaw) + dz * Math.cos(player.yaw)) / d;
  return cosA > Math.cos(half);
}
function shieldDeflect(b) {
  const p = player, glow = playerPalette().glow;
  p.blocks = (p.blocks || 0) + 1;
  addSparks(b.x, b.y, b.z, 7, glow, 1.1, -b.vx * 0.18, 0.9, -b.vz * 0.18);
  addFlash(b.x, b.y, b.z, 1.5, glow, 0.1);
  addRing(p.x, 0.12, p.z, 0.8, 2.2, 0.2, glow, 0.75);
  shake = Math.max(shake, 2.5);
  Sound.shield();
}

// Rocket model (shared): steel body, red nose, four fins and an exhaust flame.
const rocketKit = (() => {
  const bodyGeo = new THREE.CylinderGeometry(0.13, 0.16, 0.8, 10); bodyGeo.rotateX(HALF_PI);
  const noseGeo = new THREE.ConeGeometry(0.13, 0.36, 10); noseGeo.rotateX(HALF_PI);
  const finGeo = new THREE.BoxGeometry(0.3, 0.045, 0.3);
  const flameGeo = new THREE.ConeGeometry(0.14, 0.62, 8); flameGeo.rotateX(-HALF_PI);
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xd8dee4, roughness: 0.4, metalness: 0.6 });
  const noseMat = new THREE.MeshBasicMaterial({ color: 0xff5a24 });
  const finMat = new THREE.MeshBasicMaterial({ color: 0x3b4048 });
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xff7a22, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
  const coreMat = new THREE.MeshBasicMaterial({ color: 0xffe6a0, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
  return { bodyGeo, noseGeo, finGeo, flameGeo, bodyMat, noseMat, finMat, flameMat, coreMat };
})();

function spawnBullet(x, y, z, vx, vy, vz, o) {
  const g = new THREE.Group();
  const style = bulletStyle(o);
  let flame = null, flameCore = null;
  if (o.rocket) {
    // Rockets are real rocket meshes: body, nose, fins and a flickering exhaust.
    const k = rocketKit;
    g.add(new THREE.Mesh(k.bodyGeo, k.bodyMat));
    const nose = new THREE.Mesh(k.noseGeo, k.noseMat); nose.position.z = 0.58; g.add(nose);
    for (let i = 0; i < 4; i++) {
      const a = i * HALF_PI + Math.PI / 4;
      const fin = new THREE.Mesh(k.finGeo, k.finMat);
      fin.position.set(Math.cos(a) * 0.2, Math.sin(a) * 0.2, -0.26);
      fin.rotation.z = a;
      g.add(fin);
    }
    flame = new THREE.Mesh(k.flameGeo, k.flameMat);
    flame.position.z = -0.42; g.add(flame);
    flameCore = new THREE.Mesh(k.flameGeo, k.coreMat);
    flameCore.position.z = -0.4; flameCore.scale.set(0.55, 0.55, 0.7); g.add(flameCore);
    const glow = new THREE.Sprite(style.glow);
    glow.position.z = -0.5; glow.scale.set(2.3, 2.3, 1); g.add(glow);
  } else {
    const core = new THREE.Mesh(sphereGeo, style.core);
    core.scale.set(style.coreScale, style.coreScale, style.coreLen);
    const glow = new THREE.Sprite(style.glow);
    glow.scale.set(style.glowScale * 1.12, style.glowScale * 1.12, 1);
    g.add(core); g.add(glow);
    // Tapered energy tail behind the shot (tip points back along -Z).
    const tail = new THREE.Mesh(bulletTailGeo, style.core);
    const tailLen = style.coreLen * 2.3;
    tail.rotation.x = -HALF_PI;
    tail.position.z = -tailLen * 0.5 - style.coreLen * 0.25;
    tail.scale.set(style.coreScale * 1.05, tailLen, style.coreScale * 1.05);
    g.add(tail);
    if (o.wkey === 'rail') {
      // Rail lance: a thinner white-hot needle ahead of the violet slug.
      const tip = new THREE.Mesh(sphereGeo, style.core);
      tip.scale.set(style.coreScale * 0.55, style.coreScale * 0.55, style.coreLen * 0.3);
      tip.position.z = style.coreLen * 0.65;
      g.add(tip);
    }
  }
  const sp = Math.hypot(vx, vy, vz) || 1;
  _v1.set(vx / sp, vy / sp, vz / sp);
  g.quaternion.setFromUnitVectors(Z_AXIS, _v1);
  g.position.set(x, y, z);
  scene.add(g);
  bullets.push({
    x, y, z, vx, vy, vz, life: o.life, r: o.r, dmg: o.dmg, friendly: !!o.friendly, mesh: g,
    wkey: o.wkey || 'pulse', pierce: !!o.pierce, pierceLeft: o.pierce ? (o.pierceCount || 2) : 0, hitSet: o.pierce ? new Set() : null,
    rocket: !!o.rocket, splash: o.splash || 0, splashR: o.splashR || 2.5, trail: 0, flame, flameCore, ghost: !!o.ghost,
    trailColor: style.glow && style.glow.color ? style.glow.color.getHex() : 0xffffff
  });
}

function clearBullets() {
  for (const b of bullets) scene.remove(b.mesh);
  bullets = [];
}

/* =========================================================
   CAMERA: over-the-shoulder third-person rig
   ========================================================= */
const cam = {
  yawOffset: 0, targetYawOffset: 0, lookY: 2.25, targetLookY: 2.25,
  height: 6.2, targetHeight: 6.2, dist: 8.6, shoulder: 1.5, lookAhead: 22,
  pos: new THREE.Vector3(), look: new THREE.Vector3(), dir: new THREE.Vector3(0, 0, -1)
};
const _desired = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();
const _camPivot = new THREE.Vector3();

function updateCamera(dt, snap) {
  if (!player) return;
  cam.height += (cam.targetHeight - cam.height) * (snap ? 1 : 1 - Math.exp(-8 * dt));
  // Free-cursor aim swings the camera toward the cursor: yaw lead, pitch and height.
  cam.yawOffset += (cam.targetYawOffset - cam.yawOffset) * (snap ? 1 : 1 - Math.exp(-11 * dt));
  cam.lookY += (cam.targetLookY - cam.lookY) * (snap ? 1 : 1 - Math.exp(-11 * dt));
  const yaw = player.yaw + cam.yawOffset;
  const fx = Math.sin(yaw), fz = Math.cos(yaw);
  const rx = -Math.cos(yaw), rz = Math.sin(yaw);
  // Portrait screens: pull the camera back a little so the bot does not fill the view.
  const dist = cam.dist * clamp(1.2 / camera.aspect, 1, 1.45);
  const flightY = player.y || 0;
  _desired.set(player.x + rx * cam.shoulder - fx * dist, cam.height + flightY * 0.8, player.z + rz * cam.shoulder - fz * dist);
  _lookTarget.set(player.x + fx * cam.lookAhead + rx * 1.15, cam.lookY + flightY * 0.9, player.z + fz * cam.lookAhead + rz * 1.15);
  // Pull the camera in when a city block sits between the bot and the camera.
  _camPivot.set(player.x, 2.5 + flightY, player.z);
  const camT = rayCoverT(_camPivot.x, _camPivot.y, _camPivot.z, _desired.x - _camPivot.x, _desired.y - _camPivot.y, _desired.z - _camPivot.z, 1, 0.5, 0.5);
  if (camT < 1) _desired.lerpVectors(_camPivot, _desired, Math.max(0.18, camT - 0.06));
  if (snap || !cam.init) { cam.pos.copy(_desired); cam.look.copy(_lookTarget); cam.init = true; }
  else { cam.pos.lerp(_desired, 1 - Math.exp(-13 * dt)); cam.look.lerp(_lookTarget, 1 - Math.exp(-15 * dt)); }
  // Keep the sun shadow box centered on the player: sharp shadows over the big arena.
  const shadowX = Math.round(player.x), shadowZ = Math.round(player.z);
  sun.target.position.set(shadowX, 0, shadowZ);
  sun.position.set(shadowX - 33, 46, shadowZ + 21);
  camera.position.copy(cam.pos);
  camera.lookAt(cam.look);
  if (shake > 0.1) {
    camera.position.x += rand(-1, 1) * shake * 0.03;
    camera.position.y += rand(-1, 1) * shake * 0.026;
    camera.position.z += rand(-1, 1) * shake * 0.022;
    camera.lookAt(cam.look);
  }
  camera.updateMatrixWorld();
  camera.getWorldDirection(cam.dir);
}

function computeAimPoint(out) {
  const o = camera.position, d = cam.dir;
  let dist = 40;
  if (d.y < -0.002) {
    const tg = (0.5 - o.y) / d.y;
    if (tg > 6 && tg < dist) dist = tg;
  }
  out.set(o.x + d.x * dist, o.y + d.y * dist, o.z + d.z * dist);
  if (out.y < 0.35) out.y = 0.35;
  return out;
}

// Soft aim convergence: find the enemy closest to an aim ray (ox,oy,oz along dx,dy,dz).
function pickAimTarget(ox, oy, oz, dx, dy, dz) {
  let best = null, bestScore = Infinity;
  for (const e of enemies) {
    _v1.set(e.x - ox, e.centerY - oy, e.z - oz);
    const along = _v1.x * dx + _v1.y * dy + _v1.z * dz;
    if (along < 2 || along > 46) continue;
    const perp = Math.hypot(_v1.x - dx * along, _v1.y - dy * along, _v1.z - dz * along);
    if (perp < e.hitR * 0.85 + 0.75) {
      const score = perp - along * 0.015;
      if (score < bestScore) { bestScore = score; best = e; }
    }
  }
  return best;
}

/* =========================================================
   AUDIO (WebAudio synth, no files)
   ========================================================= */
const Sound = {
  ctx: null, master: null, noiseBuf: null, muted: false,
  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.55;
      this.master.connect(this.ctx.destination);
      const len = Math.floor(this.ctx.sampleRate * 1.0);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
    } catch (err) { this.ctx = null; }
  },
  resume() { this.init(); if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); },
  setMuted(m) {
    this.muted = m; if (this.master) this.master.gain.value = m ? 0 : 0.55;
    try { localStorage.setItem('rba-muted', m ? '1' : '0'); } catch (err) { /* ignore */ }
  },
  tone(freq, dur, type, vol, slideTo, delay) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime + (delay || 0);
    try {
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = type || 'square'; o.frequency.setValueAtTime(Math.max(20, freq), t);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.03);
    } catch (err) { /* ignore */ }
  },
  noise(dur, vol, freq, q, delay) {
    if (!this.ctx || this.muted || !this.noiseBuf) return;
    const t = this.ctx.currentTime + (delay || 0);
    try {
      const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf;
      const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(freq, t); f.Q.value = q || 0.8;
      const g = this.ctx.createGain(); g.gain.setValueAtTime(Math.max(0.0002, vol), t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(f); f.connect(g); g.connect(this.master); src.start(t); src.stop(t + dur + 0.03);
    } catch (err) { /* ignore */ }
  },
  click() { this.tone(440, 0.06, 'square', 0.04, 660); },
  shoot(kind) {
    if (kind === 'scatter') { this.tone(170, 0.15, 'square', 0.05, 62); this.noise(0.13, 0.065, 1050, 0.7); }
    else if (kind === 'rail') { this.tone(1350, 0.17, 'sawtooth', 0.04, 170); this.noise(0.09, 0.045, 3200, 1.2); }
    else if (kind === 'arc') { this.tone(700 + Math.random() * 140, 0.035, 'square', 0.022, 400); this.noise(0.025, 0.02, 2600, 0.8); }
    else if (kind === 'minigun') { this.tone(170 + Math.random() * 40, 0.03, 'square', 0.028, 90); this.noise(0.03, 0.032, 1500, 0.9); }
    else if (kind === 'rocket') { this.tone(120, 0.3, 'sawtooth', 0.07, 55); this.noise(0.26, 0.075, 700, 0.8); }
    else if (kind === 'laser') { this.tone(1500, 0.12, 'sawtooth', 0.038, 420); this.tone(900, 0.1, 'sine', 0.038, 300); }
    else if (kind === 'sword') { this.tone(330, 0.15, 'triangle', 0.055, 90); this.noise(0.15, 0.045, 2400, 1.4); }
    else { this.tone(560, 0.07, 'square', 0.032, 170); this.noise(0.045, 0.03, 1900, 0.7); }
  },
  enemyShoot() { this.tone(230, 0.12, 'sawtooth', 0.035, 90); this.noise(0.08, 0.025, 900, 0.8); },
  hit() { this.noise(0.05, 0.035, 2400, 1.2); },
  shield() { this.tone(900, 0.07, 'triangle', 0.045, 380); this.noise(0.05, 0.03, 3000, 1.4); },
  hurt() { this.tone(160, 0.2, 'sawtooth', 0.07, 60); this.noise(0.16, 0.07, 700, 0.8); },
  dash() { this.tone(200, 0.18, 'sawtooth', 0.055, 760); this.noise(0.15, 0.05, 1600, 0.6); },
  barrier() { this.tone(240, 0.35, 'sawtooth', 0.06, 880); this.tone(480, 0.3, 'triangle', 0.05, 1320, 0.06); this.noise(0.25, 0.04, 3400, 1.6); },
  barrierOff() { this.tone(760, 0.3, 'triangle', 0.05, 160); this.noise(0.2, 0.04, 1800, 0.8); },
  denied() { this.tone(150, 0.08, 'square', 0.03, 100); },
  pickup() { this.tone(660, 0.1, 'sine', 0.07, null, 0); this.tone(880, 0.14, 'sine', 0.07, null, 0.08); },
  overdrive() { this.tone(440, 0.1, 'square', 0.05, null, 0); this.tone(660, 0.1, 'square', 0.05, null, 0.08); this.tone(990, 0.2, 'square', 0.05, null, 0.16); },
  waveStart() { this.tone(92, 0.55, 'sawtooth', 0.075, 138, 0); this.tone(138, 0.5, 'square', 0.035, 185, 0.16); },
  waveClear() { this.tone(523, 0.14, 'triangle', 0.07, null, 0); this.tone(659, 0.14, 'triangle', 0.07, null, 0.11); this.tone(784, 0.28, 'triangle', 0.075, null, 0.22); },
  explode(big) {
    const v = big ? 1 : 0.62;
    this.noise(big ? 0.6 : 0.36, 0.26 * v, big ? 460 : 700, 0.7);
    this.tone(big ? 85 : 120, big ? 0.5 : 0.28, 'sawtooth', 0.12 * v, 32);
  }
};

function syncSoundUi() {
  ui.btnSoundMenu.textContent = 'SOUND: ' + (Sound.muted ? 'OFF' : 'ON');
  ui.btnSoundMenu.setAttribute('aria-pressed', String(!Sound.muted));
  ui.btnSoundHud.classList.toggle('off', Sound.muted);
}

function toggleSound() {
  Sound.setMuted(!Sound.muted);
  syncSoundUi();
  if (!Sound.muted) { Sound.resume(); Sound.click(); }
}

function initSoundFromStorage() {
  let m = false;
  try { m = localStorage.getItem('rba-muted') === '1'; } catch (err) { /* ignore */ }
  Sound.muted = m; syncSoundUi();
}

function updateAmbient(dt) {
  dust.rotation.y += dt * 0.008;
  for (const f of fires) {
    for (const fl of f.flames) {
      const k = 0.82 + 0.22 * Math.sin(elapsed * 11 + fl.phase) * Math.sin(elapsed * 6.7 + fl.phase * 2);
      fl.sprite.scale.set(fl.baseScale * (0.9 + 0.15 * k), fl.baseScale * 1.25 * k, 1);
      fl.sprite.position.y = fl.baseY + 0.08 * Math.sin(elapsed * 9 + fl.phase);
      fl.sprite.material.opacity = fl.baseOpacity * (0.82 + 0.18 * k);
    }
    f.light.intensity = f.baseIntensity * (0.8 + 0.2 * Math.sin(elapsed * 12 + f.phase) * Math.sin(elapsed * 5.3 + f.phase));
    for (const em of f.embers) {
      const t = ((elapsed * em.speed + em.phase) % em.h) / em.h;
      em.sprite.position.set(em.dx * t + Math.sin(elapsed * 1.7 + em.phase) * 0.4 * t, 0.8 + t * em.h, em.dz * t + Math.cos(elapsed * 1.3 + em.phase) * 0.3 * t);
      em.sprite.material.opacity = 0.75 * Math.sin(Math.PI * t);
      const s = 0.22 + 0.25 * (1 - t); em.sprite.scale.set(s, s, 1);
    }
  }
  // City lights: warning beacons blink, holo signs shimmer, sky traffic loops
  for (const b of cityBeacons) b.mesh.visible = Math.sin(elapsed * b.speed + b.phase) > -0.35;
  for (const h of holoFlicker) {
    const k = 0.86 + 0.14 * Math.sin(elapsed * h.speed + h.phase) - (Math.sin(elapsed * 23 + h.phase * 3) > 0.93 ? 0.4 : 0);
    h.mat.opacity = Math.max(0.3, h.base * k);
  }
  for (const c of skyCraft) {
    c.a += c.speed * dt;
    const cy = c.y + Math.sin(elapsed * 0.6 + c.bob) * 0.5;
    c.head.position.set(Math.cos(c.a) * c.r, cy, Math.sin(c.a) * c.r);
    const at = c.a - c.len;
    c.tail.position.set(Math.cos(at) * c.r, cy, Math.sin(at) * c.r);
  }
}

/* =========================================================
   ENTITIES: player, enemies, pickups, spawn markers
   ========================================================= */
function clampToArena(e, margin) {
  const R = ARENA_R - margin;
  const d = Math.hypot(e.x, e.z);
  if (d > R) { e.x = e.x / d * R; e.z = e.z / d * R; return true; }
  return false;
}

// Cover brain for bots: run to the far side of a block when hurt, and steer around a block when the shot is blocked.
function seekCover(e) {
  const p = player; if (!p) return false;
  let best = null, bs = Infinity;
  for (const c of COVERS) {
    const px = p.x - c.x, pz = p.z - c.z;
    const ox = c.w / 2 + 1.0, oz = c.d / 2 + 1.0;
    const cand = [{ x: c.x - ox, z: c.z }, { x: c.x + ox, z: c.z }, { x: c.x, z: c.z - oz }, { x: c.x, z: c.z + oz }];
    for (const q of cand) {
      if (Math.hypot(q.x, q.z) > ARENA_R - 2.2) continue;
      if ((q.x - c.x) * px + (q.z - c.z) * pz > 0) continue; // must be the far side from the player
      const de = Math.hypot(q.x - e.x, q.z - e.z);
      if (de > 24) continue;
      const sc = de + Math.hypot(q.x - p.x, q.z - p.z) * 0.25;
      if (sc < bs) { bs = sc; best = q; }
    }
  }
  if (!best) return false;
  e.coverX = best.x; e.coverZ = best.z; e.coverT = rand(2.2, 3.4); e.detourT = 0;
  return true;
}
function setDetour(e, p) {
  e.detourT = 0.45;
  const box = segmentCover(e.x, e.z, p.x, p.z);
  if (!box) { e.detourX = p.x; e.detourZ = p.z; return; }
  const m = 1.7; // wide enough that any bot body clears the wall corner
  const hw = box.w / 2 + m, hd = box.d / 2 + m;
  const corners = [
    { x: box.x - hw, z: box.z - hd }, { x: box.x + hw, z: box.z - hd },
    { x: box.x - hw, z: box.z + hd }, { x: box.x + hw, z: box.z + hd }
  ];
  let best = null, bs = Infinity, fallback = null, fb = Infinity;
  const ed = Math.hypot(e.x - p.x, e.z - p.z);
  for (const q of corners) {
    if (Math.hypot(q.x, q.z) > ARENA_R - 1.6) continue;
    if (coverHit(q.x, 0.5, q.z, 0.35)) continue;
    const de = Math.hypot(q.x - e.x, q.z - e.z), dp = Math.hypot(q.x - p.x, q.z - p.z);
    if (de < fb) { fb = de; fallback = q; }
    if (!hasLOS(q.x, q.z, p.x, p.z)) continue;
    const sc = de + dp * 0.3 - (dp < ed ? 2.5 : 0);
    if (sc < bs) { bs = sc; best = q; }
  }
  const q = best || fallback;
  if (q) { e.detourX = q.x; e.detourZ = q.z; }
  else { e.detourX = p.x; e.detourZ = p.z; }
}

function nearestEnemy(x, z) {
  let found = null, bd = Infinity;
  for (const e of enemies) {
    const d = (e.x - x) * (e.x - x) + (e.z - z) * (e.z - z);
    if (d < bd) { bd = d; found = e; }
  }
  return found;
}

function makePlayer() {
  const mech = createMech(playerPalette(), { scale: 1.0, bulk: 1.0, label: botData.id, weaponKey: weaponData.selected, parts: playerParts() });
  scene.add(mech.root);
  return {
    x: 0, z: 19, r: 0.95, yaw: Math.PI, bodyYaw: Math.PI, torsoYaw: 0, turnRate: 0, roll: 0, amp: 0.3,
    y: 0, vy: 0, flyFuel: 1, flying: false,
    aimElev: 0, armYaw: 0, aimPoint: new THREE.Vector3(0, 1.8, 0),
    weaponKey: weaponData.selected,
    hp: pilotMaxHp(), maxHp: pilotMaxHp(), speed: 7.9, walk: 0, stride: 0, moving: false,
    fireCd: 0.2, fireSide: 1, flash: 0, recoil: 0, miniSpin: 0, spinRate: 1.45, swingT: 0,
    dashT: 0, dashCd: 0, dashX: 0, dashZ: 1, invuln: 1.1, overdrive: 0,
    sprinting: false, sprint: 0, sprintHold: 0, sprintCd: 0,
    barrier: 0, barrierCd: 0,
    kx: 0, kz: 0, velX: 0, velZ: 0, leanZ: 0, leanX: 0,
    blocks: 0, dead: false, touchTarget: null, mech, isPlayer: true
  };
}

function makeEnemy(type, x, z, n) {
  const def = ENEMY_TYPES[type];
  const hp = def.hp + (n - 1) * def.hpGrow;
  const speed = Math.min(def.speedCap, def.speed + (n - 1) * def.speedGrow);
  const weaponKey = enemyWeaponFor(type, n);
  const mech = createMech(def.pal, { scale: def.scale, bulk: def.bulk, brute: type === 'brute', label: type === 'scout' ? 'R-1' : (type === 'gunner' ? 'S-2' : 'J-0'), weaponKey, parts: ENEMY_PARTS[type] });
  scene.add(mech.root);
  mech.root.position.set(x, 0, z);

  // Billboard health bar (hidden until damaged)
  const barW = (type === 'brute' ? 2.5 : (type === 'gunner' ? 1.9 : 1.6)) / def.scale;
  const barBg = new THREE.Sprite(barBgMat);
  barBg.position.set(0, 4.55, 0); barBg.scale.set(barW + 0.24, 0.24, 1); barBg.renderOrder = 9; barBg.visible = false;
  const barFill = new THREE.Sprite(type === 'brute' ? barBruteMat : barEnemyMat);
  barFill.position.set(0, 4.56, 0); barFill.scale.set(barW, 0.15, 1); barFill.renderOrder = 10; barFill.visible = false;
  mech.root.add(barBg); mech.root.add(barFill);

  return {
    type, x, z, r: def.r, hitR: def.hitR, centerY: def.centerY, score: def.score, hp, maxHp: hp, speed, barW, barBg, barFill,
    scale: def.scale, bodyYaw: Math.atan2(-x, -z), aimElev: 0, armYaw: 0, walk: rand(0, TAU), stride: 0, moving: false,
    weaponKey, weaponLv: clamp(1 + Math.floor((n - 1) / 2), 1, 5),
    flash: 0, recoil: 0, charge: 0, fireCd: type === 'scout' ? rand(0.9, 1.8) : rand(1.6, 2.5), hitCd: 0,
    strafeDir: Math.random() < 0.5 ? -1 : 1, seed: rand(0, TAU), kx: 0, kz: 0,
    detourX: 0, detourZ: 0, detourT: 0, coverX: 0, coverZ: 0, coverT: 0, mech
  };
}

function buildWave(n) {
  const list = [];
  const scouts = 2 + Math.floor(n * 0.7);
  const gunners = n === 1 ? 1 : 1 + Math.floor(n * 0.5);
  const brutes = n >= 3 ? Math.min(4, Math.floor((n - 1) / 2)) : 0;
  for (let i = 0; i < scouts; i++) list.push('scout');
  for (let i = 0; i < gunners; i++) list.push('gunner');
  for (let i = 0; i < brutes; i++) list.push('brute');
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = list[i]; list[i] = list[j]; list[j] = t;
  }
  return list;
}

/* ---------------- Pickups ---------------- */
function createPickupMesh(type) {
  const isRepair = type === 'repair';
  const color = isRepair ? 0x7dffa0 : 0xffc93d;
  const g = new THREE.Group();
  const float = new THREE.Group(); float.position.y = 1.25; g.add(float);
  const mat = new THREE.MeshBasicMaterial({ color: isRepair ? 0xc8ffd5 : 0xffe9a6 });
  if (isRepair) {
    float.add(new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.92, 0.28), mat));
    float.add(new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.28, 0.28), mat));
    float.add(new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.92), mat));
  } else {
    float.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.58, 0), mat));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.07, 8, 22), new THREE.MeshBasicMaterial({ color: 0xffb11b }));
    ring.rotation.x = HALF_PI; float.add(ring);
  }
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.6 }));
  halo.scale.set(3.4, 3.4, 1); halo.position.y = 1.25; g.add(halo);
  const ringMesh = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  ringMesh.rotation.x = -HALF_PI; ringMesh.position.y = 0.08; ringMesh.scale.setScalar(1.9); g.add(ringMesh);
  return { group: g, float, halo, ring: ringMesh, color };
}

function spawnPickup(x, z, type) {
  const vis = createPickupMesh(type);
  scene.add(vis.group);
  const pk = { x, z, type, age: 0, life: 14, seed: rand(0, TAU), vis };
  clampToArena(pk, 1.8);
  resolveCover(pk, 1.0);
  vis.group.position.set(pk.x, 0, pk.z);
  pickups.push(pk);
}

function removePickup(pk) {
  scene.remove(pk.vis.group);
  disposeObj(pk.vis.group);
  const idx = pickups.indexOf(pk);
  if (idx >= 0) pickups.splice(idx, 1);
}

function updatePickups(dt) {
  const p = player;
  for (let i = pickups.length - 1; i >= 0; i--) {
    const pk = pickups[i];
    pk.age += dt; pk.life -= dt;
    if (pk.life <= 0) { removePickup(pk); continue; }
    const v = pk.vis;
    v.float.rotation.y += dt * 1.7;
    v.float.position.y = 1.25 + Math.sin(pk.age * 3.2 + pk.seed) * 0.18;
    v.halo.material.opacity = 0.45 + 0.22 * Math.sin(pk.age * 5 + pk.seed);
    v.ring.scale.setScalar(1.8 + 0.25 * Math.sin(pk.age * 4 + pk.seed));
    v.group.visible = !(pk.life < 3 && Math.floor(pk.life * 9) % 2 === 0);
    if (p && !p.dead && Math.hypot(p.x - pk.x, p.z - pk.z) < 1.9) {
      const type = pk.type;
      removePickup(pk);
      if (type === 'repair') {
        const healed = Math.min(30, p.maxHp - p.hp);
        p.hp = Math.min(p.maxHp, p.hp + 30);
        showToast('HULL REPAIRED +' + Math.round(healed), '');
        addRing(p.x, 0.12, p.z, 0.8, 4.2, 0.42, 0x82ffa0, 0.9);
        addSparks(p.x, 1.6, p.z, 12, 0x9fffa8, 0.85, 0, 1.5, 0);
        Sound.pickup();
      } else {
        p.overdrive = Math.min(12, Math.max(0, p.overdrive) + 9);
        shell.classList.add('overdrive');
        showToast('OVERDRIVE ONLINE — 9s', 'amber');
        addRing(p.x, 0.12, p.z, 0.8, 4.8, 0.46, 0xffbe46, 0.95);
        addSparks(p.x, 1.6, p.z, 14, 0xffd36b, 0.9, 0, 1.5, 0);
        Sound.overdrive();
      }
    }
  }
}

/* ---------------- Spawn markers ---------------- */
function removeMarker(m) {
  scene.remove(m.group);
  disposeObj(m.group);
  const idx = markers.indexOf(m);
  if (idx >= 0) markers.splice(idx, 1);
}

function pickSpawnPoint() {
  let bestPt = null, bestScore = -Infinity;
  for (let i = 0; i < 18; i++) {
    const a = Math.random() * TAU;
    const x = Math.cos(a) * (ARENA_R - 1.7), z = Math.sin(a) * (ARENA_R - 1.7);
    if (coverHit(x, 0.5, z, 1.5)) continue;
    const dp = Math.hypot(x - player.x, z - player.z);
    let dm = 99;
    for (const m of markers) dm = Math.min(dm, Math.hypot(x - m.x, z - m.z));
    let sc = Math.min(dp, ARENA_R * 0.85) + Math.min(dm, 4.5) * 1.6 + rand(0, 2.5);
    if (dp < 9) sc -= 80;
    if (dm < 3.6) sc -= 60;
    if (sc > bestScore) { bestScore = sc; bestPt = { x, z }; }
  }
  return bestPt;
}

function updateSpawning(dt) {
  if (!waveActive) return;
  const maxAlive = Math.min(10, 5 + Math.floor(wave / 2));
  spawnTimer -= dt;
  if (waveQueue.length > 0 && spawnTimer <= 0 && markers.length + enemies.length < maxAlive) {
    const type = waveQueue.shift();
    const def = ENEMY_TYPES[type];
    const pt = pickSpawnPoint();
    const g = new THREE.Group(); g.position.set(pt.x, 0, pt.z);
    const baseR = def.r * 2.15;

    const ringMat = new THREE.MeshBasicMaterial({ color: 0xff4a30, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringGeo, ringMat); ring.rotation.x = -HALF_PI; ring.position.y = 0.07; ring.scale.setScalar(baseR); g.add(ring);
    const discMat = new THREE.MeshBasicMaterial({ color: 0xff3a24, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1, 32), discMat); disc.rotation.x = -HALF_PI; disc.position.y = 0.05; disc.scale.setScalar(baseR * 0.9); g.add(disc);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xff5a35, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.9, 7, 16, 1, true), beamMat); beam.position.y = 3.5; g.add(beam);
    const exMat = new THREE.SpriteMaterial({ map: exclaimTex, transparent: true, depthWrite: false, depthTest: false });
    const ex = new THREE.Sprite(exMat); ex.position.y = 4.5; ex.scale.set(1.4, 2.8, 1); ex.renderOrder = 8; g.add(ex);
    scene.add(g);
    markers.push({ x: pt.x, z: pt.z, type, timer: 0.95, max: 0.95, baseR, group: g, ring, ringMat, disc, discMat, beam, beamMat, ex, exMat, seed: rand(0, TAU) });
    spawnTimer = Math.max(0.38, 0.72 - wave * 0.025);
  }

  for (let i = markers.length - 1; i >= 0; i--) {
    const m = markers[i];
    m.timer -= dt;
    const t = 1 - m.timer / m.max;
    m.ring.scale.setScalar(m.baseR * (1 + 0.07 * Math.sin(elapsed * 14 + m.seed)));
    m.ringMat.opacity = 0.5 + 0.4 * t;
    m.beamMat.opacity = 0.1 + 0.22 * t * (0.72 + 0.28 * Math.sin(elapsed * 18 + m.seed));
    m.discMat.opacity = 0.08 + 0.16 * t;
    const es = 1.25 + 0.18 * Math.sin(elapsed * 15 + m.seed); m.ex.scale.set(es, es * 2, 1);
    m.exMat.opacity = 0.65 + 0.35 * t;
    if (m.timer <= 0) {
      const e = makeEnemy(m.type, m.x, m.z, wave);
      enemies.push(e);
      addRing(m.x, 0.12, m.z, 0.7, 3.6, 0.36, 0xff8055, 0.9);
      addSparks(m.x, 1.2, m.z, 12, 0xff9a55, 0.95, 0, 1.2, 0);
      addFlash(m.x, 1.3, m.z, 2.6, 0xff8055, 0.14);
      shake = Math.max(shake, 2);
      removeMarker(m);
    }
  }
}

/* =========================================================
   COMBAT
   ========================================================= */
const _muzzle = new THREE.Vector3();
const _shotDir = new THREE.Vector3(), _shotDir2 = new THREE.Vector3(), _twinPos = new THREE.Vector3();
const _muzzleQuat = new THREE.Quaternion();
// World direction of a barrel (the +Z axis of the weapon group).
function muzzleDir(mz, out) {
  mz.getWorldQuaternion(_muzzleQuat);
  return out.set(0, 0, 1).applyQuaternion(_muzzleQuat).normalize();
}

function flashCrosshair(kill) {
  ui.crosshair.classList.remove('hit', 'kill');
  ui.crosshair.classList.add(kill ? 'kill' : 'hit');
  clearTimeout(crossTimer);
  crossTimer = setTimeout(() => ui.crosshair.classList.remove('hit', 'kill'), kill ? 140 : 80);
}

function firePlayer() {
  const p = player, od = p.overdrive > 0, m = p.mech;
  const key = p.weaponKey || 'pulse', st = weaponStats(key, weaponLevel(key)), w = st.w;
  // Online: the arena server resolves hits. The client only shows local muzzle
  // effects and sends the shot with its next input message.
  if (onlineActive) {
    if (w.melee) {
      p.fireCd = od ? st.odInterval : st.interval;
      p.swingT = SWORD_SWING; p.recoil = Math.max(p.recoil, 0.5);
      spawnSlash(p.x, p.z, p.yaw, st.range + 0.35, od ? 0xffd25a : w.color, 1, p.y + 2.25);
      spawnSlash(p.x, p.z, p.yaw, st.range + 0.35, od ? 0xffd25a : w.color, -1, p.y + 2.25);
      shake = Math.max(shake, w.shake * 0.45);
      Sound.shoot('sword');
      mpFire = true;
      return;
    }
    p.fireSide *= -1;
    const mz = m.muzzles[p.fireSide > 0 ? 0 : 1];
    mz.getWorldPosition(_muzzle);
    muzzleDir(mz, _shotDir);
    const dx = _shotDir.x, dy = _shotDir.y, dz = _shotDir.z;
    p.fireCd = od ? st.odInterval : st.interval;
    if (w.spinUp) p.fireCd *= 1.9 - 0.9 * p.miniSpin;
    p.recoil = w.spinUp ? 0.35 : 1;
    mpFire = true;
    shake = Math.max(shake, w.shake * (od ? 1.15 : 1) * (w.spinUp ? 0.6 + 0.4 * p.miniSpin : 1));
    addFlash(_muzzle.x + dx * 0.45, _muzzle.y + dy * 0.45, _muzzle.z + dz * 0.45, w.flash * (od ? 1.2 : 1), od ? 0xffc83d : w.glow, 0.07);
    addSparks(_muzzle.x, _muzzle.y, _muzzle.z, 2, od ? 0xffd25a : w.color, 0.55, dx * 4, dy * 4, dz * 4);
    Sound.shoot(key);
    return;
  }
  const dmgMul = (od ? 1.45 : 1) * pilotDmgMul();

  // Sword: wide melee arc in front of the bot, with heavy knockback
  if (w.melee) {
    p.fireCd = od ? st.odInterval : st.interval;
    p.swingT = SWORD_SWING; p.recoil = Math.max(p.recoil, 0.5);
    const dmg = st.dmg * dmgMul;
    let hits = 0;
    for (const e of enemies.slice()) {
      if (p.y > 2.6) continue;            // sword cannot reach the ground from high in the air
      const ex = e.x - p.x, ez = e.z - p.z, d = Math.hypot(ex, ez) || 1;
      if (d > st.range + e.hitR) continue;
      let da = Math.atan2(ex, ez) - p.yaw;
      while (da > Math.PI) da -= TAU;
      while (da < -Math.PI) da += TAU;
      if (Math.abs(da) > st.arcHalf) continue;
      hitEnemy(e, { x: e.x, y: e.centerY, z: e.z, vx: ex / d, vy: 0.3, vz: ez / d, dmg });
      if (enemies.includes(e)) { e.kx += ex / d * 8; e.kz += ez / d * 8; }
      hits++;
    }
    spawnSlash(p.x, p.z, p.yaw, st.range + 0.35, od ? 0xffd25a : w.color, 1, p.y + 2.25);
    spawnSlash(p.x, p.z, p.yaw, st.range + 0.35, od ? 0xffd25a : w.color, -1, p.y + 2.25);
    shake = Math.max(shake, w.shake * (hits ? 1 : 0.45));
    Sound.shoot('sword');
    return;
  }

  p.fireSide *= -1;
  const mz = m.muzzles[p.fireSide > 0 ? 0 : 1];
  mz.getWorldPosition(_muzzle);
  // The guns point at the aim point (see aimMechWeapons), so every shot starts at
  // the barrel tip and travels along the barrel that fires it.
  muzzleDir(mz, _shotDir);
  const dx = _shotDir.x, dy = _shotDir.y, dz = _shotDir.z;
  const dmg = st.dmg * dmgMul;

  // Laser: instant beam from the emitter lens
  if (w.beam) {
    p.fireCd = od ? st.odInterval : st.interval;
    fireLaser(st, _muzzle.x, _muzzle.y, _muzzle.z, dx, dy, dz, dmg, od ? 0xffd25a : w.color, st.laserPierce);
    p.recoil = 0.7;
    shake = Math.max(shake, w.shake * (od ? 1.15 : 1));
    Sound.shoot('laser');
    return;
  }

  // Minigun: spin-up. The first shots are slow, then it reaches full rate.
  let cd = od ? st.odInterval : st.interval;
  if (w.spinUp) cd *= 1.9 - 0.9 * p.miniSpin;
  p.fireCd = cd;
  const sp = st.speed, n = st.pellets, isRocket = !!w.rocket;
  // Twin rockets leave the two launchers together. Other weapons use the arm that
  // fires; pellets fan out around that barrel and single shots get a small spread.
  const twin = isRocket && n > 1 && m.muzzles.length > 1;
  for (let i = 0; i < n; i++) {
    let sx = _muzzle.x, sy = _muzzle.y, sz = _muzzle.z;
    if (twin) {
      const tmz = m.muzzles[i % 2];
      tmz.getWorldPosition(_twinPos);
      sx = _twinPos.x; sy = _twinPos.y; sz = _twinPos.z;
      muzzleDir(tmz, _shotDir2);
      _v2.copy(_shotDir2);
    } else {
      _v2.copy(_shotDir);
    }
    let ang, tilt;
    if (twin) { ang = rand(-st.spread, st.spread) * 0.5; tilt = rand(-st.spread, st.spread) * 0.3; }
    else if (n > 1) { ang = (i - (n - 1) / 2) * Math.max(st.spread, 0.05) * 0.9 + rand(-0.02, 0.02); tilt = rand(-0.03, 0.03); }
    else { ang = rand(-st.spread, st.spread); tilt = rand(-st.spread, st.spread) * 0.6; }
    _v2.applyAxisAngle(UP, ang);
    _v2.y += tilt; _v2.normalize();
    spawnBullet(sx, sy, sz, _v2.x * sp, _v2.y * sp, _v2.z * sp, {
      life: st.bulletLife, r: st.bulletR, dmg, friendly: true, od, pierce: st.pierce, pierceCount: st.pierceCount, wkey: key,
      rocket: isRocket, splash: isRocket ? st.splash * dmgMul : 0, splashR: st.splashR || 2.5
    });
    if (isRocket && (twin || i === 0)) {
      addFlash(sx + _v2.x * 0.5, sy + _v2.y * 0.5, sz + _v2.z * 0.5, w.flash * (od ? 1.2 : 1) * 0.8, od ? 0xffc83d : w.glow, 0.07);
      addSmoke(sx - _v2.x * 0.5, sy - _v2.y * 0.5, sz - _v2.z * 0.5, 1, 0.28);
    }
  }

  p.recoil = w.spinUp ? 0.35 : 1;
  shake = Math.max(shake, w.shake * (od ? 1.15 : 1) * (w.spinUp ? 0.6 + 0.4 * p.miniSpin : 1));
  addFlash(_muzzle.x + dx * 0.45, _muzzle.y + dy * 0.45, _muzzle.z + dz * 0.45, w.flash * (od ? 1.2 : 1), od ? 0xffc83d : w.glow, 0.07);
  addSparks(_muzzle.x, _muzzle.y, _muzzle.z, n > 1 ? 4 : 2, od ? 0xffd25a : w.color, 0.55, dx * 4, dy * 4, dz * 4);
  Sound.shoot(key);
}

function tryDash() {
  if (state !== STATE.PLAYING || !player || player.dead) return;
  if (player.dashCd > 0 || player.dashT > 0) return;
  const inp = getMoveInput();
  let f = -inp.y, s = inp.x;
  let dx, dz;
  const mag = Math.hypot(f, s);
  if (mag > 0.2) {
    f /= mag; s /= mag;
    const fhx = Math.sin(player.yaw), fhz = Math.cos(player.yaw);
    const rx = -Math.cos(player.yaw), rz = Math.sin(player.yaw);
    dx = fhx * f + rx * s; dz = fhz * f + rz * s;
  } else {
    dx = Math.sin(player.yaw); dz = Math.cos(player.yaw);
  }
  const len = Math.hypot(dx, dz) || 1; dx /= len; dz /= len;

  player.dashX = dx; player.dashZ = dz;
  player.dashT = DASH_TIME; player.dashCd = DASH_COOLDOWN;
  player.invuln = Math.max(player.invuln, 0.3);
  player.fireCd = Math.min(player.fireCd, 0.05);

  addRing(player.x, 0.12, player.z, 0.7, 3.4, 0.28, 0x6ff4ff, 0.9);
  addSparks(player.x, 0.9, player.z, 10, 0x8ff8ff, 0.9, -dx * 3, 0.5, -dz * 3);
  addFlash(player.x - dx * 0.6, 0.9, player.z - dz * 0.6, 2.4, 0x4fdfff, 0.12);
  Sound.dash();
}

/* ---------------- Electric barrier ---------------- */
let barrierFx = null, barrierSparkT = 0;
function barrierMesh() {
  if (barrierFx) return barrierFx;
  const g = new THREE.Group();
  const shellMat = new THREE.MeshBasicMaterial({ color: 0x4fdcff, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(BARRIER_R, 28, 18), shellMat);
  dome.position.y = 1.1;
  const wireMat = new THREE.MeshBasicMaterial({ color: 0x9ff6ff, wireframe: true, transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending });
  const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(BARRIER_R * 1.01, 1), wireMat);
  wire.position.y = 1.1;
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x8ff1ff, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
  const ring = new THREE.Mesh(new THREE.RingGeometry(BARRIER_R - 0.16, BARRIER_R, 48), ringMat);
  ring.rotation.x = -HALF_PI; ring.position.y = 0.08;
  g.add(dome); g.add(wire); g.add(ring);
  g.visible = false;
  scene.add(g);
  barrierFx = { g, shellMat, wireMat, ringMat, wire };
  return barrierFx;
}
function hideBarrier() { if (barrierFx) barrierFx.g.visible = false; }
function barrierHit(b) {
  const p = player;
  const dx = b.x - p.x, dy = b.y - (p.y + 1.1), dz = b.z - p.z, r = BARRIER_R + b.r;
  return dx * dx + dy * dy + dz * dz < r * r;
}
function updateBarrierFx(dt, p) {
  const fx = barrierMesh();
  const on = !!(p && !p.dead && p.barrier > 0) && state === STATE.PLAYING;
  fx.g.visible = on;
  if (!on) return;
  fx.g.position.set(p.x, p.y || 0, p.z);
  fx.wire.rotation.y += dt * 0.9;
  fx.wire.rotation.x = Math.sin(elapsed * 1.7) * 0.25;
  const pulse = 0.5 + 0.5 * Math.sin(elapsed * 9);
  fx.shellMat.opacity = 0.09 + 0.07 * pulse;
  fx.wireMat.opacity = 0.26 + 0.16 * pulse;
  fx.ringMat.opacity = 0.4 + 0.3 * pulse;
  barrierSparkT -= dt;
  if (barrierSparkT <= 0) {
    barrierSparkT = 0.12;
    const a = Math.random() * TAU, y = 0.4 + Math.random() * 2.6;
    const rr = Math.sqrt(Math.max(0, BARRIER_R * BARRIER_R - (y - 1.1) * (y - 1.1)));
    addSparks(p.x + Math.cos(a) * rr, (p.y || 0) + y, p.z + Math.sin(a) * rr, 2, 0x9ff6ff, 0.5, 0, 0, 0);
  }
}
function tryBarrier() {
  if (state !== STATE.PLAYING || !player || player.dead) return;
  if (player.barrier > 0 || player.barrierCd > 0) { Sound.denied(); return; }
  player.barrier = BARRIER_TIME; player.barrierCd = 0;
  barrierSparkT = 0;
  addRing(player.x, player.y + 0.12, player.z, 0.8, BARRIER_R, 0.45, 0x6ff4ff, 0.95);
  addRing(player.x, player.y + 0.12, player.z, 0.5, BARRIER_R * 0.7, 0.35, 0xffffff, 0.7);
  addSparks(player.x, player.y + 1.4, player.z, 14, 0x8ff8ff, 0.8, 0, 0.6, 0);
  addFlash(player.x, player.y + 1.4, player.z, 4, 0x6ff4ff, 0.16);
  shake = Math.max(shake, 3);
  Sound.barrier();
  showToast('ELECTRIC BARRIER ONLINE — 30 S', 'cyan');
}

function damagePlayer(dmg) {
  const p = player;
  if (!p || p.dead || p.invuln > 0 || p.dashT > 0) return;
  if (p.barrier > 0) {
    addSparks(p.x, 1.6, p.z, 8, 0x9ff6ff, 0.9, 0, 1, 0);
    addRing(p.x, 0.12, p.z, BARRIER_R * 0.8, BARRIER_R, 0.2, 0x6ff4ff, 0.7);
    shake = Math.max(shake, 3);
    Sound.shield();
    return;
  }
  p.hp -= dmg;
  p.invuln = 0.3;
  hurt = Math.min(1, hurt + 0.75);
  shake = Math.max(shake, 8 + dmg * 0.25);
  addSparks(p.x, 1.8, p.z, 9, 0xff7a4a, 1.1, 0, 1.2, 0);
  addRing(p.x, 0.12, p.z, 0.6, 2.6, 0.28, 0xff5a37, 0.9);
  addSmoke(p.x, 1.9, p.z, 2, 0.6);
  Sound.hurt();
  if (p.hp <= 0) {
    p.hp = 0; p.dead = true; p.dashT = 0; deathTimer = 1.05;
    p.mech.root.visible = false;
    explode(p.x, 1.8, p.z, 2.5, 0x9ff8ff);
    addFlash(p.x, 2.0, p.z, 9, 0xffffff, 0.18);
    shake = 24;
    Sound.explode(true);
  }
}

// Enemies use the same custom weapons: raiders carry Arc Repeaters, strikers carry
// Pulse Rifles (Rail Lances from wave 6), and juggernauts carry Scatter Cannons.
// Their weapon level rises with the wave, so enemy guns upgrade too.
function enemyShoot(e) {
  const p = player, n = wave, ms = e.mech.muzzles;
  const key = e.weaponKey || 'pulse';
  const st = weaponStats(key, e.weaponLv || 1), w = st.w;
  let count, dmg, sp, spread, life, radius;
  if (key === 'arc') {
    count = n >= 4 ? 2 : 1; dmg = 4.2 + n * 0.28; sp = 30 + n * 0.4; spread = 0.055; life = 2.8; radius = 0.2;
    e.fireCd = Math.max(0.55, 1.15 - n * 0.045) + rand(0, 0.25);
  } else if (key === 'scatter') {
    count = n >= 6 ? 5 : 3; dmg = 7.5 + n * 0.45; sp = 19 + n * 0.3; spread = 0.15; life = 2.4; radius = 0.24;
    e.fireCd = Math.max(1.6, 2.65 - n * 0.05) + rand(0, 0.35);
  } else if (key === 'rail') {
    count = 1; dmg = 15 + n * 0.8; sp = 34 + n * 0.4; spread = 0.01; life = 2.2; radius = 0.34;
    e.fireCd = Math.max(1.7, 2.9 - n * 0.05) + rand(0, 0.3);
  } else if (key === 'minigun') {
    count = 1; dmg = 3.4 + n * 0.17; sp = 30 + n * 0.4; spread = 0.055; life = 2.4; radius = 0.2;
    e.fireCd = Math.max(0.3, 1.0 - n * 0.04) + rand(0, 0.18);
  } else if (key === 'rocket') {
    count = 1; dmg = 16 + n * 0.7; sp = 15; spread = 0.025; life = 4.2; radius = 0.42;
    e.fireCd = Math.max(2.3, 3.6 - n * 0.06) + rand(0, 0.4);
  } else {
    count = n >= 4 ? 2 : 1; dmg = 7 + Math.floor(n / 2); sp = 16 + n * 0.3; spread = 0.03; life = 4.2; radius = 0.28;
    e.fireCd = Math.max(0.9, 1.95 - n * 0.055) + rand(0, 0.35);
  }
  for (let i = 0; i < count; i++) {
    const mz = ms[i % ms.length];
    mz.getWorldPosition(_muzzle);
    // The enemy guns aim at the player, so every shot follows its own barrel.
    muzzleDir(mz, _v2);
    const ang = (count > 1 ? (i - (count - 1) / 2) * Math.max(spread, 0.06) : rand(-spread, spread)) + rand(-spread * 0.25, spread * 0.25);
    _v2.applyAxisAngle(UP, ang);
    _v2.y += rand(-0.014, 0.014); _v2.normalize();
    spawnBullet(_muzzle.x, _muzzle.y, _muzzle.z, _v2.x * sp, _v2.y * sp, _v2.z * sp, { life, r: radius, dmg, friendly: false, wkey: key, rocket: key === 'rocket', splash: key === 'rocket' ? 22 + n * 0.9 : 0, splashR: 3.0 });
    addFlash(_muzzle.x, _muzzle.y, _muzzle.z, w.flash * 1.15, w.glow, 0.08);
  }
  e.recoil = 1; e.charge = 0;
  Sound.enemyShoot();
}

function hitEnemy(e, b) {
  e.hp -= b.dmg;
  e.flash = 0.07;
  e.recoil = Math.max(e.recoil, 0.9);
  const spd = Math.hypot(b.vx, b.vy, b.vz) || 1;
  const kb = e.type === 'brute' ? 1.6 : (e.type === 'gunner' ? 3.2 : 4.6);
  e.kx += b.vx / spd * kb; e.kz += b.vz / spd * kb;
  addSparks(b.x, b.y, b.z, 5, 0xffd27a, 1.0, b.vx / spd * 2.2, b.vy / spd * 2.2 + 0.6, b.vz / spd * 2.2);
  addFlash(b.x, b.y, b.z, 0.95, 0xffe0a0, 0.06);
  Sound.hit();
  flashCrosshair(false);
  if (e.hp <= 0) killEnemy(e);
  else if (e.type !== 'scout' && e.coverT <= 0 && Math.random() < 0.3) seekCover(e);
}

function killEnemy(e) {
  const idx = enemies.indexOf(e);
  if (idx < 0) return;
  enemies.splice(idx, 1);
  disposeMech(e.mech);
  kills++;
  combo = Math.min(COMBO_MAX, combo + 1);
  comboTimer = COMBO_TIME;
  score += e.score * combo;
  if (player) addWeaponXp(player.weaponKey, e.score);
  addPilotXp(e.score);
  addCoins(Math.max(1, Math.round(e.score / 10)));
  const size = e.type === 'brute' ? 1.55 : (e.type === 'gunner' ? 1.1 : 0.9);
  explode(e.x, e.centerY, e.z, size);
  shake = Math.max(shake, e.type === 'brute' ? 12 : (e.type === 'gunner' ? 7 : 5));
  flashCrosshair(true);
  Sound.explode(e.type === 'brute');

  let pc = e.type === 'brute' ? 0.65 : (e.type === 'gunner' ? 0.24 : 0.16);
  let po = e.type === 'brute' ? 0.35 : (e.type === 'gunner' ? 0.1 : 0.05);
  if (player && player.hp < player.maxHp * 0.7) pc += 0.17;
  const r = Math.random();
  if (r < pc) spawnPickup(e.x, e.z, 'repair');
  else if (r < pc + po) spawnPickup(e.x, e.z, 'overdrive');
}

/* =========================================================
   UPDATE: player, enemies, bullets, frame logic
   ========================================================= */
function updatePlayer(dt) {
  const p = player;
  if (!p) return;
  const m = p.mech;
  p.invuln = Math.max(0, p.invuln - dt);
  p.dashCd = Math.max(0, p.dashCd - dt);
  if (p.barrier > 0) {
    p.barrier -= dt;
    if (p.barrier <= 0) {
      p.barrier = 0; p.barrierCd = barrierCooldown();
      addRing(p.x, p.y + 0.12, p.z, BARRIER_R, 0.8, 0.35, 0x6ff4ff, 0.8);
      Sound.barrierOff();
      showToast('BARRIER DISCHARGED — RECHARGING', '');
    }
  }
  if (p.barrierCd > 0) p.barrierCd = Math.max(0, p.barrierCd - dt);
  updateBarrierFx(dt, p);
  p.recoil = Math.max(0, p.recoil - dt * 9);
  if (tlook.hold > 0) tlook.hold = Math.max(0, tlook.hold - dt);

  if (p.overdrive > 0) {
    p.overdrive -= dt;
    if (p.overdrive <= 0) {
      p.overdrive = 0;
      shell.classList.remove('overdrive');
      showToast('OVERDRIVE OFFLINE', 'cyan');
    }
  }
  if (p.dead) return;

  const inp = getMoveInput();
  const f = -inp.y, s = inp.x;

  // Auto-target on touch devices. A swipe on the arena turns the bot by hand and
  // pauses auto-aim for a moment after the finger lifts.
  if (touchMode) {
    const manual = tlook.active || tlook.hold > 0;
    const t = manual ? null : nearestEnemy(p.x, p.z);
    p.touchTarget = t;
    if (t) {
      const want = Math.atan2(t.x - p.x, t.z - p.z);
      p.yaw = angleLerp(p.yaw, want, 1 - Math.pow(0.003, dt));
    }
  } else {
    p.touchTarget = null;
  }

  // Aim point: cursor ray on desktop, enemy center on touch. With pointer lock the
  // crosshair is in the middle of the screen. Without the lock the crosshair follows
  // the cursor, and the bot turns to face the point under it.
  const target = touchMode ? p.touchTarget : null;
  if (target) {
    p.aimPoint.set(target.x, target.centerY, target.z);
  } else if (touchMode) {
    p.aimPoint.set(p.x + Math.sin(p.yaw) * 24, p.y + 1.75, p.z + Math.cos(p.yaw) * 24);
  } else {
    const o = camera.position, freeAim = !mouse.locked && mouse.inside;
    let dx = cam.dir.x, dy = cam.dir.y, dz = cam.dir.z;
    const nx = clamp((mouse.x / cssW - 0.5) * 2, -1, 1);
    const ny = clamp((mouse.y / cssH - 0.5) * 2, -1, 1);
    if (freeAim) {
      _v1.set((mouse.x / cssW) * 2 - 1, 1 - (mouse.y / cssH) * 2, 0.5).unproject(camera).sub(o).normalize();
      dx = _v1.x; dy = _v1.y; dz = _v1.z;
      // The camera pivots toward the cursor: left/right turns the view, up/down tilts it.
      cam.targetYawOffset = -nx * 0.32;
      cam.targetHeight = clamp(6.2 + ny * 2.8, 3.4, 9.0);
      cam.targetLookY = clamp(2.25 - ny * 3.0, 0.4, 6.5);
      // Aim along the cursor ray from the bot. A ground hit alone would aim at the
      // bot's own feet when the cursor points steeply down, and make the bot spin.
      const flat = Math.max(0.2, Math.hypot(dx, dz));
      const slope = clamp(dy / flat, -0.6, 0.85);
      p.aimPoint.set(p.x + (dx / flat) * 26, p.y + m.shoulderY + slope * 26, p.z + (dz / flat) * 26);
      const aimEnemy = pickAimTarget(o.x, o.y, o.z, dx, dy, dz);
      if (aimEnemy) p.aimPoint.set(aimEnemy.x, aimEnemy.centerY, aimEnemy.z);
      const want = Math.atan2(p.aimPoint.x - p.x, p.aimPoint.z - p.z);
      p.yaw = angleLerp(p.yaw, want, 1 - Math.exp(-6 * dt));
    } else {
      cam.targetYawOffset = 0;
      cam.targetHeight = touchMode ? 6.4 : cam.targetHeight;
      cam.targetLookY = 2.25;
      let dist = 42;
      if (dy < -0.002) { const tg = (0.5 - o.y) / dy; if (tg > 4 && tg < dist) dist = tg; }
      p.aimPoint.set(o.x + dx * dist, Math.max(0.35, o.y + dy * dist), o.z + dz * dist);
      const aimEnemy = pickAimTarget(o.x, o.y, o.z, dx, dy, dz);
      if (aimEnemy) p.aimPoint.set(aimEnemy.x, aimEnemy.centerY, aimEnemy.z);
    }
  }

  const adx = p.aimPoint.x - p.x, adz = p.aimPoint.z - p.z;
  const ahd = Math.max(2, Math.hypot(adx, adz));
  const wantElev = clamp(Math.atan2(p.aimPoint.y - (p.y + m.shoulderY), ahd), -0.5, 0.5);
  p.aimElev += (wantElev - p.aimElev) * (1 - Math.exp(-12 * dt));
  // Arm yaw: let the arms turn a little toward the aim point without turning the body.
  let aimYawW = Math.atan2(adx, adz) - p.yaw;
  while (aimYawW > Math.PI) aimYawW -= TAU;
  while (aimYawW < -Math.PI) aimYawW += TAU;
  p.armYaw += (clamp(aimYawW, -0.32, 0.32) - p.armYaw) * (1 - Math.exp(-14 * dt));

  // Movement relative to facing
  const fhx = Math.sin(p.yaw), fhz = Math.cos(p.yaw);
  const rx = -Math.cos(p.yaw), rz = Math.sin(p.yaw);
  let mvx = fhx * f + rx * s, mvz = fhz * f + rz * s;
  const mm = Math.hypot(mvx, mvz);
  if (mm > 1) { mvx /= mm; mvz /= mm; }

  const hasInput = mm > 0.05;

  // Wing flight: hold F (or the FLY touch button) to lift off. Needs a wing attachment
  // and Jet Wings upgrade level 1+. Fuel burns in the air and recharges on the ground.
  // Firing stays active in the air, so the bot can shoot while it flies.
  const canFly = flightUnlocked();
  const wantFly = canFly && (keys.KeyF || touchFly) && p.flyFuel > 0;
  if (canFly) {
    const maxAlt = flightMaxAlt();
    const climb = 11 + flightLv() * 0.8;
    if (wantFly) {
      p.flyFuel = Math.max(0, p.flyFuel - dt / flightBurn());
      if (p.y < maxAlt - 0.02) {
        p.vy += (climb - p.vy) * (1 - Math.exp(-7 * dt));
        p.y = Math.min(maxAlt, p.y + p.vy * dt);
      } else { p.y = maxAlt; p.vy = 0; }
      if (p.y > 0.5 && Math.random() < dt * 22) addSparks(p.x + rand(-0.8, 0.8), p.y + 0.4, p.z + rand(-0.6, 0.6), 1, 0x8ff8ff, 0.5, 0, -3, 0);
    } else if (p.y > 0) {
      p.vy -= 24 * dt;
      p.y = Math.max(0, p.y + p.vy * dt);
      if (p.y <= 0) { p.y = 0; p.vy = 0; addRing(p.x, 0.12, p.z, 0.5, 2.0, 0.2, 0x8ff8ff, 0.6); }
    } else {
      p.vy = 0;
      if (p.flyFuel < 1) p.flyFuel = Math.min(1, p.flyFuel + dt / 7);
    }
  } else { p.y = 0; p.vy = 0; }
  p.flying = p.y > 0.25;

  // Sprint (Mech Arena rule): push the left stick to its outer edge and up, or hold Shift
  // while moving forward. +15% speed for up to 3 s, then a 10 s cooldown.
  if (p.sprintCd > 0) p.sprintCd = Math.max(0, p.sprintCd - dt);
  const holdSprint = touchMode ? (joy.active && inp.m >= 0.92 && joy.y < -0.5) : !!(keys.ShiftLeft || keys.ShiftRight);
  const sprintWanted = hasInput && f > 0.25 && holdSprint && p.y <= 0.25;
  if (sprintWanted && p.sprintCd <= 0) p.sprintHold = Math.min(SPRINT_CHARGE, p.sprintHold + dt);
  else if (!p.sprinting) p.sprintHold = 0;
  if (!p.sprinting && p.sprintHold >= SPRINT_CHARGE && p.sprintCd <= 0 && p.dashT <= 0) { p.sprinting = true; p.sprint = 0; }
  if (p.sprinting) {
    if (!sprintWanted) { p.sprinting = false; p.sprintHold = 0; p.sprintCd = SPRINT_CD; }
    else if (p.dashT <= 0) {
      p.sprint += dt;
      if (p.sprint >= SPRINT_TIME) { p.sprinting = false; p.sprintHold = 0; p.sprintCd = SPRINT_CD; }
    }
  }
  const topSpeed = p.speed * (p.overdrive > 0 ? 1.08 : 1) * (p.sprinting ? SPRINT_MUL : 1) * (p.flying ? 1.06 : 1);
  if (p.dashT > 0) {
    p.dashT -= dt;
    p.velX = p.dashX * DASH_SPEED; p.velZ = p.dashZ * DASH_SPEED;
    p.x += p.velX * dt;
    p.z += p.velZ * dt;
    if (Math.random() < 0.7) addSparks(p.x - p.dashX * 0.7 + rand(-0.4, 0.4), 0.45, p.z - p.dashZ * 0.7 + rand(-0.4, 0.4), 1, 0x8ff8ff, 0.55, -p.dashX * 3, 1, -p.dashZ * 3);
    if (Math.random() < 0.35) addSmoke(p.x - p.dashX * 0.5, 0.5, p.z - p.dashZ * 0.5, 1, 0.35);
  } else {
    // Smooth acceleration and braking: the bot takes a moment to get going and to stop.
    const k = 1 - Math.exp(-(hasInput ? 10 : 7) * dt);
    p.velX += (mvx * topSpeed - p.velX) * k;
    p.velZ += (mvz * topSpeed - p.velZ) * k;
    p.x += (p.velX + p.kx) * dt;
    p.z += (p.velZ + p.kz) * dt;
  }
  const kd = Math.exp(-9 * dt);
  p.kx *= kd; p.kz *= kd;
  clampToArena(p, p.r * 0.68 + 0.35);
  resolveCover(p, p.r * 0.68 + 0.3, p.y);

  const realSpeed = Math.hypot(p.velX, p.velZ);
  const speed01 = clamp(realSpeed / p.speed, 0, 1.2);

  // The legs turn toward the travel direction (up to 46 deg); the torso twists back so
  // the guns stay on the aim point. When still, the legs line up with the aim direction.
  let bodyTarget = p.yaw;
  if (realSpeed > 0.8) {
    let toMove = Math.atan2(p.velX, p.velZ) - p.yaw;
    while (toMove > Math.PI) toMove -= TAU;
    while (toMove < -Math.PI) toMove += TAU;
    bodyTarget = p.yaw + clamp(toMove, -0.8, 0.8);
  }
  let dYaw = bodyTarget - p.bodyYaw;
  while (dYaw > Math.PI) dYaw -= TAU;
  while (dYaw < -Math.PI) dYaw += TAU;
  const maxTurn = 7.5 * dt;             // rad/s: heavy, not instant
  const turnStep = clamp(dYaw * (1 - Math.exp(-9 * dt)), -maxTurn, maxTurn);
  p.bodyYaw += turnStep;
  p.turnRate += ((turnStep / Math.max(dt, 0.0001)) - p.turnRate) * (1 - Math.exp(-9 * dt));
  const turnAbs = Math.abs(p.turnRate);

  // Torso twist toward the aim point (counter-rotation against the legs)
  let twist = p.yaw - p.bodyYaw;
  while (twist > Math.PI) twist -= TAU;
  while (twist < -Math.PI) twist += TAU;
  p.torsoYaw += (clamp(twist, -0.85, 0.85) - p.torsoYaw) * (1 - Math.exp(-12 * dt));

  // Gait: stride follows speed; turning in place makes the legs shuffle a step.
  const strideTarget = p.dashT > 0 ? 1 : Math.max(clamp(speed01, 0, 1.1), clamp((turnAbs - 0.7) * 0.22, 0, 0.5));
  p.stride += (strideTarget - p.stride) * (1 - Math.exp(-10 * dt));
  if (p.dashT > 0) p.walk += dt * 18;
  else {
    if (realSpeed > 0.5) p.walk += dt * (3.0 + speed01 * 6.0);
    if (turnAbs > 0.8) p.walk += dt * turnAbs * 1.15;
  }
  p.amp = p.dashT > 0 ? 0.4 : (0.26 + 0.18 * Math.min(1, speed01));

  // Lean: body rolls slightly into strafes and turns, torso pitches with forward speed.
  const ls = (p.velX * rx + p.velZ * rz) / p.speed;
  const lf = (p.velX * fhx + p.velZ * fhz) / p.speed;
  p.leanZ += (-ls * 0.05 - p.leanZ) * (1 - Math.exp(-10 * dt));
  p.leanX += (lf * 0.055 - p.leanX) * (1 - Math.exp(-10 * dt));
  p.roll += (clamp(-ls * 0.055 + p.turnRate * 0.03, -0.09, 0.09) - p.roll) * (1 - Math.exp(-9 * dt));

  m.root.position.set(p.x, 0, p.z);
  m.root.rotation.y = p.bodyYaw;
  m.aimRig.position.z = 0.05 - p.recoil * 0.05;
  animateMech(m, p.walk, p.stride, Math.sin(elapsed * 2.2) * 0.02 * (1 - Math.min(1, p.stride)), p.leanZ, p.leanX, { roll: p.roll, amp: p.amp, fly: clamp(p.y / 1.4, 0, 1) });
  m.root.position.y += p.y;
  poseMechWings(m, p.flying, wantFly ? 1 : 0, dt);
  m.torso.rotation.y = p.torsoYaw;
  poseMechArms(m, p.aimElev, p.armYaw, p.recoil, p.walk, p.stride);
  setMechFlash(m, 0);
  m.root.visible = true;

  // Sword swing: both arms slash inward. The right arm (side -1) lifts high on
  // its right side and chops right to left. The left arm (side +1) lifts high on
  // its left side and chops left to right. The torso stays square to the aim.
  if (p.swingT > 0) {
    const k = clamp(1 - p.swingT / SWORD_SWING, 0, 1);
    const raise01 = k < 0.22 ? (k / 0.22) : 1;              // windup (straight up)
    const raised = raise01 * raise01 * (3 - 2 * raise01);
    const c = k <= 0.22 ? 0 : Math.pow((k - 0.22) / 0.78, 0.9); // chop: fast after the windup
    for (const arm of m.arms) {
      const inward = arm.side < 0 ? 1 : -1;     // right arm to the left, left arm to the right
      const R = 1.6 * raised - 1.3 * c;         // shoulder pitch: high at windup, low at the end
      const pitch = -1.05 * raised + 1.5 * c;   // sword angle: tip up at windup, tip down at the end
      const yaw = inward * 1.9 * c;             // sideways sweep: only during the chop
      const roll = inward * 0.3 * (raised - c);
      arm.shoulder.rotation.set(-R, p.armYaw + yaw, roll);
      arm.elbow.rotation.x = arm.bend + R + pitch;
    }
    m.torso.rotation.y = p.torsoYaw;
  }

  // Aim both gun barrels at the target so every shot lines up with its barrel.
  aimMechWeapons(m, p.aimPoint.x, p.aimPoint.y, p.aimPoint.z);

  // Fire
  p.fireCd -= dt;
  p.swingT = Math.max(0, p.swingT - dt);
  const wantFire = mouse.down || keys.Space || touchFire;
  if (p.weaponKey === 'minigun') {
    p.spinRate = weaponStats('minigun', weaponLevel('minigun')).spinRate;
    if (wantFire && !p.dead) p.miniSpin = Math.min(1, p.miniSpin + p.spinRate * dt);
    else p.miniSpin = Math.max(0, p.miniSpin - dt * 2.2);
  } else if (p.miniSpin > 0) p.miniSpin = Math.max(0, p.miniSpin - dt * 3);
  if (wantFire && p.fireCd <= 0) firePlayer();
}

function updateEnemies(dt) {
  const p = player;
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    e.flash = Math.max(0, e.flash - dt);
    e.recoil = Math.max(0, e.recoil - dt * 8);
    e.hitCd = Math.max(0, e.hitCd - dt);
    e.charge = 0;

    const dx = p.x - e.x, dz = p.z - e.z;
    const d = Math.max(0.001, Math.hypot(dx, dz));
    const ux = dx / d, uz = dz / d;
    const targetYaw = Math.atan2(dx, dz);
    let vx = 0, vz = 0;

    if (!p.dead) {
      const sees = hasLOS(e.x, e.z, p.x, p.z);
      if (e.type === 'scout') {
        const wob = Math.sin(elapsed * 2.2 + e.seed * 3) * 0.55;
        const a = targetYaw + wob;
        vx = Math.sin(a) * e.speed; vz = Math.cos(a) * e.speed;
        if (d < e.r + p.r + 0.35 && e.hitCd <= 0 && p.y < 2.0) {
          e.hitCd = 0.95;
          damagePlayer(8 + Math.floor(wave * 0.7));
          p.kx += ux * 9; p.kz += uz * 9;
          e.kx -= ux * 6; e.kz -= uz * 6;
          addSparks((e.x + p.x) / 2, 1.5, (e.z + p.z) / 2, 6, 0xffa050, 1.0, 0, 1, 0);
        }
        // Raiders also fire their Arc Repeaters while they close in.
        e.fireCd -= dt;
        if (e.fireCd <= 0.3) e.charge = clamp(1 - e.fireCd / 0.3, 0, 1);
        if (e.fireCd <= 0 && d < 15 && sees) enemyShoot(e);
      } else {
        // Gunners and brutes use the city blocks as cover: when hurt they run to the far side
        // of a block, hold that spot for a moment, and only shoot while the player is in sight.
        if (e.coverT > 0) {
          e.coverT -= dt;
          const cx = e.coverX - e.x, cz = e.coverZ - e.z, cd = Math.hypot(cx, cz);
          if (cd > 0.6) { vx = cx / cd * e.speed * 1.08; vz = cz / cd * e.speed * 1.08; }
        } else if (e.hp < e.maxHp * 0.62 && Math.random() < dt * 0.75) {
          seekCover(e);
        }
        if (e.coverT <= 0) {
          const sdir = e.strafeDir;
          if (e.type === 'gunner') {
            if (d < 7.5) { vx = -ux * e.speed * 0.95 + uz * sdir * e.speed * 0.45; vz = -uz * e.speed * 0.95 - ux * sdir * e.speed * 0.45; }
            else if (d > 13.5) { vx = ux * e.speed * 0.95 + uz * sdir * e.speed * 0.35; vz = uz * e.speed * 0.95 - ux * sdir * e.speed * 0.35; }
            else { vx = uz * sdir * e.speed * 0.82; vz = -ux * sdir * e.speed * 0.82; }
          } else {
            if (d > 9.5) { vx = ux * e.speed * 0.85 + uz * sdir * e.speed * 0.3; vz = uz * e.speed * 0.85 - ux * sdir * e.speed * 0.3; }
            else { vx = uz * sdir * e.speed * 0.55; vz = -ux * sdir * e.speed * 0.55; }
          }
        }
        e.fireCd -= dt;
        const chargeT = e.type === 'gunner' ? (e.weaponKey === 'minigun' ? 0.3 : 0.42) : 0.5;
        if (e.fireCd <= chargeT) e.charge = clamp(1 - e.fireCd / chargeT, 0, 1);
        const maxD = e.type === 'gunner' ? 23 : 25;
        if (e.fireCd <= 0 && d < maxD && sees) enemyShoot(e);
      }
      // No clear shot: walk around the blocking block to a corner that opens the line of fire.
      const holdingCover = e.coverT > 0 && Math.hypot(e.coverX - e.x, e.coverZ - e.z) < 2.4;
      if (!sees && !holdingCover) {
        e.detourT -= dt;
        if (e.detourT <= 0 || Math.hypot(e.detourX - e.x, e.detourZ - e.z) < 0.75) setDetour(e, p);
        const tx2 = e.detourX - e.x, tz2 = e.detourZ - e.z, td = Math.hypot(tx2, tz2);
        if (td > 0.3) { vx = tx2 / td * e.speed; vz = tz2 / td * e.speed; }
        else { vx = 0; vz = 0; }
      }
    }

    const kd = Math.exp(-7 * dt);
    e.kx *= kd; e.kz *= kd;
    e.x += (vx + e.kx) * dt; e.z += (vz + e.kz) * dt;
    if (clampToArena(e, e.r * 0.72 + 0.5)) e.strafeDir *= -0.999;
    resolveCover(e, e.r * 0.72 + 0.4);

    const movedSpeed = Math.hypot(vx, vz);
    e.moving = movedSpeed > 0.5;
    if (e.moving) e.walk += dt * (3.5 + (movedSpeed / e.speed) * 5.5);
    e.stride += ((e.moving ? 1 : 0) - e.stride) * (1 - Math.exp(-10 * dt));

    if (e.type === 'scout') {
      if (e.moving) e.bodyYaw = angleLerp(e.bodyYaw, Math.atan2(vx, vz), 1 - Math.pow(0.004, dt));
      else e.bodyYaw = angleLerp(e.bodyYaw, targetYaw, 1 - Math.pow(0.02, dt));
    } else {
      e.bodyYaw = angleLerp(e.bodyYaw, targetYaw, 1 - Math.pow(0.004, dt));
    }
    const wantElev = clamp(Math.atan2((p ? p.y : 0) + 1.75 - e.mech.shoulderY, d), -0.35, 0.5);
    e.aimElev += (wantElev - e.aimElev) * (1 - Math.exp(-8 * dt));
    // Arms track the player even while the body is still turning.
    let eYaw = targetYaw - e.bodyYaw;
    while (eYaw > Math.PI) eYaw -= TAU;
    while (eYaw < -Math.PI) eYaw += TAU;
    e.armYaw += (clamp(eYaw, -0.28, 0.28) - e.armYaw) * (1 - Math.exp(-10 * dt));

    const m = e.mech;
    m.root.position.set(e.x, 0, e.z);
    m.root.rotation.y = e.bodyYaw;
    m.aimRig.position.z = 0.05 - e.recoil * 0.05;
    animateMech(m, e.walk, e.stride, Math.sin(elapsed * 2 + e.seed) * 0.02, 0, 0);
    poseMechArms(m, e.aimElev, e.armYaw, e.recoil, e.walk, e.stride);
    if (p && !p.dead) aimMechWeapons(m, p.x, p.y + 1.75, p.z);
    setMechFlash(m, e.flash);
    const ratio = clamp(e.hp / e.maxHp, 0, 1);
    const showBar = ratio < 0.999;
    e.barBg.visible = showBar; e.barFill.visible = showBar;
    if (showBar) e.barFill.scale.x = e.barW * ratio;
    for (const cs of m.chargeSprites) {
      if (e.charge > 0.04) {
        cs.visible = true;
        cs.material.opacity = 0.85 * e.charge;
        const sc = (0.35 + e.charge * 0.8) * (0.9 + 0.1 * Math.sin(elapsed * 26 + e.seed));
        cs.scale.set(sc, sc, 1);
      } else cs.visible = false;
    }
  }

  // Soft separation so mechs do not overlap
  for (let i = 0; i < enemies.length; i++) {
    const a = enemies[i];
    for (let j = i + 1; j < enemies.length; j++) {
      const b = enemies[j];
      let dx = b.x - a.x, dz = b.z - a.z;
      const min = a.r + b.r + 0.35;
      const d = Math.hypot(dx, dz);
      if (d > 0.0001 && d < min) {
        const push = (min - d) * 0.5; dx /= d; dz /= d;
        a.x -= dx * push; a.z -= dz * push; b.x += dx * push; b.z += dz * push;
        clampToArena(a, a.r * 0.72 + 0.5); clampToArena(b, b.r * 0.72 + 0.5);
        resolveCover(a, a.r * 0.72 + 0.4); resolveCover(b, b.r * 0.72 + 0.4);
      }
    }
    if (!p.dead && p.y < 2.5) {
      let dx = a.x - p.x, dz = a.z - p.z;
      const min = (a.r + p.r) * 1.02 + 0.1;
      const d = Math.hypot(dx, dz);
      if (d > 0.0001 && d < min) {
        const push = (min - d) * 0.9; dx /= d; dz /= d;
        a.x += dx * push; a.z += dz * push;
        clampToArena(a, a.r * 0.72 + 0.5);
        resolveCover(a, a.r * 0.72 + 0.4);
      }
    }
  }
}

function updateBullets(dt) {
  const p = player;
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    b.life -= dt;
    b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
    b.mesh.position.set(b.x, b.y, b.z);
    if (b.rocket) {
      b.trail -= dt;
      if (b.trail <= 0) {
        b.trail = 0.03;
        addSmoke(b.x - b.vx * 0.02, b.y - b.vy * 0.02, b.z - b.vz * 0.02, 1, 0.22);
        addFlash(b.x - b.vx * 0.02, b.y - b.vy * 0.02, b.z - b.vz * 0.02, 0.85, b.friendly ? 0xffb050 : 0xff8a3a, 0.06);
      }
      if (b.flame) {
        const fl = 0.85 + 0.28 * Math.sin(elapsed * 58 + b.x * 5 + b.z * 3);
        b.flame.scale.set(1, 1, fl);
        if (b.flameCore) b.flameCore.scale.set(0.55, 0.55, 0.7 * fl);
      }
    } else if (b.wkey === 'arc') {
      b.trail -= dt;
      if (b.trail <= 0) {
        b.trail = 0.045;
        addSparks(b.x, b.y, b.z, 1, 0xd8ff5c, 0.45, rand(-1.2, 1.2), rand(0, 1.2), rand(-1.2, 1.2));
      }
    } else if (b.wkey === 'rail') {
      b.trail -= dt;
      if (b.trail <= 0) {
        b.trail = 0.03;
        addFlash(b.x, b.y, b.z, 1.15, b.friendly ? 0xc39bff : 0xff5a9a, 0.055);
      }
    } else if (b.friendly) {
      // Faint glow streak behind every friendly shot.
      b.trail -= dt;
      if (b.trail <= 0) {
        b.trail = 0.05;
        addFlash(b.x - b.vx * 0.014, b.y - b.vy * 0.014, b.z - b.vz * 0.014, 0.62, b.trailColor, 0.09);
      }
    }
    if (b.ghost) {
      // Online tracers are visuals only: the arena server resolves the hits.
      if (b.life <= 0) {
        if (b.rocket) rocketBlast(b);
        scene.remove(b.mesh); bullets.splice(i, 1);
      }
      continue;
    }
    let dead = b.life <= 0;

    if (!dead && b.y < 0.08) {
      addSparks(b.x, 0.15, b.z, 3, b.friendly ? 0x9ff8ff : 0xffa050, 0.5, b.vx * 0.08, 1.2, b.vz * 0.08);
      addFlash(b.x, 0.16, b.z, 0.75, b.friendly ? 0x6ff4ff : 0xff8a3a, 0.07);
      dead = true;
    }
    // City blocks stop every bullet and rocket: this is what makes them cover.
    if (!dead && coverHit(b.x, b.y, b.z, b.r)) {
      addSparks(b.x, b.y, b.z, 4, b.friendly ? 0xffe0a0 : 0xffa050, 0.8, -b.vx * 0.12, 0.8, -b.vz * 0.12);
      addFlash(b.x, b.y, b.z, 0.95, b.friendly ? 0xfff0c4 : 0xff8a3a, 0.06);
      if (b.friendly) Sound.hit();
      dead = true;
    }

    if (!dead && b.friendly) {
      // Loop backwards so a piercing slug can remove an enemy and still hit the next one.
      for (let j = enemies.length - 1; j >= 0; j--) {
        const e = enemies[j];
        if (!e || (b.hitSet && b.hitSet.has(e))) continue;
        const dx = b.x - e.x, dz = b.z - e.z;
        const rr = e.hitR + b.r + 0.15;
        if (dx * dx + dz * dz < rr * rr && b.y > 0.05 && b.y < e.centerY + e.hitR + b.r + 0.55) {
          if (b.rocket) { dead = true; break; }
          if (b.pierce) {
            b.hitSet.add(e);
            hitEnemy(e, b);
            b.pierceLeft--;
            if (b.pierceLeft < 0) { dead = true; break; }
          } else { hitEnemy(e, b); dead = true; break; }
        }
      }
    } else if (!dead && p && !p.dead && p.barrier > 0 && barrierHit(b)) {
      // The electric barrier stops every enemy shot at the dome.
      b.blocked = true;
      addSparks(b.x, b.y, b.z, 6, 0x9ff6ff, 1.0, 0, 0.6, 0);
      addFlash(b.x, b.y, b.z, 1.5, 0x6ff4ff, 0.1);
      Sound.shield();
      dead = true;
    } else if (!dead && p && !p.dead) {
      const dx = b.x - p.x, dy = b.y - (p.y + 1.75), dz = b.z - p.z;
      const rr = 1.22 + b.r;
      if (dx * dx + dy * dy + dz * dz < rr * rr) {
        if (shieldBlocks(b)) {
          // The shield is a barrier: it stops the shot and absorbs a rocket blast.
          b.blocked = true;
          shieldDeflect(b);
        } else if (!b.rocket && p.invuln <= 0 && p.dashT <= 0) {
          damagePlayer(b.dmg);
          addSparks(b.x, b.y, b.z, 7, 0xff9257, 1.0, 0, 1, 0);
        }
        dead = true;
      }
    }

    if (dead) { if (b.rocket) rocketBlast(b); scene.remove(b.mesh); bullets.splice(i, 1); }
  }
}

function updatePlaying(dt) {
  if (onlineActive) { updateOnline(dt); return; }
  elapsed += dt;
  updateCamera(dt, false);
  updateAmbient(dt);
  if (player) updatePlayer(dt);
  updateEnemies(dt);
  updateSpawning(dt);
  updateBullets(dt);
  updateBeams(dt);
  updatePickups(dt);
  updateParticles(dt);

  shake = Math.max(0, shake - dt * 26) * Math.exp(-3.6 * dt);
  hurt = Math.max(0, hurt - dt * 2.9);
  if (combo > 0) {
    comboTimer -= dt;
    if (comboTimer <= 0) { combo = 0; comboTimer = 0; }
  }

  if (player && player.dead) {
    deathTimer -= dt;
    if (deathTimer <= 0) { finishGame(); return; }
  } else if (waveActive && waveQueue.length === 0 && markers.length === 0 && enemies.length === 0) {
    waveCleared();
  }

  if (!waveActive && intermission > 0) {
    intermission -= dt;
    if (intermission <= 0 && player && !player.dead) nextWave();
  }

  const target = score;
  shownScore += (target - shownScore) * Math.min(1, dt * 11);
  if (Math.abs(target - shownScore) < 1) shownScore = target;
  updateHud();
}

/* =========================================================
   BANNERS, FLOW, HUD
   ========================================================= */
function showBanner(kicker, title, style) {
  const el = ui.waveBanner;
  el.className = 'wave-banner';
  if (style) style.split(' ').forEach((c) => { if (c) el.classList.add(c); });
  el.innerHTML = '';
  const k = document.createElement('span'); k.className = 'banner-kicker'; k.textContent = kicker;
  const s = document.createElement('strong'); s.textContent = title;
  el.appendChild(k); el.appendChild(s);
  void el.offsetWidth;
  el.classList.add('show');
}

function showToast(text, color) {
  const el = ui.toast;
  el.textContent = text;
  el.className = 'toast' + (color ? ' ' + color : '');
  void el.offsetWidth;
  el.classList.add('show');
}

function hideOverlays() {
  lobbyOpen = false;
  const onlineEl = $('online'); if (onlineEl) onlineEl.classList.add('hidden');
  menuEl.classList.add('hidden');
  pauseEl.classList.add('hidden');
  overEl.classList.add('hidden');
  const cz = $('customize'); if (cz) cz.classList.add('hidden');
  customOpen = false;
}

function blurFocus() {
  const a = document.activeElement;
  if (a && typeof a.blur === 'function') a.blur();
}

function releasePointer() {
  if (document.pointerLockElement === canvas) { try { document.exitPointerLock(); } catch (err) { /* ignore */ } }
  mouse.locked = false; mouse.down = false;
  document.body.classList.remove('locked');
}

function lockPointer() {
  if (touchMode || mouse.locked || document.pointerLockElement === canvas) return;
  try {
    const pr = canvas.requestPointerLock();
    if (pr && pr.catch) pr.catch(() => {});
  } catch (err) { /* ignore */ }
}

function updateLockHint() {
  if (!ui.hudTips) return;
  if (touchMode) { ui.hudTips.textContent = ''; return; }
  ui.hudTips.textContent = mouse.locked ? 'P PAUSE  ·  M SOUND  ·  ESC RELEASES MOUSE' : 'MOVE THE MOUSE TO AIM  ·  CLICK TO LOCK THE MOUSE';
}

function clearInputs() {
  for (const k in keys) keys[k] = false;
  mouse.down = false; touchFire = false; touchFly = false;
  joy.active = false; joy.x = 0; joy.y = 0; joy.id = null;
  tlook.active = false; tlook.id = null; tlook.hold = 0;
  ui.joyKnob.style.transform = 'translate(0px, 0px)';
  ui.btnTouchFire.classList.remove('down');
  if (ui.btnTouchFly) ui.btnTouchFly.classList.remove('down');
}

function clearEntities() {
  hideBarrier();
  for (const b of bullets) scene.remove(b.mesh);
  bullets = [];
  clearBeams();
  for (const e of enemies) disposeMech(e.mech);
  enemies = [];
  for (const m of markers.slice()) removeMarker(m);
  markers = [];
  for (const pk of pickups.slice()) removePickup(pk);
  pickups = [];
  for (const p of particles) removeParticle(p);
  particles = [];
  clearTimeout(crossTimer);
  ui.crosshair.classList.remove('hit', 'kill');
}

/* ---------------- Weapon UI, switching and upgrades ---------------- */
function refreshWeaponUi() {
  const key = weaponData.selected;
  const w = WEAPONS[key] || WEAPONS.pulse;
  const lv = weaponLevel(key), pr = weaponXpProgress(key), xp = weaponData.xp[key] || 0;
  if (ui.weaponName) {
    ui.weaponName.textContent = w.name;
    ui.weaponLv.textContent = 'MK ' + lv;
    ui.weaponXp.style.transform = 'scaleX(' + pr.p.toFixed(3) + ')';
    ui.weaponXpText.textContent = pr.max ? 'MAX UPGRADE' : xp + ' / ' + pr.need + ' XP';
    ui.weaponPanel.classList.toggle('max', pr.max);
    ui.weaponPanel.style.setProperty('--wpn', '#' + w.color.toString(16).padStart(6, '0'));
    ui.weaponKeys.textContent = touchMode ? 'TAP' : '1–8 SWITCH';
    if (ui.weaponPerk) ui.weaponPerk.textContent = weaponPerkText(key, lv);
  }
  if (ui.loadoutInfo) {
    const pl = pilotLevel();
    ui.loadoutInfo.textContent = (WEAPON_DESC[key] || '') + '  ·  ' + weaponPerkText(key, lv) + '  ·  PILOT LV ' + pl + (pl > 1 ? ' (+' + (pl - 1) * 2 + '% DMG, +' + (pl - 1) * 4 + ' HULL)' : '') + (wingsEquipped() ? (flightLv() >= 1 ? '  ·  FLIGHT READY: HOLD F TO FLY AND SHOOT' : '  ·  WINGS LOCKED: BUY THE JET WINGS UPGRADE') : '');
  }
  if (ui.menuWeapon) ui.menuWeapon.textContent = 'LOADOUT: ' + w.name + ' · MK ' + lv + ' · PILOT LV ' + pilotLevel();
  if (ui.weaponChips) for (const chip of ui.weaponChips) {
    const k = chip.dataset.weapon;
    chip.classList.toggle('selected', k === key);
    const lvEl = chip.querySelector('.wlv'); if (lvEl) lvEl.textContent = 'MK ' + weaponLevel(k);
    const bar = chip.querySelector('.wxp > i'); if (bar) bar.style.transform = 'scaleX(' + weaponXpProgress(k).p.toFixed(3) + ')';
  }
}

function selectWeapon(key, silent) {
  if (!WEAPONS[key] || !WEAPON_ORDER.includes(key)) return;
  const changed = weaponData.selected !== key;
  weaponData.selected = key;
  saveWeapons();
  if (player && state === STATE.PLAYING && player.weaponKey !== key) {
    player.weaponKey = key;
    if (player.mech) setMechWeapon(player.mech, key);
    player.fireCd = Math.max(player.fireCd, 0.16);
    player.miniSpin = 0; player.swingT = 0;
  }
  refreshWeaponUi();
  if (customOpen && preview) refreshPreview();
  if (!silent && changed) { Sound.resume(); Sound.click(); }
}

function equipWeapon(key) {
  if (!WEAPONS[key] || state !== STATE.PLAYING || !player || player.weaponKey === key) return;
  selectWeapon(key, true);
  showToast(WEAPONS[key].name + ' EQUIPPED', 'cyan');
  Sound.pickup();
  addRing(player.x, 0.12, player.z, 0.6, 2.6, 0.32, WEAPONS[key].color, 0.8);
}

function cycleWeapon(dir) {
  const i = WEAPON_ORDER.indexOf(weaponData.selected);
  const next = WEAPON_ORDER[(i + (dir || 1) + WEAPON_ORDER.length) % WEAPON_ORDER.length];
  if (state === STATE.PLAYING) equipWeapon(next);
  else selectWeapon(next);
}

// Kills earn XP for the weapon in hand. Levels are saved between runs.
function addWeaponXp(key, amount) {
  if (!WEAPONS[key] || amount <= 0) return;
  const before = weaponLevel(key);
  weaponData.xp[key] = (weaponData.xp[key] || 0) + amount;
  const after = weaponLevel(key);
  saveWeapons();
  if (after > before && player && player.weaponKey === key) {
    showToast(WEAPONS[key].name + ' UPGRADED — MK ' + after, 'amber');
    addRing(player.x, 0.12, player.z, 0.8, 3.8, 0.44, 0xffbe46, 0.9);
    addSparks(player.x, 2.2, player.z, 12, 0xffd36b, 0.9, 0, 1.5, 0);
    Sound.overdrive();
  }
  refreshWeaponUi();
}

function startGame() {
  if (onlineActive || (online.room && online.ws)) mpLeaveRoom();
  Sound.resume();
  blurFocus();
  releasePointer();
  hideOverlays();
  clearInputs();
  clearEntities();
  if (player) { disposeMech(player.mech); player = null; }
  player = makePlayer();
  refreshWeaponUi();
  wave = 0; waveQueue = []; waveActive = false; spawnTimer = 0; intermission = 1.8;
  score = 0; shownScore = 0; kills = 0; runCoins = 0; combo = 0; comboTimer = 0;
  elapsed = 0; shake = 0; hurt = 0; deathTimer = 0; newBestFlag = false;
  cam.targetHeight = touchMode ? 6.4 : 6.2; cam.height = cam.targetHeight;
  cam.targetYawOffset = 0; cam.yawOffset = 0; cam.targetLookY = 2.25; cam.lookY = 2.25; cam.init = false;
  state = STATE.PLAYING;
  shell.classList.remove('overdrive');
  hud.classList.remove('hidden');
  document.body.classList.add('playing');
  ui.touchUi.classList.toggle('active', touchMode);
  ui.comboPanel.classList.remove('active');
  ui.odPill.classList.remove('show');
  ui.hpBar.classList.remove('low');
  ui.hurtFlash.style.opacity = '0';
  ui.btnSoundHud.classList.toggle('off', Sound.muted);
  mouse.x = cssW / 2; mouse.y = cssH / 2; mouse.inside = false; mouse.down = false;
  updateLockHint();
  updateCamera(0, true);
  computeAimPoint(player.aimPoint);
  showBanner('DEPLOYMENT COMPLETE', 'HOLD THE ARENA', 'incoming small');
  if (flightUnlocked()) showToast('WING FLIGHT READY — HOLD F TO FLY AND SHOOT', 'cyan');
  Sound.click();
  updateHud();
}

function setPaused(paused) {
  if (paused && onlineActive) return;
  if (paused && state === STATE.PLAYING) {
    state = STATE.PAUSED;
    pauseEl.classList.remove('hidden');
    document.body.classList.remove('playing');
    releasePointer();
    clearInputs();
    Sound.click();
  } else if (!paused && state === STATE.PAUSED) {
    blurFocus();
    state = STATE.PLAYING;
    pauseEl.classList.add('hidden');
    document.body.classList.add('playing');
    ui.touchUi.classList.toggle('active', touchMode);
    mouse.x = cssW / 2; mouse.y = cssH / 2; mouse.inside = false;
    cam.targetHeight = touchMode ? 6.4 : 6.2;
    cam.targetYawOffset = 0; cam.yawOffset = 0; cam.targetLookY = 2.25; cam.lookY = 2.25;
    updateLockHint();
    lastTime = performance.now();
    Sound.click();
  }
}

function finishGame() {
  hideBarrier();
  state = STATE.OVER;
  releasePointer();
  clearInputs();
  document.body.classList.remove('playing');
  hud.classList.add('hidden');
  ui.touchUi.classList.remove('active');
  shell.classList.remove('overdrive');
  newBestFlag = score > best && score > 0;
  if (newBestFlag) {
    best = score;
    try { localStorage.setItem('rba-best', String(best)); } catch (err) { /* ignore */ }
    markSaveDirty();
  }
  ui.resScore.textContent = Math.round(score).toLocaleString('en-US');
  ui.resWave.textContent = String(Math.max(1, wave));
  ui.resKills.textContent = String(kills);
  if (ui.resCoins) ui.resCoins.textContent = '+' + runCoins;
  ui.resBest.textContent = Math.round(best).toLocaleString('en-US');
  ui.newBest.classList.toggle('hidden', !newBestFlag);
  ui.overCopy.textContent = newBestFlag ? 'Unit 12 is down, but this run sets a new arena record.' : 'Unit 12 is down. The arena remembers your score.';
  ui.menuBest.textContent = padScore(best);
  overEl.classList.remove('hidden');
  Sound.click();
}

function backToMenu() {
  if (onlineActive || online.room) mpLeaveRoom();
  state = STATE.MENU;
  blurFocus();
  releasePointer();
  clearInputs();
  hideOverlays();
  menuEl.classList.remove('hidden');
  hud.classList.add('hidden');
  ui.touchUi.classList.remove('active');
  document.body.classList.remove('playing');
  shell.classList.remove('overdrive');
  ui.menuBest.textContent = padScore(best);
  syncSoundUi();
  refreshWeaponUi();
  updateCustomUi();
  lastTime = performance.now();
}

function nextWave() {
  wave++;
  waveQueue = buildWave(wave);
  spawnTimer = 0.25;
  waveActive = true;
  intermission = 0;
  showBanner('WAVE ' + padWave(wave), wave === 1 ? 'HOSTILES INBOUND' : 'THREAT LEVEL UP', 'incoming');
  Sound.waveStart();
}

function waveCleared() {
  waveActive = false;
  intermission = 2.7;
  const bonus = wave * 100;
  score += bonus;
  addCoins(wave * 5);
  let healed = 0;
  if (player && !player.dead) {
    const before = player.hp;
    player.hp = Math.min(player.maxHp, player.hp + 15);
    healed = Math.round(player.hp - before);
  }
  for (let i = bullets.length - 1; i >= 0; i--) {
    if (!bullets[i].friendly) { scene.remove(bullets[i].mesh); bullets.splice(i, 1); }
  }
  combo = 0; comboTimer = 0;
  showBanner('WAVE ' + padWave(wave) + ' CLEARED', '+' + bonus + ' BONUS', 'clear');
  if (healed > 0) showToast('FIELD REPAIR +' + healed + ' HULL', 'cyan');
  else showToast('AREA SECURED — STAND BY', '');
  Sound.waveClear();
}

// HUD helpers: only touch the page when a value really changes. This keeps the
// browser from recalculating styles and layout every frame for the same text.
const hudCache = new WeakMap();
function hudText(el, v) {
  if (!el || hudCache.get(el) === v) return;
  hudCache.set(el, v);
  el.textContent = v;
}
function hudAttr(el, name, v) {
  if (!el || el.getAttribute(name) === v) return;
  el.setAttribute(name, v);
}
function hudClass(el, name, on) {
  if (!el || el.classList.contains(name) === !!on) return;
  el.classList.toggle(name, !!on);
}

function updateHud() {
  const p = player;
  if (!p) return;
  if (onlineActive) {
    hudText(ui.hudWave, 'PVP');
    hudText(ui.hudEnemies, String(online.fighters.filter((f) => f.id !== online.selfId && !f.dead).length));
  } else {
    hudText(ui.hudWave, padWave(wave));
    hudText(ui.hudEnemies, String(enemies.length + markers.length + waveQueue.length));
  }
  hudText(ui.hudScore, padScore(shownScore));
  hudText(ui.hudBest, padScore(Math.max(best, score)));

  const hpRatio = clamp(p.hp / p.maxHp, 0, 1);
  ui.hpFill.style.transform = 'scaleX(' + hpRatio.toFixed(3) + ')';
  hudText(ui.hpText, Math.ceil(p.hp) + ' / ' + p.maxHp);
  hudClass(ui.hpBar, 'low', hpRatio < 0.3);

  const boostReady = 1 - clamp(p.dashCd / DASH_COOLDOWN, 0, 1);
  ui.boostFill.style.transform = 'scaleX(' + boostReady.toFixed(3) + ')';
  hudText(ui.boostText, p.dashCd <= 0 ? 'READY' : 'RECHARGING');

  // Electric barrier button: shows time left while active, then the recharge timer.
  const bOn = p.barrier > 0, bCool = !bOn && p.barrierCd > 0;
  hudClass(ui.btnBarrier, 'active', bOn);
  hudClass(ui.btnBarrier, 'ready', !bOn && !bCool);
  hudClass(ui.btnBarrier, 'cool', bCool);
  hudAttr(ui.btnBarrier, 'aria-pressed', bOn ? 'true' : 'false');
  hudText(ui.barrierText, bOn ? ((touchMode ? '' : 'ACTIVE ') + Math.ceil(p.barrier) + 's') : (bCool ? Math.ceil(p.barrierCd) + 's' : 'READY'));
  ui.btnBarrier.style.setProperty('--p', (bOn ? p.barrier / BARRIER_TIME : (bCool ? 1 - p.barrierCd / barrierCooldown() : 1)).toFixed(3));

  // Sprint gauge: fills while charging, drains during the sprint, refills over the cooldown.
  let sprintP = 0, sprintTxt = 'READY', sprintState = 'ready';
  if (p.sprintCd > 0) { sprintP = 1 - p.sprintCd / SPRINT_CD; sprintTxt = 'RECHARGING'; sprintState = 'cool'; }
  else if (p.sprinting) { sprintP = 1 - p.sprint / SPRINT_TIME; sprintTxt = 'SPRINTING'; sprintState = 'active'; }
  else if (p.sprintHold > 0) { sprintP = p.sprintHold / SPRINT_CHARGE; sprintTxt = 'SPRINT'; sprintState = 'charge'; }
  const sprintScale = 'scaleX(' + clamp(sprintP, 0, 1).toFixed(3) + ')';
  if (ui.sprintFill) ui.sprintFill.style.transform = sprintScale;
  if (ui.sprintFill && ui.sprintFill.parentNode) {
    const sp = ui.sprintFill.parentNode;
    if (sp.dataset.hudSprint !== sprintState) { sp.dataset.hudSprint = sprintState; sp.className = 'bar sprint ' + sprintState; }
  }
  hudText(ui.sprintText, sprintTxt);
  if (ui.sprintGauge && ui.sprintGauge.dataset.hudSprint2 !== sprintState) { ui.sprintGauge.dataset.hudSprint2 = sprintState; ui.sprintGauge.className = 'sprint-gauge ' + sprintState; }
  if (ui.sprintTouchFill) ui.sprintTouchFill.style.transform = sprintScale;

  // Wing flight gauge: shows the fuel bar and the key to hold when flight is ready.
  // If it is still locked, the row says what is missing so the control is never hidden.
  const flyOn = flightUnlocked();
  const hasWings = wingsEquipped(), hasWingUp = flightLv() >= 1;
  const flyShow = flyOn || hasWings || hasWingUp;
  hudClass(ui.flightWrap, 'hidden', !flyShow);
  // The FLY touch button is always there in touch mode. While flight is still locked
  // it shows dimmed and a tap tells the player what is needed to unlock it.
  hudClass(ui.btnTouchFly, 'hidden', !touchMode);
  hudClass(ui.btnTouchFly, 'locked', !flyOn);
  if (flyShow && ui.flyFill) {
    const fp = clamp(p.flyFuel, 0, 1);
    ui.flyFill.style.transform = 'scaleX(' + fp.toFixed(3) + ')';
    let flyCls, flyHint, flyTxt;
    if (flyOn) {
      flyCls = 'bar flight ' + (p.flying ? 'active' : (fp >= 0.99 ? 'ready' : 'cool'));
      flyHint = touchMode ? 'HOLD FLY' : 'HOLD F';
      flyTxt = p.flying ? 'FLYING' : (fp >= 0.99 ? 'READY' : 'CHARGING');
    } else if (hasWings) {
      flyCls = 'bar flight cool';
      flyHint = 'BUY JET WINGS LV 1';
      flyTxt = 'LOCKED';
    } else {
      flyCls = 'bar flight cool';
      flyHint = 'EQUIP WINGS + JET WINGS LV 1';
      flyTxt = 'LOCKED';
    }
    if (ui.flyFill.parentNode.className !== flyCls) ui.flyFill.parentNode.className = flyCls;
    hudText(ui.flyHint, flyHint);
    hudText(ui.flyText, flyTxt);
  }

  hudClass(ui.comboPanel, 'active', combo >= 2);
  hudText(ui.comboVal, '×' + Math.max(1, combo));
  ui.comboFill.style.transform = 'scaleX(' + (combo > 0 ? clamp(comboTimer / COMBO_TIME, 0, 1).toFixed(3) : '0') + ')';

  hudClass(ui.odPill, 'show', p.overdrive > 0);
  if (p.overdrive > 0) hudText(ui.odTime, p.overdrive.toFixed(1));

  ui.hurtFlash.style.opacity = (hurt * 0.62).toFixed(2);

  // Free cursor aim: the crosshair sits on the cursor. With pointer lock it stays centered.
  if (touchMode || mouse.locked) { ui.crosshair.style.left = '50%'; ui.crosshair.style.top = '50%'; }
  else { ui.crosshair.style.left = mouse.x.toFixed(1) + 'px'; ui.crosshair.style.top = mouse.y.toFixed(1) + 'px'; }
}

/* =========================================================
   INPUT WIRING
   ========================================================= */
function getMoveInput() {
  if (joy.active) {
    const m = Math.hypot(joy.x, joy.y);
    return { x: joy.x, y: joy.y, m };
  }
  let x = ((keys.KeyD || keys.ArrowRight) ? 1 : 0) - ((keys.KeyA || keys.ArrowLeft) ? 1 : 0);
  let y = ((keys.KeyS || keys.ArrowDown) ? 1 : 0) - ((keys.KeyW || keys.ArrowUp) ? 1 : 0);
  const m = Math.hypot(x, y);
  if (m > 1) { x /= m; y /= m; }
  return { x, y, m: Math.min(1, m) };
}

document.addEventListener('pointerlockchange', () => {
  const locked = document.pointerLockElement === canvas;
  mouse.locked = locked;
  document.body.classList.toggle('locked', locked);
  if (!locked) mouse.down = false;
  updateLockHint();
});
document.addEventListener('pointerlockerror', () => {
  mouse.locked = false;
  document.body.classList.remove('locked');
  updateLockHint();
});

window.addEventListener('mousemove', (e) => {
  // Pointer-locked mouse look. When the pointer is free, the cursor aims instead.
  if (document.pointerLockElement !== canvas || state !== STATE.PLAYING || !player) return;
  const mx = clamp(e.movementX || 0, -90, 90);
  const my = clamp(e.movementY || 0, -90, 90);
  player.yaw -= mx * 0.0024;
  cam.targetHeight = clamp(cam.targetHeight + my * 0.012, 3.4, 8.8);
});

window.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch' || e.pointerType === 'pen') {
    if (tlook.active && e.pointerId === tlook.id && state === STATE.PLAYING && player) {
      const dx = e.clientX - tlook.x, dy = e.clientY - tlook.y;
      tlook.x = e.clientX; tlook.y = e.clientY;
      player.yaw -= dx * 0.006;
      cam.targetHeight = clamp(cam.targetHeight + dy * 0.03, 3.6, 8.8);
      tlook.hold = 1.6;
    }
    return;
  }
  mouse.x = e.clientX; mouse.y = e.clientY; mouse.inside = true;
}, { passive: true });

window.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'touch' || e.pointerType === 'pen') {
    enableTouchMode();
    // A finger on the arena (not on a button) starts a camera / aim swipe.
    if (state === STATE.PLAYING && e.target === canvas) {
      tlook.active = true; tlook.id = e.pointerId; tlook.x = e.clientX; tlook.y = e.clientY;
      tlook.hold = 2.5;
    }
    return;
  }
  if (state !== STATE.PLAYING || e.button !== 0) return;
  const t = e.target;
  if (t && t.closest && t.closest('button, .overlay, .touch-ui')) return;
  if (document.pointerLockElement !== canvas) { mouse.x = e.clientX; mouse.y = e.clientY; mouse.inside = true; }
  mouse.down = true;
  Sound.resume();
  lockPointer();
});

window.addEventListener('pointerup', (e) => {
  if (e.button === 0 || e.pointerType !== 'mouse') mouse.down = false;
  if (tlook.active && e.pointerId === tlook.id) { tlook.active = false; tlook.id = null; tlook.hold = 1.6; }
});
window.addEventListener('pointercancel', (e) => {
  mouse.down = false;
  if (tlook.active && (!e || e.pointerId === undefined || e.pointerId === tlook.id)) { tlook.active = false; tlook.id = null; tlook.hold = 0; }
});
window.addEventListener('blur', clearInputs);
canvas.addEventListener('contextmenu', (e) => e.preventDefault());

window.addEventListener('keydown', (e) => {
  const c = e.code;
  const active = document.activeElement;
  const onButton = active && active.tagName === 'BUTTON';

  if (c === 'ArrowUp' || c === 'ArrowDown' || c === 'ArrowLeft' || c === 'ArrowRight' || c === 'Space') {
    if (state === STATE.PLAYING || (state === STATE.MENU && !onButton)) e.preventDefault();
  }
  if (c === 'KeyM') { if (!e.repeat) toggleSound(); return; }
  if (c === 'KeyP' || c === 'Escape') {
    if (e.repeat) return;
    if (c === 'Escape' && state === STATE.MENU && lobbyOpen) { closeOnlineLobby(); return; }
    if (c === 'Escape' && state === STATE.MENU && customOpen) { closeCustomize(); return; }
    if (c === 'Escape' && state === STATE.PLAYING && mouse.locked) { releasePointer(); return; }
    if (state === STATE.PLAYING) setPaused(true);
    else if (state === STATE.PAUSED) setPaused(false);
    else if (state === STATE.OVER && c === 'Escape') backToMenu();
    return;
  }
  if (!e.repeat) {
    const wIdx = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8'].indexOf(c);
    if (wIdx >= 0) {
      if (state === STATE.PLAYING) { equipWeapon(WEAPON_ORDER[wIdx]); return; }
      if (state === STATE.MENU && customOpen) { selectWeapon(WEAPON_ORDER[wIdx]); return; }
    }
    if (state === STATE.PLAYING && c === 'KeyQ') { cycleWeapon(1); return; }
  }
  if (state === STATE.MENU && !customOpen && !lobbyOpen && !onButton && (c === 'Enter' || c === 'Space')) {
    if (!e.repeat) startGame();
    return;
  }
  if (state === STATE.OVER && !onButton && c === 'Enter') {
    if (!e.repeat) startGame();
    return;
  }
  if (state !== STATE.PLAYING) return;
  keys[c] = true;
  if ((c === 'ShiftLeft' || c === 'ShiftRight') && !e.repeat) { e.preventDefault(); tryDash(); }
  if (c === 'KeyE' && !e.repeat) tryBarrier();
});
window.addEventListener('keyup', (e) => { keys[e.code] = false; });

/* ---------------- Buttons ---------------- */
ui.weaponPanel.addEventListener('click', () => { if (state === STATE.PLAYING) cycleWeapon(1); });
ui.btnBarrier.addEventListener('click', () => { if (state === STATE.PLAYING) tryBarrier(); });
ui.loadoutList.addEventListener('click', (e) => {
  const chip = e.target && e.target.closest ? e.target.closest('.weapon-chip') : null;
  if (chip && chip.dataset.weapon) selectWeapon(chip.dataset.weapon);
});
$('btnDeploy').addEventListener('click', () => startGame());
$('btnSoundMenu').addEventListener('click', () => toggleSound());
$('btnSoundHud').addEventListener('click', () => toggleSound());
$('btnPause').addEventListener('click', () => setPaused(state === STATE.PLAYING));
$('btnResume').addEventListener('click', () => setPaused(false));
$('btnRestart').addEventListener('click', () => startGame());
$('btnQuit').addEventListener('click', () => backToMenu());
$('btnRedeploy').addEventListener('click', () => startGame());
$('btnMenu').addEventListener('click', () => backToMenu());

/* ---------------- Customize bot screen ---------------- */
function ensurePreview() {
  if (preview) return preview;
  const pc = $('mechPreview');
  const pr = new THREE.WebGLRenderer({ canvas: pc, antialias: true, powerPreference: 'high-performance' });
  pr.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  pr.toneMapping = THREE.ACESFilmicToneMapping;
  pr.toneMappingExposure = 1.24;
  pr.outputColorSpace = THREE.SRGBColorSpace;
  const ps = new THREE.Scene();
  ps.fog = new THREE.FogExp2(0x1c2632, 0.016);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(60, 24, 16), new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false, depthWrite: false }));
  ps.add(sky);
  ps.add(new THREE.HemisphereLight(0xb4cdf0, 0x6a5040, 1.55));
  const key = new THREE.DirectionalLight(0xffd6a8, 3.2); key.position.set(-7, 10, 8); ps.add(key);
  const rim = new THREE.DirectionalLight(0x82b0ec, 1.7); rim.position.set(7, 5, -7); ps.add(rim);
  const warm = new THREE.PointLight(0xff8a35, 16, 14, 2); warm.position.set(2.4, 1.2, 3.2); ps.add(warm);
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.72, 0.22, 48), new THREE.MeshStandardMaterial({ color: 0x262a30, roughness: 0.6, metalness: 0.7 }));
  ped.position.y = -0.11; ps.add(ped);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.035, 8, 72), new THREE.MeshBasicMaterial({ color: 0xffb11b }));
  ring.rotation.x = -HALF_PI; ring.position.y = 0.012; ps.add(ring);
  const cam = new THREE.PerspectiveCamera(34, 4 / 5, 0.1, 160);
  cam.position.set(0, 2.7, 8.8); cam.lookAt(0, 2.05, 0);
  preview = { renderer: pr, scene: ps, camera: cam, canvas: pc, mech: null, yaw: 0.55, drag: false, lastX: 0, w: 0, h: 0 };
  return preview;
}

function refreshPreview() {
  const p = ensurePreview();
  if (p.mech) { p.scene.remove(p.mech.root); disposeMech(p.mech); p.mech = null; }
  p.mech = createMech(playerPalette(), { scale: 1, bulk: 1, label: botData.id, weaponKey: weaponData.selected, parts: playerParts() });
  p.scene.add(p.mech.root);
  p.mech.root.rotation.y = p.yaw;
  if (p.mech.wings) poseMechWings(p.mech, 1, 0, 1);   // show wings spread in the bay preview
  renderPreview(0);
}

function renderPreview(dt) {
  const p = preview;
  if (!p || !customOpen) return;
  const w = p.canvas.clientWidth, h = p.canvas.clientHeight;
  if (w < 2 || h < 2) return;
  if (w !== p.w || h !== p.h) {
    p.w = w; p.h = h;
    p.renderer.setSize(w, h, false);
    p.camera.aspect = w / h; p.camera.updateProjectionMatrix();
  }
  if (!p.drag) p.yaw += dt * 0.45;
  if (p.mech) p.mech.root.rotation.y = p.yaw;
  p.renderer.render(p.scene, p.camera);
}

function updateCustomUi() {
  const p = botPaint();
  const acc = BOT_ACCENTS.find((x) => x.id === botData.accent) || BOT_ACCENTS[0];
  const gl = BOT_GLOWS.find((x) => x.id === botData.glow) || BOT_GLOWS[0];
  const host = $('customize');
  if (host) for (const b of host.querySelectorAll('[data-kind]')) b.classList.toggle('selected', botData[b.dataset.kind] === b.dataset.id);
  const nm = $('customName');
  if (nm) nm.textContent = p.name + ' // ' + botData.id + ' // ' + acc.name + ' / ' + gl.name;
  if (ui.menuUnit) ui.menuUnit.textContent = 'UNIT ' + botData.id + ' // ' + p.name;
}

function buildCustomUi() {
  const fill = (hostId, list, kind) => {
    const host = $(hostId); if (!host) return;
    host.innerHTML = '';
    for (const it of list) {
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.kind = kind; b.dataset.id = it.id;
      if (kind === 'paint') {
        b.className = 'swatch paint'; b.title = it.name;
        b.style.setProperty('--c1', hexCss(it.base)); b.style.setProperty('--c2', hexCss(it.light)); b.style.setProperty('--c3', hexCss(it.dark));
        b.innerHTML = '<i></i><span>' + it.name + '</span>';
      } else if (kind === 'id') {
        b.className = 'swatch id'; b.title = 'Hull ID ' + it.id; b.textContent = it.id;
      } else if (kind === 'accent' || kind === 'glow') {
        b.className = 'swatch dot'; b.title = it.name; b.setAttribute('aria-label', it.name);
        b.style.background = hexCss(it.hex);
      } else {
        b.className = 'swatch part'; b.title = kind.toUpperCase() + ': ' + it.name; b.textContent = it.name;
        if (kind === 'shield' && SHIELD_BLOCK[it.id]) b.title = 'SHIELD: ' + it.name + ' - BLOCKS ENEMY SHOTS FROM THE FRONT (' + Math.round(SHIELD_BLOCK[it.id] * 180 / Math.PI) + ' DEG EACH SIDE)';
        if (kind === 'wings' && it.id !== 'none') b.title = 'WINGS: ' + it.name + ' - ATTACHES TO THE BACKPACK. NEEDS THE JET WINGS UPGRADE LV 1 TO FLY (HOLD F IN THE ARENA)';
      }
      host.appendChild(b);
    }
  };
  fill('swPaint', BOT_PAINTS, 'paint');
  fill('swAccent', BOT_ACCENTS, 'accent');
  fill('swGlow', BOT_GLOWS, 'glow');
  fill('idList', BOT_IDS.map((id) => ({ id, name: id })), 'id');
  fill('ptHead', BOT_PARTS.head, 'head');
  fill('ptBody', BOT_PARTS.body, 'body');
  fill('ptArms', BOT_PARTS.arms, 'arms');
  fill('ptLegs', BOT_PARTS.legs, 'legs');
  fill('ptShield', BOT_PARTS.shield, 'shield');
  fill('ptKit', BOT_PARTS.kit, 'kit');
  fill('ptWings', BOT_PARTS.wings, 'wings');
}

function buildUpgradeUi() {
  const host = $('upList'); if (!host) return;
  host.replaceChildren();
  for (const key of UPGRADE_ORDER) {
    const u = UPGRADES[key];
    const row = document.createElement('div'); row.className = 'up-row'; row.dataset.up = key;
    const info = document.createElement('div'); info.className = 'up-info';
    const name = document.createElement('b'); name.textContent = u.name;
    const desc = document.createElement('small'); desc.textContent = u.desc;
    info.append(name, desc);
    const pips = document.createElement('div'); pips.className = 'up-pips';
    for (let i = 0; i < u.max; i++) pips.appendChild(document.createElement('i'));
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'up-btn';
    btn.addEventListener('click', () => buyUpgrade(key));
    row.append(info, pips, btn);
    host.appendChild(row);
  }
  updateUpgradeUi();
}

function rowsDesc(key, lv, u, row) {
  const desc = row.querySelector('.up-info small'); if (!desc) return;
  if (key === 'flight') desc.textContent = lv === 0 ? u.desc : ('UNLOCKED · MAX ALT ' + flightMaxAlt().toFixed(0) + ' M · BURN ' + flightBurn().toFixed(1) + ' S · HOLD F TO FLY AND SHOOT');
  else desc.textContent = u.desc;
}

function updateUpgradeUi() {
  const host = $('upList'); if (!host) return;
  for (const row of host.querySelectorAll('.up-row')) {
    const key = row.dataset.up, u = UPGRADES[key], lv = upLevel(key);
    const pips = row.querySelectorAll('.up-pips i');
    pips.forEach((p, i) => p.classList.toggle('on', i < lv));
    const btn = row.querySelector('.up-btn');
    const maxed = lv >= u.max, cost = upgradeCost(key, lv);
    const can = !maxed && profileData.coins >= cost;
    btn.disabled = !can;
    btn.classList.toggle('maxed', maxed);
    btn.textContent = maxed ? 'MAX LEVEL' : ('UPGRADE · ' + cost + ' COINS');
    rowsDesc(key, lv, u, row);
    row.classList.toggle('can', can);
  }
}

function refreshProfileUi() {
  const lv = pilotLevel(), pr = pilotXpProgress();
  if (ui.menuPilot) ui.menuPilot.textContent = 'LV ' + lv;
  if (ui.menuCoins) ui.menuCoins.textContent = String(profileData.coins);
  // Online lobby: create the profile first, then the arenas unlock.
  const has = profileReady();
  const pNew = $('mpProfileNew'), pCard = $('mpProfileCard'), arenas = $('mpArenas');
  if (pNew) pNew.classList.toggle('hidden', has);
  if (pCard) pCard.classList.toggle('hidden', !has);
  if (arenas) arenas.classList.toggle('hidden', !has);
  const meta = $('mpProfileMeta');
  if (meta) meta.textContent = has ? ('LV ' + lv + ' · ' + profileData.coins + ' COINS') : 'STEP 1 OF 3';
  const nameIn = $('mpName');
  if (nameIn && has && document.activeElement !== nameIn) nameIn.value = profileData.name;
  if (has) {
    const pName = $('mpProfileName'); if (pName) pName.textContent = profileData.name;
    const pLv = $('mpProfileLevel'); if (pLv) pLv.textContent = 'LV ' + lv;
    const pCoins = $('mpProfileCoins'); if (pCoins) pCoins.textContent = profileData.coins + ' COINS';
    const xpFill = $('mpXpFill'); if (xpFill) xpFill.style.transform = 'scaleX(' + pr.p.toFixed(3) + ')';
    const hint = $('mpMechHint');
    if (hint) hint.textContent = 'MECH ' + botPaint().name + ' // HULL ' + upLevel('hull') + ' · DMG ' + upLevel('dmg') + ' · BARRIER ' + upLevel('barrier') + ' · FLIGHT ' + upLevel('flight');
  }
  // Customize screen profile header and upgrade buttons.
  const cpName = $('cpName'); if (cpName) cpName.textContent = has ? profileData.name : 'NO PROFILE';
  const cpLevel = $('cpLevel'); if (cpLevel) cpLevel.textContent = String(lv);
  const cpCoins = $('cpCoins'); if (cpCoins) cpCoins.textContent = String(profileData.coins);
  const cpFill = $('cpXpFill'); if (cpFill) cpFill.style.transform = 'scaleX(' + pr.p.toFixed(3) + ')';
  const cpText = $('cpXpText'); if (cpText) cpText.textContent = pr.text;
  // Save code: shown so the pilot can write it down and restore the save elsewhere.
  const code = ensureSaveCode();
  const mpc = $('mpSaveCode'); if (mpc) mpc.textContent = code;
  const cpsc = $('cpSaveCode'); if (cpsc) cpsc.textContent = code;
  updateUpgradeUi();
}

function buyUpgrade(key) {
  const u = UPGRADES[key]; if (!u) return;
  Sound.resume();
  const lv = upLevel(key);
  if (lv >= u.max) { Sound.denied(); return; }
  const cost = upgradeCost(key, lv);
  if (profileData.coins < cost) { Sound.denied(); showToast('NOT ENOUGH COINS — NEED ' + cost, 'amber'); return; }
  profileData.coins -= cost;
  profileData.up[key] = lv + 1;
  saveProfile();
  Sound.overdrive();
  showToast(u.name + ' UPGRADED TO LV ' + (lv + 1) + ' — ' + u.desc, 'amber');
  refreshProfileUi();
  refreshWeaponUi();
  applyUpgradesToPlayer();
}

// Solo stats follow the profile at once. Online stats come from the arena server.
function applyUpgradesToPlayer() {
  if (!player || onlineActive) return;
  const mh = pilotMaxHp();
  if (mh !== player.maxHp) { player.hp = Math.min(mh, player.hp + Math.max(0, mh - player.maxHp)); player.maxHp = mh; }
}

function openCustomize() {
  Sound.resume(); Sound.click();
  releasePointer();
  customOpen = true;
  menuEl.classList.add('hidden');
  const onEl = $('online'); if (onEl) onEl.classList.add('hidden');
  $('customize').classList.remove('hidden');
  updateCustomUi();
  refreshProfileUi();
  refreshPreview();
  // Open the save connection now, so bot changes sync even in solo play.
  mpConnect().catch(() => { /* solo play still keeps the local save */ });
}

function closeCustomize() {
  customOpen = false;
  $('customize').classList.add('hidden');
  // Opened from the online lobby: go back there, so the pilot can create or join an arena.
  if (lobbyOpen) $('online').classList.remove('hidden');
  else menuEl.classList.remove('hidden');
  updateCustomUi();
  refreshProfileUi();
  Sound.click();
}

function resetBot() {
  Object.assign(botData, BOT_DEFAULT);
  saveBot();
  updateCustomUi();
  refreshPreview();
}

buildCustomUi();
updateCustomUi();
buildUpgradeUi();
ensureSaveCode();
refreshProfileUi();
const btnCustomize = $('btnCustomize');
if (btnCustomize) btnCustomize.addEventListener('click', openCustomize);
$('btnCustomDone').addEventListener('click', closeCustomize);
$('btnCustomReset').addEventListener('click', () => { resetBot(); Sound.resume(); Sound.click(); });
$('customize').addEventListener('click', (e) => {
  const b = e.target && e.target.closest ? e.target.closest('[data-kind]') : null;
  if (!b) return;
  const k = b.dataset.kind;
  if (botData[k] === b.dataset.id) return;
  botData[k] = b.dataset.id;
  saveBot();
  Sound.resume(); Sound.click();
  updateCustomUi();
  refreshPreview();
});
const previewCanvas = $('mechPreview');
if (previewCanvas) {
  previewCanvas.addEventListener('pointerdown', (e) => {
    if (!preview) return;
    preview.drag = true; preview.lastX = e.clientX;
    try { previewCanvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  });
  previewCanvas.addEventListener('pointermove', (e) => {
    if (!preview || !preview.drag) return;
    preview.yaw += (e.clientX - preview.lastX) * 0.012;
    preview.lastX = e.clientX;
  });
  const endDrag = () => { if (preview) preview.drag = false; };
  previewCanvas.addEventListener('pointerup', endDrag);
  previewCanvas.addEventListener('pointercancel', endDrag);
  previewCanvas.addEventListener('lostpointercapture', endDrag);
}

/* ---------------- Touch controls ---------------- */
function joyUpdate(e) {
  const r = ui.joystick.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  let dx = (e.clientX - cx) / (r.width / 2), dy = (e.clientY - cy) / (r.height / 2);
  const m = Math.hypot(dx, dy);
  if (m > 1) { dx /= m; dy /= m; }
  joy.x = dx; joy.y = dy;
  ui.joyKnob.style.transform = 'translate(' + (dx * 36).toFixed(1) + 'px, ' + (dy * 36).toFixed(1) + 'px)';
}

ui.joystick.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  enableTouchMode();
  joy.active = true; joy.id = e.pointerId;
  try { ui.joystick.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  joyUpdate(e);
});
ui.joystick.addEventListener('pointermove', (e) => { if (joy.active && e.pointerId === joy.id) joyUpdate(e); });
function joyEnd(e) {
  if (!joy.active || (e && e.pointerId !== undefined && e.pointerId !== joy.id)) return;
  joy.active = false; joy.id = null; joy.x = 0; joy.y = 0;
  ui.joyKnob.style.transform = 'translate(0px, 0px)';
}
ui.joystick.addEventListener('pointerup', joyEnd);
ui.joystick.addEventListener('pointercancel', joyEnd);
ui.joystick.addEventListener('lostpointercapture', joyEnd);

ui.btnTouchFire.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  enableTouchMode();
  touchFire = true; ui.btnTouchFire.classList.add('down');
  try { ui.btnTouchFire.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
});
function fireEnd() { touchFire = false; ui.btnTouchFire.classList.remove('down'); }
ui.btnTouchFire.addEventListener('pointerup', fireEnd);
ui.btnTouchFire.addEventListener('pointercancel', fireEnd);
ui.btnTouchFire.addEventListener('lostpointercapture', fireEnd);
ui.btnTouchFire.addEventListener('contextmenu', (e) => e.preventDefault());

ui.btnTouchDash.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  enableTouchMode();
  tryDash();
});
ui.btnTouchDash.addEventListener('contextmenu', (e) => e.preventDefault());

if (ui.btnTouchFly) {
  ui.btnTouchFly.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    enableTouchMode();
    if (!flightUnlocked()) {
      showToast(wingsEquipped() ? 'BUY JET WINGS LV 1 IN MECH UPGRADES TO FLY' : 'EQUIP WINGS IN THE MECH BAY + BUY JET WINGS LV 1 TO FLY', 'amber');
      return;
    }
    touchFly = true; ui.btnTouchFly.classList.add('down');
    try { ui.btnTouchFly.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  });
  const flyEnd = () => { touchFly = false; ui.btnTouchFly.classList.remove('down'); };
  ui.btnTouchFly.addEventListener('pointerup', flyEnd);
  ui.btnTouchFly.addEventListener('pointercancel', flyEnd);
  ui.btnTouchFly.addEventListener('lostpointercapture', flyEnd);
  ui.btnTouchFly.addEventListener('contextmenu', (e) => e.preventDefault());
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) return;
  pushSaveNow();
  if (state === STATE.PLAYING && !onlineActive) setPaused(true);
});
window.addEventListener('pagehide', () => { pushSaveNow(); });

/* =========================================================
   MULTIPLAYER: online arena over the JesseWorld WebSocket
   ========================================================= */
function mpEndpoint() {
  const url = new URL('/multiplayer', location.href);
  url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
  url.searchParams.set('mode', 'mechfall');
  return url;
}

function mpSend(message) {
  if (online.ws && online.ws.readyState === WebSocket.OPEN) {
    online.ws.send(JSON.stringify(message));
    return true;
  }
  return false;
}

function mpStatus(text) {
  const el = $('mpStatus'); if (el) el.textContent = text || '';
}

function mpConnect() {
  if (online.ws && online.ws.readyState === WebSocket.OPEN) return Promise.resolve();
  if (online.connecting) return online.connecting;
  mpStatus('Connecting to the arena server…');
  online.connecting = new Promise((resolve, reject) => {
    let ws;
    try { ws = new WebSocket(mpEndpoint()); } catch (err) {
      online.connecting = null;
      mpStatus('Cannot reach the arena server. Solo play still works.');
      reject(err); return;
    }
    online.ws = ws;
    const timer = setTimeout(() => { if (online.ws === ws) ws.close(); reject(Error('The arena server did not answer.')); }, 9000);
    ws.onopen = () => {
      clearTimeout(timer); online.connecting = null;
      mpStatus('Arena server online. Create an arena or join one.');
      mpSend({ type: 'mfList' });
      mpSend({ type: 'mfSaveGet', key: ensureSaveCode() });
      resolve();
    };
    ws.onmessage = (event) => {
      if (online.ws !== ws) return;
      let message; try { message = JSON.parse(event.data); } catch (err) { return; }
      mpReceive(message);
    };
    ws.onerror = () => {
      clearTimeout(timer); online.connecting = null;
      if (online.ws === ws) mpStatus('The arena server is unreachable. Solo play still works.');
      reject(Error('The arena server is unreachable.'));
    };
    ws.onclose = () => {
      clearTimeout(timer); online.connecting = null;
      if (online.ws !== ws) return;
      online.ws = null; online.selfId = null;
      if (onlineActive) { online.room = null; online.fighters = []; mpBackToLobby('Connection lost. Create or join an arena again.'); }
      else if (lobbyOpen) { online.room = null; online.fighters = []; renderMpRoom(null); mpStatus('Disconnected from the arena server.'); }
    };
  });
  return online.connecting;
}

function mpReceive(message) {
  if (!message || typeof message !== 'object') return;
  if (message.type === 'mfWelcome') { online.selfId = message.id; return; }
  if (message.type === 'mfList') { renderMpRooms(message.rooms || []); return; }
  if (message.type === 'mfError') { mpStatus(message.error || 'Arena error.'); return; }
  if (message.type === 'mfClosed') {
    online.room = null; online.me = null; online.fighters = [];
    if (onlineActive) mpBackToLobby(message.message || '');
    else { renderMpRoom(null); mpStatus(message.message || ''); }
    return;
  }
  if (message.type === 'mfState') { mpApplyState(message); return; }
  if (message.type === 'mfEvent') { mpReceiveEvent(message); return; }
  if (message.type === 'mfSaveData') { mpHandleSave(message); return; }
  if (message.type === 'mfSaveOk') { return; }
}

// Server reply about the cloud save: either a restore the pilot asked for, or the
// automatic sync when the arena server connects (keep the newer copy).
function mpHandleSave(message) {
  const save = message.save && typeof message.save === 'object' ? message.save : null;
  if (message.restore === true) {
    const msg = $('mpRestoreMsg');
    if (!save) {
      if (msg) msg.textContent = 'No save found for that code. Check the code and try again.';
      mpStatus('No save found for that code.');
      return;
    }
    adoptSaveCode(message.key);
    applySave(save);
    saveStamp = Math.max(saveStamp, Number(save.savedAt) || 0);
    try { localStorage.setItem(SAVE_STAMP_STORAGE, String(saveStamp)); } catch (err) { /* ignore */ }
    const box = $('mpRestoreBox'); if (box) box.classList.add('hidden');
    if (msg) msg.textContent = '';
    mpStatus('Save restored. Welcome back, ' + (profileData.name || 'pilot') + '.');
    showToast('SAVE RESTORED — ' + (profileData.name || 'PILOT'), 'cyan');
    refreshProfileUi();
    return;
  }
  if (save && (Number(save.savedAt) || 0) > saveStamp + 1000) {
    applySave(save);
    savePendingPush = false;
    saveStamp = Number(save.savedAt) || saveStamp;
    try { localStorage.setItem(SAVE_STAMP_STORAGE, String(saveStamp)); } catch (err) { /* ignore */ }
    mpStatus('Progress loaded from your cloud save.');
  } else if (savePendingPush || hasLocalData()) {
    // Keep the server copy in step with this browser (profile and bot look).
    pushSaveNow();
  }
  refreshProfileUi();
}
function lookupSave(code) {
  const clean = String(code || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
  if (clean.length < 8) return false;
  mpConnect().then(() => { mpSend({ type: 'mfSaveGet', key: clean, restore: true }); }).catch(() => {});
  return true;
}

function renderMpRooms(rooms) {
  const list = $('mpRooms'); if (!list) return;
  list.replaceChildren();
  if (!rooms.length) {
    const li = document.createElement('li'); li.className = 'mp-empty'; li.textContent = 'No arenas open yet. Create one and share the code.';
    list.appendChild(li); return;
  }
  for (const info of rooms) {
    const li = document.createElement('li');
    const details = document.createElement('div');
    const name = document.createElement('strong'); name.textContent = info.name;
    const meta = document.createElement('small'); meta.textContent = info.code + ' · ' + info.players + '/' + info.max + ' pilots' + (info.started ? ' · LIVE' : '');
    details.append(name, meta);
    const join = document.createElement('button'); join.type = 'button'; join.className = 'mp-join'; join.textContent = info.started ? 'Join live' : 'Join';
    join.addEventListener('click', () => mpJoinArena(info.code));
    li.append(details, join);
    list.appendChild(li);
  }
}

function renderMpRoom(state) {
  const connect = $('onlineConnect'), room = $('onlineRoom');
  if (!connect || !room) return;
  if (!state) { connect.classList.remove('hidden'); room.classList.add('hidden'); return; }
  connect.classList.add('hidden'); room.classList.remove('hidden');
  $('mpCodeLabel').textContent = state.code || '----';
  const humans = state.mechs.filter((m) => !m.bot);
  const host = humans.find((m) => m.id === state.hostId);
  const playing = state.phase === 'playing', over = state.phase === 'over';
  $('mpPhase').textContent = over ? 'Match over — ' + (state.winnerName || 'a pilot') + ' wins' : (playing ? 'Arena live' : humans.length + ' of ' + state.max + ' pilots ready');
  const list = $('mpPlayers'); list.replaceChildren();
  for (const m of humans) {
    const li = document.createElement('li');
    const dot = document.createElement('span'); dot.className = 'dot';
    const label = document.createElement('span'); label.textContent = m.name + (m.id === online.selfId ? ' (you)' : '');
    const meta = document.createElement('small'); meta.textContent = (m.id === state.hostId ? 'HOST' : 'PILOT') + ' · ' + (WEAPONS[m.weapon] ? WEAPONS[m.weapon].name : 'MECH') + ' · LV ' + (m.level || 1);
    li.append(dot, label, meta);
    list.appendChild(li);
  }
  const isHost = state.hostId === online.selfId;
  const startBtn = $('mpStart');
  startBtn.hidden = !isHost || playing || over;
  startBtn.disabled = humans.length === 0;
  const startLabel = startBtn.querySelector('span'); if (startLabel) startLabel.textContent = humans.length === 1 ? 'DEPLOY WITH BOTS' : 'DEPLOY ARENA';
  $('mpRoomHint').textContent = isHost
    ? 'Bots fill empty slots so the arena is never empty. First pilot to ' + (state.killsToWin || 10) + ' kills wins.'
    : 'Waiting for ' + (host ? host.name : 'the host') + ' to deploy. Share the code to invite more pilots.';
}

function mpApplyState(state) {
  const mine = state.mechs.find((m) => m.id === online.selfId);
  online.room = state;
  online.fighters = state.mechs;
  online.me = mine || null;
  if (!mine) {
    if (onlineActive) mpBackToLobby('You are no longer in this arena.');
    else { online.room = null; renderMpRoom(null); }
    return;
  }
  if (!onlineActive) {
    if (state.phase === 'playing') startOnlineMatch(mine);
    else { mpStatus(''); renderMpRoom(state); }
    return;
  }
  if (state.phase === 'lobby') { mpBackToLobby(''); return; }

  const p = player;
  if (p) {
    const wasDead = p.dead;
    p.maxHp = mine.max;
    if (mine.dead) {
      if (!wasDead) {
        p.dead = true; p.hp = 0; p.velX = 0; p.velZ = 0; p.kx = 0; p.kz = 0; p.dashT = 0; p.sprinting = false;
        if (p.mech) p.mech.root.visible = false;
        explode(p.x, 1.8, p.z, 2.2, 0x9ff8ff);
        addFlash(p.x, 2.0, p.z, 8, 0xffffff, 0.18);
        shake = 20; Sound.explode(true);
        releasePointer(); clearInputs();
      }
      $('mpRespawn').classList.remove('hidden');
      $('mpRespawnText').textContent = mine.respawnIn > 0 ? 'Redeploying in ' + mine.respawnIn + 's' : 'Redeploying…';
    } else {
      if (wasDead) {
        p.dead = false;
        p.x = mine.x; p.z = mine.z; p.yaw = mine.yaw; p.bodyYaw = mine.yaw;
        p.velX = 0; p.velZ = 0; p.kx = 0; p.kz = 0;
        p.y = 0; p.vy = 0; p.flyFuel = 1; p.flying = false;
        p.invuln = 1.0; p.barrier = 0; p.barrierCd = 0; p.hp = mine.hp;
        if (p.mech) p.mech.root.visible = true;
        cam.init = false; updateCamera(0, true);
        $('mpRespawn').classList.add('hidden');
        showToast('REDEPLOYED', 'cyan');
      }
      if (mine.hp < p.hp - 0.5) { hurt = Math.min(1, hurt + 0.7); shake = Math.max(shake, 7); Sound.hurt(); }
      p.hp = mine.hp;
      p.maxHp = mine.max;
      $('mpRespawn').classList.add('hidden');
    }
    score = mine.score * 100; kills = mine.score;
  }
  mpSyncViews();
  mpUpdateBoard(state);
}

function mpUpdateBoard(state) {
  const board = $('mpBoard'); if (!board || !state) return;
  const sorted = [...state.mechs].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  const sig = state.code + '|' + state.killsToWin + '|' + sorted.map((m) => m.id + ':' + m.name + ':' + m.score + ':' + (m.dead ? 1 : 0) + ':' + (m.bot ? 1 : 0)).join(',');
  if (board._sig === sig) return;
  board._sig = sig;
  board.replaceChildren();
  const head = document.createElement('div'); head.className = 'mp-board-head';
  const title = document.createElement('span'); title.textContent = 'ARENA ' + state.code;
  const goal = document.createElement('small'); goal.textContent = 'FIRST TO ' + (state.killsToWin || 10);
  head.append(title, goal); board.appendChild(head);
  sorted.forEach((m, i) => {
    const row = document.createElement('div');
    row.className = 'mp-row-item' + (m.id === online.selfId ? ' self' : '') + (m.bot ? ' bot' : '') + (m.dead ? ' dead' : '');
    const rank = document.createElement('i'); rank.textContent = String(i + 1).padStart(2, '0');
    const name = document.createElement('b'); name.textContent = m.name + (m.id === online.selfId ? ' (YOU)' : '');
    const pts = document.createElement('em'); pts.textContent = String(m.score);
    row.append(rank, name, pts); board.appendChild(row);
  });
}

function mpPaletteFromLook(look) {
  const src = look || {};
  const p = BOT_PAINTS.find((x) => x.id === src.paint) || BOT_PAINTS[0];
  const a = BOT_ACCENTS.find((x) => x.id === src.accent) || BOT_ACCENTS[0];
  const g = BOT_GLOWS.find((x) => x.id === src.glow) || BOT_GLOWS[0];
  return { base: p.base, dark: p.dark, light: p.light, accent: a.hex, glow: g.hex };
}
function mpPartsFromLook(look) {
  const src = (look && look.parts) || {};
  const out = {};
  for (const k of Object.keys(BOT_PARTS)) out[k] = BOT_PARTS[k].some((x) => x.id === src[k]) ? src[k] : BOT_PARTS[k][0].id;
  return out;
}
function makeNameTag(name, colorCss) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 48;
  const g = c.getContext('2d');
  const text = String(name || 'PILOT').slice(0, 16);
  g.font = '700 26px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 6; g.strokeStyle = 'rgba(4,7,11,0.92)'; g.strokeText(text, 128, 25);
  g.fillStyle = colorCss || '#ffe6a8'; g.fillText(text, 128, 25);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false });
  const sprite = new THREE.Sprite(mat);
  sprite.position.set(0, 5.45, 0); sprite.scale.set(3.4, 0.64, 1); sprite.renderOrder = 11;
  return { sprite, mat };
}
function mpCreateView(f) {
  const pal = mpPaletteFromLook(f.look);
  const parts = mpPartsFromLook(f.look);
  const label = (f.look && f.look.id) || (f.bot ? 'BOT' : '01');
  const mech = createMech(pal, { scale: 1, bulk: 1, label, weaponKey: f.weapon, parts });
  mech.root.position.set(f.x, 0, f.z);
  mech.root.rotation.y = f.yaw;
  scene.add(mech.root);
  const barW = 1.9;
  const barBg = new THREE.Sprite(barBgMat); barBg.position.set(0, 4.75, 0); barBg.scale.set(barW + 0.24, 0.24, 1); barBg.renderOrder = 9;
  const barFill = new THREE.Sprite(f.bot ? barBruteMat : barEnemyMat); barFill.position.set(0, 4.76, 0); barFill.scale.set(barW, 0.15, 1); barFill.renderOrder = 10;
  mech.root.add(barBg); mech.root.add(barFill);
  const tag = makeNameTag(f.name, f.bot ? '#ff9a7a' : '#ffe6a8');
  mech.root.add(tag.sprite);
  return {
    id: f.id, mech, barW, barBg, barFill, tagMat: tag.mat, bot: !!f.bot,
    x: f.x, y: f.y || 0, z: f.z, px: f.x, pz: f.z, yaw: f.yaw, tyaw: f.yaw, tx: f.x, ty: f.y || 0, tz: f.z,
    weapon: f.weapon, hp: f.hp, max: f.max, dead: !!f.dead,
    walk: Math.random() * 6, stride: 0, recoil: 0, flash: 0, seed: Math.random() * 6,
  };
}
function mpSyncViews() {
  const seen = new Set();
  for (const f of online.fighters) {
    if (f.id === online.selfId) continue;
    seen.add(f.id);
    let v = mpViews.get(f.id);
    if (!v) { v = mpCreateView(f); mpViews.set(f.id, v); }
    if (v.weapon !== f.weapon) { setMechWeapon(v.mech, f.weapon); v.weapon = f.weapon; }
    v.tx = f.x; v.ty = f.y || 0; v.tz = f.z; v.tyaw = f.yaw; v.hp = f.hp; v.max = f.max; v.dead = !!f.dead;
  }
  for (const [id, v] of [...mpViews]) {
    if (seen.has(id)) continue;
    if (v.tagMat) { if (v.tagMat.map) v.tagMat.map.dispose(); }
    scene.remove(v.mech.root); disposeMech(v.mech);
    mpViews.delete(id);
  }
}
function mpClearViews() {
  for (const v of mpViews.values()) {
    if (v.tagMat) { if (v.tagMat.map) v.tagMat.map.dispose(); }
    scene.remove(v.mech.root); disposeMech(v.mech);
  }
  mpViews.clear();
}
function updateMpViews(dt) {
  for (const v of mpViews.values()) {
    const k = 1 - Math.exp(-12 * dt);
    v.x += (v.tx - v.x) * k; v.z += (v.tz - v.z) * k; v.y += (v.ty - v.y) * k;
    let dy = v.tyaw - v.yaw;
    while (dy > Math.PI) dy -= TAU;
    while (dy < -Math.PI) dy += TAU;
    v.yaw += dy * (1 - Math.exp(-10 * dt));
    const moved = Math.hypot(v.x - v.px, v.z - v.pz) / Math.max(dt, 0.001);
    v.px = v.x; v.pz = v.z;
    const moving = moved > 0.6 && !v.dead;
    if (moving) v.walk += dt * (3.2 + Math.min(1, moved / 8) * 6);
    v.stride += ((moving ? 1 : 0) - v.stride) * (1 - Math.exp(-10 * dt));
    v.recoil = Math.max(0, v.recoil - dt * 8);
    v.flash = Math.max(0, v.flash - dt);
    const m = v.mech;
    m.root.visible = !v.dead;
    if (v.dead) continue;
    m.root.position.set(v.x, 0, v.z);
    m.root.rotation.y = v.yaw;
    const fly = clamp(v.y / 1.4, 0, 1);
    animateMech(m, v.walk, v.stride, Math.sin(elapsed * 2 + v.seed) * 0.02, 0, 0, { fly });
    m.root.position.y += v.y;
    poseMechWings(m, v.y > 0.25, v.ty > v.y + 0.4 ? 1 : 0, dt);
    poseMechArms(m, 0, 0, v.recoil, v.walk, v.stride);
    setMechFlash(m, v.flash);
    const ratio = v.max > 0 ? clamp(v.hp / v.max, 0, 1) : 0;
    const showBar = ratio < 0.999;
    v.barBg.visible = showBar; v.barFill.visible = showBar;
    if (showBar) v.barFill.scale.x = v.barW * ratio;
  }
}

function mpReceiveEvent(ev) {
  if (!ev || !ev.kind) return;
  if (ev.kind === 'shot') {
    const w = WEAPONS[ev.wkey] || WEAPONS.pulse;
    const from = ev.from || {}, to = ev.to || {};
    const self = ev.shooterId === online.selfId;
    const color = ev.color || w.color;
    const dx = (to.x || 0) - (from.x || 0), dy = (to.y || 0) - (from.y || 0), dz = (to.z || 0) - (from.z || 0);
    const dist = Math.hypot(dx, dy, dz);
    if (w.melee) {
      // The shooter draws the sword arcs locally. Other pilots see them here.
      if (!self) {
        const view = mpViews.get(ev.shooterId);
        if (view) {
          const range = (w.range || 4.3) + 0.35;
          spawnSlash(view.x, view.z, view.yaw, range, color, 1, view.y + 2.25);
          spawnSlash(view.x, view.z, view.yaw, range, color, -1, view.y + 2.25);
        }
      }
      return;
    }
    if (dist < 0.01) return;
    const ux = dx / dist, uy = dy / dist, uz = dz / dist;
    if (w.beam) {
      // Laser: the same three-layer beam and impact burst as solo play.
      const bx = from.x + ux * 0.35, by = from.y + uy * 0.35, bz = from.z + uz * 0.35;
      spawnBeam(bx, by, bz, to.x, to.y, to.z, color, 0.42, 0.26, true);
      spawnBeam(bx, by, bz, to.x, to.y, to.z, color, 0.19, 0.28, true);
      spawnBeam(bx, by, bz, to.x, to.y, to.z, 0xffffff, 0.075, 0.22, true);
      addFlash(from.x, from.y, from.z, 1.9, color, 0.09);
      addFlash(to.x, to.y, to.z, 2.1, color, 0.11);
      addFlash(to.x, to.y, to.z, 1.1, 0xffffff, 0.08);
      addRing(to.x, Math.max(0.25, to.y), to.z, 0.35, 2.3, 0.26, color, 0.85);
      addRing(to.x, Math.max(0.25, to.y), to.z, 0.3, 1.25, 0.18, 0xffffff, 0.8);
      addSparks(to.x, to.y, to.z, 7, color, 1.0, -ux * 2, 0.5, -uz * 2);
      return;
    }
    // Bullet weapons: a fast tracer with the same look as solo shots.
    const speed = w.speed || 36;
    spawnBullet(from.x, from.y, from.z, ux * speed, uy * speed, uz * speed, {
      wkey: ev.wkey, friendly: true, ghost: true, dmg: 0, r: 0.06,
      life: Math.max(0.04, Math.min(w.bulletLife || 2.4, dist / speed)),
      rocket: !!w.rocket, splash: 0, splashR: w.splashR
    });
    addFlash(from.x, from.y, from.z, w.flash * 0.9, color, 0.07);
    return;
  }
  if (ev.kind === 'hit') {
    const to = ev.to || {};
    const view = mpViews.get(ev.targetId);
    if (view) { view.flash = 0.07; view.recoil = Math.max(view.recoil, 0.8); }
    addSparks(to.x, to.y, to.z, 5, 0xffd27a, 1.0, 0, 0.6, 0);
    addFlash(to.x, to.y, to.z, 0.9, 0xffe0a0, 0.06);
    if (ev.sourceId === online.selfId) { flashCrosshair(ev.hp <= 0); Sound.hit(); }
    if (ev.targetId === online.selfId) { hurt = Math.min(1, hurt + 0.6); shake = Math.max(shake, 6); }
    return;
  }
  if (ev.kind === 'block') {
    const to = ev.to || {};
    addSparks(to.x, to.y, to.z, 6, 0x9ff6ff, 0.9, 0, 0.6, 0);
    addFlash(to.x, to.y, to.z, 1.4, 0x6ff4ff, 0.1);
    if (ev.targetId === online.selfId) Sound.shield();
    return;
  }
  if (ev.kind === 'kill') {
    const view = mpViews.get(ev.targetId);
    const x = view ? view.x : (Number.isFinite(ev.x) ? ev.x : 0);
    const z = view ? view.z : (Number.isFinite(ev.z) ? ev.z : 0);
    if (view) { view.dead = true; view.mech.root.visible = false; }
    if (ev.targetId === online.selfId) {
      showToast('YOU WERE DESTROYED BY ' + (ev.sourceName || 'A PILOT'), 'amber');
    } else {
      explode(x, 1.8, z, 1.2, 0xffb06a);
      addFlash(x, 2.0, z, 5, 0xffffff, 0.12);
      if (ev.sourceId === online.selfId) { flashCrosshair(true); addCoins(10); showToast('DESTROYED ' + (ev.targetName || 'TARGET') + ' +10 COINS', 'amber'); }
      else showToast((ev.sourceName || 'A PILOT') + ' DESTROYED ' + (ev.targetName || 'A PILOT'), '');
    }
    return;
  }
  if (ev.kind === 'join') { showToast((ev.name || 'A pilot') + ' joined the arena', 'cyan'); return; }
  if (ev.kind === 'leave') { showToast((ev.name || 'A pilot') + ' left the arena', ''); return; }
  if (ev.kind === 'end') {
    if (ev.winnerId === online.selfId) addCoins(50);
    showBanner('MATCH OVER', ev.winnerId === online.selfId ? 'VICTORY  +50 COINS' : (ev.winnerName || 'PILOT') + ' WINS', 'clear');
    Sound.waveClear();
    return;
  }
  if (ev.kind === 'start') { showToast('ARENA LIVE — FIGHT', 'amber'); return; }
}

function mpSendInput() {
  const p = player; if (!p || !onlineActive) return;
  const fire = mpFire; mpFire = false;
  mpSend({
    type: 'mfInput', x: p.x, z: p.z, y: p.y, yaw: p.yaw, pitch: p.aimElev,
    weapon: p.weaponKey, wlevel: weaponLevel(p.weaponKey), barrier: p.barrier > 0,
    aimX: p.aimPoint.x, aimY: p.aimPoint.y, aimZ: p.aimPoint.z,
    fire,
  });
}

function updateOnline(dt) {
  elapsed += dt;
  updateCamera(dt, false);
  updateAmbient(dt);
  if (player) updatePlayer(dt);
  updateMpViews(dt);
  updateBullets(dt);
  updateBeams(dt);
  updateParticles(dt);
  shake = Math.max(0, shake - dt * 26) * Math.exp(-3.6 * dt);
  hurt = Math.max(0, hurt - dt * 2.9);
  if (combo > 0) { comboTimer -= dt; if (comboTimer <= 0) { combo = 0; comboTimer = 0; } }
  mpInputTimer -= dt;
  if (mpInputTimer <= 0) { mpInputTimer = 0.05; mpSendInput(); }
  const target = score;
  shownScore += (target - shownScore) * Math.min(1, dt * 11);
  if (Math.abs(target - shownScore) < 1) shownScore = target;
  updateHud();
}

function startOnlineMatch(mine) {
  Sound.resume();
  blurFocus();
  releasePointer();
  hideOverlays();
  clearInputs();
  clearEntities();
  if (player) { disposeMech(player.mech); player = null; }
  mpClearViews();
  if (WEAPONS[mine.weapon]) selectWeapon(mine.weapon, true);
  player = makePlayer();
  player.weaponKey = mine.weapon;
  if (player.mech) setMechWeapon(player.mech, player.weaponKey);
  player.maxHp = mine.max; player.hp = mine.hp;
  player.x = mine.x; player.z = mine.z; player.yaw = mine.yaw; player.bodyYaw = mine.yaw;
  wave = 0; waveQueue = []; waveActive = false; spawnTimer = 0; intermission = 0;
  score = mine.score * 100; shownScore = score; kills = mine.score; runCoins = 0; combo = 0; comboTimer = 0;
  elapsed = 0; shake = 0; hurt = 0; deathTimer = 0; newBestFlag = false;
  cam.targetHeight = touchMode ? 6.4 : 6.2; cam.height = cam.targetHeight;
  cam.targetYawOffset = 0; cam.yawOffset = 0; cam.targetLookY = 2.25; cam.lookY = 2.25; cam.init = false;
  state = STATE.PLAYING;
  onlineActive = true;
  mpInputTimer = 0; mpFire = false;
  shell.classList.remove('overdrive');
  hud.classList.remove('hidden');
  document.body.classList.add('playing');
  ui.touchUi.classList.toggle('active', touchMode);
  ui.comboPanel.classList.remove('active');
  ui.odPill.classList.remove('show');
  ui.hpBar.classList.remove('low');
  ui.hurtFlash.style.opacity = '0';
  ui.btnSoundHud.classList.toggle('off', Sound.muted);
  mouse.x = cssW / 2; mouse.y = cssH / 2; mouse.inside = false; mouse.down = false;
  $('mpRespawn').classList.add('hidden');
  $('mpLeaveHud').classList.remove('hidden');
  $('mpBoard').classList.remove('hidden');
  updateLockHint();
  updateCamera(0, true);
  computeAimPoint(player.aimPoint);
  showBanner('ONLINE ARENA', 'ARENA ' + (online.room ? online.room.code : '----'), 'incoming small');
  if (flightUnlocked()) showToast('WING FLIGHT READY — HOLD F TO FLY AND SHOOT', 'cyan');
  Sound.click();
  mpSyncViews();
  mpUpdateBoard(online.room);
  updateHud();
}

function mpLeaveRoom() {
  if (online.ws && online.ws.readyState === WebSocket.OPEN && online.room) mpSend({ type: 'mfLeave' });
  online.room = null; online.me = null; online.fighters = [];
  onlineActive = false;
  mpClearViews();
  const resp = $('mpRespawn'); if (resp) resp.classList.add('hidden');
  const lh = $('mpLeaveHud'); if (lh) lh.classList.add('hidden');
  const bd = $('mpBoard'); if (bd) { bd.classList.add('hidden'); bd._sig = ''; }
  renderMpRoom(null);
  mpStatus('You left the arena.');
}

function mpBackToLobby(message) {
  onlineActive = false;
  state = STATE.MENU;
  blurFocus();
  releasePointer();
  clearInputs();
  hideBarrier();
  clearEntities();
  if (player) { disposeMech(player.mech); player = null; }
  mpClearViews();
  hud.classList.add('hidden');
  ui.touchUi.classList.remove('active');
  document.body.classList.remove('playing');
  shell.classList.remove('overdrive');
  const resp = $('mpRespawn'); if (resp) resp.classList.add('hidden');
  const lh = $('mpLeaveHud'); if (lh) lh.classList.add('hidden');
  const bd = $('mpBoard'); if (bd) { bd.classList.add('hidden'); bd._sig = ''; }
  menuEl.classList.add('hidden');
  pauseEl.classList.add('hidden');
  overEl.classList.add('hidden');
  const cz = $('customize'); if (cz) cz.classList.add('hidden');
  customOpen = false;
  const onEl = $('online'); if (onEl) onEl.classList.remove('hidden');
  lobbyOpen = true;
  mpStatus(message || '');
  refreshProfileUi();
  renderMpRoom(online.room || null);
  lastTime = performance.now();
}

function openOnlineLobby() {
  Sound.resume(); Sound.click();
  releasePointer();
  lobbyOpen = true;
  menuEl.classList.add('hidden');
  const cz = $('customize'); if (cz) cz.classList.add('hidden');
  customOpen = false;
  $('online').classList.remove('hidden');
  const nameInput = $('mpName');
  if (nameInput && !nameInput.value) nameInput.value = profileData.name || '';
  mpStatus('');
  refreshProfileUi();
  renderMpRoom(online.room || null);
  if (profileReady()) mpConnect().then(() => { if (!online.room) mpSend({ type: 'mfList' }); }).catch(() => {});
}

function closeOnlineLobby() {
  if (onlineActive) return;
  lobbyOpen = false;
  const onEl = $('online'); if (onEl) onEl.classList.add('hidden');
  menuEl.classList.remove('hidden');
  refreshProfileUi();
  Sound.click();
  lastTime = performance.now();
}

// Step 1 of the online flow: save the pilot profile, then set up the mech before any arena.
function createProfile() {
  const input = $('mpName');
  const name = (input ? input.value : '').trim().replace(/\s+/g, ' ').slice(0, 20);
  if (name.length < 2) { mpStatus('Enter a pilot name with at least 2 letters.'); return; }
  const first = !profileData.created;
  profileData.name = name;
  profileData.created = true;
  if (first) profileData.coins = Math.min(999999, profileData.coins + 100);
  saveProfile();
  try { localStorage.setItem('rba-pilot-name', name); } catch (err) { /* ignore */ }
  mpStatus('');
  Sound.resume(); Sound.click();
  refreshProfileUi();
  openCustomize();
  if (first) showToast('PROFILE CREATED — 100 COIN SIGNING BONUS', 'amber');
  if (lobbyOpen) mpConnect().then(() => { if (!online.room) mpSend({ type: 'mfList' }); }).catch(() => {});
}

function mpPilotName() {
  const name = (profileData.name || '').trim().slice(0, 20) || ('PILOT-' + botData.id);
  return name;
}
// Change the pilot name after the profile exists. It is saved locally and to the cloud save.
function setPilotName(raw) {
  const name = String(raw || '').trim().replace(/\s+/g, ' ').slice(0, 20);
  if (name.length < 2) return false;
  profileData.name = name;
  profileData.created = true;
  saveProfile();
  try { localStorage.setItem('rba-pilot-name', name); } catch (err) { /* ignore */ }
  refreshProfileUi();
  return true;
}
function closeRenameBox() {
  const box = $('mpRenameBox'); if (box) box.classList.add('hidden');
  const toggle = $('mpRenameToggle'); if (toggle) toggle.textContent = 'CHANGE NAME';
  if (lobbyOpen) mpStatus('');
}
function mpLook() {
  return { paint: botData.paint, accent: botData.accent, glow: botData.glow, id: botData.id, parts: playerParts() };
}
function mpUpgrades() { return { hull: upLevel('hull'), dmg: upLevel('dmg'), flight: flightLv() }; }
function mpWeaponLevels() { const out = {}; for (const k of WEAPON_ORDER) out[k] = weaponLevel(k); return out; }
async function mpHostArena() {
  if (!profileReady()) { mpStatus('Create your pilot profile first.'); return; }
  try {
    await mpConnect();
    mpSend({ type: 'mfHost', name: mpPilotName(), weapon: weaponData.selected, look: mpLook(), level: pilotLevel(), upgrades: mpUpgrades(), levels: mpWeaponLevels() });
    mpStatus('Opening an arena…');
  } catch (err) { mpStatus(err.message || 'Could not reach the arena server.'); }
}
async function mpJoinArena(code) {
  if (!profileReady()) { mpStatus('Create your pilot profile first.'); return; }
  const clean = String(code || '').trim().toUpperCase();
  if (clean.length < 4) { mpStatus('Enter the arena code the host shared.'); return; }
  try {
    await mpConnect();
    mpSend({ type: 'mfJoin', code: clean, name: mpPilotName(), weapon: weaponData.selected, look: mpLook(), level: pilotLevel(), upgrades: mpUpgrades(), levels: mpWeaponLevels() });
    mpStatus('Joining ' + clean + '…');
  } catch (err) { mpStatus(err.message || 'Could not reach the arena server.'); }
}

const btnOnline = $('btnOnline');
if (btnOnline) btnOnline.addEventListener('click', openOnlineLobby);
$('mpClose').addEventListener('click', closeOnlineLobby);
$('mpCreate').addEventListener('click', mpHostArena);
$('mpJoin').addEventListener('click', () => mpJoinArena($('mpCode').value));
$('mpCode').addEventListener('keydown', (e) => { if (e.key === 'Enter') mpJoinArena($('mpCode').value); });
$('mpRefresh').addEventListener('click', () => { mpConnect().then(() => mpSend({ type: 'mfList' })).catch((err) => mpStatus(err.message)); });
$('mpStart').addEventListener('click', () => { mpSend({ type: 'mfStart' }); });
$('mpLeave').addEventListener('click', () => { mpLeaveRoom(); });
$('mpLeaveHud').addEventListener('click', () => { mpLeaveRoom(); mpBackToLobby('You left the arena.'); });
$('mpProfileCreate').addEventListener('click', createProfile);
$('mpName').addEventListener('keydown', (e) => { if (e.key === 'Enter') createProfile(); });
$('mpCustomize').addEventListener('click', () => openCustomize());
$('mpRenameToggle').addEventListener('click', () => {
  const box = $('mpRenameBox'), input = $('mpRenameInput'), toggle = $('mpRenameToggle');
  if (!box || !input) return;
  const open = box.classList.toggle('hidden') === false;
  if (toggle) toggle.textContent = open ? 'CANCEL RENAME' : 'CHANGE NAME';
  if (open) { input.value = profileData.name || ''; Sound.resume(); Sound.click(); input.focus(); }
});
$('mpRenameSave').addEventListener('click', () => {
  const input = $('mpRenameInput');
  if (!setPilotName(input ? input.value : '')) { mpStatus('Enter a pilot name with at least 2 letters.'); return; }
  const box = $('mpRenameBox'); if (box) box.classList.add('hidden');
  const toggle = $('mpRenameToggle'); if (toggle) toggle.textContent = 'CHANGE NAME';
  Sound.resume(); Sound.click();
  mpStatus('Pilot name changed to ' + profileData.name + '.');
  showToast('PILOT NAME CHANGED — ' + profileData.name, 'cyan');
});
$('mpRenameCancel').addEventListener('click', () => { closeRenameBox(); Sound.resume(); Sound.click(); });
$('mpRenameInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('mpRenameSave').click(); if (e.key === 'Escape') closeRenameBox(); });
$('mpRestoreToggle').addEventListener('click', () => { const box = $('mpRestoreBox'); if (box) box.classList.toggle('hidden'); Sound.resume(); Sound.click(); });
$('mpRestoreGo').addEventListener('click', () => {
  const raw = ($('mpRestoreCode').value || '').trim();
  const msg = $('mpRestoreMsg');
  if (!/^[A-Za-z0-9-]{8,40}$/.test(raw)) { if (msg) msg.textContent = 'Enter the full save code, like MF-ABCD-EFGH-JKLM.'; return; }
  if (msg) msg.textContent = 'Looking up your save…';
  if (!lookupSave(raw)) { if (msg) msg.textContent = 'Enter the full save code, like MF-ABCD-EFGH-JKLM.'; return; }
});
$('mpRestoreCode').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('mpRestoreGo').click(); });
$('mpSaveCopy').addEventListener('click', async () => {
  const code = ensureSaveCode();
  try { await navigator.clipboard.writeText(code); mpStatus('Save code copied: ' + code); }
  catch (err) { mpStatus('Your save code: ' + code); }
});
$('mpCopy').addEventListener('click', async () => {
  const code = online.room ? online.room.code : $('mpCodeLabel').textContent;
  const url = location.origin + location.pathname + '?room=' + encodeURIComponent(code);
  try { await navigator.clipboard.writeText(url); mpStatus('Invite link copied.'); $('mpCode').value = code; }
  catch (err) { $('mpCode').value = code; mpStatus('Share this arena code: ' + code); }
});
const mpRequestedRoom = new URLSearchParams(location.search).get('room');
if (mpRequestedRoom && $('mpCode')) $('mpCode').value = mpRequestedRoom.toUpperCase().slice(0, 6);
setInterval(() => {
  if (lobbyOpen && !online.room && online.ws && online.ws.readyState === WebSocket.OPEN) mpSend({ type: 'mfList' });
}, 3000);

/* =========================================================
   MAIN LOOP + BOOT
   ========================================================= */
function disableShadows() {
  if (!shadowsOn) return;
  shadowsOn = false;
  sun.castShadow = false;
  renderer.shadowMap.enabled = false;
  // Force shaders to rebuild without the shadow code.
  scene.traverse((o) => {
    if (!o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) m.needsUpdate = true;
  });
}
function frame(now) {
  const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
  lastTime = now;

  if (state === STATE.PLAYING) {
    updatePlaying(dt);
  } else if (state === STATE.OVER) {
    elapsed += dt;
    updateAmbient(dt);
    updateParticles(dt);
    updateCamera(dt, false);
    shake = Math.max(0, shake - dt * 26) * Math.exp(-3.6 * dt);
    hurt = Math.max(0, hurt - dt * 2.9);
    ui.hurtFlash.style.opacity = (hurt * 0.62).toFixed(2);
  }

  if (state === STATE.MENU) {
    if (customOpen) renderPreview(dt);
    perfAcc = 0; perfFrames = 0;
  } else {
    renderer.render(scene, camera);
    // Keep the game smooth only when it is really slow: trade a little resolution
    // below 45 fps, and give it back above 57 fps. A short dip does not change the
    // picture. If it stays slow at the lowest resolution, lower the shadow detail.
    perfAcc += dt; perfFrames++;
    if (perfAcc >= 1.0) {
      const avg = perfAcc / perfFrames; perfAcc = 0; perfFrames = 0;
      const dropAt = touchDevice ? 1 / 50 : 1 / 45;
      const floorAt = touchDevice ? 1 / 42 : 1 / 36;
      if (avg > dropAt && renderScale > RENDER_MIN) {
        renderScale = Math.max(RENDER_MIN, renderScale - (touchDevice ? 0.1 : 0.08)); applyRenderSize(); slowSamples = 0; fastSamples = 0;
      } else if (avg < 1 / 57 && renderScale < 1) {
        if (++fastSamples >= 2) { fastSamples = 0; renderScale = Math.min(1, renderScale + 0.05); applyRenderSize(); }
        slowSamples = 0;
      } else if (avg > floorAt) {
        // Still slow at the lowest resolution: first a smaller shadow map, then no shadows.
        if (++slowSamples >= 3) {
          slowSamples = 0;
          if (sun.shadow.mapSize.x > 1024) {
            sun.shadow.mapSize.set(1024, 1024);
            if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
          } else disableShadows();
        }
      } else slowSamples = 0;
    }
  }
  requestAnimationFrame(frame);
}

function enableTouchMode() {
  if (touchMode) return;
  touchMode = true; document.body.classList.add('touch');
  updateLockHint(); refreshWeaponUi();
  ui.touchUi.classList.toggle('active', state === STATE.PLAYING);
}
// Phones and tablets with no mouse start in touch mode. Any touch also turns it on.
if (window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches) enableTouchMode();
window.addEventListener('touchstart', () => { if (!touchMode) enableTouchMode(); }, { passive: true });

resizeCanvas();
initSoundFromStorage();
ui.menuBest.textContent = padScore(best);
ui.hudBest.textContent = padScore(best);
refreshWeaponUi();
mouse.x = cssW / 2; mouse.y = cssH / 2;
updateLockHint();
requestAnimationFrame(frame);

/* Small test/automation handle. It does not change normal play. */
window.__RBA = {
  snap() {
    return {
      state, wave, score, kills, hp: player ? Math.round(player.hp) : null,
      x: player ? Math.round(player.x * 100) / 100 : null, y: player ? Math.round(player.y * 100) / 100 : null, z: player ? Math.round(player.z * 100) / 100 : null,
      yaw: player ? Math.round(player.yaw * 1000) / 1000 : null,
      bodyYaw: player ? Math.round(player.bodyYaw * 1000) / 1000 : null,
      torsoYaw: player ? Math.round(player.torsoYaw * 1000) / 1000 : null,
      rootY: player && player.mech ? Math.round(player.mech.root.position.y * 1000) / 1000 : null,
      stride: player ? Math.round(player.stride * 1000) / 1000 : null,
      enemies: enemies.length, markers: markers.length, queue: waveQueue.length, pickups: pickups.length,
      bullets: bullets.length, particles: particles.length, combo: combo, dashCd: player ? Math.round(player.dashCd * 100) / 100 : null,
      overdrive: player ? Math.round(player.overdrive * 10) / 10 : null, locked: mouse.locked, touchMode: touchMode,
      sprinting: !!(player && player.sprinting), sprint: player ? Math.round(player.sprint * 100) / 100 : null,
      sprintHold: player ? Math.round(player.sprintHold * 100) / 100 : null, sprintCd: player ? Math.round(player.sprintCd * 10) / 10 : null,
      barrier: player ? Math.round(player.barrier * 10) / 10 : null, barrierCd: player ? Math.round(player.barrierCd * 10) / 10 : null,
      camHeight: Math.round(cam.height * 100) / 100,
      camX: Math.round(cam.pos.x * 100) / 100, camY: Math.round(cam.pos.y * 100) / 100, camZ: Math.round(cam.pos.z * 100) / 100,
      camDirX: Math.round(cam.dir.x * 1000) / 1000, camDirY: Math.round(cam.dir.y * 1000) / 1000, camDirZ: Math.round(cam.dir.z * 1000) / 1000, waveActive: waveActive, intermission: Math.round(intermission * 100) / 100,
      weapon: player ? player.weaponKey : null, weaponLv: player ? weaponLevel(player.weaponKey) : null, blocks: player ? player.blocks || 0 : 0
    };
  },
  weapon() { const key = player && state !== STATE.MENU ? player.weaponKey : weaponData.selected; return { key, level: weaponLevel(key), xp: weaponData.xp[key] || 0, all: Object.assign({}, weaponData.xp), bullets: bullets.filter((b) => b.friendly).map((b) => ({ wkey: b.wkey, r: +b.r.toFixed(2), dmg: +b.dmg.toFixed(1) })) }; },
  custom() { return Object.assign({}, botData, { open: customOpen, palette: playerPalette(), parts: playerParts(), menuUnit: ui.menuUnit ? ui.menuUnit.textContent : '' }); },
  setCustom(k, id) { if (k && id !== undefined && Object.prototype.hasOwnProperty.call(BOT_DEFAULT, k)) { botData[k] = id; saveBot(); updateCustomUi(); if (preview) refreshPreview(); } return Object.assign({}, botData); },
  customize(open) { if (open) openCustomize(); else closeCustomize(); return customOpen; },
  previewRender(dt) { renderPreview(dt === undefined ? 0 : dt); return preview ? { w: preview.w, h: preview.h, yaw: Math.round(preview.yaw * 100) / 100 } : null; },
  equip(k) { if (state === STATE.PLAYING) equipWeapon(k); else selectWeapon(k); return this.weapon(); },
  pilot() { return { level: pilotLevel(), xp: pilotData.xp, maxHp: pilotMaxHp(), dmgMul: +pilotDmgMul().toFixed(2), hp: player ? Math.round(player.hp) : null, max: player ? player.maxHp : null }; },
  profile() { return { name: profileData.name, created: profileData.created, ready: profileReady(), coins: profileData.coins, up: Object.assign({}, profileData.up), level: pilotLevel(), xp: pilotData.xp, maxHp: pilotMaxHp(), dmgMul: +pilotDmgMul().toFixed(2), barrierCd: barrierCooldown() }; },
  grantCoins(n) { addCoins(n); return profileData.coins; },
  save() { return { code: ensureSaveCode(), stamp: saveStamp, cloud: !!(online.ws && online.ws.readyState === WebSocket.OPEN), data: collectSave() }; },
  pushSave() { return pushSaveNow(); },
  restoreSave(code) { return lookupSave(code); },
  upgrade(key) { buyUpgrade(key); return Object.assign({}, profileData.up); },
  resetProfile() {
    profileData.name = ''; profileData.created = false; profileData.coins = 0; profileData.up = { hull: 0, dmg: 0, barrier: 0 };
    try { localStorage.removeItem('rba-profile'); localStorage.removeItem('rba-pilot-name'); } catch (err) { /* ignore */ }
    refreshProfileUi();
    return this.profile();
  },
  setPilotXp(n) {
    pilotData.xp = Math.max(0, Math.min(PILOT_XP_STEP * PILOT_MAX, n | 0)); savePilot(); refreshWeaponUi();
    if (player) { const mh = pilotMaxHp(); player.hp = Math.min(mh, Math.max(1, player.hp + mh - player.maxHp)); player.maxHp = mh; }
    return pilotLevel();
  },
  setXp(key, n) { if (WEAPONS[key]) { weaponData.xp[key] = Math.max(0, n | 0); saveWeapons(); refreshWeaponUi(); } return weaponLevel(key); },
  stats(key, lv) { const s = weaponStats(key, lv || weaponLevel(key)); return { key, lv: s.lv, dmg: +s.dmg.toFixed(2), interval: +s.interval.toFixed(3), pellets: s.pellets, splash: s.splash ? +s.splash.toFixed(1) : undefined, splashR: s.splashR ? +s.splashR.toFixed(2) : undefined, range: s.range ? +s.range.toFixed(2) : undefined, arcHalf: s.arcHalf ? +s.arcHalf.toFixed(2) : undefined, spinRate: s.spinRate ? +s.spinRate.toFixed(2) : undefined, pierce: s.laserPierce !== undefined ? s.laserPierce : s.pierceCount }; },
  start: startGame, menu: backToMenu, pause: setPaused,
  mp() {
    return {
      active: onlineActive, lobby: lobbyOpen, selfId: online.selfId, room: online.room ? online.room.code : null,
      phase: online.room ? online.room.phase : null, fighters: online.fighters.length, views: mpViews.size,
      hp: player ? Math.round(player.hp) : null, dead: !!(player && player.dead), score: kills,
      connected: !!(online.ws && online.ws.readyState === WebSocket.OPEN),
    };
  },
  mpLook: () => mpLook(), mpLeaveRoom: () => { mpLeaveRoom(); mpBackToLobby('You left the arena.'); },
  step(frames, dt) {
    const d = dt || 1 / 60;
    for (let i = 0; i < (frames || 1); i++) { if (state === STATE.PLAYING) updatePlaying(d); }
    renderer.render(scene, camera);
    return this.snap();
  },
  render() { renderer.render(scene, camera); return this.snap(); },

  info() { renderer.render(scene, camera); return { calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geos: renderer.info.memory.geometries, tex: renderer.info.memory.textures, scale: Math.round(renderScale * 100) / 100 }; },
  city() { return { beacons: cityBeacons.length, signs: holoFlicker.length, traffic: skyCraft.length, fog: '#' + scene.fog.color.getHexString() }; },
  key(code, down) { keys[code] = !!down; return !!keys[code]; },
  fly() { return { y: player ? +player.y.toFixed(2) : 0, vy: player ? +player.vy.toFixed(2) : 0, fuel: player ? +player.flyFuel.toFixed(3) : 0, flying: !!(player && player.flying), unlocked: flightUnlocked(), alt: flightMaxAlt(), burn: flightBurn(), wings: botData.wings, lv: flightLv() }; },
  clearWave() { for (const e of enemies.slice()) killEnemy(e); for (const m of markers.slice()) removeMarker(m); waveQueue = []; },
  hurt(n) { if (player) { player.invuln = 0; player.dashT = 0; damagePlayer(n); } },
  setYaw(y) { if (player) player.yaw = y; },
  drop(type, forward) { if (player) spawnPickup(player.x + Math.sin(player.yaw) * (forward || 3), player.z + Math.cos(player.yaw) * (forward || 3), type); },
  addEnemy(type, dist, wn) {
    if (!player) return false;
    const d = dist || 6;
    const lim = ARENA_R * 0.82;
    const e = makeEnemy(type || 'gunner', clamp(player.x + Math.sin(player.yaw) * d, -lim, lim), clamp(player.z + Math.cos(player.yaw) * d, -lim, lim), wn || Math.max(1, wave));
    enemies.push(e); return true;
  },
  foes() { return enemies.map((e) => ({ type: e.type, hp: Math.round(e.hp), max: Math.round(e.maxHp), x: +e.x.toFixed(1), z: +e.z.toFixed(1), w: e.weaponKey, lv: e.weaponLv, cover: +e.coverT.toFixed(1), sees: hasLOS(e.x, e.z, player ? player.x : 0, player ? player.z : 0) })); },
  covers() { return COVERS.map((c) => ({ x: c.x, z: c.z, w: c.w, d: c.d, h: c.h, kind: c.kind })); },
  hurtFoe(i, dmg) { const e = enemies[i]; if (!e) return null; hitEnemy(e, { x: e.x, y: e.centerY, z: e.z, vx: 0.05, vy: 0, vz: 0.05, dmg }); return { hp: Math.round(e.hp), cover: +e.coverT.toFixed(1), cx: Math.round(e.coverX), cz: Math.round(e.coverZ) }; },
  los(ax, az, bx, bz) { return hasLOS(ax, az, bx, bz); },
  incoming(dmg, ang, kind) {
    if (!player) return false;
    // ang 0 = from straight ahead, PI = from behind, +ang = to the right.
    const a = player.yaw + (ang || 0), sx = player.x + Math.sin(a) * 6, sz = player.z + Math.cos(a) * 6;
    const tx = player.x - sx, tz = player.z - sz, d = Math.hypot(tx, tz), sp = 20;
    spawnBullet(sx, 1.75, sz, tx / d * sp, 0, tz / d * sp, { life: 1.2, r: 0.28, dmg: dmg || 5, friendly: false, wkey: kind || 'pulse', rocket: kind === 'rocket', splash: kind === 'rocket' ? 20 : 0, splashR: 3.0 });
    return true;
  },
  tp(x, z) { if (player) { player.x = x; player.z = z; player.velX = 0; player.velZ = 0; resolveCover(player, player.r * 0.68 + 0.3); clampToArena(player, player.r * 0.68 + 0.35); updateCamera(0, true); } return this.snap(); },
  fx() { return { beams: beams.length, bullets: bullets.length, rockets: bullets.filter((b) => b.rocket).length, list: bullets.map((b) => [b.wkey, +b.x.toFixed(1), +b.y.toFixed(1), +b.z.toFixed(1), +b.vx.toFixed(1), +b.vy.toFixed(1), +b.vz.toFixed(1)]) }; },
  aim() {
    if (!player || !player.mech) return null;
    const m = player.mech, p = player;
    const out = { aimPoint: p.aimPoint.toArray().map((v) => +v.toFixed(2)), arms: [] };
    for (const arm of m.arms) {
      const mz = arm.muzzle; if (!mz) continue;
      mz.getWorldPosition(_v1); muzzleDir(mz, _v2);
      out.arms.push({ pos: _v1.toArray().map((v) => +v.toFixed(2)), dir: _v2.toArray().map((v) => +v.toFixed(3)) });
    }
    const b = bullets.filter((x) => x.friendly).slice(-1)[0];
    if (b) { const sp = Math.hypot(b.vx, b.vy, b.vz) || 1; out.lastBullet = { wkey: b.wkey, dir: [+(b.vx / sp).toFixed(3), +(b.vy / sp).toFixed(3), +(b.vz / sp).toFixed(3)] }; }
    return out;
  },
  dbg() { return beams.map((b) => ({ kind: b.kind, life: +b.life.toFixed(3), parent: !!b.mesh.parent, pos: b.mesh.position.toArray().map((v) => +v.toFixed(2)), scl: b.mesh.scale.toArray().map((v) => +v.toFixed(2)), quat: b.mesh.quaternion.toArray().map((v) => +v.toFixed(2)), vis: b.mesh.visible, col: b.mat.color.getHexString(), op: +b.mat.opacity.toFixed(2) })); },
};

// Load the cloud save (profile, bot look, upgrades) on startup, even when the
// player only plays solo. If the cloud copy is new, it replaces the local one.
if (hadStoredSaveCode || lobbySaveSeed || hasLocalData()) mpConnect().catch(() => { /* offline: local save stays */ });

