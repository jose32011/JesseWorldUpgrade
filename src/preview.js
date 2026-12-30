import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {clone as cloneSkinned} from 'three/examples/jsm/utils/SkeletonUtils.js';
import {isPhone, simplifyMaterials} from './mobile-graphics.js';
import {buildHorizonRig} from './horizon-rig.js';

// The lobby shows the real JesseWorld rigs, not a drawing: the same GLB files
// the game uses. Hair and cap follow the head bone of the modular charcoal rig.
const MODEL_URL = {
  charcoal: '/models/characters/dark-hoodie-avatar-playable.glb',
  trail: '/models/characters/red-trail-adventurer-motion.glb',
};
const MODEL_HEIGHT = 1.7;
const TARGET_HEIGHT = {charcoal: 2.05, trail: 1.8, horizon: 2.05};

const HEAD_PARTS = {
  curly: {file: 'adventurer-short-curly-hair', kind: 'hair', fit: 1.14, lift: 0.21, forward: 0},
  swept: {file: 'adventurer-side-swept-hair', position: [0, 1.65, -0.015], scale: [0.148, 0.106, 0.139]},
  red: {file: 'adventurer-red-cap', position: [0, 1.7, -0.041], scale: [0.395, 0.423, 0.402], yaw: Math.PI},
};

const TINT_BONES = {
  top: ['Spine', 'Spine01', 'Spine02', 'LeftShoulder', 'RightShoulder', 'LeftArm', 'RightArm'],
  bottom: ['Hips', 'LeftUpLeg', 'RightUpLeg', 'LeftLeg', 'RightLeg'],
};
const WHITE = '#ffffff';

const sources = new Map();
function loadModel(id) {
  const url = MODEL_URL[id] || MODEL_URL.charcoal;
  if (!sources.has(url)) {
    sources.set(url, new GLTFLoader().loadAsync(url).catch(error => {
      sources.delete(url);
      throw error;
    }));
  }
  return sources.get(url);
}

const partSources = new Map();
function loadPart(file) {
  if (!partSources.has(file)) {
    partSources.set(file, new GLTFLoader().loadAsync(`/models/characters/${file}.glb`)
      .then(gltf => gltf.scene)
      .catch(error => {
        partSources.delete(file);
        throw error;
      }));
  }
  return partSources.get(file);
}

// The skull the Head bone actually drives, in model space.
function measureHead(body) {
  const box = new THREE.Box3(), point = new THREE.Vector3();
  body.traverse(object => {
    if (!object.isSkinnedMesh) return;
    const {position, skinIndex, skinWeight} = object.geometry.attributes;
    if (!position || !skinIndex || !skinWeight) return;
    const names = object.skeleton.bones.map(bone => bone.name);
    for (let i = 0; i < position.count; i++) {
      let weight = 0;
      for (let k = 0; k < 4; k++) if (names[skinIndex.getComponent(i, k)] === 'Head') weight += skinWeight.getComponent(i, k);
      if (weight > 0.5) box.expandByPoint(point.fromBufferAttribute(position, i));
    }
  });
  return box.isEmpty() ? null : box;
}

function fitHeadPart(part, config, head) {
  const box = new THREE.Box3().setFromObject(part);
  const size = box.getSize(new THREE.Vector3()), centre = box.getCenter(new THREE.Vector3());
  const headSize = head.getSize(new THREE.Vector3()), headCentre = head.getCenter(new THREE.Vector3());
  const scale = (config.kind === 'cap' ? headSize.x * config.fit / size.x : headSize.y * config.fit / size.y);
  part.scale.setScalar(scale);
  part.position.set(
    headCentre.x - centre.x * scale,
    config.kind === 'cap' ? head.max.y + config.top - box.max.y * scale : headCentre.y + headSize.y * config.lift - centre.y * scale,
    (config.kind === 'cap' ? headCentre.z + headSize.z * config.back : headCentre.z + headSize.z * config.forward) - centre.z * scale,
  );
}

