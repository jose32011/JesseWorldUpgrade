// Harbour City board view for the Jesse Games lobby.
// The Monopoly screen sends the game state and receives player actions.
// It is a copy of the JesseWorld board without the 3D walking players:
// simple coloured number tokens show where each player stands.

const names = ['Launch Wharf', 'Moss Lane', 'Seafarer Chest', 'Pine Lane', 'Port Duty', 'Cloud Ferry', 'Coral Road', 'Tide Cache', 'Driftwood Way', 'Glass Beach', 'Storm Shelter', 'Starfall Street', 'Wind Utility', 'Aurora Walk', 'Crystal Court', 'Moon Rail', 'Moon Market', 'Seafarer Chest', 'Frostpine Road', 'Willow Gardens', 'Calm Anchorage', 'Ember Boulevard', 'Tide Cache', 'Sunstone Way', 'Dragon Gate', 'Star Rail', 'Veyxia Plaza', 'Kingdom Avenue', 'Water Utility', 'Jesse Tower', 'Weather Detour', 'Crown Heights', 'Cloud Nine', 'Seafarer Chest', 'Moonlit Marina', 'Azure Rail', 'Tide Cache', 'Aurora Crown', 'Harbor Tax', 'Summit Estate'];
const groupColors = {brown: '#875334', 'light-blue': '#a3d7ec', pink: '#ed6d9c', orange: '#e99e50', red: '#d43e45', yellow: '#e4b331', green: '#45a870', blue: '#285cba'};
const palette = ['#35a9ff', '#ff5b5b', '#5bdb8b', '#f4c94e', '#ae77dc', '#ff9a43', '#72d4d2', '#d96ca4'];
const icons = ['🔵', '🔴', '🟢', '🟡', '🟣', '🟠', '🔷', '⚪'];
const cornerIcons = {0: '🚀', 4: '💰', 10: '🚓', 20: '🅿️', 30: '👮', 38: '💰'};

const board = document.getElementById('board');
const spaces = [];
let state = null;
let built = false;
let lastStateKey = '';
let popupKey = '';

const extra = document.createElement('style');
extra.textContent = `
select{background:#102c40;color:white;border:1px solid #78a5bf;padding:7px;border-radius:6px}
.owner-dot{position:absolute;bottom:1px;left:1px;width:9px;height:9px;border-radius:50%;border:1px solid white;z-index:3}
.built{position:absolute;bottom:0;right:1px;font-size:clamp(7px,1.3vw,14px);z-index:3;text-shadow:0 1px 2px #000}
.mp-tokens{position:absolute;left:0;right:0;bottom:16%;display:flex;flex-wrap:wrap;justify-content:center;gap:1px;z-index:4;pointer-events:none}
.mp-token{display:inline-grid;place-items:center;width:clamp(11px,1.5vw,16px);height:clamp(11px,1.5vw,16px);border:1px solid #fff;border-radius:50%;color:#08121d;font:900 clamp(6px,.9vw,9px)/1 system-ui,sans-serif;box-shadow:0 1px 2px #0007}
.mp-token.is-turn{box-shadow:0 0 0 2px #fff,0 0 6px #ffe08a}
.phase-controls{display:grid;gap:6px;margin-top:8px}.phase-controls button{width:100%;margin:2px 0}.phase-controls input,.trade-form input,.trade-form select{width:100%;padding:7px;border:1px solid #456378;border-radius:6px;background:#102c40;color:white}.trade-form{display:grid;gap:6px;margin-top:8px}.trade-form select[multiple]{min-height:70px}.advanced summary{cursor:pointer;color:#ffd98c;font-weight:bold;margin-top:9px}.advanced{font-size:12px}.advanced button{margin:3px}.info p{overflow-wrap:anywhere}
`;
document.head.append(extra);

const $ = id => document.getElementById(id);
function postAction(action, data = {}) { parent.postMessage({type: 'harbour-city-action', action, data}, location.origin); }
function playerIcon(i) { return icons[i % icons.length]; }
function playerName(i) { return state?.players?.[i]?.name || `Player ${i + 1}`; }
function money(value) { return '$' + Number(value || 0).toLocaleString(); }
function textNode(value) { const p = document.createElement('p'); p.textContent = value; return p; }
function button(label, action, data = {}) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = label;
  b.onclick = () => postAction(action, data);
  return b;
}

function cellPos(i) {
  if (i <= 10) return [11, 11 - i];
  if (i <= 20) return [11 - (i - 10), 1];
  if (i <= 30) return [1, i - 20 + 1];
  return [i - 30 + 1, 11];
}

