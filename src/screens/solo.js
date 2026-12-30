import icons from '../icons.js';
import {MODES, initials, cleanName} from '../profile-data.js';
import {gameById, readChoice, saveChoice} from '../games-data.js';
import {setWorldLaunch} from '../world-launch.js';
import {flowSteps} from '../steps.js';

const KEY = 'jesse-games-solo-v1';

export default function soloScreen(ctx) {
  const trainers = ctx.trainers();
  const choice = readChoice();
  const chosenGame = choice ? gameById(choice.gameId) : null;
  let last = {};
  try { last = JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch {}
  let trainerId = ctx.active()?.id || trainers[0]?.id || null;
  let mode = Object.hasOwn(MODES, last?.mode) ? last.mode : 'adventure';
  let worldName = typeof last?.worldName === 'string' && last.worldName.trim() ? last.worldName.trim() : 'Monster Island';

  return {
    html: `
      ${flowSteps('play')}
      <header class="screen-head">
        <span class="kicker">${icons.solo} Single player</span>
        <h1>Start a solo adventure</h1>
        <p class="lead">${chosenGame ? `Solo session for ${ctx.esc(chosenGame.name)}. ` : ''}Choose your trainer, a mode and a world. This step saves the setup for the world that comes next.</p>
      </header>

      <div class="solo-grid">
        <section class="panel">
          <div class="panel-head">
            <div><h2>Who is playing?</h2><p class="sub">Pick one of your saved trainers.</p></div>
            <button class="btn small ghost" type="button" data-route="create">${icons.plus} New</button>
          </div>
          <div class="chip-set" id="trainer-chips"></div>
          ${trainers.length ? '' : '<div class="empty-state" style="margin-top:12px">No trainers yet. Create one before you start.</div>'}

          <div class="panel-head" style="margin-top:20px;margin-bottom:10px">
            <div><h2>Game mode</h2><p class="sub">You can change this before every session.</p></div>
          </div>
          <div id="mode-options"></div>

          <label class="field" style="margin-top:6px">
            <span>World name</span>
            <input id="world-name" type="text" maxlength="32" value="${ctx.esc(worldName)}" />
          </label>
        </section>

        <aside class="panel" id="summary"></aside>
      </div>
    `,

    mount(root) {
      const q = selector => root.querySelector(selector);
      const trainerChips = q('#trainer-chips');
      const modeOptions = q('#mode-options');
      const summary = q('#summary');
      const worldInput = q('#world-name');

      function activeTrainer() {
        return ctx.trainers().find(trainer => trainer.id === trainerId) || null;
      }

      function paintTrainers() {
        const trainers = ctx.trainers();
        if (!trainers.length) {
          trainerChips.innerHTML = '';
          return;
        }
        trainerChips.innerHTML = trainers.map(trainer => `
          <button type="button" class="chip" data-id="${trainer.id}" aria-pressed="${trainer.id === trainerId}">
            <span aria-hidden="true">${ctx.esc(initials(trainer.name))}</span> ${ctx.esc(trainer.name)}
          </button>`).join('');
      }

      function paintModes() {
        modeOptions.innerHTML = Object.entries(MODES).map(([key, item]) => `
          <button type="button" class="mode-option" data-mode="${key}" aria-pressed="${key === mode}">
            <span class="dot" aria-hidden="true">${key === 'creative' ? icons.leaf : icons.flame}</span>
            <span><b>${ctx.esc(item.label)}</b><small>${ctx.esc(item.note)}</small></span>
          </button>`).join('');
      }

      function paintSummary() {
        const trainer = activeTrainer();
        summary.innerHTML = `
          <div class="panel-head"><div><h2>Session</h2><p class="sub">Ready when you are.</p></div></div>
          <div class="trainer-card">
            <div class="trainer-face" aria-hidden="true">${trainer ? ctx.esc(initials(trainer.name)) : '?'}</div>
            <div>
              <p class="name">${trainer ? ctx.esc(trainer.name) : 'No trainer'}</p>
              <p class="sub">${trainer ? (trainer.look.avatar === 'trail' ? 'Red Trail Adventurer' : 'Charcoal Adventurer') : 'Create a trainer first'}</p>
            </div>
          </div>
          <div class="divider"></div>
          ${chosenGame ? `<p class="sub" style="margin:0 0 8px;font-size:12.5px">Game: <b>${ctx.esc(chosenGame.name)}</b></p>` : ''}
          <div class="mini-stats">
            <div class="mini-stat"><b>${ctx.esc(MODES[mode].label)}</b><span>Mode</span></div>
            <div class="mini-stat"><b style="font-size:15px;word-break:break-word">${ctx.esc(worldName)}</b><span>World</span></div>
          </div>
          <button class="btn primary wide" type="button" id="start" style="margin-top:14px"${trainer ? '' : ' disabled'}>${icons.play} Start adventure</button>
          <p class="sub" style="margin:10px 0 0;font-size:12px;color:var(--muted);line-height:1.5">The lobby saves this setup. Start adventure opens the world for your trainer.</p>
          <p id="start-status" role="status" style="margin:8px 0 0;font-size:13px;font-weight:700;color:var(--grass)"></p>
        `;
        q('#start')?.addEventListener('click', start);
      }

      function start() {
        const trainer = activeTrainer();
        if (!trainer) return;
        const session = {
          trainerId: trainer.id,
          name: cleanName(trainer.name),
          look: trainer.look,
          mode,
          worldName: cleanName(worldName, 'Monster Island'),
          game: chosenGame?.id || null,
          savedAt: new Date().toISOString(),
        };
        try {
          localStorage.setItem(KEY, JSON.stringify(session));
          q('#start-status').textContent = `${session.mode === 'creative' ? 'Creative' : 'Adventure'} saved for ${session.name}.`;
          ctx.toast('Solo setup saved.');
        } catch {
          ctx.toast('This browser blocked local storage.');
        }
        // Chess, UNO, Snakes and Horizon open their own solo screens instead of a staged setup.
        if (chosenGame?.id === 'chess') { saveChoice('chess', 'solo'); ctx.go('chess'); }
        else if (chosenGame?.id === 'pokechess') { saveChoice('pokechess', 'solo'); ctx.go('pokechess'); }
        else if (chosenGame?.id === 'uno') { saveChoice('uno', 'solo'); ctx.go('uno'); }
        else if (chosenGame?.id === 'snakes') { saveChoice('snakes', 'solo'); ctx.go('snakes'); }
        else if (chosenGame?.id === 'monopoly') { saveChoice('monopoly', 'solo'); ctx.go('monopoly'); }
        else if (chosenGame?.id === 'horizon') { saveChoice('horizon', 'solo'); ctx.go('horizon'); }
        else if (chosenGame?.id === 'mechfall') { saveChoice('mechfall', 'solo'); ctx.go('mechfall'); }
        // Yu-Gi-Oh! and Racing need a second online trainer, so they open their host/join screen.
        else if (chosenGame?.id === 'yugioh' || chosenGame?.id === 'racing') {
          saveChoice(chosenGame.id, 'online');
          ctx.toast(`${chosenGame.name} opens the multiplayer host/join screen.`);
          ctx.go(chosenGame.id);
        }
        // JesseWorld is the solo adventure when no other game is chosen.
        else if (!chosenGame || chosenGame.id === 'jesseworld') {
          setWorldLaunch({shared: false});
          ctx.go('jesseworld');
        }
      }

      trainerChips.addEventListener('click', event => {
        const button = event.target.closest('button[data-id]');
        if (!button) return;
        trainerId = button.dataset.id;
        ctx.setActiveTrainer(trainerId);
        ctx.syncChrome();
        paintTrainers();
        paintSummary();
      });

      modeOptions.addEventListener('click', event => {
        const button = event.target.closest('button[data-mode]');
        if (!button) return;
        mode = button.dataset.mode;
        paintModes();
        paintSummary();
      });

      worldInput.addEventListener('input', () => {
        worldName = worldInput.value;
        const stats = summary.querySelectorAll('.mini-stat b')[1];
        if (stats) stats.textContent = worldName.trim() || 'Monster Island';
      });

      paintTrainers();
      paintModes();
      paintSummary();
    },
  };
}
