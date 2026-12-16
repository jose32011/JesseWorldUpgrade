// Draws the Poké Ball table in the page and moves the Pokémon pieces.
// Drag to turn the table, scroll or use the zoom buttons to move closer.
import * as THREE from 'three';
import {createTableScene, dieFaceTilt} from './table.js';
import {square} from './links.js';
import {isPhone, liteMaterialFrom, simplifyMaterials} from '../mobile-graphics.js';

const TARGET = new THREE.Vector3(0, 8, 0);
// Each seat stands a little to one side, so two tokens on a square both show.
const SEAT_OFFSETS = [
  [-0.42, -0.42],
  [0.42, -0.42],
  [-0.42, 0.42],
  [0.42, 0.42],
];

function seatPoint(seat, n) {
  const p = square(n);
  const [dx, dz] = SEAT_OFFSETS[seat % SEAT_OFFSETS.length];
  return new THREE.Vector3(p.x + dx, 8.51, p.z + dz);
}

// A Pokémon token: a slate base, a coloured ring and the PokéAPI picture.
function createPiece(url, accent, lite = false) {
  const piece = new THREE.Group();

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.72, 0.16, 24),
    lite ? liteMaterialFrom({color: 0x24384c}) : new THREE.MeshStandardMaterial({color: 0x24384c, roughness: 0.55}),
  );
  base.position.y = 0.08;
  base.castShadow = base.receiveShadow = !lite;

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.64, 0.06, 8, 28),
    lite ? liteMaterialFrom({color: accent}) : new THREE.MeshStandardMaterial({color: accent, roughness: 0.35, metalness: 0.3}),
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.17;

  const texture = new THREE.TextureLoader().load(url, undefined, undefined, () => {});
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.NearestFilter;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({map: texture, transparent: true, depthWrite: false}),
  );
  sprite.scale.set(2, 2, 1);
  sprite.center.set(0.5, 0.16);
  sprite.position.y = 1.05;

  piece.add(base, ring, sprite);
  piece.userData = {sprite, texture, queue: [], walking: false, onIdle: null, guard: null, seat: 0};
  return piece;
}