function buildBoard(properties) {
  if (built) return;
  built = true;
  const bySpace = new Map((properties || []).map(p => [p.space, p]));
  for (let i = 0; i < 40; i++) {
    const property = bySpace.get(i);
    const colour = property?.kind === 'street' ? groupColors[property.group] || '' : '';
    const special = names[i] === 'Seafarer Chest' ? '📦' : names[i] === 'Tide Cache' ? '❔'
      : property?.kind === 'railroad' ? '🚂' : property?.kind === 'utility' ? '💧' : cornerIcons[i] || '';
    const price = property?.cost || 0;
    const [r, c] = cellPos(i);
    const space = document.createElement('div');
    space.className = 'space' + ([0, 10, 20, 30].includes(i) ? ' corner' : '');
    space.style.gridRow = r;
    space.style.gridColumn = c;
    const bar = colour ? `<div class="bar" style="--c:${colour}"></div>` : '';
    space.innerHTML = bar + (special ? `<span class="symbol">${special}</span>` : '')
      + `<span class="name">${names[i]}</span>` + (price ? `<span class="price">$${price}</span>` : '');
    board.append(space);
    spaces.push(space);
  }
}

function setPlayers(count) {
  const panel = $('p1').parentElement;
  for (let i = 3; i < count; i++) {
    let row = $(`p${i + 1}`);
    if (!row) { row = document.createElement('p'); row.id = `p${i + 1}`; panel.append(row); }
    row.hidden = false;
  }
  for (let i = count; i < 8; i++) {
    const row = $(`p${i + 1}`);
    if (row) row.hidden = true;
  }
  const select = $('count');
  if (select.options.length < 8) {
    for (let n = select.options.length + 2; n <= 8; n++) {
      const option = document.createElement('option');
      option.value = String(n);
      option.textContent = String(n);
      select.append(option);
    }
  }
  select.value = String(count);
  select.disabled = true;
}

function propertyAt(space) { return state?.properties?.find(p => p.space === space); }

function groupCanBuild(property, space) {
  if (!property || property.kind !== 'street') return false;
  const group = state.properties.filter(p => p.group === property.group);
  const levels = group.map(p => state.board.houses[p.space]);
  return group.every(p => state.board.owners[p.space] === state.seat && !state.board.mortgages[p.space])
    && state.board.houses[space] === Math.min(...levels)
    && state.board.houses[space] < 5
    && state.board.cash[state.seat] >= property.houseCost
    && (state.board.houses[space] === 4 ? state.board.hotelsAvailable > 0 : state.board.housesAvailable > 0);
}

function ensureControlBox() {
  let box = document.querySelector('.phase-controls');
  if (!box) {
    box = document.createElement('div');
    box.className = 'phase-controls';
    $('buildings').after(box);
  }
  box.replaceChildren();
  return box;
}

