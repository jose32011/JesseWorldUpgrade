// The Poké Ball chess board. The squares are cream marble and dark red marble,
// each with a faint Poké Ball emblem. A red shell with a white band and gold
// centre buttons frames the board. The characters come from JesseWorld.
import * as THREE from 'three';
import {ChessPieceLibrary} from './pieces.js';
import {SQUARE, squarePosition} from './layout.js';
import {marbleTexture} from './textures.js';
import {isPhone, liteMaterialFrom} from '../mobile-graphics.js';

const FILES = 'abcdefgh';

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

// Read the piece places from a chess FEN string.
function readFen(fen) {
  const list = [];
  fen.split(' ')[0].split('/').forEach((row, index) => {
    let file = 0;
    for (const char of row) {
      if (char >= '1' && char <= '8') {
        file += Number(char);
        continue;
      }
      list.push({
        square: FILES[file] + (8 - index),
        type: char.toLowerCase(),
        color: char === char.toUpperCase() ? 'w' : 'b',
      });
      file++;
    }
  });
  return list;
}

// three's own clone runs a JSON round trip on every node, which is slow. This
// copy keeps the shared geometry and materials and skips the JSON work.
function copyPiece(source) {
  const copy = source.isMesh ? new THREE.Mesh(source.geometry, source.material)
    : source.isGroup ? new THREE.Group()
      : new THREE.Object3D();
  copy.name = source.name;
  copy.position.copy(source.position);
  copy.quaternion.copy(source.quaternion);
  copy.scale.copy(source.scale);
  copy.visible = source.visible;
  copy.castShadow = source.castShadow;
  copy.receiveShadow = source.receiveShadow;
  copy.renderOrder = source.renderOrder;
  copy.userData = {...source.userData};
  for (const child of source.children) copy.add(copyPiece(child));
  return copy;
}

class PieceSet {
  constructor(scene, lite = false) {
    this.scene = scene;
    this.library = new ChessPieceLibrary(lite);
    this.pieces = new Map();
  }

  set(fen) {
    const wanted = readFen(fen);
    const spare = [...this.pieces.values()];
    const next = new Map();
    for (const piece of wanted) {
      const point = squarePosition(piece.square);
      let entry = spare.find(item => item.square === piece.square && item.type === piece.type && item.color === piece.color)
        || spare.find(item => item.type === piece.type && item.color === piece.color);
      if (entry) spare.splice(spare.indexOf(entry), 1);
      if (!entry) {
        const root = this.library.create(piece.type, piece.color, copyPiece);
        this.scene.add(root);
        entry = {type: piece.type, color: piece.color, root};
      }
      entry.square = piece.square;
      entry.root.position.set(point.x, point.y, point.z);
      entry.root.userData.square = piece.square;
      next.set(piece.square, entry);
    }
    // The cloned roots share geometry with the library, so only unlink them.
    for (const entry of spare) entry.root.removeFromParent();
    this.pieces = next;
  }
}

