import icons from '../icons.js';
import {flowSteps} from '../steps.js';
import {readChoice} from '../games-data.js';
import {showAccessDenied} from '../access.js';
import {createRaceView} from '../racing/view.js';
import {RACE_CARS, RACE_LAPS, RACE_TRACKS, raceCarType, raceLap, raceTrack} from '../racing/tracks.js';

// Racing · Race Island. The race rooms live on the JesseWorld race socket
// (/multiplayer?mode=racing). The server drives both cars and sends the race
// state; this screen draws the track and sends each driver's input.
const CAR_KEY = 'jesse-racing-car-v1';
const TRACK_KEY = 'jesse-racing-track-v1';
const INTENT_KEY = 'jesse-racing-intent-v1';
const CONNECT_TIMEOUT = 6000;
const MAX_ATTEMPTS = 3;

function raceSocketUrl() {
  const url = new URL('/multiplayer', location.href);
  url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
  url.searchParams.set('mode', 'racing');
  return url.href;
}

function readStored(key, fallback, list, idOf = item => item) {
  try {
    const value = localStorage.getItem(key);
    if (list.some(item => idOf(item) === value)) return value;
  } catch {}
  return fallback;
}

function readIntent() {
  try {
    const value = sessionStorage.getItem(INTENT_KEY) || '';
    sessionStorage.removeItem(INTENT_KEY);
    if (value === 'host') return 'host';
    if (value.startsWith('join:')) return value;
  } catch {}
  return 'auto';
}

