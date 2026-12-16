// The Poké Ball table from JesseWorld's Snakes and Ladders island.
// The board is 100 raised tiles on a red and white Poké Ball table, with a
// Poké Ball on every square, real snake heads with forked tongues, wooden
// ladders with gold rungs, and a six-sided die.
import * as THREE from 'three';
import {LADDERS, SNAKES, square} from './links.js';

// The square the table stands on, under the board.
const TOP = 8.8;

// Real snakes, not Pokémon: natural skin colours, a scaled head with eyes and a
// forked tongue, and a body that sways like a tail.
const SNAKE_COLORS = [
  0x4f8f3a, 0x7a5a2c, 0x3f6b3f, 0x8a4a2a, 0x6b7a35, 0x2f4a3f, 0x9a8a3a, 0x5a3a5a, 0x3a5a7a, 0x6a6a2a,
];

function createSnakeHead(color, lite = false) {
  const group = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({color, roughness: 0.55});
  const shade = new THREE.MeshStandardMaterial({
    color: new THREE.Color(color).multiplyScalar(0.72),
    roughness: 0.62,
  });
  // A flat, wide skull and a paler jaw, like a grass or rat snake.
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), skin);
  skull.scale.set(1.05, 0.72, 1.5);
  skull.position.set(0, 0.17, 0.05);
  const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), shade);
  jaw.scale.set(0.92, 0.42, 1.32);
  jaw.position.set(0, 0.09, 0.14);
  group.add(skull, jaw);

  const white = new THREE.MeshStandardMaterial({color: 0xf3efdc, roughness: 0.35});
  const black = new THREE.MeshStandardMaterial({color: 0x141414, roughness: 0.3});
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), white);
    eye.position.set(side * 0.17, 0.25, 0.15);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), black);
    pupil.position.set(side * 0.2, 0.255, 0.2);
    group.add(eye, pupil);
  }

  // The forked tongue slides out of the mouth now and then.
  const tongue = new THREE.Group();
  const pink = new THREE.MeshStandardMaterial({color: 0xd13a52, roughness: 0.5});
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.2, 6), pink);
  stem.rotation.x = Math.PI / 2;
  stem.position.z = 0.1;
  tongue.add(stem);
  for (const side of [-1, 1]) {
    const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.012, 0.12, 6), pink);
    fork.rotation.set(Math.PI / 2, 0, side * 0.4);
    fork.position.set(side * 0.035, 0, 0.24);
    tongue.add(fork);
  }
  tongue.position.set(0, 0.1, 0.2);
  group.add(tongue);

  group.traverse(part => {
    if (part.isMesh) part.castShadow = !lite;
  });
  // The head reads a little wider than the body, so the snake looks alive.
  group.scale.setScalar(1.3);
  return {group, tongue};
}

// The board face: dark route tiles with a light rim, a number badge and a
// Poké Ball in the corner of every square.
function boardTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1200;
  const ctx = canvas.getContext('2d');

  const pokeball = (cx, cz, radius) => {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cz, radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#f7f4ec';
    ctx.fillRect(cx - radius, cz - radius, radius * 2, radius * 2);
    ctx.fillStyle = '#e6473b';
    ctx.fillRect(cx - radius, cz - radius, radius * 2, radius);
    ctx.fillStyle = '#1f2733';
    ctx.fillRect(cx - radius, cz - radius * 0.2, radius * 2, radius * 0.4);
    ctx.restore();
    ctx.beginPath();
    ctx.arc(cx, cz, radius * 0.46, 0, Math.PI * 2);
    ctx.fillStyle = '#1f2733';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cz, radius * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = '#f7f4ec';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cz, radius, 0, Math.PI * 2);
    ctx.lineWidth = Math.max(2, radius * 0.16);
    ctx.strokeStyle = '#1f2733';
    ctx.stroke();
  };

  const route = ['#26313f', '#1f3742', '#2d2a42', '#3a3327'];
  ctx.textBaseline = 'middle';
  for (let n = 1; n <= 100; n++) {
    const p = square(n);
    const x = (p.x + 10) * 60 - 60;
    const z = (p.z + 10) * 60 - 60;
    const row = Math.floor((n - 1) / 10);
    const col = (n - 1) % 10;
    const base = route[((row + col) % 2) + (row % 2) * 2];

    ctx.fillStyle = base;
    ctx.fillRect(x, z, 120, 120);
    // A pale rim and a darker bottom edge make each square look raised.
    ctx.fillStyle = '#8fa2bb3d';
    ctx.fillRect(x + 5, z + 5, 110, 110);
    ctx.fillStyle = base;
    ctx.fillRect(x + 8, z + 8, 104, 104);
    const light = ctx.createLinearGradient(x, z, x, z + 120);
    light.addColorStop(0, '#ffffff1f');
    light.addColorStop(1, '#05070d59');
    ctx.fillStyle = light;
    ctx.fillRect(x + 8, z + 8, 104, 104);

    pokeball(x + 92, z + 94, 17);

    ctx.fillStyle = '#ece2cd';
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x + 14, z + 14, n > 9 ? 68 : 52, 46, 12);
    else ctx.rect(x + 14, z + 14, n > 9 ? 68 : 52, 46);
    ctx.fill();

    ctx.fillStyle = '#1b2333';
    ctx.font = 'bold 30px system-ui, sans-serif';
    ctx.fillText(String(n), x + 23, z + 38);

    if (n === 1 || n === 100) {
      ctx.fillStyle = n === 100 ? '#ff8b79' : '#7ee6a6';
      ctx.font = 'bold 15px system-ui, sans-serif';
      ctx.fillText(n === 100 ? 'FINISH' : 'START', x + 16, z + 74);
    }

    ctx.strokeStyle = '#0b1220';
    ctx.lineWidth = 4;
    ctx.strokeRect(x + 2, z + 2, 116, 116);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

