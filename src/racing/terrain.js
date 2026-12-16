import * as THREE from 'three';
import {terrainUVs} from './terrain-material.js';

import {RACE_BLOCK_SIZE,raceTerrainHeight,createRaceLandscape} from './landscape.js';
import {createSmoothRaceTerrain} from './terrain-smooth.js';
import {plantRaceForest} from './trees.js';

export function createRaceTerrain(scene,maps,{trackPoint,length,theme='mountain',smooth=false,terrainStep=4,forestStep=18,bushes=true,maxTexture=0,lite=false}={}){
 const landscape=trackPoint?createRaceLandscape(trackPoint,length):null,height=landscape?landscape.height:raceTerrainHeight;
 const themedType=(h)=>theme==='desert'?3:theme==='ice'?14:theme==='space'?25:(h-(landscape?74:0)>=58?14:h-(landscape?74:0)>14?2:h-(landscape?74:0)<=2?3:0);
 const positions=[],normals=[],uvs=[],colors=[],indices=[];
 function face(vertices,normal,type){const start=positions.length/3,shade=normal[1]>0?1:normal[0]!==0?.78:.65;
  for(const vertex of vertices){positions.push(...vertex);normals.push(...normal);colors.push(shade,shade,shade);}
  uvs.push(...terrainUVs(type,normal[1]));indices.push(start,start+1,start+2,start,start+2,start+3);
 }
 const step=RACE_BLOCK_SIZE,bottom=landscape?54:-20,heights=new Map(),key=(x,z)=>`${x},${z}`;
 if(!smooth)for(let x=-380;x<380;x+=step)for(let z=-380;z<380;z+=step){const h=height(x+step/2,z+step/2);if(h!==null)heights.set(key(x,z),h);}
 if(!smooth)for(let x=-380;x<380;x+=step)for(let z=-380;z<380;z+=step){const h=heights.get(key(x,z));if(h===undefined)continue;const X=x+step,Z=z+step,type=themedType(h);
  face([[x,h,Z],[X,h,Z],[X,h,z],[x,h,z]],[0,1,0],type);
  for(const [dx,dz,n] of [[step,0,[1,0,0]],[-step,0,[-1,0,0]],[0,step,[0,0,1]],[0,-step,[0,0,-1]]]){
   const adjacent=heights.get(key(x+dx,z+dz))??bottom;
   for(let y=adjacent;y<h;y+=step){const top=Math.min(y+step,h),sideType=type===0?(top===h?0:y>=h-6?1:2):type;
    if(dx>0)face([[X,y,Z],[X,y,z],[X,top,z],[X,top,Z]],n,sideType);
    else if(dx<0)face([[x,y,z],[x,y,Z],[x,top,Z],[x,top,z]],n,sideType);
    else if(dz>0)face([[x,y,Z],[X,y,Z],[X,top,Z],[x,top,Z]],n,sideType);
    else face([[X,y,z],[x,y,z],[x,top,z],[X,top,z]],n,sideType);
   }
  }
 }
 // Phones draw the shared block atlas with a cheap lit material: the colours
 // and cut-out leaves stay, the bump and PBR layers are dropped.
 const material=lite
  ? new THREE.MeshLambertMaterial({map:maps.map,vertexColors:true,alphaTest:.45})
  : new THREE.MeshStandardMaterial({...maps,vertexColors:true,roughness:1,bumpScale:.035,alphaTest:.45});
 let terrain;
 if(smooth){terrain=createSmoothRaceTerrain(scene,height,{theme,step:terrainStep,lite}).mesh;terrain.userData.height=height;}
 else{const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geometry.setIndex(indices);geometry.computeBoundingSphere();
  terrain=new THREE.Mesh(geometry,material);terrain.userData.height=height;terrain.name='Race Island block terrain';scene.add(terrain);}
 // Reuse JesseWorld's block atlas for instanced trees and village buildings.
 const batches=new Map(),unit=new THREE.BoxGeometry(1,1,1);
 function block(type,x,y,z,w=1,h=1,d=1){if(!batches.has(type))batches.set(type,[]);batches.get(type).push([x,y,z,w,h,d]);}
 // Trees and bushes are real models from the rpg nature kit and load after the
  // ground, so the race can start at once. The grid with a random skip leaves
  // glades instead of an even carpet, and keeps the road and villages clear.
  const forest=[],hash=(x,z)=>{const value=Math.sin(x*12.9898+z*78.233)*43758.5453;return value-Math.floor(value);};
  for(let gx=-360;gx<=360;gx+=forestStep)for(let gz=-360;gz<=360;gz+=forestStep){
  const roll=hash(gx,gz);
  if(roll<.5)continue;
  const x=Math.round(gx+(roll-.5)*12),z=Math.round(gz+(hash(gz,gx)-.5)*12);
  if(Math.hypot(x,z)>366)continue;
  const ground=height(x,z);
  if(ground===null||ground<4||landscape?.nearRoad(x,z)||theme==='space'||theme==='desert')continue;
  // Keep the villages clear, so trees don't grow through houses.
  if([0,1,2,3].some(v=>{const angle=v*Math.PI/2+.3;return Math.abs(x-Math.sin(angle)*295)<32&&Math.abs(z-Math.cos(angle)*295)<36;}))continue;
  const pine=hash(z,x)>.55||ground-(landscape?74:0)>22;
  forest.push({file:`${pine?'Pine':'CommonTree'}_${1+Math.floor(hash(x,z)*5)%5}`,x,y:ground,z,height:(pine?15:12)*(.8+hash(z,x+z)*.5),rotation:hash(x-z,x)*6.283});
  if(!bushes||hash(x+z,x-z)<.75)continue;
  const bushX=Math.round(x+Math.cos(roll*12)*7),bushZ=Math.round(z+Math.sin(roll*12)*7),bushGround=height(bushX,bushZ);
  if(bushGround!==null&&bushGround>4&&!landscape?.nearRoad(bushX,bushZ,4))forest.push({file:'Bush_Common',x:bushX,y:bushGround,z:bushZ,height:2.2+hash(bushX,bushZ)*.8,rotation:hash(x,z)*6.283});
 }
   if(forest.length)plantRaceForest(scene,forest,{maxTexture,lite}).catch(()=>{});
 for(let v=0;v<4;v++){const a=v*Math.PI/2+.3;
  for(let i=0;i<9;i++){const x=Math.round(Math.sin(a)*295)+(i%3-1)*15,z=Math.round(Math.cos(a)*295)+(Math.floor(i/3)-1)*17,y=height(x,z);
   if(y===null||landscape?.nearRoad(x,z,35))continue;
   // Plaster/brick walls, wooden corners, square glass windows, stepped slate roofs.
   for(let level=0;level<7;level++)for(let offset=-5;offset<=5;offset++){
    const front=offset===0&&level<4?4:Math.abs(offset)===3&&(level===3||level===4)?8:i%2?9:10;
    block(front,x+offset,y+level+.5,z+5);block(i%2?9:10,x+offset,y+level+.5,z-5);
    if(Math.abs(offset)<5){block(i%2?9:10,x-5,y+level+.5,z+offset);block(i%2?9:10,x+5,y+level+.5,z+offset);}
   }
   for(let layer=0;layer<5;layer++){const half=6-layer;for(let dx=-half;dx<=half;dx++)for(let dz=-6;dz<=6;dz++)block(20,x+dx,y+7.5+layer,z+dz);}
   for(const dx of [-5,5])for(const dz of [-5,5])block(4,x+dx,y+3.5,z+dz,1,7,1);
   for(let level=0;level<4;level++)block(9,x+3,y+10.5+level,z-2);
   for(let dz=6;dz<10;dz++)for(let dx=-1;dx<=1;dx++)block(13,x+dx,y+.05,z+dz,1,.1,1);
  }
 }
 const matrix=new THREE.Matrix4();
 for(const [type,blocks]of batches){const geo=unit.clone(),uv=geo.getAttribute('uv');
  // BoxGeometry stores four vertices per face: +X,-X,+Y,-Y,+Z,-Z.
  for(let side=0;side<6;side++){const tile=terrainUVs(type,side===2?1:side===3?-1:0);const order=[3,2,0,1];for(let vertex=0;vertex<4;vertex++)uv.setXY(side*4+vertex,tile[order[vertex]*2],tile[order[vertex]*2+1]);}
  // The atlas material uses vertex colours, so give the blocks face shading (white would clip).
  const tints=[.9,.9,.72,1,.82,.78],colors=new Float32Array(24*3);
  for(let side=0;side<6;side++)for(let vertex=0;vertex<4;vertex++){const offset=(side*4+vertex)*3,shade=tints[side];colors[offset]=shade;colors[offset+1]=shade;colors[offset+2]=shade;}
  geo.setAttribute('color',new THREE.BufferAttribute(colors,3));
  const instances=new THREE.InstancedMesh(geo,material,blocks.length);blocks.forEach(([x,y,z,w,h,d],index)=>{matrix.makeScale(w,h,d);matrix.setPosition(x,y,z);instances.setMatrixAt(index,matrix);});instances.computeBoundingSphere();scene.add(instances);
 }
 unit.dispose();return terrain;
}
