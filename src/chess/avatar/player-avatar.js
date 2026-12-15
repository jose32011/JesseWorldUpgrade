import {attachCraftedGear} from './crafted-gear-models.js';
import {batchParts} from './animal-models.js';
import {GEAR_ITEMS} from './gear-data.js';
import * as THREE from 'three';
import {cleanAppearance} from './player-profile-data.js';

// JesseWorld wayfinders: a sculpted head with a real face, layered hair,
// tailored field clothes and stitched equipment. The root sits at eye height
// (1.62 m) and the limb order stays [legL, armL, legR, armR] so every existing
// walk, ride, attack and board-game animation keeps working.
const hash = text => {
 let value = 2166136261;
 for (let i = 0; i < text.length; i++) { value ^= text.charCodeAt(i); value = Math.imul(value, 16777619); }
 return (value >>> 0) / 4294967296;
};
const darken = (color, amount) => new THREE.Color(color).lerp(new THREE.Color(0x000000), amount).getHex();
const lighten = (color, amount) => new THREE.Color(color).lerp(new THREE.Color(0xffffff), amount).getHex();

export function createPlayerAvatar(value, {sphereSegments = 16, sphereRings = 12, explorer = false, apron = false} = {}) {
 const appearance = cleanAppearance(value);
 const feminine = appearance.gender === 'female';
 const feminineOutfit = feminine && ['dress', 'skirt'].includes(appearance.outfit) ? appearance.outfit : 'pants';
 const seed = hash(`${appearance.skin}|${appearance.hair}`);
 const shorts = appearance.outfit === 'shorts';
 const cargo = appearance.outfit === 'cargo';
 const gear = appearance.gear || {};
 const gearItem = slot => GEAR_ITEMS.find(item => item.id === gear[slot]);
 const gearColor = slot => appearance.gearColors?.[gear[slot]] || gearItem(slot)?.color;
 if (gearItem('chest')) appearance.shirt = gearColor('chest');
 if (gearItem('legs')) appearance.pants = gearColor('legs');

 const hairStyles = feminine ? ['bob', 'ponytail', 'bun', 'swept'] : ['short', 'swept', 'ponytail', 'bun'];
 const hairstyle = explorer ? 'swept' : appearance.hairstyle === 'auto' ? hairStyles[Math.floor(seed * hairStyles.length)] : appearance.hairstyle;
 const eyePalette = ['#5b3a26', '#3f6d8f', '#4f7a4a', '#6b5a3a', '#32475f'];
 const eyeColor = explorer ? '#603820' : eyePalette[Math.floor(seed * 977) % eyePalette.length];

 const root = new THREE.Group();
 root.name = 'JesseWorld wayfinder';
 const segments = Math.max(8, sphereSegments);
 const ringCount = Math.max(6, sphereRings);
 const rounded = new THREE.SphereGeometry(1, segments, ringCount);
 // One smooth head with a softly narrowed jaw, so the face has no overlapping
 // sphere seams or patchy shading.
 const headGeometry = new THREE.SphereGeometry(1, segments, ringCount);
 {
  const p = headGeometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
   const y = p.getY(i);
   if (y >= 0) continue;
   const t = Math.min(1, -y);
   p.setX(i, p.getX(i) * (1 - t * .18));
   p.setZ(i, p.getZ(i) * (1 - t * .04));
  }
  headGeometry.computeVertexNormals();
 }
 const hairCapGeometry = new THREE.SphereGeometry(1, segments, ringCount, 0, Math.PI * 2, 0, Math.PI * .5);
 const cube = new THREE.BoxGeometry(1, 1, 1);
 const cylinder = new THREE.CylinderGeometry(1, 1, 1, Math.max(8, Math.round(segments * .75)), 1);
 const taper = new THREE.CylinderGeometry(.82, 1, 1, Math.max(8, Math.round(segments * .75)), 1);
 const skirtGeometry = new THREE.CylinderGeometry(.62, 1, 1, Math.max(10, Math.round(segments * .8)), 1);
 const cone = new THREE.ConeGeometry(1, 1, Math.max(6, Math.round(segments * .5)));
 // A lathed jacket gives the torso a chest, a nipped waist and a flared hem;
 // tapered segments give arms and legs real mass instead of pipe silhouettes.
 const jacketGeometry = new THREE.LatheGeometry([
  new THREE.Vector2(.98, 0), new THREE.Vector2(.96, .1), new THREE.Vector2(.88, .3),
  new THREE.Vector2(.95, .5), new THREE.Vector2(1, .72), new THREE.Vector2(.99, .86),
  new THREE.Vector2(.82, 1),
 ], Math.max(10, Math.round(segments * .9)));
 const thighGeometry = new THREE.CylinderGeometry(1, .8, 1, Math.max(8, Math.round(segments * .75)), 1);
 const shinGeometry = new THREE.CylinderGeometry(.95, .7, 1, Math.max(8, Math.round(segments * .75)), 1);
 const bicepGeometry = new THREE.CylinderGeometry(1, .84, 1, Math.max(8, Math.round(segments * .75)), 1);
 const forearmGeometry = new THREE.CylinderGeometry(.9, .68, 1, Math.max(8, Math.round(segments * .75)), 1);
 const geometries = [rounded, headGeometry, hairCapGeometry, cube, cylinder, taper, skirtGeometry, cone, jacketGeometry, thighGeometry, shinGeometry, bicepGeometry, forearmGeometry];
 const materials = new Map();
 const material = (color, kind = 'cloth') => {
  const key = `${color}|${kind}`;
  if (materials.has(key)) return materials.get(key);
  const roughness = kind === 'metal' ? .34 : kind === 'skin' ? .68 : kind === 'hair' ? .78 : kind === 'shoe' ? .52 : kind === 'glass' ? .08 : .82;
  const metalness = kind === 'metal' ? .58 : kind === 'glass' ? .18 : 0;
  const map = kind === 'glass' ? {transparent: true, opacity: .26, depthWrite: false} : {};
  const created = new THREE.MeshStandardMaterial({color, roughness, metalness, ...map});
  materials.set(key, created);
  return created;
 };
 function part(parent, geometry, color, position, scale, rotation = null, kind = 'cloth') {
  const mesh = new THREE.Mesh(geometry, material(color, kind));
  mesh.position.set(...position);
  mesh.scale.set(...scale);
  if (rotation) mesh.rotation.set(...rotation);
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
 }

 const skin = appearance.skin, hair = appearance.hair, shirt = appearance.shirt, pants = appearance.pants;
 const skinShade = darken(skin, .13), skinLight = lighten(skin, .12);
 const hairShade = darken(hair, .2), hairLight = lighten(hair, .18);
 const shirtShade = darken(shirt, .2), shirtLight = lighten(shirt, .18);
 const pantsShade = darken(pants, .24);
 const leather = '#4b3a2c', leatherLight = '#6b523c', cream = '#f2dfb5', steel = '#d7b66d';
 const shoe = appearance.jacket === 'trail' ? '#563620' : '#2d3a3e', sole = '#1b262a';

 // ---- Torso: a lathed field jacket with a real chest, nipped waist and flared
 // hem, plus a shoulder yoke, collar, lapels and stitched seams.
 const top = explorer ? 'trail' : appearance.jacket;
 const trailJacket = top === 'trail', hoodie = top === 'hoodie', tee = top === 'tee', vest = top === 'vest', armor = top === 'armor';
 const collaredJacket = trailJacket || top === 'town';
 const torsoWidth = feminine ? .228 : .275, torsoDepth = feminine ? .17 : .20;
 part(root, jacketGeometry, shirt, [0, -.95, 0], [torsoWidth, .55, torsoDepth]);
 part(root, rounded, shirt, [0, -.415, 0], [torsoWidth * .96, .09, torsoDepth * .94]);
 if (collaredJacket) {
  // Waist seam and the centre placket of the jacket.
  part(root, rounded, shirtShade, [0, -.845, 0], [torsoWidth * .83, .05, torsoDepth * .86]);
  part(root, cube, shirtShade, [0, -.66, -torsoDepth * .94], [.016, .44, .012]);
  // Collar and the V of the jacket opening.
  part(root, cylinder, cream, [0, -.365, 0], [.105, .05, .095]);
  if (trailJacket) {
   part(root, cube, shirtShade, [0, -.605, -torsoDepth * 1.005], [.157, .36, .023]);
  }
  for (const side of [-1, 1]) {
   const lapel = trailJacket
    ? part(root, cube, cream, [side * .075, -.501, -torsoDepth * 1.09], [.065, .212, .014], [0, 0, side * -.34])
    : part(root, cube, shirtLight, [side * .072, -.50, -torsoDepth * .99], [.06, .21, .022], [0, 0, side * .26]);
   lapel.castShadow = false;
   part(root, cube, shirtShade, [side * .135, -.73, -torsoDepth * .99], [.09, .10, .025], [0, 0, side * .05]);
   part(root, cube, cream, [side * .135, -.685, -torsoDepth * 1.06], [.092, .018, .02]);
  }
  // Fastening, belt and brass compass medallion.
  for (let i = 0; i < 3; i++) part(root, rounded, steel, [trailJacket ? .063 : 0, -.55 - i * .1, -torsoDepth * (trailJacket ? 1.13 : 1.02)], [.016, .016, .012], null, 'metal');
  part(root, cylinder, leather, [0, -.945, 0], [torsoWidth * 1.02, .06, torsoDepth * 1.03]);
  part(root, cube, steel, [0, -.945, -torsoDepth * 1.05], [.055, .045, .018], null, 'metal');
  part(root, cube, shirtShade, [0, -.975, 0], [torsoWidth * .97, .028, torsoDepth * .98]);
  const badge = part(root, cube, steel, [.155, -.585, -torsoDepth * 1.02], [.05, .05, .014], [0, 0, Math.PI / 4], 'metal');
  badge.castShadow = false;
  part(root, cube, '#7a5a2f', [.155, -.585, -torsoDepth * 1.08], [.026, .026, .006], [0, 0, Math.PI / 4], 'metal');
 } else {
  part(root, cylinder, shirtShade, [0, -.378, 0], [.108, .043, .098]);
  part(root, cylinder, shirtShade, [0, -.94, 0], [torsoWidth, .055, torsoDepth]);
  if (hoodie) {
   part(root, rounded, shirtShade, [0, -.39, .104], [.16, .115, .13]);
   part(root, rounded, shirt, [0, -.42, .141], [.147, .10, .11]);
   part(root, rounded, shirtShade, [0, -.79, -torsoDepth * .90], [.15, .087, .035]);
   for (const side of [-1, 1]) {
    part(root, cube, cream, [side * .052, -.50, -torsoDepth], [.014, .17, .018], [0, 0, side * .13]);
   }
  }
  if (tee) {
   part(root, cube, shirtLight, [0, -.60, -torsoDepth * .93], [.28, .06, .025]);
  }
  if (vest) {
   part(root, cube, leather, [0, -.66, -torsoDepth], [.02, .45, .016]);
   for (const side of [-1, 1]) {
    part(root, cube, shirtShade, [side * .115, -.76, -torsoDepth], [.13, .14, .055]);
    part(root, cube, shirtLight, [side * .115, -.70, -torsoDepth * 1.16], [.13, .032, .024]);
   }
  }
 }

 if (apron) {
  part(root, cube, cream, [0, -.65, -torsoDepth * 1.17], [.24, .28, .024]);
  part(root, cube, cream, [0, -.87, -torsoDepth * 1.17], [.36, .24, .024]);
  part(root, cube, leather, [0, -.79, -torsoDepth * 1.25], [.36, .035, .018]);
 }

 // ---- Hips and legs. Leg pivots stay at ±.145 / -.96 for the existing gait.
 if (feminineOutfit !== 'pants') {
  const dress = feminineOutfit === 'dress';
  const length = dress ? .66 : .54;
  const top = dress ? -.88 : -.92;
  part(root, skirtGeometry, pants, [0, top - length / 2, 0], [dress ? .36 : .33, length, dress ? .30 : .27]);
  part(root, cylinder, cream, [0, top - length, 0], [dress ? .345 : .315, .025, dress ? .30 : .27]);
  part(root, cylinder, pantsShade, [0, top + .02, 0], [.205, .06, .165]);
 } else {
  part(root, rounded, pants, [0, -.985, 0], [.215, .075, .162]);
 }
 const limbs = [];
 for (const side of [-1, 1]) {
  const leg = new THREE.Group();
  leg.position.set(side * .145, -.96, 0);
  root.add(leg);
  // Thigh, knee, calf bulge, shin and ankle: the leg tapers twice so it reads
  // as a limb with muscle rather than a straight pipe.
  part(leg, thighGeometry, pants, [0, -.15, 0], [.115, .30, .122]);
  if (armor) part(leg, rounded, '#687784', [0, -.18, -.07], [.12, .09, .065], null, 'metal');
  part(leg, rounded, shorts ? skin : pants, [0, -.305, 0], [.098, .085, .108]);
  part(leg, rounded, shorts ? skin : pants, [0, -.405, .006], [.086, .115, .094]);
  part(leg, shinGeometry, shorts ? skin : pants, [0, -.47, 0], [.084, .19, .092]);
  if (shorts) part(leg, cylinder, pantsShade, [0, -.27, 0], [.103, .044, .112]);
  if (cargo) {
   part(leg, cube, pantsShade, [side * .106, -.19, 0], [.055, .15, .125]);
   part(leg, cube, pants, [side * .133, -.14, 0], [.024, .045, .14]);
  }
  if (trailJacket && !shorts) {
   part(leg, cylinder, shoe, [0, -.54, -.008], [.086, .135, .097], null, 'shoe');
   part(leg, cylinder, cream, [0, -.475, 0], [.091, .044, .097]);
   part(leg, rounded, pantsShade, [side * .095, -.195, .008], [.022, .09, .08]);
  } else {
   part(leg, cylinder, '#efe7d5', [0, -.555, 0], [.076, .055, .084]);
  }
  part(leg, rounded, shoe, [0, -.588, -.025], [.105, .058, .162]);
  part(leg, rounded, darken(shoe, .18), [0, -.612, -.118], [.094, .046, .078]);
  part(leg, rounded, darken(shoe, .3), [0, -.60, .05], [.088, .05, .07]);
  part(leg, cube, sole, [0, -.642, -.03], [.215, .028, .335]);
  for (const y of [-.566, -.588]) part(leg, cube, cream, [0, y, -.084], [.098, .011, .016]);
  limbs.push(leg);

  // ---- Arms: shoulder cap, sleeve, cuff, forearm and a hand with a thumb.
  const arm = new THREE.Group();
  arm.position.set(side * (torsoWidth + .055), -.39, 0);
  root.add(arm);
  if (armor) part(arm, rounded, '#687784', [0, -.03, -.015], [.14, .11, .13], null, 'metal');
  // Deltoid, bicep, elbow, cuff, forearm, wrist and hand: the sleeve keeps its
  // shape while the bare forearm tapers into a rounded hand.
  part(arm, rounded, vest ? skin : shirt, [0, -.02, 0], feminine ? [.103, .092, .105] : [.113, .105, .116]);
  part(arm, bicepGeometry, vest || tee ? skin : shirt, [0, -.15, 0], [.082, .17, .09]);
  if (tee) part(arm, cylinder, shirtLight, [0, -.095, 0], [.09, .045, .096]);
  part(arm, rounded, vest || tee ? skin : shirt, [0, -.25, 0], [.073, .06, .081]);
  if (!vest && !tee) part(arm, cylinder, trailJacket ? cream : shirtShade, [0, -.30, 0], trailJacket ? [.084, .066, .091] : [.074, .045, .084]);
  part(arm, forearmGeometry, hoodie ? shirt : skin, [0, -.395, 0], [.062, .16, .068]);
  if (armor) part(arm, cube, '#536371', [0, -.31, -.045], [.13, .18, .07], null, 'metal');
  part(arm, cylinder, hoodie ? shirtShade : skinShade, [0, -.475, 0], [.047, .04, .053]);
  {
   const glove = trailJacket ? leather : skin;
   const grip = side === 1 && Boolean(gear.weapon || gear.tool);
   part(arm, rounded, glove, [0, -.509, 0], [.044, .047, .033]);
   for (const [index, length] of [.034, .043, .041, .031].entries()) {
    const x = side * (-.029 + index * .018);
    if (grip) {
     const y = -.48 - index * .022;
     part(arm, rounded, glove, [.020, y, -.037], [.022, .011, .036]);
     part(arm, rounded, skin, [.036, y, -.063], [.018, .010, .019], [0, -.48, 0]);
    } else {
     part(arm, rounded, glove, [x, -.545, -.007], [.010, .019, .013]);
     part(arm, rounded, skin, [x, -.55 - length / 2, -.014], [.008, length / 2, .010], [.21, 0, 0]);
    }
   }
   part(arm, rounded, skin, [side * -.041, -.52, grip ? -.047 : -.02], [.015, .028, .015], [.35, 0, side * -.39]);
  }
  limbs.push(arm);
 }

 if (armor) {
  const plateShape = new THREE.Shape();
  const plateHalfWidth = torsoWidth * .72;
  plateShape.moveTo(-plateHalfWidth, -.13);
  plateShape.lineTo(plateHalfWidth, -.13);
  plateShape.lineTo(plateHalfWidth * .78, .09);
  plateShape.lineTo(plateHalfWidth * .48, .15);
  plateShape.lineTo(-plateHalfWidth * .48, .15);
  plateShape.lineTo(-plateHalfWidth * .78, .09);
  plateShape.closePath();
  const plateGeometry = new THREE.ExtrudeGeometry(plateShape, {
   depth: .035, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: .008, bevelThickness: .008,
  });
  const plate = part(root, plateGeometry, '#536371', [0, -.67, -torsoDepth * 1.12], [1, 1, 1], null, 'metal');
  plate.castShadow = false;
  part(root, cube, '#d6b24b', [0, -.56, -torsoDepth * 1.24], [torsoWidth * .32, .025, .012], null, 'metal');
  part(root, cylinder, '#d6b24b', [0, -.93, 0], [torsoWidth * 1.1, .045, torsoDepth * 1.1], null, 'metal');
 }

 // ---- Head: skull, jaw, ears, nose, eyes with lids and brows, and a mouth.
 const head = new THREE.Group();
 head.position.set(0, -.12, 0);
 root.add(head);
 part(head, headGeometry, skin, [0, -.015, 0], feminine ? [.19, .232, .194] : [.198, .235, .195]);
 for (const side of [-1, 1]) {
  part(head, rounded, skin, [side * .19, -.01, .012], [.037, .063, .048]);
  part(head, rounded, skinShade, [side * .198, -.012, .016], [.019, .036, .022]);
 }
 part(head, rounded, skin, [0, -.035, -.196], [.032, .042, .03]);
 for (const side of [-1, 1]) {
  part(head, rounded, '#f7f2e8', [side * .083, .018, -.173], [.048, .041, .023], null, 'eye');
  part(head, rounded, eyeColor, [side * .086, .014, -.192], [.026, .03, .012], null, 'eye');
  part(head, rounded, '#151f28', [side * .087, .012, -.2], [.013, .019, .008], null, 'eye');
  part(head, rounded, '#ffffff', [side * .08, .028, -.203], [.008, .008, .005], null, 'eye');
  const brow = part(head, rounded, hair, [side * .083, .075, -.181], [.054, .012, .014]);
  brow.rotation.z = side * .12;
 }
 part(head, rounded, '#8a5b50', [0, -.118, -.19], explorer ? [.056, .021, .014] : [.046, .011, .012]);
 if (explorer) part(head, rounded, cream, [0, -.113, -.202], [.039, .008, .005]);
 part(head, rounded, '#9d6859', [0, -.128, -.188], [.031, .007, .01]);

 // ---- Hair: a cap plus layered fringe; styles vary by appearance and gender.
 const style = hairstyle;
 if (style === 'buzz') {
  part(head, hairCapGeometry, hair, [0, .085, .008], [.201, .151, .196]);
 } else if (style === 'curly') {
  part(head, hairCapGeometry, hair, [0, .095, .012], [.218, .202, .211]);
  for (let i = 0; i < 10; i++) {
   const angle = i * Math.PI / 5;
   part(head, rounded, i % 3 === 0 ? hairLight : hair,
    [Math.cos(angle) * .164, .156 + .025 * Math.sin(i * 2), Math.sin(angle) * .155],
    [.077, .09, .079]);
  }
  part(head, rounded, hair, [0, .239, 0], [.153, .089, .157]);
 } else {
  part(head, hairCapGeometry, hair, [0, .105, .012], [.207, .18, .202]);
  part(head, rounded, hairShade, [0, -.02, .115], [.175, .16, .085]);
  if (style === 'swept') {
   for (const [x, y, z, roll, length] of [[-.145, .168, -.103, -.72, .12], [-.088, .227, -.112, -.85, .135], [-.01, .264, -.115, -.98, .155], [.069, .246, -.098, -1.03, .143], [.132, .17, -.085, -.85, .103]]) {
    part(head, rounded, x < 0 ? hair : hairLight, [x, y, z], [.061, length, .084], [-.32, 0, roll]);
   }
  } else {
   for (const [x, y, roll, width, height] of [[-.14, .14, -.3, .072, .11], [-.07, .148, -.14, .078, .13], [0, .15, 0, .082, .14], [.07, .148, .14, .078, .13], [.14, .14, .3, .072, .11]]) {
    part(head, rounded, hair, [x, y, -.152], [width, height, .052], [.1, 0, roll]);
   }
  }
  for (const side of [-1, 1]) {
   part(head, rounded, hair, [side * .183, .055, .03], [.048, .10, .11]);
   if (style === 'bob' || style === 'ponytail') part(head, rounded, hairShade, [side * .176, -.085, .035], [.052, .14, .10]);
  }
  if (style === 'bob') {
   part(head, hairCapGeometry, hair, [0, -.055, .10], [.185, .19, .12]);
   part(head, rounded, hairShade, [0, -.14, .105], [.16, .10, .09]);
  }
  if (style === 'ponytail') {
   part(head, cylinder, hairShade, [0, .055, .195], [.045, .065, .045]);
   for (let i = 0; i < 3; i++) {
    part(head, rounded, i % 2 ? hairLight : hair, [0, .02 - i * .075, .225 + i * .035], [.062 - i * .008, .075, .058 - i * .006], [.35 + i * .1, 0, 0]);
   }
  }
  if (style === 'bun') {
   part(head, rounded, hair, [0, .125, .155], [.115, .10, .11]);
   part(head, cylinder, hairShade, [0, .075, .165], [.06, .05, .05]);
  }
 }
 if (style === 'long' || style === 'braids') {
  for (const side of [-1, 1]) {
   if (style === 'long') {
    part(head, rounded, hairShade, [side * .157, -.185, .118], [.08, .224, .098], [0, 0, side * .12]);
    part(head, rounded, hair, [side * .191, -.154, .052], [.055, .226, .082], [.15, 0, side * .10]);
   } else {
    for (let i = 0; i < 6; i++) {
     const x = side * (.176 + .008 * i + (i % 2 ? .011 : -.011));
     part(head, rounded, i % 2 ? hairLight : hair, [x, -.035 - i * .054, -.06], [.044, .052, .047], [0, 0, side * .24]);
    }
    part(head, rounded, shirtLight, [side * .215, -.331, -.06], [.04, .018, .045]);
   }
  }
 }

 // Neck and a collar line behind the jacket, with a small trapezius so the
 // shoulders flow into the neck instead of ending in a hard ring.
 part(root, cylinder, skin, [0, -.335, 0], [.083, .11, .088]);
 part(root, rounded, skin, [0, -.345, -.02], [.095, .035, .07]);
 part(root, rounded, shirt, [0, -.385, 0], [.145, .055, .125]);

 // ---- Accessories.
 if (appearance.accessory === 'hat') {
  part(root, cylinder, pants, [0, .187, 0], [.182, .15, .182]);
  part(root, cylinder, pantsShade, [0, .117, 0], [.30, .022, .30]);
  part(root, cylinder, darken(pants, .35), [0, .147, 0], [.186, .035, .186]);
 }
 if (appearance.accessory === 'glasses') {
  const frame = '#202b33', lens = '#b9e3ee';
  for (const side of [-1, 1]) {
   // Open frame: the eyes stay visible through the tinted lenses.
   part(root, cube, lens, [side * .086, -.105, -.213], [.09, .064, .006], null, 'glass');
   for (const y of [-.068, -.142]) part(root, cube, frame, [side * .086, y, -.216], [.107, .012, .012], null, 'metal');
   for (const x of [.035, .137]) part(root, cube, frame, [side * x, -.105, -.216], [.012, .078, .012], null, 'metal');
   part(root, cube, frame, [side * .172, -.105, -.16], [.014, .014, .10], null, 'metal');
  }
  part(root, cube, frame, [0, -.105, -.214], [.06, .012, .012], null, 'metal');
 }
 if (appearance.accessory === 'backpack' || gear.back === 'pack') {
  const pack = gear.back ? gearColor('back') : '#9c6c45';
  part(root, rounded, pack, [0, -.63, .252], [.195, .232, .127]);
  part(root, cube, lighten(pack, .12), [0, -.43, .255], [.38, .12, .19]);
  part(root, cube, darken(pack, .18), [0, -.70, .345], [.20, .20, .025]);
  part(root, cylinder, darken(pack, .08), [0, -.36, .30], [.055, .34, .055], [0, 0, Math.PI / 2]);
  for (const side of [-1, 1]) {
   part(root, cube, leatherLight, [side * .135, -.63, -.142], [.045, .42, .022]);
   part(root, cube, steel, [side * .135, -.82, -.152], [.042, .032, .014], null, 'metal');
   part(root, cube, darken(pack, .12), [side * .175, -.63, .255], [.045, .26, .14]);
  }
 }

 if (explorer) {
  part(root, cylinder, '#bd873d', [0, -.365, .306], [.075, .39, .075], [0, 0, Math.PI / 2]);
  for (const x of [-.12, .12]) part(root, cylinder, leather, [x, -.365, .306], [.078, .025, .078], [0, 0, Math.PI / 2]);
  part(root, cylinder, steel, [.146, -.973, -.184], [.039, .021, .039], [Math.PI / 2, 0, 0], 'metal');
  part(root, cylinder, cream, [.146, -.973, -.197], [.031, .006, .031], [Math.PI / 2, 0, 0]);
  part(root, cube, '#9b4028', [.146, -.973, -.201], [.007, .043, .003], [0, 0, -.4]);
 }

 // ---- Crafted gear (weapons, shields, armour, clothes) from the inventory.
 const disposeGear = attachCraftedGear({root, limbs, gear, color: gearColor, explorer: true});
 // Merge the static body and face per material: a detailed wayfinder still
 // costs only a couple of dozen draw calls, even on a phone. Crafted gear uses
 // non-indexed extrude meshes, so leave equipped players unmerged.
 if (!Object.keys(gear).length) batchParts(root);
 root.userData.limbs = limbs;
 root.userData.head = head;
 root.userData.appearance = appearance;
 root.userData.hairstyle = hairstyle;
 const sharedMaterials = new Set(materials.values());
 root.userData.dispose = () => {
  disposeGear();
  // batchParts() replaces the source meshes with merged geometry, so dispose
  // those merged buffers too while leaving this avatar's shared materials alone.
  const disposed = new Set();
  root.traverse(object => {
   if (!object.isMesh) return;
   if (!geometries.includes(object.geometry) && !disposed.has(object.geometry)) {
    disposed.add(object.geometry);
    object.geometry.dispose?.();
   }
   const list = Array.isArray(object.material) ? object.material : [object.material];
   for (const entry of list) {
    if (!entry || sharedMaterials.has(entry) || disposed.has(entry)) continue;
    disposed.add(entry);
    entry.dispose?.();
   }
  });
  for (const geometry of geometries) geometry.dispose();
  for (const entry of materials.values()) entry.dispose();
  root.removeFromParent();
 };
 return root;
}
