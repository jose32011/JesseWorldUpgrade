import icons from '../icons.js';

// Shown when the game server blocks this network (geoblocking or an IP rule).
export default function accessDeniedScreen(ctx) {
  return {
    html: `
      <section class="panel access-denied">
        <span class="kicker">${icons.close} Access restricted</span>
        <h1>Access restricted</h1>
        <p class="lead">This game is not available from your network. Contact the administrator.</p>
        <div class="step-nav" style="justify-content:center">
          <button class="btn primary" type="button" id="retry">${icons.refresh} Try again</button>
        </div>
      </section>`,

    mount(root) {
      root.querySelector('#retry').addEventListener('click', () => location.replace('/'));
    },
  };
}
