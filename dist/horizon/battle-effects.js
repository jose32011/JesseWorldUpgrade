// Attack effects for Pokémon Horizons battles.
// Lightweight DOM and SVG animations, driven by the battle log line
// "<name> used <move>!". Each move gets an element-coloured charge up,
// a delivery animation and a hit burst.
const battleLog = document.getElementById('battleLog');
const battleCanvas = document.getElementById('battleCanvas');
const battleField = battleCanvas?.closest('.battle-field');
if (!battleLog || !battleField) {
  console.warn('[Pokémon Horizons] Battle effects could not find the battle field.');
} else {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const overlay = document.createElement('div');
  overlay.className = 'horizon-move-effects';
  overlay.setAttribute('aria-hidden', 'true');
  battleField.append(overlay);

  const moveTypes = new Map();
  let lastEffect = '';
  let lastEffectAt = 0;
  let effectId = 0;
  let clearTimer = 0;
  let shakeTimer = 0;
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

  const px = value => `${(value / 10).toFixed(2)}%`;
  const py = value => `${(value / 6).toFixed(2)}%`;

  function span(className, vars = {}) {
    const node = document.createElement('span');
    node.className = className;
    for (const [key, value] of Object.entries(vars)) {
      if (value !== undefined && value !== null) node.style.setProperty(key, value);
    }
    return node;
  }

  function at(node, point) {
    node.style.setProperty('--x', px(point.x));
    node.style.setProperty('--y', py(point.y));
    return node;
  }

  function flight(className, from, to, vars = {}) {
    return span(`fx-projectile ${className}`, {
      '--fx': px(from.x), '--fy': py(from.y), '--tx': px(to.x), '--ty': py(to.y),
      ...vars,
    });
  }

  function ringAt(point, delay = 0.4, extra = {}) {
    return at(span('fx-ring', {'--d': `${delay}s`, ...extra}), point);
  }

  // A ring of small particles thrown out from a point.
  function burst(point, count, {cls = 'fx-dot', spread = [3, 9], size = [0.75, 1.35], duration = 0.62, delay = 0.38, jitter = 0.12, round = true} = {}) {
    for (let i = 0; i < count; i++) {
      const angle = round ? (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.3 : Math.random() * Math.PI * 2;
      const dist = spread[0] + Math.random() * (spread[1] - spread[0]);
      overlay.append(span(`fx-particle ${cls}`, {
        '--x': px(point.x),
        '--y': py(point.y),
        '--tx': `${(point.x / 10 + Math.cos(angle) * dist).toFixed(2)}%`,
        '--ty': `${(point.y / 6 + Math.sin(angle) * dist * 0.62).toFixed(2)}%`,
        '--sz': (size[0] + Math.random() * (size[1] - size[0])).toFixed(2),
        '--dur': `${duration}s`,
        '--d': `${(delay + Math.random() * jitter).toFixed(3)}s`,
        '--rot': `${Math.round(Math.random() * 360 - 180)}deg`,
      }));
    }
  }

  function svgCanvas() {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 1000 600');
    svg.setAttribute('preserveAspectRatio', 'none');
    return svg;
  }

  function svgPath(svg, tag, className, attrs = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    node.setAttribute('class', className);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    svg.append(node);
    return node;
  }

  function arcPath(cx, cy, radius, start, sweep) {
    const sx = cx + Math.cos(start) * radius;
    const sy = cy + Math.sin(start) * radius;
    const ex = cx + Math.cos(start + sweep) * radius;
    const ey = cy + Math.sin(start + sweep) * radius;
    const large = Math.abs(sweep) > Math.PI ? 1 : 0;
    const sweepFlag = sweep >= 0 ? 1 : 0;
    return `M${sx.toFixed(1)} ${sy.toFixed(1)} A${radius} ${radius} 0 ${large} ${sweepFlag} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  }

  // Three or more jagged strands with branches, each drawn in a flash.
  function lightning(svg, from, to, ux, uy, nx, ny, strands = 3) {
    for (let strand = 0; strand < strands; strand++) {
      const points = [];
      const segments = 10;
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const jitter = i === 0 || i === segments ? 0 : (i % 2 ? 1 : -1) * (16 + strand * 7) * Math.sin(t * Math.PI);
        points.push(`${(from.x + (to.x - from.x) * t + nx * jitter).toFixed(1)},${(from.y + (to.y - from.y) * t + ny * jitter).toFixed(1)}`);
      }
      const polyline = points.join(' ');
      const delay = `${(strand * 0.035).toFixed(3)}s`;
      svgPath(svg, 'polyline', 'fx-bolt', {points: polyline, pathLength: '1', style: `animation-delay:${delay}`});
      svgPath(svg, 'polyline', 'fx-bolt-core', {points: polyline, pathLength: '1', style: `animation-delay:${delay}`});
    }
    for (const t of [0.42, 0.62, 0.78]) {
      const ax = from.x + (to.x - from.x) * t;
      const ay = from.y + (to.y - from.y) * t;
      const side = t === 0.62 ? -1 : 1;
      const bx = ax + nx * (52 + Math.random() * 34) * side + ux * 28;
      const by = ay + ny * (52 + Math.random() * 34) * side + uy * 28;
      svgPath(svg, 'polyline', 'fx-bolt-branch', {
        points: `${ax.toFixed(1)},${ay.toFixed(1)} ${((ax + bx) / 2 + nx * 12).toFixed(1)},${((ay + by) / 2 + ny * 12).toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`,
        pathLength: '1',
      });
    }
  }

  function wavyStream(svg, from, to, nx, ny, amplitude, phase, className) {
    const points = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const wave = Math.sin(t * Math.PI * 3 + phase) * amplitude * Math.sin(t * Math.PI);
      points.push(`${(from.x + (to.x - from.x) * t + nx * wave).toFixed(1)},${(from.y + (to.y - from.y) * t + ny * wave).toFixed(1)}`);
    }
    svgPath(svg, 'polyline', className, {points: points.join(' '), pathLength: '1'});
  }

  function playEffect(move, type, enemyAttack) {
    const currentEffect = ++effectId;
    window.clearTimeout(clearTimer);
    window.clearTimeout(shakeTimer);
    const from = enemyAttack ? {x: 705, y: 205} : {x: 295, y: 420};
    const to = enemyAttack ? {x: 295, y: 420} : {x: 705, y: 205};
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const length = Math.hypot(dx, dy) || 1;
    const ux = dx / length;
    const uy = dy / length;
    const nx = -uy;
    const ny = ux;
    const mid = {x: (from.x + to.x) / 2, y: (from.y + to.y) / 2};
    overlay.replaceChildren();
    overlay.dataset.type = type;
    overlay.append(at(span('fx-charge'), from));
    overlay.append(span('fx-flash'));

    if (type === 'electric') {
      const svg = svgCanvas();
      lightning(svg, from, to, ux, uy, nx, ny, 3);
      overlay.append(svg);
      burst(to, 14, {cls: 'fx-spark', spread: [2, 9], size: [0.6, 1.2], delay: 0.34});
      overlay.append(ringAt(to, 0.34, {'--scale': '1.15'}));
    } else if (type === 'fire') {
      overlay.append(flight('fx-fireball', from, to, {'--dur': '0.5s'}));
      overlay.append(flight('fx-fireball-core', from, to, {'--dur': '0.5s'}));
      for (let i = 0; i < 9; i++) {
        const t = 0.08 + Math.random() * 0.42;
        const start = {x: from.x + dx * t + nx * (Math.random() - 0.5) * 34, y: from.y + dy * t + ny * (Math.random() - 0.5) * 34};
        overlay.append(flight('fx-ember-trail', start, to, {'--d': `${(i * 0.022).toFixed(3)}s`, '--dur': '0.36s'}));
      }
      burst(to, 12, {cls: 'fx-ember', spread: [3, 11], size: [0.8, 1.5], delay: 0.4});
      overlay.append(ringAt(to, 0.4));
    } else if (type === 'water') {
      const svg = svgCanvas();
      wavyStream(svg, from, to, nx, ny, 24, 0, 'fx-stream');
      wavyStream(svg, from, to, nx, ny, 18, 2.2, 'fx-stream');
      wavyStream(svg, from, to, nx, ny, 12, 4.1, 'fx-stream-core');
      overlay.append(svg);
      overlay.append(flight('fx-water-orb', from, to, {'--dur': '0.48s'}));
      burst(to, 14, {cls: 'fx-drop', spread: [2, 10], size: [0.7, 1.25], delay: 0.4});
      overlay.append(ringAt(to, 0.4));
    } else if (type === 'grass') {
      for (let i = 0; i < 8; i++) {
        const lane = i - 3.5;
        const start = {x: from.x + nx * lane * 7, y: from.y + ny * lane * 7};
        const end = {x: to.x + nx * lane * 9, y: to.y + ny * lane * 9};
        overlay.append(flight('fx-leaf', start, end, {
          '--d': `${(i * 0.026).toFixed(3)}s`, '--dur': '0.5s',
          '--r0': `${-50 + i * 16}deg`, '--r1': `${420 + i * 32}deg`,
        }));
      }
      const svg = svgCanvas();
      for (let i = 0; i < 2; i++) {
        svgPath(svg, 'path', 'fx-slash-arc', {
          d: arcPath(to.x, to.y - 10, 78 + i * 20, -0.9 + i * 0.8, 2.1),
          pathLength: '1', style: `animation-delay:${0.32 + i * 0.05}s`,
        });
      }
      overlay.append(svg);
      burst(to, 10, {cls: 'fx-spark', spread: [2, 8], size: [0.7, 1.2], delay: 0.38});
      overlay.append(ringAt(to, 0.38));
    } else if (type === 'ice') {
      for (let i = 0; i < 7; i++) {
        const lane = i - 3;
        const start = {x: from.x + nx * lane * 12, y: from.y + ny * lane * 12};
        const end = {x: to.x + nx * lane * 11, y: to.y + ny * lane * 11};
        overlay.append(flight('fx-ice-shard', start, end, {
          '--d': `${(i * 0.02).toFixed(3)}s`, '--dur': '0.46s',
          '--r0': `${-30 + i * 12}deg`, '--r1': `${240 + i * 40}deg`,
        }));
      }
      burst(to, 12, {cls: 'fx-frost', spread: [2, 8], size: [0.6, 1.1], delay: 0.36});
      overlay.append(ringAt(to, 0.36));
    } else if (type === 'psychic') {
      overlay.append(flight('fx-orb', from, to, {'--dur': '0.56s'}));
      overlay.append(flight('fx-orb-small', from, to, {'--dur': '0.56s', '--d': '0.04s'}));
      for (let i = 0; i < 4; i++) {
        overlay.append(at(span('fx-wave', {'--d': `${(0.18 + i * 0.08).toFixed(2)}s`, '--scale': `${1.1 + i * 0.55}`}), to));
      }
      burst(to, 10, {cls: 'fx-dot', spread: [3, 10], size: [0.7, 1.2], delay: 0.38});
      overlay.append(ringAt(to, 0.38));
    } else if (type === 'fighting') {
      const svg = svgCanvas();
      for (let i = 0; i < 3; i++) {
        svgPath(svg, 'path', 'fx-slash-arc', {
          d: arcPath(to.x, to.y, 74 + i * 18, -0.6 + i * 0.75, 1.7),
          pathLength: '1', style: `animation-delay:${0.28 + i * 0.045}s`,
        });
      }
      for (let i = 0; i < 10; i++) {
        const angle = (i / 10) * Math.PI * 2 + 0.2;
        const r0 = 62;
        const r1 = 128 + (i % 2) * 44;
        svgPath(svg, 'line', 'fx-impact-line', {
          x1: (to.x + Math.cos(angle) * r0).toFixed(1), y1: (to.y + Math.sin(angle) * r0).toFixed(1),
          x2: (to.x + Math.cos(angle) * r1).toFixed(1), y2: (to.y + Math.sin(angle) * r1).toFixed(1),
          pathLength: '1',
        });
      }
      overlay.append(svg);
      burst(to, 10, {cls: 'fx-streak', spread: [3, 9], size: [0.8, 1.4], delay: 0.36});
      overlay.append(ringAt(to, 0.36, {'--scale': '1.25'}));
    } else if (type === 'poison') {
      for (let i = 0; i < 8; i++) {
        const lane = i - 3.5;
        const start = {x: from.x + nx * lane * 14, y: from.y + ny * lane * 14};
        const end = {x: to.x + nx * lane * 12, y: to.y + ny * lane * 12};
        overlay.append(flight('fx-bubble', start, end, {
          '--d': `${(i * 0.03).toFixed(3)}s`, '--dur': `${(0.5 + (i % 3) * 0.05).toFixed(2)}s`,
        }));
      }
      burst(to, 10, {cls: 'fx-bubble-pop', spread: [2, 8], size: [0.6, 1.1], delay: 0.4});
      overlay.append(ringAt(to, 0.4));
    } else if (type === 'ground' || type === 'rock') {
      overlay.append(ringAt(to, 0.34, {'--scale': '1.7'}));
      overlay.append(ringAt(to, 0.46, {'--scale': '1.1'}));
      for (let i = 0; i < 6; i++) {
        const lane = i - 2.5;
        const start = {x: from.x + nx * lane * 10, y: from.y + ny * lane * 10};
        const end = {x: to.x + nx * lane * 18 + (Math.random() - 0.5) * 30, y: to.y + ny * lane * 18 + (Math.random() - 0.5) * 30};
        overlay.append(flight('fx-rock', start, end, {
          '--d': `${(i * 0.035).toFixed(3)}s`, '--dur': '0.52s',
          '--r0': `${i * 40}deg`, '--r1': `${i * 40 + 280}deg`,
        }));
      }
      burst(to, 14, {cls: 'fx-dust', spread: [3, 11], size: [0.8, 1.6], delay: 0.36});
    } else if (type === 'flying') {
      const svg = svgCanvas();
      for (let i = 0; i < 4; i++) {
        const lane = i - 1.5;
        const start = {x: from.x + nx * lane * 24, y: from.y + ny * lane * 24};
        const end = {x: to.x + nx * lane * 16, y: to.y + ny * lane * 16};
        const mx = (start.x + end.x) / 2 + nx * (70 + lane * 20);
        const my = (start.y + end.y) / 2 + ny * (70 + lane * 20);
        svgPath(svg, 'path', 'fx-wind-arc', {
          d: `M${start.x.toFixed(1)} ${start.y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`,
          pathLength: '1', style: `animation-delay:${(i * 0.045).toFixed(3)}s`,
        });
      }
      overlay.append(svg);
      burst(to, 10, {cls: 'fx-streak', spread: [2, 8], size: [0.7, 1.2], delay: 0.36});
      overlay.append(ringAt(to, 0.36));
    } else if (type === 'bug') {
      for (let i = 0; i < 8; i++) {
        const lane = i - 3.5;
        const start = {x: from.x + nx * lane * 12, y: from.y + ny * lane * 12};
        const end = {x: to.x + nx * lane * 12, y: to.y + ny * lane * 12};
        overlay.append(flight('fx-dart', start, end, {
          '--d': `${(i * 0.024).toFixed(3)}s`, '--dur': '0.46s',
          '--r0': `${Math.atan2(dy, dx) * 180 / Math.PI}deg`,
          '--r1': `${Math.atan2(dy, dx) * 180 / Math.PI + 30}deg`,
        }));
      }
      burst(to, 8, {cls: 'fx-spark', spread: [2, 8], size: [0.6, 1.1], delay: 0.36});
      overlay.append(ringAt(to, 0.36));
    } else if (type === 'ghost' || type === 'dark') {
      overlay.append(span('fx-dark-veil'));
      for (let i = 0; i < 6; i++) {
        const lane = i - 2.5;
        const start = {x: from.x + nx * lane * 18 + (Math.random() - 0.5) * 30, y: from.y + ny * lane * 18 + (Math.random() - 0.5) * 30};
        const end = {x: to.x + nx * lane * 12, y: to.y + ny * lane * 12};
        overlay.append(flight('fx-wisp', start, end, {
          '--d': `${(i * 0.04).toFixed(3)}s`, '--dur': `${(0.52 + (i % 2) * 0.08).toFixed(2)}s`,
        }));
      }
      burst(to, 12, {cls: 'fx-dot', spread: [2, 9], size: [0.6, 1.15], delay: 0.4});
      overlay.append(ringAt(to, 0.4));
    } else if (type === 'dragon') {
      const svg = svgCanvas();
      svgPath(svg, 'line', 'fx-beam-outer', {x1: from.x, y1: from.y, x2: to.x, y2: to.y, pathLength: '1'});
      svgPath(svg, 'line', 'fx-beam-core', {x1: from.x, y1: from.y, x2: to.x, y2: to.y, pathLength: '1'});
      overlay.append(svg);
      overlay.append(flight('fx-fireball', from, to, {'--dur': '0.5s'}));
      for (let i = 0; i < 3; i++) {
        const t = 0.28 + i * 0.22;
        overlay.append(at(span('fx-wave', {'--d': `${(0.14 + i * 0.1).toFixed(2)}s`, '--scale': `${1.2 + i * 0.4}`}), {x: from.x + dx * t, y: from.y + dy * t}));
      }
      burst(to, 14, {cls: 'fx-ember', spread: [3, 11], size: [0.8, 1.5], delay: 0.4});
      overlay.append(ringAt(to, 0.4, {'--scale': '1.3'}));
    } else if (type === 'steel') {
      const svg = svgCanvas();
      for (let i = 0; i < 3; i++) {
        svgPath(svg, 'path', 'fx-slash-arc steel', {
          d: arcPath(to.x, to.y, 66 + i * 22, -1.1 + i * 0.8, 1.45),
          pathLength: '1', style: `animation-delay:${0.28 + i * 0.05}s`,
        });
      }
      overlay.append(svg);
      burst(to, 12, {cls: 'fx-glint', spread: [2, 9], size: [0.8, 1.5], delay: 0.36});
      overlay.append(ringAt(to, 0.36));
    } else {
      overlay.append(flight('fx-orb', from, to, {'--dur': '0.5s'}));
      for (let i = 0; i < 5; i++) {
        const lane = i - 2;
        overlay.append(flight('fx-orb-small', {x: from.x + nx * lane * 22, y: from.y + ny * lane * 22}, {x: to.x + nx * lane * 14, y: to.y + ny * lane * 14}, {'--dur': '0.52s', '--d': `${(i * 0.02).toFixed(3)}s`}));
      }
      burst(to, 12, {cls: 'fx-spark star', spread: [3, 10], size: [0.8, 1.5], delay: 0.38});
      overlay.append(ringAt(to, 0.38));
    }

    // Shared impact: expanding rings, core flash and a brief field flash.
    overlay.append(at(span('fx-hit', {'--d': '0.4s'}), to));
    burst(to, 6, {cls: 'fx-spark star', spread: [1, 5], size: [1.1, 1.9], delay: 0.4, jitter: 0.08});

    if (!reduced) {
      shakeTimer = window.setTimeout(() => {
        if (effectId !== currentEffect) return;
        battleField.animate?.([
          {transform: 'translate(0, 0)'},
          {transform: 'translate(-0.8%, 0.6%)'},
          {transform: 'translate(0.7%, -0.5%)'},
          {transform: 'translate(-0.4%, 0.25%)'},
          {transform: 'translate(0, 0)'},
        ], {duration: 300, easing: 'ease-out'});
      }, 340);
    }
    clearTimer = window.setTimeout(() => {
      if (effectId === currentEffect) overlay.replaceChildren();
    }, 1300);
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
