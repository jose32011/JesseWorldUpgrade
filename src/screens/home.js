import icons from '../icons.js';
import {initials} from '../profile-data.js';

export default function homeScreen(ctx) {
  const trainer = ctx.active();
  const count = ctx.trainers().length;

  return {
    html: `
      <div class="hero">
        <section class="hero-main">
          <span class="kicker">${icons.bolt} Trainer lobby</span>
          <h1>Jesse Games</h1>
          <p class="lead">Create your trainer, then play alone or with friends. Host a game or join an open one.</p>
          <div class="hero-actions">
            <button class="btn primary" type="button" data-route="games">${icons.online} Multiplayer</button>
            <button class="btn blue" type="button" data-route="solo">${icons.play} Single player</button>
            <button class="btn ghost" type="button" data-route="create">${icons.plus} ${trainer ? 'New character' : 'Create character'}</button>
          </div>
        </section>

        <aside class="hero-side">
          <div class="trainer-card">
            <div class="trainer-face" aria-hidden="true">${trainer ? ctx.esc(initials(trainer.name)) : '+'}</div>
            <div>
              <p class="name">${trainer ? ctx.esc(trainer.name) : 'No trainer yet'}</p>
              <p class="sub">${trainer ? `${trainer.look.avatar === 'trail' ? 'Red Trail Adventurer' : 'Charcoal Adventurer'} · Lv ${trainer.level || 1} · ${trainer.pokemonCount || 0} Pokémon` : 'Create a character to start'}</p>
            </div>
          </div>
          <div class="divider" role="presentation"></div>
          <div class="mini-stats">
            <div class="mini-stat"><b>${count}</b><span>Trainers</span></div>
            <div class="mini-stat"><b>${trainer ? `Lv ${trainer.level || 1}` : '—'}</b><span>JesseWorld level</span></div>
          </div>
          <button class="btn ${trainer ? 'ghost' : 'grass'} wide" type="button" data-route="create">${trainer ? 'Edit your trainer' : 'Create your first trainer'}</button>
        </aside>
      </div>

      <div class="mode-grid">
        <button class="mode-card" type="button" data-route="solo" style="--accent:#ff9d5c">
          <span class="type-chip" style="--accent:#ff9d5c">Solo</span>
          <span class="mode-icon" style="--accent:#ff9d5c">${icons.flame}</span>
          <h3>Single player</h3>
          <p>Pick a trainer and a world, then play alone. Adventure, build or take a mission.</p>
          <span class="go">Start solo ${icons.arrow}</span>
        </button>

        <button class="mode-card" type="button" data-route="games" style="--accent:#8ec5ff">
          <span class="type-chip" style="--accent:#8ec5ff">Multiplayer</span>
          <span class="mode-icon" style="--accent:#8ec5ff">${icons.drop}</span>
          <h3>Multiplayer</h3>
          <p>Pick a game, select your character, then host a table or join an open one.</p>
          <span class="go">Pick game and character ${icons.arrow}</span>
        </button>

        <button class="mode-card" type="button" data-route="create" style="--accent:#a6e08a">
          <span class="type-chip" style="--accent:#a6e08a">Character</span>
          <span class="mode-icon" style="--accent:#a6e08a">${icons.leaf}</span>
          <h3>Character creation</h3>
          <p>Name your trainer, choose a model, hair, cap and outfit colours.</p>
          <span class="go">Open creator ${icons.arrow}</span>
        </button>
      </div>
    `,
    mount() {},
  };
}
