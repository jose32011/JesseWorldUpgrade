import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const noise = (x,y) => { const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n); };
export function coatMaterial(species, baseColor) {
  const width=128,height=64,data=new Uint8Array(width*height*4),bump=new Uint8Array(width*height*4);
  const base=new THREE.Color(baseColor);
  // DataTexture colors are sRGB bytes, while THREE.Color stores linear values.
  base.convertLinearToSRGB();
  for(let y=0;y<height;y++)for(let x=0;x<width;x++) {
    const grain=noise(x,y),patch=Math.sin(x*.17+Math.sin(y*.21)*2)*Math.cos(y*.19+Math.cos(x*.12));
    let rgb=[base.r,base.g,base.b];
    if(species==='cow'&&patch>.18)rgb=[.18,.16,.14];
    if(species==='deer'&&y>height*.67)rgb=[.72,.64,.48];
    if(species==='rabbit'&&patch>.35)rgb=rgb.map(c=>c*.77);
    const shade=species==='sheep'?.86+grain*.14:.88+grain*.12+noise(Math.floor(x/3),Math.floor(y/3))*.08;
    const i=(y*width+x)*4;
    data.set([...rgb.map(c=>Math.round(c*shade*255)),255],i);
    const relief=Math.round((species==='sheep'? .5+.25*Math.sin(x*2)*Math.cos(y*2)+grain*.25:grain)*255);
    bump.set([relief,relief,relief,255],i);
  }
  const map=new THREE.DataTexture(data,width,height);map.colorSpace=THREE.SRGBColorSpace;map.magFilter=map.minFilter=THREE.LinearFilter;map.needsUpdate=true;
  const bumpMap=new THREE.DataTexture(bump,width,height);bumpMap.magFilter=bumpMap.minFilter=THREE.LinearFilter;bumpMap.needsUpdate=true;
  return new THREE.MeshStandardMaterial({map,bumpMap,bumpScale:species==='sheep'?.035:.009,roughness:species==='sheep'?1:.88});
}

// Merge static parts by material within each joint. Animated joints stay separate.
export function batchParts(group) {
  for(const child of [...group.children])if(child.isGroup)batchParts(child);
  const batches=new Map();
  for(const child of [...group.children])if(child.isMesh){
    child.updateMatrix();const geometry=child.geometry.clone().applyMatrix4(child.matrix);
    if(!batches.has(child.material))batches.set(child.material,[]);
    batches.get(child.material).push(geometry);group.remove(child);
  }
  for(const [material,geometries]of batches){
    const geometry=mergeGeometries(geometries);for(const source of geometries)source.dispose();
    const mesh=new THREE.Mesh(geometry,material);mesh.castShadow=mesh.receiveShadow=true;mesh.userData.animalGeometry=true;group.add(mesh);
  }
}

