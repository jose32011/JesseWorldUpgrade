import icons from '../icons.js';
import {flowSteps} from '../steps.js';
import {spriteUrl} from '../uno/pokemon.js';
import {LAST} from '../snakes/board.js';
import {createGame, takeTurn} from '../snakes/game.js';
import {PIECE_CHOICES} from '../snakes/table.js';
import {createTableView} from '../snakes/view.js';
import {readChoice} from '../games-data.js';
import {openTableSocket} from '../table-socket.js';

const RIVALS = ['Blue', 'Leaf', 'Ace'];
// Seat 0 uses the Pokémon from the picker. The rivals keep their own.
const RIVAL_POKEMON = [7, 1, 4];
const RIVAL_NAMES = ['Squirtle', 'Bulbasaur', 'Charmander'];
const SEAT_COLOURS = [0xffcb05, 0x3b4cca, 0x3fae54, 0xe01b2b];
const PIECE_KEY = 'jesse-snakes-piece-v1';

function storedPiece() {
  try {
    const id = Number(localStorage.getItem(PIECE_KEY));
    if (PIECE_CHOICES.some(piece => piece.id === id)) return id;
  } catch {
    // Use the first piece when this browser keeps no choice.
  }
  return PIECE_CHOICES[0].id;
}

export default function snakesScreen(ctx) {
  const trainer = ctx.active();
  const choice = readChoice();
  const online = choice?.gameId === 'snakes' && choice.mode === 'online';

  return {
    html: `
      ${flowSteps('play')}
      <header class="screen-head">
        <span class="kicker">${icons.ladder} Pokémon Snakes and Ladders</span>
        <h1>Ladder island table</h1>
        <p class="lead">${trainer
          ? (online
            ? `${ctx.esc(trainer.name)}, you join the online Snakes and Ladders table. Race the other trainer to square 100. Ladders carry you up. Snakes pull you down.`
            : `${ctx.esc(trainer.name)}, roll the dice and race three rivals to square 100. Ladders carry you up. Snakes pull you down. Drag the table to look around it.`)
          : 'Create a trainer before you roll the dice.'}</p>
      </header>
      ${trainer ? `
      <div class="sl-layout">
        <section class="panel sl-board-panel">
          <div class="sl-bar">
            <button class="btn primary" type="button" id="roll">${icons.dice} Roll the dice</button>
            <span class="sl-die-readout" aria-label="Last roll"><b id="die">–</b></span>
            <span class="sl-hint" id="hint" role="status"></span>
            <span class="sl-zoom">
              <button class="btn small ghost" type="button" id="zoom-in" aria-label="Zoom in">+</button>
              <button class="btn small ghost" type="button" id="zoom-out" aria-label="Zoom out">−</button>
              <button class="btn small ghost" type="button" id="zoom-fit">Fit</button>
            </span>
          </div>
          <div id="sl-host"></div>
          <p class="sl-help">Drag to turn the table. Scroll or use + / − to zoom.</p>
        </section>

        <aside class="panel sl-side">
          <div class="sl-turn" id="turn" role="status">Your turn</div>
          <label class="sl-pick">
            <span>Your piece</span>
            <select id="piece">
              ${PIECE_CHOICES.map(piece => `<option value="${piece.id}">${piece.name}</option>`).join('')}
            </select>
          </label>
          <div id="seats"></div>
          <h3>Table talk</h3>
          <div class="sl-log" id="log"></div>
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
      let names = online ? [trainer.name, 'Online trainer'] : [trainer.name, ...RIVALS];
      let species = online ? [storedPiece(), PIECE_CHOICES[1].id] : [storedPiece(), ...RIVAL_POKEMON];
      let state = createGame(names);
      let timer = null;
      let busy = false;
      let alive = true;
      let socket = null;
      let connected = false;
      let onlineMsg = null;
      let onlineStatus = '';
      let onlineAction = 0;
      let onlineLog = [];
      let onlineDie = null;
      let lastMoveId = 0;

      const view = createTableView(q('#sl-host'));
      const pieceName = seat => PIECE_CHOICES.find(piece => piece.id === species[seat])?.name
        || RIVAL_NAMES[seat - 1]
        || 'Pokémon';

      function paintPieces() {
        if (!view) return;
        view.setPieces(species.map((id, seat) => ({url: spriteUrl(id), accent: SEAT_COLOURS[seat % SEAT_COLOURS.length]})));
        state.positions.forEach((position, seat) => view.placePiece(seat, Math.max(1, position)));
      }

      const mySeat = () => online ? (Number.isInteger(onlineMsg?.seat) ? onlineMsg.seat : -1) : 0;
      const myTurn = () => online
        ? Boolean(onlineMsg?.started && mySeat() >= 0 && onlineMsg.turn === mySeat() && !busy)
        : state.turn === 0 && !state.over && !busy;

      function statusText() {
        if (online) {
          if (!connected) return 'Connecting to the game server…';
          if (!onlineMsg) return onlineStatus || 'Looking for the Snakes table…';
          if (onlineMsg.result) return onlineMsg.result;
          if (mySeat() < 0) return onlineStatus || 'Looking for the Snakes table…';
          if (!onlineMsg.started) return 'Waiting for a second trainer to join the table…';
          if (onlineMsg.turn === mySeat()) return 'Your turn. Tap Roll the dice.';
          return `${names[1 - mySeat()] || 'The other trainer'} is rolling…`;
        }
        if (state.over) return `${names[state.over.winner]} wins the race!`;
        if (busy) return `${names[state.turn]} ${state.dice ? 'moves' : 'waits'}…`;
        return state.turn === 0 ? 'Your turn' : `${names[state.turn]} is rolling…`;
      }

      function paint() {
        const positions = online
          ? (Array.isArray(onlineMsg?.board?.positions) ? onlineMsg.board.positions : [1, 1])
          : state.positions;
        const turnSeat = online ? (onlineMsg?.started ? onlineMsg.turn : -1) : state.turn;
        const die = online ? onlineDie : state.dice;
        q('#die').textContent = die ?? '–';
        q('#seats').innerHTML = (online ? names : names).map((name, seat) => {
          if (online && seat > 1) return '';
          const position = positions[seat] ?? 0;
          return `
          <div class="sl-seat${turnSeat === seat && !(online ? onlineMsg?.result : state.over) ? ' is-turn' : ''}" style="--seat:#${SEAT_COLOURS[seat].toString(16).padStart(6, '0')}">
            <span class="sl-avatar"><img src="${spriteUrl(species[seat])}" alt="" width="96" height="96" /></span>
            <span class="sl-seat-name">${ctx.esc(name)}${online && seat === mySeat() ? ' (you)' : ''}<small>${ctx.esc(pieceName(seat))} token</small></span>
            <span class="sl-square${position >= LAST ? ' is-done' : ''}">${position >= LAST ? '100 ✓' : Math.max(1, position)}</span>
          </div>`;
        }).join('');
        const turn = q('#turn');
        turn.textContent = statusText();
        turn.classList.toggle('is-over', online ? Boolean(onlineMsg?.result) : Boolean(state.over));
        q('#log').innerHTML = (online ? onlineLog : state.log).slice(0, 10).map(line => `<p>${ctx.esc(line)}</p>`).join('');
        q('#roll').disabled = !myTurn();
        q('#new-game').textContent = online ? (onlineMsg?.result ? 'Play again' : 'Leave table') : 'New game';
        q('#hint').textContent = online
          ? (onlineMsg?.result ? 'Tap Play again for a rematch.' : myTurn() ? 'Tap the button to roll.' : '')
          : (state.over ? 'Start a new game to play again.' : myTurn() ? 'Tap the button to roll.' : `Wait for ${names[state.turn]}.`);
      }

      // ---------- solo game ----------
      // The piece hops square by square, then rides the ladder or the snake.
      function pathFor(result) {
        const steps = [];
        for (let n = result.from + 1; n <= result.landing; n++) {
          steps.push({square: n, duration: 0.16, arc: 0.6});
        }
        if (result.jump) steps.push({square: result.jump, duration: 0.9, arc: 2});
        return steps;
      }

      function play(seat) {
        if (state.over) return;
        const result = takeTurn(state, seat);
        if (!result.ok) return;
        busy = true;
        view?.rollDie(result.die);
        paint();

        const after = () => {
          busy = false;
          if (!alive) return;
          paint();
          if (state.over) {
            ctx.toast(seat === 0 ? 'You win the race!' : `${names[seat]} wins the race.`);
            return;
          }
          if (state.turn !== 0) timer = setTimeout(() => play(state.turn), 380);
        };

        if (view) view.walk(seat, pathFor(result), after);
        else after();
      }

      // ---------- online table ----------
      function send(data) {
        if (!socket || !connected) return false;
        return socket.send(data);
      }

      function onServerMessage(msg) {
        if (!alive) return;
        if (msg.type === 'arcadeState' && msg.game === 'snakes') {
          const players = Array.isArray(msg.players) ? msg.players : [];
          const seat = Number.isInteger(msg.seat) ? msg.seat : -1;
          if (seat < 0) {
            onlineMsg = msg;
            if (msg.locked || msg.started) {
              onlineStatus = 'A Snakes table is already in play. Waiting for it to close…';
              paint();
              return;
            }
            if (players.length && Date.now() - onlineAction > 900) {
              onlineAction = Date.now();
              send({type: 'arcadeJoin', game: 'snakes'});
            } else if (!players.length && Date.now() - onlineAction > 900) {
              onlineAction = Date.now();
              send({type: 'arcadeCreate', game: 'snakes'});
            }
            onlineStatus = 'Looking for the Snakes table…';
            paint();
            return;
          }
          onlineMsg = msg;
          onlineStatus = '';
          const board = msg.board || {};
          const positions = Array.isArray(board.positions) ? board.positions : [1, 1];
          const me = players[seat];
          const other = players[1 - seat];
          names = [
            seat === 0 ? (me?.name || trainer.name) : (other?.name || 'Online trainer'),
            seat === 0 ? (other?.name || 'Online trainer') : (me?.name || trainer.name),
          ];
          state = {
            names,
            positions: positions.map(position => Math.max(1, position)),
            turn: Number.isInteger(msg.turn) ? msg.turn : 0,
            dice: board.move?.roll ?? onlineDie,
            over: msg.result ? {winner: null, text: msg.result} : null,
            log: onlineLog,
          };
          if (msg.log && onlineLog[0] !== msg.log) onlineLog.unshift(String(msg.log));
          if (msg.result && onlineLog[0] !== String(msg.result)) onlineLog.unshift(String(msg.result));
          state.log = onlineLog;
          const move = board.move;
          if (move && move.id !== lastMoveId) {
            lastMoveId = move.id;
            onlineDie = move.roll;
            view?.rollDie(move.roll);
            const steps = [];
            for (let n = Math.max(0, move.from) + 1; n <= move.landing; n++) steps.push({square: Math.max(1, n), duration: 0.16, arc: 0.6});
            if (move.to !== move.landing) steps.push({square: Math.max(1, move.to), duration: 0.9, arc: 2});
            if (steps.length && view) {
              busy = true;
              view.walk(move.seat, steps, () => {
                busy = false;
                if (alive) { paintPieces(); paint(); }
              });
            } else paintPieces();
          } else {
            paintPieces();
          }
          paint();
          return;
        }
        if (msg.type === 'arcadeError' && (!msg.game || msg.game === 'snakes')) {
          const text = msg.error || 'The server refused that action.';
          if (/already open/i.test(text)) {
            if (Date.now() - onlineAction > 900) { onlineAction = Date.now(); send({type: 'arcadeJoin', game: 'snakes'}); }
          } else if (/No open/i.test(text)) {
            onlineStatus = 'A Snakes table is already in play. Waiting for it to close…';
            if (Date.now() - onlineAction > 900) { onlineAction = Date.now(); send({type: 'arcadeCreate', game: 'snakes'}); }
            paint();
          } else {
            onlineStatus = text;
            ctx.toast(text);
            paint();
          }
        }
      }

      q('#roll').addEventListener('click', () => {
        if (!myTurn()) return;
        if (online) {
          send({type: 'arcadeAction', game: 'snakes', action: 'roll'});
          return;
        }
        play(0);
      });

      q('#piece').value = String(species[0]);
      q('#piece').addEventListener('change', event => {
        species[0] = Number(event.target.value);
        try {
          localStorage.setItem(PIECE_KEY, String(species[0]));
        } catch {
          // The new piece still shows for this game.
        }
        paintPieces();
        paint();
      });

      const zoom = step => () => view?.zoom(step);
      q('#zoom-in').addEventListener('click', zoom('in'));
      q('#zoom-out').addEventListener('click', zoom('out'));
      q('#zoom-fit').addEventListener('click', zoom('fit'));

      q('#new-game').addEventListener('click', () => {
        if (online) {
          if (onlineMsg?.result) { send({type: 'arcadeRematch', game: 'snakes'}); return; }
          send({type: 'arcadeLeave', game: 'snakes'});
          ctx.go('games');
          return;
        }
        clearTimeout(timer);
        timer = null;
        busy = false;
        state = createGame(names);
        state.positions.forEach((position, seat) => view?.placePiece(seat, position));
        paintPieces();
        paint();
        ctx.toast('New race. You start.');
      });

      if (online) {
        q('.sl-pick').hidden = true;
        socket = openTableSocket({
          trainer,
          onOpen() {
            connected = true;
            onlineStatus = '';
            send({type: 'arcadePresence', game: 'snakes'});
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
          if (onlineMsg?.started && mySeat() >= 0) return;
          send({type: 'arcadePresence', game: 'snakes'});
        }, 2500);
        this.destroy = () => {
          alive = false;
          clearTimeout(timer);
          clearInterval(poll);
          timer = null;
          if (onlineMsg && mySeat() >= 0) send({type: 'arcadeLeave', game: 'snakes'});
          socket?.close();
          socket = null;
          view?.dispose();
        };
      } else {
        this.destroy = () => {
          alive = false;
          clearTimeout(timer);
          timer = null;
          view?.dispose();
        };
      }

      paintPieces();
      paint();
    },
  };
}
