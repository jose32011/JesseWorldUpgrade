import * as THREE from 'three';

// Original GT, touring and rally race cars. Local +Z is forward.
const PROFILES={
 muscle:{length:4.78,width:1.96,hood:1.0,roof:1.4,front:.56,rear:-1.42,roofFront:-.08,roofRear:-.8,wheelbase:2.78,wheel:.43},
 supercar:{length:4.62,width:2.04,hood:.76,roof:1.08,front:.9,rear:-1.1,roofFront:.12,roofRear:-.7,wheelbase:2.68,wheel:.43},
 rally:{length:4.42,width:1.87,hood:.96,roof:1.44,front:.78,rear:-1.33,roofFront:.13,roofRear:-.78,wheelbase:2.63,wheel:.42},
 coupe:{length:4.54,width:1.91,hood:.86,roof:1.3,front:.91,rear:-1.42,roofFront:.05,roofRear:-.69,wheelbase:2.63,wheel:.43},
};

// Half of the body cross-section: x is a share of the half width, y a share of
// the step from the rocker line to the shoulder line. The wide point sits low,
// then the sides lean in (tumblehome) and the top is crowned.
const HALF_SECTION=[[.58,0],[.88,.02],[.97,.07],[1,.2],[1,.42],[.99,.6],[.955,.75],[.88,.87],[.7,.95],[.42,.99],[0,1]];
// Cambered wing section: chord share, thickness share.
const AIRFOIL=[[0,0],[.1,.1],[.3,.13],[.55,.12],[.8,.07],[1,.01],[1,-.01],[.8,-.03],[.5,-.06],[.2,-.06],[0,-.03]];

const smooth=t=>t*t*(3-2*t);

function shellRing(w,z,base,top){
 const points=[];
 for(const [x,y] of HALF_SECTION)points.push([x*w,base+(top-base)*y,z]);
 for(const [x,y] of HALF_SECTION.slice().reverse().slice(1))points.push([-x*w,base+(top-base)*y,z]);
 return points;
}

// Lofts rings along +Z with shared normals, so the shell shades smoothly.
function loft(rings,material,{caps=true,name}={}){
 const count=rings[0].length,positions=[],indices=[];
 for(const ring of rings)for(const [x,y,z] of ring)positions.push(x,y,z);
 for(let row=0;row<rings.length-1;row++)for(let i=0;i<count;i++){
  const next=(i+1)%count,a=row*count+i,b=row*count+next,c=(row+1)*count+i,d=(row+1)*count+next;
  indices.push(a,b,c,b,d,c);
 }
 const group=new THREE.Group();
 if(name)group.name=name;
 const body=new THREE.BufferGeometry();
 body.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 body.setIndex(indices);body.computeVertexNormals();
 group.add(new THREE.Mesh(body,material));
 if(caps)for(const [ring,forward] of [[rings.at(-1),true],[rings[0],false]]){
  const centre=ring.reduce((sum,[x,y,z])=>[sum[0]+x/count,sum[1]+y/count,sum[2]+z/count],[0,0,0]);
  const flat=[];
  for(const [x,y,z] of ring){flat.push(x,y,z);flat.push(...centre);}
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(flat,3));
  const capIndex=[];
  for(let i=0;i<count;i++)forward?capIndex.push(count+i,i,(i+1)%count):capIndex.push(count+i,(i+1)%count,i);
  geo.setIndex(capIndex);geo.computeVertexNormals();
  group.add(new THREE.Mesh(geo,material));
 }
 return group;
}

function airfoil(width,chord,thick,material,name){
 const shape=new THREE.Shape();
 AIRFOIL.forEach(([t,y],index)=>{const x=t*chord,height=y*thick/.13;if(index)shape.lineTo(x,height);else shape.moveTo(x,height);});
 shape.closePath();
 const geo=new THREE.ExtrudeGeometry(shape,{depth:width,bevelEnabled:false,steps:1,curveSegments:4});
 geo.translate(0,0,-width/2);
 geo.rotateY(-Math.PI/2);
 const mesh=new THREE.Mesh(geo,material);
 if(name)mesh.name=name;
 return mesh;
}

function tireGeometry(radius,width){
 const half=width*.5,profile=[
  [radius*.56,-half],[radius*.8,-half*.99],[radius*.93,-half*.9],[radius*.99,-half*.6],[radius,-half*.2],
  [radius,half*.2],[radius*.99,half*.6],[radius*.93,half*.9],[radius*.8,half*.99],[radius*.56,half],
 ];
 const geo=new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),30);
 geo.rotateZ(Math.PI/2);
 return geo;
}

