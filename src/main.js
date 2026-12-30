import icons from './icons.js';
import {initials} from './profile-data.js';
import {listTrainers, activeTrainer, saveTrainer, removeTrainer, setActiveTrainer, loadTrainers, trainersError} from './store.js';
import homeScreen from './screens/home.js';
import createScreen from './screens/create.js';
import gamesScreen from './screens/games.js';
import soloScreen from './screens/solo.js';
import onlineScreen from './screens/online.js';
import chessScreen from './screens/chess.js';
import pokechessScreen from './screens/pokechess.js';
import unoScreen from './screens/uno.js';
import snakesScreen from './screens/snakes.js';
import monopolyScreen from './screens/monopoly.js';
import yugiohScreen from './screens/yugioh.js';
import racingScreen from './screens/racing.js';
import horizonScreen from './screens/horizon.js';
import mechfallScreen from './screens/mechfall.js';
import jesseworldScreen from './screens/jesseworld.js';
import accessDeniedScreen from './screens/accessdenied.js';

const ROUTES = {home: homeScreen, create: createScreen, games: gamesScreen, solo: soloScreen, online: onlineScreen, chess: chessScreen, pokechess: pokechessScreen, uno: unoScreen, snakes: snakesScreen, monopoly: monopolyScreen, yugioh: yugiohScreen, racing: racingScreen, horizon: horizonScreen, mechfall: mechfallScreen, jesseworld: jesseworldScreen, 'access-denied': accessDeniedScreen};
const NAV = [
  {route: 'home', label: 'Lobby', icon: 'home'},
  {route: 'games', label: 'Games', icon: 'dice'},
  {route: 'create', label: 'Trainer', icon: 'trainer'},
  {route: 'solo', label: 'Solo', icon: 'solo'},
  {route: 'online', label: 'Online', icon: 'online'},
];

const app = document.querySelector('#app');
const toastEl = document.querySelector('#toast');

app.innerHTML = `
  <header class="topbar">
    <a class="brand" href="#/home" aria-label="Jesse Games lobby">
      <span class="ball" aria-hidden="true"></span>
      <span>
        <span class="brand-name">Jesse <span>Games</span></span>
        <span class="brand-sub">Trainer lobby</span>
      </span>
    </a>
    <div class="topbar-right">
      <nav class="nav" aria-label="Main"></nav>
      <button class="player-chip" type="button" data-route="create"></button>
    </div>
  </header>
  <main id="view" class="screen" tabindex="-1"></main>
  <nav class="dock" aria-label="Main"></nav>
`;

const view = document.querySelector('#view');
const nav = document.querySelector('.nav');
const dock = document.querySelector('.dock');
const chip = document.querySelector('.player-chip');

export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]));
}

let toastTimer = null;
export function toast(text) {
  toastEl.textContent = text;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3600);
}

let route = 'home';
let screen = null;
let renderTicket = 0;
let loadErrorShown = false;

const ctx = {
  icons,
  esc,
  toast,
  go(name) {
    if (location.hash === `#/${name}`) render();
    else location.hash = `#/${name}`;
  },
  refresh: () => render(),
  syncChrome: () => paintChrome(),
  active: () => activeTrainer(),
  trainers: () => listTrainers(),
  saveTrainer,
  removeTrainer,
  setActiveTrainer,
};

function parseRoute() {
  const name = (location.hash.replace(/^#\/?/, '') || 'home').split('?')[0];
  return ROUTES[name] ? name : 'home';
}

function paintChrome() {
  const trainer = activeTrainer();
  nav.innerHTML = NAV.map(item => `<button type="button" data-route="${item.route}"${item.route === route ? ' aria-current="page"' : ''}>${esc(item.label)}</button>`).join('');
  dock.innerHTML = NAV.map(item => `<button type="button" data-route="${item.route}"${item.route === route ? ' aria-current="page"' : ''}>${icons[item.icon]}<span>${esc(item.label)}</span></button>`).join('');
  chip.innerHTML = trainer
    ? `<span class="avatar-dot" aria-hidden="true">${esc(initials(trainer.name))}</span><span class="chip-name">${esc(trainer.name)}</span>`
    : `<span class="avatar-dot" aria-hidden="true">+</span><span class="chip-name">New trainer</span>`;
  chip.setAttribute('aria-label', trainer ? `Current trainer ${trainer.name}. Open character creation.` : 'Create a trainer');
}

async function render() {
  const ticket = ++renderTicket;
  const nextRoute = parseRoute();
  // The access-restricted page must not call the profile API while blocked,
  // or a 403 would send it to itself again.
  if (nextRoute !== 'access-denied') {
    // Trainers, characters, saves and Pokémon come from the JesseWorld database.
    await loadTrainers();
    if (ticket !== renderTicket) return;
    if (trainersError()) {
      if (!loadErrorShown) { loadErrorShown = true; toast('Could not load JesseWorld players: ' + trainersError()); }
    } else loadErrorShown = false;
  }
  if (ticket !== renderTicket) return;
  route = nextRoute;
  // The full-screen games hide the lobby header and the phone dock.
  document.body.dataset.screen = route;
  screen?.destroy?.();
  screen = null;
  view.innerHTML = '';
  const next = ROUTES[route](ctx);
  view.innerHTML = next.html;
  screen = next;
  next.mount?.(view);
  paintChrome();
  window.scrollTo(0, 0);
}

// One click handler covers the header, the dock and any data-route button.
document.addEventListener('click', event => {
  const target = event.target.closest('[data-route]');
  if (!target) return;
  ctx.go(target.dataset.route);
});

window.addEventListener('hashchange', render);
window.addEventListener('beforeunload', () => screen?.destroy?.());

// The server sends a blocked network to /access-denied, like JesseWorld.
if (location.pathname.replace(/\/+$/, '') === '/access-denied') history.replaceState(null, '', '/#/access-denied');
if (!location.hash) location.hash = '#/home';
render();
