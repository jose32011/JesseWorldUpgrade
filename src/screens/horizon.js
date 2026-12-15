import icons from '../icons.js';
import {MODES} from '../profile-data.js';
import {MODE_LABELS, readChoice} from '../games-data.js';

// The Horizon world is a separate game bundle in public/horizon. The lobby
// fills this screen with it and passes the chosen play mode in the link.
// Solo is the offline adventure. Online is the open rooms on /horizon.
const SOLO_KEY = 'jesse-games-solo-v1';

export default function horizonScreen(ctx) {
  const trainer = ctx.active();
  let session = null;
  try {
    session = JSON.parse(localStorage.getItem(SOLO_KEY) || 'null');
  } catch {
    session = null;
  }
  const choice = readChoice();
  const choiceMode = choice?.gameId === 'horizon' ? choice.mode : null;

  const name = trainer?.name || session?.name || 'Tracker';
  const soloMode = session && Object.hasOwn(MODES, session.mode) ? session.mode : null;
  const play = choiceMode || (soloMode ? 'solo' : null);
  const mode = soloMode ? MODES[soloMode] : null;
  const world = typeof session?.worldName === 'string' && session.worldName.trim()
    ? session.worldName.trim()
    : 'Horizon islands';

  // The version keeps a browser from reusing an older copy of the game files.
  const params = new URLSearchParams({name, v: '15'});
  if (soloMode) params.set('mode', soloMode);
  if (play) params.set('play', play);
  // Solo play keeps the game offline. Multiplayer uses the open rooms on /horizon.
  if (play === 'solo') params.set('mp', 'off');
  params.set('world', world);
  const src = `/horizon/index.html?${params.toString()}`;

  return {
    html: `
      <div class="hz-shell">
        <header class="hz-bar">
          <span class="ball small" aria-hidden="true"></span>
          <div class="hz-title">
            <b>Pokémon Horizon</b>
            <small>${ctx.esc(trainer ? 'Rising Volt Tacklers' : 'Create a trainer in the lobby')}</small>
          </div>
          <div class="hz-meta">
            <span class="hz-chip"><b>${ctx.esc(name)}</b><small>Trainer</small></span>
            <span class="hz-chip hz-world"><b>${ctx.esc(world)}</b><small>World</small></span>
            ${play ? `<span class="hz-chip hz-world"><b>${ctx.esc(MODE_LABELS[play])}</b><small>Mode</small></span>` : mode ? `<span class="hz-chip hz-world"><b>${ctx.esc(mode.label)}</b><small>Mode</small></span>` : ''}
          </div>
          <div class="hz-actions">
            <button class="btn small ghost" type="button" id="hz-reload">${icons.refresh} Restart view</button>
            <button class="btn small primary" type="button" data-route="games">${icons.dice} Games</button>
          </div>
        </header>
        <div class="hz-stage">
          <p class="hz-loading" id="hz-loading"><span class="ball small spin" aria-hidden="true"></span> Boarding the Brave Olivine…</p>
          <iframe id="hz-frame" class="hz-frame" src="${ctx.esc(src)}" title="Pokémon Horizon" allow="gamepad; fullscreen; autoplay" allowfullscreen></iframe>
        </div>
      </div>
    `,

    mount(root) {
      const frame = root.querySelector('#hz-frame');
      const loading = root.querySelector('#hz-loading');
      if (!frame) return;

      // The Horizon lobby picks a character. The lobby keeps the same trainer.
      const onCharacter = event => {
        if (event.origin !== location.origin) return;
        if (event.data?.type !== 'jesse-horizon-character') return;
        const id = String(event.data.id || '');
        if (!id) return;
        ctx.setActiveTrainer(id);
        ctx.syncChrome();
        const picked = ctx.active();
        const chip = root.querySelector('.hz-chip b');
        if (picked && chip) chip.textContent = picked.name;
        ctx.toast(`${picked?.name || 'Character'} is now your character.`);
      };
      window.addEventListener('message', onCharacter);
      this.destroy = () => window.removeEventListener('message', onCharacter);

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