function raceNumberTexture(number){
 if(typeof document==='undefined')return null;
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
 const ctx=canvas.getContext('2d');if(!ctx)return null;
 ctx.clearRect(0,0,128,128);
 ctx.fillStyle='#f7f3e7';ctx.beginPath();ctx.arc(64,62,55,0,Math.PI*2);ctx.fill();
 ctx.lineWidth=7;ctx.strokeStyle='#101820';ctx.stroke();
 ctx.fillStyle='#101820';ctx.font='900 64px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(number,64,66);
 ctx.font='800 12px system-ui,sans-serif';ctx.fillText('RACING',64,112);
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;return texture;
}

export function createRaceCarModel(type){
 const p=PROFILES[type.body||'muscle'],L=p.length/2,W=p.width/2,group=new THREE.Group();group.name=type.name;
 const paint=new THREE.MeshPhysicalMaterial({color:type.color,metalness:.45,roughness:.3,clearcoat:1,clearcoatRoughness:.07,side:THREE.DoubleSide});
 const carbon=new THREE.MeshStandardMaterial({color:0x1b1f24,metalness:.3,roughness:.55});
 const rubber=new THREE.MeshStandardMaterial({color:0x15171a,roughness:.94});
 const glass=new THREE.MeshPhysicalMaterial({color:0x3d6a80,metalness:.1,roughness:.05,clearcoat:1,transparent:true,opacity:.32,depthWrite:false,side:THREE.DoubleSide});
 const rimMetal=new THREE.MeshStandardMaterial({color:0xa9b2ba,metalness:.9,roughness:.28});
 const rimDark=new THREE.MeshStandardMaterial({color:0x3a4147,metalness:.6,roughness:.42});
 const chrome=new THREE.MeshStandardMaterial({color:0xc3ccd4,metalness:.95,roughness:.2});
 const livery=new THREE.MeshStandardMaterial({color:type.body==='muscle'?0xffdf7a:type.body==='supercar'?0xf4efe2:type.body==='rally'?0xf7f4e8:0xd8efff,metalness:.3,roughness:.34,side:THREE.DoubleSide});
 const led=new THREE.MeshStandardMaterial({color:0xe8f5ff,emissive:0xc0e9ff,emissiveIntensity:2.4,roughness:.2});
 const red=new THREE.MeshStandardMaterial({color:0xce1329,emissive:0xff183b,emissiveIntensity:1.6,roughness:.35});
 const cage=new THREE.MeshStandardMaterial({color:0xd7dde2,metalness:.82,roughness:.26});
 const seat=new THREE.MeshStandardMaterial({color:0x20262d,roughness:.9});
 const helmetPaint=new THREE.MeshPhysicalMaterial({color:0xf8f5e8,metalness:.12,roughness:.26,clearcoat:1});
 const visor=new THREE.MeshStandardMaterial({color:0x081016,metalness:.4,roughness:.12});
 const tireMark=new THREE.MeshStandardMaterial({color:0xf4f0e5,roughness:.7});
 const numberTexture=raceNumberTexture(type.body==='muscle'?'1':type.body==='supercar'?'24':type.body==='rally'?'9':'7');
 const numberMaterial=numberTexture?new THREE.MeshBasicMaterial({map:numberTexture,transparent:true,side:THREE.DoubleSide,depthWrite:false}):null;
 const add=object=>(group.add(object),object);
 function box(x,y,z,w,h,d,material,name){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);mesh.position.set(x,y,z);if(name)mesh.name=name;return add(mesh);}
 function rod(a,b,r,material,name){const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),delta=end.clone().sub(start),mesh=new THREE.Mesh(new THREE.CylinderGeometry(r,r,delta.length(),10),material);mesh.position.copy(start.add(end).multiplyScalar(.5));mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());if(name)mesh.name=name;return add(mesh);}
 const addPoly=(points,material)=>{const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(points.flat(),3));const indices=[];for(let i=1;i<points.length-1;i++)indices.push(0,i,i+1);geometry.setIndex(indices);geometry.computeVertexNormals();const mesh=new THREE.Mesh(geometry,material);return add(mesh);};

 // Main body: smooth lofted shell with a raked nose and a tapered tail.
 const controls=[
  [-L,.82*W,p.hood-.18],[-L+.16,.9*W,p.hood-.12],[-L+.42,.95*W,p.hood-.06],
  [-p.wheelbase/2,.995*W,p.hood+.1],[-.85,.96*W,p.hood+.01],[-.2,.95*W,p.hood+.01],
  [.6,.94*W,p.hood],[p.wheelbase/2,.995*W,p.hood+.14],
  [L-.55,.97*W,p.hood],[L-.2,.92*W,p.hood-.06],[L,.8*W,p.hood-.14],
 ],sections=[],base=.25;
 for(let i=0;i<controls.length-1;i++)for(let j=0;j<5;j++){const t=j/5,s=smooth(t);sections.push([THREE.MathUtils.lerp(controls[i][0],controls[i+1][0],t),THREE.MathUtils.lerp(controls[i][1],controls[i+1][1],s),THREE.MathUtils.lerp(controls[i][2],controls[i+1][2],s)]);}
 sections.push(controls.at(-1));
 add(loft(sections.map(([z,w,top])=>shellRing(w,z,base,top)),paint,{name:'body-shell'}));

 // Nose and tail: grille, lights, splitter and diffuser sit flush with the body.
 box(0,p.hood-.44,L+.001,W*1.3,.2,.014,carbon,'front-intake');
 for(let i=-2;i<=2;i++)box(0,p.hood-.49+i*.05,L+.006,W*1.16,.012,.012,carbon,'intake-slat');
 box(0,.27,L+.02,W*1.44,.03,.2,carbon,'front-splitter');
 box(0,.3,-L-.01,W*1.5,.12,.2,carbon,'rear-diffuser');
 for(let i=-2;i<=2;i++)box(i*.26,.3,-L-.07,.022,.1,.1,carbon,'diffuser-fin');
 for(const side of [-1,1]){
  box(side*W*.52,p.hood-.26,L+.001,.4,.12,.014,carbon,'headlight-surround');
  box(side*W*.52,p.hood-.26,L+.008,.34,.085,.014,led,'headlight');
  box(side*W*.5,p.hood-.3,-L-.001,.42,.13,.014,carbon,'taillight-surround');
  box(side*W*.5,p.hood-.3,-L-.008,.36,.085,.014,red,'taillight');
  box(side*(W-.01),.245,.02,.05,.07,p.wheelbase+1.02,carbon,'side-skirt');
  box(side*(W-.03),.21,.02,.07,.04,p.wheelbase+.98,paint,'sill-lip');
  // Wing mirrors on short stalks.
  rod([side*W*.9,p.hood+.08,p.front-.12],[side*(W+.08),p.hood+.14,p.front-.17],.016,carbon);
  const mirror=box(side*(W+.11),p.hood+.15,p.front-.18,.07,.06,.13,paint,'race-mirror');
  mirror.rotation.z=side*.12;
  for(let i=0;i<3;i++)box(side*(.34+i*.13),p.hood+.03,L-.44-i*.13,.07,.016,.15,carbon,'hood-vent');
  box(side*.55,p.hood+.035,L-.24,.02,.02,.05,chrome,'hood-pin');
  box(side*(W+.004),.6,-.12,.008,.05,1.5,livery,'side-livery');
 }

 // Wheel flares, then centre-lock racing wheels with light alloys on dark
 // rubber, vented discs and calipers.
 for(const side of [-1,1])for(const z of [p.wheelbase/2,-p.wheelbase/2]){
  const flare=new THREE.Mesh(new THREE.TorusGeometry(p.wheel+.07,.035,8,30,Math.PI),paint);
  flare.name='fender-flare';flare.rotation.y=Math.PI/2;flare.position.set(side*(W+.006),p.wheel,z);add(flare);
  const axle=new THREE.Group();axle.name=`steer-${z>0?'front':'rear'}-${side}`;axle.position.set(side*(W-.04),p.wheel,z);group.add(axle);
  const wheel=new THREE.Group();wheel.name='rolling-wheel';axle.add(wheel);
  const halfWidth=.14,outer=side*halfWidth;
  wheel.add(new THREE.Mesh(tireGeometry(p.wheel,halfWidth*2),rubber));
  for(const offset of [-.05,.05]){const groove=new THREE.Mesh(new THREE.TorusGeometry(p.wheel-.006,.007,6,30),rubber);groove.rotation.y=Math.PI/2;groove.position.x=offset;wheel.add(groove);}
  const sidewall=new THREE.Mesh(new THREE.TorusGeometry(p.wheel*.87,.014,6,28),tireMark);sidewall.name='tire-lettering';sidewall.rotation.y=Math.PI/2;sidewall.position.x=side*halfWidth*.9;wheel.add(sidewall);
  const barrel=new THREE.Mesh(new THREE.CylinderGeometry(p.wheel*.73,p.wheel*.73,halfWidth*1.6,28),rimDark);barrel.rotation.z=Math.PI/2;wheel.add(barrel);
  const lip=new THREE.Mesh(new THREE.TorusGeometry(p.wheel*.73,.024,8,30),chrome);lip.rotation.y=Math.PI/2;lip.position.x=side*halfWidth*.86;wheel.add(lip);
  const face=new THREE.Mesh(new THREE.CircleGeometry(p.wheel*.7,28),rimDark);face.rotation.y=side*Math.PI/2;face.position.x=side*halfWidth*.58;wheel.add(face);
  for(let spoke=0;spoke<6;spoke++){
   const angle=spoke*Math.PI*2/6,mesh=new THREE.Mesh(new THREE.BoxGeometry(.026,p.wheel*.66,.062),rimMetal);
   mesh.rotation.x=angle;mesh.position.set(side*halfWidth*.78,Math.cos(angle)*p.wheel*.34,Math.sin(angle)*p.wheel*.34);
   wheel.add(mesh);
  }
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.05,18),rimMetal);hub.rotation.z=Math.PI/2;hub.position.x=side*halfWidth*.84;wheel.add(hub);
  const nut=new THREE.Mesh(new THREE.CylinderGeometry(.052,.052,.07,6),red);nut.name='center-lock';nut.rotation.z=Math.PI/2;nut.position.x=side*halfWidth*.92;wheel.add(nut);
  const disc=new THREE.Mesh(new THREE.CylinderGeometry(p.wheel*.6,p.wheel*.6,.026,30),rimMetal);disc.rotation.z=Math.PI/2;disc.position.x=-side*halfWidth*.5;wheel.add(disc);
  const caliper=new THREE.Mesh(new THREE.BoxGeometry(.05,.2,.1),red);caliper.position.set(.02,.02,-.2);axle.add(caliper);
 }

 // Cockpit: tinted glass, painted pillars, roll cage, seat and helmet.
 const roofW=W*(p===PROFILES.supercar?.64:.67),baseW=W*.86,baseY=p.hood+.01,roofZ=(p.roofFront+p.roofRear)/2;
 addPoly([[-baseW,baseY,p.front],[baseW,baseY,p.front],[roofW,p.roof,p.roofFront],[-roofW,p.roof,p.roofFront]],glass);
 addPoly([[-roofW,p.roof,p.roofRear],[roofW,p.roof,p.roofRear],[baseW,baseY,p.rear],[-baseW,baseY,p.rear]],glass);
 for(const side of [-1,1]){
  addPoly([[side*baseW,baseY,p.front-.06],[side*baseW,baseY,p.rear+.08],[side*roofW,p.roof-.025,p.roofRear],[side*roofW,p.roof-.025,p.roofFront]],glass);
  rod([side*baseW,baseY,p.front],[side*roofW,p.roof,p.roofFront],.032,paint,'a-pillar');
  rod([side*baseW,baseY,p.rear],[side*roofW,p.roof,p.roofRear],.05,paint,'c-pillar');
  // Door window split and rubber trim make the cabin read as windows.
  rod([side*baseW*.99,baseY+.01,.02],[side*roofW*.99,p.roof-.02,-.06],.022,paint,'b-pillar');
  box(side*(baseW-.012),baseY+.02,(p.front+p.rear)/2,.014,.03,Math.abs(p.front-p.rear),carbon,'window-trim');
  box(side*(baseW-.016),baseY+.02,(p.front+p.rear)/2,.01,.012,Math.abs(p.front-p.rear),livery,'beltline');
  const header=box(side*roofW*.96,p.roof,p.roofFront,.035,.045,.1,paint,'roof-header');header.rotation.x=-.1;
  rod([side*roofW*.82,p.roof-.04,p.roofFront+.06],[side*roofW*.82,p.roof-.04,p.roofRear-.08],.022,cage,'roll-cage');
  rod([side*roofW*.82,p.roof-.04,p.roofRear-.08],[side*baseW*.7,baseY+.06,p.rear+.2],.022,cage,'roll-cage');
  rod([side*roofW*.82,p.roof-.04,p.roofFront+.06],[side*baseW*.7,baseY+.06,p.front-.2],.022,cage,'roll-cage');
  box(side*.18,p.roof+.008,roofZ,.13,.008,Math.abs(p.roofFront-p.roofRear)*.7,livery,'roof-stripe');
 }
 rod([-roofW*.82,p.roof-.04,p.roofRear-.08],[roofW*.82,p.roof-.04,p.roofRear-.08],.022,cage,'roll-cage');
 rod([-baseW*.7,baseY+.06,p.roofRear-.08],[baseW*.7,baseY+.06,p.roofRear-.08],.022,cage,'roll-cage');
 box(0,baseY+.02,roofZ,W*1.5,.05,Math.abs(p.front-p.rear)*.8,seat,'cabin-floor');
 for(const side of [-1,1])box(side*baseW*.93,baseY+.15,roofZ,.04,.22,Math.abs(p.front-p.rear)*.72,seat,'door-trim');
 box(0,baseY+.2,p.roofFront-.14,W*.68,.09,.15,carbon,'dashboard');
 box(0,baseY+.19,p.roofFront-.2,.26,.06,.03,carbon,'dash-screen');
 const wheelRim=new THREE.Mesh(new THREE.TorusGeometry(.12,.02,8,20),carbon),wheelCol=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.16,8),cage);
 wheelRim.name='steering-wheel';wheelRim.rotation.x=Math.PI/2-.35;wheelRim.position.set(-.24,baseY+.24,p.roofFront-.34);add(wheelRim);
 wheelCol.position.set(-.24,baseY+.2,p.roofFront-.28);wheelCol.rotation.x=-.5;add(wheelCol);
 box(-.24,baseY+.13,-.47,.3,.22,.11,seat,'race-seat');
 box(-.24,baseY+.29,-.55,.26,.16,.09,seat,'race-seat');
 const helmet=new THREE.Mesh(new THREE.SphereGeometry(.145,18,12),helmetPaint);helmet.name='driver-helmet';helmet.position.set(-.24,p.roof-.25,-.26);add(helmet);
 box(-.24,p.roof-.23,-.11,.2,.055,.04,visor,'helmet-visor');
 addPoly([[-roofW,p.roof+.014,p.roofFront],[roofW,p.roof+.014,p.roofFront],[roofW,p.roof+.014,p.roofRear],[-roofW,p.roof+.014,p.roofRear]],paint);
 if(numberMaterial){
  for(const side of [-1,1]){const decal=new THREE.Mesh(new THREE.PlaneGeometry(.5,.5),numberMaterial);decal.name='race-number';decal.position.set(side*(W+.012),p.hood-.26,-.2);decal.rotation.y=side*Math.PI/2;add(decal);}
  const roofDecal=new THREE.Mesh(new THREE.PlaneGeometry(.42,.42),numberMaterial);roofDecal.name='race-number';roofDecal.rotation.x=-Math.PI/2;roofDecal.position.set(0,p.roof+.02,roofZ);add(roofDecal);
 }

 // Rear aero: an airfoil wing on swan-neck uprights, plus endplates.
 const wingY=p.hood+(type.body==='rally'?.34:type.body==='supercar'?.24:type.body==='muscle'?.16:.12),deckY=p.hood-.1,wingZ=-L+.5;
 for(const side of [-1,1]){
  box(side*W*.5,(wingY*.72+deckY*.28)-.02,wingZ,.05,wingY-deckY+.06,.1,carbon,'wing-upright');
  box(side*W*.92,wingY+.03,wingZ,.025,.11,.3,carbon,'wing-endplate');
 }
 const wing=airfoil(W*1.86,.42,.055,livery,'rear-wing');wing.position.set(0,wingY,wingZ-.06);wing.rotation.x=.13;add(wing);
 box(0,wingY+.075,wingZ-.27,W*1.8,.02,.07,carbon,'gurney-flap');
 const tow=new THREE.Mesh(new THREE.TorusGeometry(.045,.012,6,14),red);tow.name='tow-hook';tow.position.set(-W*.5,.32,L+.06);add(tow);
 for(const side of [-1,1]){const pipe=new THREE.Mesh(new THREE.CylinderGeometry(.06,.065,.18,16),chrome);pipe.rotation.x=Math.PI/2;pipe.position.set(side*.5,.38,-L+.02);add(pipe);}
 box(0,.38,-L+.1,.9,.1,.06,carbon,'exhaust-heat-shield');

 // Type-specific body details keep the four cars distinct.
 if(type.body==='rally'){
  const scoop=new THREE.Mesh(new THREE.SphereGeometry(.4,20,10,0,Math.PI*2,0,Math.PI/2),paint);
  scoop.name='roof-scoop';scoop.scale.set(.62,.3,.9);scoop.position.set(0,p.roof-.02,p.roofFront-.26);add(scoop);
  box(0,p.roof+.075,p.roofFront-.05,.32,.12,.05,carbon,'scoop-intake');
  for(const side of [-1,1]){box(side*.44,.42,L-.06,.3,.09,.05,carbon,'mud-flap-mount');box(side*.44,.2,-L+.02,.3,.28,.05,carbon,'mud-flap');}
 }else if(type.body==='muscle'){
  for(let i=0;i<3;i++)for(const side of [-1,1])box(side*(.6+i*.13),p.hood-.14,-L+.005,.07,.2,.03,red,'taillight-bar');
  for(const x of [-.21,.21])addPoly([[x-.06,p.hood+.03,.72],[x+.06,p.hood+.03,.72],[x+.06,p.hood-.04,L-.3],[x-.06,p.hood-.04,L-.3]],livery);
  for(const side of [-1,1]){box(side*(W+.02),.3,-.1,.045,.055,1.05,chrome,'side-exhaust');box(side*(W+.02),.33,-.6,.055,.085,.06,carbon,'side-exhaust-tip');}
 }else if(type.body==='coupe'){
  addPoly([[-.14,p.hood+.03,.25],[.14,p.hood+.03,.25],[.14,p.hood+.03,p.front-.1],[-.14,p.hood+.03,p.front-.1]],livery);
  box(0,p.hood-.14,-L+.01,1.3,.04,.03,carbon,'rear-grille');
 }
 group.userData.profile=p;group.userData.originalModel=true;return group;
}

