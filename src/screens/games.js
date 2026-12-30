import icons from '../icons.js';
import {GAME_GROUPS, gameById, readChoice, saveChoice} from '../games-data.js';
import {setWorldLaunch} from '../world-launch.js';
import {initials} from '../profile-data.js';
import {flowSteps} from '../steps.js';
import {createLobby} from '../multiplayer.js';
import {
  HORIZON_COLORS, HORIZON_CUSTOM_ID, HORIZON_FLAGS, HORIZON_HATS, HORIZON_OUTFITS,
  DEFAULT_CUSTOM_STYLE, cleanHorizonCustom, readHorizonCustom,
  saveHorizonCharacter, saveHorizonCustom,
} from '../horizon-characters.js';

// The game menu is the multiplayer entry flow:
//   1. Select game  2. Select character  3. Host a table or select an open game to join.
// Pokémon Horizon uses the same flow. Its character step lists Horizon trainers.
const OWN_SCREENS = ['chess', 'pokechess', 'uno', 'snakes', 'monopoly', 'yugioh', 'racing', 'horizon'];
const SHARED_WORLD = ['jesse-craft'];
const MAX_SEATS = {uno: 2, snakes: 2, yugioh: 2, monopoly: 8};
const DEFAULT_LOOK = {avatar: 'charcoal', avatarHair: 'curly', avatarCap: 'none', outfitTop: '#ffffff', outfitBottom: '#ffffff'};