// A multiply tint keeps the baked folds and stitching and leaves skin alone.
function tintOutfit(body, look) {
  const top = new THREE.Color(look.outfitTop || WHITE), bottom = new THREE.Color(look.outfitBottom || WHITE);
  const wantsTop = Boolean(look.outfitTop) && look.outfitTop !== WHITE;
  const wantsBottom = Boolean(look.outfitBottom) && look.outfitBottom !== WHITE;
  if (!wantsTop && !wantsBottom) return () => {};
  for (const colour of [top, bottom]) colour.multiplyScalar(1 / Math.max(colour.r, colour.g, colour.b, 0.001));
  const owned = [], upper = new Set(TINT_BONES.top), lower = new Set(TINT_BONES.bottom);
  const bare = new Set(['LeftHand', 'RightHand', 'Head', 'head_end', 'headfront', 'neck']);
  const smooth = THREE.MathUtils.smoothstep;
  body.traverse(object => {
    if (!object.isSkinnedMesh) return;
    const source = object.geometry, {position, skinIndex, skinWeight} = source.attributes;
    if (!position || !skinIndex || !skinWeight) return;
    const names = object.skeleton.bones.map(bone => bone.name), values = new Float32Array(position.count * 3);
    for (let i = 0; i < position.count; i++) {
      const front = position.getZ(i) > -0.02;
      let up = 0, down = 0, skin = 0;
      for (let k = 0; k < 4; k++) {
        const weight = skinWeight.getComponent(i, k), name = names[skinIndex.getComponent(i, k)];
        if (weight <= 0) continue;
        if (upper.has(name)) up += weight;
        else if (lower.has(name)) down += weight;
        else if (bare.has(name) && (front || name === 'LeftHand' || name === 'RightHand')) skin += weight;
      }
      const x = Math.abs(position.getX(i)), y = position.getY(i), z = position.getZ(i);
      const total = up + down, cloth = Math.max(0, 1 - skin);
      const hem = smooth(y, 0.918, 0.942);
      const waist = 1 - smooth(x, 0.18, 0.225);
      const torso = waist * (1 - smooth(y, 1.31, 1.38));
      const bareThroat = front ? (1 - smooth(x, 0.056, 0.08)) * smooth(z, -0.012, 0.016) * smooth(y, 1.369, 1.391) : 0;
      const bareNape = (1 - smooth(x, 0.065, 0.096)) * smooth(z, -0.123, -0.082) * smooth(y, 1.41, 1.443);
      const beyondCuff = smooth(x + Math.max(0, 1.091 - y) * 0.65, 0.326, 0.348);
      let upperCoverage = (total > 0 ? up / total : 0) * cloth;
      upperCoverage = (upperCoverage * (1 - torso) + hem * torso) * (1 - Math.max(bareThroat, bareNape)) * (1 - beyondCuff);
      const lowerCoverage = smooth(down, 0.25, 0.85) * (1 - hem) * (1 - upperCoverage);
      values[i * 3] = 1 + (top.r - 1) * upperCoverage + (bottom.r - 1) * lowerCoverage;
      values[i * 3 + 1] = 1 + (top.g - 1) * upperCoverage + (bottom.g - 1) * lowerCoverage;
      values[i * 3 + 2] = 1 + (top.b - 1) * upperCoverage + (bottom.b - 1) * lowerCoverage;
    }
    const geometry = source.clone();
    geometry.setAttribute('color', new THREE.BufferAttribute(values, 3));
    const material = object.material.clone();
    material.vertexColors = true;
    object.geometry = geometry;
    object.material = material;
    owned.push(geometry, material);
  });
  return () => { for (const item of owned) item.dispose?.(); };
}