export function createBoardView(host, onSquare) {
  const mobile = isPhone();
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({antialias: !mobile, powerPreference: 'high-performance'});
  } catch {
    host.innerHTML = '<p class="chess-fallback">This browser cannot draw the 3D board. Tap the squares in the move panel.</p>';
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const container = document.createElement('div');
  container.className = 'chess-3d-view';
  const canvas = renderer.domElement;
  canvas.style.cssText = 'display:block;width:100%;border-radius:16px;touch-action:none;background:#1a0409';
  canvas.setAttribute('aria-label', '3D chess board with the JesseWorld characters. Tap a character, then a lit square. Drag to turn the board.');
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

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
  const pieces = new PieceSet(scene, mobile);
  const mat = options => mobile ? liteMaterialFrom(options) : new THREE.MeshStandardMaterial(options);
  const tiles = [];
  const disposables = [];

  // Squares: cream marble with a red Poké Ball mark, dark red marble with a
  // cream mark.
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

  // Red shell frame: dark red plastic, a white band on top, gold buttons at
  // the middle of the near and far sides.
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
  const bandGeometry = (depth) => new THREE.BoxGeometry(span + frameWidth * 2, 0.16, depth);
  const bandEndGeometry = (width) => new THREE.BoxGeometry(width, 0.16, span + frameWidth * 2);
  for (const side of [-1, 1]) {
    addBar(sideGeometry(), shell, 0, -0.45, side * (edge + frameWidth / 2));
    addBar(endGeometry(), shell, side * (edge + frameWidth / 2), -0.45, 0);
    addBar(bandGeometry(0.6), trim, 0, 0.06, side * (edge + frameWidth / 2));
    addBar(bandEndGeometry(0.6), trim, side * (edge + frameWidth / 2), 0.06, 0);
    const button = new THREE.Group();
    button.position.set(0, 0.1, side * (edge + frameWidth / 2));
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.22, 28), trim);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.3, 28), gold);
    ring.position.y = 0.02;
    disc.position.y = 0.08;
    button.add(ring, disc);
    scene.add(button);
  }

  // Dark red floor with a gold ring, so the board reads as a Poké Ball table.
  const floorTexture = marbleTexture({base: '#3a0810', vein: '#78202c', shade: '#1a0409', size: 256, repeat: 6, strength: 1.3});
  const floorMaterial = mat({map: floorTexture, roughness: 0.85, metalness: 0.05});
  const floorGeometry = new THREE.CylinderGeometry(15.5, 15.5, 0.6, 48);
  const floor = new THREE.Mesh(floorGeometry, floorMaterial);
  floor.position.y = -1.25;
  scene.add(floor);
  const ringGeometry = new THREE.TorusGeometry(14.1, 0.16, 8, 72);
  const ringMesh = new THREE.Mesh(ringGeometry, gold);
  ringMesh.rotation.x = -Math.PI / 2;
  ringMesh.position.y = -0.94;
  scene.add(ringMesh);
  disposables.push(floorTexture, floorMaterial, floorGeometry, ringGeometry);

  let angle = 0;
  let side = 'w';
  let zoom = 1;
  let pointer = null;
  let dragged = false;
  let size = 0;
  let dirty = true;
  let frameId = 0;

  // The board only changes when a piece moves, a square is chosen or the
  // camera turns. Draw on those changes instead of running every frame.
  function schedule() {
    dirty = true;
    if (!frameId) frameId = requestAnimationFrame(frame);
  }

  function aim() {
    const radius = 24 * zoom;
    camera.position.set(Math.sin(angle) * radius, 18 * zoom, Math.cos(angle) * radius);
    camera.lookAt(0, 0.8, 0);
    schedule();
  }
  aim();

  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary) return;
    pointer = {x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY};
    dragged = false;
    try {
      canvas.setPointerCapture(event.pointerId);
    } catch {
      // Synthetic events have no capture target.
    }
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
    const roots = [...pieces.pieces.values()].map(entry => entry.root);
    const hit = ray.intersectObjects([...roots, ...tiles], true)[0];
    if (!hit) return;
    let node = hit.object;
    while (node) {
      const entry = roots.find(root => root === node);
      if (entry) return onSquare(entry.userData.square);
      if (node.userData.square) return onSquare(node.userData.square);
      node = node.parent;
    }
  });
  canvas.addEventListener('pointercancel', () => {
    pointer = null;
  });
  canvas.addEventListener('wheel', event => {
    event.preventDefault();
    zoom = Math.max(0.85, Math.min(1.55, zoom + event.deltaY * 0.001));
    aim();
  }, {passive: false});

  // Zoom buttons for touch screens.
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

  // Size the canvas at once, so the board has the right shape even before the
  // first animation frame.
  function resize() {
    const width = Math.max(1, container.clientWidth);
    if (width === size) return;
    size = width;
    const height = Math.round(width * (window.innerWidth > 900 ? 0.78 : 0.92));
    renderer.setSize(width, height, false);
    canvas.style.height = `${height}px`;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    schedule();
  }

  function frame() {
    frameId = 0;
    if (!container.isConnected) {
      dispose();
      return;
    }
    resize();
    if (!dirty) return;
    dirty = false;
    renderer.render(scene, camera);
  }
  window.addEventListener('resize', schedule);
  resize();
  renderer.render(scene, camera);
  dirty = false;

  function dispose() {
    if (frameId) cancelAnimationFrame(frameId);
    frameId = 0;
    window.removeEventListener('resize', schedule);
    renderer.dispose();
    renderer.forceContextLoss();
    disposables.forEach(item => item.dispose?.());
    pieces.library.dispose();
    container.remove();
  }

  return {
    update(fen, selection, moves, orientation) {
      pieces.set(fen);
      // Turn the board only when the player's side changes. A drag stays put.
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
      // Draw at once, so a board that is not animating still shows the pieces.
      dirty = false;
      renderer.render(scene, camera);
    },
    dispose,
  };
}
