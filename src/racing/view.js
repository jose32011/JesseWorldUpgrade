// Draws the Race Island track and cars in the page. The server sends the car
// state; this view only places each car on the loop and follows the player.
// On phones it uses lighter graphics and loads only the player's car model.
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {CAR_MODEL_FILES, RACE_CARS, TRACK_LENGTH, raceCarType, raceTrack, trackPoint} from './tracks.js';

function isPhone() {
  if (typeof window === 'undefined') return false;
  const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  return coarse || Math.min(window.innerWidth || 1024, window.innerHeight || 768) < 760;
}

function disposeObject(object) {
  object.traverse(node => {
    node.geometry?.dispose();
    if (node.material) {
      for (const material of Array.isArray(node.material) ? node.material : [node.material]) {
        for (const value of Object.values(material)) if (value?.isTexture) value.dispose();
        material.dispose();
      }
    }
  });
}

function fallbackCar(type) {
  const group = new THREE.Group();
  const color = type.color;
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.75, 4.2),
    new THREE.MeshStandardMaterial({color, roughness: 0.45, metalness: 0.2}),
  );
  body.position.y = 0.65;
  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 0.55, 1.9),
    new THREE.MeshStandardMaterial({color: 0x1c2733, roughness: 0.25, metalness: 0.4}),
  );
  cabin.position.set(0, 1.2, -0.15);
  const wheelGeometry = new THREE.CylinderGeometry(0.42, 0.42, 0.32, isPhone() ? 8 : 14);
  const wheelMaterial = new THREE.MeshStandardMaterial({color: 0x111318, roughness: 0.85});
  for (const [x, z] of [[-1, 1.35], [1, 1.35], [-1, -1.35], [1, -1.35]]) {
    const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(x, 0.42, z);
    group.add(wheel);
  }
  group.add(body, cabin);
  return group;
}

function fitModel(scene, targetLength = 4.7) {
  const root = scene.clone(true);
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const longest = Math.max(size.x, size.y, size.z) || 1;
  root.scale.setScalar(targetLength / longest);
  root.updateMatrixWorld(true);
  const scaled = new THREE.Box3().setFromObject(root);
  const center = scaled.getCenter(new THREE.Vector3());
  root.position.x -= center.x;
  root.position.z -= center.z;
  root.position.y -= scaled.min.y;
  return root;
}

