import * as THREE from 'three';

export function attachCraftedGear({root,limbs,gear,color,explorer=false}){
 if(!Object.keys(gear).length)return ()=>{};
 const geometries=new Set(),materials=new Map();
 const geometry=g=>{geometries.add(g);return g;};
 const box=geometry(new THREE.BoxGeometry(1,1,1)),ball=geometry(new THREE.SphereGeometry(1,16,12)),cylinder=geometry(new THREE.CylinderGeometry(1,1,1,12)),cone=geometry(new THREE.ConeGeometry(1,1,6));
 function material(tint,metal=false){const key=tint+metal;if(!materials.has(key))materials.set(key,new THREE.MeshStandardMaterial({color:tint,roughness:metal?.3:.8,metalness:metal?.65:0}));return materials.get(key);}
 function mesh(parent,g,xyz,scale,tint,metal=false){const m=new THREE.Mesh(g,material(tint,metal));m.position.set(...xyz);m.scale.set(...scale);m.castShadow=m.receiveShadow=true;parent.add(m);return m;}
 const block=(p,pos,size,tint,metal=false)=>mesh(p,box,pos,size,tint,metal);
 function group(parent,name,slot,pos){const g=new THREE.Group();g.name=name;g.userData.gearSlot=slot;g.position.set(...pos);parent.add(g);return g;}
 const brass='#d7b66d',leather='#614733',edge='#d9e5e9';
 const equippedWeapon=gear.weapon||gear.tool;
 if(equippedWeapon){
  const id=equippedWeapon,kind=id.replace(/^(wooden|stone|metal|crystal)-/,''),g=group(limbs[3],`Crafted ${id}`,gear.weapon?'weapon':'tool',explorer?[.030,-.512,-.063]:[.07,-.43,-.10]),tint=color(gear.weapon?'weapon':'tool');
  g.rotation.set(explorer ? -.10 : -.50, 0, explorer ? -.06 : -.18);
  // A blade points out of the fist, not back along the forearm: with the grip
  // axis vertical the attack swing swept the sword across the wearer's head.
  // Held forward, the same swing lifts it into a raised guard clear of the body.
  // A blade rests pointing up beside the shoulder; the wrist roll that turns it
  // into a downward slash lives with the avatar animation, which reads
  // gripBase so the pose stays correct if this mount changes.
  const bladed=kind==='sword'||id==='sword'||kind==='dagger';
  if(bladed){
   // Turn the blade on its own length so the chase camera sees its edge rather
   // than the flat face: the roll is about the grip axis, so it does not change
   // where the tip points, and the swing still tilts it forward the same way.
   g.rotation.y=Math.PI/2;
   g.userData.gripBase=g.rotation.clone();root.userData.weapon=g;
  }
  const isMetal=id.startsWith('metal-')||id==='sword',isWood=id.startsWith('wooden-'),isCrystal=id.startsWith('crystal-'),shaftColor=isWood?'#8c5f37':isCrystal?'#8fb6b0':isMetal?'#6a7277':'#777875',headColor=isWood?'#8c5f37':isCrystal?'#a9f4e6':isMetal?'#c5d1d4':'#989d9c';
  if(kind==='sword'||id==='sword'){
   const outline=new THREE.Shape([[-.065,.12],[-.075,.72],[0,.91],[.075,.72],[.065,.12]].map(p=>new THREE.Vector2(...p)));outline.closePath();
   const blade=geometry(new THREE.ExtrudeGeometry(outline,{depth:.035,bevelEnabled:true,bevelThickness:.009,bevelSize:.009,bevelSegments:1,steps:1}));
   mesh(g,blade,[0,0,-.018],[1,1,1],tint,true);
   block(g,[0,.44,-.029],[.018,.58,.012],edge,true);
   const guard=block(g,[0,.105,0],[.32,.045,.075],brass,true);guard.rotation.z=.06;
   mesh(g,cylinder,[0,-.015,0],[.035,.19,.035],leather);
   for(let i=0;i<5;i++)block(g,[0,-.085+i*.034,-.033],[.055,.012,.012],'#a48663');
   mesh(g,ball,[0,-.13,0],[.055,.05,.045],brass,true);
  }else if(kind==='bow'||id==='bow'){
   if(explorer)g.position.add(new THREE.Vector3(-.057,-.445,.003));
   for(const [y,rot] of [[.76,-.26],[.14,.26]]){const limb=block(g,[.10,y,0],[.055,.66,.06],headColor,true);limb.rotation.z=rot;}
   block(g,[.03,.45,0],[.075,.30,.08],tint);block(g,[.03,.45,-.048],[.05,.17,.02],leather);
   block(g,[.185,.45,0],[.012,1.24,.012],edge);
   for(const y of [1.06,-.16])mesh(g,ball,[.185,y,0],[.026,.026,.018],brass,true);
  }else if(kind==='lantern'||id==='lantern'){
   const glass=block(g,[0,.52,0],[.16,.34,.16],tint);glass.material=material(tint);glass.material.emissive.set(tint);glass.material.emissiveIntensity=.65;
   block(g,[0,.32,0],[.19,.05,.19],brass,true);
   for(const [dx,dz] of [[-1,0],[1,0],[0,-1],[0,1]])block(g,[dx*.085,.52,dz*.085],[.02,.36,.02],brass,true);
   block(g,[0,.72,0],[.19,.05,.19],brass,true);mesh(g,cone,[0,.79,0],[.11,.14,.11],brass,true);block(g,[0,.87,0],[.018,.08,.018],brass,true);
   mesh(g,geometry(new THREE.TorusGeometry(.076,.012,6,16,Math.PI)),[0,.92,0],[1,1,1],brass,true);
  }else if(kind==='dagger'){
   const outline=new THREE.Shape([[-.05,.08],[-.06,.44],[0,.60],[.06,.44],[.05,.08]].map(p=>new THREE.Vector2(...p)));outline.closePath();
   const blade=geometry(new THREE.ExtrudeGeometry(outline,{depth:.03,bevelEnabled:true,bevelThickness:.008,bevelSize:.008,bevelSegments:1,steps:1}));
   mesh(g,blade,[0,0,-.016],[1,1,1],headColor,true);block(g,[0,.34,-.026],[.014,.36,.01],edge,true);
   block(g,[0,.055,0],[.22,.035,.06],brass,true);mesh(g,cylinder,[0,-.02,0],[.032,.16,.032],leather);mesh(g,ball,[0,-.11,0],[.05,.045,.04],tint,true);
  }else if(['staff','hammer','pickaxe','spade','fishing-rod','axe','spear'].includes(kind)||id==='staff'){
   const staff=kind==='staff'||id==='staff',hammer=kind==='hammer',pickaxe=kind==='pickaxe',spade=kind==='spade',rod=kind==='fishing-rod',axe=kind==='axe',spear=kind==='spear';
   mesh(g,cylinder,[0,.12,0],[rod?.018:.027,1.35,rod?.018:.027],shaftColor);
   for(const y of [-.1,.05,.20])mesh(g,cylinder,[0,y,0],[.035,.045,.035],brass,true);
   // A band in the player's chosen colour, so every shafted tool shows its tint.
   block(g,[0,.60,0],[.06,.09,.06],tint,true);
   if(staff){
    const ring=geometry(new THREE.TorusGeometry(.13,.022,8,20));mesh(g,ring,[0,.88,0],[1,1,1],brass,true);
    const crystal=mesh(g,cone,[0,.88,0],[.09,.27,.09],tint,true);crystal.material=material(tint,true);crystal.material.emissive.set(tint);crystal.material.emissiveIntensity=.45;
    const lower=mesh(g,cone,[0,.72,0],[.07,.15,.07],tint,true);lower.rotation.z=Math.PI;
    for(const side of [-1,1]){const claw=block(g,[side*.105,.80,0],[.025,.21,.035],brass,true);claw.rotation.z=side*-.35;}
   }else if(hammer){
    block(g,[0,.90,0],[.43,.17,.20],headColor,true);block(g,[0,.90,-.012],[.12,.20,.22],headColor,true);
   }else if(pickaxe){
    const head=mesh(g,cylinder,[0,.92,0],[.035,.49,.035],headColor,true);head.rotation.z=Math.PI/2;
    for(const side of [-1,1]){const point=mesh(g,cone,[side*.24,.92,0],[.055,.22,.07],headColor,true);point.rotation.z=side===1?Math.PI/2:-Math.PI/2;}
   }else if(spade){
    mesh(g,box,[0,.88,0],[.24,.31,.08],headColor,true);mesh(g,cone,[0,.68,0],[.12,.17,.08],headColor,true).rotation.z=Math.PI;
   }else if(rod){
    const line=mesh(g,cylinder,[.13,.93,0],[.008,.64,.008],edge);line.rotation.z=-.48;
    mesh(g,ball,[.28,.63,0],[.045,.045,.045],tint);
   }else if(axe){
    block(g,[0,.70,0],[.095,.32,.15],brass,true);block(g,[.125,.70,0],[.19,.21,.11],headColor,true);
    block(g,[.225,.70,0],[.12,.30,.06],headColor,true);block(g,[.288,.70,0],[.03,.27,.045],edge,true);
    const spur=mesh(g,cone,[-.02,.70,0],[.045,.10,.10],headColor,true);spur.rotation.z=Math.PI/2;
    block(g,[0,.42,0],[.05,.22,.05],leather);
   }else if(spear){
    mesh(g,cone,[0,.93,0],[.075,.34,.05],headColor,true);block(g,[0,.76,0],[.09,.055,.09],brass,true);
    block(g,[0,.91,-.036],[.012,.20,.01],edge,true);for(let i=0;i<3;i++)block(g,[0,.16+i*.06,0],[.055,.025,.055],leather);
   }else{
    mesh(g,cylinder,[0,.81,0],[.045,.14,.045],brass,true);
    mesh(g,cone,[0,1.02,0],[.075,.32,.045],tint,true);
    block(g,[0,.96,-.041],[.014,.17,.012],edge,true);
   }
   mesh(g,cylinder,[0,-.57,0],[.035,.09,.035],brass,true);
  }
 }
 if(gear.shield&&(gear.shield==='shield'||gear.shield.endsWith('-shield'))){
  const g=group(limbs[1],`Crafted ${gear.shield}`,'shield',[-.13,-.34,-.16]);g.rotation.y=-.16;
  const shape=new THREE.Shape([[-.27,.30],[.27,.30],[.25,-.08],[0,-.40],[-.25,-.08]].map(p=>new THREE.Vector2(...p)));shape.closePath();
  const outline=geometry(new THREE.ExtrudeGeometry(shape,{depth:.055,bevelEnabled:true,bevelThickness:.012,bevelSize:.025,bevelSegments:2,steps:1}));
  mesh(g,outline,[0,0,-.04],[1,1,1],color('shield'));
  for(const x of [-.15,-.05,.05,.15])block(g,[x,.065,-.057],[.009,.44,.012],leather);
  block(g,[0,.08,-.075],[.48,.035,.025],brass,true);block(g,[0,-.03,-.078],[.035,.56,.025],brass,true);
  mesh(g,ball,[0,.08,-.095],[.075,.075,.045],edge,true);
  for(const side of [-1,1])for(const y of [.23,-.03])mesh(g,ball,[side*.20,y,-.065],[.018,.018,.014],brass,true);
 }
 if(gear.head==='iron-helm'){
  const g=group(root,'Crafted iron helm','head',[0,0,0]),tint=color('head');
  mesh(g,ball,[0,.10,.02],[.31,.26,.31],tint,true);
  mesh(g,cylinder,[0,-.01,.02],[.315,.05,.315],tint,true);
  block(g,[0,-.04,-.27],[.055,.20,.06],tint,true);
  for(const side of [-1,1])mesh(g,ball,[side*.235,.04,.06],[.075,.11,.19],tint,true);
  for(const [x,y] of [[-.19,.17],[.19,.17],[0,.30]])mesh(g,ball,[x,y,-.19],[.022,.022,.012],brass,true);
 }
 if(gear.head==='hood'){
  const g=group(root,'Crafted trail hood','head',[0,0,0]),tint=color('head');
  mesh(g,ball,[0,.08,.06],[.28,.21,.25],tint);
  for(const side of [-1,1])mesh(g,ball,[side*.22,-.08,.02],[.075,.24,.18],tint);
  mesh(g,ball,[0,-.31,.04],[.32,.075,.24],tint);
  for(const side of [-1,1])block(g,[side*.08,-.38,-.19],[.015,.13,.015],brass);
 }
 if(gear.chest==='coat'){
  const g=group(root,'Crafted ranger coat','chest',[0,0,0]);
  for(const side of [-1,1]){const lapel=block(g,[side*.10,-.47,-.195],[.10,.22,.035],leather);lapel.rotation.z=side*-.32;block(g,[side*.18,-.83,-.13],[.17,.12,.045],color('chest'));}
  for(const y of [-.58,-.69,-.80])mesh(g,ball,[0,y,-.213],[.018,.018,.012],brass,true);
 }
 if(gear.legs==='trousers')for(const i of [0,2]){
  const g=group(limbs[i],'Crafted trouser knee','legs',[0,-.29,-.12]);mesh(g,ball,[0,0,0],[.105,.12,.035],color('legs'));block(g,[0,-.09,-.025],[.13,.018,.012],leather);
 }
 if(gear.feet==='boots')for(const i of [0,2]){
  const g=group(limbs[i],'Crafted explorer boot','feet',[0,0,0]),tint=color('feet');
  mesh(g,ball,[0,-.48,0],[.14,.15,.16],tint);mesh(g,ball,[0,-.58,-.07],[.15,.085,.22],tint);
  block(g,[0,-.64,-.055],[.29,.045,.39],'#27393b');
  for(const y of [-.42,-.47,-.52])block(g,[0,y,-.158],[.13,.018,.025],brass);
 }
 if(gear.back==='travel-cloak'){
  const g=group(root,'Crafted travel cloak','back',[0,0,0]),tint=color('back');
  mesh(g,cone,[0,-.62,.28],[.46,.60,.28],tint);
  mesh(g,ball,[0,-.36,.22],[.33,.16,.16],tint);
  block(g,[0,-.35,.30],[.20,.055,.04],brass,true);
  for(const side of [-1,1])mesh(g,ball,[side*.145,-.35,.30],[.035,.035,.02],brass,true);
 }
 if(gear.back==='pack'){
  const g=group(root,'Crafted expedition pack details','back',[0,0,0]);
  const roll=mesh(g,cylinder,[0,-.32,.30],[.09,.48,.09],color('back'));roll.rotation.z=Math.PI/2;
  for(const side of [-1,1])block(g,[side*.15,-.32,.39],[.035,.16,.025],leather);
  block(g,[0,-.53,.43],[.08,.065,.025],brass,true);
 }
 // ---- Clothes: a straw hat, a workshop apron, wellies and a rain cloak. ----
 if(gear.head==='sun-hat'){
  const g=group(root,'Crafted straw sun hat','head',[0,0,0]),tint=color('head');
  mesh(g,cylinder,[0,.20,.01],[.40,.035,.40],tint);
  mesh(g,cylinder,[0,.30,.01],[.21,.19,.21],tint);
  mesh(g,cylinder,[0,.39,.01],[.215,.025,.215],color('back')||leather);
  block(g,[0,.28,-.19],[.20,.045,.03],'#8c5f37');
 }
 if(gear.chest==='work-apron'){
  const g=group(root,'Crafted workshop apron','chest',[0,0,0]),tint=color('chest');
  block(g,[0,-.66,-.196],[.40,.52,.03],tint);
  block(g,[0,-.50,-.214],[.26,.20,.025],tint);
  block(g,[0,-.55,-.208],[.23,.05,.04],leather);
  block(g,[0,-.82,-.222],[.26,.14,.025],leather);
  for(const side of [-1,1])block(g,[side*.125,-.40,.10],[.035,.34,.02],tint);
 }
 if(gear.feet==='wellies')for(const i of [0,2]){
  const g=group(limbs[i],'Crafted wellies','feet',[0,0,0]),tint=color('feet');
  mesh(g,cylinder,[0,-.46,0],[.155,.30,.16],tint);
  block(g,[0,-.63,-.05],[.30,.10,.40],tint);
  block(g,[0,-.675,-.05],[.305,.02,.405],'#253438');
  block(g,[0,-.31,0],[.16,.03,.17],'#e8e3cf');
 }
 if(gear.back==='rain-cloak'){
  const g=group(root,'Crafted rain cloak','back',[0,0,0]),tint=color('back');
  mesh(g,cone,[0,-.60,.26],[.42,.72,.30],tint);
  mesh(g,ball,[0,-.30,.18],[.30,.20,.16],tint);
  block(g,[0,-.305,.28],[.19,.05,.03],brass,true);
  block(g,[0,-.86,.30],[.44,.05,.03],color('back'));
 }
 // ---- Armour: leather, iron and crystal sets share one silhouette each. ----
 const armour=id=>id.split('-')[0];
 if(gear.head&&gear.head!=='iron-helm'&&gear.head!=='hood'&&gear.head!=='sun-hat'&&gear.head.endsWith('-helm')){
  const id=gear.head,tint=color('head'),metal=armour(id)!=='leather',g=group(root,`Crafted ${id}`,'head',[0,0,0]);
  mesh(g,ball,[0,.10,.02],[.30,.25,.30],tint,metal);
  mesh(g,cylinder,[0,-.005,.02],[.305,.06,.305],tint,metal);
  block(g,[0,-.05,-.255],[.06,.19,.06],tint,metal);
  for(const side of [-1,1])mesh(g,ball,[side*.24,.02,.06],[.07,.12,.17],tint,metal);
  if(armour(id)==='crystal'){
   for(const [x,y,z,s] of [[0,.34,-.02,.075],[0,.28,-.20,.05],[-.17,.24,-.12,.045],[.17,.24,-.12,.045]]){
    const shard=mesh(g,cone,[x,y,z],[s,s*2.1,s],tint,true);shard.material=material(tint,true);shard.material.emissive.set(tint);shard.material.emissiveIntensity=.5;
   }
  }else if(armour(id)==='iron'){
   const crest=block(g,[0,.36,.02],[.035,.16,.22],brass,true);crest.rotation.x=-.2;
   for(const side of [-1,1])mesh(g,ball,[side*.22,-.08,-.10],[.028,.028,.02],brass,true);
  }else{
   for(const side of [-1,1])block(g,[side*.20,.02,-.02],[.04,.24,.04],leather);
  }
 }
 if(gear.chest&&gear.chest.endsWith('-cuirass')){
  const id=gear.chest,tint=color('chest'),metal=armour(id)!=='leather',g=group(root,`Crafted ${id}`,'chest',[0,0,0]);
  block(g,[0,-.62,-.186],[.52,.42,.055],tint,metal);
  block(g,[0,-.62,.186],[.50,.40,.05],tint,metal);
  for(const side of [-1,1]){
   const pad=mesh(g,ball,[side*.30,-.36,.01],[.14,.11,.19],tint,metal);pad.rotation.z=side*.22;
   block(g,[side*.235,-.52,-.10],[.10,.30,.16],tint,metal);
  }
  block(g,[0,-.82,0],[.50,.08,.36],leather);
  block(g,[0,-.82,-.19],[.13,.07,.03],brass,true);
  if(armour(id)==='crystal'){
   const core=block(g,[0,-.58,-.215],[.10,.14,.04],tint,true);core.material=material(tint,true);core.material.emissive.set(tint);core.material.emissiveIntensity=.55;
   for(const side of [-1,1])block(g,[side*.16,-.58,-.207],[.03,.22,.03],tint,true);
  }else if(armour(id)==='iron'){
   for(const y of [-.46,-.62,-.78])block(g,[0,y,-.216],[.44,.02,.025],'#8b989e',true);
  }else{
   for(const side of [-1,1])block(g,[side*.17,-.60,-.212],[.035,.34,.02],leather);
  }
 }
 if(gear.legs&&gear.legs.endsWith('-greaves'))for(const i of [0,2]){
  const id=gear.legs,tint=color('legs'),metal=armour(id)!=='leather',g=group(limbs[i],`Crafted ${id}`,'legs',[0,0,0]);
  block(g,[0,-.22,-.145],[.24,.34,.05],tint,metal);
  block(g,[0,-.05,-.02],[.27,.10,.31],tint,metal);
  if(armour(id)==='crystal')for(const y of [-.18,-.32])block(g,[0,y,-.175],[.16,.03,.03],tint,true);
  else if(armour(id)==='iron')block(g,[0,-.38,-.155],[.20,.04,.03],brass,true);
  else block(g,[0,-.12,-.175],[.18,.035,.02],leather);
 }
 if(gear.feet&&gear.feet.endsWith('-boots')&&gear.feet!=='boots')for(const i of [0,2]){
  const id=gear.feet,tint=color('feet'),metal=armour(id)!=='leather',g=group(limbs[i],`Crafted ${id}`,'feet',[0,0,0]);
  mesh(g,ball,[0,-.50,0],[.145,.16,.16],tint,metal);
  block(g,[0,-.615,-.05],[.30,.11,.40],tint,metal);
  block(g,[0,-.675,-.05],[.305,.025,.405],'#253438',false);
  if(armour(id)==='crystal')for(const y of [-.44,-.52])block(g,[0,y,-.16],[.16,.025,.025],tint,true);
  else block(g,[0,-.42,-.155],[.19,.03,.025],brass,true);
 }
 return ()=>{for(const g of geometries)g.dispose();for(const m of materials.values())m.dispose();};
}
