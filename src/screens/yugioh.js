import icons from '../icons.js';
import {flowSteps} from '../steps.js';
import {readChoice} from '../games-data.js';
import {openTableSocket} from '../table-socket.js';

// Yu-Gi-Oh! Duel. The table is the JesseWorld arcade duel room on the
// /multiplayer socket. One duel table runs at a time, so the screen joins a
// waiting duelist or opens a new table by itself. The server holds the rules.
export default function yugiohScreen(ctx) {
  const trainer = ctx.active();
  const choice = readChoice();
  const online = choice?.gameId === 'yugioh' && choice.mode === 'online';

  return {
    html: `
      ${flowSteps('play')}
      <header class="screen-head">
        <span class="kicker">${icons.duel} Yu-Gi-Oh!</span>
        <h1>Yu-Gi-Oh! duel table</h1>
        <p class="lead">${trainer
          ? (online
            ? `${ctx.esc(trainer.name)}, you join the online duel table. Draw, summon, set Spells and Traps, then battle.`
            : `${ctx.esc(trainer.name)}, the duel table opens for two online duelists. Host a game, or join a trainer who is waiting.`)
          : 'Create a trainer before you sit at the duel table.'}</p>
      </header>
      ${trainer ? `
      <div class="ygo-layout">
        <section class="panel ygo-panel">
          <div class="ygo-top">
            <div>
              <h2>Duel table</h2>
              <p class="sub" id="ygo-status" role="status">Connecting to the game server…</p>
            </div>
            <div class="ygo-top-actions">
              <button class="btn small ghost" type="button" id="ygo-leave">Leave table</button>
              <button class="btn small primary" type="button" data-route="games">${icons.dice} Games</button>
            </div>
          </div>
          <div id="ygo-table"></div>
        </section>
      </div>` : `<div class="empty-state">
          <p style="margin:0 0 12px">Create a trainer. That is step 1 of the lobby.</p>
          <button class="btn primary" type="button" data-route="create">${icons.plus} Create a trainer</button>
        </div>`}
    `,

    mount(root) {
      if (!trainer) return;
      const q = selector => root.querySelector(selector);
      const statusEl = q('#ygo-status');
      const tableEl = q('#ygo-table');
      const PHASE_NAMES = {main1: 'Main Phase 1', battle: 'Battle Phase', main2: 'Main Phase 2'};
      let alive = true;
      let socket = null;
      let connected = false;
      let state = null;
      let message = '';
      let autoAt = 0;
      let requestAt = 0;

      function send(data) {
        if (!socket || !connected) return false;
        return socket.send(data);
      }

      function ask() {
        if (!alive || !connected) return;
        if (state?.started && state?.seat >= 0 && !state?.result) return;
        if (Date.now() - requestAt < 700) return;
        requestAt = Date.now();
        send({type: 'arcadePresence', game: 'duel'});
      }

      // Join a waiting duelist, or open a new table when nobody waits.
      function autoTable(msg) {
        if (!msg || !Array.isArray(msg.players)) return;
        if (msg.seat >= 0) return;
        if (msg.started || msg.locked) return;
        if (Date.now() - autoAt < 900) return;
        autoAt = Date.now();
        if (msg.players.length) send({type: 'arcadeJoin', game: 'duel'});
        else send({type: 'arcadeCreate', game: 'duel'});
      }

      function cardHtml(card, options = {}) {
        const {actions = '', mine = false, hidden = false} = options;
        if (hidden || !card) {
          return `<article class="ygo-card is-set"><div class="ygo-card-back" role="img" aria-label="Face-down card"><span>SET</span></div></article>`;
        }
        const kind = card.kind || 'monster';
        const isMonster = kind === 'monster';
        const faceDown = Boolean(card.faceDown);
        const defence = card.position === 'defense' && isMonster;
        const spent = Boolean(card.attacked);
        const image = card.image || (card.id ? `/api/cards/images/${card.id}.jpg` : '');
        const stats = isMonster
          ? `<span>ATK ${ctx.esc(card.atkNow ?? card.atk ?? '?')}</span><span>DEF ${ctx.esc(card.def ?? '?')}</span>`
          : `<span class="ygo-card-type">${ctx.esc(card.subtype || (kind === 'spell' ? 'Spell Card' : 'Trap Card'))}</span>`;
        const badges = [
          isMonster ? (faceDown ? 'SET' : defence ? 'DEFENSE' : 'ATTACK') : (faceDown ? 'SET' : ''),
          spent ? 'ATTACKED' : '',
        ].filter(Boolean).map(text => `<span class="ygo-card-badge">${text}</span>`).join('');
        return `
          <article class="ygo-card${spent ? ' is-spent' : ''}${mine ? ' is-mine' : ''}${faceDown ? ' is-set' : ''}${defence && !faceDown ? ' is-defense' : ''}">
            <div class="ygo-card-art">
              ${image ? `<img src="${ctx.esc(image)}" alt="${ctx.esc(card.name || 'Card')}" loading="lazy" decoding="async" />` : ''}
              ${badges ? `<div class="ygo-card-badges">${badges}</div>` : ''}
            </div>
            <b class="ygo-card-name">${ctx.esc(card.name || 'Card')}</b>
            <span class="ygo-card-stats">${stats}</span>
            ${actions}
          </article>`;
      }

      function fieldHtml(field, mine, opponentField) {
        const cards = Array.isArray(field) ? field : [];
        let html = '';
        for (let slot = 0; slot < 5; slot++) {
          const card = cards[slot];
          if (!card) {
            html += `<div class="ygo-slot" aria-hidden="true"><span>MONSTER</span><small>${slot + 1}</small></div>`;
            continue;
          }
          let actions = '';
          if (mine) {
            const row = [];
            if (card.canAttack) {
              const targets = (opponentField || []).map((other, index) => (other ? index : -1)).filter(index => index >= 0);
              if (targets.length) {
                for (const target of targets) {
                  row.push(`<button type="button" class="btn small red" data-ygo="attack" data-index="${slot}" data-target="${target}">Attack ${target + 1}</button>`);
                }
              } else {
                row.push(`<button type="button" class="btn small red" data-ygo="attack" data-index="${slot}">Direct attack</button>`);
              }
            }
            if (card.canFlip) row.push(`<button type="button" class="btn small primary" data-ygo="flipSummon" data-zone="${slot}">Flip summon</button>`);
            if (card.canChange) row.push(`<button type="button" class="btn small ghost" data-ygo="changePosition" data-zone="${slot}">To ${card.position === 'attack' ? 'Defense' : 'Attack'}</button>`);
            if (row.length) actions = `<div class="ygo-card-actions">${row.join('')}</div>`;
          }
          html += cardHtml(card, {actions, mine});
        }
        return `<div class="ygo-field">${html}</div>`;
      }

      function spellsHtml(spells, mine) {
        const cards = Array.isArray(spells) ? spells : [];
        let html = '';
        for (let slot = 0; slot < 5; slot++) {
          const card = cards[slot];
          if (!card) {
            html += `<div class="ygo-slot is-spell" aria-hidden="true"><span>SPELL / TRAP</span><small>${slot + 1}</small></div>`;
            continue;
          }
          let actions = '';
          if (mine && card.canActivateSet) {
            actions = `<div class="ygo-card-actions"><button type="button" class="btn small primary" data-ygo="activateSet" data-zone="${slot}">Activate</button></div>`;
          }
          html += cardHtml(card, {actions, mine, hidden: !mine && card.faceDown});
        }
        return `<div class="ygo-field ygo-spells">${html}</div>`;
      }

      function sideHtml(index, field, spells, mine, opponentField) {
        const name = state.players?.[index]?.name || (mine ? trainer.name : 'Rival');
        const lp = state.lp?.[index] ?? 8000;
        const deck = state.deckCounts?.[index] ?? 0;
        const grave = state.graveCounts?.[index] ?? 0;
        const active = state.turn === index && state.started && !state.result;
        return `
          <section class="ygo-side${mine ? ' is-you' : ' is-rival'}${active ? ' is-active' : ''}">
            <header class="ygo-side-head">
              <span class="ygo-duelist">${mine ? '◈' : '◆'} ${ctx.esc(name)}${mine ? ' (you)' : ''}</span>
              <span class="ygo-deck">Deck ${ctx.esc(deck)} · Grave ${ctx.esc(grave)}</span>
            </header>
            <div class="ygo-lp">
              <span class="ygo-lp-label">LIFE POINTS</span>
              <b class="ygo-lp-value">${ctx.esc(lp)}</b>
            </div>
            <div class="ygo-lp-track"><i style="width:${Math.max(0, Math.min(100, lp / 8000 * 100))}%"></i></div>
            ${fieldHtml(field, mine, opponentField)}
            ${spellsHtml(spells, mine)}
          </section>`;
      }

      function promptHtml() {
        const prompt = state.prompt;
        if (!prompt) return '';
        return `
          <div class="ygo-prompt" role="alertdialog" aria-label="Choose an action">
            <p>${ctx.esc(prompt.text)}</p>
            <div class="ygo-prompt-options">
              ${prompt.options.map(option => `<button type="button" class="btn small primary" data-ygo="respond" data-value="${ctx.esc(option.value)}">${ctx.esc(option.label)}</button>`).join('')}
            </div>
          </div>`;
      }

      function handActions(card, index) {
        if (card.kind === 'monster') {
          return `<div class="ygo-card-actions">
            <button type="button" class="btn small primary ygo-summon" data-ygo="summon" data-index="${index}"${card.canSummon ? '' : ' disabled'}>${card.tributes ? `Tribute summon (${card.tributes})` : 'Normal summon'}</button>
            <button type="button" class="btn small ghost ygo-summon" data-ygo="setMonster" data-index="${index}"${card.canSetMonster ? '' : ' disabled'}>${card.tributes ? `Tribute set (${card.tributes})` : 'Set'}</button>
          </div>`;
        }
        const buttons = [];
        if (card.kind === 'spell') {
          buttons.push(`<button type="button" class="btn small primary ygo-summon" data-ygo="activateSpell" data-index="${index}"${card.canActivate ? '' : ' disabled'}>Activate</button>`);
        }
        buttons.push(`<button type="button" class="btn small ghost ygo-summon" data-ygo="setSpell" data-index="${index}"${card.canSet ? '' : ' disabled'}>Set</button>`);
        return `<div class="ygo-card-actions">${buttons.join('')}</div>`;
      }

      function paint() {
        if (!alive) return;
        const st = state;
        const stepName = st ? (PHASE_NAMES[st.step] || '') : '';
        let status;
        if (message) status = message;
        else if (!connected) status = 'Connecting to the game server…';
        else if (!st) status = 'Looking for the Yu-Gi-Oh! duel table…';
        else if (st.phase === 'loading') status = 'Shuffling the decks from the card database…';
        else if (st.result) status = st.result;
        else if (!st.started) status = st.locked ? 'A duel is in play. Waiting for it to finish…' : 'Waiting for a second duelist to join the table…';
        else if (st.seat < 0) status = 'Watching this duel. Wait for the table to open.';
        else if (st.prompt) status = st.prompt.text;
        else if (st.opponentChoosing) status = `Opponent is choosing a Trap or target…${st.log ? ` ${st.log}` : ''}`;
        else if (st.turn === st.seat) status = `Your turn · ${stepName}${st.log ? ` — ${st.log}` : ''}`;
        else status = `Opponent's turn · ${stepName}${st.log ? ` — ${st.log}` : ''}`;
        statusEl.textContent = status;

        if (!st) {
          tableEl.innerHTML = '<div class="ygo-waiting"><span class="ball small spin" aria-hidden="true"></span><p>Opening the duel table…</p></div>';
          return;
        }
        if (st.result) {
          tableEl.innerHTML = `
            <div class="ygo-result">
              <h2>${ctx.esc(st.result)}</h2>
              <p class="sub">${st.seat >= 0 ? 'Start a rematch, or leave the table.' : 'Wait for the table to open for a new duel.'}</p>
              <div class="ygo-result-actions">
                ${st.seat >= 0 ? '<button class="btn primary" type="button" data-ygo="rematch">Play again</button>' : ''}
                <button class="btn ghost" type="button" data-ygo="leave">Back to Games</button>
              </div>
            </div>`;
          return;
        }
        if (!st.started || st.seat < 0 || st.phase === 'loading' || !Array.isArray(st.hand)) {
          const names = (st.players || []).map(player => player.name || 'Duelist');
          const waitingText = !st.started
            ? (st.locked ? 'A duel is already in play. You join when it ends.' : 'Waiting for another trainer to join the duel table…')
            : st.phase === 'loading' ? 'Loading the duel card library…' : 'Taking your seat…';
          tableEl.innerHTML = `
            <div class="ygo-waiting">
              <span class="ball small spin" aria-hidden="true"></span>
              <p>${waitingText}</p>
              ${names.length ? `<p class="sub">At the table: ${ctx.esc(names.join(', '))}</p>` : ''}
            </div>`;
          return;
        }

        const seat = st.seat;
        const rival = 1 - seat;
        const yourTurn = st.turn === seat && !st.result;
        const field = Array.isArray(st.field) ? st.field : [];
        const rivalField = Array.isArray(st.opponentField) ? st.opponentField : [];
        const hand = Array.isArray(st.hand) ? st.hand : [];
        const busy = Boolean(st.prompt);
        const controls = [];
        if (yourTurn && st.step === 'main1') {
          controls.push(`<button class="btn small primary" type="button" data-ygo="toBattle"${busy || st.battleLocked ? ' disabled' : ''}>${st.battleLocked ? 'No Battle Phase on turn 1' : 'Enter Battle Phase'}</button>`);
        }
        if (yourTurn && st.step === 'battle') {
          controls.push(`<button class="btn small ghost" type="button" data-ygo="toMain2"${busy ? ' disabled' : ''}>End Battle Phase</button>`);
        }
        controls.push(`<button class="btn ${yourTurn && !busy ? 'primary' : 'ghost'}" type="button" data-ygo="end"${yourTurn && !busy ? '' : ' disabled'}>${yourTurn ? 'End turn' : 'Waiting for rival…'}</button>`);
        controls.push('<button class="btn ghost" type="button" data-ygo="leave">Leave table</button>');
        tableEl.innerHTML = `
          <div class="ygo-arena">
            <div class="ygo-turnbar"><strong>${yourTurn ? 'YOUR TURN' : `TURN ${ctx.esc(st.turnNumber ?? '')} · OPPONENT`}</strong><span>${ctx.esc(stepName)}</span></div>
            ${sideHtml(rival, rivalField, st.opponentSpells || [], false, field)}
            <div class="ygo-vs">VS</div>
            ${sideHtml(seat, field, st.spells || [], true, rivalField)}
            ${promptHtml()}
            <div class="ygo-hand-wrap">
              <h3 class="ygo-hand-title">YOUR HAND · ${hand.length} CARD${hand.length === 1 ? '' : 'S'}</h3>
              <div class="ygo-hand">
                ${hand.length ? hand.map((card, index) => cardHtml(card, {mine: true, actions: handActions(card, index)})).join('') : '<p class="sub">No cards in hand.</p>'}
              </div>
            </div>
            <div class="ygo-controls">${controls.join('')}</div>
            <p class="ygo-hint">Simplified Yu-Gi-Oh! TCG rules: 8000 LP · draw 1 each turn (the first player skips the first draw and cannot attack on turn 1) · one Normal Summon or Set per turn · Tribute Summon/Tribute Set needs 1 tribute for Level 5–6 and 2 for Level 7+ · Defense Position monsters do not deal battle damage · Flip Summon and change position once per turn · hand limit 6. Spells/Traps used here: Pot of Greed, Raigeki, Dark Hole, Heavy Storm, Fissure, Smashing Ground, Rush Recklessly, Mystical Space Typhoon, Swords of Revealing Light, Trap Hole, Torrential Tribute, Mirror Force, Magic Cylinder, Sakuretsu Armor. Effect Monster abilities, Fusion/Synchro/Xyz/Link Summoning and Quick-Play Spells on the opponent's turn are not simulated. Card art and data come from YGOPRODeck.</p>
          </div>`;
      }

      function onServerMessage(msg) {
        if (!alive) return;
        if (msg.type === 'arcadeState' && msg.game === 'duel') {
          state = msg;
          message = '';
          autoTable(msg);
          paint();
          return;
        }
        if (msg.type === 'arcadeError' && (!msg.game || msg.game === 'duel')) {
          const text = msg.error || 'The server refused that action.';
          if (/already open|No open seats/i.test(text)) {
            // Another table is in use. The poll asks again until a seat opens.
            message = '';
            autoAt = 0;
            if (Date.now() - requestAt > 900) {
              requestAt = Date.now();
              if (/No open seats/i.test(text)) send({type: 'arcadePresence', game: 'duel'});
            }
            return;
          }
          message = text;
          ctx.toast(text);
          paint();
        }
      }

      function leaveTable() {
        if (state?.seat >= 0) send({type: 'arcadeLeave', game: 'duel'});
        ctx.go('games');
      }

      tableEl.addEventListener('click', event => {
        const button = event.target.closest('button[data-ygo]');
        if (!button || button.disabled) return;
        const action = button.dataset.ygo;
        if (action === 'leave') {
          leaveTable();
          return;
        }
        if (action === 'rematch') {
          send({type: 'arcadeRematch', game: 'duel'});
          return;
        }
        const payload = {type: 'arcadeAction', game: 'duel', action};
        if (button.dataset.index !== undefined) payload.index = Number(button.dataset.index);
        if (button.dataset.zone !== undefined) payload.zone = Number(button.dataset.zone);
        if (button.dataset.target !== undefined) payload.target = Number(button.dataset.target);
        if (button.dataset.value !== undefined) payload.value = button.dataset.value;
        send(payload);
      });
      q('#ygo-leave').addEventListener('click', leaveTable);

      socket = openTableSocket({
        trainer,
        onOpen() {
          connected = true;
          message = '';
          ask();
          paint();
        },
        onMessage: onServerMessage,
        onClose(reason) {
          connected = false;
          if (reason === 'blocked') {
            alive = false;
            return;
          }
          message = 'The game server connection closed. Trying to reconnect…';
          if (alive) paint();
        },
      });

      const poll = setInterval(ask, 2500);
      this.destroy = () => {
        alive = false;
        clearInterval(poll);
        if (state?.seat >= 0) send({type: 'arcadeLeave', game: 'duel'});
        socket?.close();
        socket = null;
      };

      paint();
    },
  };
}
