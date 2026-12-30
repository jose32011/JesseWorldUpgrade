import icons from '../icons.js';
import {createLobby} from '../multiplayer.js';
import {initials} from '../profile-data.js';
import {gameById, readChoice, saveChoice} from '../games-data.js';
import {setWorldLaunch} from '../world-launch.js';
import {flowSteps} from '../steps.js';

export default function onlineScreen(ctx) {
  const trainer = ctx.active();
  const choice = readChoice();
  const chosenGame = choice ? gameById(choice.gameId) : null;
  // JesseWorld opens the shared world for a started room. With no game chosen,
  // the room opens that same world. Board games open their own online table.
  const OWN_SCREENS = ['chess', 'pokechess', 'uno', 'snakes', 'monopoly', 'yugioh', 'racing', 'horizon', 'mechfall'];
  const opensWorld = !chosenGame || chosenGame.id === 'jesseworld';
  const ownScreen = chosenGame && OWN_SCREENS.includes(chosenGame.id) ? chosenGame.id : null;
  let enteringWorld = false;
  const defaultRoom = chosenGame ? `${chosenGame.name} room` : trainer ? `${trainer.name}'s room` : 'Trainer room';
  let lobby = null;
  let sideKey = null;
  let roomsKey = null;
  let liveKey = null;

  return {
    html: `
      ${flowSteps('play')}
      <header class="screen-head">
        <span class="kicker">${icons.online} Multiplayer</span>
        <h1>Multiplayer lobby</h1>
        <p class="lead">${chosenGame ? `Room for ${ctx.esc(chosenGame.name)}. ` : ''}Join an active game table, or open a room for your friends with a room code. Every room holds up to eight trainers.${opensWorld ? ' When the host starts, everyone enters the shared JesseWorld.' : ''}</p>
      </header>

      ${trainer ? `
      <div class="online-grid">
        <section class="panel">
          <div class="panel-head">
            <div><h2>Active games</h2><p class="sub">Live tables on the JesseWorld game server. Tap Join to go in.</p></div>
            <button class="btn small ghost" type="button" id="refresh">${icons.refresh} Refresh</button>
          </div>
          <p class="status-line"><span class="dot-live" id="conn-dot" aria-hidden="true"></span><span id="conn-text">Connecting to the game server…</span></p>
          <div class="offline-note" id="notice" hidden>
            <span aria-hidden="true">!</span>
            <span>No game server answered. Start the JesseWorld server, then press Refresh. You can still set up a room list here.</span>
          </div>
          <p id="msg" role="status" style="margin:10px 0 0;font-size:13px;font-weight:700;min-height:18px"></p>
          <div class="room-list" id="active-zone"></div>
          <div class="divider" style="margin:18px 0"></div>
          <div class="panel-head">
            <div><h2>Open rooms</h2><p class="sub">Private rooms that share a room code.</p></div>
          </div>
          <div class="room-list" id="room-zone"></div>
        </section>

        <aside class="panel" id="side"></aside>
      </div>` : `
      <section class="panel">
        <div class="empty-state">
          <p style="margin:0 0 12px">Create a trainer before you join a room.</p>
          <button class="btn primary" type="button" data-route="create">${icons.plus} Create a trainer</button>
        </div>
      </section>`}
    `,

    mount(root) {
      if (!trainer) return;
      const q = selector => root.querySelector(selector);
      const activeZone = q('#active-zone');
      const zone = q('#room-zone');
      const side = q('#side');
      const msg = q('#msg');
      const notice = q('#notice');
      const dot = q('#conn-dot');
      const connText = q('#conn-text');

      lobby = createLobby({onChange: paint});
      lobby.connect(trainer);

      function paint(state) {
        dot.className = 'dot-live ' + (state.status === 'online' ? 'on' : state.status === 'connecting' ? '' : 'off');
        connText.textContent = state.status === 'online'
          ? 'Game server connected'
          : state.status === 'connecting' ? 'Connecting to the game server…' : 'Game server offline';
        notice.hidden = state.status !== 'offline';
        msg.textContent = state.error || state.message || '';
        msg.style.color = state.error ? 'var(--red-dark)' : 'var(--ink-soft)';
        paintActive(state);
        paintRooms(state);
        paintSide(state);
        // Everyone in the room goes into the game when the host starts.
        if (state.started && state.game && !enteringWorld) {
          if (opensWorld) {
            enteringWorld = true;
            setWorldLaunch({shared: true, roomId: state.game.id, roomName: state.game.name});
            ctx.toast('Starting the shared world…');
            ctx.go('jesseworld');
          } else if (ownScreen) {
            enteringWorld = true;
            saveChoice(ownScreen, 'online');
            // Every trainer who starts from the same hosted room must enter the
            // same Horizon room, so they can see and battle each other.
            if (ownScreen === 'horizon') {
              const slug = String(state.game.id || state.game.name || '')
                .toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12) || 'room';
              try { localStorage.setItem('horizon-room', `hz-${slug}`); } catch {}
            }
            ctx.go(ownScreen);
          }
        }
      }

      function paintActive(state) {
        const live = state.live || {uno: null, snakes: null, monopoly: null, yugioh: null, racing: [], horizon: []};
        const key = `${state.status}|${JSON.stringify(live)}`;
        if (key === liveKey) return;
        liveKey = key;

        const rows = [];
        const uno = live.uno;
        if (uno && uno.count > 0) {
          const full = uno.count >= 2;
          const join = !uno.started && !full;
          rows.push({
            key: 'uno',
            name: 'Pokémon UNO',
            small: `${uno.names.join(', ')} · ${uno.result ? 'Round over' : uno.started ? 'In play' : full ? 'Table full' : 'Waiting for a second trainer'}`,
            badge: `${uno.count}/2`,
            join,
            disabledLabel: uno.started || uno.result ? 'In play' : 'Full',
          });
        }
        const snakes = live.snakes;
        if (snakes && snakes.count > 0) {
          const full = snakes.count >= 2;
          const join = !snakes.started && !full;
          rows.push({
            key: 'snakes',
            name: 'Pokémon Snakes and Ladders',
            small: `${snakes.names.join(', ')} · ${snakes.result ? snakes.result : snakes.started ? 'In play' : full ? 'Table full' : 'Waiting for a second trainer'}`,
            badge: `${snakes.count}/2`,
            join,
            disabledLabel: snakes.started || snakes.result ? 'In play' : 'Full',
          });
        }
        const monopoly = live.monopoly;
        if (monopoly && monopoly.count > 0) {
          const full = monopoly.count >= 8;
          const join = !monopoly.started && !full;
          rows.push({
            key: 'monopoly',
            name: 'Monopoly · Harbour City',
            small: `${monopoly.names.join(', ')} · ${monopoly.result ? 'Round over' : monopoly.started ? 'In play' : `${monopoly.count}/8 at the table`}`,
            badge: `${monopoly.count}/8`,
            join,
            disabledLabel: monopoly.started || monopoly.result ? 'In play' : 'Full',
          });
        }
        const yugioh = live.yugioh;
        if (yugioh && yugioh.count > 0) {
          const full = yugioh.count >= 2;
          const join = !yugioh.started && !full;
          rows.push({
            key: 'yugioh',
            name: 'Yu-Gi-Oh!',
            small: `${yugioh.names.join(', ')} · ${yugioh.result ? 'Duel over' : yugioh.started ? 'In play' : full ? 'Table full' : 'Waiting for a second duelist'}`,
            badge: `${yugioh.count}/2`,
            join,
            disabledLabel: yugioh.started || yugioh.result ? 'In play' : 'Full',
          });
        }
        for (const room of (live.racing || [])) {
          rows.push({
            key: 'racing',
            room: room.code,
            name: 'Racing · Race Island',
            small: `${room.name || 'Host'} is waiting · Room ${String(room.code).toUpperCase()}`,
            badge: '1/2 racers',
            join: true,
          });
        }
        for (const room of (live.horizon || [])) {
          rows.push({
            key: 'horizon',
            room: room.room,
            name: 'Pokémon Horizon',
            small: `${(room.names || []).join(', ') || 'Open room'} · Room ${String(room.room).toUpperCase()}`,
            badge: `${room.count} trainer${room.count === 1 ? '' : 's'}`,
            join: true,
          });
        }
        rows.push({
          key: 'chess',
          name: 'Chess',
          small: 'Poké Ball chess board · first trainer is White, second is Black',
          badge: '2 seats',
          join: true,
        });
        rows.push({
          key: 'pokechess',
          name: 'Pokémon Chess',
          small: 'Walking Pokémon chess table · first trainer is White, second is Black',
          badge: '2 seats',
          join: true,
        });
        rows.push({
          key: 'mechfall',
          name: 'Mechfall',
          small: 'Mech survival arena · fight waves or open the online arena',
          badge: 'Arena',
          join: true,
          action: 'Play',
        });
        rows.push({
          key: 'jesseworld',
          name: 'JesseWorld',
          small: 'Shared open world · sail, build and battle together',
          badge: 'Shared world',
          join: true,
          action: 'Enter',
        });

        activeZone.innerHTML = rows.map(row => `
          <div class="room">
            <div>
              <b>${ctx.esc(row.name)}</b>
              <small>${ctx.esc(row.small)}</small>
            </div>
            <div style="display:flex;gap:8px;align-items:center;justify-content:flex-end">
              <span class="players-count">${ctx.esc(row.badge)}</span>
              <button class="btn small blue" type="button" data-live="${row.key}"${row.room ? ` data-room="${ctx.esc(row.room)}"` : ''}${row.join ? '' : ' disabled'}>
                ${ctx.esc(row.join ? (row.action || 'Join') : (row.disabledLabel || 'Join'))}
              </button>
            </div>
          </div>`).join('');
        activeZone.querySelectorAll('button[data-live]').forEach(button => {
          button.addEventListener('click', () => {
            if (button.disabled) return;
            const id = button.dataset.live;
            if (id === 'horizon') {
              const room = button.dataset.room;
              if (room) {
                try { localStorage.setItem('horizon-room', room); } catch {}
              }
              saveChoice('horizon', 'online');
              ctx.go('horizon');
              return;
            }
            if (id === 'mechfall') {
              saveChoice('mechfall', 'online');
              ctx.go('mechfall');
              return;
            }
            if (id === 'jesseworld') {
              saveChoice('jesseworld', 'online');
              setWorldLaunch({shared: true, roomName: 'JesseWorld room'});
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

      function paintRooms(state) {
        const key = [state.rooms, state.game?.id || '', state.roomList.map(room => `${room.id}:${room.players}`).join(','), state.status].join('|');
        if (key === roomsKey) return;
        roomsKey = key;

        if (state.rooms === 'loading') {
          zone.innerHTML = '<div class="empty-state">Looking for open rooms…</div>';
          return;
        }
        if (state.rooms === 'error' || state.status === 'offline') {
          zone.innerHTML = '<div class="empty-state">The room list is not reachable. Start the game server, then press Refresh.</div>';
          return;
        }
        if (!state.roomList.length) {
          zone.innerHTML = '<div class="empty-state">No open rooms yet. Create one below and share the room code.</div>';
          return;
        }
        zone.innerHTML = state.roomList.map(room => {
          const mine = room.id === state.game?.id;
          const full = room.players >= room.max;
          return `
            <div class="room${mine ? ' mine' : ''}">
              <div>
                <b>${ctx.esc(room.name)}</b>
                <small>Host ${ctx.esc(room.host)} · ${ctx.esc((room.playerNames || []).join(', ')) || 'No trainers listed'}</small>
              </div>
              <div style="display:flex;gap:8px;align-items:center;justify-content:flex-end">
                <span class="players-count">${room.players}/${room.max}</span>
                <button class="btn small ${mine ? 'grass' : 'blue'}" type="button" data-room="${room.id}"${full && !mine ? ' disabled' : ''}>
                  ${mine ? 'In room' : 'Join'}
                </button>
              </div>
            </div>`;
        }).join('');
        zone.querySelectorAll('button[data-room]').forEach(button => {
          button.addEventListener('click', () => {
            if (button.disabled) return;
            lobby.join(button.dataset.room);
            ctx.toast('Joining room…');
          });
        });
      }

      function paintSide(state) {
        const key = state.game ? `${state.game.id}:${state.role}` : 'forms';
        if (key === sideKey) return;
        sideKey = key;

        if (!state.game) {
          side.innerHTML = `
            <div class="panel-head"><div><h2>Create a room</h2><p class="sub">You become the host.</p></div></div>
            <label class="field">
              <span>Room name</span>
              <input id="host-name" type="text" maxlength="40" value="${ctx.esc(defaultRoom)}" />
            </label>
            <button class="btn red wide" type="button" id="host">${icons.plus} Open room</button>
            <div class="divider" style="margin:18px 0"></div>
            <div class="panel-head"><div><h2>Join with a code</h2><p class="sub">Ask the host for the room code.</p></div></div>
            <label class="field">
              <span>Room code</span>
              <input id="join-code" type="text" maxlength="64" placeholder="Paste the room code" autocomplete="off" spellcheck="false" />
            </label>
            <button class="btn blue wide" type="button" id="join">${icons.arrow} Join room</button>
          `;
          side.querySelector('#host').addEventListener('click', () => {
            const value = side.querySelector('#host-name').value.trim();
            lobby.host(value || defaultRoom);
            ctx.toast('Opening room…');
          });
          side.querySelector('#join').addEventListener('click', () => {
            const value = side.querySelector('#join-code').value.trim();
            if (value.length < 8) {
              ctx.toast('Paste the full room code.');
              return;
            }
            lobby.join(value);
            ctx.toast('Joining room…');
          });
          return;
        }

        const game = state.game;
        const names = game.playerNames || [];
        const slots = Array.from({length: game.max || 8}, (_, index) => names[index] || null);
        side.innerHTML = `
          <div class="room-card">
            <div class="panel-head" style="margin-bottom:8px">
              <div>
                <h2 style="font-size:20px">${ctx.esc(game.name)}</h2>
                <p class="sub">Host ${ctx.esc(game.host)} · you are the ${state.role === 'host' ? 'host' : 'guest'}</p>
              </div>
            </div>
            <p class="label" style="margin:0 0 6px">Room code</p>
            <button class="room-code" type="button" id="copy-code" title="Copy the room code">${icons.copy} ${ctx.esc(game.id)}</button>
            <div class="slot-grid">
              ${slots.map((name, index) => name
                ? `<div class="slot filled${index === 0 ? ' host' : ''}"><span class="slot-initials">${ctx.esc(initials(name))}</span><span class="slot-name">${ctx.esc(name)}</span></div>`
                : '<div class="slot" aria-label="Empty seat">+</div>').join('')}
            </div>
            ${state.started
              ? (opensWorld
                ? '<p class="sub" style="font-size:13px">The room has started. Opening the shared JesseWorld…</p>'
                : `<p class="sub" style="font-size:13px">The game has started. Opening ${ownScreen ? ctx.esc(gameById(ownScreen)?.name || 'the game') : 'the game'}…</p>`)
              : `<button class="btn primary wide" type="button" id="start"${state.role === 'host' ? '' : ' disabled'}>${icons.play} ${state.role === 'host' ? (opensWorld ? 'Start shared world' : 'Start game') : 'Waiting for the host'}</button>`}
            <button class="btn ghost wide" type="button" id="leave" style="margin-top:8px">Leave room</button>
          </div>
        `;
        side.querySelector('#copy-code').addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(game.id);
            ctx.toast('Room code copied.');
          } catch {
            ctx.toast('Copy failed. Select the code and copy it by hand.');
          }
        });
        side.querySelector('#start')?.addEventListener('click', () => lobby.start());
        side.querySelector('#leave').addEventListener('click', () => {
          lobby.leave();
          ctx.toast('You left the room.');
        });
      }

      root.querySelector('#refresh').addEventListener('click', () => {
        roomsKey = null;
        liveKey = null;
        if (lobby.state.status !== 'online') lobby.retry();
        lobby.refreshRooms();
        lobby.probe?.();
      });
      paint(lobby.state);
    },

    destroy() {
      lobby?.disconnect();
      lobby = null;
    },
  };
}