// A small 2D preview of the Horizon trainer style. The game draws the real
// 3D model from the same fields.
function horizonPreviewSvg(style) {
  const s = {...DEFAULT_CUSTOM_STYLE, ...style};
  const skin = s.skin, hair = s.hair, top = s.top, shirt = s.shirt, pants = s.pants, shoe = s.shoe, accent = s.accent;
  const hatColor = s.hatColor || accent;
  const longHair = s.hairLong ? `<rect x="34" y="34" width="12" height="36" rx="6" fill="${hair}"/><rect x="74" y="34" width="12" height="36" rx="6" fill="${hair}"/>` : '';
  const glasses = s.glasses ? `<g fill="none" stroke="#2a2c30" stroke-width="2.4"><rect x="46" y="32" width="12" height="9" rx="2"/><rect x="62" y="32" width="12" height="9" rx="2"/><path d="M58 36h4"/></g>` : '';
  const eyes = s.glasses ? '' : `<circle cx="52" cy="36" r="1.9" fill="#2a2430"/><circle cx="68" cy="36" r="1.9" fill="#2a2430"/>`;
  let hat = '';
  if (s.hat === 'cap') hat = `<path d="M40 26 Q60 6 80 26 Z" fill="${hatColor}"/><rect x="76" y="24" width="22" height="6" rx="3" fill="${hatColor}"/><circle cx="60" cy="15" r="3" fill="${accent}"/>`;
  else if (s.hat === 'brim') hat = `<rect x="34" y="22" width="52" height="7" rx="3.5" fill="${hatColor}"/><path d="M48 22 Q60 4 72 22 Z" fill="${hatColor}"/><rect x="48" y="18" width="24" height="5" fill="${accent}"/>`;
  else if (s.hat === 'bucket') hat = `<path d="M48 8 Q60 4 72 8 L74 24 H46 Z" fill="${hatColor}"/><rect x="36" y="22" width="48" height="6" rx="3" fill="${hatColor}"/>`;
  else if (s.hat === 'straw') hat = `<ellipse cx="60" cy="24" rx="30" ry="6" fill="${hatColor}"/><path d="M48 23 Q60 5 72 23 Z" fill="${hatColor}"/><rect x="48" y="19" width="24" height="4" fill="${accent}"/>`;
  else if (s.hat === 'headband') hat = `<rect x="40" y="22" width="40" height="7" rx="3" fill="${hatColor}"/><rect x="78" y="24" width="12" height="4" rx="2" fill="${hatColor}"/><rect x="84" y="27" width="10" height="4" rx="2" fill="${hatColor}"/>`;
  else if (s.hat === 'beanie') hat = `<path d="M40 28 Q40 6 60 6 Q80 6 80 28 Z" fill="${hatColor}"/><rect x="40" y="24" width="40" height="7" rx="3" fill="${accent}"/>`;
  const sleeves = s.outfit === 'tee'
    ? `<rect x="22" y="52" width="13" height="22" rx="6" fill="${top}"/><rect x="22" y="74" width="13" height="24" rx="6" fill="${skin}"/><rect x="85" y="52" width="13" height="22" rx="6" fill="${top}"/><rect x="85" y="74" width="13" height="24" rx="6" fill="${skin}"/>`
    : `<rect x="22" y="52" width="13" height="46" rx="6" fill="${top}"/><rect x="85" y="52" width="13" height="46" rx="6" fill="${top}"/>`;
  const handColor = s.gloves ? (s.glovesColor || '#20252c') : skin;
  const hands = `<circle cx="28.5" cy="101" r="6" fill="${handColor}"/><circle cx="91.5" cy="101" r="6" fill="${handColor}"/>`;
  const lowerLegs = s.shorts ? skin : pants;
  const longCoat = s.outfit === 'coat' || s.outfit === 'robe' ? `<rect x="34" y="88" width="52" height="18" rx="5" fill="${top}"/>` : '';
  const openFront = s.outfit === 'jacket' || s.outfit === 'coat' || s.outfit === 'hoodie';
  const vest = s.outfit === 'vest';
  const chest = `
    <rect x="36" y="48" width="48" height="48" rx="10" fill="${vest ? shirt : top}"/>
    ${vest ? `<rect x="36" y="48" width="12" height="48" rx="5" fill="${top}"/><rect x="72" y="48" width="12" height="48" rx="5" fill="${top}"/>` : ''}
    <rect x="51" y="48" width="18" height="30" fill="${shirt}"/>
    ${openFront ? `<rect x="49" y="48" width="3" height="44" fill="${accent}"/><rect x="68" y="48" width="3" height="44" fill="${accent}"/>` : ''}
    ${s.sash ? `<path d="M36 56 L84 78 L84 88 L36 66 Z" fill="${accent}"/>` : ''}
    ${s.belt ? `<rect x="36" y="86" width="48" height="7" fill="${shoe}"/>` : ''}
    ${s.pendant ? `<circle cx="60" cy="62" r="4" fill="#9ff4ff" stroke="#2e2620" stroke-width="1.5"/>` : ''}`;
  const packColor = s.packColor || '#c58b3f';
  const backpack = s.backpack ? `<rect x="26" y="50" width="9" height="38" rx="4" fill="${packColor}"/><rect x="85" y="50" width="9" height="38" rx="4" fill="${packColor}"/>` : '';
  const satchel = s.satchel ? `<rect x="24" y="82" width="18" height="16" rx="4" fill="${accent}"/>` : '';
  return `<svg viewBox="0 0 120 160" role="img" aria-label="Trainer preview">
    <ellipse cx="60" cy="152" rx="30" ry="6" fill="rgba(0,0,0,.28)"/>
    ${backpack}
    ${longHair}
    <rect x="45" y="92" width="13" height="28" rx="5" fill="${pants}"/>
    <rect x="62" y="92" width="13" height="28" rx="5" fill="${pants}"/>
    <rect x="45" y="116" width="13" height="12" fill="${lowerLegs}"/>
    <rect x="62" y="116" width="13" height="12" fill="${lowerLegs}"/>
    <rect x="43" y="126" width="17" height="12" rx="5" fill="${shoe}"/>
    <rect x="60" y="126" width="17" height="12" rx="5" fill="${shoe}"/>
    ${longCoat}
    ${chest}
    <rect x="55" y="42" width="10" height="9" fill="${skin}"/>
    <circle cx="60" cy="32" r="19" fill="${skin}"/>
    <path d="M41 31 Q42 11 60 11 Q78 11 79 31 Q72 22 60 22 Q48 22 41 31 Z" fill="${hair}"/>
    ${eyes}
    ${glasses}
    ${hat}
    ${sleeves}
    ${hands}
    ${satchel}
  </svg>`;
}

