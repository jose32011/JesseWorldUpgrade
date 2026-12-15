const battleLog = document.getElementById('battleLog');
const battleCanvas = document.getElementById('battleCanvas');
const battleField = battleCanvas?.closest('.battle-field');
if (!battleLog || !battleField) {
  console.warn('[Pokémon Horizons] Battle effects could not find the battle field.');
} else {
  const overlay = document.createElement('div');
  overlay.className = 'horizon-move-effects';
  overlay.setAttribute('aria-hidden', 'true');
  battleField.append(overlay);

  const moveTypes = new Map();
  let lastEffect = '';
  let lastEffectAt = 0;
  let effectId = 0;
  const movePatterns = [
    ['electric', /thunder|volt|spark|electro|shock|zap cannon|wild charge|nuzzle|discharge|charge beam|lightning/i],
    ['fire', /ember|flame|fire|blaze|heat|flare|inferno|overheat|burn up/i],
    ['water', /water|surf|aqua|hydro|bubble|wave|scald|liquid|dive|waterfall/i],
    ['grass', /leaf|vine|grass|seed|solar|petal|razor|giga drain|bullet seed|energy ball/i],
    ['ice', /ice|frost|blizzard|icy|freeze|avalanche/i],
    ['psychic', /psychic|confusion|psybeam|psycho|mind|future sight|extrasensory/i],
    ['fighting', /punch|kick|fighting|aura sphere|close combat|karate|brick break/i],
    ['poison', /poison|gunk|sludge|toxic|venoshock/i],
    ['ground', /earthquake|earth power|mud|dig|drill run|bone/i],
    ['rock', /rock|stone|smack down|power gem/i],
    ['flying', /wing|air slash|aerial|gust|hurricane|brave bird/i],
    ['bug', /bug|scissor|leech life|signal beam|megahorn/i],
    ['ghost', /shadow|ghost|phantom|hex|astonish/i],
    ['dark', /dark|bite|crunch|night slash|foul play/i],
    ['dragon', /dragon|draco|scale shot/i],
    ['steel', /iron|steel|flash cannon|metal|bullet punch/i],
  ];

  function readMoveTypes() {
    for (const button of document.querySelectorAll('.move-btn')) {
      const name = button.querySelector('strong')?.textContent?.trim().toLowerCase();
      const type = button.querySelector('span')?.textContent?.split('·')[0]?.trim().toLowerCase();
      if (name && type) moveTypes.set(name, type);
    }
  }

  function typeFor(move) {
    const known = moveTypes.get(move.toLowerCase());
    if (known) return known;
    return movePatterns.find(([, pattern]) => pattern.test(move))?.[0] || 'normal';
  }

  function makeLightning(from, to) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 1000 600');
    svg.setAttribute('preserveAspectRatio', 'none');
    const mainPoints = [];
    const dx = to.x - from.x, dy = to.y - from.y;
    const length = Math.hypot(dx, dy) || 1;
    const perpX = -dy / length, perpY = dx / length;
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const jitter = i === 0 || i === 8 ? 0 : (i % 2 ? 19 : -19);
      mainPoints.push(`${(from.x + dx * t + perpX * jitter).toFixed(1)},${(from.y + dy * t + perpY * jitter).toFixed(1)}`);
    }
    const main = mainPoints.join(' ');
    for (const [className, points] of [['move-bolt', main], ['move-bolt-core', main]]) {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      path.setAttribute('class', className);
      path.setAttribute('points', points);
      path.setAttribute('pathLength', '1');
      svg.append(path);
    }
    for (const t of [.58, .76]) {
      const branchFrom = {
        x: from.x + dx * t,
        y: from.y + dy * t,
      };
      const branchTo = {
        x: branchFrom.x + perpX * (t === .58 ? 58 : -48),
        y: branchFrom.y + perpY * (t === .58 ? 58 : -48),
      };
      const branch = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      branch.setAttribute('class', 'move-bolt');
      branch.setAttribute('points', `${branchFrom.x},${branchFrom.y} ${(branchFrom.x + branchTo.x) / 2},${(branchFrom.y + branchTo.y) / 2} ${branchTo.x},${branchTo.y}`);
      branch.setAttribute('pathLength', '1');
      svg.append(branch);
    }
    overlay.append(svg);
  }

  function playEffect(move, type, enemyAttack) {
    const currentEffect = ++effectId;
    const from = enemyAttack ? { x: 700, y: 210 } : { x: 310, y: 420 };
    const to = enemyAttack ? { x: 310, y: 420 } : { x: 700, y: 210 };
    overlay.replaceChildren();
    overlay.dataset.type = type;
    if (type === 'electric') {
      makeLightning(from, to);
    } else {
      const projectile = document.createElement('span');
      projectile.className = 'move-projectile';
      projectile.setAttribute('aria-label', `${move} effect`);
      projectile.style.setProperty('--from-x', `${from.x / 10}%`);
      projectile.style.setProperty('--from-y', `${from.y / 6}%`);
      projectile.style.setProperty('--to-x', `${to.x / 10}%`);
      projectile.style.setProperty('--to-y', `${to.y / 6}%`);
      overlay.append(projectile);
    }
    const hit = document.createElement('span');
    hit.className = 'move-hit';
    hit.style.setProperty('--to-x', `${to.x / 10}%`);
    hit.style.setProperty('--to-y', `${to.y / 6}%`);
    overlay.append(hit);
    window.setTimeout(() => {
      if (effectId === currentEffect) overlay.replaceChildren();
    }, 1100);
  }

  function onBattleLogChange() {
    readMoveTypes();
    const message = battleLog.textContent.trim();
    const match = message.match(/\bused\s+(.+?)!(?:\s|$)/i);
    if (!match) return;
    const move = match[1].trim();
    const now = performance.now();
    const key = `${message.slice(0, message.indexOf(' used '))}:${move}`;
    if (key === lastEffect && now - lastEffectAt < 1000) return;
    lastEffect = key;
    lastEffectAt = now;
    const allyName = document.getElementById('allyName')?.textContent.trim();
    const enemyAttack = !allyName || !message.startsWith(`${allyName} used `);
    playEffect(move, typeFor(move), enemyAttack);
  }

  readMoveTypes();
  new MutationObserver(onBattleLogChange).observe(battleLog, {
    childList: true,
    characterData: true,
    subtree: true,
  });
}
