// Draws one small picture of each race car from its 3D model for the garage.
// One WebGL context is used for all four pictures, then released, so a phone
// does not keep four extra graphics contexts open.
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {CAR_MODEL_FILES, RACE_CARS} from './tracks.js';

let cached = null;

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

async function drawPreviews() {
  const urls = {};
  const mobile = typeof matchMedia === 'function' && (matchMedia('(pointer: coarse)').matches || Math.min(window.innerWidth, window.innerHeight) < 760);
  const width = mobile ? 176 : 224;
  const height = Math.round(width * 0.62);
  let renderer;
  let canvas;
  try {
    canvas = document.createElement('canvas');
    renderer = new THREE.WebGLRenderer({canvas, antialias: !mobile, alpha: false, preserveDrawingBuffer: true});
  } catch {
    return urls;
  }
  try {
    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0e1a2e);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x4a5a6a, 1.5));
    const sun = new THREE.DirectionalLight(0xffffff, 2.2);
    sun.position.set(3, 5, 4);
    scene.add(sun);
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 2.1, 7.6);
    camera.lookAt(0, 0.85, 0);
    const loader = new GLTFLoader();
    for (const car of RACE_CARS) {
      const file = CAR_MODEL_FILES[car.id];
      if (!file) continue;
      let root = null;
      try {
        const gltf = await loader.loadAsync(file);
        root = gltf.scene;
        root.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(root);
        const size = box.getSize(new THREE.Vector3());
        const longest = Math.max(size.x, size.y, size.z) || 1;
        root.scale.setScalar(4.4 / longest);
        root.updateMatrixWorld(true);
        const scaled = new THREE.Box3().setFromObject(root);
        const center = scaled.getCenter(new THREE.Vector3());
        root.position.x -= center.x;
        root.position.z -= center.z;
        root.position.y -= scaled.min.y;
        root.rotation.y = -0.55;
        scene.add(root);
        renderer.render(scene, camera);
        urls[car.id] = canvas.toDataURL('image/jpeg', 0.82);
        scene.remove(root);
      } catch {
        // The garage keeps the coloured placeholder when a model cannot load.
      } finally {
        if (root) disposeObject(root);
      }
    }
  } catch {
    // Return whatever pictures were drawn before the error.
  } finally {
    renderer.dispose();
    renderer.forceContextLoss?.();
  }
  return urls;
}

export function renderCarPreviews() {
  if (!cached) cached = drawPreviews();
  return cached;
}
