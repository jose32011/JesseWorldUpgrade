import * as THREE from 'three';
import {createPlayerAvatar} from './avatar/player-avatar.js';
import {PIECE_HEIGHTS} from './layout.js';
import {marbleTexture} from './textures.js';
import {liteMaterialFrom} from '../mobile-graphics.js';

export class ChessPieceLibrary {
 constructor(lite=false){
  // Phones use plain lit materials: the same carved look, much cheaper to draw.
  const mat=options=>lite?liteMaterialFrom(options):new THREE.MeshStandardMaterial(options);
  // Carved stone look: pale marble for white, dark polished marble for black.
  this.marbleWhite=marbleTexture({base:'#f8f1e2',vein:'#d5c6aa',shade:'#b8a688',size:128});
  this.marbleBlack=marbleTexture({base:'#202730',vein:'#4d5866',shade:'#0b0f14',size:128});
  this.materials={w:mat({map:this.marbleWhite,roughness:.3,metalness:.06}),b:mat({map:this.marbleBlack,roughness:.26,metalness:.3}),teal:mat({color:0x329b9b,roughness:.65}),silver:mat({color:0xc5dce3,roughness:.3,metalness:.65}),red:mat({color:0xa92d43,roughness:.65}),gold:mat({color:0xd7aa55,roughness:.3,metalness:.65}),amber:mat({color:0xffad35,roughness:.34,metalness:.32,emissive:0x482400,emissiveIntensity:.22}),eye:mat({color:0x151a1b,roughness:.2})};
  // Soft round contact shadow so the carved pieces sit on the squares.
  const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=64;
  const shadowCtx=shadowCanvas.getContext('2d'),shadowGradient=shadowCtx.createRadialGradient(32,32,2,32,32,31);
  shadowGradient.addColorStop(0,'rgba(0,0,0,0.62)');shadowGradient.addColorStop(0.62,'rgba(0,0,0,0.34)');shadowGradient.addColorStop(1,'rgba(0,0,0,0)');
  shadowCtx.fillStyle=shadowGradient;shadowCtx.fillRect(0,0,64,64);
  this.shadowTexture=new THREE.CanvasTexture(shadowCanvas);
  this.shadowMaterial=new THREE.MeshBasicMaterial({map:this.shadowTexture,transparent:true,depthWrite:false,opacity:.9});
  this.shadowGeometry=new THREE.CircleGeometry(.95,24);
  this.templates=new Map();this.sourceGeometry=[];this.images=null;
  for(const color of ['w','b'])for(const type of ['p','r','n','b','q','k'])this.templates.set(color+type,this.build(type,color));
  this.sourceGeometry=[];
 }
 geometry(g){this.sourceGeometry.push(g);return g;}
 mesh(root,g,mat,x=0,y=0,z=0){const m=new THREE.Mesh(this.geometry(g),mat);m.position.set(x,y,z);root.add(m);return m;}
 lathe(root,profile,mat){return this.mesh(root,new THREE.LatheGeometry(profile.map(p=>new THREE.Vector2(...p)),24),mat);}
 ball(root,r,mat,x,y,z=0){return this.mesh(root,new THREE.SphereGeometry(r,16,12),mat,x,y,z);}
 build(type,color){
  const root=new THREE.Group(),white=color==='w',body=this.materials[color],trim=white?this.materials.gold:this.materials.silver,accent=white?this.materials.red:this.materials.amber;
  const names={p:'Scout pawn',r:'Castle guardian',n:'Armoured knight',b:'Lantern bishop',q:'Star queen',k:'Crown king'};
  root.name=`${white?'White':'Black'} ${names[type]}`;
  const avatar=createPlayerAvatar({gender:type==='q'?'female':'male',outfit:type==='q'?'dress':'pants',hairstyle:type==='q'?'bob':'short',jacket:'town',skin:white?'#f5f3eb':'#343b45',hair:white?'#c6cbd0':'#111720',shirt:white?'#f1f1e9':'#222b35',pants:white?'#cbd1d5':'#151d27'});
  avatar.position.y=1.625;root.add(avatar);
  avatar.userData.limbs.forEach((limb,i)=>limb.name=`chess-limb-${i}`);
  // White uses crimson and gold; black uses bright amber and silver for clear contrast.
  const originalMaterials=new Set(),uniform=new Set([white?'f1f1e9':'222b35',white?'cbd1d5':'151d27']);
  avatar.traverse(o=>{if(o.isMesh){
   originalMaterials.add(o.material);const color=o.material.color.getHexString();
   o.material=uniform.has(color)?accent:
    ['f5f3eb','343b45','c6cbd0','111720'].includes(color)?body:
    ['243d46','79584d'].includes(color)?this.materials.eye:trim;
  }});for(const material of originalMaterials)material.dispose();
  const crownY=1.98;
  if(type==='p'){
   this.mesh(root,new THREE.CylinderGeometry(.25,.27,.12,20),body,0,crownY);
   this.ball(root,.075,trim,0,crownY+.1);
  }
  if(type==='r'){
   this.mesh(root,new THREE.CylinderGeometry(.29,.25,.25,16),body,0,crownY);
   for(let i=0;i<4;i++){const a=i*Math.PI/2;this.mesh(root,new THREE.BoxGeometry(.13,.18,.13),trim,Math.sin(a)*.22,crownY+.19,Math.cos(a)*.22);}
   this.mesh(root,new THREE.BoxGeometry(.48,.50,.12),body,-.37,1.04,-.23);
  }
  if(type==='n'){
   avatar.name='Mounted knight rider';avatar.scale.setScalar(.78);avatar.position.set(0,2.03,.08);
   // The rider sits astride the saddle; only the horse's legs walk.
   avatar.userData.limbs.forEach((limb,i)=>{
    limb.name=`rider-limb-${i}`;
    if(i%2===0){limb.rotation.x=-.42;limb.rotation.z=i===0?-.26:.26;}
    else limb.rotation.x=-.65;
   });
   this.mesh(avatar,new THREE.SphereGeometry(.28,16,12),body,0,.08);
   this.mesh(avatar,new THREE.BoxGeometry(.34,.055,.05),trim,0,.05,-.27);
   this.mesh(avatar,new THREE.ConeGeometry(.12,.38,12),trim,0,.40);
   this.mesh(avatar,new THREE.BoxGeometry(.4,.5,.10),trim,-.39,-.65,-.25);
   const horse=new THREE.Group();horse.name='Knight horse';root.add(horse);
   const torso=this.mesh(horse,new THREE.SphereGeometry(1,20,14),body,0,1.02,0);torso.scale.set(.30,.36,.62);
   const saddle=this.mesh(horse,new THREE.SphereGeometry(1,16,12),accent,0,1.27,.08);saddle.scale.set(.34,.14,.28);
   const neck=this.mesh(horse,new THREE.SphereGeometry(1,16,12),body,0,1.39,-.43);neck.scale.set(.20,.46,.22);neck.rotation.x=.32;
   const head=this.mesh(horse,new THREE.SphereGeometry(1,20,14),body,0,1.72,-.61);head.scale.set(.22,.23,.32);
   const muzzle=this.mesh(horse,new THREE.SphereGeometry(1,16,12),body,0,1.59,-.84);muzzle.scale.set(.18,.14,.23);
   for(const side of [-1,1]){
    this.mesh(horse,new THREE.ConeGeometry(.065,.25,12),body,side*.14,1.98,-.55);
    this.ball(horse,.04,trim,side*.205,1.75,-.70);
    const rein=this.mesh(horse,new THREE.CylinderGeometry(.015,.015,.65,8),trim,side*.20,1.48,-.40);rein.rotation.x=-.75;
   }
   for(let i=0;i<4;i++){
    const leg=new THREE.Group();leg.name=`chess-limb-${i}`;leg.position.set(i%2===0?-.21:.21,.76,i<2?-.38:.38);horse.add(leg);
    this.mesh(leg,new THREE.CylinderGeometry(.075,.055,.67,12),body,0,-.34);
    this.mesh(leg,new THREE.BoxGeometry(.15,.12,.20),trim,0,-.70,-.025);
   }
   for(let i=0;i<5;i++){
    const mane=this.mesh(horse,new THREE.SphereGeometry(1,12,8),trim,0,1.30+i*.14,-.27-i*.055);mane.scale.set(.075,.12,.14);
   }
   const tail=this.mesh(horse,new THREE.CylinderGeometry(.045,.085,.62,12),trim,0,.96,.69);tail.rotation.x=-.4;
  }
  if(type==='b'){
   this.mesh(root,new THREE.ConeGeometry(.27,.56,20),body,0,crownY+.18);
  }
  if(type==='q'||type==='k'){
   this.mesh(root,new THREE.CylinderGeometry(.29,.25,.15,24),trim,0,crownY+.03);
   const count=type==='q'?7:5;
   for(let i=0;i<count;i++){const a=i*Math.PI*2/count;this.mesh(root,new THREE.ConeGeometry(.065,type==='q'?.25:.21,12),trim,Math.sin(a)*.24,crownY+.22,Math.cos(a)*.24);}
   if(type==='k'){
    this.mesh(root,new THREE.BoxGeometry(.07,.30,.07),trim,0,crownY+.44);
    this.mesh(root,new THREE.BoxGeometry(.22,.06,.07),trim,0,crownY+.46);
   }else this.ball(root,.08,trim,0,crownY+.4);
   const cape=this.mesh(root,new THREE.SphereGeometry(1,16,12),accent,0,1.02,.16);cape.scale.set(.35,.56,.13);
  }
  const hand=avatar.userData.limbs[3],weapon=new THREE.Group();weapon.name='Chess weapon';weapon.position.set(0,-.43,-.08);hand.add(weapon);
  const shaft=type==='n'?1.15:type==='p'?.85:type==='b'||type==='q'?.8:.5;
  this.mesh(weapon,new THREE.CylinderGeometry(.025,.025,shaft,12),trim,0,shaft/2);
  if(type==='r')this.mesh(weapon,new THREE.BoxGeometry(.25,.18,.18),body,0,shaft+.08);
  else if(type==='b'||type==='q')this.ball(weapon,.10,trim,0,shaft+.12);
  else{
   this.mesh(weapon,new THREE.ConeGeometry(type==='p'||type==='n'?.065:.09,.30,12),trim,0,shaft+.15);
   if(type==='k')this.mesh(weapon,new THREE.BoxGeometry(.24,.04,.06),trim,0,.12);
  }
  // Keep the established collision heights and a comfortable gap between squares.
  const bounds=new THREE.Box3().setFromObject(root),scale=Math.min((PIECE_HEIGHTS[type]-.02)/bounds.max.y,.59/Math.max(Math.abs(bounds.min.x),Math.abs(bounds.max.x)));
  root.scale.setScalar(scale);root.rotation.y=white?0:Math.PI;
  return root;
 }
 create(type,color,clone=template=>template.clone(true)){
  const root=clone(this.templates.get(color+type));root.userData={limbs:[]};
  for(let i=0;i<4;i++)root.userData.limbs.push(root.getObjectByName(`chess-limb-${i}`));
  root.userData.weapon=root.getObjectByName('Chess weapon');
  root.userData.attackArm=root.getObjectByName(type==='n'?'rider-limb-3':'chess-limb-3')||root.userData.limbs[3]||null;
  root.userData.attackArmRest=root.userData.attackArm?root.userData.attackArm.rotation.x:0;
  root.userData.facing=color==='w'?0:Math.PI;
  root.rotation.set(0,root.userData.facing,0);
  const shadow=new THREE.Mesh(this.shadowGeometry,this.shadowMaterial);shadow.name='contact-shadow';shadow.rotation.x=-Math.PI/2;shadow.position.y=.06;shadow.renderOrder=1;root.add(shadow);
  return root;
 }
 pieceImage(type,color){
  if(!this.images){this.images={};let renderer;
   try{
    renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});renderer.setSize(192,192,false);renderer.setClearColor(0x000000,0);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;
    const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1.75,1.75,1.75,-1.75,.1,30);camera.position.set(4,3.2,6);camera.lookAt(0,1.45,0);
    scene.add(new THREE.HemisphereLight(0xe4f2ff,0x8a795d,2.6));const key=new THREE.DirectionalLight(0xffeed4,4);key.position.set(4,7,5);scene.add(key);
    for(const [id,template]of this.templates){const model=template.clone(true);if(id[0]==='w')model.rotation.y=Math.PI;scene.add(model);renderer.render(scene,camera);this.images[id]=renderer.domElement.toDataURL('image/png');scene.remove(model);}
   }catch{this.images={};}finally{renderer?.dispose();renderer?.forceContextLoss();}
  }
  return this.images[color+type]||null;
 }
 dispose(){for(const template of this.templates.values())template.traverse(o=>o.geometry?.dispose());for(const material of Object.values(this.materials))material.dispose();this.marbleWhite.dispose();this.marbleBlack.dispose();this.shadowTexture.dispose();this.shadowMaterial.dispose();this.shadowGeometry.dispose();}
}
