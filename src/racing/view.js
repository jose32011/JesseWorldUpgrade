// Draws the Race Island track and cars with the same scene as JesseWorld:
// photo asphalt road, island terrain, forest, sky, bridges, finish gantry,
// weapon pickups and the detailed race car models.
import * as THREE from 'three';
import {createRaceTerrain} from './terrain.js';
import {createRaceDock} from './dock.js';
import {createRaceBridges} from './bridges.js';
import {createRaceRoad} from './road.js';
import {createRaceSky} from './sky.js';
import {createRaceWeaponVisuals} from './weapon-visuals.js';
import {createRaceCarModel, createCarReflectionEnvironment} from './car-models.js';
import {buildRaceCarLibrary} from './car-assets.js';
import {simplifyMaterials} from '../mobile-graphics.js';
import {createTerrainMaps} from './terrain-material.js';
import {RACE_CARS, TRACK_LENGTH, raceCarType, raceTrack, trackPoint} from './tracks.js';
import {rampHeight} from './physics.js';

const SUN_OFFSET = new THREE.Vector3(150, 190, -95);

function isPhone() {
  if (typeof window === 'undefined') return false;
  const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  return coarse || Math.min(window.innerWidth || 1024, window.innerHeight || 768) < 760;
}

let terrainMapsCache = null;
function getTerrainMaps() {
  if (!terrainMapsCache) {
    terrainMapsCache = createTerrainMaps();
    // Shared across every track build; never dispose these textures.
    for (const value of Object.values(terrainMapsCache)) value.userData.persistent = true;
  }
  return terrainMapsCache;
}

const carLibraryPromises = new Map();
function getCarLibrary(maxTexture, lite = false) {
  const key = `${maxTexture}:${lite ? 1 : 0}`;
  if (!carLibraryPromises.has(key)) {
    carLibraryPromises.set(key, buildRaceCarLibrary(undefined, maxTexture, lite).catch(() => {
      carLibraryPromises.delete(key);
      return new Map();
    }));
  }
  return carLibraryPromises.get(key);
}

