import * as THREE from 'three';
import {terrainUVs} from './terrain-material.js';

// The asphalt stays at the physics height. Everything structural sits below it.
export function createRaceBridges(scene,{trackPoint,length,height,maps,theme='mountain',segments=720,lite=false}){
 const group=new THREE.Group();group.name='Race road foundations and bridges';scene.add(group);
 const material=lite
  ? new THREE.MeshLambertMaterial({map:maps.map,alphaTest:.45})
  : new THREE.MeshStandardMaterial({...maps,roughness:.9,bumpScale:.035});
 const positions=[],uvs=[],indices=[],sections=[];
 const groundAt=(x,z)=>height(x,z)??54;
 for(let i=0;i<=segments;i++){
  const distance=i/segments*length,left=trackPoint(distance,-15),right=trackPoint(distance,15);
  // Include all three lanes when choosing the foundation depth.
  const ground=Math.min(...[-15,-7,0,7,15].map(offset=>{const p=trackPoint(distance,offset);return groundAt(p.x,p.z); }));
  const elevated=left.y-ground>6;
  sections.push({left,right,bottom:elevated?left.y-1.2:Math.min(left.y-1.2,ground-.5),elevated});
 }
 function face(vertices,type=6){const start=positions.length/3;for(const p of vertices)positions.push(...p);uvs.push(...terrainUVs(type,0));indices.push(start,start+2,start+1,start,start+3,start+2);}
 for(let i=0;i<segments;i++){
  const a=sections[i],b=sections[i+1],L=a.left,R=a.right,l=b.left,r=b.right;
  face([[L.x,L.y-.035,L.z],[L.x,a.bottom,L.z],[l.x,b.bottom,l.z],[l.x,l.y-.035,l.z]]);
  face([[R.x,a.bottom,R.z],[R.x,R.y-.035,R.z],[r.x,r.y-.035,r.z],[r.x,b.bottom,r.z]]);
  face([[L.x,a.bottom,L.z],[R.x,a.bottom,R.z],[r.x,b.bottom,r.z],[l.x,b.bottom,l.z]]);
 }
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));geometry.setIndex(indices);geometry.computeVertexNormals();
 const deck=new THREE.Mesh(geometry,material);deck.name='Continuous concrete road deck and retaining walls';group.add(deck);
 const blockGeometry=new THREE.BoxGeometry(1,1,1),uv=blockGeometry.getAttribute('uv');
 for(let side=0;side<6;side++){const tile=terrainUVs(theme==='space'?19:6,side===2?1:side===3?-1:0),order=[3,2,0,1];for(let vertex=0;vertex<4;vertex++)uv.setXY(side*4+vertex,tile[order[vertex]*2],tile[order[vertex]*2+1]);}
 const blocks=[];
 function block(p,bottom,top,w,d,name){if(top<=bottom)return;blocks.push({x:p.x,y:(bottom+top)/2,z:p.z,w,h:top-bottom,d,yaw:p.yaw,name,bottom,top});}
 // Raised spans get block-built safety rails along both outer edges.
 for(let i=0;i<segments;i++)if(sections[i].elevated){
  const d=i/segments*length,next=(i+1)/segments*length;
  for(const offset of [-15.8,15.8]){
   const a=trackPoint(d,offset),b=trackPoint(next,offset),p=trackPoint((d+next)/2,offset);
   block(p,p.y+1.1,p.y+1.35,.3,Math.hypot(b.x-a.x,b.z-a.z)+.35,'bridge-rail');
   if(i%4===0)block(a,a.y-.2,a.y+1.4,.45,.45,'bridge-rail-post');
  }
 }
 const piers=[];
 for(let distance=0;distance<length;distance+=16){
  const p=trackPoint(distance),ground=Math.min(...[-10,0,10].map(offset=>{const q=trackPoint(distance,offset);return groundAt(q.x,q.z);}));
  if(p.y-ground<=6)continue;
  // Crossheads touch the deck underside; paired columns and wide footings
  // descend into the actual block surface, including under water.
  block(p,p.y-2.5,p.y-1.15,28,3,'bridge-crosshead');
  for(const offset of [-10,10]){
   const q=trackPoint(distance,offset),footGround=Math.min(...[-2,0,2].flatMap(dx=>[-2,0,2].map(dz=>groundAt(q.x+dx,q.z+dz))));
   const bottom=footGround-1,top=p.y-2.4;
   block(q,bottom,top,3,3,'bridge-pier');block(q,bottom-.5,bottom+1.5,6,6,'bridge-footing');piers.push({distance,offset,bottom,top,ground:footGround,deck:p.y-1.2});
  }
 }
 // The host's pit deck also gets a foundation down to the island.
 const pit=trackPoint(-12,-25),pitGround=Math.min(...[-5,0,5].flatMap(dx=>[-5,0,5].map(dz=>groundAt(pit.x+dx,pit.z+dz))));
 block({...pit,yaw:0},pitGround-.5,pit.y-3.4,10,10,'pit-foundation');
 if(blocks.length){const instances=new THREE.InstancedMesh(blockGeometry,material,blocks.length),matrix=new THREE.Matrix4(),rotation=new THREE.Matrix4();
  blocks.forEach((b,i)=>{matrix.makeScale(b.w,b.h,b.d);rotation.makeRotationY(b.yaw);matrix.premultiply(rotation);matrix.setPosition(b.x,b.y,b.z);instances.setMatrixAt(i,matrix);});instances.name='Bridge piers crossheads footings and pit foundation';instances.computeBoundingSphere();group.add(instances);
 }else blockGeometry.dispose();
 group.userData.piers=piers;return group;
}
