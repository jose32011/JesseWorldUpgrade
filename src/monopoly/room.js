import {createMonopolyBoard, monopolyAction, MONOPOLY_PROPERTY_BY_SPACE, MONOPOLY_PROPERTIES} from './game.js';

// Local Monopoly table for one player against the JesseWorld Island Bot.
// The rules and the bot steps match the shared game server (arcade-room.js),
// so solo play works without a connection.

const YOU = 'you';
const BOT = 'bot';
const randDie = () => 1 + Math.floor(Math.random() * 6);

export function createLocalMonopoly(playerName = 'You') {
  let room = null;
  let timer = null;
  const listeners = new Set();

  function state() {
    if (!room) return null;
    return {
      type: 'arcadeState',
      game: 'monopoly',
      started: room.started,
      players: room.players.map((player, seat) => ({id: player.id, name: player.name, seat})),
      seat: 0,
      turn: room.turn,
      result: room.result || null,
      log: room.log || '',
      phase: room.phase || '',
      board: room.board || null,
      properties: MONOPOLY_PROPERTIES,
    };
  }

  function emit() {
    const next = state();
    for (const listener of listeners) listener(next);
  }

  function startGame() {
    clearTimeout(timer);
    timer = null;
    room = {
      game: 'monopoly',
      players: [{id: YOU, name: playerName}, {id: BOT, name: 'Island Bot'}],
      started: true,
      turn: 0,
      result: null,
      log: '',
      phase: 'play',
    };
    const b = createMonopolyBoard(2);
    room.board = b;
    let tied = [0, 1];
    const openingRolls = [[0, 0], [0, 0]];
    while (tied.length > 1) {
      const rolls = tied.map(() => [randDie(), randDie()]);
      rolls.forEach((roll, index) => { openingRolls[tied[index]] = roll; });
      const high = Math.max(...rolls.map(pair => pair[0] + pair[1]));
      tied = tied.filter((_, index) => rolls[index][0] + rolls[index][1] === high);
    }
    room.turn = tied[0];
    b.openingRolls = openingRolls;
    room.log = `${room.players[room.turn].name} rolled highest and goes first.`;
  }

  function activeSeat() {
    const b = room.board;
    if (b.phase === 'auction') return b.auction?.current;
    if (b.phase === 'debt') return b.debt?.seat;
    return room.turn;
  }

  function botTurn() {
    if (!room?.started) return;
    const b = room.board;
    const seat = activeSeat();
    if (seat !== 1) return;
    if (b.phase === 'trade' && b.pending?.to === 1) {
      // The Island Bot declines every trade so the turn never gets stuck.
      act(1, 'tradeRespond', {accept: false});
      return;
    }
    if (b.phase === 'purchase') {
      const cost = MONOPOLY_PROPERTY_BY_SPACE.get(b.pending?.space)?.cost || 0;
      act(1, b.cash[1] >= cost + 100 ? 'buy' : 'auction', {});
    } else if (b.phase === 'auction') {
      const price = MONOPOLY_PROPERTY_BY_SPACE.get(b.auction?.space)?.cost || 0;
      const maxBid = Math.min(b.cash[1], price * 1.25);
      if (b.auction.highBid + 1 <= maxBid) act(1, 'bid', {amount: b.auction.highBid + 1});
      else act(1, 'auctionPass', {});
    } else if (b.phase === 'tax') {
      const worth = b.cash[1]
        + b.owners.reduce((sum, owner, index) => sum + (owner === 1 ? MONOPOLY_PROPERTY_BY_SPACE.get(index)?.cost || 0 : 0), 0)
        + b.houses.reduce((sum, n, index) => sum + (b.owners[index] === 1 ? n * (MONOPOLY_PROPERTY_BY_SPACE.get(index)?.houseCost || 0) : 0), 0);
      act(1, Math.floor(worth * .1) < b.pending.amount ? 'taxPercent' : 'taxFixed', {});
    } else if (b.phase === 'debt') {
      const space = b.owners.findIndex((owner, index) => {
        const property = MONOPOLY_PROPERTY_BY_SPACE.get(index);
        return owner === 1 && !b.mortgages[index] && !b.houses[index]
          && (!property || property.kind !== 'street' || !MONOPOLY_PROPERTIES.some(item => item.group === property.group && b.houses[item.space]));
      });
      if (space >= 0) act(1, 'mortgage', {space});
      else {
        const sell = b.owners.findIndex((owner, index) => {
          const property = MONOPOLY_PROPERTY_BY_SPACE.get(index);
          return owner === 1 && property?.kind === 'street' && b.houses[index] > 0
            && b.houses[index] === Math.max(...MONOPOLY_PROPERTIES.filter(item => item.group === property.group).map(item => b.houses[item.space]));
        });
        if (sell >= 0) act(1, 'sellHouse', {space: sell});
        else act(1, 'bankrupt', {});
      }
    } else if (b.jailed[1] && b.cash[1] > 100) act(1, 'payBail', {});
    else act(1, 'roll', {});
  }

  function scheduleBot() {
    clearTimeout(timer);
    timer = null;
    if (!room?.started) return;
    const b = room.board;
    const waiting = b.phase === 'trade' ? b.pending?.to : activeSeat();
    if (waiting !== 1) return;
    timer = setTimeout(() => {
      timer = null;
      botTurn();
    }, 650);
  }

  function act(seat, action, data = {}) {
    if (!room?.started) return false;
    if (!monopolyAction(room, seat, action, data)) return false;
    emit();
    scheduleBot();
    return true;
  }

  return {
    get state() { return state(); },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    start() {
      startGame();
      emit();
      scheduleBot();
    },
    action(action, data) {
      if (!room) return false;
      return act(0, action, data);
    },
    rematch() {
      if (!room?.result) return;
      startGame();
      emit();
      scheduleBot();
    },
    stop() {
      clearTimeout(timer);
      timer = null;
      room = null;
      listeners.clear();
    },
  };
}
