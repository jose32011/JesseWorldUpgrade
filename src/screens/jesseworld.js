import icons from '../icons.js';
import {MODES} from '../profile-data.js';
import {readWorldLaunch} from '../world-launch.js';

// JesseWorld is the shared open world. It lives in public/world and the lobby
// hands it the chosen trainer, mode and room in the link. bridge.js in that
// folder makes the game load that trainer's database profile (character, save
// and Pokémon) and keeps the old in-game character and lobby screens hidden.
const SOLO_KEY = 'jesse-games-solo-v1';

export default function jesseworldScreen(ctx) {
  const trainer = ctx.active();
  if (!trainer) {
    return {
      html: `
        <section class="panel">
          <div class="empty-state">
            <p style="margin:0 0 12px">Create a trainer before you enter JesseWorld.</p>
            <button class="btn primary" type="button" data-route="create">${icons.plus} Create a trainer</button>
          </div>
        </section>`,
      mount() {},
    };
  }

  let session = null;
  try {
    session = JSON.parse(localStorage.getItem(SOLO_KEY) || 'null');
  } catch {
    session = null;
  }
  const launch = readWorldLaunch();
  // JesseWorld is a shared multiplayer world. Open the shared world by default;
  // only the lobby's single player setup asks for a private solo world.
  const shared = launch?.shared !== false;

  const name = trainer.name;
  const modeKey = session && Object.hasOwn(MODES, session.mode) ? session.mode : 'adventure';
  const modeLabel = MODES[modeKey].label;
  const roomName = typeof launch?.roomName === 'string' && launch.roomName.trim() ? launch.roomName.trim() : 'Shared world';
  const world = shared
    ? roomName
    : (typeof session?.worldName === 'string' && session.worldName.trim() ? session.worldName.trim() : 'Monster Island');

  const params = new URLSearchParams({
    lobby: '1',
    id: trainer.id,
    name,
    look: JSON.stringify(trainer.look),
    creative: modeKey === 'creative' ? '1' : '0',
    shared: shared ? '1' : '0',
    world,
    v: '3',
  });
  if (shared && launch?.roomId) params.set('room', String(launch.roomId));
  const src = `/world/index.html?${params.toString()}`;

  let frame = null;

  return {
    html: `
      <div class="hz-shell">
        <header class="hz-bar">
          <span class="ball small" aria-hidden="true"></span>
          <div class="hz-title">
            <b>JesseWorld</b>
            <small>${shared ? 'Shared world · trainer room' : 'Solo world'}</small>
          </div>
          <div class="hz-meta">
            <span class="hz-chip"><b>${ctx.esc(name)}</b><small>Trainer</small></span>
            <span class="hz-chip hz-world"><b>${ctx.esc(world)}</b><small>${shared ? 'Room' : 'World'}</small></span>
            <span class="hz-chip hz-world"><b>${ctx.esc(modeLabel)}</b><small>Mode</small></span>
          </div>
          <div class="hz-actions">
            <button class="btn small ghost" type="button" id="jw-reload">${icons.refresh} Restart view</button>
            <button class="btn small primary" type="button" data-route="games">${icons.dice} Games</button>
          </div>
        </header>
        <div class="hz-stage">
          <p class="hz-loading" id="jw-loading"><span class="ball small spin" aria-hidden="true"></span> ${shared ? 'Joining the shared world…' : 'Opening your world…'}</p>
          <iframe id="jw-frame" class="hz-frame" src="${ctx.esc(src)}" title="JesseWorld" allow="gamepad; fullscreen; autoplay" allowfullscreen></iframe>
        </div>
      </div>
    `,

    mount(root) {
      frame = root.querySelector('#jw-frame');
      const loading = root.querySelector('#jw-loading');
      if (!frame) return;

      frame.addEventListener('load', () => loading?.classList.add('is-hidden'));

      root.querySelector('#jw-reload')?.addEventListener('click', () => {
        loading?.classList.remove('is-hidden');
        frame.src = `${src}&restart=${Date.now()}`;
        ctx.toast('JesseWorld view restarted.');
      });
    },

    destroy() {
      // Ask the game to save before the frame goes away.
      try {
        frame?.contentDocument?.getElementById('save')?.click();
      } catch {}
      frame = null;
    },
  };
}