export function buildAnimal(owner,kind,species,specs) {
  const root=new THREE.Group(),rig=new THREE.Group();root.add(rig);
  const limbs=[],wings=[],tails=[];let head=null;
  const part=(parent,color,pos,size,geometry)=>owner.part(parent,color,pos,size,geometry);
  const joint=(parent,pos)=>{const g=new THREE.Group();g.position.set(...pos);parent.add(g);return g;};
  const link=(parent,color,a,b,width,depth=width)=>{
    const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),mid=start.clone().add(end).multiplyScalar(.5);
    const mesh=part(parent,color,mid.toArray(),[width,start.distanceTo(end)/2+width*.3,depth]);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),end.sub(start).normalize());return mesh;
  };
  const eyes=(parent,x,y,z,r=.025)=>{
    for(const side of [-1,1]){
      part(parent,0x34291f,[side*x,y,z],[r*1.25,r*1.05,r*.8]);
      part(parent,0x101513,[side*(x+r*.25),y,z+r*.45],[r*.75,r*.8,r*.65]);
      part(parent,0xe5e2d2,[side*(x+r*.35),y+r*.3,z+r*.8],[r*.2,r*.2,r*.2]);
    }
  };
  if(kind==='land') {
    const s=specs[species],rabbit=species==='rabbit',deer=species==='deer',cow=species==='cow',sheep=species==='sheep';
    if(!owner.materials.has(`coat-${species}`))owner.materials.set(`coat-${species}`,coatMaterial(species,s.color));
    const coat=owner.materials.get(`coat-${species}`),skin=sheep?0x716757:coat;
    const [w,h,l]=s.size,bodyY=s.legs+h*.78;
    part(rig,coat,[0,bodyY,0],[w,h,l]);
    part(rig,coat,[0,bodyY+.025,l*.46],[w*.89,h*1.04,l*.44]);
    part(rig,coat,[0,bodyY,-l*.57],[w*.94,h*.98,l*.39]);
    const neckY=bodyY+(deer?.32:cow?.12:.07),neckZ=l*.7;
    link(rig,coat,[0,bodyY-.02,l*.44],[0,neckY+.11,neckZ],w*(deer?.55:.7),w*.66);
    head=joint(rig,[0,neckY+.08,neckZ]);
    const headH=h*(rabbit?.7:.65),headL=l*(deer?.43:.38);
    part(head,skin,[0,.03,.08],[w*.6,headH,headL]);
    const muzzleZ=headL*.8+.13;
    part(head,cow?0xa58a7a:skin,[0,-headH*.35,muzzleZ],[w*(cow?.57:.4),headH*.58,headL*.7]);
    part(head,rabbit?0x9c7168:0x3e3530,[0,-headH*.25,muzzleZ+headL*.65],[w*.28,headH*.25,.035]);
    for(const side of [-1,1]){
      part(head,0x28241f,[side*w*.2,-headH*.3,muzzleZ+headL*.65],[.018,.014,.012]);
      const ear=joint(head,[side*w*.52,headH*.75,-.02]);ear.rotation.z=side*(rabbit?.15:1.05);
      part(ear,coat,[0,rabbit?.2:.09,0],[rabbit?.045:.075,rabbit?.23:.14,.045]);
      part(ear,0xaa8b7c,[0,rabbit?.2:.09,.036],[rabbit?.023:.04,rabbit?.17:.09,.012]);
    }
    eyes(head,w*.52,headH*.28,headL*.6+.06,rabbit?.027:.025);
    // Upper legs, knees/hocks, lower legs and hooves are separate articulated parts.
    for(const side of [-1,1])for(const front of [-1,1]){
      const hip=joint(rig,[side*w*.66,s.legs,front*l*.61]);
      const upper=s.legs*.52,lower=s.legs-upper;
      link(hip,coat,[0,.04,0],[0,-upper,front<0?-.035:.025],w*(rabbit&&front<0?.43:.23));
      const knee=joint(hip,[0,-upper,front<0?-.035:.025]);
      link(knee,sheep?0x6e6253:coat,[0,0,0],[0,-lower,.03],w*.13);
      part(knee,rabbit?coat:0x37312a,[0,-lower+.025,rabbit?.055:.035],[w*(rabbit?.26:.19),.04,rabbit?.12:.075]);
      hip.userData.knee=knee;hip.userData.front=front;limbs.push(hip);
    }
    const tail=joint(rig,[0,bodyY,-l*.94]);tails.push(tail);
    if(cow){link(tail,coat,[0,0,0],[0,-.43,-.06],.025);part(tail,0x494035,[0,-.45,-.06],[.05,.09,.05]);}
    else part(tail,rabbit?0xddd5c4:deer?0xc6b695:coat,[0,-.04,-.055],[rabbit?.1:.075,rabbit?.09:.14,.1]);
    if(deer)for(const side of [-1,1]){
      const base=[side*.12,headH*.8,-.04],tip=[side*.24,headH+.33,-.19];
      link(head,0x8c7759,base,tip,.022);
      link(head,0x8c7759,[side*.18,headH+.13,-.1],[side*.33,headH+.27,.01],.016);
      link(head,0x8c7759,[side*.22,headH+.23,-.15],[side*.18,headH+.4,-.09],.013);
    }
    if(cow)for(const side of [-1,1]){const horn=part(head,0xc8b994,[side*.19,headH+.06,-.02],[.035,.14,.035],owner.cone);horn.rotation.z=-side*.5;}
  } else if(kind==='fish') {
    const color=[0x9c9474,0x718f88,0xaa8965][Math.floor(owner.random()*3)];
    part(rig,color,[0,0,0],[.105,.14,.33]);part(rig,0xc0beb0,[0,-.065,.025],[.084,.065,.25]);
    part(rig,color,[0,.005,.24],[.075,.1,.12]);
    const tail=joint(rig,[0,0,-.28]);limbs.push(tail);
    for(const side of [-1,1]){const fin=part(tail,color,[0,side*.085,-.14],[.018,.14,.1]);fin.rotation.x=side*.5;}
    const dorsal=part(rig,color,[0,.14,-.045],[.015,.11,.13]);dorsal.rotation.x=-.3;
    for(const side of [-1,1]){const fin=part(rig,color,[side*.1,-.04,.06],[.1,.015,.1]);fin.rotation.z=side*-.4;}
    eyes(rig,.072,.03,.26,.018);
    for(const side of [-1,1])link(rig,0x59635b,[side*.099,.07,.13],[side*.099,-.07,.13],.008);
  } else {
    const butterfly=kind==='butterfly';
    part(rig,butterfly?0x403127:0x65716c,[0,0,0],butterfly?[.025,.025,.12]:[.11,.12,.25]);
    if(!butterfly){
      part(rig,0xc5bda1,[0,-.055,.04],[.085,.065,.18]);part(rig,0x56635f,[0,.09,.22],[.09,.095,.115]);
      const beak=part(rig,0x8c7e58,[0,.08,.34],[.033,.09,.028],owner.cone);beak.rotation.x=Math.PI/2;
      eyes(rig,.075,.11,.26,.014);
      for(let i=-1;i<=1;i++){const feather=part(rig,0x4c5753,[i*.045,-.015,-.3],[.035,.018,.18]);feather.rotation.y=i*.2;}
    }
    for(const side of [-1,1]){
      const wing=joint(rig,[side*.07,.025,0]);wing.userData.side=side;wings.push(wing);
      if(butterfly){
        part(wing,0x4f3525,[side*.1,0,.035],[.15,.013,.18]);part(wing,0xc18b3f,[side*.105,.012,.04],[.12,.009,.145]);
        part(wing,0x65412a,[side*.1,0,-.12],[.11,.013,.11]);part(wing,0xd7ae66,[side*.11,.013,-.12],[.075,.01,.075]);
        for(let i=0;i<3;i++)part(wing,0xede0b0,[side*(.12+i*.028),.024,.11-i*.04],[.013,.006,.016]);
      }else{
        const upper=part(wing,0x69776f,[side*.15,0,-.035],[.22,.035,.14]);upper.rotation.y=side*.2;
        for(let i=0;i<5;i++){const feather=part(wing,i%2?0x59665f:0x778278,[side*(.24+i*.047),-.01,-.07-i*.026],[.15-i*.014,.016,.065]);feather.rotation.y=side*(.1+i*.12);}
      }
    }
  }
  batchParts(rig);
  return {root,rig,limbs,wings,tails,head};
}

export function disposeAnimalGeometry(root) {
  root.traverse(object=>{if(object.userData.animalGeometry)object.geometry.dispose();});
}
