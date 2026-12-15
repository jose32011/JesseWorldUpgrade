import * as THREE from 'three';

// Race Island uses a separate scene with its sea at Y=72.
export function createRaceDock(scene,height){
 const group=new THREE.Group();group.name='Race Island boat dock';
 const wood=new THREE.MeshStandardMaterial({color:0x99663e,roughness:.85});
 function box(x,y,z,w,h,d){
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),wood);
  mesh.position.set(x,y,z);group.add(mesh);
 }
 // East beach, beyond the road corridor. Steps descend to the landing.
 let shore=300;
 while(shore<400&&(height(shore+2,0)??-Infinity)>=73)shore+=2;
 const top=Math.max(73,height(shore,0)??73);
 const steps=Math.ceil((top-73)*2),end=shore+steps+22;
 for(let x=shore-4;x<=end;x++){
  const y=Math.max(73,top-Math.floor(Math.max(0,x-shore)/2));
  box(x,y-.25,0,1,.5,4);
  if(x%6===0)for(const z of [-1.5,1.5])box(x,(y+64)/2,z,.4,y-64,.4);
 }
 box(end-2,72.75,0,6,.5,14);
 for(const x of [end-4,end])for(const z of [-6,6])box(x,70,z,.5,9,.5);
 box(end-2,72.1,10,6,.6,2.8);
 for(const z of [8.5,11.5])box(end-2,72.7,z,6,.8,.3);
 for(const x of [end-5,end+1])box(x,72.7,10,.3,.8,3);
 box(end-2,72.8,10,.6,.2,3);
 scene.add(group);return group;
}
