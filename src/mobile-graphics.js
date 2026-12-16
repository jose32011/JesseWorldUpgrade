// Shared phone helpers for the 3D games.
// Phones use plain lit materials, a moderate pixel ratio and draw only when
// the view changes, so the games look sharp and stay smooth.
import * as THREE from 'three';

export function isPhone() {
  if (typeof window === 'undefined') return false;
  const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  return coarse || Math.min(window.innerWidth || 1024, window.innerHeight || 768) < 760;
}

const LAMBERT_KEYS = [
  'color', 'map', 'emissive', 'emissiveIntensity', 'emissiveMap',
  'transparent', 'opacity', 'side', 'alphaTest', 'vertexColors',
  'depthWrite', 'depthTest', 'blending', 'polygonOffset', 'polygonOffsetFactor',
  'polygonOffsetUnits', 'flatShading', 'fog', 'name',
];

// A cheap lit material with the same colours, photos and glow.
export function liteMaterialFrom(options = {}) {
  const plain = {};
  for (const key of LAMBERT_KEYS) {
    if (options[key] !== undefined) plain[key] = options[key];
  }
  return new THREE.MeshLambertMaterial(plain);
}

// Swap costly PBR paints on a model tree for plain lit ones. The baked livery
// and surface photos stay, so the model still looks the same.
export function simplifyMaterials(root) {
  const cache = new Map();
  const convert = material => {
    if (!material || material.isMeshLambertMaterial || material.isMeshBasicMaterial) return material;
    if (!material.isMeshStandardMaterial && !material.isMeshPhysicalMaterial) return material;
    if (cache.has(material)) return cache.get(material);
    const plain = {};
    for (const key of LAMBERT_KEYS) {
      const value = material[key];
      if (value === undefined || value === null) continue;
      plain[key] = value?.isColor ? value.clone() : value;
    }
    const lite = new THREE.MeshLambertMaterial(plain);
    cache.set(material, lite);
    return lite;
  };
  root.traverse(part => {
    if (!part.isMesh || !part.material) return;
    part.material = Array.isArray(part.material) ? part.material.map(convert) : convert(part.material);
  });
  return root;
}
