import icons from '../icons.js';
import {flowSteps} from '../steps.js';
import {readChoice} from '../games-data.js';
import {openTableSocket} from '../table-socket.js';

// Yu-Gi-Oh! Duel. The table is the JesseWorld arcade duel room on the
// /multiplayer socket. One duel table runs at a time, so the screen joins a
// waiting duelist or opens a new table by itself.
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
            ? `${ctx.esc(trainer.name)}, you join the online duel table. Draw, normal summon one monster, then attack.`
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
        const {actions = '', mine = false} = options;
        const image = card.image || (card.id ? `/api/cards/images/${card.id}.jpg` : '');
        return `
          <article class="ygo-card${card.attacked ? ' is-spent' : ''}${mine ? ' is-mine' : ''}">
            <div class="ygo-card-art">
              ${image ? `<img src="${ctx.esc(image)}" alt="${ctx.esc(card.name || 'Card')}" loading="lazy" decoding="async" />` : ''}
            </div>
            <b class="ygo-card-name">${ctx.esc(card.name || 'Card')}</b>
            <span class="ygo-card-stats"><span>ATK ${ctx.esc(card.atk ?? '?')}</span><span>DEF ${ctx.esc(card.def ?? '?')}</span></span>
            ${actions}
          </article>`;
      }

      function fieldHtml(field, mine) {
        const cards = Array.isArray(field) ? field : [];
        const slots = Math.max(5, cards.length);
        let html = '';
        for (let slot = 0; slot < slots; slot++) {
          const card = cards[slot];
          if (!card) {
            html += `<div class="ygo-slot" aria-hidden="true"><span>MONSTER</span><small>${slot + 1}</small></div>`;
            continue;
          }
          let actions = '';
          const yourTurn = state.turn === state.seat;
          const canAttack = mine && yourTurn && !card.attacked;
          if (canAttack) {
            const enemyField = Array.isArray(state.opponentField) ? state.opponentField : [];
            if (enemyField.length) {
              actions = `<div class="ygo-card-actions">${enemyField.map((_, target) =>
                `<button type="button" class="btn small red" data-ygo="attack" data-index="${slot}" data-target="${target}">Hit ${target + 1}</button>`).join('')}</div>`;
            } else {
              actions = `<div class="ygo-card-actions"><button type="button" class="btn small red" data-ygo="attack" data-index="${slot}">Direct attack</button></div>`;
            }
          }
          html += cardHtml(card, {actions, mine});
        }
        return `<div class="ygo-field">${html}</div>`;
      }

      function sideHtml(index, field, mine) {
        const name = state.players?.[index]?.name || (mine ? trainer.name : 'Rival');
        const lp = state.lp?.[index] ?? 8000;
        const deck = state.deckCounts?.[index] ?? 0;
        const active = state.turn === index && state.started && !state.result;
        return `
          <section class="ygo-side${mine ? ' is-you' : ' is-rival'}${active ? ' is-active' : ''}">
            <header class="ygo-side-head">
              <span class="ygo-duelist">${mine ? '◈' : '◆'} ${ctx.esc(name)}${mine ? ' (you)' : ''}</span>
              <span class="ygo-deck">Deck ${ctx.esc(deck)}</span>
            </header>
            <div class="ygo-lp">
              <span class="ygo-lp-label">LIFE POINTS</span>
              <b class="ygo-lp-value">${ctx.esc(lp)}</b>
            </div>
            <div class="ygo-lp-track"><i style="width:${Math.max(0, Math.min(100, lp / 8000 * 100))}%"></i></div>
            ${fieldHtml(field, mine)}
          </section>`;
      }

      function paint() {
        if (!alive) return;
        const st = state;
        let status;
        if (message) status = message;
        else if (!connected) status = 'Connecting to the game server…';
        else if (!st) status = 'Looking for the Yu-Gi-Oh! duel table…';
        else if (st.phase === 'loading') status = 'Shuffling the decks from the card database…';
        else if (st.result) status = st.result;
        else if (!st.started) status = st.locked ? 'A duel is in play. Waiting for it to finish…' : 'Waiting for a second duelist to join the table…';
        else if (st.seat < 0) status = 'Watching this duel. Wait for the table to open.';
        else if (st.turn === st.seat) status = st.log || 'Your turn. Summon a monster, attack, or end your turn.';
        else status = `Opponent is thinking…${st.log ? ` ${st.log}` : ''}`;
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
        if (!st.started || st.seat < 0 || (st.phase === 'loading' && !Array.isArray(st.hand))) {
          const names = (st.players || []).map(player => player.name || 'Duelist');
          tableEl.innerHTML = `
            <div class="ygo-waiting">
              <span class="ball small spin" aria-hidden="true"></span>
              <p>${st.locked ? 'A duel is already in play. You join when it ends.' : 'Waiting for another trainer to join the duel table…'}</p>
              ${names.length ? `<p class="sub">At the table: ${ctx.esc(names.join(', '))}</p>` : ''}
            </div>`;
          return;
        }

        const seat = st.seat;
        const rival = 1 - seat;
        const yourTurn = st.turn === seat && !st.result;
        const field = Array.isArray(st.field) ? st.field : [];
        const hand = Array.isArray(st.hand) ? st.hand : [];
        const canSummon = yourTurn && hand.length > 0 && field.length < 5 && !st.summoned;
        tableEl.innerHTML = `
          <div class="ygo-arena">
            ${sideHtml(rival, st.opponentField || [], false)}
            <div class="ygo-vs">VS</div>
            ${sideHtml(seat, field, true)}
            <div class="ygo-hand-wrap">
              <h3 class="ygo-hand-title">YOUR HAND · ${hand.length} CARD${hand.length === 1 ? '' : 'S'}</h3>
              <div class="ygo-hand">
                ${hand.length ? hand.map((card, index) => cardHtml(card, {
                  mine: true,
                  actions: `<button type="button" class="btn small primary ygo-summon" data-ygo="summon" data-index="${index}"${canSummon ? '' : ' disabled'}>Normal summon</button>`,
                })).join('') : '<p class="sub">No cards in hand.</p>'}
              </div>
            </div>
            <div class="ygo-controls">
              <button class="btn ${yourTurn ? 'primary' : 'ghost'}" type="button" id="ygo-end"${yourTurn ? '' : ' disabled'}>${yourTurn ? 'End turn' : 'Waiting for rival…'}</button>
              <button class="btn ghost" type="button" data-ygo="leave">Leave table</button>
            </div>
            <p class="ygo-hint">Starter duel rules: normal summon one monster per turn, then attack. Card artwork and stats come from YGOPRODeck; complex card effects are not simulated.</p>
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
        if (action === 'summon') {
          send({type: 'arcadeAction', game: 'duel', action: 'summon', index: Number(button.dataset.index)});
          return;
        }
        if (action === 'attack') {
          const index = Number(button.dataset.index);
          const target = button.dataset.target;
          send({
            type: 'arcadeAction', game: 'duel', action: 'attack', index,
            ...(target === undefined ? {} : {target: Number(target)}),
          });
        }
      });
      tableEl.addEventListener('click', event => {
        const end = event.target.closest('#ygo-end');
        if (!end || end.disabled) return;
        send({type: 'arcadeAction', game: 'duel', action: 'end'});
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
