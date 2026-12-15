import * as THREE from "three";
import {SWEET_BLOCKS} from "./blocks.js";
const SWEET_TILES=Object.fromEntries(SWEET_BLOCKS.map((block,index)=>[block.id,35+index]));
import medievalWoodUrl from "../assets/snakes-ladders/medieval_wood.jpg";
import stoneTilesUrl from "../assets/snakes-ladders/stone_tiles.jpg";
import grassTopUrl from "../assets/textures/grass_top.jpg";
import dirtSurfaceUrl from "../assets/textures/dirt.jpg";
import stoneSurfaceUrl from "../assets/textures/stone.jpg";
import sandSurfaceUrl from "../assets/textures/sand.jpg";
import brickSurfaceUrl from "../assets/textures/brick.jpg";
import snowSurfaceUrl from "../assets/textures/snow.jpg";
import plasterSurfaceUrl from "../assets/textures/plaster.jpg";
import concreteSurfaceUrl from "../assets/textures/concrete.jpg";
import asphaltSurfaceUrl from "../assets/textures/asphalt.jpg";
import ivorySurfaceUrl from "../assets/textures/ivory.jpg";
import copperSurfaceUrl from "../assets/textures/copper.jpg";
import goldSurfaceUrl from "../assets/textures/gold.jpg";
import steelSurfaceUrl from "../assets/textures/steel.jpg";
import slateSurfaceUrl from "../assets/textures/slate.jpg";
import birchBarkUrl from "../assets/textures/birch_bark.jpg";
import moonstoneSurfaceUrl from "../assets/textures/moonstone.jpg";
import stardustSandUrl from "../assets/textures/stardust_sand.jpg";
import iceSurfaceUrl from "../assets/textures/ice.jpg";

// Padded terrain and sweet tiles share one material and draw call.
const CELL = 128,
  PAD = 8,
  SIZE = CELL - PAD * 2,
  WIDTH = CELL * 4,
  HEIGHT = CELL * 16;
const noise = (x, y, s = 0) => {
  const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453;
  return n - Math.floor(n);
};
const tint = (rgb, v) =>
  rgb.map((c) => Math.max(0, Math.min(255, Math.round(c * v))));
