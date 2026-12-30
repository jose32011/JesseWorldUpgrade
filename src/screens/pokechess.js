import {Chess} from 'chess.js';
import icons from '../icons.js';
import {flowSteps} from '../steps.js';
import {chooseMove} from '../chess/ai.js';
import {readChoice} from '../games-data.js';
import {openTableSocket} from '../table-socket.js';
import {createPokeBoard3D} from '../pokechess/board3d.js';

// Pokémon Chess. Normal chess rules and the same chess.js library as the
// island board. Each piece is a Pokémon sprite from PokéAPI, cached by the
// game server under /api/pokemon/sprites/. Pieces walk square by square.
const FILES = 'abcdefgh';
const SPRITE = id => `/api/pokemon/sprites/${id}.png`;
const POKE = {
  p: {id: 133, name: 'Eevee', piece: 'Pawn', glyph: '♙'},
  n: {id: 77, name: 'Ponyta', piece: 'Knight', glyph: '♘'},
  b: {id: 64, name: 'Kadabra', piece: 'Bishop', glyph: '♗'},
  r: {id: 76, name: 'Golem', piece: 'Rook', glyph: '♖'},
  q: {id: 282, name: 'Gardevoir', piece: 'Queen', glyph: '♕'},
  k: {id: 25, name: 'Pikachu', piece: 'King', glyph: '♔'},
};
const STEP_MS = 170;

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const squareFile = square => FILES.indexOf(square[0]);
const squareRank = square => Number(square[1]) - 1;
const squareOf = (file, rank) => FILES[file] + (rank + 1);

function readFen(fen) {
  const map = new Map();
  fen.split(' ')[0].split('/').forEach((row, rowIndex) => {
    let file = 0;
    for (const char of row) {
      if (char >= '1' && char <= '8') {
        file += Number(char);
        continue;
      }
      const color = char === char.toUpperCase() ? 'w' : 'b';
      map.set(FILES[file] + (8 - rowIndex), {color, type: char.toLowerCase()});
      file++;
    }
  });
  return map;
}

// Compare two board positions and find the moving pieces and captures. This
// works for normal moves, castling (king and rook), en passant and promotion.
function diffPlan(oldFen, newFen) {
  const before = readFen(oldFen);
  const after = readFen(newFen);
  const sources = [];
  const destinations = [];
  for (const [square, piece] of before) {
    const now = after.get(square);
    if (!now || now.color !== piece.color || now.type !== piece.type) sources.push({square, ...piece});
  }
  for (const [square, piece] of after) {
    const was = before.get(square);
    if (!was || was.color !== piece.color || was.type !== piece.type) destinations.push({square, ...piece});
  }
  const moves = [];
  const captured = [];
  const used = new Set();
  const distance = (a, b) => Math.abs(squareFile(a) - squareFile(b)) + Math.abs(squareRank(a) - squareRank(b));
  const pick = (source, sameType) => {
    let best = -1;
    let bestDistance = Infinity;
    destinations.forEach((destination, index) => {
      if (used.has(index) || destination.color !== source.color) return;
      if (sameType && destination.type !== source.type) return;
      const d = distance(source.square, destination.square);
      if (d < bestDistance) {
        best = index;
        bestDistance = d;
      }
    });
    return best;
  };
  for (const source of sources) {
    let index = pick(source, true);
    let promoted = false;
    if (index < 0) {
      index = pick(source, false);
      promoted = index >= 0;
    }
    if (index >= 0) {
      used.add(index);
      const target = destinations[index];
      moves.push({color: source.color, type: source.type, from: source.square, to: target.square, promoted: promoted || target.type !== source.type, path: walkPath(source.square, target.square, source.type)});
    } else captured.push(source.square);
  }
  return {moves, captured};
}

// Steps from one square to another. Knights hop in an L shape; all other
// pieces walk one square at a time along the line.
function walkPath(from, to, type) {
  const fromF = squareFile(from);
  const fromR = squareRank(from);
  const toF = squareFile(to);
  const toR = squareRank(to);
  const dx = toF - fromF;
  const dy = toR - fromR;
  if (!dx && !dy) return [];
  const sx = Math.sign(dx);
  const sy = Math.sign(dy);
  const steps = [];
  if (type === 'n') {
    if (Math.abs(dx) >= Math.abs(dy)) {
      for (let f = fromF + sx; f !== fromF + dx; f += sx) steps.push(squareOf(f, fromR));
      steps.push(squareOf(fromF + dx, fromR));
      steps.push(to);
    } else {
      for (let r = fromR + sy; r !== fromR + dy; r += sy) steps.push(squareOf(fromF, r));
      steps.push(squareOf(fromF, fromR + dy));
      steps.push(to);
    }
  } else {
    const count = Math.max(Math.abs(dx), Math.abs(dy));
    for (let i = 1; i <= count; i++) steps.push(squareOf(fromF + sx * i, fromR + sy * i));
  }
  return steps.filter((square, index) => square !== (index ? steps[index - 1] : from));
}

