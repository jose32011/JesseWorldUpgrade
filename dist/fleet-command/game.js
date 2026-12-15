import { Board, Match, randomBoard, SHIPS, SIZE, coordinates, label } from './rules.js';
import { NavalScene, TacticalView } from './scene.js';
import { drawBoardShips, shipSilhouette } from './board-ships.js';
import { NavalAudio } from './sound.js';
import { OnlineGame, gameRequest, isRoomSnapshot } from './online.js?v=2';

const get = id => document.getElementById(id);
const audio = new NavalAudio();
let scene;
try {
  scene = new NavalScene(get('scene'),get('camera-label'),get('impact'));
} catch {
  scene = new TacticalView(get('camera-label'),get('impact'));
  get('view-help').textContent = 'Tactical mode · WebGL unavailable';
  for (const id of ['zoom-in','zoom-out','camera-reset','cinematic','fleet-map']) get(id).hidden = true;
}

const state = {
  match: null, ship: null, vertical: false, selected: null, busy: false, hover: null,
  room: null, submitting: false, connection: ''
};
const canPlace = () => state.match.phase === 'placement' && !state.room?.snapshot?.ready && !state.submitting;
const cells = { player: [], enemy: [] };
const shipLayers = {};
const shipButtons = new Map();
const wait = ms => new Promise(resolve => setTimeout(resolve,ms));

function place(index) {
  if (!canPlace()) return;
  const [row,col] = coordinates(index);
  if (!state.match.player.place(state.ship,row,col,state.vertical)) {
    get('status').textContent = 'Choose a starting square with enough clear space.';
    return;
  }
  audio.play('select');
  const placed = SHIPS.find(ship=>ship.id===state.ship);
  addLog(placed.name+' positioned at '+label(index)+'.');
  const next = SHIPS.find(ship=>!state.match.player.fleet.has(ship.id));
  if (next) state.ship=next.id;
  state.hover=null;
  scene.setFleet(state.match,'player');
  render();
}

function target(index) {
  if (state.match.phase !== 'player' || state.busy || state.submitting || state.match.enemy.shots.has(index)) return;
  state.selected = index;
  audio.play('select');
  render();
}

function makeBoard(side) {
  const grid=get(side+'-grid');
  grid.append(document.createElement('span'));
  const axis = text => {
    const cell=document.createElement('span');
    cell.textContent=text;
    cell.className='axis';
    cell.setAttribute('aria-hidden','true');
    grid.append(cell);
  };
  for(let col=1;col<=SIZE;col++) axis(col);
  for(let row=0;row<SIZE;row++){
    axis(String.fromCharCode(65+row));
    for(let col=0;col<SIZE;col++) {
      const index=row*SIZE+col;
      const button=document.createElement('button');
      button.className='cell';
      button.type='button';
      button.tabIndex=index===0?0:-1;
      button.dataset.cell=label(index);
      button.addEventListener('click',()=>side==='player'?place(index):target(index));
      button.addEventListener('focus',()=>{
        for(const cell of cells[side]) cell.tabIndex=cell===button?0:-1;
      });
      button.addEventListener('keydown',event=>{
        const offsets={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0]};
        const offset=offsets[event.key];
        if(!offset) return;
        event.preventDefault();
        const r=Math.max(0,Math.min(SIZE-1,row+offset[0]));
        const c=Math.max(0,Math.min(SIZE-1,col+offset[1]));
        cells[side][r*SIZE+c].focus();
      });
      if(side==='player') {
        button.addEventListener('pointerenter',event=>{
          if (event.pointerType==='mouse' && state.match.phase==='placement') highlight(index);
        });
        button.addEventListener('dragover',event=>{
          if(!canPlace()) return;
          event.preventDefault();
          event.dataTransfer.dropEffect='move';
          highlight(index);
        });
        button.addEventListener('drop',event=>{
          event.preventDefault();
          const id=event.dataTransfer.getData('text/plain');
          if(SHIPS.some(ship=>ship.id===id)) {
            state.ship=id;
            place(index);
          }
          highlight(null);
        });
      }
      grid.append(button);
      cells[side].push(button);
    }
  }
  const layer=document.createElement('div');
  layer.className='ship-layer';
  layer.setAttribute('aria-hidden','true');
  grid.append(layer);
  shipLayers[side]=layer;
  if(side==='player') grid.addEventListener('pointerleave',()=>highlight(null));
}

function addLog(message,danger=false) {
  const row=document.createElement('li');
  row.textContent=message;
  if(danger) row.className='danger';
  get('log').prepend(row);
  if(get('log').children.length>24) get('log').lastElementChild.remove();
}

