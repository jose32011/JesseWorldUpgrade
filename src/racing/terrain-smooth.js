import * as THREE from 'three';
import grassDiffUrl from '../assets/terrain/aerial_grass_rock_diff_1k.jpg';
import grassNormalUrl from '../assets/terrain/aerial_grass_rock_nor_gl_1k.jpg';
import rockDiffUrl from '../assets/terrain/rocky_terrain_02_diff_1k.jpg';
import rockNormalUrl from '../assets/terrain/rocky_terrain_02_nor_gl_1k.jpg';
import sandDiffUrl from '../assets/terrain/aerial_beach_01_diff_1k.jpg';
import sandNormalUrl from '../assets/terrain/aerial_beach_01_nor_gl_1k.jpg';

// Smooth race ground built from the same height function as the block terrain,
// painted with downloaded CC0 photo surfaces (Poly Haven).
const loader=new THREE.TextureLoader();
const caches=new Map();

function surfaces(diffUrl,normalUrl){
 const key=`${diffUrl}|${normalUrl}`;
 if(!caches.has(key)){
  const map=loader.load(diffUrl);
  map.colorSpace=THREE.SRGBColorSpace;
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.anisotropy=4;
  const normalMap=normalUrl?loader.load(normalUrl):null;
  if(normalMap){normalMap.wrapS=normalMap.wrapT=THREE.RepeatWrapping;normalMap.anisotropy=4;}
  caches.set(key,{map,normalMap});
 }
 return caches.get(key);
}

function materialFor(diffUrl,normalUrl,{repeat=7,normalScale=.8,roughness=1,color=null,lite=false}={}){
 const {map,normalMap}=surfaces(diffUrl,normalUrl);
 // Phones skip the normal map and PBR light maths: the photo ground still reads
 // the same, with a much smaller shader.
 const material=lite
  ? new THREE.MeshLambertMaterial({map,vertexColors:true})
  : new THREE.MeshStandardMaterial({map,normalMap,roughness,metalness:0,vertexColors:true});
 if(!lite)material.normalScale.set(normalScale,normalScale);
 if(color!==null)material.color.set(color);
 return material;
}

// Biome bands: 0 grass, 1 rock, 2 sand, 3 snow. Heights are measured from the
// flat plain of the island, like the block terrain does with its 74 m offset.
function bandFor(theme,heightValue,slope,radius){
 if(theme==='ice')return slope>1.3?1:3;
 if(theme==='desert')return slope>1.3?1:2;
 if(theme==='space')return 1;
 if(slope>1.15)return 1;
 // Sand belongs on the shore, not on cuttings where the road cuts a hill.
 if(heightValue<=2&&radius>300)return 2;
 if(heightValue<=30)return 0;
 if(heightValue<58)return 1;
 return 3;
}