function updateAdvancedControls(position) {
  const box = ensureControlBox(), b = state.board, seat = state.seat;
  if (b.phase === 'purchase' && b.pending?.seat === seat) box.append(button('Decline · Auction property', 'auction'));
  if (b.phase === 'tax' && b.pending?.seat === seat) {
    box.append(button(`Pay ${money(b.pending.amount)}`, 'taxFixed'), button('Pay 10% of assets', 'taxPercent'));
  }
  if (b.phase === 'auction' && b.auction) {
    if (b.auction.current === seat) {
      const bid = document.createElement('input');
      bid.type = 'number';
      bid.min = String(b.auction.highBid + 1);
      bid.max = String(b.cash[seat]);
      bid.value = String(Math.min(b.cash[seat], b.auction.highBid + 1));
      bid.setAttribute('aria-label', 'Auction bid');
      const placeBid = button('Place bid', 'bid');
      placeBid.onclick = () => postAction('bid', {amount: Number(bid.value)});
      box.append(bid, placeBid, button('Pass', 'auctionPass'));
    } else box.append(textNode(`Auction · ${playerName(b.auction.current)} to bid next.`));
  }
  if (b.phase === 'debt' && b.debt?.seat === seat) {
    box.append(textNode(`Debt · ${money(b.debt.amount)}. Mortgage or sell buildings to raise funds.`));
    for (const p of state.properties) if (b.owners[p.space] === seat && !b.mortgages[p.space] && !b.houses[p.space]) box.append(button(`Mortgage · ${p.name}`, 'mortgage', {space: p.space}));
    for (const p of state.properties) if (b.owners[p.space] === seat && b.houses[p.space] > 0) box.append(button(`Sell building · ${p.name}`, 'sellHouse', {space: p.space}));
    box.append(button('Declare bankruptcy', 'bankrupt'));
  }
  if (b.phase === 'trade' && b.pending) {
    if (b.pending.to === seat) box.append(textNode(`${playerName(b.pending.from)} offers a trade.`), button('Accept trade', 'tradeRespond', {accept: true}), button('Decline trade', 'tradeRespond', {accept: false}));
    else box.append(textNode('Waiting for the other player to respond to a trade.'));
  }
  const management = document.createElement('details');
  management.className = 'advanced';
  const summary = document.createElement('summary');
  summary.textContent = 'Manage properties';
  management.append(summary);
  for (const p of state.properties) {
    if (b.owners[p.space] !== seat) continue;
    const row = document.createElement('div');
    row.append(textNode(`${p.name}${p.kind === 'street' ? ` · ${b.houses[p.space] === 5 ? 'Hotel' : `${b.houses[p.space]} houses`}` : ''}${b.mortgages[p.space] ? ' · Mortgaged' : ''}`));
    if (b.mortgages[p.space]) row.append(button(`Unmortgage · ${money(Math.ceil(p.cost * .55))}`, 'unmortgage', {space: p.space}));
    else if (p.kind === 'street') {
      if (groupCanBuild(p, p.space)) row.append(button(b.houses[p.space] === 4 ? 'Build hotel' : 'Build house', 'build', {space: p.space}));
      if (b.houses[p.space] > 0) row.append(button('Sell building', 'sellHouse', {space: p.space}));
      if (!b.houses[p.space]) row.append(button('Mortgage', 'mortgage', {space: p.space}));
    } else row.append(button('Mortgage', 'mortgage', {space: p.space}));
    management.append(row);
  }
  box.append(management);
  if (state.turn === seat && b.phase === 'roll' && !b.jailed[seat]) {
    const trade = document.createElement('details');
    trade.className = 'advanced';
    const tradeSummary = document.createElement('summary');
    tradeSummary.textContent = 'Propose a trade';
    trade.append(tradeSummary);
    const form = document.createElement('div');
    form.className = 'trade-form';
    const target = document.createElement('select');
    target.setAttribute('aria-label', 'Trade with player');
    state.players.forEach((p, i) => {
      if (i === seat || b.bankrupt[i]) return;
      const option = document.createElement('option');
      option.value = i;
      option.textContent = p.name;
      target.append(option);
    });
    const offerCash = document.createElement('input');
    offerCash.type = 'number'; offerCash.min = '0'; offerCash.value = '0';
    offerCash.setAttribute('aria-label', 'Credits offered');
    const wantCash = document.createElement('input');
    wantCash.type = 'number'; wantCash.min = '0'; wantCash.value = '0';
    wantCash.setAttribute('aria-label', 'Credits requested');
    const offerSpaces = document.createElement('select');
    offerSpaces.multiple = true; offerSpaces.setAttribute('aria-label', 'Properties offered');
    const wantSpaces = document.createElement('select');
    wantSpaces.multiple = true; wantSpaces.setAttribute('aria-label', 'Properties requested');
    for (const p of state.properties) {
      const owner = b.owners[p.space];
      if (owner < 0 || b.houses[p.space]) continue;
      const option = document.createElement('option');
      option.value = p.space;
      option.textContent = p.name;
      (owner === seat ? offerSpaces : wantSpaces).append(option);
    }
    const submit = document.createElement('button');
    submit.type = 'button';
    submit.textContent = 'Offer trade';
    submit.disabled = !target.options.length;
    submit.onclick = () => postAction('tradeOffer', {
      target: Number(target.value),
      offer: {cash: Number(offerCash.value), spaces: [...offerSpaces.selectedOptions].map(o => Number(o.value))},
      want: {cash: Number(wantCash.value), spaces: [...wantSpaces.selectedOptions].map(o => Number(o.value))},
    });
    form.append(target, offerCash, offerSpaces, wantCash, wantSpaces, submit);
    trade.append(form);
    box.append(trade);
  }
}