function chooseShip(id) {
  if(!canPlace()) return;
  state.ship=id;
  scene.previewShip(id);
  render();
}

for (const ship of SHIPS) {
  const button=document.createElement('button');
  button.type='button';
  button.draggable=true;
  button.innerHTML='<span class="ship-thumbnail" aria-hidden="true">'+shipSilhouette(ship,false)+'</span><span>'+ship.name+'</span>'+
    '<span class="ship-length" aria-hidden="true">'+ship.size+'</span>';
  button.addEventListener('click',()=>chooseShip(ship.id));
  button.addEventListener('dragstart',event=>{
    event.dataTransfer.setData('text/plain',ship.id);
    event.dataTransfer.effectAllowed='move';
    chooseShip(ship.id);
  });
  button.addEventListener('dragend',()=>highlight(null));
  get('fleet').append(button);
  shipButtons.set(ship.id,button);
}
makeBoard('player');
makeBoard('enemy');

function highlight(index) {
  state.hover=index;
  for(const cell of cells.player) cell.classList.remove('preview','invalid');
  if(index===null || !canPlace()) return;
  const [row,col]=coordinates(index);
  const squares=state.match.player.preview(state.ship,row,col,state.vertical);
  if(squares) for(const square of squares) cells.player[square].classList.add('preview');
  else cells.player[index].classList.add('invalid');
}

function renderBoard(side) {
  const {match,selected,busy}=state;
  const board=match[side];
  const visibleShips=[...board.fleet.values()].filter(ship=>side==='player'||ship.hits===ship.size);
  drawBoardShips(shipLayers[side],visibleShips);
  cells[side].forEach((button,index)=>{
    const vessel=visibleShips.find(ship=>ship.cells.includes(index));
    const shot=board.shots.get(index);
    const mark=vessel && vessel.hits===vessel.size?'sunk':shot?.kind;
    const aim=side==='enemy' && selected===index && !shot;
    const interactive=side==='player'?canPlace():match.phase==='player' && !busy && !state.submitting && !shot;
    const desc=[vessel?.name,mark].filter(Boolean).join(', ') || 'clear';
    button.className=['cell',vessel?'ship':'',mark||'',aim?'target':''].filter(Boolean).join(' ');
    const glyph=mark==='miss'?'•':mark==='hit'?'×':mark==='sunk'?'◆':aim?'⊕':'';
    button.innerHTML=glyph?'<span class="cell-mark" aria-hidden="true">'+glyph+'</span>':'';
    button.setAttribute('aria-label',label(index)+' '+desc+(aim?', selected':''));
    button.setAttribute('aria-disabled',String(!interactive));
  });
}