export function createCharacterPreview(container, {onReady = () => {}, onError = () => {}} = {}) {
  const mobile = isPhone();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  const renderer = new THREE.WebGLRenderer({antialias: !mobile, alpha: true, powerPreference: 'high-performance'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.append(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x6f8d5f, 2.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.7);
  key.position.set(2.4, 5, 3.4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffe6b0, 1.5);
  rim.position.set(-3, 2.4, -2.6);
  scene.add(rim);

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.6, 48),
    new THREE.MeshBasicMaterial({color: 0x1f1b16, transparent: true, opacity: 0.16, depthWrite: false}),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.004;
  scene.add(shadow);

  let holder = null, mixer = null, horizon = null, alive = true, token = 0, undo = [];
  const clock = new THREE.Clock();

  function resize() {
    const width = Math.max(120, container.clientWidth || 320);
    const height = Math.max(120, container.clientHeight || 400);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function frame(height) {
    const target = height * 0.52;
    camera.position.set(height * 0.11, height * 0.56, height * 2.02);
    camera.lookAt(0, target, 0);
    shadow.scale.setScalar(Math.max(0.75, height * 0.42));
  }

  function clear() {
    mixer?.stopAllAction();
    mixer = null;
    for (const fn of undo) fn();
    undo = [];
    if (holder) scene.remove(holder);
    holder = null;
    horizon = null;
    resize();
    frame(TARGET_HEIGHT.charcoal);
  }

  async function show(look) {
    const build = ++token;
    clear();
    if (look.avatar === 'horizon') {
      // The Horizon trainer is built from the selected outfit, hat and colours,
      // the same way the game builds the player model.
      const height = TARGET_HEIGHT.horizon;
      const built = buildHorizonRig(look.horizonStyle || {}, height);
      if (mobile) simplifyMaterials(built.root);
      horizon = built.rig;
      holder = new THREE.Group();
      holder.userData.height = 'horizon';
      holder.add(built.root);
      scene.add(holder);
      resize();
      frame(height);
      renderer.render(scene, camera);
      onReady(look);
      return;
    }
    try {
      const [gltf, hair, cap] = await Promise.all([
        loadModel(look.avatar),
        look.avatar === 'charcoal' && look.avatarHair !== 'none' ? loadPart(HEAD_PARTS[look.avatarHair].file).catch(() => null) : null,
        look.avatar === 'charcoal' && look.avatarCap === 'red' ? loadPart(HEAD_PARTS.red.file).catch(() => null) : null,
      ]);
      if (!alive || build !== token) return;

      const height = TARGET_HEIGHT[look.avatar] || TARGET_HEIGHT.charcoal;
      // The GLB faces +Z, which is toward this stage camera.
      const rig = new THREE.Group();
      rig.scale.setScalar(height / MODEL_HEIGHT);

      const body = cloneSkinned(gltf.scene);
      body.traverse(object => {
        if (!object.isMesh && !object.isSkinnedMesh) return;
        object.frustumCulled = false;
      });
      rig.add(body);

      if (look.avatar === 'charcoal') {
        const headBone = body.getObjectByName('Head');
        if (headBone) {
          const headMount = new THREE.Group();
          rig.add(headMount);
          headBone.attach(headMount);
          const head = measureHead(body);
          const chosen = [];
          if (look.avatarHair !== 'none' && hair) chosen.push([hair, HEAD_PARTS[look.avatarHair]]);
          if (look.avatarCap === 'red' && cap) chosen.push([cap, HEAD_PARTS.red]);
          for (const [source, config] of chosen) {
            const part = source.clone(true);
            part.rotation.y = config.yaw || 0;
            if (config.position) {
              part.position.set(...config.position);
              part.scale.set(...config.scale);
            } else if (head) fitHeadPart(part, config, head);
            headMount.add(part);
          }
        }
      }

      undo.push(tintOutfit(body, look));
      // Phones use plain lit materials for the character and its outfit.
      if (mobile) simplifyMaterials(rig);

      mixer = new THREE.AnimationMixer(body);
      const clip = gltf.animations.find(item => /idle/i.test(item.name)) || gltf.animations[0];
      if (clip) mixer.clipAction(clip).play();

      // The model's soles sit at its own origin after the rig scale, so the
      // stage floor stays at y = 0 and the camera framing is predictable.
      holder = new THREE.Group();
      holder.add(rig);
      scene.add(holder);
      resize();
      frame(height);
      renderer.render(scene, camera);
      onReady(look);
    } catch (error) {
      if (build === token) onError(error);
    }
  }

  const observer = new ResizeObserver(() => {
    resize();
    if (holder) frame(TARGET_HEIGHT[holder.userData.height] || TARGET_HEIGHT.charcoal);
  });
  observer.observe(container);
  resize();
  frame(TARGET_HEIGHT.charcoal);

  // Phones draw the small preview at about 30 frames a second and skip it
  // while the tab is hidden, which saves battery and keeps the page smooth.
  let lastRender = 0;
  renderer.setAnimationLoop(now => {
    if (document.hidden) return;
    if (mobile && now - lastRender < 32) return;
    lastRender = now;
    const delta = Math.min(clock.getDelta(), mobile ? 0.1 : 0.05);
    mixer?.update(delta);
    if (horizon) {
      const t = clock.elapsedTime, r = horizon;
      r.hips.position.y = r.baseHipY + Math.sin(t * 1.6) * 0.008;
      r.chest.rotation.x = Math.sin(t * 0.9) * 0.02;
      r.headGroup.rotation.y = Math.sin(t * 0.55) * 0.2;
      r.headGroup.rotation.x = Math.sin(t * 0.8) * 0.028;
      r.armL.shoulder.rotation.z = 0.07 + Math.sin(t * 1.1) * 0.025;
      r.armR.shoulder.rotation.z = -0.07 - Math.sin(t * 1.1) * 0.025;
      r.armL.shoulder.rotation.x = Math.sin(t * 0.9) * 0.045;
      r.armR.shoulder.rotation.x = -Math.sin(t * 0.9) * 0.045;
    }
    renderer.render(scene, camera);
  });

  return {
    show,
    dispose() {
      alive = false;
      observer.disconnect();
      renderer.setAnimationLoop(null);
      clear();
      shadow.geometry.dispose();
      shadow.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
