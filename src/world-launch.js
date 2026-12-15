// The lobby hands the JesseWorld screen its start setup: a solo trip or a room.
// It lives in sessionStorage so it lasts for this tab only.
const LAUNCH_KEY = 'jesse-games-world-launch-v1';
const MAX_AGE = 30 * 60 * 1000;

export function setWorldLaunch(value) {
  try {
    sessionStorage.setItem(LAUNCH_KEY, JSON.stringify({...value, at: Date.now()}));
  } catch {}
}

export function readWorldLaunch() {
  try {
    const value = JSON.parse(sessionStorage.getItem(LAUNCH_KEY) || 'null');
    if (!value || typeof value !== 'object') return null;
    if (Date.now() - Number(value.at || 0) > MAX_AGE) return null;
    return value;
  } catch {
    return null;
  }
}
