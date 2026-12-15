import {identityToken, appearanceFromLook} from './store.js';
import {showAccessDenied} from './access.js';

// One WebSocket to the JesseWorld game server on /multiplayer. It identifies
// the trainer as soon as it opens, and reconnects a few times if the link drops.
export function socketUrl() {
  const url = new URL('/multiplayer', location.href);
  url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
  return url.href;
}

export function openTableSocket({trainer, onOpen = () => {}, onMessage = () => {}, onClose = () => {}}) {
  let socket = null;
  let alive = true;
  let attempts = 0;
  let timer = null;

  function send(data) {
    if (socket?.readyState !== WebSocket.OPEN) return false;
    socket.send(JSON.stringify(data));
    return true;
  }

  function identify() {
    if (!trainer) return;
    send({type: 'identify', token: identityToken(), name: trainer.name, appearance: appearanceFromLook(trainer.look), level: trainer.level || 1});
  }

  function open() {
    if (!alive) return;
    let current;
    try {
      current = new WebSocket(socketUrl());
    } catch {
      onClose('offline');
      return;
    }
    socket = current;
    current.addEventListener('open', () => {
      if (!alive || socket !== current) return;
      attempts = 0;
      identify();
      onOpen();
    });
    current.addEventListener('message', event => {
      let message;
      try { message = JSON.parse(event.data); } catch { return; }
      if (message && typeof message === 'object') onMessage(message);
    });
    current.addEventListener('close', event => {
      if (socket !== current) return;
      socket = null;
      if (!alive) return;
      // 4403 means the server access rules blocked this network.
      if (event.code === 4403) {
        alive = false;
        onClose('blocked');
        showAccessDenied();
        return;
      }
      onClose('closed');
      if (attempts < 3) {
        attempts += 1;
        timer = setTimeout(open, 5000);
      }
    });
    current.addEventListener('error', () => {});
  }

  open();

  return {
    send,
    close() {
      alive = false;
      clearTimeout(timer);
      const current = socket;
      socket = null;
      try { current?.close(); } catch {}
    },
  };
}