function render() {
  const {match,busy,selected,room,submitting}=state;
  const online=room?.snapshot;
  const {phase,player,enemy}=match;
  const setup=phase==='placement';
  const finished=phase==='finished';
  const ready=player.fleet.size===SHIPS.length;
  const current=SHIPS.find(ship=>ship.id===state.ship);
  const action=get('action');
  renderBoard('player');
  renderBoard('enemy');
  highlight(state.hover);
  get('placement').hidden=!setup || Boolean(online?.ready);
  get('rotate').disabled=!canPlace();
  get('random').disabled=!canPlace();
  get('restart').hidden=Boolean(room);
  get('open-lobby').hidden=Boolean(room);
  get('room-info').hidden=!room;
  get('room-name').textContent=online?.name || 'Multiplayer';
  get('room-peer').textContent=online?.opponentJoined?'2 / 2 players':'Waiting for a player';
  get('game-mode').textContent=room?'JESSEWORLD / MULTIPLAYER':'JESSEWORLD / SOLO PRACTICE';
  get('combat').hidden=setup;
  get('board-player').parentElement.hidden=setup;
  document.body.classList.toggle('in-combat',!setup);
  get('direction').textContent=state.vertical?'Vertical':'Horizontal';
  get('friendly-count').textContent=(setup?player.fleet.size:player.remaining)+' / 5';
  get('enemy-count').textContent=(online?.enemy.remaining ?? enemy.remaining)+' / 5';
  get('round').textContent=setup?'STANDBY':'ROUND '+String(match.round).padStart(2,'0');
  const status=get('status');
  const phaseLabel=get('phase');
  const banner=setup?'FLEET DEPLOYMENT':finished?(match.winner==='player'?'VICTORY':'DEFEAT'):busy?'ENGAGEMENT':phase==='player'?'YOUR TURN':'ENEMY TURN';
  phaseLabel.lastChild.textContent=' '+banner;
  phaseLabel.classList.toggle('danger',banner==='DEFEAT'||phase==='enemy');
  if(state.connection) status.textContent='Connection interrupted. Reconnecting to your game…';
  else if(setup && online?.ready) status.textContent=online.opponentJoined?
    'Your fleet is ready. Waiting for your opponent to ready up.':'Your fleet is ready. Waiting for a player to join.';
  else if(setup) status.textContent=ready?'Fleet ready. Lock your fleet or reposition any ship.':'Place your '+current.name+' on Your Fleet, or choose Quick deploy.';
  else if(busy) status.textContent='Engagement in progress.';
  else if(finished) {
    const outcome=match.winner==='player'?'Victory. The enemy fleet has been sunk.':'Defeat. Your fleet has been sunk.';
    status.textContent=outcome+(online?.opponentVoted && !online.voted?' Your opponent requested a rematch.':'');
  }
  else if(phase==='enemy') status.textContent='Waiting for your opponent to fire.';
  else status.textContent=selected===null?'Select a square in Enemy Waters.':'Target locked at '+label(selected)+'.';
  action.textContent=setup?(online?.ready?'Fleet locked':room?'Ready fleet':'Start battle'):
    busy?'Engagement in progress':finished?(online?.voted?'Waiting for rematch':room?'Request rematch':'Play again'):
    phase==='enemy'?'Opponent’s turn':selected===null?'Select a target':'Fire at '+label(selected);
  action.disabled=Boolean(submitting || busy || state.connection || (setup?(!ready || online?.ready):
    finished?online?.voted:(phase!=='player'||selected===null)));
  document.body.classList.toggle('fire-ready',!setup&&!finished&&!action.disabled);
  for(const id of ['view-player','view-enemy','camera-reset','zoom-in','zoom-out','fleet-map']) get(id).disabled=busy;
  for(const [id,button] of shipButtons) {
    const placed=player.fleet.has(id);
    button.classList.toggle('placed',placed);
    button.disabled=!canPlace();
    button.setAttribute('aria-pressed',String(state.ship===id));
    button.setAttribute('aria-label',button.children[1].textContent+', '+(placed?'placed':'awaiting placement'));
  }
}

function showBoard(side) {
  get('board-'+side).closest('.workspace').dataset.board=side;
  for (const name of ['player','enemy']) get('board-'+name).setAttribute('aria-pressed',String(name===side));
}

function reset() {
  state.match = new Match();
  state.ship = SHIPS[0].id;
  state.vertical = false;
  state.selected = state.hover = null;
  state.busy=false;
  state.submitting=false;
  get('log').replaceChildren();
  addLog('Select a ship to begin deployment.');
  scene.reset();
  showBoard('player');
  render();
}

async function showShot(match,side,shot,weapon) {
  try {
    await scene.attack({side,shot,weapon},audio);
  } catch (error) {
    console.error('Battle animation failed',error);
    audio.play(shot.kind);
  }
  if(state.match!==match) return;
  if (side==='player') addLog('Enemy fires at '+label(shot.index)+' · '+describe(shot),shot.kind!=='miss');
  else addLog('You fire at '+label(shot.index)+' · '+describe(shot));
}

function describe(shot) {
  return shot.kind==='sunk'?shot.ship.name+' sunk':shot.kind==='hit'?'Hit':'Miss';
}

async function playerFire() {
  const {match,selected}=state;
  const weapon=document.querySelector('input[name=weapon]:checked').value;
  const shot=match.shoot('player',selected);
  if(!shot) return;
  state.busy=true;
  state.selected=null;
  render();
  await showShot(match,'enemy',shot,weapon);
  if(state.match!==match) return;
  if(match.phase==='enemy') {
    render();
    await wait(scene.cinematic?200:110);
    if(state.match!==match) return;
    const counter=match.shoot('enemy',match.ai.target());
    if(counter) await showShot(match,'player',counter,Math.random()<.38?'torpedo':'cannon');
  }
  if(state.match!==match) return;
  state.busy=false;
  if(match.phase==='player') scene.overview('enemy');
  if(match.phase==='finished') addLog(match.winner==='player'?'Victory · Enemy fleet eliminated.':'Defeat · Friendly fleet lost.',match.winner==='enemy');
  render();
}

