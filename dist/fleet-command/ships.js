import * as T from './vendor/three.module.js';

const coats = {
  hull: 0x405c70, deck: 0x637480, dark: 0x243847, rust: 0x6b3a37,
  trim: 0xa5b1b2, glass: 0x8ddbdc, gold: 0xdbb368, road: 0x313b42
};
const materials = Object.fromEntries(Object.entries(coats).map(([id, color]) =>
  [id, new T.MeshStandardMaterial({ color, metalness: .24, roughness: .74 })]));
const cube = new T.BoxGeometry(1, 1, 1);
const tube = new T.CylinderGeometry(1, 1, 1, 8);
const assets = new Map();

function part(parent, geo, coat, x, y, z, sx, sy, sz) {
  const mesh = new T.Mesh(geo, materials[coat]);
  mesh.position.set(x, y, z);
  mesh.scale.set(sx, sy, sz);
  parent.add(mesh);
  return mesh;
}
const box = (parent, coat, x, y, z, sx, sy, sz) => part(parent, cube, coat, x, y, z, sx, sy, sz);

function hull(parent, length, width, bottom, top, coat) {
  const shape = new T.Shape();
  const profile = [[-.5,0],[-.32,.41],[.25,.5],[.45,.37],[.5,.2],[.5,-.2],[.45,-.37],[.25,-.5],[-.32,-.41]];
  profile.forEach(([x,z], i) => shape[i ? 'lineTo' : 'moveTo'](x * length, -z * width));
  shape.closePath();
  const geo = new T.ExtrudeGeometry(shape, { depth: top - bottom, bevelEnabled: true, bevelThickness: .07, bevelSize: .055, bevelSegments: 1 });
  geo.rotateX(-Math.PI / 2);
  part(parent, geo, coat, 0, bottom, 0, 1, 1, 1);
}

function turret(parent, x, y, size, count) {
  const pivot = new T.Group();
  pivot.position.set(x, y, 0);
  pivot.name = 'turret';
  parent.add(pivot);
  part(pivot, tube, 'dark', 0, .07, 0, size*.46, .14, size*.46);
  box(pivot, 'hull', 0, .23, 0, size*.8, .29, size*.75);
  for (let i = 0; i < count; i++) {
    const z = (i - (count-1)/2) * size*.22;
    part(pivot, tube, 'trim', -size*.69, .25, z, .045, size*.83, .045).rotation.z = Math.PI/2;
  }
}

function bridge(parent, x, y, z, width, scale) {
  box(parent,'dark',x,y,z,1.6*scale,.31*scale,width);
  for(let tier=0;tier<3;tier++) {
    const h=y+(tier+.8)*.27*scale;
    const span=width*(1-tier*.19);
    box(parent,'hull',x+tier*.13*scale,h,z,(1.46-tier*.3)*scale,.25*scale,span);
    box(parent,'trim',x+tier*.13*scale,h+.14*scale,z,(1.51-tier*.3)*scale,.06*scale,span*1.03);
    for(let i=-2;i<=2;i++) box(parent,'glass',x+tier*.13*scale-(1.46-tier*.3)*scale*.506,h+.04,z+i*span*.16,.024,.095*scale,span*.09);
  }
  part(parent,tube,'trim',x+.18*scale,y+1.3*scale,z,.048*scale,1.03*scale,.048*scale);
  box(parent,'dark',x+.18*scale,y+1.57*scale,z,.1*scale,.07*scale,.8*scale);
  const radar=box(parent,'trim',x+.18*scale,y+1.82*scale,z,.11*scale,.11*scale,.61*scale);
  radar.name='radar';
  part(parent,tube,'dark',x+.33*scale,y+.99*scale,z+.18*scale,.1*scale,.23*scale,.1*scale);
}

function aircraft(parent,x,z) {
  box(parent,'trim',x,.55,z,.63,.075,.095);
  box(parent,'hull',x+.04,.54,z,.22,.035,.58);
  box(parent,'hull',x+.24,.56,z,.15,.045,.26);
  box(parent,'glass',x-.09,.60,z,.18,.045,.072);
  box(parent,'dark',x+.24,.61,z,.08,.14,.04);
}

function build(ship) {
  const model=new T.Group();
  const length=ship.size*1.68;
  const carrier=ship.id==='carrier';
  const heavy=ship.id==='battleship';
  if(ship.id==='submarine') {
    part(model,new T.SphereGeometry(1,24,16),'dark',0,.05,0,length*.49,.35,.57);
    box(model,'hull',-.13,.4,0,.78,.42,.43);
    box(model,'trim',-.19,.655,0,.69,.08,.48);
    box(model,'hull',.27,.15,0,.41,.09,1.45);
    box(model,'hull',length*.36,.11,0,.5,.12,1.37);
    box(model,'dark',length*.39,.19,0,.64,.61,.09);
    for(const x of [-.25,.11]) part(model,tube,'trim',x,.84,0,.038,.43,.038);
    return model;
  }
  const width=carrier?2.37:heavy?1.68:ship.size===3?1.35:1.06;
  hull(model,length*.96,width*.91,-.23,.02,'rust');
  hull(model,length,width,.01,.38,'hull');
  hull(model,length*.98,width*.96,.36,.44,carrier?'road':'deck');
  if(carrier) {
    const runway=box(model,'road',.08,.45,.11,length*.85,.07,width*.72);
    runway.rotation.y=-.055;
    for(let x=-length*.38;x<length*.4;x+=.54) box(model,'trim',x,.491,.07,.32,.012,.032);
    for(const side of [-1,1]) box(model,'gold',.02,.495,.52+side*.07,length*.74,.012,.021);
    for(const [x,z] of [[-2.05,-.55],[1.64,-.53],[2.4,-.42],[2.8,.22]]) aircraft(model,x,z);
    bridge(model,.44,.57,-.84,.44,.66);
    box(model,'trim',2.9,.485,.53,.68,.04,.55);
  } else {
    bridge(model,-.08,.58,0,width*.65,heavy?.9:.58);
    const stacks=heavy?2:1;
    for(let i=0;i<stacks;i++) {
      const x=length*(.13+i*.09);
      box(model,'dark',x,.77,0,.33,.62,width*.38);
      box(model,'trim',x,1.08,0,.38,.09,width*.44);
      box(model,'dark',x,1.127,0,.27,.026,width*.3);
    }
    turret(model,-length*.32,.46,heavy?.77:.58,heavy?3:2);
    turret(model,length*.34,.46,heavy?.71:.51,heavy?3:1);
    if(heavy) turret(model,-length*.19,.65,.72,3);
    for(const side of [-1,1]) for(let i=0;i<3;i++) box(model,'trim',length*(.05+i*.085),.51,side*width*.4,.25,.15,.13);
    for(let x=-length*.32;x<length*.42;x+=.43) {
      for (const side of [-1,1]) box(model,'dark',x,.25,side*width*.482,.08,.055,.035);
    }
  }
  for(const side of [-1,1]) {
    for(let x=-length*.27;x<length*.43;x+=.45) box(model,'trim',x,.515,side*width*.475,.026,.16,.024);
    box(model,'trim',length*.08,.585,side*width*.475,length*.7,.019,.019);
    box(model,'trim',length*.08,.531,side*width*.475,length*.7,.015,.015);
  }
  return model;
}

export function createShip(ship) {
  if(!assets.has(ship.id)) assets.set(ship.id,build(ship));
  return assets.get(ship.id).clone(true);
}
