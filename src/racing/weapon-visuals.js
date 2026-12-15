import {createRaceWeaponModel} from './weapon-models.js';
import * as THREE from 'three';
import {RACE_PICKUPS,RACE_WEAPONS} from './weapons.js';

const UP=new THREE.Vector3(0,1,0);
export function createRaceWeaponVisuals(scene,trackPoint,length){
 const library=new Map(['missile','laser','gun','projectile'].map(kind=>[kind,createRaceWeaponModel(kind)]));
 const pickups=[],rigs=new Map(),boostRigs=new Map(),effects=new THREE.Group(),blasts=new THREE.Group();
 scene.add(effects,blasts);
 const additive=(color,opacity=.8)=>new THREE.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,blending:THREE.AdditiveBlending});
 for(const pickup of RACE_PICKUPS){
  const root=new THREE.Group(),p=trackPoint(pickup.fraction*length,pickup.offset),color=pickup.kind==='boost'?0x59bfff:RACE_WEAPONS[pickup.kind]?.color||0x8cff75;
  root.position.set(p.x,p.y,p.z);root.rotation.y=p.yaw;scene.add(root);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(3,.18,6,24),new THREE.MeshBasicMaterial({color}));ring.position.y=3.5;root.add(ring);
  const halo=new THREE.Mesh(new THREE.TorusGeometry(3.6,.07,6,24),additive(color,.65));halo.position.y=3.5;root.add(halo);
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=160;const ctx=canvas.getContext('2d');ctx.fillStyle='#071724';ctx.fillRect(0,0,512,160);ctx.strokeStyle='#'+color.toString(16).padStart(6,'0');ctx.lineWidth=10;ctx.strokeRect(5,5,502,150);ctx.fillStyle=ctx.strokeStyle;ctx.textAlign='center';ctx.font='bold 44px system-ui';ctx.fillText(pickup.kind==='boost'?'SPEED BOOST':RACE_WEAPONS[pickup.kind].name.toUpperCase(),256,72);ctx.font='26px system-ui';ctx.fillText('DRIVE THROUGH',256,120);
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(7,2.2),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(canvas),side:THREE.DoubleSide}));sign.position.y=7;root.add(sign);
  const pad=new THREE.Mesh(new THREE.BoxGeometry(6,.08,5),new THREE.MeshBasicMaterial({color}));pad.position.y=.12;root.add(pad);
  pickups.push({ring,halo,sign});
 }
 // Beams, rockets and blast meshes are pooled, so a frame never allocates.
 const beams=[],rockets=[],direction=new THREE.Vector3(),beamGeometry=new THREE.CylinderGeometry(.5,.5,1,8,1,true);let beamCount=0,rocketCount=0;
 function beam(from,to,color,width,opacity){
  const span=direction.subVectors(to,from).length();
  if(span<.01)return;
  let mesh=beams[beamCount++];
  if(!mesh){mesh=new THREE.Mesh(beamGeometry,additive(color,opacity));effects.add(mesh);beams.push(mesh);}
  mesh.visible=true;mesh.material.color.setHex(color);mesh.material.opacity=opacity;
  mesh.position.copy(from).add(to).multiplyScalar(.5);
  mesh.scale.set(width,span,width);
  mesh.quaternion.setFromUnitVectors(UP,direction.divideScalar(span));
 }
 // Puffs and shockwaves share one pool: both grow and fade, then return to it.
 const sphereGeometry=new THREE.SphereGeometry(1,10,8),ringGeometry=new THREE.TorusGeometry(1,.055,4,32);
 const live=[],free=[];
 function spawn(kind,position,color,size,life,grow,peak){
  let item=free.pop();
  if(!item){
   const mesh=new THREE.Mesh(kind==='ring'?ringGeometry:sphereGeometry,additive(color));
   if(kind==='ring')mesh.rotation.x=-Math.PI/2;
   mesh.renderOrder=3;mesh.frustumCulled=false;blasts.add(mesh);item={mesh,kind};
  }
  item.mesh.visible=true;item.mesh.material.color.setHex(color);item.mesh.material.opacity=peak;
  item.mesh.position.copy(position);item.mesh.scale.setScalar(size);
  if(kind==='ring'){item.mesh.position.y+=.25;item.mesh.scale.z=.9;}
  item.age=0;item.life=life;item.size=size;item.grow=grow;item.peak=peak;live.push(item);
 }
 const puff=(position,color,size,life,grow,peak)=>spawn('puff',position,color,size,life,grow,peak);
 const shockwave=(position,color,size,life)=>spawn('ring',position,color,size,life,1.7,.55);
 // Two exhaust flames per car: a wide blue plume and a bright core.
 function boostRig(car){
  let rig=boostRigs.get(car);
  if(rig)return rig;
  rig=new THREE.Group();rig.visible=false;rig.userData.flames=[];
  for(const side of [-1,1])for(const [radius,span,color,opacity] of [[.44,3.6,0x1f7dff,.32],[.22,2.3,0xd9f5ff,.92]]){
   const mesh=new THREE.Mesh(new THREE.ConeGeometry(radius,1,14,1,true),additive(color,opacity));
   mesh.rotation.x=-Math.PI/2;mesh.position.set(side*.95,-.5,-2.35-span/2);mesh.scale.y=span;
   rig.add(mesh);rig.userData.flames.push({mesh,span});
  }
  scene.add(rig);boostRigs.set(car,rig);return rig;
 }
 function point(distance,offset,height){const p=trackPoint(distance,offset);return new THREE.Vector3(p.x,p.y+height,p.z);}
 const states=new WeakMap();
 let previousTime=0;
 return {update(cars,time){
  const dt=Math.max(.001,Math.min(.1,time-previousTime));previousTime=time;
  beamCount=0;rocketCount=0;
  for(const {ring,halo,sign} of pickups){ring.rotation.z=time;halo.rotation.z=-time*.7;halo.scale.setScalar(1+Math.sin(time*2.4)*.06);sign.position.y=7+Math.sin(time*2)*.3;}
  for(let i=live.length-1;i>=0;i--){
   const item=live[i],k=(item.age+=dt)/item.life;
   if(k>=1){item.mesh.visible=false;live.splice(i,1);free.push(item);continue;}
   if(item.kind==='ring'){const size=item.size*(1+k*1.7);item.mesh.scale.set(size,size,.9);}
   else item.mesh.scale.setScalar(item.size*(1+k*(item.grow-1)));
   item.mesh.material.opacity=(1-k)*item.peak;
  }
  for(const car of cars){
   let rig=rigs.get(car);if(!rig){rig=new THREE.Group();scene.add(rig);rigs.set(car,rig);}
   if(rig.userData.weapon!==car.weapon){rig.clear();rig.userData.weapon=car.weapon;
    if(library.has(car.weapon))for(const side of [-1,1]){const model=library.get(car.weapon).clone(true);model.position.x=side*2.05;rig.add(model);}
   }
   const firing=car.shotFlash>0;
   for(const model of rig.children){model.position.z=firing?-.08*Math.sin(time*80):0;model.traverse(part=>{if(part.name==='rotating-barrels')part.rotation.z+=dt*(firing?45:2);if(part.name==='muzzle-flash'){part.visible=firing&&car.weapon!=='missile';part.scale.setScalar(.8+Math.sin(time*110)*.25);part.rotation.z=time*35;}});}
   rig.visible=!!car.weapon&&car.ammo>0&&!car.falling;rig.position.copy(car.root.position);rig.position.y+=1.25+Math.sin(time*3+car.seed)*.08;rig.rotation.y=car.root.rotation.y;
   const previous=states.get(car)||{weapon:car.weapon,ammo:car.ammo||0,boosting:false,damage:car.damage||0};
   // Ammo only drops when a shot leaves the barrel; a weapon change or a
   // respawn refills it, so those do not flash.
   const fired=previous.weapon===car.weapon&&car.weapon?previous.ammo-(car.ammo||0):0;
   if(fired>0){
    for(const side of [-1,1])puff(point(car.distance+2,car.offset+side*2.05,car.height+1.25),car.weapon==='laser'?0xd8ffff:0xffd27a,.42,.12,2.1,.6);
    if(car.shotHit&&car.weapon!=='missile'&&car.shotRange){
     const hit=point(car.distance+car.shotRange,car.offset,car.height+1.25);
     puff(hit,car.weapon==='laser'?0x8bf6ff:0xffc15c,.7,.2,2.4,.55);puff(hit,0xffffff,.34,.12,2,.3);
    }
   }
   if((car.damage||0)>(previous.damage||0)+.01){
    const hit=point(car.distance,car.offset,car.height+1);
    puff(hit,0xff6a3d,.85,.24,2.6,.5);puff(hit,0xffe6a0,.45,.16,2,.4);
   }
   if(car.boosting&&!previous.boosting&&!car.falling){
    shockwave(point(car.distance,car.offset,car.height+.8),0x7fd3ff,2.3,.42);
    puff(point(car.distance-2.6,car.offset,car.height+.6),0x9fe4ff,1.1,.22,2,.35);
   }
   previous.weapon=car.weapon;previous.ammo=car.ammo||0;previous.boosting=car.boosting;previous.damage=car.damage||0;states.set(car,previous);
   if(firing&&car.weapon!=='missile')for(const side of [-1,1]){
    const start=point(car.distance+2,car.offset+side*2.05,car.height+1.25),end=point(car.distance+(car.shotRange||40),car.offset,car.height+1.25);
    if(car.weapon==='laser'){
     beam(start,end,0x1cbbdf,.62,.34);beam(start,end,0x57f5ff,.2,.7);beam(start,end,0xe6ffff,.055,1);
    }else{
     const delta=end.clone().sub(start);
     for(let i=0;i<7;i++){const t=((time*9+i*.14)%1),a=start.clone().addScaledVector(delta,t),b=start.clone().addScaledVector(delta,Math.min(1,t+.045));beam(a,b,i%2?0xffe9a8:0xffc247,.06+.05*(1-t),.95);}
    }
   }
   for(const shot of car.projectiles||[]){
    let rocket=rockets[rocketCount++];
    if(!rocket){rocket=library.get('projectile').clone(true);scene.add(rocket);rockets.push(rocket);}
    rocket.visible=true;rocket.position.copy(point(shot.distance,shot.offset,shot.height));rocket.lookAt(point(shot.distance+3,shot.offset,shot.height));
    const flame=rocket.getObjectByName('rocket-exhaust');if(flame)flame.scale.y=.8+Math.sin(time*80)*.2;
    const tail=point(shot.distance-.55,shot.offset,shot.height);
    beam(tail,point(shot.distance-2.1,shot.offset,shot.height),0xff9a3d,.24,.8);
    beam(tail,point(shot.distance-1.35,shot.offset,shot.height),0xfff0c4,.12,.95);
    puff(point(shot.distance-2.4,shot.offset,shot.height),0xb9c2cc,.22,.45,2.8,.13);
   }
   const boost=boostRig(car),flicker=1+Math.sin(time*54+car.seed*4)*.12+Math.sin(time*91+car.seed)*.06;
   boost.visible=!!car.boosting&&!car.falling;
   if(boost.visible){
    boost.position.copy(car.root.position);boost.position.y+=1.25;boost.rotation.y=car.root.rotation.y;
    for(const flame of boost.userData.flames){
     const span=flame.span*flicker;
     flame.mesh.scale.set(1+Math.sin(time*40+car.seed)*.08,span,1+Math.sin(time*40+car.seed)*.08);
     flame.mesh.position.z=-2.35-span/2;
    }
    for(const side of [-1,1]){
     const lane=car.offset+side*.95;
     beam(point(car.distance-1.4,lane,car.height+.55),point(car.distance-5,lane,car.height+.55),0x2f9dff,.44,.45);
     beam(point(car.distance-5,lane,car.height+.55),point(car.distance-11,lane,car.height+.55),0x2f9dff,.17,.2);
    }
    // Air streaks make the extra speed readable from the chase camera.
    for(let i=0;i<6;i++){
     const lane=car.offset+Math.sin(time*7+car.seed*2+i*1.7)*2.7;
     const along=car.distance-4-((time*46+i*13+car.seed*11)%20),height=car.height+.5+Math.cos(i+time*3)*.6;
     beam(point(along,lane,height),point(along-1.7,lane,height),0x9fdcff,.09,.5);
    }
   }
  }
  for(let i=rocketCount;i<rockets.length;i++)rockets[i].visible=false;
  for(let i=beamCount;i<beams.length;i++)beams[i].visible=false;
 }};
}
