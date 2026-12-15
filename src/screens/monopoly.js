import icons from '../icons.js';
import {flowSteps} from '../steps.js';
import {readChoice} from '../games-data.js';
import {identityToken, appearanceFromLook} from '../store.js';
import {createLocalMonopoly} from '../monopoly/room.js';
import {MONOPOLY_PROPERTIES} from '../monopoly/game.js';
import {showAccessDenied} from '../access.js';

// Monopoly · Harbour City. The board page lives in public/monopoly. This screen
// runs the table: a local game against the Island Bot, or the shared table on
// the JesseWorld game server (the same table as the JesseWorld arcade island),
// through the /multiplayer socket with the arcade messages.

const CONNECT_TIMEOUT = 4000;
const MAX_ATTEMPTS = 3;

function socketUrl() {
  const url = new URL('/multiplayer', location.href);
  url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
  return url.href;
}

export default function monopolyScreen(ctx) {
  const trainer = ctx.active();
  const choice = readChoice();
  const preferred = choice?.gameId === 'monopoly' ? choice.mode : 'solo';

  if (!trainer) {
    return {
      html: `
        <section class="panel">
          <div class="empty-state">
            <p style="margin:0 0 12px">Create a trainer before you play Monopoly.</p>
            <button class="btn primary" type="button" data-route="create">${icons.plus} Create a trainer</button>
          </div>
        </section>`,
      mount() {},
    };
  }

  return {
    html: `
      <div class="hz-shell mp-shell">
        <header class="hz-bar mp-bar">
          <span class="mp-mark" aria-hidden="true">⚓</span>
          <div class="hz-title">
            <b>Monopoly · Harbour City</b>
            <small>Waterfront property board</small>
          </div>
          <div class="hz-meta">
            <span class="hz-chip"><b>${ctx.esc(trainer.name)}</b><small>Trainer</small></span>
            <span class="hz-chip hz-world"><b id="mp-chip">Table</b><small id="mp-chip-note">Lobby</small></span>
          </div>
          <div class="hz-actions">
            <button class="btn small ghost" type="button" id="mp-leave" hidden>Leave table</button>
            <button class="btn small primary" type="button" data-route="games">${icons.dice} Games</button>
          </div>
        </header>
        <div class="hz-stage mp-stage">
          <section class="mp-panel" id="mp-panel">
            <div class="mp-panel-inner">
              <span class="mp-kicker">${icons.dice} Monopoly · Harbour City</span>
              <h1>Harbour City table</h1>
              <p class="mp-status" id="mp-status">Connecting to the game server…</p>
              <p class="mp-msg" id="mp-msg" role="status"></p>
              <div class="mp-list" id="mp-list"></div>
              <div class="mp-actions" id="mp-actions"></div>
              <p class="mp-hint">Harbour City supports 2–8 players. Roll the dice, buy or auction properties, build evenly and stay solvent. Solo games use the JesseWorld Island Bot.</p>
            </div>
          </section>
          <iframe id="mp-frame" class="hz-frame mp-frame" src="/monopoly/index.html?v=1" title="Harbour City Monopoly board" hidden></iframe>
        </div>
      </div>
    `,

    mount(root) {
      const q = selector => root.querySelector(selector);
      const frame = q('#mp-frame');
      let socket = null;
      let connected = false;
      let wanted = true;
      let attempts = 0;
      let reconnectTimer = null;
      let connectTimer = null;
      let onlineState = null;
      let source = null;       // 'solo' | 'online' | null
      let local = null;
      let frameReady = false;
      let message = '';
      let alive = true;

      function send(data) {
        if (socket?.readyState !== WebSocket.OPEN) return false;
        socket.send(JSON.stringify(data));
        return true;
      }

      function identify() {
        send({type: 'identify', token: identityToken(), name: trainer.name, appearance: appearanceFromLook(trainer.look), level: trainer.level || 1});
        send({type: 'arcadePresence', game: 'monopoly'});
      }

      function currentBoardState() {
        if (source === 'solo') return local?.state || null;
        if (source === 'online') return onlineState?.board ? onlineState : null;
        return null;
      }

      function postState() {
        const state = currentBoardState();
        if (!frameReady || !state || !frame?.contentWindow) return;
        frame.contentWindow.postMessage({type: 'harbour-city-state', state: {...state, properties: MONOPOLY_PROPERTIES}}, location.origin);
      }

      function startSolo() {
        if (onlineState?.seat >= 0) send({type: 'arcadeLeave', game: 'monopoly'});
        local?.stop();
        source = 'solo';
        message = '';
        local = createLocalMonopoly(trainer.name);
        local.subscribe(() => {
          if (!alive || source !== 'solo') return;
          if (local?.state?.board) postState();
          paint();
        });
        local.start();
        paint();
      }

      function leaveTable() {
        if (source === 'solo') {
          local?.stop();
          local = null;
          source = null;
        } else if (source === 'online') {
          if (onlineState?.seat >= 0) send({type: 'arcadeLeave', game: 'monopoly'});
          source = null;
          onlineState = null;
          send({type: 'arcadePresence', game: 'monopoly'});
        } else if (onlineState?.seat >= 0) {
          send({type: 'arcadeLeave', game: 'monopoly'});
          onlineState = null;
          send({type: 'arcadePresence', game: 'monopoly'});
        }
        message = '';
        paint();
      }

      function act(action, payload = {}) {
        if (source === 'solo') {
          local?.action(action, payload);
          paint();
          return;
        }
        if (source === 'online') send({type: 'arcadeAction', game: 'monopoly', action, ...payload});
      }

      function rematch() {
        if (source === 'solo') {
          local?.rematch();
          paint();
          return;
        }
        if (source === 'online') send({type: 'arcadeRematch', game: 'monopoly'});
      }

      function renderPanel() {
        const state = onlineState;
        const players = Array.isArray(state?.players) ? state.players : [];
        const atTable = Number.isInteger(state?.seat) && state.seat >= 0;
        const locked = Boolean(state?.locked);
        const open = players.length > 0 && !state?.started && !state?.result;
        const status = q('#mp-status');
        status.textContent = connected
          ? (atTable ? 'You are at the Harbour City table.' : locked ? 'A table is in play. Join after this round.' : open ? 'A table is open in Harbour City.' : 'Game server connected. No open table.')
          : 'Game server offline. Solo play still works.';
        q('#mp-msg').textContent = message || state?.message || '';
        const list = q('#mp-list');
        list.innerHTML = players.length
          ? `<p class="sub" style="margin:0;font-size:12px">${locked || state?.started ? 'Table in play' : 'Waiting for players'}</p>`
            + players.map((player, i) => `<div class="mp-seat${i === state.seat ? ' is-you' : ''}"><span>${i === 0 ? '👑 Host' : `Seat ${i + 1}`}</span><b>${ctx.esc(player.name)}${i === state.seat ? ' (you)' : ''}</b></div>`).join('')
          : '';
        const actions = q('#mp-actions');
        actions.replaceChildren();
        const add = (label, handler, {className = 'ghost', disabled = false} = {}) => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = `btn ${className}`;
          button.textContent = label;
          button.disabled = disabled;
          button.addEventListener('click', handler);
          actions.append(button);
        };

        if (atTable && open) {
          if (state.seat === 0) {
            add(`Start game · ${players.length}/8 players`, () => {
              message = '';
              send({type: 'arcadeStart', game: 'monopoly'});
            }, {className: 'primary', disabled: players.length < 2});
          } else {
            const wait = document.createElement('p');
            wait.className = 'sub';
            wait.style.cssText = 'margin:0;font-size:13px;color:var(--muted)';
            wait.textContent = 'Waiting for the host to start the game.';
            actions.append(wait);
          }
          add('Leave table', leaveTable);
          return;
        }

        add('Play solo vs Island Bot', startSolo, {className: preferred === 'solo' ? 'primary' : 'blue'});
        add('Host multiplayer table', () => {
          message = '';
          if (!send({type: 'arcadeCreate', game: 'monopoly', ai: false})) message = 'The game server is offline. Try again in a moment.';
          paint();
        }, {className: 'primary', disabled: !connected || locked || open});
        add(open ? `Join table · ${players.length}/8 seats` : 'Join open table', () => {
          message = '';
          if (!send({type: 'arcadeJoin', game: 'monopoly'})) message = 'The game server is offline. Try again in a moment.';
          paint();
        }, {className: 'blue', disabled: !connected || locked || !open || players.length >= 8});
      }

      function paint() {
        if (!alive) return;
        const boardState = currentBoardState();
        const showBoard = Boolean(boardState?.board && (boardState.started || boardState.result));
        q('#mp-panel').hidden = showBoard;
        frame.hidden = !showBoard;
        q('#mp-leave').hidden = !showBoard;
        const chip = q('#mp-chip'), note = q('#mp-chip-note');
        if (showBoard) {
          chip.textContent = boardState.result ? 'Game over' : `${boardState.players.length} players`;
          note.textContent = source === 'solo' ? 'Solo vs Bot' : 'Online table';
        } else if (Number.isInteger(onlineState?.seat) && onlineState.seat >= 0) {
          chip.textContent = `${onlineState.players.length}/8 players`;
          note.textContent = 'Table open';
        } else {
          chip.textContent = 'Table';
          note.textContent = connected ? 'Ready' : 'Offline';
        }
        if (showBoard) postState();
        else renderPanel();
      }

      // In multiplayer mode the screen joins or opens the table by itself, so
      // the player goes into the game instead of stopping at a waiting panel.
      let autoTableAt = 0;
      function autoOnlineTable(msg) {
        if (preferred !== 'online' || source === 'solo') return;
        if (!msg || !Array.isArray(msg.players)) return;
        if (msg.seat >= 0) {
          // Host starts the game as soon as a second trainer sits down.
          if (msg.seat === 0 && !msg.started && !msg.result && msg.players.length >= 2) {
            send({type: 'arcadeStart', game: 'monopoly'});
          }
          return;
        }
        if (msg.started || msg.locked) return;
        if (Date.now() - autoTableAt < 900) return;
        autoTableAt = Date.now();
        if (msg.players.length) send({type: 'arcadeJoin', game: 'monopoly'});
        else send({type: 'arcadeCreate', game: 'monopoly', ai: false});
      }

      function onSocketMessage(event) {
        let msg;
        try { msg = JSON.parse(event.data); } catch { return; }
        if (!msg || typeof msg !== 'object') return;
        if (msg.type === 'arcadeState' && msg.game === 'monopoly') {
          onlineState = msg;
          message = '';
          if (source === 'online' && !(msg.started || msg.result)) source = null;
          if (source !== 'solo' && msg.seat >= 0 && (msg.started || msg.result)) source = 'online';
          autoOnlineTable(msg);
          paint();
          return;
        }
        if (msg.type === 'arcadeError' && (!msg.game || msg.game === 'monopoly')) {
          message = msg.error || 'The server refused that action.';
          paint();
        }
      }

      function scheduleReconnect() {
        clearTimeout(reconnectTimer);
        if (!alive || !wanted || attempts >= MAX_ATTEMPTS) return;
        attempts += 1;
        reconnectTimer = setTimeout(() => { if (alive && wanted) open(); }, 6000);
      }

      function open() {
        if (!alive || !wanted) return;
        if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) return;
        try {
          socket = new WebSocket(socketUrl());
        } catch {
          connected = false;
          paint();
          scheduleReconnect();
          return;
        }
        const current = socket;
        connectTimer = setTimeout(() => {
          if (current.readyState !== WebSocket.OPEN) current.close();
        }, CONNECT_TIMEOUT);
        current.addEventListener('open', () => {
          clearTimeout(connectTimer);
          if (!alive) return;
          connected = true;
          attempts = 0;
          identify();
          paint();
        });
        current.addEventListener('message', onSocketMessage);
        current.addEventListener('close', event => {
          clearTimeout(connectTimer);
          if (socket !== current) return;
          socket = null;
          connected = false;
          if (event.code === 4403) {
            // The server access rules blocked this network.
            alive = false;
            wanted = false;
            showAccessDenied();
            return;
          }
          if (alive) {
            paint();
            scheduleReconnect();
          }
        });
        current.addEventListener('error', () => {});
      }

      function onFrameMessage(event) {
        if (event.origin !== location.origin || event.source !== frame?.contentWindow) return;
        const data = event.data;
        if (data?.type === 'harbour-city-ready') {
          frameReady = true;
          postState();
        } else if (data?.type === 'harbour-city-action') {
          act(data.action, data.data || {});
        } else if (data?.type === 'harbour-city-rematch') {
          rematch();
        }
      }

      window.addEventListener('message', onFrameMessage);
      frame.addEventListener('load', () => {
        frameReady = true;
        postState();
      });
      q('#mp-leave').addEventListener('click', leaveTable);

      // Another player may host a table while this screen is open, so ask the
      // server for the table state now and then until a board is on screen.
      function pollTable() {
        if (alive && connected && source !== 'solo') send({type: 'arcadePresence', game: 'monopoly'});
      }
      const pollTimer = setInterval(pollTable, 3000);
      window.addEventListener('focus', pollTable);

      paint();
      open();

      this.destroy = () => {
        alive = false;
        wanted = false;
        clearTimeout(reconnectTimer);
        clearTimeout(connectTimer);
        clearInterval(pollTimer);
        window.removeEventListener('focus', pollTable);
        window.removeEventListener('message', onFrameMessage);
        if (onlineState?.seat >= 0) send({type: 'arcadeLeave', game: 'monopoly'});
        local?.stop();
        local = null;
        if (socket) {
          socket.onclose = null;
          socket.close();
          socket = null;
        }
      };
    },
  };
}
