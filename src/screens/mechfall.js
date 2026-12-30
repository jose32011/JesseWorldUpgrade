import icons from '../icons.js';

// Jesse Mechfall runs in its own page in public/mechfall. The lobby opens it
// straight away, without the trainer or host/join steps. Its own title menu
// lets the player deploy solo, open the online arena or customize the mech.
export default function mechfallScreen(ctx) {
  const src = '/mechfall/index.html?v=5';

  return {
    html: `
      <div class="hz-shell mech-shell">
        <header class="hz-bar">
          <span class="ball small" aria-hidden="true"></span>
          <div class="hz-title">
            <b>Mechfall</b>
            <small>Jesse Mechfall · Mech Arena</small>
          </div>
          <div class="hz-actions">
            <button class="btn small ghost" type="button" id="mf-reload">${icons.refresh} Restart view</button>
            <button class="btn small primary" type="button" data-route="games">${icons.dice} Games</button>
          </div>
        </header>
        <div class="hz-stage">
          <p class="hz-loading" id="mf-loading"><span class="ball small spin" aria-hidden="true"></span> Loading Mechfall…</p>
          <iframe id="mf-frame" class="hz-frame" src="${ctx.esc(src)}" title="Jesse Mechfall" allow="autoplay; fullscreen; gamepad" allowfullscreen></iframe>
        </div>
      </div>
    `,

    mount(root) {
      const frame = root.querySelector('#mf-frame');
      const loading = root.querySelector('#mf-loading');
      if (!frame) return;

      frame.addEventListener('load', () => loading?.classList.add('is-hidden'));
      root.querySelector('#mf-reload')?.addEventListener('click', () => {
        loading?.classList.remove('is-hidden');
        frame.src = `/mechfall/index.html?restart=${Date.now()}`;
        ctx.toast('Mechfall view restarted.');
      });
    },
  };
}
