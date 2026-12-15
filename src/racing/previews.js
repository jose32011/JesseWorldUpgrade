// Draws the garage car pictures with the same race car models that appear on
// the track: first the built-in JesseWorld models, then the downloaded GLB
// bodies when they are ready. One small WebGL context is used and released.
import * as THREE from 'three';
import {RACE_CARS} from './tracks.js';
import {createRaceCarModel, createCarReflectionEnvironment, renderRaceCarPreviews} from './car-models.js';
import {buildRaceCarLibrary} from './car-assets.js';

let cached = null;

function isPhone() {
  if (typeof window === 'undefined') return false;
  const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  return coarse || Math.min(window.innerWidth || 1024, window.innerHeight || 768) < 760;
}

async function drawPreviews() {
  const urls = {};
  const mobile = isPhone();
  const width = mobile ? 176 : 256;
  const height = Math.round(width * 0.5625);
  let renderer;
  let canvas;
  try {
    canvas = document.createElement('canvas');
    renderer = new THREE.WebGLRenderer({canvas, antialias: false, alpha: false, preserveDrawingBuffer: true});
  } catch {
    return urls;
  }
  try {
    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    const library = new Map();
    for (const type of RACE_CARS) library.set(type.id, createRaceCarModel(type));
    try {
      const downloaded = await buildRaceCarLibrary(undefined, mobile ? 256 : 0);
      for (const [id, model] of downloaded) library.set(id, model);
    } catch {
      // Built-in models still draw good pictures.
    }
    const environment = createCarReflectionEnvironment();
    const previews = renderRaceCarPreviews(renderer, library, environment, width);
    for (const [id, url] of Object.entries(previews)) urls[id] = url;
  } catch {
    // The garage keeps the coloured placeholders when previews fail.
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
