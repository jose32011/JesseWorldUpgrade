import { coordinates } from './rules.js';

// Top-down silhouettes remain legible at a single phone grid cell wide.
const profiles = {
  carrier: {
    hull:'M2 16 17 3H147L158 7V25L147 29H17Z',
    details:'<path d="M18 15H145M37 8H143M37 22H120" class="runway"/><path d="M105 20H130V26H105Z M30 6H38V11H30Z M51 21H59V26H51Z" class="deck"/>'
  },
  battleship: {
    hull:'M2 16Q16 5 38 4H132Q154 5 158 11V21Q154 27 132 28H38Q16 27 2 16Z',
    details:'<path d="M55 8H105V24H55Z" class="deck"/><path d="M19 14H47M19 18H47M113 14H148M113 18H148" class="guns"/><path d="M38 10H52V22H38Z M112 10H126V22H112Z M65 10H92V22H65Z" class="tower"/>'
  },
  cruiser: {
    hull:'M2 16Q26 5 57 5H142L158 10V22L142 27H57Q26 27 2 16Z',
    details:'<path d="M55 8H118V24H55Z" class="deck"/><path d="M21 16H50M109 16H146" class="guns"/><path d="M36 11H52V21H36Z M62 11H88V21H62Z M100 11H115V21H100Z" class="tower"/>'
  },
  submarine: {
    hull:'M4 16Q4 7 35 7H133Q153 7 158 16Q153 25 133 25H35Q4 25 4 16Z',
    details:'<path d="M105 3H115V29H105Z M138 5H145V27H138Z M23 13H133V19H23Z" class="deck"/><path d="M59 21V11Q59 9 66 9H84Q91 9 91 11V21Q91 23 84 23H66Q59 23 59 21Z" class="tower"/>'
  },
  destroyer: {
    hull:'M2 16Q25 5 48 6H143L158 10V22L143 26H48Q25 27 2 16Z',
    details:'<path d="M49 9H123V23H49Z" class="deck"/><path d="M27 16H59M105 16H147" class="guns"/><path d="M45 12H57V20H45Z M61 11H96V21H61Z M112 12H127V20H112Z" class="tower"/>'
  }
};

export function shipSilhouette(ship, rotation = ship.vertical) {
  const { hull,details } = profiles[ship.id];
  const view = rotation ? '0 0 32 160' : '0 0 160 32';
  const transform = rotation ? 'transform="translate(32 0) rotate(90)"' : '';
  return '<svg viewBox="'+view+'" aria-hidden="true"><g '+transform+'><path class="hull" d="'+hull+'"/>'+details+'</g></svg>';
}

export function drawBoardShips(layer,ships) {
  const signature = ships.map(ship=>[ship.id,ship.cells[0],ship.vertical,ship.hits===ship.size].join(':')).join(',');
  if(layer.dataset.ships===signature) return;
  layer.dataset.ships=signature;
  const silhouettes=ships.map(ship=>{
    const [row,col]=coordinates(ship.cells[0]);
    const overlay=document.createElement('span');
    overlay.className='board-ship'+(ship.hits===ship.size?' wreck':'');
    overlay.dataset.ship=ship.id;
    overlay.style.gridRow=(row+2)+' / span '+(ship.vertical?ship.size:1);
    overlay.style.gridColumn=(col+2)+' / span '+(ship.vertical?1:ship.size);
    overlay.innerHTML=shipSilhouette(ship);
    return overlay;
  });
  layer.replaceChildren(...silhouettes);
}
