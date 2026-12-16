import * as THREE from 'three';
import asphaltDiffUrl from '../assets/terrain/asphalt_02_diff_1k.jpg';
import asphaltNormalUrl from '../assets/terrain/asphalt_02_nor_gl_1k.jpg';
import asphaltRoughUrl from '../assets/terrain/asphalt_02_rough_1k.jpg';
import sandDiffUrl from '../assets/terrain/aerial_beach_01_diff_1k.jpg';
import sandNormalUrl from '../assets/terrain/aerial_beach_01_nor_gl_1k.jpg';

// Tiled CC0 photo asphalt (Poly Haven) for the race surface. The textures are
// shared by every track build, so they must survive a track change.
const loader=new THREE.TextureLoader();
let surfaces=null;
function roadSurfaces(){
 if(surfaces)return surfaces;
 const map=loader.load(asphaltDiffUrl);
 map.colorSpace=THREE.SRGBColorSpace;
 map.wrapS=map.wrapT=THREE.RepeatWrapping;
 map.anisotropy=8;
 const normalMap=loader.load(asphaltNormalUrl);
 normalMap.wrapS=normalMap.wrapT=THREE.RepeatWrapping;
 normalMap.anisotropy=8;
 const roughnessMap=loader.load(asphaltRoughUrl);
 roughnessMap.wrapS=roughnessMap.wrapT=THREE.RepeatWrapping;
 roughnessMap.anisotropy=4;
 for(const texture of [map,normalMap,roughnessMap])texture.userData.persistent=true;
 return surfaces={map,normalMap,roughnessMap};
}

// Loose gravel and dirt on the road shoulders, also shared by every track.
let vergeSurface=null;
function roadVerge(){
 if(vergeSurface)return vergeSurface;
 const map=loader.load(sandDiffUrl);
 map.colorSpace=THREE.SRGBColorSpace;
 map.wrapS=map.wrapT=THREE.RepeatWrapping;
 map.anisotropy=8;
 const normalMap=loader.load(sandNormalUrl);
 normalMap.wrapS=normalMap.wrapT=THREE.RepeatWrapping;
 normalMap.anisotropy=4;
 for(const texture of [map,normalMap])texture.userData.persistent=true;
 return vergeSurface={map,normalMap};
}

// Paint sits a little above the asphalt so it never flickers against it.
const PAINT_LIFT=.025;
const TILE=4;

