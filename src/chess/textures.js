import * as THREE from 'three';

// Chess needs no image files: the marble and wood grain are painted on a canvas
// once and reused as textures.

function rgba(hex, alpha) {
  const value = hex.replace('#', '');
  const full = value.length === 3 ? value.split('').map((c) => c + c).join('') : value;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function finish(canvas, repeat) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeat, repeat);
  texture.anisotropy = 8;
  return texture;
}

// Soft cloudy stone with thin veins. Used for the light squares and white pieces.
export function marbleTexture({ base = '#f4ecd9', vein = '#c8b696', shade = '#a89372', size = 256, repeat = 1, strength = 1 } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 24; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = size * (0.08 + Math.random() * 0.24);
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
    gradient.addColorStop(0, rgba(shade, (0.08 + Math.random() * 0.14) * strength));
    gradient.addColorStop(1, rgba(shade, 0));
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.lineCap = 'round';
  for (let i = 0; i < 10; i++) {
    ctx.strokeStyle = rgba(vein, (0.16 + Math.random() * 0.22) * strength);
    ctx.lineWidth = size * (0.003 + Math.random() * 0.008) * (0.6 + strength * 0.5);
    ctx.beginPath();
    let x = Math.random() * size;
    let y = Math.random() * size;
    ctx.moveTo(x, y);
    for (let step = 0; step < 5; step++) {
      x += size * (0.08 + Math.random() * 0.16);
      y += size * (Math.random() - 0.5) * 0.3;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  return finish(canvas, repeat);
}

// Dark walnut grain for the dark squares.
export function woodTexture({ base = '#4b3524', dark = '#2c1c12', light = '#6d4c31', size = 256, repeat = 1, strength = 1 } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 170; i++) {
    const y = Math.random() * size;
    const width = size * (0.001 + Math.random() * 0.007);
    ctx.strokeStyle = rgba(Math.random() > 0.45 ? dark : light, (0.12 + Math.random() * 0.34) * strength);
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(0, y);
    let wave = y;
    for (let x = 0; x <= size; x += size / 6) {
      wave += (Math.random() - 0.5) * size * 0.02;
      ctx.lineTo(x, wave);
    }
    ctx.stroke();
  }

  // A few knots for a less flat look.
  for (let i = 0; i < 3; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = size * (0.03 + Math.random() * 0.05);
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
    gradient.addColorStop(0, rgba(dark, 0.55 * strength));
    gradient.addColorStop(1, rgba(dark, 0));
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return finish(canvas, repeat);
}
