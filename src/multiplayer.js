import {identityToken} from './store.js';
import {isAccessBlocked, showAccessDenied} from './access.js';

// Client for the JesseWorld hosted-game API:
//   GET  /api/games  -> open rooms
//   WS   /multiplayer -> identify, then hostedGameHost / Join / Leave / Start
// The lobby behaves as an offline screen when no server answers.
const CONNECT_TIMEOUT = 4000;

function socketUrl() {
  const url = new URL('/multiplayer', location.href);
  url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
  return url.href;
}

function horizonSocketUrl() {
  const url = new URL('/horizon', location.href);
  url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
  return url.href;
}

function raceSocketUrl() {
  const url = new URL('/multiplayer', location.href);
  url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
  url.searchParams.set('mode', 'racing');
  return url.href;
}

const emptyLive = () => ({uno: null, snakes: null, monopoly: null, yugioh: null, racing: [], horizon: []});

export function createLobby({onChange = () => {}} = {}) {
  const state = {
    status: 'idle',      // idle | connecting | online | offline
    rooms: 'idle',       // idle | loading | ready | error
    roomList: [],
    game: null,
    role: null,
    started: false,
    message: '',
    error: '',
    trainer: null,
    // Live tables on the game server, from the existing presence messages.
    live: emptyLive(),
  };
  let socket = null, wanted = false, reconnectTimer = null, connectTimer = null, attempts = 0;
  let probeTimer = null, hzSocket = null, hzRetry = null;
  let raceSocket = null, raceRetry = null;
  // A closed game server is the normal case while the world is still being
  // built, so stop after a few tries instead of retrying forever.
  const MAX_ATTEMPTS = 3;

  const emit = () => onChange(state);

  function update(patch) {
    Object.assign(state, patch);
    emit();
  }

  function send(message) {
    if (socket?.readyState !== WebSocket.OPEN) return false;
    socket.send(JSON.stringify(message));
    return true;
  }

  function identify() {
    const trainer = state.trainer;
    if (!trainer) return;
    send({type: 'identify', token: identityToken(), name: trainer.name, appearance: trainer.look, level: 1});
  }

  function connect(trainer) {
    update({trainer, live: emptyLive()});
    wanted = true;
    attempts = 0;
    open();
    openHorizon();
    openRace();
  }

  function closeHorizon() {
    clearTimeout(hzRetry);
    hzRetry = null;
    const current = hzSocket;
    hzSocket = null;
    try { current?.close(); } catch {}
  }

  // The Horizon rooms live on the /horizon socket. Ask for the room list and
  // listen for updates so Horizon games show in the lobby too.
  function openHorizon() {
    if (hzSocket || !wanted) return;
    let current;
    try {
      current = new WebSocket(horizonSocketUrl());
    } catch {
      return;
    }
    hzSocket = current;
    current.addEventListener('open', () => {
      if (hzSocket !== current) return;
      try { current.send(JSON.stringify({t: 'rooms'})); } catch {}
    });
    current.addEventListener('message', event => {
      let message;
      try { message = JSON.parse(event.data); } catch { return; }
      if (!message || typeof message !== 'object') return;
      if (message.t === 'rooms' && Array.isArray(message.rooms)) {
        const rooms = message.rooms
          .filter(room => room && room.room && Number(room.count) > 0)
          .map(room => ({room: String(room.room), count: Number(room.count) || 0, names: Array.isArray(room.names) ? room.names : []}));
        tableUpdate({horizon: rooms});
      }
    });
    current.addEventListener('close', event => {
      if (hzSocket !== current) return;
      hzSocket = null;
      if (event.code === 4403) {
        wanted = false;
        showAccessDenied();
        return;
      }
      if (wanted) hzRetry = setTimeout(openHorizon, 6000);
    });
    current.addEventListener('error', () => {});
  }

  function closeRace() {
    clearTimeout(raceRetry);
    raceRetry = null;
    const current = raceSocket;
    raceSocket = null;
    try { current?.close(); } catch {}
  }

  // Race Island rooms live on the race socket. Ask for the race list and keep
  // it fresh so a waiting race shows in the lobby too.
  function openRace() {
    if (raceSocket || !wanted) return;
    let current;
    try {
      current = new WebSocket(raceSocketUrl());
    } catch {
      return;
    }
    raceSocket = current;
    current.addEventListener('open', () => {
      if (raceSocket !== current) return;
      try { current.send(JSON.stringify({type: 'raceList'})); } catch {}
    });
    current.addEventListener('message', event => {
      let message;
      try { message = JSON.parse(event.data); } catch { return; }
      if (!message || typeof message !== 'object') return;
      if (message.type === 'raceList' && Array.isArray(message.rooms)) {
        const rooms = message.rooms
          .filter(room => room && room.code)
          .map(room => ({code: String(room.code), name: String(room.name || 'Racer')}));
        tableUpdate({racing: rooms});
      }
    });
    current.addEventListener('close', event => {
      if (raceSocket !== current) return;
      raceSocket = null;
      if (event.code === 4403) {
        wanted = false;
        showAccessDenied();
        return;
      }
      if (wanted) raceRetry = setTimeout(openRace, 6000);
    });
    current.addEventListener('error', () => {});
  }

  function tableUpdate(patch) {
    const next = {...state.live, ...patch};
    if (JSON.stringify(next) === JSON.stringify(state.live)) return;
    update({live: next});
  }

  // Ask the server for the live table state on every game that has a shared
  // table. The answers reuse the normal presence messages.
  function probe() {
    if (socket?.readyState === WebSocket.OPEN) {
      send({type: 'unoPresence'});
      send({type: 'arcadePresence', game: 'snakes'});
      send({type: 'arcadePresence', game: 'monopoly'});
      send({type: 'arcadePresence', game: 'duel'});
    }
    if (hzSocket?.readyState === WebSocket.OPEN) {
      try { hzSocket.send(JSON.stringify({t: 'rooms'})); } catch {}
    }
    if (raceSocket?.readyState === WebSocket.OPEN) {
      try { raceSocket.send(JSON.stringify({type: 'raceList'})); } catch {}
    }
  }

  function retry() {
    wanted = true;
    attempts = 0;
    open();
  }

  function open() {
    if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) {
      identify();
      return;
    }
    clearTimeout(reconnectTimer);
    update({status: 'connecting', error: ''});
    try {
      socket = new WebSocket(socketUrl());
    } catch {
      update({status: 'offline', error: 'The game server address is not valid.'});
      scheduleReconnect();
      return;
    }
    const current = socket;
    connectTimer = setTimeout(() => {
      if (current.readyState !== WebSocket.OPEN) current.close();
    }, CONNECT_TIMEOUT);

    current.addEventListener('open', () => {
      clearTimeout(connectTimer);
      update({status: 'online', error: ''});
      identify();
      refreshRooms();
      probe();
      clearInterval(probeTimer);
      probeTimer = setInterval(probe, 3000);
    });

    current.addEventListener('message', event => {
      let message;
      try { message = JSON.parse(event.data); } catch { return; }
      if (!message || typeof message !== 'object') return;
      if (message.type === 'welcome') {
        identify();
        probe();
        return;
      }
      if (message.type === 'unoState') {
        const players = Array.isArray(message.players) ? message.players : [];
        tableUpdate({uno: players.length ? {
          count: players.length,
          names: players.map(player => player.name || 'Trainer'),
          started: Boolean(message.started),
          result: message.result || null,
        } : null});
        return;
      }
      if (message.type === 'arcadeState' && (message.game === 'snakes' || message.game === 'monopoly' || message.game === 'duel')) {
        const players = Array.isArray(message.players) ? message.players : [];
        const key = message.game === 'duel' ? 'yugioh' : message.game;
        tableUpdate({[key]: players.length ? {
          count: players.length,
          names: players.map(player => player.name || 'Trainer'),
          started: Boolean(message.started || message.locked),
          locked: Boolean(message.locked),
          result: message.result || null,
        } : null});
        return;
      }
      if (message.type === 'hostedGame') {
        update({
          game: message.game || null,
          role: message.role || null,
          started: Boolean(message.started),
          message: message.message || '',
          error: '',
        });
        refreshRooms();
        return;
      }
      if (message.type === 'hostedGameError' || message.type === 'error') {
        update({error: message.error || message.message || 'The server refused that action.'});
      }
    });

    current.addEventListener('close', event => {
      clearTimeout(connectTimer);
      if (socket !== current) return;
      socket = null;
      if (event.code === 4403) {
        // The server access rules blocked this network.
        wanted = false;
        attempts = MAX_ATTEMPTS;
        clearInterval(probeTimer);
        probeTimer = null;
        closeHorizon();
        closeRace();
        update({status: 'offline', game: null, role: null, live: emptyLive()});
        showAccessDenied();
        return;
      }
      attempts += 1;
      clearInterval(probeTimer);
      probeTimer = null;
      update({status: wanted ? 'offline' : 'idle', game: null, role: null, live: emptyLive()});
      scheduleReconnect();
    });

    current.addEventListener('error', () => {
      // The close event that follows sets the offline state.
    });
  }

  function scheduleReconnect() {
    clearTimeout(reconnectTimer);
    if (!wanted || attempts >= MAX_ATTEMPTS) return;
    reconnectTimer = setTimeout(() => {
      if (wanted) open();
    }, 6000);
  }

  function disconnect() {
    wanted = false;
    attempts = 0;
    clearTimeout(reconnectTimer);
    clearTimeout(connectTimer);
    clearInterval(probeTimer);
    probeTimer = null;
    closeHorizon();
    closeRace();
    socket?.close();
    socket = null;
    update({status: 'idle', game: null, role: null, rooms: 'idle', roomList: [], message: '', error: '', live: emptyLive()});
  }

  async function refreshRooms() {
    update({rooms: 'loading'});
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), CONNECT_TIMEOUT);
      const response = await fetch('/api/games', {signal: controller.signal, cache: 'no-store'});
      clearTimeout(timer);
      if (isAccessBlocked(response.status)) {
        showAccessDenied();
        throw Error('Access is restricted in your region.');
      }
      if (!response.ok) throw Error(`Server replied ${response.status}`);
      const data = await response.json();
      update({rooms: 'ready', roomList: Array.isArray(data.games) ? data.games : [], error: ''});
    } catch {
      update({rooms: 'error', roomList: [], status: state.status === 'online' ? 'online' : 'offline'});
    }
  }

  return {
    state,
    connect,
    retry,
    disconnect,
    refreshRooms,
    probe,
    host: gameName => send({type: 'hostedGameHost', name: gameName}),
    join: gameId => send({type: 'hostedGameJoin', gameId}),
    leave: () => send({type: 'hostedGameLeave'}),
    start: () => send({type: 'hostedGameStart'}),
  };
}