export function createRaceView(host, {onContextLost = () => {}} = {}) {
  const mobile = isPhone();
  const roadSegments = mobile ? 140 : 300;
  const postCount = mobile ? 28 : 56;
  const maxPixels = mobile ? 850000 : 2400000;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: !mobile,
      alpha: false,
      powerPreference: 'high-performance',
    });
  } catch {
    host.innerHTML = '<p class="race-fallback">This browser cannot draw the 3D race. Use a newer browser to play.</p>';
    return null;
  }
  renderer.shadowMap.enabled = false;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const container = document.createElement('div');
  container.className = 'race-canvas';
  container.append(renderer.domElement);
  host.append(container);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(66, 16 / 9, 0.1, 4000);
  scene.add(new THREE.HemisphereLight(0xe9f6ff, 0x4a5a3a, 1.25));
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.2);
  sun.position.set(180, 260, -120);
  scene.add(sun);

  const trackGroup = new THREE.Group();
  scene.add(trackGroup);
  let currentTrack = null;
  let ground = null;

  const carSlots = Array.from({length: 8}, () => {
    const group = new THREE.Group();
    group.visible = false;
    scene.add(group);
    return {group, key: null, model: null, typeId: null};
  });
  const templates = new Map();
  const fallbackTemplates = new Map();
  const loadingModels = new Set();
  const loader = new GLTFLoader();

  function fallbackFor(typeId) {
    if (!fallbackTemplates.has(typeId)) fallbackTemplates.set(typeId, fallbackCar(raceCarType(typeId)));
    return fallbackTemplates.get(typeId).clone(true);
  }

  function ensureModels(ids) {
    for (const id of ids) {
      const file = CAR_MODEL_FILES[id];
      if (!file || templates.has(id) || loadingModels.has(id)) continue;
      loadingModels.add(id);
      loader.loadAsync(file).then(gltf => {
        if (disposed) {
          disposeObject(gltf.scene);
          return;
        }
        templates.set(id, gltf.scene);
        // Swap any car of this type that is already on the track.
        for (const slot of carSlots) {
          if (slot.typeId === id) applySlot(slot, id);
        }
      }).catch(() => {}).finally(() => loadingModels.delete(id));
    }
  }

  function applySlot(slot, typeId) {
    const hasModel = templates.has(typeId);
    const key = hasModel ? `model:${typeId}` : `fallback:${typeId}`;
    slot.typeId = typeId;
    if (slot.key === key) return;
    slot.key = key;
    slot.group.clear();
    const model = hasModel ? fitModel(templates.get(typeId)) : fallbackFor(typeId);
    model.userData.carId = typeId;
    slot.model = model;
    slot.group.add(model);
  }

  function buildTrack(track) {
    trackGroup.traverse(disposeObject);
    trackGroup.clear();
    if (ground) {
      scene.remove(ground);
      ground.geometry.dispose();
      ground.material.dispose();
      ground = null;
    }
    currentTrack = track;
    scene.background = new THREE.Color(track.sky);
    scene.fog = new THREE.Fog(track.sky, 320, 1250);

    const positions = [];
    const uvs = [];
    const indices = [];
    for (let i = 0; i <= roadSegments; i++) {
      const d = i / roadSegments * TRACK_LENGTH;
      const left = trackPoint(d, -15, track);
      const right = trackPoint(d, 15, track);
      positions.push(left.x, left.y + 0.06, left.z, right.x, right.y + 0.06, right.z);
      const v = i / roadSegments * 60;
      uvs.push(0, v, 1, v);
      if (i < roadSegments) {
        const a = i * 2;
        indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }
    const roadGeometry = new THREE.BufferGeometry();
    roadGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    roadGeometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    roadGeometry.setIndex(indices);
    roadGeometry.computeVertexNormals();
    const road = new THREE.Mesh(
      roadGeometry,
      new THREE.MeshStandardMaterial({color: track.road, roughness: 0.9, side: THREE.DoubleSide}),
    );
    trackGroup.add(road);

    // Painted edge lines keep the three lanes readable at speed.
    for (const offset of [-14, 14]) {
      const linePositions = [];
      const lineIndices = [];
      for (let i = 0; i <= roadSegments; i++) {
        const d = i / roadSegments * TRACK_LENGTH;
        const a = trackPoint(d, offset - 0.35, track);
        const b = trackPoint(d, offset + 0.35, track);
        linePositions.push(a.x, a.y + 0.1, a.z, b.x, b.y + 0.1, b.z);
        if (i < roadSegments) {
          const k = i * 2;
          lineIndices.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
        }
      }
      const lineGeometry = new THREE.BufferGeometry();
      lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      lineGeometry.setIndex(lineIndices);
      lineGeometry.computeVertexNormals();
      const line = new THREE.Mesh(lineGeometry, new THREE.MeshBasicMaterial({color: 0xe8e4d2, side: THREE.DoubleSide}));
      trackGroup.add(line);
    }

    ground = new THREE.Mesh(
      new THREE.PlaneGeometry(8000, 8000),
      new THREE.MeshStandardMaterial({color: track.ground, roughness: 1}),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 68;
    scene.add(ground);

    // Simple marker posts around the loop give the speed a clear reference.
    const postGeometry = new THREE.ConeGeometry(2.4, 8, 5);
    const postMaterial = new THREE.MeshStandardMaterial({color: track.theme === 'space' ? 0x4d5fbf : 0x2f7a45, roughness: 0.85});
    const posts = new THREE.InstancedMesh(postGeometry, postMaterial, postCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < postCount; i++) {
      const d = i / postCount * TRACK_LENGTH;
      const side = i % 2 ? 25 : -25;
      const p = trackPoint(d, side, track);
      dummy.position.set(p.x, p.y + 4, p.z);
      dummy.rotation.set(0, p.yaw, 0);
      dummy.updateMatrix();
      posts.setMatrixAt(i, dummy.matrix);
    }
    posts.instanceMatrix.needsUpdate = true;
    trackGroup.add(posts);

    // Start and finish line across the road.
    const lineGeometry = new THREE.PlaneGeometry(30, 2.4);
    const whiteMaterial = new THREE.MeshBasicMaterial({color: 0xffffff, side: THREE.DoubleSide});
    const blackMaterial = new THREE.MeshBasicMaterial({color: 0x111111, side: THREE.DoubleSide});
    for (let tile = 0; tile < 10; tile++) {
      const tileMesh = new THREE.Mesh(lineGeometry, tile % 2 ? whiteMaterial : blackMaterial);
      tileMesh.scale.x = 0.2;
      const p = trackPoint(0, -13.5 + tile * 3, track);
      tileMesh.position.set(p.x, p.y + 0.12, p.z);
      tileMesh.rotation.x = -Math.PI / 2;
      tileMesh.rotation.z = -p.yaw;
      trackGroup.add(tileMesh);
    }
  }

  function setCars(cars, seat = 0) {
    const playerCar = cars?.[seat]?.car || cars?.[0]?.car;
    if (mobile) {
      // On phones load only the car the player drives. Other cars use the
      // light box model so the phone keeps more memory free.
      if (playerCar) ensureModels([playerCar]);
    } else {
      ensureModels(RACE_CARS.map(car => car.id));
    }
    carSlots.forEach((slot, i) => {
      const car = cars?.[i];
      if (!car) {
        slot.group.visible = false;
        slot.typeId = null;
        return;
      }
      applySlot(slot, raceCarType(car.car).id);
      slot.group.visible = true;
    });
  }

  const tempTarget = new THREE.Vector3();
  function placeCars(cars, dt, first) {
    const track = currentTrack || raceTrack();
    for (let i = 0; i < carSlots.length; i++) {
      const slot = carSlots[i];
      const car = cars?.[i];
      if (!car) {
        slot.group.visible = false;
        continue;
      }
      const p = trackPoint(car.distance || 0, car.offset || 0, track);
      const height = Math.max(0, car.height || 0);
      const crown = Math.max(0, 0.09 * (1 - ((car.offset || 0) / 15) ** 2));
      tempTarget.set(p.x, p.y + height + (height > 0.05 ? 0 : crown), p.z);
      slot.group.position.lerp(tempTarget, first ? 1 : 1 - Math.exp(-dt * 22));
      slot.group.rotation.set(0, p.yaw - (car.side || 0) * 0.025 + (car.spinTime > 0 ? car.spinTime * Math.PI * 10 : 0), car.roll || 0);
      slot.group.visible = !(car.falling > 0) && !(car.protection > 0 && Math.floor(performance.now() / 100) % 2);
    }
  }

  // Graphics quality can drop on slow frames so the race stays smooth.
  let quality = 1;
  let slowFrames = 0;
  let disposed = false;
  let contextLost = false;
  let placed = false;

  function pixelRatio() {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    const cap = mobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    const budget = Math.sqrt(maxPixels / (width * height));
    return Math.max(0.6, Math.min(cap * quality, budget * quality));
  }

  function resize() {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    renderer.setPixelRatio(pixelRatio());
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function adaptQuality(dt) {
    if (!isFinite(dt) || dt <= 0) return;
    if (dt > 0.04) {
      slowFrames += 1;
      if (slowFrames > (mobile ? 30 : 50) && quality > 0.6) {
        quality = Math.max(0.6, quality - 0.15);
        slowFrames = 0;
        resize();
      }
    } else if (slowFrames > 0) {
      slowFrames -= 1;
    }
  }

  const canvas = renderer.domElement;
  const lostHandler = event => {
    event.preventDefault();
    contextLost = true;
    onContextLost();
  };
  const onContextRestored = () => {
    contextLost = false;
    placed = false;
  };
  canvas.addEventListener('webglcontextlost', lostHandler);
  canvas.addEventListener('webglcontextrestored', onContextRestored);

  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  observer?.observe(host);
  window.addEventListener('resize', resize);
  resize();

  const cameraPosition = new THREE.Vector3();
  const lookAt = new THREE.Vector3();

  return {
    setTrack(id) {
      const track = raceTrack(id);
      if (currentTrack && currentTrack.id === track.id) return;
      buildTrack(track);
      placed = false;
    },
    setCars(cars, seat = 0) {
      setCars(cars, seat);
    },
    isLost() {
      return contextLost;
    },
    update(dt, cars, seat, showRace) {
      if (disposed || contextLost) return;
      const track = currentTrack || raceTrack();
      try {
        if (!showRace || !cars?.length) {
          renderer.render(scene, camera);
          return;
        }
        adaptQuality(dt);
        placeCars(cars, dt, !placed);
        const safeDt = Math.min(Math.max(dt, 0), 0.1);
        const player = cars[seat] || cars[0];
        const p = trackPoint(player.distance || 0, player.offset || 0, track);
        const behind = trackPoint((player.distance || 0) - 24, (player.offset || 0) * 0.5, track);
        const ahead = trackPoint((player.distance || 0) + 18, (player.offset || 0) * 0.6, track);
        cameraPosition.set(behind.x, behind.y + 12 + Math.max(0, player.height || 0) * 0.4, behind.z);
        lookAt.set(ahead.x, p.y + 3 + Math.max(0, player.height || 0) * 0.4, ahead.z);
        if (!placed) {
          camera.position.copy(cameraPosition);
          placed = true;
        } else {
          camera.position.lerp(cameraPosition, 1 - Math.exp(-safeDt * 8));
        }
        camera.lookAt(lookAt);
        renderer.render(scene, camera);
      } catch {
        contextLost = true;
        onContextLost();
      }
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('webglcontextlost', lostHandler);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      trackGroup.traverse(disposeObject);
      trackGroup.clear();
      ground?.geometry.dispose();
      ground?.material.dispose();
      ground = null;
      for (const template of templates.values()) disposeObject(template);
      templates.clear();
      for (const template of fallbackTemplates.values()) disposeObject(template);
      fallbackTemplates.clear();
      carSlots.forEach(slot => {
        slot.group.clear();
        slot.group.removeFromParent();
        slot.model = null;
      });
      renderer.dispose();
      renderer.forceContextLoss?.();
      container.remove();
    },
  };
}