let contactTexture = null;
function contactShadowTexture() {
  if (contactTexture) return contactTexture;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(32, 32, 6, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(0,0,0,.5)');
  gradient.addColorStop(0.5, 'rgba(0,0,0,.26)');
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(32, 32, 31, 0, Math.PI * 2);
  ctx.fill();
  contactTexture = new THREE.CanvasTexture(canvas);
  contactTexture.colorSpace = THREE.SRGBColorSpace;
  contactTexture.userData.persistent = true;
  return contactTexture;
}

export function createRaceView(host, {onContextLost = () => {}} = {}) {
  const mobile = isPhone();
  // Phones draw a thinner forest and use light materials, but keep a sharper
  // picture. The saved shader work pays for the higher pixel ratio.
  const budget = mobile
    ? {segments: 300, bridgeSegments: 200, terrainStep: 6, forestStep: 48, bushes: false, maxTexture: 256, far: 1350, fogNear: 250, fogFar: 1050, pixels: 1000000, cap: 1.5}
    : {segments: 720, bridgeSegments: 720, terrainStep: 4, forestStep: 18, bushes: true, maxTexture: 0, far: 1800, fogNear: 300, fogFar: 1200, pixels: 2600000, cap: 1.75};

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
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = !mobile;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const container = document.createElement('div');
  container.className = 'race-canvas';
  container.append(renderer.domElement);
  host.append(container);

  let disposed = false;
  let contextLost = false;
  let scene = null;
  let camera = null;
  let currentTrack = null;
  let trackPointFn = (distance, offset = 0) => trackPoint(distance, offset, raceTrack());
  let raceSky = null;
  let sunLight = null;
  let weaponVisuals = null;
  let library = new Map();
  let carSlots = [];
  // Stable wrapper objects for the weapon visual effects, which remember state
  // per car object and read the car's root group.
  const slotViews = Array.from({length: 8}, (_, i) => ({
    root: null, seed: i, weapon: null, ammo: 0, offset: 0, distance: 0, height: 0,
    projectiles: [], falling: 1, boosting: false, damage: 0, shotFlash: 0,
  }));
  let lastCars = [];
  let currentSeat = 0;
  let buildId = 0;
  let time = 0;
  let placed = false;
  let tunnelView = 0;
  let quality = 1;
  let slowFrames = 0;
  const markerGeometry = new THREE.ConeGeometry(0.6, 1.3, 4);
  const markerMaterial = mobile
    ? new THREE.MeshBasicMaterial({color: 0x33f5ec})
    : new THREE.MeshStandardMaterial({color: 0x33f5ec, roughness: 0.75});
  const tempTarget = new THREE.Vector3();
  const cameraPosition = new THREE.Vector3();
  const lookAt = new THREE.Vector3();

  function tunnelNear(distance) {
    if (!currentTrack?.tunnels) return false;
    const along = ((distance % TRACK_LENGTH) + TRACK_LENGTH) % TRACK_LENGTH;
    return along >= TRACK_LENGTH * 0.3 - 70 && along <= TRACK_LENGTH * 0.48 + 10;
  }

  function pixelRatio() {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    const fit = Math.sqrt(budget.pixels / (width * height));
    const cap = Math.min(window.devicePixelRatio || 1, budget.cap);
    return Math.max(0.85, Math.min(cap, Math.max(1, fit)) * quality);
  }

  function resize() {
    if (disposed || !renderer) return;
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    renderer.setPixelRatio(pixelRatio());
    renderer.setSize(width, height, false);
    if (camera) {
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }
  }

  function adaptQuality(dt) {
    if (!isFinite(dt) || dt <= 0) return;
    if (dt > 0.04) {
      slowFrames += 1;
      const floor = mobile ? 0.6 : 0.55;
      if (slowFrames > (mobile ? 18 : 45) && quality > floor) {
        quality = Math.max(floor, quality - (mobile ? 0.08 : 0.12));
        slowFrames = 0;
        resize();
      }
    } else if (slowFrames > 0) {
      slowFrames -= 1;
    }
  }

  function disposeScene() {
    if (!scene) return;
    scene.traverse(object => {
      object.geometry?.dispose();
      if (object.material) {
        for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
          for (const value of Object.values(material)) {
            if (value?.isTexture && !value.userData?.persistent) value.dispose();
          }
          material.dispose();
        }
      }
    });
    scene.environment?.dispose?.();
    scene = null;
    carSlots = [];
    weaponVisuals = null;
    raceSky = null;
    sunLight = null;
  }

  function buildScene(track) {
    buildId += 1;
    disposeScene();
    currentTrack = track;
    trackPointFn = (distance, offset = 0) => trackPoint(distance, offset, track);
    const terrainMaps = getTerrainMaps();

    scene = new THREE.Scene();
    scene.background = new THREE.Color(track.sky);
    scene.fog = new THREE.Fog(track.sky, budget.fogNear, budget.fogFar);
    camera = new THREE.PerspectiveCamera(host.clientWidth < host.clientHeight ? 78 : 65, Math.max(0.1, host.clientWidth / Math.max(1, host.clientHeight)), 0.1, budget.far);
    // Phones use plain lit materials, so the reflection probe is not needed.
    if (!mobile) scene.environment = createCarReflectionEnvironment();
    raceSky = createRaceSky(scene, track.theme, SUN_OFFSET.clone().normalize(), mobile);
    scene.add(new THREE.HemisphereLight(0xe1f5ff, 0x485c32, 1.15));
    sunLight = new THREE.DirectionalLight(0xffeccd, 2);
    sunLight.castShadow = !mobile;
    if (!mobile) {
      sunLight.shadow.mapSize.set(1024, 1024);
      const span = 80;
      const shadowCamera = sunLight.shadow.camera;
      shadowCamera.left = -span;
      shadowCamera.right = span;
      shadowCamera.top = span;
      shadowCamera.bottom = -span;
      shadowCamera.near = 20;
      shadowCamera.far = 620;
      shadowCamera.updateProjectionMatrix();
      sunLight.shadow.bias = -0.0006;
      sunLight.shadow.normalBias = 0.05;
    }
    scene.add(sunLight, sunLight.target);

    const materials = new Map();
    function mat(color) {
      if (!materials.has(color)) materials.set(color, mobile
        ? new THREE.MeshLambertMaterial({color})
        : new THREE.MeshStandardMaterial({color, roughness: 0.75}));
      return materials.get(color);
    }
    function box(x, y, z, w, h, d, color) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color));
      mesh.position.set(x, y, z);
      mesh.castShadow = !mobile;
      mesh.receiveShadow = !mobile;
      scene.add(mesh);
      return mesh;
    }

    const terrain = createRaceTerrain(scene, terrainMaps, {
      trackPoint: trackPointFn,
      length: TRACK_LENGTH,
      theme: track.theme,
      smooth: true,
      terrainStep: budget.terrainStep,
      forestStep: budget.forestStep,
      bushes: budget.bushes,
      maxTexture: budget.maxTexture,
      lite: mobile,
    });
    createRaceDock(scene, terrain.userData.height);
    createRaceBridges(scene, {
      trackPoint: trackPointFn,
      length: TRACK_LENGTH,
      height: terrain.userData.height,
      maps: terrainMaps,
      theme: track.theme,
      segments: budget.bridgeSegments,
      lite: mobile,
    });
    if (track.tunnels) {
      for (let d = TRACK_LENGTH * 0.3; d < TRACK_LENGTH * 0.48; d += 6) {
        const p = trackPointFn(d);
        const roof = box(p.x, p.y + 10, p.z, 34, 2, 6.5, 0x596778);
        roof.rotation.y = p.yaw;
        for (const o of [-17, 17]) {
          const side = trackPointFn(d, o);
          const wall = box(side.x, side.y + 5, side.z, 2, 12, 6.5, 0x596778);
          wall.rotation.y = side.yaw;
        }
        if (Math.round(d / 6) % 4 === 0) {
          const light = box(p.x, p.y + 8.8, p.z, 26, 0.15, 0.5, 0x99ffee);
          light.rotation.y = p.yaw;
        }
      }
    }

    const sea = new THREE.Mesh(
      new THREE.PlaneGeometry(6000, 6000),
      mat(track.theme === 'space' ? 0x06091e : 0x268eaf),
    );
    sea.position.set(0, 72, 0);
    sea.rotation.x = -Math.PI / 2;
    scene.add(sea);

    createRaceRoad(scene, {
      trackPoint: trackPointFn,
      length: TRACK_LENGTH,
      color: track.road,
      theme: track.theme,
      rampHeight,
      segments: budget.segments,
      lite: mobile,
    });

    const arrowGeometry = new THREE.BufferGeometry();
    arrowGeometry.setAttribute('position', new THREE.Float32BufferAttribute([
      0, 0, 3, -1.8, 0, 0.5, 1.8, 0, 0.5,
      -0.65, 0, 0.5, -0.65, 0, -2, 0.65, 0, -2,
      -0.65, 0, 0.5, 0.65, 0, -2, 0.65, 0, 0.5,
    ], 3));
    const arrowMaterial = new THREE.MeshBasicMaterial({color: 0xfff0c2, side: THREE.DoubleSide, transparent: true, opacity: 0.6, depthWrite: false});
    for (let d = 40; d < TRACK_LENGTH; d += 65) {
      const p = trackPointFn(d);
      const arrow = new THREE.Mesh(arrowGeometry, arrowMaterial);
      arrow.scale.setScalar(0.8);
      arrow.position.set(p.x, p.y + 0.12, p.z);
      arrow.rotation.y = p.yaw;
      scene.add(arrow);
    }
    for (const start of [180, 640, 1080]) {
      for (let d = start; d < start + 24; d += 1) {
        const p = trackPointFn(d);
        const ramp = box(p.x, p.y + rampHeight(d) / 2 + 0.03, p.z, 1.2, Math.max(0.1, rampHeight(d)), 29, 0xe9a335);
        ramp.rotation.y = p.yaw - Math.PI / 2;
      }
    }
    // Finish gantry and checkerboard across all three lanes.
    const finish = trackPointFn(0);
    for (const offset of [-16.5, 16.5]) {
      const post = trackPointFn(0, offset);
      box(post.x, post.y + 9, post.z, 1, 18, 1, 0xe9e6d9);
    }
    const gantry = box(finish.x, finish.y + 18, finish.z, 34, 3, 1, 0x162b35);
    gantry.rotation.y = finish.yaw;
    for (let offset = -15; offset < 15; offset += 2) {
      for (let along = 0; along < 4; along += 2) {
        const p = trackPointFn(along, offset + 1);
        const tile = box(p.x, p.y + 0.08, p.z, 2, 0.08, 2, (Math.round((offset + 15) / 2) + Math.round(along / 2)) % 2 ? 0xffffff : 0x111111);
        tile.rotation.y = finish.yaw;
      }
    }
    // Pit deck beside the starting grid, like JesseWorld.
    const pit = trackPointFn(-12, -25);
    box(pit.x, pit.y - 1.5, pit.z, 10, 4, 10, 0x999e9b);

    // Soft blob shadows under every car.
    const blobGeometry = new THREE.PlaneGeometry(3.1, 5.6).rotateX(-Math.PI / 2);
    const blobMaterial = new THREE.MeshBasicMaterial({map: contactShadowTexture(), transparent: true, depthWrite: false, opacity: 0.55});
    carSlots = Array.from({length: 8}, (_, index) => {
      const root = new THREE.Group();
      root.visible = false;
      scene.add(root);
      const blob = new THREE.Mesh(blobGeometry, blobMaterial);
      blob.name = 'Car contact shadow';
      blob.renderOrder = 2;
      blob.frustumCulled = false;
      blob.visible = false;
      scene.add(blob);
      slotViews[index].root = root;
      return {root, blob, visualKey: null, typeId: null, wheels: [], steerFront: []};
    });
    library = new Map();
    for (const type of RACE_CARS) {
      const model = createRaceCarModel(type);
      library.set(type.id, mobile ? simplifyMaterials(model) : model);
    }
    weaponVisuals = createRaceWeaponVisuals(scene, trackPointFn, TRACK_LENGTH);

    lastCars = [];
    applyCars(lastCars, currentSeat);
    placed = false;
    tunnelView = 0;
    resize();

    const thisBuild = buildId;
    getCarLibrary(budget.maxTexture, mobile).then(templates => {
      if (disposed || thisBuild !== buildId || !scene) return;
      if (!templates.size) return;
      for (const [id, model] of templates) library.set(id, model);
      for (const slot of carSlots) slot.visualKey = null;
      applyCars(lastCars, currentSeat);
    }).catch(() => {});
  }

  function applySlot(slot, typeId, isPlayer) {
    const key = `${typeId}:${isPlayer ? 1 : 0}`;
    if (slot.visualKey === key) return;
    slot.visualKey = key;
    slot.typeId = typeId;
    slot.root.clear();
    const template = library.get(typeId) || library.get(RACE_CARS[0].id);
    slot.wheels = [];
    slot.steerFront = [];
    if (template) {
      const model = template.clone(true);
      model.traverse(part => {
        if (part.isMesh) part.castShadow = !mobile;
        // Find the moving parts once, so a frame does not search the model tree.
        if (part.name === 'rolling-wheel') slot.wheels.push(part);
        if (part.name.startsWith('steer-front-')) slot.steerFront.push(part);
      });
      slot.root.add(model);
    }
    if (isPlayer) {
      const marker = new THREE.Mesh(markerGeometry, markerMaterial);
      marker.rotation.z = Math.PI;
      marker.position.y = 4;
      slot.root.add(marker);
    }
  }

  function applyCars(cars, seat) {
    if (!scene || !carSlots.length) return;
    const safeCars = Array.isArray(cars) ? cars : [];
    lastCars = safeCars;
    currentSeat = Number.isInteger(seat) ? seat : 0;
    for (let i = 0; i < carSlots.length; i++) {
      const slot = carSlots[i];
      const car = safeCars[i];
      if (!car) {
        slot.root.visible = false;
        slot.blob.visible = false;
        continue;
      }
      applySlot(slot, raceCarType(car.car).id, i === currentSeat);
    }
  }

  const canvas = renderer.domElement;
  const lostHandler = event => {
    event.preventDefault();
    console.warn('Race view graphics context lost');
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

  const api = {
    setTrack(id) {
      if (disposed) return;
      const track = raceTrack(id);
      if (currentTrack && currentTrack.id === track.id) return;
      buildScene(track);
    },
    setCars(cars, seat = 0) {
      applyCars(cars, seat);
    },
    isLost() {
      return contextLost;
    },
    update(dt, cars, seat, showRace) {
      if (disposed || contextLost || !scene || !camera) return;
      try {
        if (!showRace || !cars?.length) {
          renderer.render(scene, camera);
          return;
        }
        adaptQuality(dt);
        const safeDt = Math.min(Math.max(dt, 0), 0.1);
        time += safeDt;
        applyCars(cars, seat);
        const player = cars[seat] || cars[0];
        for (let i = 0; i < carSlots.length; i++) {
          const slot = carSlots[i];
          const car = cars[i];
          const viewCar = slotViews[i];
          if (!car) {
            slot.root.visible = false;
            slot.blob.visible = false;
            viewCar.weapon = null;
            viewCar.ammo = 0;
            viewCar.projectiles = [];
            viewCar.falling = 1;
            viewCar.boosting = false;
            continue;
          }
          Object.assign(viewCar, car, {
            root: slot.root,
            seed: car.seed ?? i,
            offset: car.offset || 0,
            distance: car.distance || 0,
            height: Math.max(0, car.height || 0),
            projectiles: car.projectiles || [],
            boosting: Boolean(car.boosting),
            falling: car.falling || 0,
          });
          const p = trackPointFn(car.distance || 0, car.offset || 0);
          const height = Math.max(0, car.height || 0);
          const crown = Math.max(0, 0.09 * (1 - ((car.offset || 0) / 15) ** 2));
          tempTarget.set(p.x, p.y + height + (height > 0.05 ? 0 : crown), p.z);
          if (slot.root.position.lengthSq() > 0) {
            slot.root.position.lerp(tempTarget, 1 - Math.exp(-safeDt * 22));
          } else {
            slot.root.position.copy(tempTarget);
          }
          slot.root.rotation.set(0, p.yaw - (car.side || 0) * 0.025 + (car.spinTime > 0 ? car.spinTime * Math.PI * 10 : 0), car.roll || 0);
          for (const part of slot.wheels) part.rotation.x += (car.speed || 0) * safeDt / 0.43;
          for (const part of slot.steerFront) part.rotation.y = -(car.side || 0) * 0.018;
          slot.root.visible = !car.protection || Math.floor(time * 10) % 2 === 0;
          slot.blob.visible = !(car.falling > 0);
          slot.blob.position.set(p.x, p.y + crown + 0.05, p.z);
          slot.blob.rotation.y = p.yaw;
        }

        const p = trackPointFn(player.distance || 0, player.offset || 0);
        const wantTunnel = tunnelNear(player.distance || 0) || tunnelNear((player.distance || 0) - 22) ? 1 : 0;
        tunnelView += (wantTunnel - tunnelView) * (1 - Math.exp(-safeDt * 4));
        const ahead = trackPointFn((player.distance || 0) + 15, player.offset || 0);
        const behind = trackPointFn((player.distance || 0) - (22 - 10 * tunnelView), player.offset || 0);
        cameraPosition.set(
          behind.x,
          p.y + (11 - 6.2 * tunnelView) + Math.max(0, player.height || 0) * 0.45,
          behind.z,
        );
        if (!placed) {
          camera.position.copy(cameraPosition);
          placed = true;
        } else {
          camera.position.lerp(cameraPosition, 1 - Math.exp(-safeDt * 7));
        }
        lookAt.set(
          ahead.x,
          p.y + 2 + Math.max(0, player.height || 0) * 0.5 - 1.2 * tunnelView,
          ahead.z,
        );
        camera.lookAt(lookAt);
        if (sunLight) {
          sunLight.target.position.set(p.x, p.y, p.z);
          sunLight.position.set(p.x + SUN_OFFSET.x, p.y + SUN_OFFSET.y, p.z + SUN_OFFSET.z);
        }
        raceSky?.update(camera, time);
        weaponVisuals?.update(slotViews, time);
        renderer.render(scene, camera);
      } catch (error) {
        console.error('Race view update failed:', error);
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
      disposeScene();
      renderer.dispose();
      renderer.forceContextLoss?.();
      container.remove();
    },
  };
  return api;
}
