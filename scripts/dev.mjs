// Start the lobby dev server and the JesseWorld game server together.
// The lobby proxies /api, /multiplayer, /horizon and the other game sockets to
// the game server on port 3001.
//
// When ../jesseworld/.env.voyager exists, the game server uses the Voyager
// PostgreSQL database, like `npm run dev` in the jesseworld folder. That opens
// an SSH tunnel first (ssh asks for the VPS password when the key is not
// accepted) and loads DATABASE_URL from .env.voyager. Set JESSE_DB=file to use
// local file storage instead.
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { connect } from 'node:net';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseEnv } from 'node:util';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const gameDir = resolve(root, process.env.JESSEWORLD_DIR || '../jesseworld');
const gamePort = Number(process.env.JESSE_GAME_PORT || 3001);
const children = [];
let stopping = false;

function portOpen(port) {
  return new Promise(done => {
    const socket = connect({ host: '127.0.0.1', port });
    const finish = open => { socket.destroy(); done(open); };
    socket.setTimeout(400);
    socket.once('connect', () => finish(true));
    socket.once('error', () => finish(false));
    socket.once('timeout', () => finish(false));
  });
}

const sleep = ms => new Promise(done => setTimeout(done, ms));

function start(name, args, options) {
  const child = spawn(process.execPath, args, { stdio: 'inherit', ...options });
  children.push(child);
  child.on('exit', code => {
    if (stopping) return;
    console.error(`[dev] ${name} stopped (exit ${code ?? 'signal'}). Shutting down.`);
    stopAll(code ?? 1);
  });
  return child;
}

function stopAll(code) {
  if (stopping) return;
  stopping = true;
  for (const child of children) {
    if (child.exitCode === null && !child.killed) child.kill();
  }
  process.exitCode = code;
}

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => stopAll(0));
}

function voyagerEnv() {
  if (process.env.JESSE_DB === 'file') return null;
  const config = resolve(gameDir, '.env.voyager');
  if (!existsSync(config)) return null;
  try {
    return parseEnv(readFileSync(config, 'utf8'));
  } catch (error) {
    console.error(`[dev] Could not read ${config}: ${error.message}`);
    return null;
  }
}

async function openDatabaseTunnel(env) {
  const localPort = Number(env.VOYAGER_DB_LOCAL_PORT || 55432);
  if (await portOpen(localPort)) {
    console.log(`[dev] Using the existing PostgreSQL tunnel on port ${localPort}.`);
    return true;
  }
  const script = resolve(gameDir, 'scripts', 'voyager-db.mjs');
  if (!existsSync(script)) {
    console.error(`[dev] Cannot find ${script} to open the Voyager database tunnel.`);
    return false;
  }
  console.log('[dev] Opening SSH tunnel to Voyager PostgreSQL. Enter your VPS SSH password if ssh asks.');
  const tunnel = start('database tunnel', [script, 'tunnel'], { cwd: gameDir, env });
  // Typing a password can take time, so wait up to 2 minutes for the local end.
  for (let tryNo = 0; tryNo < 480 && !stopping; tryNo += 1) {
    if (tunnel.exitCode !== null) return false;
    if (await portOpen(localPort)) {
      await sleep(500);
      return !stopping;
    }
    await sleep(250);
  }
  if (!stopping) console.error(`[dev] The database tunnel did not open port ${localPort}.`);
  return false;
}

async function main() {
  if (await portOpen(gamePort)) {
    console.log(`[dev] Game server is already running on port ${gamePort}.`);
  } else {
    const serverFile = resolve(gameDir, 'server.js');
    if (!existsSync(serverFile)) {
      console.error(`[dev] Cannot find the game server at ${serverFile}.`);
      console.error('[dev] Set JESSEWORLD_DIR to the jesseworld folder and try again.');
      process.exitCode = 1;
      return;
    }

    const voyager = voyagerEnv();
    let gameEnv = { ...process.env, HOST: '127.0.0.1', PORT: String(gamePort) };
    if (voyager) {
      gameEnv = { ...process.env, ...voyager, HOST: '127.0.0.1', PORT: String(gamePort) };
      console.log(`[dev] Using Voyager PostgreSQL (world slot: ${gameEnv.WORLD_ID || 'shared'}).`);
      const tunnelReady = await openDatabaseTunnel(gameEnv);
      if (stopping) return;
      if (!tunnelReady) {
        stopAll(1);
        return;
      }
    } else {
      console.log('[dev] Using local file storage (no .env.voyager, or JESSE_DB=file).');
    }

    console.log(`[dev] Starting JesseWorld game server on http://127.0.0.1:${gamePort} ...`);
    const game = start('game server', ['server.js'], { cwd: gameDir, env: gameEnv });
    let ready = false;
    for (let tryNo = 0; tryNo < 240 && !stopping; tryNo += 1) {
      if (game.exitCode !== null) return;
      if (await portOpen(gamePort)) { ready = true; break; }
      await sleep(250);
    }
    if (!ready) {
      if (!stopping) console.error(`[dev] Game server did not open port ${gamePort}.`);
      stopAll(1);
      return;
    }
  }

  const viteBin = resolve(root, 'node_modules', 'vite', 'bin', 'vite.js');
  if (!existsSync(viteBin)) {
    console.error('[dev] Vite is not installed. Run npm install in the Jesse2 folder.');
    stopAll(1);
    return;
  }
  console.log('[dev] Starting lobby dev server on http://127.0.0.1:5180/ ...');
  start('lobby dev server', [viteBin, '--host', '127.0.0.1'], { cwd: root, env: process.env });
}

await main();
