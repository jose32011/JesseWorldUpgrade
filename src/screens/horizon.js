import icons from '../icons.js';
import {MODES} from '../profile-data.js';
import {MODE_LABELS, readChoice} from '../games-data.js';
import {readHorizonCharacter, saveHorizonCharacter} from '../horizon-characters.js';

// The Horizon world is a separate game bundle in public/horizon. The lobby
// fills this screen with it and passes the chosen Horizon character, room and
// play mode in the link. The game opens straight into play, so its own title
// lobby does not show.
const SOLO_KEY = 'jesse-games-solo-v1';

export default function horizonScreen(ctx) {
  const trainer = ctx.active();

  // The game never starts before character creation. Without a lobby trainer
  // the player goes back to the character step first.
  if (!trainer) {
    return {
      html: `
        <header class="screen-head">
          <span class="kicker">${icons.world} Pokémon Horizon</span>
          <h1>Pokémon Horizon</h1>
          <p class="lead">Create a trainer first. Then pick Pokémon Horizon in the Games menu and choose a Horizon character.</p>
        </header>
        <div class="empty-state">
          <p style="margin:0 0 12px">The game starts after character creation.</p>
          <button class="btn primary" type="button" data-route="create">${icons.plus} Create a trainer</button>
          <button class="btn ghost" type="button" data-route="games" style="margin-left:8px">${icons.dice} Games</button>
        </div>`,
      mount() {},
    };
  }

  let session = null;
  try {
    session = JSON.parse(localStorage.getItem(SOLO_KEY) || 'null');
  } catch {
    session = null;
  }
  const choice = readChoice();
  const choiceMode = choice?.gameId === 'horizon' ? choice.mode : null;

  const character = saveHorizonCharacter(readHorizonCharacter().id);
  const soloMode = session && Object.hasOwn(MODES, session.mode) ? session.mode : null;
  const play = choiceMode || (soloMode ? 'solo' : 'online');
  const mode = soloMode ? MODES[soloMode] : null;
  const world = typeof session?.worldName === 'string' && session.worldName.trim()
    ? session.worldName.trim()
    : 'Horizon islands';
  let room = '';
  try {
    room = (localStorage.getItem('horizon-room') || '').replace(/[^a-z0-9-]/gi, '').toLowerCase().slice(0, 24);
  } catch {}

  // The version keeps a browser from reusing an older copy of the game files.
  const params = new URLSearchParams({
    name: character.name,
    v: '33',
    character: character.id,
    play,
    autostart: '1',
    world,
  });
  if (room) params.set('room', room);
  if (soloMode) params.set('mode', soloMode);
  // Solo play keeps the game offline. Multiplayer uses the open rooms on /horizon.
  if (play === 'solo') params.set('mp', 'off');
  const src = `/horizon/index.html?${params.toString()}`;

  return {
    html: `
      <div class="hz-shell">
        <header class="hz-bar">
          <span class="ball small" aria-hidden="true"></span>
          <div class="hz-title">
            <b>Pokémon Horizon</b>
            <small>Rising Volt Tacklers</small>
          </div>
          <div class="hz-meta">
            <span class="hz-chip"><b>${ctx.esc(character.name)}</b><small>Character</small></span>
            <span class="hz-chip hz-world"><b>${ctx.esc(world)}</b><small>World</small></span>
            <span class="hz-chip hz-world"><b>${ctx.esc(play === 'solo' ? MODE_LABELS.solo : MODE_LABELS.online)}</b><small>Mode</small></span>
            ${mode ? `<span class="hz-chip hz-world"><b>${ctx.esc(mode.label)}</b><small>Adventure</small></span>` : ''}
          </div>
          <div class="hz-actions">
            <button class="btn small ghost" type="button" id="hz-reload">${icons.refresh} Restart view</button>
            <button class="btn small primary" type="button" data-route="games">${icons.dice} Games</button>
          </div>
        </header>
        <div class="hz-stage">
          <p class="hz-loading" id="hz-loading"><span class="ball small spin" aria-hidden="true"></span> Boarding the Brave Olivine…</p>
          <iframe id="hz-frame" class="hz-frame" src="${ctx.esc(src)}" title="Pokémon Horizon" allow="gamepad; fullscreen; autoplay; pointer-lock" allowfullscreen></iframe>
        </div>
      </div>
    `,

    mount(root) {
      const frame = root.querySelector('#hz-frame');
      const loading = root.querySelector('#hz-loading');
      if (!frame) return;

      frame.addEventListener('load', () => loading?.classList.add('is-hidden'));

      // A restart reloads the game view. The game keeps its own save.
      root.querySelector('#hz-reload')?.addEventListener('click', () => {
        loading?.classList.remove('is-hidden');
        frame.src = `${src}&restart=${Date.now()}`;
        ctx.toast('Horizon view restarted.');
      });
    },
  };
}
