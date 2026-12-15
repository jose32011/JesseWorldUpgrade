import * as THREE from 'three';

// Vehicle-scale equipment. Every barrel, optic and missile points along local +Z.
export function createRaceWeaponModel(kind){
 const root=new THREE.Group();root.name=`race-weapon-${kind}`;
 const metal=new THREE.MeshStandardMaterial({color:0x454e58,metalness:.85,roughness:.3});
 const dark=new THREE.MeshStandardMaterial({color:0x131a20,metalness:.65,roughness:.44});
 const silver=new THREE.MeshStandardMaterial({color:0xaab5bd,metalness:.9,roughness:.24});
 const paint=new THREE.MeshStandardMaterial({color:kind==='missile'?0x535d45:0x303e49,metalness:.55,roughness:.4});
 const amber=new THREE.MeshStandardMaterial({color:0xe8b94b,metalness:.5,roughness:.4});
 const glow=new THREE.MeshStandardMaterial({color:0x8defff,emissive:0x19bfdc,emissiveIntensity:2,metalness:.25,roughness:.15});
 const add=(parent,geometry,material,x,y,z,name)=>{const mesh=new THREE.Mesh(geometry,material);mesh.position.set(x,y,z);mesh.name=name||'';parent.add(mesh);return mesh;};
 const box=(parent,w,h,d,material,x=0,y=0,z=0,name)=>add(parent,new THREE.BoxGeometry(w,h,d),material,x,y,z,name);
 const tube=(parent,radius,length,material,x=0,y=0,z=0,name)=>{const m=add(parent,new THREE.CylinderGeometry(radius,radius,length,16),material,x,y,z,name);m.rotation.x=Math.PI/2;return m;};
 const ring=(parent,radius,z,material,x=0,y=0)=>add(parent,new THREE.TorusGeometry(radius,.035,6,16),material,x,y,z);
 if(kind==='projectile'){
  tube(root,.13,1.1,silver,0,0,0,'missile-body');
  const nose=add(root,new THREE.ConeGeometry(.13,.42,16),dark,0,0,.76,'missile-nose');nose.rotation.x=Math.PI/2;
  tube(root,.135,.12,amber,0,0,.3);tube(root,.1,.13,dark,0,0,-.59);
  for(let i=0;i<4;i++){const fin=box(root,.035,.45,.32,paint,0,0,-.4,'missile-fin');fin.rotation.z=i*Math.PI/2;}
  const flame=add(root,new THREE.ConeGeometry(.12,.65,12),new THREE.MeshBasicMaterial({color:0xffa942}),0,0,-.98,'rocket-exhaust');flame.rotation.x=-Math.PI/2;
  return root;
 }
 box(root,.66,.18,1.45,dark,0,-.4,0,'floating-mount');
 for(const z of [-.5,.5]){tube(root,.09,.14,silver,0,-.29,z);box(root,.76,.12,.15,metal,0,-.25,z);}
 if(kind==='missile'){
  box(root,.92,.8,1.6,paint,0,0,-.25,'armored-pod');
  box(root,1,.08,1.75,metal,0,.43,-.25);box(root,.94,.76,.08,dark,0,0,.59);
  for(const x of [-.23,.23])for(const y of [-.2,.2]){
   tube(root,.19,1.65,dark,x,y,-.18,'launch-tube');ring(root,.185,.67,silver,x,y);
   tube(root,.125,.9,silver,x,y,.3,'loaded-missile');
   const nose=add(root,new THREE.ConeGeometry(.125,.36,16),paint,x,y,.93,'missile-nose');nose.rotation.x=Math.PI/2;
   tube(root,.13,.07,amber,x,y,.58);
  }
  for(const side of [-1,1])for(let i=0;i<5;i++)box(root,.025,.22,.045,dark,side*.47,.03,-.75+i*.2,'pod-vent');
 }else if(kind==='laser'){
  box(root,.64,.57,1.2,paint,0,0,-.25,'laser-housing');
  tube(root,.25,1.8,metal,0,0,.5,'emitter-barrel');
  for(let i=0;i<7;i++)tube(root,.31,.055,dark,0,0,.05+i*.16,'cooling-fin');
  tube(root,.3,.22,silver,0,0,1.45);tube(root,.245,.025,glow,0,0,1.57,'laser-lens');ring(root,.27,1.59,dark);
  for(const side of [-1,1]){tube(root,.12,.85,dark,side*.35,0,-.25,'capacitor');tube(root,.07,.63,glow,side*.35,0,-.25,'energy-cell');}
  box(root,.22,.15,.35,dark,0,.38,.1,'sight');box(root,.13,.08,.02,glow,0,.39,.29);
 }else if(kind==='gun'){
  box(root,.6,.55,.9,paint,0,0,-.55,'receiver');tube(root,.29,.55,metal,0,0,-.05,'rotary-motor');
  const barrels=new THREE.Group();barrels.name='rotating-barrels';root.add(barrels);
  for(let i=0;i<6;i++){const a=i*Math.PI/3,x=Math.cos(a)*.19,y=Math.sin(a)*.19;
   tube(barrels,.065,1.8,metal,x,y,.95,'gun-barrel');tube(barrels,.043,.025,dark,x,y,1.86,'muzzle-bore');
  }
  for(const z of [.3,1.35]){tube(barrels,.3,.11,silver,0,0,z,'barrel-brace');tube(barrels,.245,.13,dark,0,0,z);}
  tube(root,.27,.65,dark,.43,-.05,-.55,'ammo-drum');
  for(let i=0;i<7;i++)tube(root,.04,.18,amber,.5,-.22+i*.07,-.08+i*.025,'ammo-belt');
  box(root,.18,.13,.35,dark,0,.36,-.3,'sight');
 }
 for(const side of [-1,1])for(const z of [-.6,.3])add(root,new THREE.SphereGeometry(.035,6,4),silver,side*.34,.22,z,'fastener');
 const flash=new THREE.Group();flash.name='muzzle-flash';flash.position.z=kind==='laser'?1.65:1.95;flash.visible=false;root.add(flash);
 const flashMaterial=new THREE.MeshBasicMaterial({color:kind==='laser'?0xbfffff:0xffdb8c,transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending});
 add(flash,new THREE.SphereGeometry(.18,8,6),flashMaterial,0,0,0);
 const flare=add(flash,new THREE.ConeGeometry(.25,.7,6),flashMaterial,0,0,.3);flare.rotation.x=Math.PI/2;
 return root;
}
