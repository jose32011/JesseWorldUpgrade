import * as T from './vendor/three.module.js';
import { OrbitControls } from './vendor/OrbitControls.js';
import { SoftwareView } from './software-view.js';
import { createShip } from './ships.js';
import { SHIPS, SIZE, coordinates, label } from './rules.js';

const CELL = 1.78;
const OFFSETS = { player: 0, enemy: 46 };
const vec = (x, y, z) => new T.Vector3(x, y, z);
const smooth = t => t*t*(3 - 2*t);
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const sun = vec(-.56,.20,-.81).normalize();

function cellPosition(side, index) {
  const [row, col] = coordinates(index);
  return vec((col - 4.5)*CELL + OFFSETS[side], 0, (row - 4.5)*CELL);
}

const cloudNoise = `
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
float fbm(vec2 p){return .52*noise(p)+.26*noise(p*2.07)+.14*noise(p*4.13)+.08*noise(p*8.24);}
`;

function sky() {
  const mat = new T.ShaderMaterial({
    side:T.BackSide, depthWrite:false, uniforms:{sun:{value:sun}},
    vertexShader:`varying vec3 pos;void main(){pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`
      varying vec3 pos; uniform vec3 sun;
      ${cloudNoise}
      void main(){
        vec3 dir=normalize(pos);
        float h=max(0.,dir.y);
        float glow=max(0.,dot(dir,sun));
        vec3 c=mix(vec3(.63,.70,.72),vec3(.12,.24,.37),smoothstep(0.,.7,h));
        c+=vec3(.54,.26,.09)*pow(glow,13.)+vec3(.85,.66,.36)*pow(glow,750.);
        vec2 p=dir.xz/(h+.19);
        float clouds=smoothstep(.45,.72,fbm(p*3.1+vec2(.7,5.)));
        vec3 cloud=mix(vec3(.19,.28,.40),vec3(.75,.63,.53),pow(glow,3.));
        c=mix(c,cloud,clouds*smoothstep(.0,.20,h)*.82);
        gl_FragColor=vec4(c,1.);
      }`
  });
  const mesh = new T.Mesh(new T.SphereGeometry(245,40,20),mat);
  mesh.renderOrder = -2;
  return mesh;
}

function ocean() {
  const geo = new T.PlaneGeometry(420,420,126,126);
  geo.rotateX(-Math.PI/2);
  const material = new T.ShaderMaterial({
    uniforms:{clock:{value:0},sun:{value:sun}},
    vertexShader:`
      uniform float clock; varying vec3 point;
      void main(){
        point=position;
        point.y=sin(point.x*.58+point.z*.4+clock*1.15)*.13+
          sin(point.x*.22-point.z*.37-clock*.85)*.09;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
      }`,
    fragmentShader:`
      uniform float clock; uniform vec3 sun; varying vec3 point;
      float ripple(vec2 p){
        return sin(p.x*.87+p.y*.68+clock*1.35)*.17+
        sin(p.x*.32-p.y*.94-clock*1.24)*.13+
        sin(p.x*2.07+p.y*.47-clock*1.75)*.046+
        sin(p.x*.71-p.y*2.62+clock*2.05)*.036+
        sin(p.x*4.5+p.y*3.-clock*2.)*.018;
      }
      void main(){
        vec2 p=point.xz;
        float wave=ripple(p);
        vec3 n=normalize(vec3((wave-ripple(p+vec2(.17,0)))*4.,1.,(wave-ripple(p+vec2(0,.17)))*4.));
        vec3 eye=normalize(cameraPosition-point);
        vec3 reflected=reflect(-eye,n);
        float fresnel=pow(1.-max(0.,dot(eye,n)),4.1);
        float shine=pow(max(0.,dot(reflected,sun)),30.);
        vec3 c=mix(vec3(.037,.137,.182)+wave*.13,vec3(.35,.46,.53),fresnel);
        c+=shine*vec3(.71,.55,.30);
        c+=vec3(.19,.37,.40)*smoothstep(.225,.35,wave)*(.17+.4*fresnel);
        float fog=smoothstep(35.,180.,distance(cameraPosition,point));
        gl_FragColor=vec4(mix(c,vec3(.51,.60,.65),fog*.9),1.);
      }`
  });
  const mesh = new T.Mesh(geo,material);
  mesh.position.y=-.07;
  return mesh;
}

function softTexture() {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=64;
  const ctx=canvas.getContext('2d');
  const gradient=ctx.createRadialGradient(32,32,0,32,32,32);
  gradient.addColorStop(0,'#fff');
  gradient.addColorStop(.22,'#fffffff0');
  gradient.addColorStop(.58,'#ffffff79');
  gradient.addColorStop(1,'#ffffff00');
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,64,64);
  return new T.CanvasTexture(canvas);
}

function tween(ms, callback, valid) {
  return new Promise(resolve => {
    const start=performance.now();
    function step() {
      if (!valid()) return resolve(false);
      const t=Math.min(1,(performance.now()-start)/ms);
      callback(t);
      if(t<1) requestAnimationFrame(step);
      else resolve(true);
    }
    step();
  });
}

export class NavalScene {
  cinematic = !reduced.matches;
  generation = 0;
  view = 'player';
  effects = [];
  models = new Map();
  visibleEnemy = new Set();
  markers = new T.Group();
  arms = [];
  started = false;

  constructor(host, caption, impact) {
    this.host=host;
    this.caption=caption;
    this.impact=impact;
    this.world=new T.Scene();
    this.camera=new T.PerspectiveCamera(42, 1, .1, 490);
    const canvas=document.createElement('canvas');
    const options={alpha:false,antialias:true,powerPreference:'low-power'};
    const context=canvas.getContext('webgl2',options) || canvas.getContext('webgl',options);
    this.renderer=context ? new T.WebGLRenderer({canvas,context,...options}) : new SoftwareView();
    this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.45));
    this.renderer.outputColorSpace=T.SRGBColorSpace;
    this.world.add(new T.HemisphereLight(0xd4efff,0x657682,2.15));
    const light=new T.DirectionalLight(0xffdfb5,2.6);
    light.position.copy(sun).multiplyScalar(35);
    this.world.add(light);
    this.sky=sky();
    this.water=ocean();
    this.texture=softTexture();
    this.boardGrid=new T.GridHelper(CELL*SIZE,SIZE,0x8ed9e6,0x8ed9e6);
    this.boardGrid.position.y=.18;
    this.boardGrid.material.transparent=true;
    this.boardGrid.material.opacity=.52;
    this.boardGrid.material.depthWrite=false;
    this.world.add(this.sky,this.water,this.markers,this.boardGrid);
    host.append(this.renderer.domElement);
    this.renderer.domElement.addEventListener('webglcontextlost', event => {
      event.preventDefault();
      this.contextLost=true;
      this.host.closest('.viewport').classList.add('graphics-lost');
      document.getElementById('view-help').textContent='3D context paused';
    });
    this.renderer.domElement.addEventListener('webglcontextrestored', () => {
      this.contextLost=false;
      this.host.closest('.viewport').classList.remove('graphics-lost');
      document.getElementById('view-help').textContent='Drag to orbit · Scroll or pinch to zoom';
    });
    this.controls=new OrbitControls(this.camera,this.renderer.domElement);
    this.controls.enableDamping=true;
    this.controls.enablePan=false;
    this.controls.minDistance=3;
    this.controls.maxDistance=45;
    this.controls.minPolarAngle=.27;
    this.controls.maxPolarAngle=Math.PI*.49;
    this.stage=new T.Group();
    this.world.add(this.stage);
    this.resize=new ResizeObserver(() => {
      const {clientWidth:w,clientHeight:h}=host;
      if (!w || !h) return;
      this.camera.aspect=w/h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w,h,false);
    });
    this.resize.observe(host);
    this.markerGeo=new T.RingGeometry(.34,.39,30);
    this.markerMaterials={
      miss:new T.MeshBasicMaterial({color:0xceeafa,side:T.DoubleSide}),
      hit:new T.MeshBasicMaterial({color:0xff7658,side:T.DoubleSide}),
    };
    this.projectileGeo=new T.SphereGeometry(1,12,8);
    this.projectileMaterials={
      cannon:new T.MeshBasicMaterial({color:0xffbb59}),
      torpedo:new T.MeshStandardMaterial({color:0x9bbbbb,metalness:.4,roughness:.4})
    };
    this.reset();
    this.renderer.setAnimationLoop(ms=>this.frame(ms/1000));
  }

  reset() {
    this.generation++;
    this.started=false;
    this.view='player';
    this.visibleEnemy.clear();
    this.stage.clear();
    this.markers.clear();
    this.models.clear();
    this.showcase=null;
    for(const effect of this.effects) this.removeEffect(effect);
    this.effects=[];
    for(const object of this.arms) object.removeFromParent();
    this.arms=[];
    this.controls.enabled=true;
    this.impact.textContent='';
    this.previewShip('battleship');
  }

  previewShip(id) {
    this.showcase?.removeFromParent();
    const ship=SHIPS.find(entry=>entry.id===id);
    this.showcase=createShip(ship);
    this.showcase.rotation.y=-.22;
    this.stage.add(this.showcase);
    this.updateVisibility();
    this.caption.textContent=ship.name.toUpperCase()+' / FLEET INSPECTION';
    this.setView(vec(0,.38,0),this.inspectionOffset());
  }

  setFleet(match,side='enemy') {
    this.showcase?.removeFromParent();
    this.showcase=null;
    for(const model of this.models.values()) model.removeFromParent();
    this.models.clear();
    const sides=match.phase==='placement'?['player']:['player','enemy'];
    for(const waters of sides) {
      for(const ship of match[waters].fleet.values()) {
        this.addShipModel(waters,ship);
      }
    }
    this.started=true;
    this.overview(side);
  }

  addShipModel(side,ship) {
    const model=createShip(ship);
    const middle=cellPosition(side,ship.cells[0]).lerp(cellPosition(side,ship.cells.at(-1)),.5);
    model.position.copy(middle);
    model.rotation.y=ship.vertical ? -Math.PI/2 : 0;
    model.userData={baseY:0,sunk:false,side,id:ship.id};
    this.models.set(side+ship.id,model);
    this.stage.add(model);
    return model;
  }

  updateVisibility() {
    this.boardGrid.visible=this.started && !this.showcase;
    this.boardGrid.position.x=OFFSETS[this.view];
    for(const model of this.models.values()) {
      const {side,id}=model.userData;
      model.visible=!this.showcase && side===this.view && (side==='player' || this.visibleEnemy.has(id));
    }
    for(const item of this.markers.children) item.visible=item.userData.side===this.view;
  }

  inspectionOffset() {
    const ratio=this.host.clientWidth/Math.max(1,this.host.clientHeight);
    return vec(-3.9,1.87,6.2).multiplyScalar(ratio<1.65?1.45:1);
  }

  setView(target,offset) {
    this.controls.target.copy(target);
    this.camera.position.copy(target).add(offset);
    this.controls.update();
  }

  overview(side=this.view) {
    if (!this.started || this.showcase) {
      this.setView(vec(0,.38,0),this.inspectionOffset());
      return;
    }
    this.view=side;
    this.updateVisibility();
    this.caption.textContent=side==='player'?'FRIENDLY WATERS':'ENEMY WATERS';
    this.setView(vec(OFFSETS[side],0,0),vec(4.5,27,13.5));
  }

  zoom(factor) {
    if(!this.controls.enabled) return;
    const offset=this.camera.position.clone().sub(this.controls.target);
    offset.setLength(T.MathUtils.clamp(offset.length()*factor,this.controls.minDistance,this.controls.maxDistance));
    this.camera.position.copy(this.controls.target).add(offset);
    this.controls.update();
  }

  async move(target,offset,ms,valid) {
    const start=this.camera.position.clone(), look=this.controls.target.clone();
    const end=target.clone().add(offset);
    return tween(ms,t=>{
      this.camera.position.lerpVectors(start,end,smooth(t));
      this.controls.target.lerpVectors(look,target,smooth(t));
      this.controls.update();
    },valid);
  }

  mark(side,shot) {
    const mark=new T.Mesh(this.markerGeo,this.markerMaterials[shot.kind==='miss'?'miss':'hit']);
    mark.position.copy(cellPosition(side,shot.index));
    mark.position.y=.24;
    mark.rotation.x=-Math.PI/2;
    mark.userData.side=side;
    this.markers.add(mark);
    if (shot.kind==='sunk') {
      const model=this.models.get(side+shot.ship.id) ?? this.addShipModel(side,shot.ship);
      if(model) {
        model.userData.sunk=true;
        if(side==='enemy') this.visibleEnemy.add(shot.ship.id);
      }
    }
    this.updateVisibility();
  }

  particles(origin,type,count) {
    const shades={
      smoke:[0x2c3440,0x485666,0x58616b],
      splash:[0xd7f5ff,0xa2e7fd,0xbce9f2],
      fire:[0xffefb4,0xffb24e,0xff5c20],
      trail:[0x93dcf0,0xdefaff,0x8cc5df]
    };
    for(let i=0;i<count;i++) {
      const color=shades[type][i%3];
      const material=new T.SpriteMaterial({
        map:this.texture,color,opacity:1,depthWrite:false,
        blending:type==='fire'?T.AdditiveBlending:T.NormalBlending
      });
      const sprite=new T.Sprite(material);
      sprite.position.copy(origin);
      const angle=Math.random()*Math.PI*2;
      const speed=Math.random()*(type==='splash'?3:1.7);
      const velocity=vec(Math.sin(angle)*speed,(.25+Math.random())*(type==='splash'?4.5:1.25),Math.cos(angle)*speed);
      const life=type==='smoke'?1.55+Math.random()*.65:.37+Math.random()*.64;
      const size=type==='splash'?.14+Math.random()*.35:.35+Math.random()*.75;
      sprite.scale.setScalar(size);
      this.world.add(sprite);
      this.effects.push({sprite,velocity,life,age:0,size,type});
    }
  }

  removeEffect({sprite}) {
    sprite.removeFromParent();
    sprite.material.dispose();
  }

  async attack(request, audio) {
    const {side,shot,weapon}=request;
    const generation=this.generation;
    const valid=()=>generation===this.generation;
    const destination=cellPosition(side,shot.index);
    const previous=this.view;
    const sourceSide=side==='player'?'enemy':'player';
    const source=[...this.models.values()].find(model=>model.userData.side===sourceSide && !model.userData.sunk &&
      model.children.some(child=>child.name==='turret'));
    const full=this.cinematic && !this.contextLost && !reduced.matches && !document.hidden;
    this.controls.enabled=false;
    if(full && source && sourceSide==='player' && weapon==='cannon') {
      this.view=sourceSide;
      this.updateVisibility();
      this.caption.textContent='FRIENDLY WATERS / GUN CAMERA';
      const launch=source.position.clone();
      const offset=vec(4,2.0,5.3);
      if (!(await this.move(launch,offset,405,valid))) return;
      const angle=Math.atan2(destination.z-launch.z,-(destination.x-launch.x));
      const turrets=source.children.filter(item=>item.name==='turret');
      const angles=turrets.map(turret=>turret.rotation.y);
      if (!(await tween(185,t=>turrets.forEach((turret,index)=>{
        turret.rotation.y=T.MathUtils.lerp(angles[index], angle-source.rotation.y, smooth(t));
      }),valid))) return;
      const muzzle=turrets[0].localToWorld(vec(-.58,.25,0));
      this.particles(muzzle,'fire',8);
      this.particles(muzzle,'smoke',5);
    }
    if(!valid()) return;
    audio.play(weapon);
    this.view=side;
    this.updateVisibility();
    this.caption.textContent=(side==='player'?'FRIENDLY':'ENEMY')+' WATERS / '+label(shot.index);
    this.impact.textContent=(weapon==='cannon'?'SHELL':'TORPEDO')+' INBOUND';
    if(full) {
      const origin=destination.clone().add(weapon==='torpedo'?vec(-8,.19,4):vec(-10,4.5,-6));
      const projectile=new T.Mesh(this.projectileGeo,this.projectileMaterials[weapon]);
      projectile.position.copy(origin);
      projectile.userData.projectile=true;
      if(weapon==='torpedo') {
        projectile.scale.set(.43,.08,.085);
        projectile.rotation.y=-Math.atan2(destination.z-origin.z,destination.x-origin.x);
      } else projectile.scale.setScalar(.13);
      this.arms.push(projectile);
      this.world.add(projectile);
      const from=destination.clone().add(vec(6,4.8,7));
      const to=destination.clone().add(vec(3.15,2.25,4.7));
      let lastTrail=-1;
      const fired=await tween(weapon==='torpedo'?1050:750,t=>{
        projectile.position.lerpVectors(origin,destination,t);
        projectile.position.y+=weapon==='cannon'?Math.sin(Math.PI*t)*3.5:.1;
        this.camera.position.lerpVectors(from,to,smooth(t));
        this.controls.target.lerpVectors(projectile.position,destination,.6);
        this.controls.update();
        const trail=Math.floor(t*21);
        if(trail!==lastTrail) {
          this.particles(projectile.position,weapon==='torpedo'?'trail':'smoke',1);
          lastTrail=trail;
        }
      },valid);
      projectile.removeFromParent();
      this.arms=this.arms.filter(object=>object!==projectile);
      if(!fired) return;
    } else if(previous!==side && !reduced.matches) {
      this.overview(side);
    }
    if(!valid()) return;
    this.mark(side,shot);
    this.impact.textContent=label(shot.index)+' / '+(shot.kind==='sunk'?shot.ship.name.toUpperCase()+' SUNK':shot.kind.toUpperCase());
    this.particles(destination,shot.kind==='miss'?'splash':'fire',shot.kind==='sunk'?29:19);
    if(shot.kind!=='miss') {
      this.particles(destination.clone().add(vec(0,.45,0)),'smoke',shot.kind==='sunk'?22:11);
      this.particles(destination,'splash',7);
    }
    audio.play(shot.kind);
    await delay(full?640:135);
    if(!valid()) return;
    if(full) {
      await this.move(vec(OFFSETS[side],0,0),vec(4.5,27,13.5),350,valid);
      if(!valid()) return;
    }
    this.controls.enabled=true;
    this.caption.textContent=side==='player'?'FRIENDLY WATERS':'ENEMY WATERS';
    this.impact.textContent='';
  }

  frame(t) {
    const dt=Math.min(.045,t-(this.last??t));
    this.last=t;
    if (this.contextLost) return;
    this.water.material.uniforms.clock.value=t;
    const objects=this.showcase?[this.showcase]:[...this.models.values()].filter(item=>item.visible);
    for(const model of objects) {
      if(model.userData.sunk) model.userData.baseY=Math.max(-.65,model.userData.baseY-dt*.27);
      model.position.y=(model.userData.baseY||0)+Math.sin(t*1.48+model.position.x*.25)*.06;
      model.rotation.x=Math.sin(t*1.07+model.position.z)*.035;
      model.rotation.z=Math.sin(t*1.25)*.018+(model.userData.sunk?.15:0);
      model.traverse(item=>{if(item.name==='radar') item.rotation.y=t*1.65;});
    }
    this.effects=this.effects.filter(effect=>{
      const {sprite,velocity,life,type,size}=effect;
      effect.age+=dt;
      if(effect.age>=life) {
        this.removeEffect(effect);
        return false;
      }
      sprite.position.addScaledVector(velocity,dt);
      if(type==='splash') velocity.y-=8*dt;
      const p=effect.age/life;
      sprite.material.opacity=(1-p)*(type==='smoke'?.68:1);
      sprite.scale.setScalar(size*(1+p*(type==='smoke'?2.8:1.1)));
      return true;
    });
    if(this.controls.enabled) this.controls.update();
    this.sky.position.copy(this.camera.position);
    this.renderer.render(this.world,this.camera,this.stage,this.markers,this.boardGrid);
  }
}

export class TacticalView {
  cinematic=false;
  constructor(caption,impact) { this.caption=caption;this.impact=impact; }
  reset(){this.impact.textContent='';this.overview('player');}
  previewShip(ship){this.caption.textContent=ship.toUpperCase()+' / TACTICAL VIEW';}
  setFleet(match,side='enemy'){this.overview(side);}
  zoom(){}
  overview(side='player'){this.caption.textContent=side==='player'?'FRIENDLY WATERS':'ENEMY WATERS';}
  async attack({side,shot,weapon},audio){
    this.overview(side);
    audio.play(weapon);
    this.impact.textContent=label(shot.index)+' / '+shot.kind.toUpperCase();
    audio.play(shot.kind);
  }
}
