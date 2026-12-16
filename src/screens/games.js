import icons from '../icons.js';
import {GAME_GROUPS, gameById, readChoice, saveChoice} from '../games-data.js';
import {setWorldLaunch} from '../world-launch.js';
import {initials} from '../profile-data.js';
import {flowSteps} from '../steps.js';
import {createLobby} from '../multiplayer.js';
import {HORIZON_CHARACTERS, horizonCharacter, readHorizonCharacter, saveHorizonCharacter} from '../horizon-characters.js';

// The game menu is the multiplayer entry flow:
//   1. Select game  2. Select character  3. Host a table or select an open game to join.
// Pokémon Horizon uses the same flow. Its character step lists Horizon trainers.
const OWN_SCREENS = ['chess', 'uno', 'snakes', 'monopoly', 'yugioh', 'racing', 'horizon'];
const SHARED_WORLD = ['jesse-craft', 'mechfall'];
const MAX_SEATS = {uno: 2, snakes: 2, yugioh: 2, monopoly: 8};
const DEFAULT_LOOK = {avatar: 'charcoal', avatarHair: 'curly', avatarCap: 'none', outfitTop: '#ffffff', outfitBottom: '#ffffff'};

export default function gamesScreen(ctx) {
  const choice = readChoice();
  let selectedId = choice?.gameId || null;
  let playerId = ctx.active()?.id || null;
  let horizonCharId = readHorizonCharacter().id;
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
      <span class="go">Host or join ${icons.arrow}</span>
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
          const chosen = horizonCharacter(horizonCharId);
          zone.innerHTML = `
            ${stepHead('Select character', 'Pick the Pokémon Horizon trainer you play as. Every trainer starts with Sprigatito.')}
            <div class="player-list">
              ${HORIZON_CHARACTERS.map(character => `
                <button class="player-pick" type="button" data-horizon="${character.id}" aria-pressed="${character.id === chosen.id}">
                  <span class="player-pick-face" aria-hidden="true">${ctx.esc(character.name.trim().charAt(0).toUpperCase())}</span>
                  <span class="player-pick-text">
                    <b>${ctx.esc(character.name)}</b>
                    <small>${ctx.esc(character.role)} · Sprigatito</small>
                  </span>
                  <span class="go">${icons.arrow}</span>
                </button>`).join('')}
            </div>
            <div class="step-nav">
              <button class="btn ghost" type="button" id="back">${icons.arrow} Back</button>
            </div>`;
          zone.querySelectorAll('button[data-horizon]').forEach(button => {
            button.addEventListener('click', () => {
              horizonCharId = button.dataset.horizon;
              saveHorizonCharacter(horizonCharId);
              step = 3;
              paint();
            });
          });
          zone.querySelector('#back').addEventListener('click', () => {
            step = 1;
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
        } else if (game.id === 'chess') {
          rows.push({
            key: 'chess',
            name: 'Chess table',
            small: 'First trainer is White, second trainer is Black.',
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
