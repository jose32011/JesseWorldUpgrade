// The game server uses the JesseWorld access rules (geoblocking, IP allow and
// block rules). A blocked visitor gets HTTP 403 from the server, and open
// sockets are closed with code 4403. Move those players to the same
// access-restricted page the JesseWorld client uses.
export function isAccessBlocked(status) {
  return status === 403;
}

export function showAccessDenied() {
  if (location.pathname === '/access-denied' || location.hash === '#/access-denied') return;
  location.replace('/access-denied');
}

// While access is restricted, ask the game server again every few seconds.
// As soon as the administrator allows this network, reload into the lobby.
export function watchAccessRestored(onRestored = () => location.replace('/')) {
  let stopped = false;
  let timer = null;
  async function check() {
    if (stopped) return;
    try {
      const response = await fetch('/api/games', {cache: 'no-store'});
      if (!stopped && response.status !== 403) {
        stopped = true;
        clearTimeout(timer);
        onRestored();
        return;
      }
    } catch {}
    if (!stopped) timer = setTimeout(check, 3000);
  }
  check();
  return () => {
    stopped = true;
    clearTimeout(timer);
  };
}