// A 30 m three-lane road: photo asphalt with a crown, worn wheel tracks,
// painted edge lines and lane dashes, and a red/white kerb on both sides.
export function createRaceRoad(scene,{trackPoint,length,halfWidth=15,color=0x43505b,theme='mountain',segments=720,rampHeight=()=>0,lite=false}){
 const crown=offset=>.09*(1-(offset/halfWidth)**2);
 // Asphalt photos are mid grey, so lift the track colour towards it.
 const tint=new THREE.Color(color);
 if(theme==='space')tint.multiplyScalar(1.2);
 else tint.lerp(new THREE.Color(0xffffff),theme==='mountain'?.3:.2);

 const columns=[];
 for(let offset=-halfWidth;offset<=halfWidth+.001;offset+=1.5)columns.push(offset);
 const rows=segments+1;
 const positions=new Float32Array(columns.length*rows*3),uvs=new Float32Array(columns.length*rows*2),colors=new Float32Array(columns.length*rows*3);
 const indices=[];
 const laneWear=[-10,0,10].flatMap(centre=>[centre-1.75,centre+1.75]);
 for(let i=0;i<rows;i++){
  const distance=i/segments*length;
  for(let c=0;c<columns.length;c++){
   const offset=columns[c],p=trackPoint(distance,offset),index=i*columns.length+c;
   positions[index*3]=p.x;positions[index*3+1]=p.y+crown(offset);positions[index*3+2]=p.z;
   uvs[index*2]=offset/TILE;uvs[index*2+1]=distance/TILE;
   let wear=0;
   for(const track of laneWear){const delta=offset-track;wear=Math.max(wear,Math.exp(-delta*delta/(2*1.15*1.15)));}
   const grain=.96+(((Math.sin(p.x*12.9898+p.z*78.233)*43758.5453)%1+1)%1)*.07;
   let shade=grain*(1-.2*wear);
   if(Math.abs(offset)>halfWidth-1.4)shade*=.92;
   colors[index*3]=colors[index*3+1]=colors[index*3+2]=shade;
  }
 }
 for(let i=0;i<segments;i++)for(let c=0;c<columns.length-1;c++){
  const a=i*columns.length+c,b=a+1,d=a+columns.length,e=d+1;
  indices.push(a,b,d,b,e,d);
 }
 const geometry=new THREE.BufferGeometry();
 geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
 geometry.setAttribute('uv',new THREE.BufferAttribute(uvs,2));
 geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
 geometry.setIndex(indices);
 geometry.computeVertexNormals();
 // Phones keep the photo asphalt but skip the normal and roughness maps.
 const material=lite
  ? new THREE.MeshLambertMaterial({map:roadSurfaces().map,color:tint,vertexColors:true})
  : new THREE.MeshStandardMaterial({...roadSurfaces(),color:tint,roughness:1,metalness:0,vertexColors:true});
 if(!lite)material.normalScale.set(.7,.7);
 const road=new THREE.Mesh(geometry,material);
 road.name='Photo asphalt race road';
 road.receiveShadow=true;
 scene.add(road);

 // Painted markings in one mesh: solid edge lines plus dashed lane lines.
 const paint={positions:[],uvs:[],indices:[]};
 function stripe(from,to,offset,width){
  const steps=Math.max(1,Math.ceil((to-from)/2)),base=paint.positions.length/3;
  for(let k=0;k<=steps;k++){
   const distance=from+(to-from)*k/steps;
   for(const side of [-width/2,width/2]){
    const at=offset+side,p=trackPoint(distance,at);
    paint.positions.push(p.x,p.y+crown(at)+PAINT_LIFT,p.z);
    paint.uvs.push(side<0?0:1,distance/4);
   }
  }
  for(let k=0;k<steps;k++){const a=base+k*2;paint.indices.push(a,a+1,a+2,a+1,a+3,a+2);}
 }
 for(const edge of [-13.6,13.6])stripe(0,length,edge,.16);
 for(const lane of [-5,5])for(let distance=0;distance<length;distance+=8)stripe(distance,distance+3.4,lane,.15);
 const paintGeometry=new THREE.BufferGeometry();
 paintGeometry.setAttribute('position',new THREE.Float32BufferAttribute(paint.positions,3));
 paintGeometry.setAttribute('uv',new THREE.Float32BufferAttribute(paint.uvs,2));
 paintGeometry.setIndex(paint.indices);
 paintGeometry.computeVertexNormals();
 const paintMaterial=lite
  ? new THREE.MeshLambertMaterial({color:0xf4f1e4,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})
  : new THREE.MeshStandardMaterial({color:0xf4f1e4,roughness:.62,metalness:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 const markings=new THREE.Mesh(paintGeometry,paintMaterial);
 markings.name='Lane lines and edge markings';
 scene.add(markings);

 // Dirt shoulders run from the kerb down to the ground, so the road edge
  // never floats over a gap in the terrain.
  const vergeColumns=[-23.5,-22,-20,-18,-16.5,-15.2,15.2,16.5,18,20,22,23.5];
  const vergePositions=[],vergeUvs=[],vergeColors=[],vergeIndices=[];
  for(const side of [-1,1]){
   const columns=vergeColumns.filter(offset=>Math.sign(offset)===side);
   const base=vergePositions.length/3;
   for(let i=0;i<rows;i++){
    const distance=i/segments*length;
    for(const offset of columns){
     const p=trackPoint(distance,offset),drop=Math.min(2,Math.max(0,Math.abs(offset)-halfWidth)*.18);
     vergePositions.push(p.x,p.y-drop,p.z);
     vergeUvs.push(offset/6,distance/6);
     const grain=.88+(((Math.sin(p.x*18.71+p.z*31.33)*43758.5453)%1+1)%1)*.18;
     const shade=grain*(Math.abs(offset)>halfWidth+2?1:.9);
     vergeColors.push(shade,shade,shade);
    }
   }
   for(let i=0;i<segments;i++)for(let c=0;c<columns.length-1;c++){
    const a=base+i*columns.length+c,b=a+1,d=a+columns.length,e=d+1;
    vergeIndices.push(a,b,d,b,e,d);
   }
  }
  const vergeGeometry=new THREE.BufferGeometry();
  vergeGeometry.setAttribute('position',new THREE.Float32BufferAttribute(vergePositions,3));
  vergeGeometry.setAttribute('uv',new THREE.Float32BufferAttribute(vergeUvs,2));
  vergeGeometry.setAttribute('color',new THREE.Float32BufferAttribute(vergeColors,3));
  vergeGeometry.setIndex(vergeIndices);
  vergeGeometry.computeVertexNormals();
  const vergeTint=theme==='ice'?0xdfe9ee:theme==='desert'?0xba9a6d:theme==='space'?0x4c4b5e:0x99886b;
  const vergeMaterial=lite
   ? new THREE.MeshLambertMaterial({map:roadVerge().map,color:vergeTint,vertexColors:true})
   : new THREE.MeshStandardMaterial({...roadVerge(),color:vergeTint,roughness:1,metalness:0,vertexColors:true});
  if(!lite)vergeMaterial.normalScale.set(.5,.5);
  const verge=new THREE.Mesh(vergeGeometry,vergeMaterial);
  verge.name='Dirt road shoulders';
  verge.receiveShadow=true;
  scene.add(verge);

 // Raised red/white kerbs, one instanced mesh per colour for both sides.
 const kerbGeometry=new THREE.BoxGeometry(1,1,1),matrix=new THREE.Matrix4(),rotation=new THREE.Matrix4();
 for(const white of [false,true]){
  const spots=[];
  for(let step=0;step*4.5<length;step++){
   if((step%2===0)!==white)continue;
   for(const side of [-1,1]){
    const p=trackPoint(step*4.5+2.25,side*(halfWidth+.15));
    spots.push({p,yaw:p.yaw});
   }
  }
  if(!spots.length)continue;
  const kerbMaterial=lite
   ? new THREE.MeshLambertMaterial({color:white?0xf1ece0:0xd0473f})
   : new THREE.MeshStandardMaterial({color:white?0xf1ece0:0xd0473f,roughness:.55,metalness:0});
  const kerbs=new THREE.InstancedMesh(kerbGeometry,kerbMaterial,spots.length);
  spots.forEach((spot,i)=>{matrix.makeScale(1.35,.13,4.5);rotation.makeRotationY(spot.yaw);matrix.premultiply(rotation);matrix.setPosition(spot.p.x,spot.p.y+.065,spot.p.z);kerbs.setMatrixAt(i,matrix);});
  kerbs.name=white?'White kerb blocks':'Red kerb blocks';
  kerbs.castShadow=true;kerbs.receiveShadow=true;
  kerbs.computeBoundingSphere();
  scene.add(kerbs);
 }
 return {road,markings,verge};
}
