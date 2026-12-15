import icons from '../icons.js';
import {flowSteps} from '../steps.js';
import {COLOR_NAMES, canPlay, cardLabel, cardShort, isWild} from '../uno/deck.js';
import {createGame, drawTurn, passTurn, playCard, topCard} from '../uno/game.js';
import {chooseCard, chooseColor} from '../uno/ai.js';
import {loadNames, pokemonId, pokemonName, spriteUrl} from '../uno/pokemon.js';
import {readChoice} from '../games-data.js';
import {openTableSocket} from '../table-socket.js';

const RIVALS = ['Blue', 'Leaf', 'Ace'];

const face = card => card.value === 'wild' ? '★' : cardShort(card.value);

function cardInner(card) {
  const text = face(card);
  return `<span class="uno-poke"><img src="${spriteUrl(pokemonId(card))}" alt="" width="96" height="96" loading="lazy" decoding="async" /></span><span class="uno-corner">${text}</span><span class="uno-corner b">${text}</span>`;
}

function cardHtml(card, options = {}) {
  const label = `${pokemonName(card)} · ${COLOR_NAMES[card.color]} ${cardLabel(card.value)}`;
  const classes = `uno-card c-${card.color}${options.playable ? ' is-playable' : ''}${options.dim ? ' is-dim' : ''}`;
  return options.button
    ? `<button type="button" class="${classes}" data-card="${card.id}" aria-label="${label}" title="${label}">${cardInner(card)}</button>`
    : `<span class="${classes}" role="img" aria-label="${label}" title="${label}">${cardInner(card)}</span>`;
}

function backHtml() {
  return '<span class="uno-card back"><span class="uno-back-ball"></span></span>';
}

// The game server names the wild draw four card `draw4`; this screen calls it
// `wild4`, so map it when a card comes from the server.
const cardValue = value => value === 'draw4' ? 'wild4' : value;

