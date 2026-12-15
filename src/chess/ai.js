// Small chess player: it scores every move, then every reply, and picks the
// best result. Same idea as the JesseWorld island champion.
const VALUES = {p: 100, n: 320, b: 335, r: 500, q: 900, k: 0};

function evaluate(game) {
  if (game.isCheckmate()) return game.turn() === 'b' ? -100000 : 100000;
  if (game.isDraw()) return 0;
  return game.board().flat().filter(Boolean).reduce((score, piece) => {
    const rankBonus = piece.type === 'p'
      ? (piece.color === 'b' ? 7 - Number(piece.square[1]) : Number(piece.square[1]) - 2) * 5
      : 0;
    return score + (piece.color === 'b' ? 1 : -1) * (VALUES[piece.type] + rankBonus);
  }, 0);
}

// The board plays Black, so it looks for the highest score for Black.
export function chooseMove(game) {
  let best = -Infinity;
  let choice = null;
  for (const move of game.moves({verbose: true})) {
    game.move(move);
    let score = evaluate(game);
    if (!game.isGameOver()) {
      score = Infinity;
      for (const reply of game.moves({verbose: true})) {
        game.move(reply);
        score = Math.min(score, evaluate(game));
        game.undo();
      }
    }
    game.undo();
    if (score > best) {
      best = score;
      choice = move;
    }
  }
  return choice;
}