export default function gamesScreen(ctx) {
  const choice = readChoice();
  let selectedId = choice?.gameId || null;
  let playerId = ctx.active()?.id || null;
  let horizonCharId = HORIZON_CUSTOM_ID;
  let horizonDraft = null;
  let step = 1;
  let alive = true;
  let lobby = null;
  let joinKey = null;
  let firstPaint = true;

  const lookOf = trainer => trainer.look?.avatar === 'trail' ? 'Red Trail Adventurer' : 'Charcoal Adventurer';

  const card = game => `
    <button class="game-card" type="button" data-game="${game.id}" aria-pressed="false" style="--accent:${game.accent}">
      <span class="game-ico" aria-hidden="true">${icons[game.icon] || icons.play}</span>
      <span class="game-badges">
        <span class="badge">${ctx.esc(game.tag)}</span>
        <span class="badge">${game.max > 1 ? `1–${game.max} players` : '1 player'}</span>
      </span>
      <h3>${ctx.esc(game.name)}</h3>
      <p>${ctx.esc(game.blurb)}</p>
      <span class="go">${game.id === 'mechfall' ? 'Open Mechfall' : 'Host or join'} ${icons.arrow}</span>
    </button>`;

  return {
    html: `
      <header class="screen-head">
        <span class="kicker">${icons.dice} Game menu</span>
        <h1>Multiplayer games</h1>
        <p class="lead">${ctx.active() ? `You are playing as ${ctx.esc(ctx.active().name)}. All games are multiplayer. Three steps: select game, select your character, then host or join.` : 'Create a trainer first. Then pick a game, select your character, and host or join.'}</p>
      </header>

      <div id="wizard">
        <div id="flow"></div>
        <section class="panel step-panel" id="step-zone"></section>
      </div>
    `,

    mount(root) {
      const flow = root.querySelector('#flow');
      const zone = root.querySelector('#step-zone');

      function paintFlow() {
        flow.innerHTML = flowSteps(step === 1 ? 'game' : step === 2 ? 'player' : 'hostjoin');
      }

      function stepHead(title, sub) {
        return `<div class="step-head">
          <span class="step-tag">Step ${step} of 3</span>
          <h2>${ctx.esc(title)}</h2>
          ${sub ? `<p class="sub">${ctx.esc(sub)}</p>` : ''}
        </div>`;
      }

      function stopLobby() {
        joinKey = null;
        const current = lobby;
        lobby = null;
        current?.disconnect();
      }

      function startLobby(hostTrainer) {
        if (lobby) return;
        lobby = createLobby({onChange: onLobby});
        lobby.connect(hostTrainer);
      }

      function onLobby(state) {
        if (!alive || step !== 3) return;
        const dot = zone.querySelector('#join-dot');
        const statusEl = zone.querySelector('#join-status');
        if (!dot || !statusEl) return;
        dot.className = 'dot-live ' + (state.status === 'online' ? 'on' : state.status === 'connecting' ? '' : 'off');
        statusEl.textContent = state.status === 'online'
          ? 'Game server connected'
          : state.status === 'connecting' ? 'Connecting to the game server…' : 'Game server offline';
        paintJoin(state);
      }

      // ---- Step 1: select game ----

      function renderGames() {
        zone.innerHTML = `
          ${stepHead('Select game', 'Pick the game you want to host or join.')}
          <div id="game-groups">
            ${GAME_GROUPS.map(group => `
              <section class="game-group">
                <div class="group-head"><span class="ball small" aria-hidden="true"></span><h2>${ctx.esc(group.title)}</h2></div>
                <div class="game-grid">${group.games.map(card).join('')}</div>
              </section>`).join('')}
          </div>
          <div class="step-nav">
            <button class="btn ghost" type="button" data-route="create">${icons.plus} New trainer</button>
          </div>`;

        const groups = zone.querySelector('#game-groups');
        if (!groups) return;
        groups.querySelectorAll('.game-card').forEach(item => {
          item.classList.toggle('is-selected', item.dataset.game === selectedId);
          item.setAttribute('aria-pressed', String(item.dataset.game === selectedId));
        });
        groups.addEventListener('click', event => {
          const picked = event.target.closest('button[data-game]');
          if (!picked) return;
          selectedId = picked.dataset.game;
          // Mechfall has its own title menu. Go straight there: no character
          // pick and no host/join step.
          if (selectedId === 'mechfall') {
            saveChoice('mechfall', 'solo');
            ctx.go('mechfall');
            return;
          }
          step = 2;
          paint();
        });
      }

      // ---- Step 2: select character ----

      function renderPlayers() {
        const game = gameById(selectedId);
        if (!game) {
          step = 1;
          paint();
          return;
        }
        if (game.id === 'mechfall') {
          saveChoice('mechfall', 'solo');
          ctx.go('mechfall');
          return;
        }

        // Character creation comes first for every game, Horizon included.
        const trainers = ctx.trainers();
        if (!trainers.length) {
          zone.innerHTML = `
            ${stepHead('Select player', 'Create a trainer to start.')}
            <div class="empty-state">
              <p style="margin:0 0 12px">Create a trainer before you play ${ctx.esc(game.name)}.</p>
              <button class="btn primary" type="button" data-route="create">${icons.plus} Create a trainer</button>
            </div>
            <div class="step-nav">
              <button class="btn ghost" type="button" id="back">${icons.arrow} Back</button>
            </div>`;
          zone.querySelector('#back').addEventListener('click', () => {
            step = 1;
            paint();
          });
          return;
        }

        if (game.id === 'horizon') {
          // Horizon has no preset characters. The player creates their own
          // trainer here and sees the live preview while they pick the look.
          const custom = readHorizonCustom();
          if (!horizonDraft) horizonDraft = cleanHorizonCustom(custom || {name: '', style: DEFAULT_CUSTOM_STYLE});
          const draft = horizonDraft;
          zone.innerHTML = `
            ${stepHead('Create your Horizon trainer', 'Choose a name, outfit and colours. This trainer is your Pokémon Horizon character and is saved in this browser.')}
            <div class="hz-creator">
              <div class="hz-creator-preview">
                <div id="hz-preview" class="hz-preview">${horizonPreviewSvg(draft.style)}</div>
                <small>Live preview</small>
              </div>
              <div class="hz-creator-form">
                <label class="field">
                  <span>Trainer name</span>
                  <input id="hz-name" type="text" maxlength="16" placeholder="Type a name" autocomplete="nickname" value="${ctx.esc(draft.name === 'My Trainer' ? '' : draft.name)}" />
                </label>
                <div class="field">
                  <span class="label">Outfit</span>
                  <div class="chip-set" id="hz-outfit">
                    ${Object.entries(HORIZON_OUTFITS).map(([id, label]) =>
                      `<button class="chip" type="button" data-outfit="${id}" aria-pressed="${draft.style.outfit === id}">${ctx.esc(label)}</button>`).join('')}
                  </div>
                </div>
                <div class="field">
                  <span class="label">Hat</span>
                  <div class="chip-set" id="hz-hat">
                    ${Object.entries(HORIZON_HATS).map(([id, label]) =>
                      `<button class="chip" type="button" data-hat="${id}" aria-pressed="${draft.style.hat === id}">${ctx.esc(label)}</button>`).join('')}
                  </div>
                </div>
                <div class="field">
                  <span class="label">Colours</span>
                  <div class="color-row" id="hz-colors">
                    ${Object.entries(HORIZON_COLORS).map(([key, label]) =>
                      `<label><input type="color" data-color="${key}" value="${ctx.esc(draft.style[key] || '#ffffff')}" /> ${ctx.esc(label)}</label>`).join('')}
                  </div>
                </div>
                <div class="field">
                  <span class="label">Extra gear</span>
                  <div class="chip-set" id="hz-flags">
                    ${Object.entries(HORIZON_FLAGS).map(([key, label]) =>
                      `<button class="chip" type="button" data-flag="${key}" aria-pressed="${Boolean(draft.style[key])}">${ctx.esc(label)}</button>`).join('')}
                  </div>
                </div>
              </div>
            </div>
            <div class="step-nav">
              <button class="btn ghost" type="button" id="hz-cancel">${icons.arrow} Back</button>
              <button class="btn primary" type="button" id="hz-save">${icons.check} Save trainer and continue</button>
            </div>`;

          const preview = zone.querySelector('#hz-preview');
          const nameInput = zone.querySelector('#hz-name');
          const refreshPreview = () => { preview.innerHTML = horizonPreviewSvg(draft.style); };
          zone.querySelectorAll('#hz-outfit .chip').forEach(chip => {
            chip.addEventListener('click', () => {
              draft.style.outfit = chip.dataset.outfit;
              zone.querySelectorAll('#hz-outfit .chip').forEach(item => item.setAttribute('aria-pressed', String(item === chip)));
              refreshPreview();
            });
          });
          zone.querySelectorAll('#hz-hat .chip').forEach(chip => {
            chip.addEventListener('click', () => {
              draft.style.hat = chip.dataset.hat;
              zone.querySelectorAll('#hz-hat .chip').forEach(item => item.setAttribute('aria-pressed', String(item === chip)));
              refreshPreview();
            });
          });
          zone.querySelectorAll('#hz-flags .chip').forEach(chip => {
            chip.addEventListener('click', () => {
              const key = chip.dataset.flag;
              draft.style[key] = !draft.style[key];
              chip.setAttribute('aria-pressed', String(draft.style[key]));
              refreshPreview();
            });
          });
          zone.querySelectorAll('#hz-colors input[data-color]').forEach(input => {
            input.addEventListener('input', () => {
              draft.style[input.dataset.color] = input.value;
              refreshPreview();
            });
          });
          nameInput.addEventListener('input', () => { draft.name = nameInput.value; });
          zone.querySelector('#hz-cancel').addEventListener('click', () => {
            horizonDraft = null;
            step = 1;
            paint();
          });
          zone.querySelector('#hz-save').addEventListener('click', () => {
            const saved = saveHorizonCustom({name: nameInput.value.trim() || 'My Trainer', style: draft.style});
            horizonCharId = HORIZON_CUSTOM_ID;
            saveHorizonCharacter();
            horizonDraft = null;
            ctx.toast(`${saved.name} is ready for Pokémon Horizon.`);
            step = 3;
            paint();
          });
          return;
        }

        if (!trainers.some(trainer => trainer.id === playerId)) playerId = ctx.active()?.id || trainers[0].id;
        zone.innerHTML = `
          ${stepHead('Select player', `Pick the trainer you play as in ${game.name}.`)}
          <div class="player-list">
            ${trainers.map(trainer => `
              <button class="player-pick" type="button" data-player="${trainer.id}" aria-pressed="${trainer.id === playerId}">
                <span class="player-pick-face" aria-hidden="true">${ctx.esc(initials(trainer.name))}</span>
                <span class="player-pick-text">
                  <b>${ctx.esc(trainer.name)}</b>
                  <small>${ctx.esc(lookOf(trainer))} · Lv ${trainer.level || 1}</small>
                </span>
                <span class="go">${icons.arrow}</span>
              </button>`).join('')}
          </div>
          <div class="step-nav">
            <button class="btn ghost" type="button" id="back">${icons.arrow} Back</button>
            <button class="btn ghost" type="button" data-route="create">${icons.plus} New trainer</button>
          </div>`;
        zone.querySelectorAll('button[data-player]').forEach(button => {
          button.addEventListener('click', () => {
            playerId = button.dataset.player;
            ctx.setActiveTrainer(playerId);
            ctx.syncChrome();
            step = 3;
            paint();
          });
        });
        zone.querySelector('#back').addEventListener('click', () => {
          step = 1;
          paint();
        });
      }

      // ---- Step 3: host or join ----

      function hostGame(game) {
        stopLobby();
        saveChoice(game.id, 'online');
        ctx.toast(`Hosting ${game.name}…`);
        if (game.id === 'mechfall') {
          ctx.go('mechfall');
          return;
        }
        if (game.id === 'horizon') {
          // Horizon hosts by joining a fresh room code. The room then shows in
          // the open games list for other trainers to join.
          const character = saveHorizonCharacter(horizonCharId);
          const room = `hz-${Math.random().toString(36).slice(2, 6)}`;
          try { localStorage.setItem('horizon-room', room); } catch {}
          ctx.toast(`Hosting Horizon room ${room.toUpperCase()} as ${character.name}…`);
          ctx.go('horizon');
          return;
        }
        if (OWN_SCREENS.includes(game.id)) {
          if (game.id === 'racing') {
            try { sessionStorage.setItem('jesse-racing-intent-v1', 'host'); } catch {}
          }
          ctx.go(game.id);
          return;
        }
        setWorldLaunch({shared: true, roomName: `${game.name} room`});
        ctx.go('jesseworld');
      }

      function joinRows(game, state) {
        const live = state.live || {uno: null, snakes: null, monopoly: null, yugioh: null, racing: [], horizon: []};
        const rows = [];
        if (MAX_SEATS[game.id]) {
          const table = live[game.id];
          if (table && table.count > 0) {
            const max = MAX_SEATS[game.id];
            const full = table.count >= max;
            const open = !table.started && !table.result && !full;
            rows.push({
              key: game.id,
              name: game.name,
              small: `${table.names.join(', ')} · ${table.result ? 'Round over' : table.started ? 'In play' : full ? 'Table full' : 'Open table'}`,
              badge: `${table.count}/${max}`,
              label: open ? 'Join' : (table.started || table.result ? 'In play' : 'Full'),
              enabled: open,
            });
          }
        } else if (game.id === 'horizon') {
          for (const room of (live.horizon || [])) {
            rows.push({
              key: 'horizon',
              room: room.room,
              name: 'Pokémon Horizon room',
              small: `${(room.names || []).join(', ') || 'Open room'} · Room ${String(room.room).toUpperCase()}`,
              badge: `${room.count} trainer${room.count === 1 ? '' : 's'}`,
              label: 'Join',
              enabled: true,
            });
          }
        } else if (game.id === 'chess' || game.id === 'pokechess') {
          rows.push({
            key: game.id,
            name: game.id === 'pokechess' ? 'Pokémon Chess table' : 'Chess table',
            small: game.id === 'pokechess'
              ? 'Walking Pokémon pieces from PokéAPI. First trainer is White, second is Black.'
              : 'First trainer is White, second trainer is Black.',
            badge: '2 seats',
            label: 'Join',
            enabled: true,
          });
        } else if (game.id === 'racing') {
          const rooms = live.racing || [];
          for (const room of rooms) {
            rows.push({
              key: 'racing',
              room: room.code,
              name: 'Racing · Race Island',
              small: `${room.name || 'Host'} is waiting · Room ${String(room.code).toUpperCase()}`,
              badge: '1/2 racers',
              label: 'Join',
              enabled: true,
            });
          }
          if (!rooms.length) {
            rows.push({
              key: 'racing',
              name: 'Racing · Race Island',
              small: 'Open a new race, or join the next trainer on the track.',
              badge: '2 seats',
              label: 'Join',
              enabled: true,
            });
          }
        } else if (game.id === 'jesseworld' || SHARED_WORLD.includes(game.id)) {
          rows.push({
            key: 'jesseworld',
            name: 'JesseWorld shared world',
            small: game.id === 'jesseworld' ? 'Sail, build and battle together in the open world.' : `Shared world room for ${game.name}.`,
            badge: 'Shared world',
            label: 'Enter',
            enabled: true,
          });
        }
        return rows;
      }

      function paintJoin(state) {
        const list = zone.querySelector('#join-list');
        const game = gameById(selectedId);
        if (!list || !game) return;
        const key = `${game.id}|${state.status}|${JSON.stringify(state.live)}`;
        if (key === joinKey) return;
        joinKey = key;

        const rows = joinRows(game, state);
        if (!rows.length) {
          list.innerHTML = `<div class="empty-state">${state.status === 'online'
            ? `No open ${ctx.esc(game.name)} game yet. Host one, or press Refresh.`
            : state.status === 'offline' ? 'The game server is offline. Start the server, then press Refresh.' : 'Looking for open games…'}</div>`;
          return;
        }
        list.innerHTML = rows.map(row => `
          <div class="room">
            <div>
              <b>${ctx.esc(row.name)}</b>
              <small>${ctx.esc(row.small)}</small>
            </div>
            <div style="display:flex;gap:8px;align-items:center;justify-content:flex-end">
              <span class="players-count">${ctx.esc(row.badge)}</span>
              <button class="btn small blue" type="button" data-join="${ctx.esc(row.key)}"${row.room ? ` data-room="${ctx.esc(row.room)}"` : ''}${row.enabled ? '' : ' disabled'}>${ctx.esc(row.label)}</button>
            </div>
          </div>`).join('');
        list.querySelectorAll('button[data-join]').forEach(button => {
          button.addEventListener('click', () => {
            if (button.disabled) return;
            const id = button.dataset.join;
            if (id === 'horizon') {
              const room = button.dataset.room;
              if (room) {
                try { localStorage.setItem('horizon-room', room); } catch {}
              }
              saveHorizonCharacter(horizonCharId);
              saveChoice('horizon', 'online');
              ctx.go('horizon');
              return;
            }
            if (id === 'jesseworld') {
              saveChoice(game.id, 'online');
              setWorldLaunch({shared: true, roomName: game.id === 'jesseworld' ? 'JesseWorld room' : `${game.name} room`});
              ctx.go('jesseworld');
              return;
            }
            if (id === 'racing') {
              const room = button.dataset.room;
              try { sessionStorage.setItem('jesse-racing-intent-v1', room ? `join:${room}` : 'auto'); } catch {}
              saveChoice('racing', 'online');
              ctx.go('racing');
              return;
            }
            saveChoice(id, 'online');
            ctx.go(id);
          });
        });
      }

      function renderHostJoin() {
        const game = gameById(selectedId);
        if (!game) {
          step = 1;
          paint();
          return;
        }
        const isHorizon = game.id === 'horizon';
        const character = isHorizon ? saveHorizonCharacter(horizonCharId) : null;
        const trainer = ctx.trainers().find(item => item.id === playerId) || ctx.active();
        if (!isHorizon && !trainer) {
          step = 2;
          paint();
          return;
        }
        if (!isHorizon) playerId = trainer.id;
        const who = isHorizon ? character.name : trainer.name;
        zone.innerHTML = `
          ${stepHead('Host or join?', `${who} · ${game.name}. Host a new table, or select an open game to join.`)}
          <div class="review">
            ${isHorizon
              ? `<div class="review-row"><span>Character</span><b>${ctx.esc(character.name)}</b></div><div class="review-row"><span>Game</span><b>${ctx.esc(game.name)}</b></div>`
              : `<div class="review-row"><span>Player</span><b>${ctx.esc(trainer.name)}</b></div><div class="review-row"><span>Game</span><b>${ctx.esc(game.name)}</b></div>`}
          </div>
          <div class="mode-picks" style="margin-top:14px">
            <button class="mode-pick" type="button" id="pick-host">
              <b>${icons.plus} Host a ${ctx.esc(game.name)} game</b>
              <small>Open a new table or room. You are the host. Friends join you.</small>
            </button>
            <button class="mode-pick" type="button" id="pick-lobby">
              <b>${icons.online} Open the multiplayer lobby</b>
              <small>See all open games and rooms. Join with a room code.</small>
            </button>
          </div>
          <section class="panel" style="margin-top:16px">
            <div class="panel-head">
              <div><h2>Select to join</h2><p class="sub">Open ${ctx.esc(game.name)} games on the server. Select one to join.</p></div>
              <button class="btn small ghost" type="button" id="join-refresh">${icons.refresh} Refresh</button>
            </div>
            <p class="status-line"><span class="dot-live" id="join-dot" aria-hidden="true"></span><span id="join-status">Connecting to the game server…</span></p>
            <div class="room-list" id="join-list" style="margin-top:10px"></div>
          </section>
          <div class="step-nav">
            <button class="btn ghost" type="button" id="back">${icons.arrow} Back</button>
          </div>`;

        zone.querySelector('#pick-host').addEventListener('click', () => hostGame(game));
        zone.querySelector('#pick-lobby').addEventListener('click', () => {
          stopLobby();
          saveChoice(game.id, 'online');
          ctx.go('online');
        });
        zone.querySelector('#back').addEventListener('click', () => {
          stopLobby();
          step = 2;
          paint();
        });
        zone.querySelector('#join-refresh').addEventListener('click', () => {
          joinKey = null;
          if (lobby && lobby.state.status !== 'online') lobby.retry();
          lobby?.refreshRooms?.();
          lobby?.probe?.();
          if (lobby) onLobby(lobby.state);
        });

        const lobbyTrainer = isHorizon
          ? {id: trainer?.id || 'horizon', name: character.name, look: trainer?.look || DEFAULT_LOOK}
          : trainer;
        startLobby(lobbyTrainer);
        onLobby(lobby.state);
      }

      function paint() {
        paintFlow();
        if (step !== 3) stopLobby();
        if (step === 1) renderGames();
        else if (step === 2) renderPlayers();
        else renderHostJoin();
        if (!firstPaint) zone.scrollIntoView({behavior: 'smooth', block: 'nearest'});
        firstPaint = false;
      }

      paint();
    },

    destroy() {
      alive = false;
      const current = lobby;
      lobby = null;
      current?.disconnect();
    },
  };
}
