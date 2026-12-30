// 3D Pokémon Chess board. Same marble Poké Ball table as the island chess
// board, but the pieces are PokeAPI sprites standing on team-coloured bases.
// Pieces hop square by square along their path while capturing pieces shrink.
import * as THREE from 'three';
import {SQUARE, squarePosition} from '../chess/layout.js';
import {marbleTexture} from '../chess/textures.js';
import {isPhone, liteMaterialFrom} from '../mobile-graphics.js';

const FILES = 'abcdefgh';
const POKE_SPRITE = {p: 133, n: 77, b: 64, r: 76, q: 282, k: 25};
const BADGE_LETTER = {p: 'P', n: 'N', b: 'B', r: 'R', q: 'Q', k: 'K'};
const SPRITE = id => `/api/pokemon/sprites/${id}.png`;
const STEP_MS = 170;

function drawBallEmblem(texture, color, alpha) {
  const canvas = texture.image;
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  const middle = size / 2;
  const radius = size * 0.29;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = size * 0.022;
  ctx.beginPath();
  ctx.arc(middle, middle, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(middle - radius, middle);
  ctx.lineTo(middle + radius, middle);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(middle, middle, radius * 0.34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  texture.needsUpdate = true;
  return texture;
}

function readFen(fen) {
  const map = new Map();
  fen.split(' ')[0].split('/').forEach((row, rowIndex) => {
    let file = 0;
    for (const char of row) {
      if (char >= '1' && char <= '8') {
        file += Number(char);
        continue;
      }
      map.set(FILES[file] + (8 - rowIndex), {
        color: char === char.toUpperCase() ? 'w' : 'b',
        type: char.toLowerCase(),
      });
      file++;
    }
  });
  return map;
}

export function createPokeBoard3D(host, onSquare) {
  const mobile = isPhone();
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({antialias: !mobile, powerPreference: 'high-performance'});
  } catch {
    host.innerHTML = '<p class="chess-fallback">This browser cannot draw the 3D board. Try another browser with WebGL.</p>';
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const container = document.createElement('div');
  container.className = 'chess-3d-view pc-3d-view';
  const canvas = renderer.domElement;
  canvas.style.cssText = 'display:block;width:100%;border-radius:16px;touch-action:none;background:#1a0409';
  canvas.setAttribute('aria-label', '3D Pokémon chess board. Tap a Pokémon, then a lit square. Drag to turn the board.');
  container.append(canvas);
  host.append(container);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#1a0409');
  scene.add(new THREE.HemisphereLight(0xffe9d6, 0x5a111a, 2.6));
  const key = new THREE.DirectionalLight(0xfff0d6, 3.1);
  key.position.set(-14, 26, 18);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffb0b8, 1.7);
  rim.position.set(16, 12, -20);
  scene.add(rim);

  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 200);
  const mat = options => mobile ? liteMaterialFrom(options) : new THREE.MeshStandardMaterial(options);
  const tiles = [];
  const disposables = [];
  const textures = [];

  // Squares: cream marble with a red Poké Ball mark, dark red marble with a cream mark.
  const lightTexture = drawBallEmblem(
    marbleTexture({base: '#f7edd6', vein: '#c8a878', shade: '#a88a5c', size: 256, strength: 1.5}),
    '#9c0f1c',
    0.16,
  );
  const darkTexture = drawBallEmblem(
    marbleTexture({base: '#a3162a', vein: '#e0707f', shade: '#6a0714', size: 256, strength: 1.4}),
    '#f7edd6',
    0.13,
  );
  disposables.push(lightTexture, darkTexture);
  const lightMaterial = mat({map: lightTexture, roughness: 0.34, metalness: 0.05});
  const darkMaterial = mat({map: darkTexture, roughness: 0.4, metalness: 0.12});
  const chosen = mat({color: '#ffcb05', roughness: 0.32, metalness: 0.25, emissive: '#8a5c10', emissiveIntensity: 0.45});
  const legal = mat({color: '#59d48f', roughness: 0.4, emissive: '#12673a', emissiveIntensity: 0.4});
  disposables.push(lightMaterial, darkMaterial, chosen, legal);

  const tileGeometry = new THREE.BoxGeometry(SQUARE - 0.06, 0.25, SQUARE - 0.06);
  disposables.push(tileGeometry);
  for (let rank = 1; rank <= 8; rank++) {
    for (const file of FILES) {
      const square = file + rank;
      const point = squarePosition(square);
      const mesh = new THREE.Mesh(tileGeometry, (file.charCodeAt(0) + rank) % 2 ? lightMaterial : darkMaterial);
      mesh.position.set(point.x, -0.125, point.z);
      mesh.userData.square = square;
      mesh.userData.base = mesh.material;
      scene.add(mesh);
      tiles.push(mesh);
    }
  }

  // Red shell frame with a white band and gold centre buttons.
  const shell = mat({color: '#a8121f', roughness: 0.36, metalness: 0.16});
  const trim = mat({color: '#f7efe3', roughness: 0.3, metalness: 0.1});
  const gold = mat({color: '#ffcb05', roughness: 0.24, metalness: 0.7});
  disposables.push(shell, trim, gold);
  const frameWidth = 1.6;
  const span = 8 * SQUARE;
  const edge = span / 2;
  const addBar = (geometry, material, x, y, z) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    disposables.push(geometry);
    return mesh;
  };
  const sideGeometry = () => new THREE.BoxGeometry(span + frameWidth * 2, 1.05, frameWidth);
  const endGeometry = () => new THREE.BoxGeometry(frameWidth, 1.05, span + frameWidth * 2);
  const bandGeometry = depth => new THREE.BoxGeometry(span + frameWidth * 2, 0.16, depth);
  const bandEndGeometry = width => new THREE.BoxGeometry(width, 0.16, span + frameWidth * 2);
  for (const side of [-1, 1]) {
    addBar(sideGeometry(), shell, 0, -0.45, side * (edge + frameWidth / 2));
    addBar(endGeometry(), shell, side * (edge + frameWidth / 2), -0.45, 0);
    addBar(bandGeometry(0.6), trim, 0, 0.06, side * (edge + frameWidth / 2));
    addBar(bandEndGeometry(0.6), trim, side * (edge + frameWidth / 2), 0.06, 0);
    const button = new THREE.Group();
    button.position.set(0, 0.1, side * (edge + frameWidth / 2));
    const ringGeometry = new THREE.CylinderGeometry(0.95, 0.95, 0.22, 28);
    const discGeometry = new THREE.CylinderGeometry(0.62, 0.62, 0.3, 28);
    const ring = new THREE.Mesh(ringGeometry, trim);
    const disc = new THREE.Mesh(discGeometry, gold);
    ring.position.y = 0.02;
    disc.position.y = 0.08;
    button.add(ring, disc);
    scene.add(button);
    disposables.push(ringGeometry, discGeometry);
  }

  // Dark red floor with a gold ring.
  const floorTexture = marbleTexture({base: '#3a0810', vein: '#78202c', shade: '#1a0409', size: 256, repeat: 6, strength: 1.3});
  const floorMaterial = mat({map: floorTexture, roughness: 0.85, metalness: 0.05});
  const floorGeometry = new THREE.CylinderGeometry(15.5, 15.5, 0.6, 48);
  const floor = new THREE.Mesh(floorGeometry, floorMaterial);
  floor.position.y = -1.25;
  scene.add(floor);
  const ringMeshGeometry = new THREE.TorusGeometry(14.1, 0.16, 8, 72);
  const ringMesh = new THREE.Mesh(ringMeshGeometry, gold);
  ringMesh.rotation.x = -Math.PI / 2;
  ringMesh.position.y = -0.94;
  scene.add(ringMesh);
  disposables.push(floorTexture, floorMaterial, floorGeometry, ringMeshGeometry);

  // ---- Pokémon sprite pieces ----
  const baseWhite = mat({color: '#e8f2ff', roughness: 0.3, metalness: 0.2, emissive: '#12305e', emissiveIntensity: 0.3});
  const baseBlack = mat({color: '#2a1740', roughness: 0.3, metalness: 0.3, emissive: '#3d1a66', emissiveIntensity: 0.5});
  const ringWhite = mat({color: '#2f7df6', roughness: 0.35, metalness: 0.3, emissive: '#1a4fb0', emissiveIntensity: 0.55});
  const ringBlack = mat({color: '#b388ff', roughness: 0.35, metalness: 0.3, emissive: '#5b2ca8', emissiveIntensity: 0.6});
  const shadowMaterial = new THREE.MeshBasicMaterial({color: 0x000000, transparent: true, opacity: 0.38, depthWrite: false});
  const baseGeometry = new THREE.CylinderGeometry(0.7, 0.78, 0.16, 28);
  const pieceRingGeometry = new THREE.TorusGeometry(0.76, 0.075, 8, 36);
  const shadowGeometry = new THREE.CircleGeometry(0.86, 24);
  disposables.push(baseWhite, baseBlack, ringWhite, ringBlack, shadowMaterial, baseGeometry, pieceRingGeometry, shadowGeometry);

  const loader = new THREE.TextureLoader();
  const spriteMaterials = new Map();
  const badgeMaterials = new Map();

  function spriteMaterial(id) {
    if (!spriteMaterials.has(id)) {
      const texture = loader.load(SPRITE(id), () => schedule(), undefined, () => schedule());
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearFilter;
      const material = new THREE.SpriteMaterial({map: texture, transparent: true, depthWrite: false});
      spriteMaterials.set(id, material);
      textures.push(texture);
    }
    return spriteMaterials.get(id);
  }

  function badgeTexture(color, type) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 96;
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.arc(48, 48, 40, 0, Math.PI * 2);
    ctx.fillStyle = color === 'w' ? '#1b5fc1' : '#4b2378';
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = color === 'w' ? '#ffffff' : '#d9bcff';
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 54px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(BADGE_LETTER[type] || '?', 48, 52);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    textures.push(texture);
    return texture;
  }

  function badgeMaterial(color, type) {
    const key = color + type;
    if (!badgeMaterials.has(key)) {
      const material = new THREE.SpriteMaterial({map: badgeTexture(color, type), transparent: true, depthWrite: false});
      badgeMaterials.set(key, material);
    }
    return badgeMaterials.get(key);
  }

  function createPiece(entry) {
    const {type, color} = entry;
    const root = new THREE.Group();
    root.name = `${color === 'w' ? 'White' : 'Black'} Pokémon ${type}`;
    root.userData.square = entry.square;
    root.userData.type = type;
    root.userData.color = color;
    const disc = new THREE.Mesh(baseGeometry, color === 'w' ? baseWhite : baseBlack);
    disc.position.y = 0.08;
    root.add(disc);
    const ring = new THREE.Mesh(pieceRingGeometry, color === 'w' ? ringWhite : ringBlack);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.14;
    root.add(ring);
    const shadow = new THREE.Mesh(shadowGeometry, shadowMaterial);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.015;
    shadow.renderOrder = 1;
    root.add(shadow);
    const sprite = new THREE.Sprite(spriteMaterial(POKE_SPRITE[type]));
    sprite.scale.set(1.85, 1.85, 1);
    sprite.position.set(0, 1.04, 0);
    sprite.renderOrder = 2;
    root.add(sprite);
    const badge = new THREE.Sprite(badgeMaterial(color, type));
    badge.scale.set(0.52, 0.52, 1);
    badge.position.set(0.56, 0.36, 0.56);
    root.add(badge);
    return root;
  }

  let pieces = new Map();

  function setPieces(fen) {
    const wanted = [...readFen(fen)].map(([square, piece]) => ({square, ...piece}));
    const spare = [...pieces.values()];
    const next = new Map();
    for (const item of wanted) {
      let entry = spare.find(other => other.square === item.square && other.type === item.type && other.color === item.color)
        || spare.find(other => other.type === item.type && other.color === item.color);
      if (entry) spare.splice(spare.indexOf(entry), 1);
      else {
        entry = {...item};
        entry.root = createPiece(entry);
        scene.add(entry.root);
      }
      entry.square = item.square;
      entry.type = item.type;
      entry.color = item.color;
      const point = squarePosition(item.square);
      entry.root.position.set(point.x, 0, point.z);
      entry.root.scale.setScalar(1);
      entry.root.rotation.z = 0;
      entry.root.userData.square = item.square;
      next.set(item.square, entry);
    }
    for (const entry of spare) entry.root.removeFromParent();
    pieces = next;
  }

  let angle = 0;
  let side = 'w';
  let zoom = 1;
  let pointer = null;
  let dragged = false;
  let size = 0;
  let dirty = true;
  let frameId = 0;
  let animation = null;

  function schedule() {
    dirty = true;
    if (!frameId) frameId = requestAnimationFrame(frame);
  }

  function aim() {
    const radius = 23 * zoom;
    camera.position.set(Math.sin(angle) * radius, 26 * zoom, Math.cos(angle) * radius);
    camera.lookAt(0, 0.4, 0);
    schedule();
  }
  aim();

  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary) return;
    pointer = {x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY};
    dragged = false;
    try { canvas.setPointerCapture(event.pointerId); } catch {}
  });
  canvas.addEventListener('pointermove', event => {
    if (!pointer) return;
    if (Math.hypot(event.clientX - pointer.startX, event.clientY - pointer.startY) > 10) dragged = true;
    if (dragged) {
      angle -= (event.clientX - pointer.x) * 0.009;
      aim();
    }
    pointer.x = event.clientX;
  });
  canvas.addEventListener('pointerup', event => {
    if (!pointer) return;
    pointer = null;
    if (dragged) return;
    const rect = canvas.getBoundingClientRect();
    const ray = new THREE.Raycaster();
    camera.updateMatrixWorld();
    scene.updateMatrixWorld(true);
    ray.setFromCamera(new THREE.Vector2(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      1 - ((event.clientY - rect.top) / rect.height) * 2,
    ), camera);
    const roots = [...pieces.values()].map(entry => entry.root);
    const hit = ray.intersectObjects([...roots, ...tiles], true)[0];
    if (!hit) return;
    let node = hit.object;
    while (node) {
      const entry = [...pieces.values()].find(item => item.root === node);
      if (entry) return onSquare(entry.square);
      if (node.userData?.square) return onSquare(node.userData.square);
      node = node.parent;
    }
  });
  canvas.addEventListener('pointercancel', () => { pointer = null; });
  canvas.addEventListener('wheel', event => {
    event.preventDefault();
    zoom = Math.max(0.85, Math.min(1.55, zoom + event.deltaY * 0.001));
    aim();
  }, {passive: false});

  const controls = document.createElement('div');
  controls.className = 'chess-zoom';
  for (const [label, delta, name] of [['+', -0.12, 'Zoom in'], ['−', 0.12, 'Zoom out']]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.setAttribute('aria-label', name);
    button.addEventListener('click', () => {
      zoom = Math.max(0.85, Math.min(1.55, zoom + delta));
      aim();
    });
    controls.append(button);
  }
  container.append(controls);

  function resize() {
    const width = Math.max(1, container.clientWidth);
    if (width === size) return;
    size = width;
    const height = Math.round(width * (window.innerWidth > 900 ? 0.8 : 0.95));
    renderer.setSize(width, height, false);
    canvas.style.height = `${height}px`;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    schedule();
  }

  const movePath = move => (Array.isArray(move.path) && move.path.length ? move.path : [move.to]);

  function advance(now) {
    if (!animation) return false;
    // The first frame timestamp can be a little earlier than performance.now().
    if (animation.start === null) animation.start = now;
    const elapsed = Math.max(0, now - animation.start);
    const maxMove = animation.moving.reduce((max, {move}) => Math.max(max, movePath(move).length * STEP_MS), 0);
    const captureTime = animation.captured.length ? 220 : 0;
    const total = Math.max(maxMove, captureTime);
    for (const {move, entry} of animation.moving) {
      const path = movePath(move);
      const raw = Math.max(0, elapsed / STEP_MS);
      const index = Math.min(path.length, Math.floor(raw));
      const fraction = Math.min(1, Math.max(0, raw - index));
      if (index >= path.length) {
        const end = squarePosition(move.to);
        entry.root.position.set(end.x, 0, end.z);
        entry.root.rotation.z = 0;
      } else {
        const fromSquare = index === 0 ? move.from : path[index - 1];
        const toSquare = path[index];
        const a = squarePosition(fromSquare);
        const b = squarePosition(toSquare);
        const hop = Math.sin(fraction * Math.PI) * (move.type === 'n' ? 0.5 : 0.34);
        entry.root.position.set(a.x + (b.x - a.x) * fraction, hop, a.z + (b.z - a.z) * fraction);
        entry.root.rotation.z = Math.sin(fraction * Math.PI) * (move.type === 'n' ? 0.14 : 0.07);
      }
    }
    const captureProgress = Math.min(1, elapsed / 220);
    for (const entry of animation.captured) {
      const scale = Math.max(0.01, 1 - captureProgress * 0.98);
      entry.root.scale.setScalar(scale);
      if (captureProgress >= 1) entry.root.visible = false;
    }
    if (elapsed < total) return true;
    for (const {move, entry} of animation.moving) {
      const point = squarePosition(move.to);
      entry.root.position.set(point.x, 0, point.z);
      entry.root.rotation.z = 0;
      entry.square = move.to;
      entry.root.userData.square = move.to;
      pieces.set(move.to, entry);
    }
    for (const entry of animation.captured) entry.root.removeFromParent();
    const done = animation;
    animation = null;
    done.resolve();
    return true;
  }

  function frame(now) {
    frameId = 0;
    if (!container.isConnected) {
      dispose();
      return;
    }
    resize();
    const active = advance(now);
    if (dirty || active) {
      dirty = false;
      renderer.render(scene, camera);
    }
    if (animation) schedule();
  }
  window.addEventListener('resize', schedule);
  resize();
  renderer.render(scene, camera);
  dirty = false;

  function dispose() {
    if (frameId) cancelAnimationFrame(frameId);
    frameId = 0;
    animation = null;
    window.removeEventListener('resize', schedule);
    renderer.dispose();
    renderer.forceContextLoss();
    disposables.forEach(item => item.dispose?.());
    textures.forEach(texture => texture.dispose());
    spriteMaterials.forEach(material => material.dispose());
    badgeMaterials.forEach(material => material.dispose());
    container.remove();
  }

  return {
    update(fen, selection, moves, orientation) {
      setPieces(fen);
      if (orientation !== side) {
        side = orientation;
        angle = orientation === 'b' ? Math.PI : 0;
        aim();
      }
      for (const tile of tiles) {
        const square = tile.userData.square;
        tile.material = square === selection ? chosen
          : moves.some(move => move.to === square) ? legal
            : tile.userData.base;
      }
      resize();
      dirty = false;
      renderer.render(scene, camera);
    },

    animate(plan) {
      if (!plan || (!plan.moves.length && !plan.captured.length)) return Promise.resolve();
      for (const tile of tiles) tile.material = tile.userData.base;
      dirty = false;
      renderer.render(scene, camera);
      return new Promise(resolve => {
        const captured = [];
        for (const square of plan.captured) {
          const entry = pieces.get(square);
          if (!entry) continue;
          pieces.delete(square);
          captured.push(entry);
        }
        const moving = [];
        for (const move of plan.moves) {
          const entry = pieces.get(move.from);
          if (!entry) continue;
          pieces.delete(move.from);
          moving.push({move, entry});
        }
        if (!moving.length && !captured.length) {
          for (const entry of captured) entry.root.removeFromParent();
          resolve();
          return;
        }
        animation = {captured, moving, start: null, resolve};
        schedule();
      });
    },

    dispose,
  };
}