get('action').addEventListener('click',()=>{
  audio.unlock();
  if(state.busy || state.submitting) return;
  if(state.room) {
    const phase=state.match.phase;
    if(phase==='placement') {
      const fleet=[...state.match.player.fleet.values()].map(ship=>({id:ship.id,start:ship.cells[0],vertical:ship.vertical}));
      submitOnline('ready',{fleet});
    } else if(phase==='player' && state.selected!==null) {
      const weapon=document.querySelector('input[name=weapon]:checked').value;
      submitOnline('fire',{index:state.selected,weapon});
    } else if(phase==='finished') submitOnline('rematch');
    return;
  }
  if(state.match.phase==='finished') reset();
  else if(state.match.phase==='placement') {
    if(!state.match.start()) return;
    scene.setFleet(state.match);
    showBoard('enemy');
    addLog('Battle started. Choose an enemy coordinate.');
    render();
  } else if(state.match.phase==='player' && state.selected!==null) playerFire();
});
get('restart').addEventListener('click',reset);
get('random').addEventListener('click',()=>{
  if(!canPlace()) return;
  state.match.player=randomBoard();
  state.hover=null;
  state.ship='carrier';
  scene.setFleet(state.match,'player');
  addLog('All five ships deployed.');
  render();
});
function rotate(){
  if(!canPlace()) return;
  state.vertical=!state.vertical;
  render();
}
get('rotate').addEventListener('click',rotate);
document.addEventListener('keydown',event=>{
  if(!event.repeat && event.key.toLowerCase()==='r' && !get('rules').open) rotate();
});
get('zoom-in').addEventListener('click',()=>scene.zoom(.78));
get('zoom-out').addEventListener('click',()=>scene.zoom(1.28));
get('camera-reset').addEventListener('click',()=>scene.overview());
get('fleet-map').addEventListener('click',()=>state.match.phase==='placement'?scene.setFleet(state.match,'player'):scene.overview('player'));
for(const side of ['player','enemy']) get('board-'+side).addEventListener('click',()=>{
  showBoard(side);
  if(!state.busy) scene.overview(side);
});
get('view-player').addEventListener('click',()=>scene.overview('player'));
get('view-enemy').addEventListener('click',()=>scene.overview('enemy'));
function showCameraPreference(){
  get('cinematic').setAttribute('aria-pressed',String(scene.cinematic));
  get('cinematic').textContent='Cinematic '+(scene.cinematic?'on':'off');
}
get('cinematic').addEventListener('click',()=>{
  scene.cinematic=!scene.cinematic;
  showCameraPreference();
});
get('audio').addEventListener('click',()=>{
  audio.enabled=!audio.enabled;
  audio.unlock();
  get('audio').setAttribute('aria-pressed',String(audio.enabled));
  get('audio').textContent='Sound '+(audio.enabled?'on':'off');
});
document.addEventListener('pointerdown',()=>audio.unlock());
get('rules-button').addEventListener('click',()=>get('rules').showModal());
function hydrateBoard({fleet,shots}) {
  const board=new Board();
  board.fleet=new Map(fleet.map(ship=>[ship.id,ship]));
  board.shots=new Map(shots.map(shot=>[shot.index,shot]));
  return board;
}

async function applyOnline(room,snapshot,previous) {
  if(state.room!==room) return;
  const newGame=!previous || previous.game!==snapshot.game;
  if(newGame) reset();
  const {match}=state;
  const enteredBattle=snapshot.phase!=='placement' && (!previous || previous.phase==='placement');
  if(snapshot.ready) match.player=hydrateBoard(snapshot.player);
  match.enemy=hydrateBoard(snapshot.enemy);
  match.phase=snapshot.phase;
  match.winner=snapshot.winner;
  match.round=Math.floor(snapshot.events.length/2)+1;
  if(enteredBattle) {
    scene.setFleet(match);
    showBoard('enemy');
    addLog('Both fleets are ready. Battle started.');
  } else if(snapshot.phase==='placement' && snapshot.ready && (newGame || !previous?.ready)) {
    scene.setFleet(match,'player');
  }
  const events=snapshot.events.slice(newGame?0:previous.events.length);
  if(events.length) state.selected=null;
  if(newGame) {
    for(const {side,shot} of events) {
      scene.mark?.(side,shot);
      addLog((side==='enemy'?'You fire at ':'Opponent fires at ')+label(shot.index)+' · '+describe(shot));
    }
  } else if(events.length) {
    state.busy=true;
    render();
    for(const {side,shot,weapon} of events) {
      if(state.room!==room) return;
      await showShot(match,side,shot,weapon);
    }
    if(state.room!==room) return;
    state.busy=false;
    if(snapshot.phase==='player') scene.overview('enemy');
  }
  if(snapshot.phase==='finished' && previous?.phase!=='finished') {
    addLog(snapshot.winner==='player'?'Victory · Enemy fleet eliminated.':'Defeat · Friendly fleet lost.',snapshot.winner==='enemy');
  }
  render();
}