function render() {
  if (!state?.board) return;
  const b = state.board, players = state.players || [], count = players.length, seat = state.seat;
  const turn = b.auction?.current ?? b.debt?.seat ?? b.pending?.seat ?? state.turn;
  setPlayers(count);
  $('turn').textContent = `${playerIcon(turn)} ${playerName(turn)}’s turn`;
  $('dice').textContent = b.lastRoll?.length === 2
    ? b.lastRoll.map(n => String.fromCodePoint(9855 + n - 1)).join(' ')
    : b.dice?.some(n => n > 0) ? b.dice.map(n => String.fromCodePoint(9855 + n - 1)).join(' ') : '⚀ ⚀';
  const position = b.positions[seat] ?? 0;
  const property = propertyAt(position), owner = b.owners[position];
  const canBuy = b.phase === 'purchase' && b.pending?.seat === seat && b.pending.space === position;
  $('message').textContent = state.result || state.log || `The waterfront property adventure · ${playerName(turn)} to play.`;
  players.forEach((p, i) => {
    const row = $(`p${i + 1}`);
    if (row) {
      row.hidden = false;
      row.textContent = `${playerIcon(i)} ${p.name} · ${money(b.cash[i])} · ${names[b.positions[i]]} · ${b.owners.filter(n => n === i).length} deeds`;
    }
  });
  for (let i = count; i < 8; i++) { const row = $(`p${i + 1}`); if (row) row.hidden = true; }
  $('property').textContent = `${names[position]}${property ? ` · $${property.cost} · ${owner < 0 ? 'Unowned' : `Owned by ${playerName(owner)}`}` : ' · Special space'}`;
  const payingTax = b.phase === 'tax' && b.pending?.seat === seat;
  $('buy').textContent = canBuy ? 'Buy Property' : payingTax ? `Pay ${money(b.pending.amount)}` : 'Buy Property';
  $('buy').disabled = !(canBuy && b.cash[seat] >= property?.cost || payingTax);
  $('buy').onclick = () => { if (canBuy) postAction('buy'); else if (payingTax) postAction('taxFixed'); };
  const canBuild = groupCanBuild(property, position);
  $('upgrade').textContent = canBuild ? (b.houses[position] === 4 ? 'Build Hotel' : 'Build House') : payingTax ? 'Pay 10% assets' : 'Build House / Hotel';
  $('upgrade').disabled = !(canBuild || payingTax);
  $('upgrade').onclick = () => { if (canBuild) postAction('build', {space: position}); else if (payingTax) postAction('taxPercent'); };
  $('buildings').textContent = owner === seat && property?.kind === 'street'
    ? (b.houses[position] === 5 ? '🏨 Hotel built' : `🏠 Houses: ${b.houses[position]}/4 · Build ${money(property.houseCost)}`) : '';
  const myTurn = state.turn === seat && b.phase === 'roll';
  $('roll').disabled = !myTurn;
  $('roll').textContent = b.turnExtra ? '🎲 Roll Again' : '🎲 Roll Dice';
  $('roll').onclick = () => postAction('roll');
  $('reset').disabled = !state.result;
  $('reset').title = state.result ? 'Start a rematch' : 'Rematch becomes available after the game ends';
  $('reset').onclick = () => parent.postMessage({type: 'harbour-city-rematch'}, location.origin);

  for (let i = 0; i < 40; i++) {
    spaces[i].querySelectorAll('.built,.owner-dot,.mp-tokens').forEach(e => e.remove());
    const ownerIndex = b.owners[i];
    if (ownerIndex >= 0) {
      const dot = document.createElement('div');
      dot.className = 'owner-dot';
      dot.style.background = palette[ownerIndex % palette.length];
      spaces[i].append(dot);
    }
    const level = b.houses[i] || 0;
    if (level) {
      const builtEl = document.createElement('div');
      builtEl.className = 'built';
      builtEl.textContent = level === 5 ? '🏨' : '🏠'.repeat(level);
      spaces[i].append(builtEl);
    }
  }
  // Player tokens: one coloured numbered badge for each player on the tile.
  const holders = new Map();
  (b.positions || []).forEach((position, seatIndex) => {
    if (b.bankrupt?.[seatIndex]) return;
    const space = spaces[((position % 40) + 40) % 40];
    if (!space) return;
    let holder = holders.get(space);
    if (!holder) {
      holder = document.createElement('div');
      holder.className = 'mp-tokens';
      holders.set(space, holder);
      space.append(holder);
    }
    const token = document.createElement('span');
    token.className = 'mp-token' + (turn === seatIndex ? ' is-turn' : '');
    token.style.background = palette[seatIndex % palette.length];
    token.textContent = String(seatIndex + 1);
    token.title = playerName(seatIndex);
    holder.append(token);
  });

  updateAdvancedControls(position);
  $('p1').parentElement.querySelector('h3').textContent = `Players · ${count} connected`;

  const cardLog = state.log || '', key = b.lastRoll?.join('-') + cardLog;
  if ((cardLog.includes('Seafarer Chest') || cardLog.includes('Tide Cache')) && key !== popupKey) {
    popupKey = key;
    $('pophead').textContent = cardLog.includes('Tide Cache') ? '❓ CHANCE' : '⚓ COMMUNITY CHEST';
    $('poptext').textContent = cardLog;
    $('cardpopup').classList.add('open');
  }
}

function acceptState(next) {
  if (!next?.board) return;
  if (!built) buildBoard(next.properties || []);
  const key = JSON.stringify([next.players, next.board, next.seat, next.turn, next.result, next.log]);
  if (key === lastStateKey) return;
  lastStateKey = key;
  state = next;
  render();
}

window.addEventListener('message', event => {
  if (event.origin !== location.origin || event.source !== parent || event.data?.type !== 'harbour-city-state') return;
  acceptState(event.data.state);
});
$('closepop').onclick = () => { $('cardpopup').classList.remove('open'); };
parent.postMessage({type: 'harbour-city-ready'}, location.origin);