export default function unoScreen(ctx) {
  const trainer = ctx.active();
  const choice = readChoice();
  const online = choice?.gameId === 'uno' && choice.mode === 'online';

  return {
    html: `
      ${flowSteps('play')}
      <header class="screen-head">
        <span class="kicker">${icons.cards} Pokémon UNO</span>
        <h1>Poké Ball card table</h1>
        <p class="lead">${trainer
          ? (online
            ? `${ctx.esc(trainer.name)}, you join the online UNO table. Match the colour or the number with the other trainer.`
            : `${ctx.esc(trainer.name)}, match the colour or the number on the pile. You sit against three rivals. When you hold one card, call UNO!`)
          : 'Create a trainer before you sit at the card table.'}</p>
      </header>
      ${trainer ? `
      <div class="uno-layout">
        <section class="panel uno-table-panel">
          <div class="uno-board">
            <div class="uno-seats" id="seats"></div>
            <div class="uno-centre">
              <div class="uno-pile">
                <button class="uno-draw" type="button" id="draw-pile" aria-label="Draw a card"></button>
              </div>
              <div class="uno-pile">
                <div class="uno-slot" id="discard-pile"></div>
                <span class="uno-pile-label" id="colour-chip"></span>
              </div>
            </div>
            <div class="uno-hand-head">
              <span class="label">Your hand</span>
              <span class="sub" id="hand-count"></span>
            </div>
            <div class="uno-hand" id="hand"></div>
            <div class="uno-actions">
              <button class="btn small ghost" type="button" id="draw-btn">${icons.plus} Draw a card</button>
              <button class="btn small ghost" type="button" id="pass-btn">Pass</button>
              <button class="btn small ghost" type="button" id="uno-call" hidden>Call UNO!</button>
              <button class="btn small ghost" type="button" id="uno-catch" hidden>Catch missed UNO</button>
              <button class="btn small ghost" type="button" id="uno-accept" hidden>Accept +4</button>
              <button class="btn small ghost" type="button" id="uno-challenge" hidden>Challenge +4</button>
            </div>
            <div class="uno-colour" id="colour" hidden>
              <div class="uno-colour-box">
                <h3>Choose a colour</h3>
                <div class="uno-colour-grid" id="colour-grid"></div>
                <button class="btn small ghost wide" type="button" id="colour-cancel" style="margin-top:10px">Cancel</button>
              </div>
            </div>
          </div>
        </section>

        <aside class="uno-side panel">
          <div class="uno-turn" id="turn" role="status">Your turn</div>
          <div class="review">
            <div class="review-row"><span>Trainer</span><b>${ctx.esc(trainer.name)}</b></div>
            <div class="review-row"><span>Players</span><b>${online ? 'You and one online trainer' : 'You and 3 rivals'}</b></div>
            <div class="review-row"><span>Colour in play</span><b id="colour-name">—</b></div>
          </div>
          <h3>Table talk</h3>
          <div class="uno-log" id="log">No plays yet.</div>
          <button class="btn primary wide" type="button" id="new-game" style="margin-top:14px">${online ? 'Leave table' : `${icons.refresh} New game`}</button>
          <button class="btn ghost wide" type="button" data-route="games" style="margin-top:10px">${icons.dice} Choose another game</button>
        </aside>
      </div>` : `<div class="empty-state">
          <p style="margin:0 0 12px">Create a trainer. That is step 1 of the lobby.</p>
          <button class="btn primary" type="button" data-route="create">${icons.plus} Create a trainer</button>
        </div>`}
    `,

    mount(root) {
      if (!trainer) return;
      const q = selector => root.querySelector(selector);
      let names = online ? [trainer.name, 'Waiting…'] : [trainer.name, ...RIVALS];
      let state = createGame(names);
      let timer = null;
      let pendingWild = null;
      let alive = true;
      let socket = null;
      let connected = false;
      let onlineMsg = null;
      let onlineStatus = '';
      let onlineLog = [];
      let onlineAction = 0;
      let onlineActionId = 0;
      if (online) {
        state = {
          names,
          hands: [[], []],
          deck: [],
          discard: [],
          turn: 0,
          dir: 1,
          currentColor: null,
          phase: 'play',
          drawnId: null,
          over: null,
          log: onlineLog,
          online: {started: false, seat: -1, pendingUno: null, pendingDrawFour: null},
        };
      }

      const myTurn = () => state.turn === 0 && !state.over && (!online || Boolean(onlineMsg?.started && state.online.seat >= 0));
      const legal = card => {
        if (online) {
          if (state.phase === 'afterDraw' && card.id !== state.drawnId) return false;
          if (state.online.pendingDrawFour && state.online.pendingDrawFour.victim === state.online.seat) return false;
          return Boolean(card.playable);
        }
        return state.phase === 'afterDraw' ? card.id === state.drawnId : canPlay(card, topCard(state), state.currentColor);
      };

      function paintSeats() {
        q('#seats').innerHTML = state.hands.map((hand, seat) => {
          if (seat === 0) return '';
          const fan = Array.from({length: Math.min(hand.length, 5)}, (_, index) =>
            `<span class="uno-fan-card" style="margin-left:${index ? '-16px' : '0'}">${backHtml()}</span>`).join('');
          return `<div class="uno-seat${state.turn === seat && !state.over ? ' is-turn' : ''}">
            <div class="uno-who">${ctx.esc(names[seat])}${hand.length === 1 ? ' <span class="uno-call">UNO!</span>' : ''}</div>
            <div class="uno-fan">${fan}</div>
            <div class="uno-count">${hand.length} card${hand.length === 1 ? '' : 's'}</div>
          </div>`;
        }).join('');
      }

      function paintCentre() {
        q('#draw-pile').innerHTML = `${backHtml()}<span class="uno-deck-count">${state.deck.length}</span>`;
        const top = topCard(state);
        q('#discard-pile').innerHTML = top ? cardHtml(top) : '';
        const colour = state.currentColor;
        const chip = q('#colour-chip');
        chip.className = `uno-pile-label${colour ? ` c-${colour}` : ''}`;
        chip.textContent = COLOR_NAMES[colour] || '';
        q('#colour-name').textContent = COLOR_NAMES[colour] || '—';
      }

      function paintHand() {
        const hand = state.hands[0];
        if (online && state.online.seat < 0) {
          q('#hand').innerHTML = `<p class="sub" style="margin:0">${ctx.esc(onlineStatus || 'Looking for the UNO table…')}</p>`;
          q('#hand-count').textContent = '';
          q('#draw-btn').disabled = true;
          q('#pass-btn').disabled = true;
          paintOnlineButtons();
          return;
        }
        q('#hand').innerHTML = hand.length
          ? hand.map(card => cardHtml(card, {button: true, playable: myTurn() && legal(card), dim: myTurn() && !legal(card)})).join('')
          : '<p class="sub" style="margin:0">No cards in your hand yet.</p>';
        q('#hand-count').textContent = `${hand.length} card${hand.length === 1 ? '' : 's'} left`;
        q('#draw-btn').disabled = !myTurn() || state.phase === 'afterDraw';
        q('#pass-btn').disabled = !myTurn() || state.phase !== 'afterDraw';
        paintOnlineButtons();
      }

      function paintOnlineButtons() {
        if (!online) return;
        const pending = state.online.pendingDrawFour;
        const isVictim = pending && pending.victim === state.online.seat;
        const mySeat = state.online.seat;
        q('#uno-call').hidden = !(mySeat >= 0 && state.online.pendingUno === mySeat && state.hands[0].length === 1);
        q('#uno-catch').hidden = !(mySeat >= 0 && state.online.pendingUno !== null && state.online.pendingUno !== undefined
          && state.online.pendingUno !== mySeat && myTurn());
        q('#uno-accept').hidden = !isVictim;
        q('#uno-challenge').hidden = !isVictim;
      }

      function statusText() {
        if (onlineStatus) return onlineStatus;
        if (state.over) return state.over.text || (state.over.winner == null ? 'The round is a tie.' : `${names[state.over.winner]} wins the round!`);
        if (online && (!onlineMsg || !onlineMsg.started || state.online.seat < 0)) {
          return onlineMsg?.started ? 'A UNO table is already in play. Waiting for it to close…' : 'Waiting for a second trainer to join the UNO table…';
        }
        if (state.online?.pendingDrawFour?.victim === state.online?.seat) return 'You must accept or challenge the Wild +4.';
        if (state.turn === 0) {
          return state.phase === 'afterDraw' ? 'You drew a card. Play it or pass.' : 'Your turn';
        }
        return `${names[1] || 'Opponent'} is thinking…`;
      }

      function paintSide() {
        const turn = q('#turn');
        turn.textContent = statusText();
        turn.classList.toggle('is-over', Boolean(state.over));
        q('#log').innerHTML = state.log.slice(0, 10).map(line => `<p>${ctx.esc(line)}</p>`).join('');
      }

      function paint() {
        paintSeats();
        paintCentre();
        paintHand();
        paintSide();
      }

      // ---------- solo rival turns ----------
      function scheduleAI() {
        clearTimeout(timer);
        timer = null;
        if (online || state.over || state.turn === 0) return;
        paint();
        timer = setTimeout(aiMove, 700);
      }

      function aiMove() {
        timer = null;
        if (online || state.over || state.turn === 0) return;
        const seat = state.turn;
        const card = chooseCard(state, seat);
        if (card) {
          playCard(state, seat, card.id, isWild(card) ? chooseColor(state, seat) : null);
        } else {
          const drawn = drawTurn(state, seat);
          if (drawn.ok && drawn.playable && state.turn === seat) {
            const held = state.hands[seat].find(item => item.id === state.drawnId);
            const result = held ? playCard(state, seat, held.id, isWild(held) ? chooseColor(state, seat) : null) : {ok: false};
            if (!result.ok) passTurn(state, seat);
          }
        }
        paint();
        if (state.over) {
          ctx.toast(names[state.over.winner] === trainer.name ? 'You win the round!' : `${names[state.over.winner]} wins the round.`);
          return;
        }
        scheduleAI();
      }

      function afterHumanPlay() {
        paint();
        if (state.over) {
          ctx.toast('You win the round!');
          return;
        }
        scheduleAI();
      }

      // ---------- online table ----------
      function send(data) {
        if (!socket || !connected) return false;
        return socket.send(data);
      }

      function askForTable() {
        if (!alive || !connected || !online) return;
        send({type: 'unoPresence'});
      }

      function applyOnline(msg) {
        const players = Array.isArray(msg.players) ? msg.players : [];
        const seat = Number.isInteger(msg.seat) ? msg.seat : -1;
        const started = Boolean(msg.started);
        const me = seat >= 0 ? players[seat] : null;
        const other = seat >= 0 ? players[1 - seat] : null;
        const myHand = seat >= 0 && Array.isArray(msg.hand)
          ? msg.hand.map((card, index) => ({
            id: index,
            color: card.color,
            value: cardValue(card.value),
            playable: Array.isArray(msg.canPlay) ? Boolean(msg.canPlay[index]) : true,
          }))
          : [];
        const top = msg.top ? {id: 0, color: msg.top.color, value: cardValue(msg.top.value)} : null;
        const otherCount = other?.count ?? (seat < 0 && players[0] ? players[0].count || 0 : 0);
        names = [me?.name || trainer.name, other?.name || 'Online trainer'];
        onlineLog = onlineLog.slice();
        if (msg.log && onlineLog[0] !== msg.log) onlineLog.unshift(String(msg.log));
        if (msg.result && onlineLog[0] !== String(msg.result)) onlineLog.unshift(String(msg.result));
        state = {
          names,
          hands: [myHand, Array.from({length: otherCount}, () => ({id: 0, color: 'wild', value: 'wild'}))],
          deck: Array.from({length: Number.isFinite(msg.deckCount) ? msg.deckCount : 0}),
          discard: top ? [top] : [],
          turn: seat >= 0 && msg.turn === seat ? 0 : 1,
          dir: 1,
          currentColor: msg.color || top?.color || null,
          phase: msg.drawnIndex !== null && msg.drawnIndex !== undefined && seat >= 0 && msg.turn === seat ? 'afterDraw' : 'play',
          drawnId: msg.drawnIndex ?? null,
          over: msg.result ? {winner: null, text: String(msg.result)} : null,
          log: onlineLog,
          online: {started, seat, pendingUno: msg.pendingUno ?? null, pendingDrawFour: msg.pendingDrawFour || null},
        };
        onlineMsg = msg;
        onlineStatus = '';
        state.log = onlineLog;
        paint();
      }

      function onServerMessage(msg) {
        if (!alive) return;
        if (msg.type === 'unoState') {
          const players = Array.isArray(msg.players) ? msg.players : [];
          const seat = Number.isInteger(msg.seat) ? msg.seat : -1;
          if (seat >= 0) {
            applyOnline(msg);
            return;
          }
          // Not at the table yet.
          if (msg.started) {
            onlineMsg = msg;
            onlineStatus = 'A UNO table is already in play. Waiting for it to close…';
            paint();
            return;
          }
          if (msg.locked) {
            onlineStatus = 'A UNO table is already in play. Waiting for it to close…';
            paint();
            return;
          }
          if (players.length) {
            // One trainer is waiting. Join the table.
            if (Date.now() - onlineAction > 900) {
              onlineAction = Date.now();
              send({type: 'unoJoin'});
            }
          } else if (Date.now() - onlineAction > 900) {
            // No table yet. Open one for a second trainer.
            onlineAction = Date.now();
            send({type: 'unoCreate', ai: false});
          }
          onlineStatus = onlineStatus || 'Looking for the UNO table…';
          paint();
          return;
        }
        if (msg.type === 'unoError') {
          const text = msg.error || 'The server refused that action.';
          if (/already hosted/i.test(text) || /No open/i.test(text)) {
            // Another table is in play. The poll asks again until a seat opens.
            onlineStatus = 'A UNO table is already in play. Waiting for it to close…';
            onlineAction = Date.now();
            paint();
          } else {
            onlineStatus = text;
            ctx.toast(text);
            paint();
          }
        }
      }

      function humanPlay(card) {
        if (!myTurn()) return;
        if (!legal(card)) {
          ctx.toast(state.phase === 'afterDraw' ? 'Play the card you drew, or pass.' : 'That card does not match the table.');
          return;
        }
        if (isWild(card)) {
          pendingWild = card.id;
          q('#colour').hidden = false;
          return;
        }
        if (online) {
          send({type: 'unoPlay', index: card.id, color: card.color});
          return;
        }
        const result = playCard(state, 0, card.id, null);
        if (!result.ok) {
          ctx.toast(result.reason);
          return;
        }
        afterHumanPlay();
      }

      q('#hand').addEventListener('click', event => {
        const button = event.target.closest('button[data-card]');
        if (!button) return;
        const card = state.hands[0].find(item => String(item.id) === button.dataset.card);
        if (card) humanPlay(card);
      });

      q('#colour-grid').innerHTML = ['red', 'yellow', 'green', 'blue'].map(colour =>
        `<button type="button" class="uno-colour-btn c-${colour}" data-colour="${colour}">${COLOR_NAMES[colour]}</button>`).join('');

      q('#colour-grid').addEventListener('click', event => {
        const button = event.target.closest('button[data-colour]');
        if (!button || pendingWild === null) return;
        const cardId = pendingWild;
        pendingWild = null;
        q('#colour').hidden = true;
        if (online) {
          send({type: 'unoPlay', index: cardId, color: button.dataset.colour});
          return;
        }
        const result = playCard(state, 0, cardId, button.dataset.colour);
        if (!result.ok) {
          ctx.toast(result.reason);
          return;
        }
        afterHumanPlay();
      });

      q('#colour-cancel').addEventListener('click', () => {
        pendingWild = null;
        q('#colour').hidden = true;
      });

      q('#draw-btn').addEventListener('click', () => {
        if (!myTurn()) return;
        if (online) {
          if (state.phase === 'afterDraw') return;
          send({type: 'unoDraw'});
          return;
        }
        const result = drawTurn(state, 0);
        if (!result.ok) {
          ctx.toast(result.reason);
          return;
        }
        paint();
        if (result.pass) {
          ctx.toast(result.card ? 'You cannot play that card. The turn passes.' : 'No cards left to draw.');
          scheduleAI();
        } else {
          ctx.toast('That card can be played. Tap it, or pass.');
        }
      });

      q('#pass-btn').addEventListener('click', () => {
        if (!myTurn()) return;
        if (online) {
          if (state.phase !== 'afterDraw') return;
          send({type: 'unoPass'});
          return;
        }
        const result = passTurn(state, 0);
        if (!result.ok) {
          ctx.toast(result.reason);
          return;
        }
        paint();
        scheduleAI();
      });

      q('#uno-call').addEventListener('click', () => {
        if (online) send({type: 'unoCall'});
      });
      q('#uno-catch').addEventListener('click', () => {
        if (online) send({type: 'unoCatch'});
      });
      q('#uno-accept').addEventListener('click', () => {
        if (online) send({type: 'unoAcceptFour'});
      });
      q('#uno-challenge').addEventListener('click', () => {
        if (online) send({type: 'unoChallenge'});
      });

      q('#new-game').addEventListener('click', () => {
        if (online) {
          send({type: 'unoLeave'});
          ctx.go('games');
          return;
        }
        clearTimeout(timer);
        timer = null;
        state = createGame(names);
        pendingWild = null;
        q('#colour').hidden = true;
        paint();
        ctx.toast('New round. You start.');
      });

      if (online) {
        socket = openTableSocket({
          trainer,
          onOpen() {
            connected = true;
            onlineStatus = '';
            askForTable();
          },
          onMessage: onServerMessage,
          onClose() {
            connected = false;
            onlineStatus = 'The game server connection closed. Trying to reconnect…';
            if (alive) paint();
          },
        });
        const poll = setInterval(() => {
          if (!alive || !connected) return;
          if (onlineMsg?.started && state.online.seat >= 0) return;
          askForTable();
        }, 2500);
        this.destroy = () => {
          alive = false;
          clearTimeout(timer);
          clearInterval(poll);
          timer = null;
          send({type: 'unoLeave'});
          socket?.close();
          socket = null;
        };
      } else {
        this.destroy = () => {
          alive = false;
          clearTimeout(timer);
          timer = null;
        };
      }

      paint();

      // The Pokémon names come from PokéAPI, so paint again when they arrive.
      loadNames().then(() => {
        if (alive) paint();
      });
    },
  };
}