export function createCarReflectionEnvironment(){
 const images=Array.from({length:6},(_,i)=>{const canvas=document.createElement('canvas');canvas.width=canvas.height=128;const ctx=canvas.getContext('2d'),gradient=ctx.createLinearGradient(0,0,0,128);gradient.addColorStop(0,i===2?'#e7f5ff':'#b5d8ef');gradient.addColorStop(.48,'#eff7fc');gradient.addColorStop(.52,'#718376');gradient.addColorStop(1,'#28372d');ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);ctx.fillStyle='#ffffff';ctx.fillRect(25,12,12,68);return canvas;});const environment=new THREE.CubeTexture(images);environment.colorSpace=THREE.SRGBColorSpace;environment.needsUpdate=true;return environment;
}

// Render the actual selectable bodies into the garage cards, sharing the game GPU.
export function renderRaceCarPreviews(renderer,library,environment,size=320){
 // A phone draws the garage cards at a quarter of the size: reading pixels back
 // from the GPU stalls the frame, and a phone cannot afford that four times.
 const width=Math.max(96,Math.round(size)),height=Math.max(54,Math.round(size*.5625));
 const previewScene=new THREE.Scene();previewScene.background=new THREE.Color(0x163440);previewScene.environment=environment;
 previewScene.add(new THREE.HemisphereLight(0xe6f6ff,0x334c38,3));const key=new THREE.DirectionalLight(0xfff3df,4);key.position.set(4,6,5);previewScene.add(key);
 const camera=new THREE.PerspectiveCamera(34,width/height,.1,50);camera.position.set(6.3,3.3,7);camera.lookAt(0,.75,0);
 const target=new THREE.WebGLRenderTarget(width,height);target.texture.colorSpace=THREE.SRGBColorSpace;
 const previous=renderer.getRenderTarget(),pixels=new Uint8Array(width*height*4),previews={};
 try{
  for(const [id,template]of library){const model=template.clone(true);previewScene.add(model);
   // A lost graphics context must not throw out of the garage build.
   try{renderer.setRenderTarget(target);renderer.render(previewScene,camera);renderer.readRenderTargetPixels(target,0,0,width,height,pixels);}catch{previewScene.remove(model);break;}
   const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;const context=canvas.getContext('2d'),frame=context.createImageData(width,height);
   for(let y=0;y<height;y++)frame.data.set(pixels.subarray((height-1-y)*width*4,(height-y)*width*4),y*width*4);context.putImageData(frame,0,0);previews[id]=canvas.toDataURL('image/png');previewScene.remove(model);
  }
 }finally{renderer.setRenderTarget(previous);target.dispose();}
 return previews;
}
