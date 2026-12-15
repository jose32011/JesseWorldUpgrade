export const SIZE = 10;
export const SHIPS = [
  { id: 'carrier', name: 'Carrier', size: 5, code: 'CV' },
  { id: 'battleship', name: 'Battleship', size: 4, code: 'BB' },
  { id: 'cruiser', name: 'Cruiser', size: 3, code: 'CA' },
  { id: 'submarine', name: 'Submarine', size: 3, code: 'SS' },
  { id: 'destroyer', name: 'Destroyer', size: 2, code: 'DD' },
];
export const at = (row, col) => row * SIZE + col;
export const coordinates = index => [Math.floor(index / SIZE), index % SIZE];
export const label = index => {
  const [row, col] = coordinates(index);
  return String.fromCharCode(65 + row) + (col + 1);
};

function shipCells(ship, row, col, vertical) {
  const cells = [];
  for (let offset = 0; offset < ship.size; offset++) {
    const r = row + (vertical ? offset : 0);
    const c = col + (vertical ? 0 : offset);
    if (r < 0 || c < 0 || r >= SIZE || c >= SIZE) return null;
    cells.push(at(r, c));
  }
  return cells;
}

export class Board {
  fleet = new Map();
  shots = new Map();

  preview(id, row, col, vertical) {
    const ship = SHIPS.find(entry => entry.id === id);
    if (!ship || !Number.isInteger(row) || !Number.isInteger(col)) return null;
    const cells = shipCells(ship, row, col, vertical);
    if (!cells) return null;
    for (const other of this.fleet.values()) {
      if (other.id !== id && cells.some(cell => other.cells.includes(cell))) return null;
    }
    return cells;
  }

  place(id, row, col, vertical) {
    if (this.shots.size) return false;
    const cells = this.preview(id, row, col, vertical);
    if (!cells) return false;
    this.fleet.set(id, { ...SHIPS.find(ship => ship.id === id), cells, vertical, hits: 0 });
    return true;
  }

  fire(index) {
    if (!Number.isInteger(index) || index < 0 || index >= SIZE * SIZE || this.shots.has(index)) return null;
    const ship = [...this.fleet.values()].find(entry => entry.cells.includes(index));
    if (ship) ship.hits++;
    const sunk = Boolean(ship && ship.hits === ship.size);
    const shot = { index, kind: ship ? (sunk ? 'sunk' : 'hit') : 'miss', ship: sunk ? ship : null };
    this.shots.set(index, shot);
    return shot;
  }

  get remaining() {
    return [...this.fleet.values()].filter(ship => ship.hits < ship.size).length;
  }
}

function placements(ship) {
  const options = [];
  for (let row = 0; row < SIZE; row++) {
    for (let col = 0; col < SIZE; col++) {
      for (const vertical of [false, true]) {
        const cells = shipCells(ship, row, col, vertical);
        if (cells) options.push({ row, col, vertical, cells });
      }
    }
  }
  return options;
}

const OPTIONS = Object.fromEntries(SHIPS.map(ship => [ship.id, placements(ship)]));

export function randomBoard(random = Math.random) {
  const board = new Board();
  function deploy(next) {
    if (next === SHIPS.length) return true;
    const { id } = SHIPS[next];
    const options = [...OPTIONS[id]];
    while (options.length) {
      const [{ row, col, vertical }] = options.splice(Math.floor(random() * options.length), 1);
      if (board.place(id, row, col, vertical) && deploy(next + 1)) return true;
      board.fleet.delete(id);
    }
    return false;
  }
  deploy(0);
  return board;
}

export class FleetAI {
  shots = new Map();
  remaining = new Set(SHIPS.map(ship => ship.id));

  record(shot) {
    this.shots.set(shot.index, shot.kind);
    if (shot.kind === 'sunk') {
      this.remaining.delete(shot.ship.id);
      for (const index of shot.ship.cells) this.shots.set(index, 'sunk');
    }
  }

  target(random = Math.random) {
    const hits = [...this.shots].filter(([, value]) => value === 'hit').map(([index]) => index);
    const counts = new Float64Array(SIZE * SIZE);
    const pursuits = new Float64Array(SIZE * SIZE);
    for (const id of this.remaining) {
      for (const { cells } of OPTIONS[id]) {
        if (cells.some(index => ['miss', 'sunk'].includes(this.shots.get(index)))) continue;
        const matches = hits.filter(index => cells.includes(index)).length;
        for (const index of cells) {
          if (this.shots.has(index)) continue;
          counts[index]++;
          if (matches) pursuits[index] += 12 ** matches;
        }
      }
    }
    const hunting = !pursuits.some(value => value > 0);
    const scores = hunting ? counts : pursuits;
    const available = [...scores.keys()].filter(index => !this.shots.has(index));
    let best = -Infinity;
    let choices = [];
    for (const index of available) {
      const [row, col] = coordinates(index);
      const score = scores[index] + (hunting && (row + col) % 2 === 0 ? 0.1 : 0);
      if (score > best) {
        best = score;
        choices = [];
      }
      if (score === best) choices.push(index);
    }
    return choices[Math.floor(random() * choices.length)];
  }
}

export class Match {
  constructor() {
    this.player = new Board();
    this.enemy = randomBoard();
    this.ai = new FleetAI();
    this.phase = 'placement';
    this.round = 1;
  }

  start() {
    if (this.phase !== 'placement' || this.player.fleet.size !== SHIPS.length) return false;
    this.phase = 'player';
    return true;
  }

  shoot(side, index) {
    if (this.phase !== side || (side !== 'player' && side !== 'enemy')) return null;
    const board = side === 'player' ? this.enemy : this.player;
    const shot = board.fire(index);
    if (!shot) return null;
    if (side === 'enemy') this.ai.record(shot);
    if (!board.remaining) {
      this.winner = side;
      this.phase = 'finished';
    } else {
      this.phase = side === 'player' ? 'enemy' : 'player';
      if (side === 'enemy') this.round++;
    }
    return shot;
  }
}