function soil(x, y) {
  const p = noise(x >> 2, y >> 2, 3);
  return tint(
    p > 0.9 ? [144, 132, 112] : [104, 80, 57],
    0.68 + p * 0.44 + noise(x, y) * 0.2,
  );
}
function grass(x, y) {
  return tint(
    [85, 126, 49],
    0.75 +
      noise(x >> 2, y >> 2, 1) * 0.36 +
      noise(x >> 4, y >> 4, 8) * 0.15 +
      noise(x, y) * 0.12,
  );
}
function texel(tile, x, y) {
  const fine = noise(x, y, 4),
    patch = noise(x >> 2, y >> 2, 5);
  let color,
    relief = 0.5,
    alpha = 255,
    roughness = 245;
  if (tile === 0) {
    color = grass(x, y);
    relief = 0.35 + patch * 0.4;
  }
  if (tile === 1) {
    const edge = 16 + Math.floor(noise(x >> 2, 0, 9) * 14);
    color =
      y < edge ? tint(grass(x, y), y > edge - 4 ? 0.64 : 0.86) : soil(x, y);
    relief = y < edge ? 0.7 : 0.3 + patch * 0.4;
  }
  if (tile === 2) {
    color = soil(x, y);
    relief = 0.3 + patch * 0.4;
  }
  if (tile === 3) {
    const vein = Math.abs(Math.sin(x * 0.13 + Math.sin(y * 0.09) * 2));
    color = tint(
      [126, 128, 123],
      0.72 +
        noise(x >> 3, y >> 3, 11) * 0.28 +
        patch * 0.15 +
        fine * 0.14 -
        (vein < 0.09 ? 0.23 : 0),
    );
    relief = vein < 0.09 ? 0.22 : 0.55 + patch * 0.17;
    roughness = 225;
  }
  if (tile === 4) {
    color = tint([210, 194, 139], 0.88 + patch * 0.13 + fine * 0.12);
    relief = 0.4 + fine * 0.2;
  }
  if (tile === 5) {
    // Long irregular grooves, broken bark plates, and small cracks.
    const grain = x + Math.sin(y * 0.08) * 1.7;
    const groove = Math.pow(
      Math.abs(Math.sin(grain * 0.32 + noise(x >> 3, y >> 4, 12) * 0.7)),
      10,
    );
    const plate = noise(x >> 3, y >> 4, 13),
      crack = y % 23 < 2 && plate > 0.55 ? 0.22 : 0;
    color = tint(
      [117, 86, 49],
      0.83 + plate * 0.34 + fine * 0.13 - groove * 0.48 - crack,
    );
    relief = 0.65 - groove * 0.45 - crack + fine * 0.1;
  }
  if (tile === 6) {
    const dx = x - SIZE / 2,
      dy = y - SIZE / 2,
      dist = Math.hypot(dx, dy);
    const ring = Math.sin(dist * 0.7 + Math.sin(Math.atan2(dy, dx) * 5) * 0.7);
    const bark = Math.max(Math.abs(dx), Math.abs(dy)) > SIZE * 0.44;
    color = bark
      ? tint([95, 69, 39], 0.8 + patch * 0.3)
      : tint([177, 143, 88], 0.88 + ring * 0.14 + fine * 0.09);
    relief = 0.5 + ring * 0.12;
  }
  if (tile === 7) {
    const cluster = noise(x >> 3, y >> 3, 7),
      vein = (x + y) % 13 < 2;
    color = tint(
      cluster > 0.7 ? [75, 121, 42] : [43, 91, 33],
      0.72 + patch * 0.43 + fine * 0.12 + (vein ? 0.09 : 0),
    );
    // A few larger gaps keep the canopy legible at a distance.
    alpha = noise(x >> 3, y >> 3, 15) < 0.07 ? 0 : 255;
    relief = 0.35 + cluster * 0.35;
    roughness = 240;
  }
  if (tile >= 8 && tile < 16) {
    const colors = [
      [192, 197, 196],
      [52, 61, 67],
      [64, 127, 155],
      [167, 93, 73],
      [223, 213, 183],
      [80, 156, 154],
      [215, 172, 80],
      [153, 158, 155],
    ];
    color = tint(colors[tile - 8], 0.92 + fine * 0.1);
    roughness = tile === 10 ? 90 : tile === 14 ? 135 : 235;
    if (tile === 11) {
      const seam = y % 28 < 3 || (x + (Math.floor(y / 28) % 2) * 28) % 56 < 3;
      if (seam) color = [114, 107, 93];
      relief = seam ? 0.25 : 0.6;
    }
    if (tile === 10) {
      const frame = x < 4 || y < 4 || x > SIZE - 5 || y > SIZE - 5;
      color = frame
        ? [52, 74, 82]
        : tint([64, 127, 155], 0.85 + (1 - y / SIZE) * 0.3);
      relief = 0.5;
    }
    if (tile === 15 && (x % 28 < 2 || y % 28 < 2)) {
      color = [106, 114, 115];
      relief = 0.3;
    }
  }
  if (tile === 16) {
    color = tint([226, 237, 242], 0.94 + fine * 0.06);
    relief = 0.45 + patch * 0.13;
    roughness = 245;
  }
  if (tile === 17) {
    const crack =
      Math.abs(Math.sin(x * 0.08 + y * 0.035 + Math.sin(y * 0.1))) < 0.045;
    color = tint(crack ? [191, 223, 235] : [130, 184, 207], 0.93 + fine * 0.07);
    relief = crack ? 0.3 : 0.55;
    roughness = 105;
  }
  if (tile === 18) {
    color = tint([33, 78, 62], 0.7 + patch * 0.45 + fine * 0.14);
    alpha = noise(x >> 3, y >> 3, 7) < 0.07 ? 0 : 255;
    relief = 0.3 + patch * 0.35;
  }
  if (tile === 19) {
    const snow = noise(x >> 3, y >> 3, 9) > 0.22;
    color = snow
      ? tint([225, 238, 242], 0.92 + fine * 0.08)
      : tint([33, 78, 62], 0.8 + patch * 0.3);
    alpha = noise(x >> 3, y >> 3, 7) < 0.07 ? 0 : 255;
    relief = 0.45 + patch * 0.15;
  }
  if (tile === 20) {
    color = tint([234, 237, 231], 0.96 + fine * 0.04);
    roughness = 225;
    relief = 0.5;
  }
  if (tile === 21) {
    const frame =
      x < 7 ||
      y < 6 ||
      x > SIZE - 8 ||
      y > SIZE - 7 ||
      Math.abs(x - SIZE / 2) < 3;
    color = frame
      ? tint([174, 179, 168], 0.9 + fine * 0.1)
      : tint([78, 115, 127], 0.75 + (1 - y / SIZE) * 0.35);
    roughness = frame ? 220 : 90;
  }
  if (tile === 22) {
    color = tint([52, 66, 72], 0.9 + fine * 0.1);
    roughness = 160;
    relief = 0.45 + patch * 0.08;
  }
  if (tile === 23) {
    const seam = y % 28 < 3 || (x + (Math.floor(y / 28) % 2) * 14) % 28 < 2;
    color = tint(
      seam ? [39, 47, 56] : [75, 88, 103],
      0.87 + patch * 0.16 + fine * 0.08,
    );
    relief = seam ? 0.3 : 0.6;
    roughness = 215;
  }
  if (tile === 24) {
    const scar =
      (y % 29 < 4 && noise(x >> 3, y >> 4, 44) > 0.36) ||
      noise(x >> 3, y >> 3, 71) > 0.88;
    color = tint(scar ? [59, 61, 55] : [219, 216, 197], 0.88 + fine * 0.16);
    relief = scar ? 0.35 : 0.6;
  }
  if (tile === 25) {
    const ring = Math.sin(Math.hypot(x - SIZE / 2, y - SIZE / 2) * 0.8);
    color = tint([202, 177, 125], 0.9 + ring * 0.1 + fine * 0.08);
    relief = 0.5 + ring * 0.12;
  }
  if (tile >= 26 && tile <= 28) {
    const cluster = noise(x >> 3, y >> 3, 7);
    color = tint(
      tile === 26
        ? [128, 159, 66]
        : tile === 27
          ? [222, 151, 177]
          : [75, 119, 58],
      0.76 + patch * 0.35 + fine * 0.12,
    );
    alpha = cluster < 0.075 ? 0 : 255;
    relief = 0.35 + cluster * 0.35;
  }
  if(tile>=29&&tile<35){const palette=[[142,130,179],[210,144,164],[117,223,218],[148,230,123],[185,107,70],[177,217,237]][tile-29];color=tint(palette,.78+patch*.22+fine*.16);relief=.35+patch*.3;roughness=tile===31?95:215;}
  if(tile>=35){
    const sweet=SWEET_BLOCKS[tile-35],hex=sweet.color.slice(1);
    const base=[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16));
    color=tint(base,.94+fine*.07);roughness=110;relief=.55;
    const seam=x%28<3||y%28<3;
    if(sweet.pattern==='chocolate'){color=tint(base,seam?.65:.93+Math.min(x%28,y%28,28-x%28,28-y%28)*.012);relief=seam?.2:.7;}
    if(sweet.pattern==='waffle'){color=tint(base,seam?.7:1);relief=seam?.25:.65;roughness=210;}
    if(sweet.pattern==='stripe'){color=(x+y)%32<13?[225,53,79]:[255,245,238];relief=.55;}
    if(sweet.pattern==='swirl'){
      const a=Math.atan2(y-SIZE/2,x-SIZE/2),r=Math.hypot(x-SIZE/2,y-SIZE/2);
      if(Math.sin(a*3+r*.16)>.35)color=[255,243,235];
    }
    if(sweet.pattern==='sprinkles'){
      const gx=Math.floor(x/12),gy=Math.floor(y/12),seed=noise(gx,gy,61);
      if(seed>.25&&x%12<3&&y%12<7)color=[[235,70,99],[81,189,220],[251,193,57],[139,99,214],[78,195,133]][Math.floor(seed*5)%5];
    }
    if(sweet.pattern==='pillow'){const edge=Math.min(x,y,SIZE-1-x,SIZE-1-y);color=tint(base,.88+Math.min(12,edge)*.01);roughness=220;}
    if(sweet.pattern==='caramel'){color=tint(base,.9+Math.sin(x*.08+Math.sin(y*.07))*.09+fine*.04);}
    if(sweet.pattern==='jelly'){color=tint(base,.85+Math.max(0,1-Math.hypot(x-30,y-28)/40)*.4);roughness=65;}
  }
  return { color, relief: Math.round(relief * 255), alpha, roughness };
}
export function createTerrainMaps() {
  const color = new Uint8Array(WIDTH * HEIGHT * 4),
    bump = new Uint8Array(color.length),
    rough = new Uint8Array(color.length),
    emission = new Uint8Array(color.length);
  for (let tile = 0; tile < 35+SWEET_BLOCKS.length; tile++)
    for (let row = 0; row < CELL; row++)
      for (let col = 0; col < CELL; col++) {
        const x = THREE.MathUtils.clamp(col - PAD, 0, SIZE - 1),
          y = SIZE - 1 - THREE.MathUtils.clamp(row - PAD, 0, SIZE - 1);
        const p = texel(tile, x, y),
          i =
            (((tile >> 2) * CELL + row) * WIDTH + (tile % 4) * CELL + col) * 4;
        color.set([...p.color, p.alpha], i);
        bump.set([p.relief, p.relief, p.relief, 255], i);
        rough.set([p.roughness, p.roughness, p.roughness, 255], i);
        const pane =
          tile === 21 &&
          x >= 7 &&
          y >= 6 &&
          x <= SIZE - 8 &&
          y <= SIZE - 7 &&
          Math.abs(x - SIZE / 2) >= 3;
        emission.set(pane ? [255, 192, 112, 255] : [0, 0, 0, 255], i);
      }
  function texture(data, srgb = false) {
    const t = new THREE.DataTexture(data, WIDTH, HEIGHT);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.magFilter = THREE.LinearFilter;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.generateMipmaps = true;
    t.needsUpdate = true;
    return t;
  }
  const map = texture(color, true),
    bumpMap = texture(bump),
    roughnessMap = texture(rough),
    emissiveMap = texture(emission, true);
  // Replace selected procedural tiles with small, downloaded CC0 surfaces.
  // The loader updates atlas texels in place, so chunks keep their shared material.
  const loadImage = (url) =>
    new Promise((resolve) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => resolve(null);
      image.src = url;
    });
  const readPixels = (image) => {
    const canvas = document.createElement("canvas");
    canvas.width = SIZE;
    canvas.height = SIZE;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(image, 0, 0, SIZE, SIZE);
    return ctx.getImageData(0, 0, SIZE, SIZE).data;
  };
  const samplePixels = (pixels, x, y) => {
    const src = ((SIZE - 1 - y) * SIZE + x) * 4;
    return [pixels[src], pixels[src + 1], pixels[src + 2]];
  };
  // Relief comes from the photo's own luminance, so a downloaded surface also
  // gains bump without shipping a second map.
  const paint = (tile, colorAt) => {
    // Extend the installed photo into the atlas gutter too: otherwise mipmaps
    // mix the photo with the old procedural edge and outline every cube.
    for (let row = 0; row < CELL; row++)
      for (let col = 0; col < CELL; col++) {
        const x = Math.min(SIZE - 1, Math.max(0, col - PAD));
        const y = Math.min(SIZE - 1, Math.max(0, row - PAD));
        const rgb = colorAt(x,y);
        if (!rgb) continue;
        const i =
          (((tile >> 2) * CELL + row) * WIDTH + (tile % 4) * CELL + col) * 4;
        color[i] = rgb[0];
        color[i + 1] = rgb[1];
        color[i + 2] = rgb[2];
        const luminance =
          (rgb[0] * 0.299 + rgb[1] * 0.587 + rgb[2] * 0.114) / 255;
        bump[i] = bump[i + 1] = bump[i + 2] = Math.round(
          (0.32 + luminance * 0.48) * 255,
        );
        // Keep the intended roughness for snow, ice, wood, and metals.
      }
  };
  const flush = () => {
    map.needsUpdate = true;
    bumpMap.needsUpdate = true;
    roughnessMap.needsUpdate = true;
  };
  const install = async (url, tiles, { tint: [tr, tg, tb] = [1, 1, 1] } = {}) => {
    const image = await loadImage(url);
    if (!image) return;
    const pixels = readPixels(image);
    if (!pixels) return;
    for (const tile of tiles)
      paint(tile, (x, y) => {
        const [r, g, b] = samplePixels(pixels, x, y);
        return [
          Math.min(255, r * tr),
          Math.min(255, g * tg),
          Math.min(255, b * tb),
        ];
      });
    flush();
  };
  // Grass sides are grass over soil, cut along the same ragged fringe the
  // procedural tile used so the silhouette matches every other block face.
  const installGrassSide = async (tiles, grassUrl, soilUrl) => {
    const [grass, soil] = await Promise.all([
      loadImage(grassUrl),
      loadImage(soilUrl),
    ]);
    const grassPixels = grass && readPixels(grass);
    const soilPixels = soil && readPixels(soil);
    if (!grassPixels || !soilPixels) return;
    for (const tile of tiles)
      paint(tile, (x, y) => {
        const edge = SIZE - 15 - Math.floor(noise(x >> 2, 0, 9) * 12);
        const grass = samplePixels(grassPixels, x, y);
        const soil = samplePixels(soilPixels, x, y);
        const mix = Math.max(0,Math.min(1,(y-edge+1)*.38));
        const turf = [grass[0]*.85,grass[1]*.95,grass[2]*.85];
        return soil.map((value,channel)=>value*(1-mix)+turf[channel]*mix);
      });
    flush();
  };
  // Keep bark grain and end rings on raw logs; slate uses one source.
  install(medievalWoodUrl, [5], { tint: [1, 0.9, 0.72] });
  install(stoneTilesUrl, [15], { tint: [0.9, 0.92, 0.88] });
  install(grassTopUrl, [0], { tint: [0.85, 0.95, 0.85] });
  installGrassSide([1], grassTopUrl, dirtSurfaceUrl);
  install(dirtSurfaceUrl, [2], { tint: [0.93, 0.85, 0.85] });
  install(stoneSurfaceUrl, [3], { tint: [0.93, 1, 1.04] });
  install(sandSurfaceUrl, [4], { tint: [1.16, 1.16, 1.04] });
  install(brickSurfaceUrl, [11], { tint: [1.3, 0.96, 0.89] });
  install(snowSurfaceUrl, [16], { tint: [1.18, 1.23, 1.26] });
  install(plasterSurfaceUrl, [20], { tint: [1.08, 1.1, 1.07] });
  // Second batch: the city, metal and space surfaces that were still noise.
  // Each photo is desaturated to ~1/3 so the block palette still owns the hue;
  // tints below were computed from the photo mean against BLOCK_COLORS.
  install(concreteSurfaceUrl, [8], { tint: [1.34, 1.38, 1.37] });
  install(asphaltSurfaceUrl, [9], { tint: [0.39, 0.45, 0.5] });
  install(ivorySurfaceUrl, [12], { tint: [1.37, 1.36, 1.22] });
  install(copperSurfaceUrl, [13], { tint: [0.55, 1.2, 1.37] });
  install(goldSurfaceUrl, [14], { tint: [1.5, 1.31, 0.65] });
  install(steelSurfaceUrl, [22], { tint: [0.39, 0.5, 0.56] });
  install(slateSurfaceUrl, [23], { tint: [0.63, 0.71, 0.82] });
  install(birchBarkUrl, [24], { tint: [1.58, 1.6, 1.55] });
  install(moonstoneSurfaceUrl, [29], { tint: [0.66, 0.61, 0.84] });
  install(stardustSandUrl, [30], { tint: [1.49, 1.07, 1.37] });
  install(iceSurfaceUrl, [17], { tint: [1.22, 1.51, 1.66] });
  return { map, bumpMap, roughnessMap, emissiveMap };
}
export function terrainUVs(type, normalY) {
  const tile =
    type === 0
      ? normalY > 0
        ? 0
        : normalY < 0
          ? 2
          : 1
      : type === 4
        ? normalY === 0
          ? 5
          : 6
        : type === 21
          ? normalY === 0
            ? 24
            : 25
          : {
              1: 2,
              2: 3,
              3: 4,
              5: 7,
              6: 8,
              7: 9,
              8: 10,
              9: 11,
              10: 12,
              11: 13,
              12: 14,
              13: 15,
              14: 16,
              15: 17,
              16: normalY > 0 ? 19 : 18,
              17: 20,
              18: 21,
              19: 22,
              20: 23,
              22: 26,
              23: 27,
              24: 28,
              25:29,26:30,27:31,28:32,29:33,30:34,
              ...SWEET_TILES,
            }[type];
  const u = ((tile % 4) * CELL + PAD) / WIDTH,
    v = ((tile >> 2) * CELL + PAD) / HEIGHT;
  return [
    u,
    v,
    u + SIZE / WIDTH,
    v,
    u + SIZE / WIDTH,
    v + SIZE / HEIGHT,
    u,
    v + SIZE / HEIGHT,
  ];
}