// The Poké Ball table under the board.
function pokeballTable() {
  const disc = document.createElement('canvas');
  disc.width = disc.height = 1024;
  const d = disc.getContext('2d');
  // The far half is red and the near half is white, so the table reads as a
  // Poké Ball under the camera. The middle band hides under the board.
  d.fillStyle = '#c9c4b6';
  d.fillRect(0, 0, 1024, 1024);
  d.fillStyle = '#a92e26';
  d.fillRect(0, 0, 1024, 512);
  d.fillStyle = '#1f2733';
  d.fillRect(0, 480, 1024, 64);
  d.beginPath();
  d.arc(512, 512, 492, 0, Math.PI * 2);
  d.lineWidth = 30;
  d.strokeStyle = '#1f2733';
  d.stroke();

  const texture = new THREE.CanvasTexture(disc);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const dark = new THREE.MeshStandardMaterial({color: 0x1f2733, roughness: 0.9});
  return new THREE.Mesh(new THREE.CylinderGeometry(13.5, 13.9, 0.4, 64), [
    dark,
    new THREE.MeshStandardMaterial({map: texture, roughness: 0.85}),
    dark,
  ]);
}

// The four Pokémon the player can carry around the board.
export const PIECE_CHOICES = [
  {id: 25, name: 'Pikachu'},
  {id: 133, name: 'Eevee'},
  {id: 54, name: 'Psyduck'},
  {id: 151, name: 'Mew'},
];

const CUBE = new THREE.BoxGeometry(1, 1, 1);

function box(parent, x, y, z, w, h, d, material) {
  const mesh = new THREE.Mesh(CUBE, material);
  mesh.position.set(x, y, z);
  mesh.scale.set(w, h, d);
  parent.add(mesh);
  return mesh;
}

// A six-sided die. Opposite faces sum to seven, as on a real die.
export function createDie() {
  const die = new THREE.Group();
  die.name = 'Six-sided board die';
  const size = 1.65;
  const half = size / 2;
  const cream = new THREE.MeshStandardMaterial({color: 0xfff0cf, roughness: 0.6});
  box(die, 0, 0, 0, size, size, size, cream);
  const layouts = {
    1: [[0, 0]],
    2: [[-1, -1], [1, 1]],
    3: [[-1, -1], [0, 0], [1, 1]],
    4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
    5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
    6: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]],
  };
  const pipGeometry = new THREE.SphereGeometry(0.105, 10, 8);
  const pipMaterial = new THREE.MeshStandardMaterial({color: 0x492d28, roughness: 0.6});
  for (const [value, axis, sign] of [
    [1, 'y', 1],
    [6, 'y', -1],
    [3, 'z', 1],
    [4, 'z', -1],
    [2, 'x', 1],
    [5, 'x', -1],
  ]) {
    for (const [u, v] of layouts[value]) {
      const pip = new THREE.Mesh(pipGeometry, pipMaterial);
      const edge = sign * (half + 0.005);
      if (axis === 'y') {
        pip.position.set(u * 0.43, edge, v * 0.43);
        pip.scale.y = 0.22;
      }
      if (axis === 'z') {
        pip.position.set(u * 0.43, v * 0.43, edge);
        pip.scale.z = 0.22;
      }
      if (axis === 'x') {
        pip.position.set(edge, v * 0.43, u * 0.43);
        pip.scale.x = 0.22;
      }
      die.add(pip);
    }
  }
  die.rotation.y = 0.2;
  return die;
}