export default function racingScreen(ctx) {
  const trainer = ctx.active();
  const choice = readChoice();
  const online = choice?.gameId === 'racing' && choice.mode === 'online';
  let carId = readStored(CAR_KEY, RACE_CARS[0].id, RACE_CARS);
  let trackId = readStored(TRACK_KEY, RACE_TRACKS[0].id, RACE_TRACKS);
  const pendingIntent = readIntent();

  return {
    html: `
      ${flowSteps('play')}
      <header class="screen-head">
        <span class="kicker">${icons.car} Racing</span>
        <h1>Race Island</h1>
        <p class="lead">${trainer
          ? (online
            ? `${ctx.esc(trainer.name)}, you enter the online race. Choose a car and a track. Race the other trainer over ${RACE_LAPS} laps.`
            : `${ctx.esc(trainer.name)}, choose a car and a track. The race opens for two online racers. Host a race, or join a trainer who is waiting.`)
          : 'Create a trainer before you race.'}</p>
      </header>
      ${trainer ? `
      <div class="hz-shell race-shell">
        <header class="hz-bar">
          <span class="ball small" aria-hidden="true"></span>
          <div class="hz-title">
            <b>Racing · Race Island</b>
            <small id="race-bar-note">${online ? 'Online race · 2 racers' : 'Race room · 2 racers'}</small>
          </div>
          <div class="hz-meta">
            <span class="hz-chip"><b>${ctx.esc(trainer.name)}</b><small>Trainer</small></span>
            <span class="hz-chip hz-world"><b id="race-bar-track">${ctx.esc(raceTrack(trackId).name)}</b><small>Track</small></span>
          </div>
          <div class="hz-actions">
            <button class="btn small ghost" type="button" id="race-leave" hidden>Leave race</button>
            <button class="btn small primary" type="button" data-route="games">${icons.dice} Games</button>
          </div>
        </header>
        <div class="hz-stage race-stage">
          <section class="race-garage" id="race-garage">
            <span class="kicker">${icons.car} Race Island garage</span>
            <h2>Choose your car and track</h2>
            <p class="race-status" id="race-status" role="status">Ready. Pick a car, then host or join a race.</p>
            <div class="race-cars" id="race-cars">
              ${RACE_CARS.map(car => `
                <button type="button" class="race-car-pick" data-car="${car.id}" aria-pressed="${car.id === carId}">
                  <span class="race-car-swatch" style="background:#${car.color.toString(16).padStart(6, '0')}"></span>
                  <b>${ctx.esc(car.name)}</b>
                  <small>${ctx.esc(car.description)}</small>
                  <small>${Math.round(car.speed * 3.6)} km/h · Boost ${Math.round(car.boost * 3.6)}</small>
                </button>`).join('')}
            </div>
            <label class="race-track-pick">
              <span>Track · ${RACE_TRACKS.length} layouts and themes</span>
              <select id="race-track">
                ${RACE_TRACKS.map(track => `<option value="${track.id}"${track.id === trackId ? ' selected' : ''}>${ctx.esc(track.name)}${track.tunnels ? ' · Tunnels' : ''}</option>`).join('')}
              </select>
            </label>
            <div class="race-garage-actions">
              <button class="btn primary" type="button" id="race-go">${pendingIntent.startsWith('join:') ? `Join race ${ctx.esc(pendingIntent.slice(5).toUpperCase())}` : 'Host or join race'}</button>
              <button class="btn ghost" type="button" data-route="games">Back to Games</button>
            </div>
            <div class="race-wait" id="race-wait" hidden></div>
          </section>
          <div id="race-host" class="race-host" hidden></div>
          <div id="race-hud" class="race-hud" hidden>
            <div class="race-hud-top">
              <b id="race-hud-track"></b>
              <span id="race-hud-pos"></span>
            </div>
            <div class="race-countdown" id="race-countdown"></div>
            <div class="race-hud-bottom">
              <span id="race-hud-lap"></span>
              <span id="race-hud-speed"></span>
              <label class="race-boost">Boost <progress id="race-hud-boost" max="100" value="100"></progress></label>
            </div>
            <p class="race-hint">A / ← steer · D / → steer · S / ↓ brake · Shift boost · Space spin · F fire · R respawn</p>
            <div class="race-touch" id="race-touch">
              <button type="button" data-key="ArrowLeft">◀</button>
              <button type="button" data-key="ArrowRight">▶</button>
              <button type="button" data-key="ArrowDown">Brake</button>
              <button type="button" data-key="ShiftLeft">Boost</button>
              <button type="button" data-key="Space">Spin</button>
              <button type="button" data-key="KeyF">Fire</button>
            </div>
          </div>
          <div class="race-result" id="race-result" hidden>
            <div class="race-result-card">
              <h2 id="race-result-title">Race finished</h2>
              <p id="race-result-text"></p>
              <button class="btn primary wide" type="button" id="race-again">Race again</button>
              <button class="btn ghost wide" type="button" data-route="games">Back to Games</button>
            </div>
          </div>
        </div>
      </div>` : `<div class="empty-state">
          <p style="margin:0 0 12px">Create a trainer. That is step 1 of the lobby.</p>
          <button class="btn primary" type="button" data-route="create">${icons.plus} Create a trainer</button>
        </div>`}
    `,

    mount(root) {
      if (!trainer) return;
      const q = selector => root.querySelector(selector);
      const garage = q('#race-garage');
      const statusEl = q('#race-status');
      const waitEl = q('#race-wait');
      const goButton = q('#race-go');
      const hostEl = q('#race-host');
      const hud = q('#race-hud');
      const resultEl = q('#race-result');
      const leaveButton = q('#race-leave');
      const trackSelect = q('#race-track');
      const barTrack = q('#race-bar-track');
      const hudTrack = q('#race-hud-track');
      const hudPos = q('#race-hud-pos');
      const countdownEl = q('#race-countdown');
      const hudLap = q('#race-hud-lap');
      const hudSpeed = q('#race-hud-speed');
      const hudBoost = q('#race-hud-boost');
      const touch = q('#race-touch');

      let alive = true;
      let socket = null;
      let connected = false;
      let wanted = false;
      let attempts = 0;
      let retryTimer = null;
      let connectTimer = null;
      let selfId = null;
      let pendingStart = false;
      let intent = pendingIntent;
      let discovering = false;
      let roomState = null;
      let seat = -1;
      let startTimer = null;
      let startCode = null;
      let reopening = false;
      let view = null;
      let frame = 0;
      let lastFrame = 0;
      let inputTimer = null;
      const held = new Set();

      function send(data) {
        if (!socket || socket.readyState !== WebSocket.OPEN) return false;
        socket.send(JSON.stringify(data));
        return true;
      }

      function setStatus(text) {
        if (statusEl) statusEl.textContent = text;
      }

      function showGarage(show) {
        garage.hidden = !show;
        hostEl.hidden = show;
        hud.hidden = show;
        if (show) resultEl.hidden = true;
        leaveButton.hidden = show;
      }

      function chooseCar(id) {
        if (!RACE_CARS.some(car => car.id === id)) return;
        carId = id;
        try { localStorage.setItem(CAR_KEY, carId); } catch {}
        root.querySelectorAll('.race-car-pick').forEach(button => {
          button.setAttribute('aria-pressed', String(button.dataset.car === carId));
        });
      }

      function chooseTrack(id) {
        if (!RACE_TRACKS.some(track => track.id === id)) return;
        trackId = id;
        try { localStorage.setItem(TRACK_KEY, trackId); } catch {}
        barTrack.textContent = raceTrack(trackId).name;
        hudTrack.textContent = raceTrack(trackId).name;
        if (hostEl && !hostEl.hidden) view?.setTrack(trackId);
      }

      function ensureView() {
        if (view || !hostEl) return;
        view = createRaceView(hostEl);
        if (view) view.setTrack(trackId);
      }

      function hostRace() {
        discovering = false;
        send({type: 'raceHost', track: trackId, car: carId, name: trainer.name});
        setStatus('Opening a new race…');
      }

      function joinRace(code) {
        discovering = false;
        send({type: 'raceJoin', code: String(code || '').toUpperCase(), car: carId, name: trainer.name});
        setStatus(`Joining race ${String(code || '').toUpperCase()}…`);
      }

      function autoFind() {
        discovering = true;
        send({type: 'raceList'});
        setStatus('Looking for an open race…');
      }

      function startMatch() {
        if (!connected || !selfId) {
          pendingStart = true;
          return;
        }
        pendingStart = false;
        if (intent.startsWith('join:')) joinRace(intent.slice(5));
        else if (intent === 'host') hostRace();
        else autoFind();
        intent = 'auto';
      }

      function openSocket() {
        if (!alive || !wanted) return;
        if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) return;
        clearTimeout(connectTimer);
        let current;
        try {
          current = new WebSocket(raceSocketUrl());
        } catch {
          setStatus('The race server address is not valid.');
          return;
        }
        socket = current;
        connectTimer = setTimeout(() => {
          if (current.readyState !== WebSocket.OPEN) current.close();
        }, CONNECT_TIMEOUT);
        current.addEventListener('open', () => {
          clearTimeout(connectTimer);
          if (socket !== current) return;
          connected = true;
          attempts = 0;
          selfId = null;
          if (pendingStart) startMatch();
        });
        current.addEventListener('message', event => {
          if (socket !== current) return;
          let msg;
          try { msg = JSON.parse(event.data); } catch { return; }
          if (msg && typeof msg === 'object') receive(msg);
        });
        current.addEventListener('close', event => {
          clearTimeout(connectTimer);
          if (socket !== current) return;
          socket = null;
          connected = false;
          selfId = null;
          clearTimeout(startTimer);
          startTimer = null;
          if (event.code === 4403) {
            alive = false;
            wanted = false;
            showAccessDenied();
            return;
          }
          if (!alive || !wanted) return;
          roomState = null;
          showGarage(true);
          setStatus('The race server connection closed. Trying to reconnect…');
          if (attempts < MAX_ATTEMPTS) {
            attempts += 1;
            retryTimer = setTimeout(openSocket, 5000);
          } else {
            setStatus('The race server is offline. Press Host or join race to try again.');
            pendingStart = false;
            goButton.disabled = false;
          }
        });
        current.addEventListener('error', () => {});
      }

      function receive(msg) {
        if (msg.type === 'raceWelcome') {
          selfId = msg.id;
          if (pendingStart) startMatch();
          return;
        }
        if (msg.type === 'raceList') {
          if (!discovering || roomState) return;
          const rooms = Array.isArray(msg.rooms) ? msg.rooms : [];
          if (rooms.length) joinRace(rooms[0].code);
          else hostRace();
          return;
        }
        if (msg.type === 'raceError') {
          const text = msg.error || 'The server refused that action.';
          // Stale input packets can arrive just after a race closes.
          if (/Join a race first|Leave your current race first/i.test(text)) return;
          if (roomState) {
            waitEl.textContent = text;
          } else {
            setStatus(text);
            discovering = false;
            pendingStart = false;
            goButton.disabled = false;
          }
          return;
        }
        if (msg.type === 'raceClosed') {
          if (reopening) return;
          clearTimeout(startTimer);
          startTimer = null;
          startCode = null;
          roomState = null;
          discovering = false;
          showGarage(true);
          waitEl.hidden = true;
          goButton.hidden = false;
          setStatus(String(msg.message || 'The race closed.').replace(/\s*Talk to the host bot to race again\.?$/i, ''));
          return;
        }
        if (msg.type === 'raceState') handleState(msg);
      }

      function handleState(msg) {
        roomState = msg;
        const players = Array.isArray(msg.players) ? msg.players : [];
        seat = players.findIndex(player => player.id === selfId);
        if (msg.track && msg.track !== trackId) chooseTrack(msg.track);

        if (msg.phase === 'waiting') {
          showGarage(true);
          waitEl.hidden = false;
          goButton.hidden = true;
          const waiting = players.map(player => player.name || 'Racer').join(' + ') || 'You';
          waitEl.innerHTML = `
            <p><b>Join code: <span class="race-code">${ctx.esc(msg.code || '')}</span></b></p>
            <p class="sub">${ctx.esc(waiting)} · ${players.length}/2 racers · ${ctx.esc(raceTrack(msg.track).name)}</p>
            <p class="sub">${players.length < 2 ? 'Share this code with a friend, or wait for a trainer in the Games lobby to join.' : 'Both racers are ready. The race starts now…'}</p>`;
          setStatus(players.length < 2 ? 'Waiting for a second racer to join…' : 'Both racers are ready!');
          leaveButton.hidden = false;
          if (players.length === 2 && players[0]?.id === selfId && startCode !== msg.code) {
            startCode = msg.code;
            clearTimeout(startTimer);
            startTimer = setTimeout(() => {
              startTimer = null;
              if (alive && roomState?.phase === 'waiting' && roomState.code === msg.code) send({type: 'raceStart'});
            }, 900);
          }
          return;
        }

        clearTimeout(startTimer);
        startTimer = null;
        ensureView();
        view?.setTrack(msg.track || trackId);
        view?.setCars(msg.cars || []);
        showGarage(false);
        leaveButton.hidden = false;
        hudTrack.textContent = raceTrack(msg.track || trackId).name;
        updateHud(msg);
        if (msg.phase === 'finished') {
          hud.hidden = true;
          showResult(msg, players);
        } else {
          resultEl.hidden = true;
        }
      }

      function updateHud(msg) {
        const cars = Array.isArray(msg.cars) ? msg.cars : [];
        const player = seat >= 0 ? cars[seat] : cars[0];
        const players = Array.isArray(msg.players) ? msg.players : [];
        if (msg.phase === 'countdown') countdownEl.textContent = `Starting in ${Math.max(1, Math.ceil(msg.countdown || 0))}…`;
        else countdownEl.textContent = '';
        if (!player) {
          hudPos.textContent = '';
          hudLap.textContent = '';
          hudSpeed.textContent = '';
          return;
        }
        const place = 1 + cars.filter((car, index) => index < players.length && index !== seat && (car.distance || 0) > (player.distance || 0)).length;
        hudPos.textContent = `${place} / ${Math.max(2, players.length)}`;
        hudLap.textContent = `Lap ${raceLap(player.distance || 0)} / ${RACE_LAPS}`;
        hudSpeed.textContent = `${Math.round((player.speed || 0) * 3.6)} km/h`;
        hudBoost.value = Math.round(player.boostEnergy ?? 100);
      }

      function showResult(msg, players) {
        const winner = msg.winner || null;
        const won = Boolean(winner && winner.seat === seat);
        q('#race-result-title').textContent = winner
          ? (won ? `🏆 You win the ${RACE_LAPS}-lap race!` : `🏁 ${winner.name || 'The other racer'} wins`)
          : 'Race finished';
        const car = seat >= 0 ? msg.cars?.[seat]?.car : null;
        q('#race-result-text').textContent = winner
          ? `${raceTrack(msg.track).name} · ${raceCarType(car).name}${players.length > 1 ? ` · ${players.length} racers` : ''}`
          : 'The race is over.';
        resultEl.hidden = false;
        hud.hidden = true;
      }

      function inputState() {
        return {
          left: held.has('ArrowLeft') || held.has('KeyA'),
          right: held.has('ArrowRight') || held.has('KeyD'),
          brake: held.has('ArrowDown') || held.has('KeyS'),
          boost: held.has('ShiftLeft') || held.has('ShiftRight'),
          fire: held.has('KeyF'),
          spin: held.has('Space'),
          reset: held.has('KeyR'),
        };
      }

      function sendInput() {
        if (!alive || !connected || roomState?.phase !== 'racing') return;
        send({type: 'raceInput', ...inputState()});
      }

      function leaveRace() {
        wanted = false;
        if (roomState) send({type: 'raceLeave'});
        ctx.go('games');
      }

      function raceAgain() {
        reopening = true;
        held.clear();
        send({type: 'raceLeave'});
        roomState = null;
        seat = -1;
        resultEl.hidden = true;
        showGarage(true);
        goButton.hidden = true;
        setStatus('Opening a new race…');
        setTimeout(() => {
          reopening = false;
          discovering = false;
          intent = 'auto';
          if (alive && connected && selfId) autoFind();
          else if (alive) { pendingStart = true; openSocket(); }
        }, 350);
      }

      // ---------- page controls ----------
      root.querySelectorAll('.race-car-pick').forEach(button => {
        button.addEventListener('click', () => chooseCar(button.dataset.car));
      });
      trackSelect.addEventListener('change', () => chooseTrack(trackSelect.value));
      goButton.addEventListener('click', () => {
        goButton.disabled = true;
        attempts = 0;
        wanted = true;
        pendingStart = true;
        setStatus('Connecting to the race server…');
        if (connected && selfId) startMatch();
        else openSocket();
      });
      leaveButton.addEventListener('click', leaveRace);
      q('#race-again').addEventListener('click', raceAgain);

      // Keyboard driving: only capture keys while the track is on screen.
      const driveKeys = new Set(['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'Space', 'KeyF', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyR', 'ShiftLeft', 'ShiftRight']);
      const onKeyDown = event => {
        if (hostEl.hidden || resultEl.hidden === false) return;
        if (!driveKeys.has(event.code)) return;
        event.preventDefault();
        held.add(event.code);
      };
      const onKeyUp = event => {
        held.delete(event.code);
      };
      const onBlur = () => held.clear();
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);
      window.addEventListener('blur', onBlur);

      const onTouchStart = event => {
        const button = event.target.closest('button[data-key]');
        if (!button) return;
        event.preventDefault();
        button.setPointerCapture?.(event.pointerId);
        held.add(button.dataset.key);
      };
      const onTouchEnd = event => {
        const button = event.target.closest('button[data-key]');
        if (!button) return;
        held.delete(button.dataset.key);
      };
      touch.addEventListener('pointerdown', onTouchStart);
      touch.addEventListener('pointerup', onTouchEnd);
      touch.addEventListener('pointercancel', onTouchEnd);
      touch.addEventListener('lostpointercapture', onTouchEnd);

      const loop = now => {
        if (!alive) return;
        frame = requestAnimationFrame(loop);
        const dt = Math.min(0.1, (now - lastFrame) / 1000 || 0);
        lastFrame = now;
        const show = roomState && (roomState.phase === 'countdown' || roomState.phase === 'racing' || roomState.phase === 'finished');
        if (show && view && !hostEl.hidden) view.update(dt, roomState.cars || [], seat >= 0 ? seat : 0, true);
      };
      frame = requestAnimationFrame(loop);
      inputTimer = setInterval(sendInput, 50);

      this.destroy = () => {
        alive = false;
        wanted = false;
        clearTimeout(retryTimer);
        clearTimeout(connectTimer);
        clearTimeout(startTimer);
        clearInterval(inputTimer);
        cancelAnimationFrame(frame);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
        window.removeEventListener('blur', onBlur);
        touch.removeEventListener('pointerdown', onTouchStart);
        touch.removeEventListener('pointerup', onTouchEnd);
        touch.removeEventListener('pointercancel', onTouchEnd);
        touch.removeEventListener('lostpointercapture', onTouchEnd);
        if (roomState) send({type: 'raceLeave'});
        socket?.close();
        socket = null;
        view?.dispose();
        view = null;
      };

      chooseCar(carId);
      chooseTrack(trackId);
    },
  };
}