export function createTableView(host) {
  const mobile = isPhone();
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({antialias: !mobile, powerPreference: 'high-performance'});
  } catch {
    host.innerHTML = '<p class="sl-fallback">This browser cannot draw the 3D table. Use a newer browser to play.</p>';
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.shadowMap.enabled = !mobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const container = document.createElement('div');
  container.className = 'sl-canvas';
  container.append(renderer.domElement);
  host.append(container);

  const {scene, animate, die} = createTableScene(mobile);
  // Phones use plain lit materials for the table, snakes and tiles.
  if (mobile) simplifyMaterials(scene);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 300);

  let angle = 0.09;
  let elevation = 0.88;
  const FIT = 29;
  let distance = FIT;
  let dragging = null;
  let disposed = false;
  const pieces = [];
  const dice = {spin: 0, tilt: null, bounce: 0};

  container.addEventListener('pointerdown', event => {
    dragging = {x: event.clientX, y: event.clientY};
    container.setPointerCapture(event.pointerId);
  });

  container.addEventListener('pointermove', event => {
    if (!dragging) return;
    angle -= (event.clientX - dragging.x) * 0.006;
    elevation = Math.max(0.25, Math.min(1.35, elevation + (event.clientY - dragging.y) * 0.005));
    dragging = {x: event.clientX, y: event.clientY};
    schedule();
  });

  const endDrag = () => {
    dragging = null;
  };
  container.addEventListener('pointerup', endDrag);
  container.addEventListener('pointercancel', endDrag);

  container.addEventListener(
    'wheel',
    event => {
      event.preventDefault();
      distance = Math.max(17, Math.min(55, distance * Math.exp(event.deltaY * 0.001)));
      schedule();
    },
    {passive: false},
  );

  function resize() {
    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;
    if (renderer.domElement.width !== Math.round(width * renderer.getPixelRatio())) {
      renderer.setSize(width, height, false);
    }
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function placeCamera() {
    const cos = Math.cos(elevation);
    camera.position.set(
      TARGET.x + distance * cos * Math.sin(angle),
      TARGET.y + distance * Math.sin(elevation),
      TARGET.z + distance * cos * Math.cos(angle),
    );
    camera.lookAt(TARGET);
  }

  // Call the waiting screen once the piece has finished its walk.
  function finishWalk(piece) {
    clearTimeout(piece.userData.guard);
    piece.userData.walking = false;
    const done = piece.userData.onIdle;
    piece.userData.onIdle = null;
    done?.();
  }

  // Hop from square to square along the squares in the path.
  function startNext(piece) {
    const item = piece.userData.queue.shift();
    if (!item) {
      finishWalk(piece);
      return;
    }
    piece.userData.move = {
      from: piece.position.clone(),
      to: seatPoint(piece.userData.seat, item.square),
      t: 0,
      duration: item.duration,
      arc: item.arc,
    };
  }

  function stepPiece(piece, dt) {
    const move = piece.userData.move;
    if (!move) return;
    move.t += dt;
    const t = Math.min(1, move.t / move.duration);
    piece.position.lerpVectors(move.from, move.to, t);
    piece.position.y += Math.sin(t * Math.PI) * move.arc;
    if (t >= 1) {
      piece.position.copy(move.to);
      piece.userData.move = null;
      startNext(piece);
    }
  }

  let last = performance.now();
  let dirty = true;
  let frameId = 0;

  // Phones draw only while something moves or changes. The idle table stays
  // still and takes no graphics work, so the game runs smooth.
  function schedule() {
    dirty = true;
    if (!frameId) frameId = requestAnimationFrame(frame);
  }

  function moving() {
    if (dice.spin > 0 || dice.bounce > 0) return true;
    for (const piece of pieces) {
      if (piece.userData.move || piece.userData.queue.length) return true;
    }
    return false;
  }

  function frame(now) {
    frameId = 0;
    if (disposed) return;
    if (!container.isConnected) {
      api.dispose();
      return;
    }
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    resize();
    placeCamera();
    if (!mobile) animate(now / 1000);

    for (const piece of pieces) {
      if (!mobile) {
        const idle = 1 + Math.sin(now / 420 + piece.userData.seat) * 0.03;
        piece.userData.sprite.scale.set(2 * idle, 2 * idle, 1);
      }
      stepPiece(piece, dt);
    }

    if (dice.spin > 0) {
      dice.spin -= dt;
      die.rotation.x += dt * 13;
      die.rotation.y += dt * 8;
      die.rotation.z += dt * 5;
      if (dice.spin <= 0 && dice.tilt) {
        die.rotation.set(dice.tilt.x, 0.2, dice.tilt.z);
      }
    } else if (dice.bounce > 0) {
      dice.bounce = Math.max(0, dice.bounce - dt);
      die.position.y = 9.4 + Math.sin(dice.bounce * 12) * dice.bounce * 0.7;
    }

    renderer.render(scene, camera);
    dirty = false;
    if (!mobile || moving()) frameId = requestAnimationFrame(frame);
  }

  const api = {
    // Add one Pokémon token for each seat.
    setPieces(list) {
      for (const piece of pieces) {
        piece.userData.texture.dispose();
        piece.removeFromParent();
      }
      pieces.length = 0;
      list.forEach((item, seat) => {
        const piece = createPiece(item.url, item.accent, mobile);
        piece.userData.seat = seat;
        pieces.push(piece);
        scene.add(piece);
      });
      schedule();
    },
    placePiece(seat, n) {
      const piece = pieces[seat];
      if (!piece) return;
      piece.userData.queue.length = 0;
      piece.userData.move = null;
      piece.userData.walking = false;
      piece.position.copy(seatPoint(seat, n));
      schedule();
    },
    // Walk a piece along a list of {square, duration, arc} steps.
    walk(seat, path, done) {
      const piece = pieces[seat];
      if (!piece || !path.length) {
        done?.();
        return;
      }
      piece.userData.queue.push(...path);
      piece.userData.onIdle = done || null;
      // A page that is not painting must not stop the game, so a timer ends
      // the walk even when no frame runs.
      clearTimeout(piece.userData.guard);
      const total = path.reduce((sum, step) => sum + step.duration, 0);
      piece.userData.guard = setTimeout(() => {
        const last = path[path.length - 1];
        piece.userData.queue.length = 0;
        piece.userData.move = null;
        piece.position.copy(seatPoint(seat, last.square));
        finishWalk(piece);
        schedule();
      }, (total + 0.4) * 1000);
      if (!piece.userData.walking) {
        piece.userData.walking = true;
        startNext(piece);
      }
      schedule();
    },
    rollDie(value) {
      dice.spin = 0.75;
      dice.tilt = dieFaceTilt(value);
      dice.bounce = 0.4;
      schedule();
    },
    zoom(step) {
      distance = step === 'in' ? Math.max(17, distance / 1.15) : step === 'out' ? Math.min(55, distance * 1.15) : FIT;
      angle = step === 'fit' ? 0.09 : angle;
      elevation = step === 'fit' ? 0.88 : elevation;
      schedule();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
      window.removeEventListener('resize', schedule);
      for (const piece of pieces) piece.userData.texture.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      container.remove();
    },
  };

  window.addEventListener('resize', schedule);
  resize();
  placeCamera();
  schedule();
  return api;
}