// The tilt that brings a rolled face to the top of the die.
export function dieFaceTilt(value) {
  if (value === 6) return {x: Math.PI, y: 0, z: 0};
  if (value === 3) return {x: -Math.PI / 2, y: 0, z: 0};
  if (value === 4) return {x: Math.PI / 2, y: 0, z: 0};
  if (value === 2) return {x: 0, y: 0, z: Math.PI / 2};
  if (value === 5) return {x: 0, y: 0, z: -Math.PI / 2};
  return {x: 0, y: 0, z: 0};
}

// The whole table: board, snakes, ladders and die.
export function createTableScene(lite = false) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1a2230);
  const models = new THREE.Group();
  scene.add(models);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xa5b8a1, 2.1));
  const sun = new THREE.DirectionalLight(0xfff0d6, 2.2);
  sun.position.set(10, 40, 15);
  sun.target.position.set(0, 8, 0);
  sun.castShadow = !lite;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 80});
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);

  const texture = boardTexture();
  const frame = new THREE.MeshStandardMaterial({color: 0x1b2230, roughness: 0.6});
  const gap = new THREE.MeshStandardMaterial({color: 0x2b3444, roughness: 0.9});
  const top = new THREE.MeshStandardMaterial({map: texture, roughness: 0.82});

  const board = new THREE.Mesh(new THREE.BoxGeometry(21, 1.1, 21), [frame, frame, gap, frame, frame, frame]);
  board.position.set(0, 7.65, 0);
  models.add(board);

  // Each numbered square is its own raised tile, with visible sides and gaps.
  for (let n = 1; n <= 100; n++) {
    const p = square(n);
    const geometry = new THREE.BoxGeometry(1.94, 0.3, 1.94);
    const uv = geometry.attributes.uv;
    for (let i = 8; i < 12; i++) {
      uv.setXY(i, (p.x - 1 + uv.getX(i) * 2 + 10) / 20, (1 - p.z + uv.getY(i) * 2 + 8) / 20);
    }
    const tile = new THREE.Mesh(geometry, [gap, gap, top, gap, gap, gap]);
    tile.position.set(p.x, 8.35, p.z);
    tile.castShadow = tile.receiveShadow = !lite;
    models.add(tile);
  }

  const table = pokeballTable();
  table.position.set(0, 6.78, 0);
  table.receiveShadow = !lite;
  models.add(table);

  // Block-built slate rim around the white foundation, as on a real Poké Ball.
  // One instanced mesh per stone colour keeps this to three draw calls.
  const stoneMats = [0x2b3340, 0x3b4657, 0x232a35].map(
    color => new THREE.MeshStandardMaterial({color, roughness: 1}),
  );
  const rimGeometry = new THREE.BoxGeometry(0.5, 0.55, 0.5);
  const rimSpots = [[], [], []];
  for (let i = 0; i < 42; i++) {
    for (const side of [-1, 1]) {
      for (const axis of ['x', 'z']) {
        rimSpots[i % 3].push([
          axis === 'x' ? -10.25 + i * 0.5 : side * 10.5,
          8.13,
          axis === 'z' ? -10.25 + i * 0.5 : side * 10.5,
        ]);
      }
    }
  }
  const rimMatrix = new THREE.Matrix4();
  rimSpots.forEach((spots, index) => {
    if (!spots.length) return;
    const rim = new THREE.InstancedMesh(rimGeometry, stoneMats[index], spots.length);
    spots.forEach(([x, y, z], spot) => {
      rimMatrix.makeTranslation(x, y, z);
      rim.setMatrixAt(spot, rimMatrix);
    });
    rim.castShadow = rim.receiveShadow = !lite;
    rim.computeBoundingSphere();
    models.add(rim);
  });

  const point = n => {
    const p = square(n);
    return new THREE.Vector3(p.x, TOP, p.z);
  };

  const bodyGeometry = new THREE.SphereGeometry(1, 10, 8);
  const bodyDummy = new THREE.Object3D();
  const tails = [];
  const tongues = [];

  for (const [index, [head, tail]] of SNAKES.entries()) {
    const a = point(head);
    const b = point(tail);
    const mid = a.clone().lerp(b, 0.5);
    const color = SNAKE_COLORS[index % SNAKE_COLORS.length];
    mid.x += index % 2 ? 1.5 : -1.5;
    const curve = new THREE.CatmullRomCurve3([a, mid, b]);
    // A rounded, tapering body: thick at the head, thin at the tail.
    // Tight spacing keeps the body a smooth tube instead of loose beads.
    const count = Math.max(16, Math.ceil(curve.getLength() / 0.1));
    const body = new THREE.InstancedMesh(
      bodyGeometry,
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(color).multiplyScalar(0.84),
        roughness: 0.6,
      }),
      count + 1,
    );
    // Each ring keeps its place on the path, its side axis and its width, so
    // the tail can sway every frame without rebuilding the curve.
    const rings = [];
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      const thickness = 0.21 * (1 - 0.58 * t);
      const tangent = curve.getTangent(t);
      rings.push({
        t,
        thickness,
        point: curve.getPoint(t),
        side: new THREE.Vector3(-tangent.z, 0, tangent.x).normalize(),
      });
      bodyDummy.position.copy(rings[i].point);
      bodyDummy.scale.set(thickness * 1.2, thickness, thickness * 1.2);
      bodyDummy.updateMatrix();
      body.setMatrixAt(i, bodyDummy.matrix);
    }
    body.castShadow = body.receiveShadow = !lite;
    models.add(body);
    tails.push({body, rings, phase: index * 0.9});

    // A real snake head sits on the square where the snake bites the player,
    // and it looks down its own body towards the tail.
    const {group: head3d, tongue} = createSnakeHead(color, lite);
    head3d.position.set(a.x, 8.5, a.z);
    head3d.rotation.y = Math.atan2(b.x - a.x, b.z - a.z);
    models.add(head3d);
    tongues.push({tongue, phase: index * 0.8});
  }

  const rail = new THREE.MeshStandardMaterial({color: 0x7b4b2b});
  const rung = new THREE.MeshStandardMaterial({color: 0xffd076});
  for (const [start, end] of LADDERS) {
    const a = point(start);
    const b = point(end);
    const delta = b.clone().sub(a);
    const length = delta.length();
    const ladder = new THREE.Group();
    ladder.position.copy(a.clone().lerp(b, 0.5));
    ladder.position.y = 9.12;
    ladder.rotation.y = Math.atan2(delta.x, delta.z);
    for (const side of [-1, 1]) {
      const mesh = new THREE.Mesh(CUBE, rail);
      mesh.scale.set(0.1, 0.1, length);
      mesh.position.x = side * 0.36;
      ladder.add(mesh);
    }
    const count = Math.ceil(length / 0.65);
    for (let i = 0; i <= count; i++) {
      const mesh = new THREE.Mesh(CUBE, rung);
      mesh.scale.set(0.8, 0.08, 0.1);
      mesh.position.z = -length / 2 + (i / count) * length;
      ladder.add(mesh);
    }
    models.add(ladder);
  }

  const die = createDie();
  die.position.set(-8, 9.4, 11.7);
  models.add(die);

  // A wave travels from the head to the tail, so each body moves like a tail
  // instead of standing still.
  const animate = (time = 0) => {
    for (const {tongue, phase} of tongues) {
      tongue.position.z = 0.2 + Math.max(0, Math.sin(time * 3.2 + phase)) * 0.1;
    }
    for (const {body, rings, phase} of tails) {
      for (let i = 0; i < rings.length; i++) {
        const ring = rings[i];
        const wave = Math.sin(ring.t * 7 - time * 2.1 + phase);
        bodyDummy.position
          .copy(ring.point)
          // The head end stays quiet and the tip swings widest, like a tail.
          .addScaledVector(ring.side, wave * (0.08 + 0.3 * ring.t));
        bodyDummy.position.y += Math.cos(ring.t * 7 - time * 2.1 + phase) * 0.02;
        bodyDummy.scale.set(ring.thickness * 1.2, ring.thickness, ring.thickness * 1.2);
        bodyDummy.updateMatrix();
        body.setMatrixAt(i, bodyDummy.matrix);
      }
      body.instanceMatrix.needsUpdate = true;
    }
  };

  return {scene, models, animate, die};
}
