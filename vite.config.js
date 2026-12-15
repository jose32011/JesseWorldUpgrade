import { defineConfig } from 'vite';

// The lobby is a single page. The hosted-game API and the multiplayer socket
// stay on the JesseWorld game server, so the dev server proxies them.
export default defineConfig({
  server: {
    host: '127.0.0.1',
    port: 5180,
    proxy: {
      '/api': { target: 'http://127.0.0.1:3001', changeOrigin: false },
      '/multiplayer': { target: 'ws://127.0.0.1:3001', ws: true, changeOrigin: true },
      // Pokémon Horizon opens its own socket on /horizon. Only the socket goes
      // to the game server; the game files stay in public/horizon.
      '/horizon': {
        target: 'ws://127.0.0.1:3001',
        ws: true,
        changeOrigin: true,
        bypass: req => (req.headers.upgrade === 'websocket' ? undefined : req.url),
      },
    },
  },
  build: {
    target: 'es2022',
  },
});
