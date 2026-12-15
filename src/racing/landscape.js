export const RACE_BLOCK_SIZE=2;
// Heights stay clear of the raised circuit and the four village clearings.
export function raceTerrainHeight(x,z){
 const r=Math.hypot(x,z),angle=Math.atan2(z,x),coast=365+Math.sin(angle*7)*9+Math.cos(angle*11)*5;
 if(r>coast)return null;
 for(let village=0;village<4;village++){const a=village*Math.PI/2+.3;if(Math.abs(x-Math.sin(a)*295)<=34&&Math.abs(z-Math.cos(a)*295)<=34)return 6;}
 if(r>coast-30)return Math.floor((6-(r-(coast-30))*.62)/2)*2;
 if(r>155)return 6;
 let peak=6;
 for(let i=0;i<9;i++){const a=i*2.4,px=Math.sin(a)*(65+(i%3)*23),pz=Math.cos(a)*(65+(i%3)*23),d=Math.max(Math.abs(x-px),Math.abs(z-pz));peak=Math.max(peak,6+(48+(i%4)*12)-d*.95);}
 return Math.max(6,Math.floor(peak/2)*2);
}

// Cache the route corridor on the same block grid as the world terrain.
// Neighbouring cells use the lowest road section to keep hills out of bends.
export function createRaceLandscape(trackPoint,length){
 const step=RACE_BLOCK_SIZE,corridor=new Map(),key=(x,z)=>Math.floor(x/step)*4096+Math.floor(z/step);
 for(let d=0;d<length;d+=2){const p=trackPoint(d);
  for(let dx=-40;dx<=40;dx+=step)for(let dz=-40;dz<=40;dz+=step){
   const x=Math.floor((p.x+dx)/step)*step+step/2,z=Math.floor((p.z+dz)/step)*step+step/2,r=Math.hypot(x-p.x,z-p.z);if(r>40)continue;
   const cellKey=key(x,z),ceiling=Math.floor((p.y-1+Math.max(0,r-23)*.6)/step)*step,previous=corridor.get(cellKey);
   if(!previous)corridor.set(cellKey,{ceiling,distance:r});else{previous.ceiling=Math.min(previous.ceiling,ceiling);previous.distance=Math.min(previous.distance,r);}
  }
 }
 return {height(x,z){const base=raceTerrainHeight(x,z);if(base===null)return null;return Math.min(base+74,corridor.get(key(x,z))?.ceiling??Infinity);},nearRoad(x,z,clearance=25){return (corridor.get(key(x,z))?.distance??Infinity)<clearance;}};
}
