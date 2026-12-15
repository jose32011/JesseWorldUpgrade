// Draws the Race Island track and cars in the page. The server sends the car
// state; this view only places each car on the loop and follows the player.
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {RACE_CARS, RACE_LAPS, TRACK_LENGTH, raceCarType, raceLap, raceTrack, trackPoint} from './tracks.js';

const CAR_MODEL_FILES = {
  comet: '/models/racing/cars/gt-race-car.glb',
  viper: '/models/racing/cars/drift-sedan.glb',
  ridge: '/models/racing/cars/group-b-rally-car.glb',
  thunder: '/models/racing/cars/drag-racing-muscle-car.glb',
};

const ROAD_SEGMENTS = 300;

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
  const wheelGeometry = new THREE.CylinderGeometry(0.42, 0.42, 0.32, 14);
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
  const scale = targetLength / longest;
  root.scale.setScalar(scale);
  root.updateMatrixWorld(true);
  const scaled = new THREE.Box3().setFromObject(root);
  const center = scaled.getCenter(new THREE.Vector3());
  root.position.x -= center.x;
  root.position.z -= center.z;
  root.position.y -= scaled.min.y;
  root.traverse(part => {
    if (part.isMesh) {
      part.castShadow = true;
      part.receiveShadow = true;
    }
  });
  return root;
}

export function createRaceView(host) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({antialias: true});
  } catch {
    host.innerHTML = '<p class="race-fallback">This browser cannot draw the 3D race. Use a newer browser to play.</p>';
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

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
    return {group, key: null, model: null};
  });
  const templates = new Map();
  let loadingModels = false;

  function loadModels() {
    if (loadingModels) return;
    loadingModels = true;
    const loader = new GLTFLoader();
    for (const type of RACE_CARS) {
      const file = CAR_MODEL_FILES[type.id];
      if (!file) continue;
      loader.loadAsync(file).then(gltf => {
        templates.set(type.id, gltf.scene);
        // Swap any car that is already on the track.
        for (const slot of carSlots) {
          if (slot.key === `model:${type.id}` || slot.model?.userData.carId === type.id) {
            slot.key = null;
            slot.model?.parent?.remove(slot.model);
            slot.model = null;
          }
        }
      }).catch(() => {});
    }
  }

  function buildTrack(track) {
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
    for (let i = 0; i <= ROAD_SEGMENTS; i++) {
      const d = i / ROAD_SEGMENTS * TRACK_LENGTH;
      const left = trackPoint(d, -15, track);
      const right = trackPoint(d, 15, track);
      positions.push(left.x, left.y + 0.06, left.z, right.x, right.y + 0.06, right.z);
      const v = i / ROAD_SEGMENTS * 60;
      uvs.push(0, v, 1, v);
      if (i < ROAD_SEGMENTS) {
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
    road.receiveShadow = true;
    trackGroup.add(road);

    // Painted edge lines keep the three lanes readable at speed.
    for (const offset of [-14, 14]) {
      const linePositions = [];
      const lineIndices = [];
      for (let i = 0; i <= ROAD_SEGMENTS; i++) {
        const d = i / ROAD_SEGMENTS * TRACK_LENGTH;
        const a = trackPoint(d, offset - 0.35, track);
        const b = trackPoint(d, offset + 0.35, track);
        linePositions.push(a.x, a.y + 0.1, a.z, b.x, b.y + 0.1, b.z);
        if (i < ROAD_SEGMENTS) {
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
    ground.receiveShadow = true;
    scene.add(ground);

    // Simple marker posts around the loop give the speed a clear reference.
    const postGeometry = new THREE.ConeGeometry(2.4, 8, 5);
    const postMaterial = new THREE.MeshStandardMaterial({color: track.theme === 'space' ? 0x4d5fbf : 0x2f7a45, roughness: 0.85});
    const posts = new THREE.InstancedMesh(postGeometry, postMaterial, 56);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 56; i++) {
      const d = i / 56 * TRACK_LENGTH;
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
    const finish = trackPoint(0, 0, track);
    const lineGeometry = new THREE.PlaneGeometry(30, 2.4);
    const lineMaterial = new THREE.MeshBasicMaterial({color: 0xffffff, side: THREE.DoubleSide});
    for (let tile = 0; tile < 10; tile++) {
      const tileMesh = new THREE.Mesh(lineGeometry, tile % 2 ? lineMaterial : new THREE.MeshBasicMaterial({color: 0x111111, side: THREE.DoubleSide}));
      tileMesh.scale.x = 0.2;
      const p = trackPoint(0, -13.5 + tile * 3, track);
      tileMesh.position.set(p.x, p.y + 0.12, p.z);
      tileMesh.rotation.x = -Math.PI / 2;
      tileMesh.rotation.z = -p.yaw;
      trackGroup.add(tileMesh);
    }
    void finish;
    loadModels();
  }

  function setCars(cars) {
    carSlots.forEach((slot, i) => {
      const car = cars?.[i];
      if (!car) {
        slot.group.visible = false;
        return;
      }
      const type = raceCarType(car.car);
      const wantModel = templates.has(type.id);
      const key = wantModel ? `model:${type.id}` : `fallback:${type.id}`;
      if (slot.key !== key) {
        slot.key = key;
        slot.group.clear();
        if (wantModel) {
          const model = fitModel(templates.get(type.id));
          model.userData.carId = type.id;
          slot.model = model;
          slot.group.add(model);
        } else {
          const model = fallbackCar(type);
          model.userData.carId = type.id;
          slot.model = model;
          slot.group.add(model);
        }
      }
      slot.group.visible = true;
    });
  }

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
      slot.group.position.lerp(
        new THREE.Vector3(p.x, p.y + height + (height > 0.05 ? 0 : crown), p.z),
        first ? 1 : 1 - Math.exp(-dt * 22),
      );
      slot.group.rotation.set(0, p.yaw - (car.side || 0) * 0.025 + (car.spinTime > 0 ? car.spinTime * Math.PI * 10 : 0), car.roll || 0);
      slot.group.visible = !(car.falling > 0) && !(car.protection > 0 && Math.floor(performance.now() / 100) % 2);
    }
  }

  function resize() {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  observer?.observe(host);
  window.addEventListener('resize', resize);
  resize();

  const cameraPosition = new THREE.Vector3();
  const lookAt = new THREE.Vector3();
  let placed = false;

  return {
    setTrack(id) {
      const track = raceTrack(id);
      if (currentTrack && currentTrack.id === track.id) return;
      buildTrack(track);
      placed = false;
    },
    setCars(cars) {
      setCars(cars);
    },
    update(dt, cars, seat, showRace) {
      const track = currentTrack || raceTrack();
      if (!showRace || !cars?.length) {
        renderer.render(scene, camera);
        return;
      }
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
    },
    dispose() {
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      trackGroup.traverse(object => {
        object.geometry?.dispose();
        if (object.material) for (const material of Array.isArray(object.material) ? object.material : [object.material]) material.dispose();
      });
      ground?.geometry.dispose();
      ground?.material.dispose();
      renderer.dispose();
      container.remove();
    },
  };
}
