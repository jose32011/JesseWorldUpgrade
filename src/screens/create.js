import icons from '../icons.js';
import {createCharacterPreview} from '../preview.js';
import {MODELS, HAIRSTYLES, CAPS, DEFAULT_LOOK, initials, cleanName} from '../profile-data.js';
import {flowSteps} from '../steps.js';

export default function createScreen(ctx) {
  const saved = ctx.trainers();
  let editingId = null;
  let look = {...DEFAULT_LOOK};
  let name = '';
  let preview = null;

  return {
    html: `
      ${flowSteps('trainer')}
      <header class="screen-head">
        <span class="kicker">${icons.trainer} Character creation</span>
        <h1>Create your trainer</h1>
        <p class="lead">Name your trainer and change the look. The preview uses the game's own rigged model.</p>
      </header>

      <div class="create-grid">
        <section class="preview-wrap">
          <div class="preview-stage">
            <div id="preview-canvas" style="position:absolute;inset:0"></div>
            <div class="preview-loader"><span class="ball spin small" aria-hidden="true"></span><span>Loading model</span></div>
            <div class="preview-badge">
              <span class="name-tag" id="badge-name">New trainer</span>
              <span class="lvl-tag">LV 1</span>
            </div>
          </div>
          <div class="preview-foot">
            <span id="model-note">Charcoal Adventurer · hoodie and cargo trousers</span>
          </div>
        </section>

        <section class="panel">
          <div class="panel-head">
            <div>
              <h2>Look and name</h2>
              <p class="sub">Your trainer, save and Pokémon are stored in the JesseWorld database.</p>
            </div>
            <span class="status-line" id="edit-state">New character</span>
          </div>

          <label class="field">
            <span>Trainer name</span>
            <input id="t-name" type="text" maxlength="24" placeholder="Type a name" autocomplete="nickname" />
          </label>

          <div class="field">
            <span class="label">Player model</span>
            <div class="chip-set" id="model-chips"></div>
          </div>

          <div class="field" id="hair-field">
            <span class="label">Hairstyle</span>
            <div class="chip-set" id="hair-chips"></div>
          </div>

          <div class="field" id="cap-field">
            <span class="label">Cap</span>
            <div class="chip-set" id="cap-chips"></div>
          </div>

          <div class="field">
            <span class="label">Outfit colours</span>
            <div class="color-row">
              <label><input type="color" id="c-top" value="#ffffff" /> Upper clothing</label>
              <label><input type="color" id="c-bottom" value="#ffffff" /> Lower clothing</label>
            </div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn primary" type="button" id="save">${icons.check} Save trainer</button>
            <button class="btn ghost" type="button" id="reset">Reset look</button>
          </div>
        </section>
      </div>

      <section class="panel" style="margin-top:16px">
        <div class="panel-head">
          <div>
            <h2>Your trainers</h2>
            <p class="sub">The selected trainer is used by solo and online play.</p>
          </div>
          <span class="status-line" id="saved-count">${saved.length} saved</span>
        </div>
        <div class="trainer-list" id="trainer-list"></div>
      </section>
    `,

    mount(root) {
      const q = selector => root.querySelector(selector);
      const loader = q('.preview-loader');
      const badge = q('#badge-name');
      const note = q('#model-note');
      const nameInput = q('#t-name');

      preview = createCharacterPreview(q('#preview-canvas'), {
        onReady() {
          loader.classList.add('hidden');
        },
        onError() {
          loader.classList.remove('hidden');
          loader.innerHTML = '<strong>Model did not load</strong><span>Keep the model files in public/models/characters.</span>';
        },
      });

      function paintChips() {
        const modular = look.avatar === 'charcoal';
        q('#hair-field').hidden = !modular;
        q('#cap-field').hidden = !modular;
        note.textContent = modular
          ? 'Charcoal Adventurer · hoodie and cargo trousers'
          : 'Red Trail Adventurer · fixed look, hair and cap locked';
      }

      function buildChipSet(element, entries, selected, onPick) {
        element.innerHTML = Object.entries(entries).map(([value, label]) =>
          `<button type="button" class="chip" data-value="${value}" aria-pressed="${value === selected}">${ctx.esc(label)}</button>`).join('');
        element.addEventListener('click', event => {
          const button = event.target.closest('button[data-value]');
          if (!button) return;
          onPick(button.dataset.value);
        });
      }

      function paintBadge() {
        badge.textContent = name.trim() || 'New trainer';
      }

      function show(look, force = false) {
        paintChips();
        q('#c-top').value = look.outfitTop;
        q('#c-bottom').value = look.outfitBottom;
        if (force) preview.show(look);
      }

      function loadTrainer(trainer) {
        editingId = trainer.id;
        name = trainer.name;
        look = {...trainer.look};
        nameInput.value = trainer.name;
        q('#edit-state').textContent = 'Editing ' + trainer.name;
        q('#save').innerHTML = `${icons.check} Save changes`;
        paintBadge();
        show(look, true);
        renderList();
      }

      function resetForm() {
        editingId = null;
        name = '';
        look = {...DEFAULT_LOOK};
        nameInput.value = '';
        q('#edit-state').textContent = 'New character';
        q('#save').innerHTML = `${icons.check} Save trainer`;
        paintBadge();
        show(look, true);
        renderList();
      }

      function renderList() {
        const list = q('#trainer-list');
        const trainers = ctx.trainers();
        const active = ctx.active();
        q('#saved-count').textContent = `${trainers.length} saved`;
        if (!trainers.length) {
          list.innerHTML = '<div class="empty-state">No trainers yet. Name your first trainer above and save.</div>';
          return;
        }
        list.innerHTML = trainers.map(trainer => {
          const stats = [`Lv ${trainer.level || 1}`, `${trainer.pokemonCount || 0} Pokémon`].join(' · ');
          return `
          <div class="trainer-row${active?.id === trainer.id ? ' is-active' : ''}">
            <div class="avatar-dot" aria-hidden="true">${ctx.esc(initials(trainer.name))}</div>
            <div class="who">
              <b>${ctx.esc(trainer.name)}</b>
              <small>${ctx.esc(MODELS[trainer.look.avatar].label)}${trainer.look.avatar === 'charcoal' ? ' · ' + ctx.esc(HAIRSTYLES[trainer.look.avatarHair]) : ''} · ${ctx.esc(stats)}</small>
            </div>
            <div class="row-actions">
              <button class="btn small ${active?.id === trainer.id ? 'grass' : 'ghost'}" type="button" data-act="select" data-id="${trainer.id}">${active?.id === trainer.id ? 'Selected' : 'Select'}</button>
              <button class="btn small ghost" type="button" data-act="edit" data-id="${trainer.id}">Edit</button>
              <button class="btn small ghost" type="button" data-act="delete" data-id="${trainer.id}" aria-label="Delete ${ctx.esc(trainer.name)}">${icons.trash}</button>
            </div>
          </div>`;
        }).join('');
        list.querySelectorAll('[data-act]').forEach(button => {
          button.addEventListener('click', () => {
            const trainer = ctx.trainers().find(item => item.id === button.dataset.id);
            if (!trainer) return;
            if (button.dataset.act === 'select') {
              ctx.setActiveTrainer(trainer.id);
              ctx.syncChrome();
              renderList();
              ctx.toast(trainer.name + ' is now your trainer.');
            } else if (button.dataset.act === 'edit') {
              loadTrainer(trainer);
              root.querySelector('.create-grid').scrollIntoView({behavior: 'smooth', block: 'start'});
            } else {
              if (!window.confirm(`Delete ${trainer.name}? This also deletes their JesseWorld save and Pokémon. This cannot be undone.`)) return;
              button.disabled = true;
              ctx.removeTrainer(trainer.id).then(() => {
                ctx.syncChrome();
                if (editingId === trainer.id) resetForm();
                else renderList();
                ctx.toast('Trainer deleted.');
              }).catch(error => {
                button.disabled = false;
                ctx.toast(error.message || 'Could not delete the trainer.');
              });
            }
          });
        });
      }

      buildChipSet(q('#model-chips'), Object.fromEntries(Object.entries(MODELS).map(([key, model]) => [key, model.label])), look.avatar, value => {
        look.avatar = value;
        show(look, true);
      });
      buildChipSet(q('#hair-chips'), HAIRSTYLES, look.avatarHair, value => {
        look.avatarHair = value;
        show(look, true);
      });
      buildChipSet(q('#cap-chips'), CAPS, look.avatarCap, value => {
        look.avatarCap = value;
        show(look, true);
      });

      // The chip sets are rebuilt by hand so the chosen state stays in sync
      // without replacing the whole panel on every click.
      function refreshChipState() {
        for (const [id, selected] of [['#model-chips', look.avatar], ['#hair-chips', look.avatarHair], ['#cap-chips', look.avatarCap]]) {
          q(id).querySelectorAll('.chip').forEach(chip => chip.setAttribute('aria-pressed', String(chip.dataset.value === selected)));
        }
      }
      root.querySelectorAll('.chip-set').forEach(set => set.addEventListener('click', refreshChipState));

      nameInput.addEventListener('input', () => {
        name = nameInput.value;
        paintBadge();
      });

      q('#c-top').addEventListener('input', event => {
        look.outfitTop = event.target.value;
        preview.show(look);
      });
      q('#c-bottom').addEventListener('input', event => {
        look.outfitBottom = event.target.value;
        preview.show(look);
      });

      q('#save').addEventListener('click', async () => {
        const button = q('#save');
        button.disabled = true;
        try {
          const trainer = await ctx.saveTrainer({id: editingId, name: cleanName(name, 'Trainer'), look});
          ctx.syncChrome();
          ctx.toast(`${trainer.name} is ready. Choose a game.`);
          // Creation ends at the game menu, so the next choice is the game.
          ctx.go('games');
        } catch (error) {
          ctx.toast(error.message || 'Could not save the trainer.');
        } finally {
          button.disabled = false;
        }
      });

      q('#reset').addEventListener('click', resetForm);

      paintBadge();
      show(look, true);
      renderList();
    },

    destroy() {
      preview?.dispose();
      preview = null;
    },
  };
}