async function submitOnline(action,data) {
  const room=state.room;
  if(!room?.snapshot) return;
  state.submitting=true;
  render();
  let message='';
  try {
    await room.accept(await room.request(action,data));
  } catch(error) {
    message=error.message;
  } finally {
    if(state.room===room) {
      state.submitting=false;
      render();
      if(message) get('status').textContent=message;
    }
  }
}

const lobby=get('lobby');
let lobbyTimer;
let lobbyBusy=false;

function openLobby(message='') {
  get('lobby-status').textContent=message;
  if(!lobby.open) lobby.showModal();
  clearTimeout(lobbyTimer);
  refreshLobby(message);
}

async function refreshLobby(message='') {
  if(!lobby.open || lobbyBusy) return;
  clearTimeout(lobbyTimer);
  try {
    const {games}=await gameRequest();
    if(!Array.isArray(games))throw Error("The server did not return a game list.");
    if(!lobby.open || lobbyBusy) return;
    const list=get('game-list');
    const signature=JSON.stringify(games);
    if(list.dataset.games!==signature) {
      list.dataset.games=signature;
      list.replaceChildren(...games.map(({id,name})=>{
        const row=document.createElement('li');
        const label=document.createElement('span');
        const join=document.createElement('button');
        label.textContent=name;
        join.textContent='Join';
        join.setAttribute('aria-label','Join '+name);
        join.addEventListener('click',()=>enterLobbyGame('/'+id+'/join'));
        row.append(label,join);
        return row;
      }));
    }
    get('lobby-status').textContent=message || (games.length?'':'No open games. Host one to get started.');
  } catch {
    if(lobby.open){
      const list=get('game-list');list.replaceChildren();delete list.dataset.games;
      get('lobby-status').textContent='Fleet Command multiplayer is unavailable. You can still play Solo practice.';
    }
  }
  if(lobby.open && !lobbyBusy) lobbyTimer=setTimeout(refreshLobby,3000);
}

function onConnection(room,connection) {
  if(state.room!==room) return;
  if(connection==='closed') {
    closeRoom();
    openLobby('The other player left or the game expired.');
  } else if(connection!==state.connection) {
    state.connection=connection;
    render();
  }
}

function startRoom(id,token) {
  state.room=new OnlineGame(id,token,applyOnline,onConnection);
  return state.room;
}

async function enterLobbyGame(path,data) {
  if(lobbyBusy) return;
  lobbyBusy=true;
  get('lobby-status').textContent='Connecting…';
  try {
    const {token,state:snapshot}=await gameRequest(path,{method:'POST',data});
    if(!isRoomSnapshot(snapshot)||typeof token!=='string')throw Error('The server did not return a game room.');
    const room=startRoom(snapshot.id,token);
    lobby.close();
    clearTimeout(lobbyTimer);
    await room.accept(snapshot);
    room.watch();
  } catch(error) {
    get('lobby-status').textContent=error.message;
    lobbyTimer=setTimeout(refreshLobby,3000);
  } finally {
    lobbyBusy=false;
  }
}

function closeRoom() {
  state.room?.close();
  state.room=null;
  state.connection='';
  reset();
}

get('open-lobby').addEventListener('click',()=>openLobby());
get('refresh-games').addEventListener('click',()=>refreshLobby());
get('host-game').addEventListener('submit',event=>{
  event.preventDefault();
  enterLobbyGame('',{name:get('game-name').value});
});
get('practice').addEventListener('click',()=>{ if(!lobbyBusy) lobby.close(); });
lobby.addEventListener('cancel',event=>{ if(lobbyBusy) event.preventDefault(); });
lobby.addEventListener('close',()=>clearTimeout(lobbyTimer));
get('leave-room').addEventListener('click',()=>{
  const confirmation=get('confirm-leave');
  confirmation.returnValue='';
  confirmation.showModal();
});
get('confirm-leave').addEventListener('close',async event=>{
  if(event.target.returnValue!=='leave') return;
  const room=state.room;
  if(!room) return;
  try { if(room.snapshot) await room.request('leave'); } catch(error) {
    if(state.room===room) get('status').textContent=error.message;
    return;
  }
  if(state.room!==room) return;
  closeRoom();
  openLobby();
});

showCameraPreference();
reset();
window.addEventListener('pagehide',event=>{if(!event.persisted)state.room?.leaveOnExit();});
openLobby();