export function createSmoothRaceTerrain(scene,height,{theme='mountain',step=4,extent=380,offset=74,lite=false}={}){
 const nodes=Math.round(2*extent/step)+1,edges=nodes-1,ground=new Float32Array(nodes*nodes),exists=new Uint8Array(nodes*nodes);
 for(let j=0;j<nodes;j++)for(let i=0;i<nodes;i++){
  const value=height(-extent+i*step,-extent+j*step),index=i+j*nodes;
  ground[index]=value===null?-70:value;
  exists[index]=value===null?0:1;
 }
 const positions=new Float32Array(nodes*nodes*3),uvs=new Float32Array(nodes*nodes*2),colors=new Float32Array(nodes*nodes*3);
 for(let j=0;j<nodes;j++)for(let i=0;i<nodes;i++){
  const index=i+j*nodes,x=-extent+i*step,z=-extent+j*step;
  positions[index*3]=x;positions[index*3+1]=ground[index];positions[index*3+2]=z;
  uvs[index*2]=x/16;uvs[index*2+1]=z/16;
  const tint=.9+((Math.sin(x*12.9898+z*78.233)*43758.5453)%1+1)%1*.2;
  colors[index*3]=tint;colors[index*3+1]=tint;colors[index*3+2]=tint;
 }
 const buckets=[[],[],[],[]];
 for(let j=0;j<edges;j++)for(let i=0;i<edges;i++){
  const a=i+j*nodes,b=a+1,c=a+nodes,d=c+1;
  if(!exists[a]||!exists[b]||!exists[c]||!exists[d])continue;
  const average=(ground[a]+ground[b]+ground[c]+ground[d])/4;
  const slope=Math.max(Math.abs(ground[a]-ground[d]),Math.abs(ground[b]-ground[c]))/step;
  const radius=Math.hypot(positions[a*3],positions[a*3+2]);
  buckets[bandFor(theme,average-offset,slope,radius)].push(a,c,b,b,c,d);
 }
 const geometry=new THREE.BufferGeometry();
 geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
 geometry.setAttribute('uv',new THREE.BufferAttribute(uvs,2));
 geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
 const index=[];
 const ranges=buckets.map(list=>{const start=index.length;for(const value of list)index.push(value);return {start,count:list.length};});
 geometry.setIndex(index);
 geometry.computeVertexNormals();
 // The photo grass is olive, so tint it green; the rock and sand get a little
  // warmth so the island reads as one place instead of three textures.
  const materials=[
  materialFor(grassDiffUrl,grassNormalUrl,{normalScale:.55,color:0x98e8b2,lite}),
  materialFor(rockDiffUrl,rockNormalUrl,{normalScale:1,roughness:.92,color:0xc9c2b4,lite}),
  materialFor(sandDiffUrl,sandNormalUrl,{normalScale:.4,color:0xe8dcbc,lite}),
  materialFor(sandDiffUrl,sandNormalUrl,{normalScale:.35,roughness:.88,color:0xf2f6fb,lite}),
 ];
 ranges.forEach((range,index)=>{if(range.count)geometry.addGroup(range.start,range.count,index);});
 const mesh=new THREE.Mesh(geometry,materials);
 mesh.name='Smooth race ground';
 mesh.receiveShadow=true;
 scene.add(mesh);

 // A cliff curtain under the coast keeps the island solid from the side. The
 // border nodes are sorted by angle, so the wall is one closed ribbon.
 const skirtPositions=[],skirtUvs=[],skirtIndices=[],bottom=-70;
 const quadExists=(ci,cj)=>ci>=0&&cj>=0&&ci<edges&&cj<edges&&exists[ci+cj*nodes]&&exists[ci+1+cj*nodes]&&exists[ci+(cj+1)*nodes]&&exists[ci+1+(cj+1)*nodes];
 const border=[];
 for(let j=0;j<nodes;j++)for(let i=0;i<nodes;i++){
  const index=i+j*nodes;if(!exists[index])continue;
  if(quadExists(i,j)&&quadExists(i-1,j)&&quadExists(i,j-1)&&quadExists(i-1,j-1))continue;
  const x=positions[index*3],z=positions[index*3+2];
  border.push({x,z,y:ground[index],angle:Math.atan2(z,x),radius:Math.hypot(x,z)});
 }
 border.sort((a,b)=>a.angle-b.angle);
 for(let index=0;index<border.length;index++){
  const from=border[index],to=border[(index+1)%border.length];
  const span=Math.hypot(to.x-from.x,to.z-from.z);
  if(span>step*2.6)continue;
  const base=skirtPositions.length/3;
  skirtPositions.push(from.x,from.y,from.z,to.x,to.y,to.z,to.x,bottom,to.z,from.x,bottom,from.z);
  skirtUvs.push(0,from.y/18,span/18,to.y/18,span/18,bottom/18,0,bottom/18);
  const cross=(to.x-from.x)*(bottom-from.y)-(bottom-from.y)*(to.z-from.z);
  if(cross>0)skirtIndices.push(base,base+1,base+2,base,base+2,base+3);
  else skirtIndices.push(base,base+2,base+1,base,base+3,base+2);
 }
 const skirtGeometry=new THREE.BufferGeometry();
 skirtGeometry.setAttribute('position',new THREE.Float32BufferAttribute(skirtPositions,3));
 skirtGeometry.setAttribute('uv',new THREE.Float32BufferAttribute(skirtUvs,2));
 skirtGeometry.setIndex(skirtIndices);
 skirtGeometry.computeVertexNormals();
 // The border zigzags between two wall directions, so draw both sides.
 const cliffMaterial=lite
  ? new THREE.MeshLambertMaterial({map:materials[1].map,color:0xa79c8b,side:THREE.DoubleSide})
  : new THREE.MeshStandardMaterial({map:materials[1].map,normalMap:materials[1].normalMap,roughness:.95,metalness:0,color:0xa79c8b,side:THREE.DoubleSide});
 if(!lite)cliffMaterial.normalScale.set(1,1);
 const cliff=new THREE.Mesh(skirtGeometry,cliffMaterial);
 cliff.name='Race cliff skirt';
 scene.add(cliff);
 return {mesh,cliff,height};
}