export default function pokechessScreen(ctx) {
  const trainer = ctx.active();
  const choice = readChoice();
  const online = choice?.gameId === 'pokechess' && choice.mode === 'online';

  return {
    html: `
      ${flowSteps('play')}
      <header class="screen-head">
        <span class="kicker">${icons.crown} Pokémon Chess</span>
        <h1>Pokémon walking chess</h1>
        <p class="lead">${trainer
          ? (online
            ? `${ctx.esc(trainer.name)}, you join the online Pokémon Chess table. Normal chess rules with walking Pokémon pieces from PokéAPI.`
            : `${ctx.esc(trainer.name)}, you play White against the island champion. Normal chess rules with walking Pokémon pieces from PokéAPI.`)
          : 'Create a trainer before you sit at the board.'}</p>
      </header>
      ${trainer ? `
      <div class="pc-layout">
        <section class="panel pc-board-panel">
          <div class="pc-board-head">
            <div>
              <h2>Board</h2>
              <p class="sub">Tap a Pokémon, then a highlighted square. Pieces walk one square at a time.</p>
            </div>
            <div class="pc-tools">
              <button class="btn small ghost" type="button" id="pc-flip">${icons.refresh} Flip</button>
              <button class="btn small ghost" type="button" id="pc-solo">${icons.play} Play vs champion</button>
              <button class="btn small ghost" type="button" id="pc-new">New game</button>
            </div>
          </div>
          <div class="pc-board-wrap">
            <div class="pc-3d-host" id="pc-board"></div>
          </div>
          <p class="pc-help">Drag to turn the 3D board. Scroll or use + / − to zoom. Tap a Pokémon, then a lit square. Pikachu is King, Gardevoir Queen, Golem Rook, Kadabra Bishop, Ponyta Knight and Eevee Pawn. Promotions become a Queen.</p>
        </section>

        <aside class="panel pc-side">
          <div class="pc-turn" id="pc-turn" role="status">White to move</div>
          <div class="review">
            <div class="review-row"><span>Trainer</span><b>${ctx.esc(trainer.name)}</b></div>
            <div class="review-row"><span>You play</span><b id="pc-side">White</b></div>
            <div class="review-row"><span>Opponent</span><b id="pc-opponent">Island champion</b></div>
          </div>
          <div class="pc-picked" id="pc-picked">Tap a Pokémon to start.</div>
          <h3>Moves</h3>
          <div class="chess-history" id="pc-history">No moves yet.</div>
          <h3>Pokémon pieces</h3>
          <ul class="pc-legend" id="pc-legend"></ul>
          <p class="pc-credit">Sprites from PokéAPI (PokeAPI/sprites). Fan project — not affiliated with Nintendo or Game Freak.</p>
          <button class="btn primary wide" type="button" data-route="games">${icons.dice} Choose another game</button>
        </aside>
      </div>` : `<div class="empty-state">
          <p style="margin:0 0 12px">Create a trainer. That is step 1 of the lobby.</p>
          <button class="btn primary" type="button" data-route="create">${icons.plus} Create a trainer</button>
        </div>`}
    `,

    mount(root) {
      if (!trainer) return;
      const q = selector => root.querySelector(selector);
      const turnEl = q('#pc-turn');
      const pickedEl = q('#pc-picked');
      const historyEl = q('#pc-history');
      const legendEl = q('#pc-legend');
      const soloButton = q('#pc-solo');

      // Warm the browser cache so the first walk starts at once.
      for (const piece of Object.values(POKE)) {
        const image = new Image();
        image.src = SPRITE(piece.id);
      }
      legendEl.innerHTML = Object.values(POKE).map(piece => `
        <li><img src="${SPRITE(piece.id)}" alt="" loading="lazy" /><span>${piece.name}</span><b>${piece.piece}</b></li>`).join('');

      let game = new Chess();
      let soloMode = !online;
      let selected = null;
      let orientation = online ? 'w' : 'w';
      let result = null;
      let busy = false;
      let alive = true;
      let lastMove = null;
      let aiTimer = null;
      let socket = null;
      let connected = false;
      let onlineState = null;
      let message = '';
      let queue = Promise.resolve();
      let boardView = null;

      const myColor = () => (soloMode ? 'w' : (onlineState?.color || null));
      const bothSeated = () => Boolean(onlineState?.seats?.w && onlineState?.seats?.b);
      const onlineReady = () => Boolean(onlineState && onlineState.color && bothSeated()
        && !onlineState.result && onlineState.turn === onlineState.color && !busy);
      const positionOf = square => {
        const file = squareFile(square);
        const rank = squareRank(square);
        return orientation === 'w' ? {x: file, y: 7 - rank} : {x: 7 - file, y: rank};
      };

      function legalMoves() {
        if (soloMode) return selected ? game.moves({square: selected, verbose: true}) : [];
        if (!selected || !onlineState) return [];
        return (onlineState.legal || []).filter(move => move.from === selected);
      }

      function updateText() {
        const over = soloMode ? Boolean(result) : Boolean(onlineState?.result);
        let text;
        if (soloMode) {
          if (result) text = result;
          else if (busy) text = aiTimer ? 'The island champion is thinking…' : 'Pieces are walking…';
          else text = `${game.turn() === 'w' ? 'White' : 'Black'} to move${game.isCheck() ? ' · Check!' : ''}`;
        } else if (message) text = message;
        else if (!connected) text = 'Connecting to the game server…';
        else if (!onlineState) text = 'Looking for the Pokémon Chess table…';
        else if (onlineState.result) text = onlineState.result;
        else if (!bothSeated()) text = 'Waiting for another trainer to join the table…';
        else if (!onlineState.color) text = 'The table is full. You are watching this game.';
        else if (busy) text = 'Pieces are walking…';
        else if (onlineState.turn === onlineState.color) {
          text = `Your turn · you play ${onlineState.color === 'w' ? 'White' : 'Black'}${onlineState.check ? ' · Check!' : ''}`;
        } else text = `Opponent is thinking…${onlineState.check ? ' · Check!' : ''}`;
        turnEl.textContent = text;
        turnEl.classList.toggle('is-over', over);
        const colour = myColor();
        q('#pc-side').textContent = colour === 'w' ? 'White' : colour === 'b' ? 'Black' : 'Watching';
        q('#pc-opponent').textContent = soloMode ? 'Island champion' : 'Online trainer';
        const piece = selected ? readFen(game.fen()).get(selected) : null;
        const options = legalMoves();
        pickedEl.textContent = piece
          ? `${POKE[piece.type].piece} · ${POKE[piece.type].name} on ${selected} · ${options.length} move${options.length === 1 ? '' : 's'}`
          : soloMode
            ? (result ? 'Game over. Press New game to play again.' : 'Tap a Pokémon to start.')
            : (onlineReady() ? 'Tap your Pokémon to start.' : 'Wait for your turn.');
        const history = soloMode ? game.history() : (onlineState?.history || []);
        historyEl.textContent = history.length
          ? history.map((move, index) => `${index % 2 === 0 ? `${Math.floor(index / 2) + 1}. ` : ''}${move}`).join(' ')
          : 'No moves yet.';
        if (soloMode) {
          q('#pc-new').textContent = 'New game';
          soloButton.hidden = true;
        } else {
          q('#pc-new').textContent = onlineState?.result ? 'Rematch' : 'Resign';
          soloButton.hidden = false;
        }
      }

      function paint() {
        boardView?.update(game.fen(), selected, legalMoves(), orientation);
        updateText();
      }

      async function animatePlan(plan) {
        if (boardView) await boardView.animate(plan);
      }

      function detectResult() {
        if (game.isCheckmate()) result = `${game.turn() === 'w' ? 'Black' : 'White'} wins by checkmate`;
        else if (game.isStalemate()) result = 'Draw by stalemate';
        else if (game.isDraw()) result = 'Draw';
        else if (game.isGameOver()) result = 'Game over';
      }

      async function doSoloMove(input) {
        if (busy || result) return;
        const oldFen = game.fen();
        let move;
        try { move = game.move(input); } catch { return; }
        const newFen = game.fen();
        selected = null;
        lastMove = {from: move.from, to: move.to};
        busy = true;
        const plan = diffPlan(oldFen, newFen);
        updateText();
        await animatePlan(plan);
        if (!alive) return;
        detectResult();
        busy = false;
        paint();
        if (!result && game.turn() === 'b') playChampion();
      }

      function playChampion() {
        busy = true;
        updateText();
        aiTimer = setTimeout(async () => {
          aiTimer = null;
          if (!alive || !soloMode || result || game.turn() !== 'b') {
            busy = false;
            if (alive) paint();
            return;
          }
          let move = null;
          try { move = chooseMove(game); } catch {}
          if (!move) {
            busy = false;
            paint();
            return;
          }
          const oldFen = game.fen();
          try { game.move(move); } catch {
            busy = false;
            paint();
            return;
          }
          const newFen = game.fen();
          lastMove = {from: move.from, to: move.to};
            const plan = diffPlan(oldFen, newFen);
          updateText();
          await animatePlan(plan);
          if (!alive) return;
          detectResult();
          busy = false;
          paint();
          ctx.toast('Your turn.');
        }, 550);
      }

      function resetLocal() {
        clearTimeout(aiTimer);
        aiTimer = null;
        game = new Chess();
        selected = null;
        orientation = 'w';
        result = null;
        busy = false;
        lastMove = null;
        paint();
      }

      async function handleOnlineState(msg) {
        if (!alive) return;
        const oldFen = game.fen();
        const newFen = msg.fen;
        const history = msg.history || [];
        message = '';
        if (newFen !== oldFen && history.length > 0) {
          busy = true;
          selected = null;
            const plan = diffPlan(oldFen, newFen);
          if (plan.moves.length) lastMove = {from: plan.moves[0].from, to: plan.moves[0].to};
          await animatePlan(plan);
          if (!alive) return;
        }
        try { game = new Chess(newFen); } catch {}
        if (history.length === 0) lastMove = null;
        onlineState = msg;
        result = msg.result || null;
        if (msg.color) orientation = msg.color;
        selected = null;
        busy = false;
        paint();
      }

      function onSquare(square) {
        if (busy) return;
        if (soloMode) {
          if (result) return;
          if (selected && legalMoves().some(move => move.to === square)) {
            doSoloMove({from: selected, to: square, promotion: 'q'});
            return;
          }
          const boardNow = readFen(game.fen());
          const piece = boardNow.get(square);
          selected = piece && piece.color === game.turn() ? square : null;
          paint();
          return;
        }
        if (!onlineReady()) return;
        if (selected && selected !== square && legalMoves().some(move => move.to === square)) {
          socket?.send({type: 'pokechessMove', from: selected, to: square, promotion: 'q'});
          selected = null;
          busy = true;
          paint();
          return;
        }
        const boardNow = readFen(game.fen());
        const piece = boardNow.get(square);
        selected = piece && piece.color === onlineState.color ? square : null;
        paint();
      }

      q('#pc-flip').addEventListener('click', () => {
        orientation = orientation === 'w' ? 'b' : 'w';
        paint();
      });

      q('#pc-new').addEventListener('click', () => {
        if (soloMode) {
          resetLocal();
          ctx.toast('New game. White starts.');
          return;
        }
        if (!onlineState) return;
        socket?.send({type: onlineState.result ? 'pokechessRematch' : 'pokechessResign'});
      });

      soloButton.addEventListener('click', () => {
        clearTimeout(aiTimer);
        if (socket) {
          socket.send({type: 'pokechessLeave'});
          socket.close();
          socket = null;
        }
        connected = false;
        onlineState = null;
        message = '';
        soloMode = true;
        resetLocal();
        ctx.toast('Playing against the island champion.');
      });

      if (online) {
        socket = openTableSocket({
          trainer,
          onOpen() {
            connected = true;
            message = '';
            socket?.send({type: 'pokechessJoin'});
            paint();
          },
          onMessage(msg) {
            if (!alive) return;
            if (msg.type === 'pokechessState') {
              queue = queue.then(() => handleOnlineState(msg)).catch(() => { busy = false; if (alive) paint(); });
            } else if (msg.type === 'pokechessError') {
              message = msg.error || 'That move is not allowed.';
              busy = false;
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

      boardView = createPokeBoard3D(q('#pc-board'), onSquare);
      paint();
      this.destroy = () => {
        alive = false;
        clearTimeout(aiTimer);
        aiTimer = null;
        boardView?.dispose();
        boardView = null;
        if (socket) {
          try { socket.send({type: 'pokechessLeave'}); } catch {}
          socket.close();
          socket = null;
        }
      };
    },
  };
}
