import {Chess} from 'chess.js';
import icons from '../icons.js';
import {flowSteps} from '../steps.js';
import {createBoardView} from '../chess/board.js';
import {chooseMove} from '../chess/ai.js';
import {readChoice} from '../games-data.js';
import {openTableSocket} from '../table-socket.js';

const PIECE_NAMES = {p: 'Pawn', r: 'Rook', n: 'Knight', b: 'Bishop', q: 'Queen', k: 'King'};

export default function chessScreen(ctx) {
  const trainer = ctx.active();
  const choice = readChoice();
  const online = choice?.gameId === 'chess' && choice.mode === 'online';

  return {
    html: `
      ${flowSteps('play')}
      <header class="screen-head">
        <span class="kicker">${icons.crown} Chess</span>
        <h1>Poké Ball chess board</h1>
        <p class="lead">${trainer
          ? (online
            ? `${ctx.esc(trainer.name)}, you join the online chess table. The first trainer sits on White, the second on Black.`
            : `${ctx.esc(trainer.name)}, you play White against the island champion. Tap one of your characters, then a green square.`)
          : 'Create a trainer before you sit at the board.'}</p>
      </header>
      ${trainer ? `
      <div class="chess-layout">
        <section class="panel chess-board-panel">
          <div class="chess-board-head">
            <div>
              <h2>Board</h2>
              <p class="sub">The characters are the JesseWorld chess pieces.</p>
            </div>
            <div class="chess-board-tools">
              <button class="btn small ghost" type="button" id="flip">${icons.refresh} Flip</button>
              <button class="btn small ghost" type="button" id="new-game">${online ? 'Resign' : 'New game'}</button>
            </div>
          </div>
          <div id="chess-host"></div>
          <p class="chess-help">Drag to turn the board. Scroll or use + / − to zoom.</p>
        </section>

        <aside class="chess-side panel">
          <div class="chess-turn" id="turn" role="status">White to move</div>
          <div class="review">
            <div class="review-row"><span>Trainer</span><b>${ctx.esc(trainer.name)}</b></div>
            <div class="review-row"><span>You play</span><b id="side">White</b></div>
            <div class="review-row"><span>Opponent</span><b id="opponent-name">${online ? 'Online trainer' : 'Island champion'}</b></div>
          </div>
          <div class="chess-picked-row">
            <span class="sub" id="picked">Tap a character to start.</span>
          </div>
          <h3>Moves</h3>
          <div class="chess-history" id="history">No moves yet.</div>
          <button class="btn primary wide" type="button" data-route="games" style="margin-top:14px">${icons.dice} Choose another game</button>
        </aside>
      </div>` : `<div class="empty-state">
          <p style="margin:0 0 12px">Create a trainer. That is step 1 of the lobby.</p>
          <button class="btn primary" type="button" data-route="create">${icons.plus} Create a trainer</button>
        </div>`}
    `,

    mount(root) {
      if (!trainer) return;
      const q = selector => root.querySelector(selector);
      let game = new Chess();
      let selected = null;
      let side = 'w';
      let result = null;
      let busy = false;
      let timer = null;
      let board = null;
      let ready = false;
      let alive = true;
      let socket = null;
      let connected = false;
      let onlineState = null;
      let message = '';

      const legalMoves = () => {
        if (online) {
          if (!selected || !onlineState) return [];
          return (onlineState.legal || []).filter(move => move.from === selected);
        }
        return selected ? game.moves({square: selected, verbose: true}) : [];
      };
      const myColor = () => (online ? onlineState?.color || null : 'w');
      const bothSeated = () => Boolean(onlineState?.seats?.w && onlineState?.seats?.b);
      const onlineReady = () => Boolean(onlineState && onlineState.color && bothSeated()
        && !onlineState.result && onlineState.turn === onlineState.color);

      function paint() {
        board?.update(game.fen(), selected, legalMoves(), side);
        let text;
        if (!ready) text = 'Setting up the board…';
        else if (online) {
          if (message) text = message;
          else if (!connected) text = 'Connecting to the game server…';
          else if (!onlineState) text = 'Looking for the chess table…';
          else if (onlineState.result) text = onlineState.result;
          else if (!bothSeated()) text = 'Waiting for another trainer to join the chess table…';
          else if (!onlineState.color) text = 'The chess table is full. You are watching this game.';
          else if (onlineState.turn === onlineState.color) {
            text = `Your turn · you play ${onlineState.color === 'w' ? 'White' : 'Black'}${onlineState.check ? ' · Check!' : ''}`;
          } else text = `Opponent is thinking…${onlineState.check ? ' · Check!' : ''}`;
        } else {
          const turn = game.turn() === 'w' ? 'White' : 'Black';
          text = result
            || (busy ? 'The island champion is thinking…'
              : `${turn} to move${game.isCheck() ? ' · Check!' : ''}`);
        }
        const turnEl = q('#turn');
        turnEl.textContent = text;
        turnEl.classList.toggle('is-over', online ? Boolean(onlineState?.result) : Boolean(result));
        const colour = myColor();
        q('#side').textContent = colour === 'b' ? 'Black' : colour === 'w' ? 'White' : 'Watching';
        const piece = selected ? game.get(selected) : null;
        const options = legalMoves();
        q('#picked').textContent = piece
          ? `${PIECE_NAMES[piece.type]} on ${selected} · ${options.length} move${options.length === 1 ? '' : 's'}`
          : online
            ? (onlineReady() ? 'Tap your character to start.' : 'Wait for your turn.')
            : 'Tap a character to start.';
        const history = online ? (onlineState?.history || []) : game.history();
        q('#history').textContent = history.length
          ? history.map((move, index) => `${index % 2 === 0 ? `${Math.floor(index / 2) + 1}. ` : ''}${move}`).join(' ')
          : 'No moves yet.';
        q('#new-game').textContent = online ? (onlineState?.result ? 'Rematch' : 'Resign') : 'New game';
      }

      function finish() {
        if (game.isCheckmate()) {
          result = `${game.turn() === 'w' ? 'Black' : 'White'} wins by checkmate`;
        } else if (game.isDraw()) {
          result = 'Draw';
        } else if (game.isGameOver()) {
          result = 'Game over';
        }
        return Boolean(result);
      }

      function playOpponent() {
        busy = true;
        paint();
        timer = setTimeout(() => {
          timer = null;
          const move = chooseMove(game);
          if (move) game.move(move);
          busy = false;
          paint();
          finish();
          paint();
          ctx.toast('Your turn.');
        }, 550);
      }

      function onSquare(square) {
        if (!ready) return;
        if (online) {
          if (!onlineReady()) return;
          const options = legalMoves();
          if (selected && selected !== square && options.some(move => move.to === square)) {
            socket?.send({type: 'chessMove', from: selected, to: square, promotion: 'q'});
            selected = null;
            paint();
            return;
          }
          const piece = game.get(square);
          selected = piece && piece.color === onlineState.color ? square : null;
          paint();
          return;
        }
        if (result || busy || !game) return;
        if (selected && legalMoves().some(move => move.to === square)) {
          game.move({from: selected, to: square, promotion: 'q'});
          selected = null;
          paint();
          if (!finish()) playOpponent();
          else paint();
          return;
        }
        const piece = game.get(square);
        selected = piece && piece.color === game.turn() ? square : null;
        paint();
      }

      // The JesseWorld characters take a moment to cut out, so show a note
      // first and build the board on the next frame.
      const host = q('#chess-host');
      host.innerHTML = '<div class="chess-loading" role="status">Placing the JesseWorld characters…</div>';
      setTimeout(() => {
        if (!host.isConnected) return;
        host.innerHTML = '';
        board = createBoardView(host, onSquare);
        ready = true;
        paint();
      }, 30);

      if (online) {
        socket = openTableSocket({
          trainer,
          onOpen() {
            connected = true;
            message = '';
            socket?.send({type: 'chessJoin'});
            paint();
          },
          onMessage(msg) {
            if (!alive) return;
            if (msg.type === 'chessState') {
              onlineState = msg;
              message = '';
              try { game = new Chess(msg.fen); } catch {}
              result = msg.result || null;
              if (msg.color) side = msg.color;
              if (selected) {
                const piece = game.get(selected);
                if (!piece || piece.color !== msg.color) selected = null;
              }
              paint();
            } else if (msg.type === 'chessError') {
              message = msg.error || 'That move is not allowed.';
              ctx.toast(message);
              paint();
            }
          },
          onClose() {
            connected = false;
            if (alive) paint();
          },
        });
      }

      q('#new-game').addEventListener('click', () => {
        if (online) {
          if (!onlineState) return;
          socket?.send({type: onlineState.result ? 'chessRematch' : 'chessResign'});
          return;
        }
        clearTimeout(timer);
        timer = null;
        game = new Chess();
        selected = null;
        side = 'w';
        result = null;
        busy = false;
        paint();
        ctx.toast('New game. White starts.');
      });

      q('#flip').addEventListener('click', () => {
        side = side === 'w' ? 'b' : 'w';
        paint();
      });

      paint();
      this.destroy = () => {
        alive = false;
        clearTimeout(timer);
        if (online) {
          socket?.send({type: 'chessLeave'});
          socket?.close();
          socket = null;
        }
        board?.dispose();
        board = null;
      };
    },
  };
}
