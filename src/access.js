// The game server uses the JesseWorld access rules (geoblocking, IP allow and
// block rules). A blocked visitor gets HTTP 403 from the server, and open
// sockets are closed with code 4403. Move those players to the same
// access-restricted page the JesseWorld client uses.
export function isAccessBlocked(status) {
  return status === 403;
}

export function showAccessDenied() {
  if (location.pathname === '/access-denied') return;
  location.replace('/access-denied');
}
