// The Horizon custom trainer rig, built from the same fields as the game.
// The game bundle uses this exact rig for the player; the lobby preview uses
// it to show the real character while you edit it.
import * as THREE from 'three';

// Horizon uses a torus with a start angle and a limited sweep for eyes and smiles.
class HzTorusGeometry extends THREE.BufferGeometry {
  constructor(radius = 1, tube = 0.4, radialSegments = 12, tubularSegments = 48, arc = Math.PI * 2, thetaStart = 0, thetaLength = Math.PI * 2) {
    super();
    this.type = 'HzTorusGeometry';
    radialSegments = Math.floor(radialSegments); tubularSegments = Math.floor(tubularSegments);
    const index = [], vertices = [], normals = [], uvs = [];
    const vertex = new THREE.Vector3(), normal = new THREE.Vector3(), centre = new THREE.Vector3();
    for (let i = 0; i <= radialSegments; i++) {
      const v = thetaStart + (i / radialSegments) * thetaLength;
      for (let j = 0; j <= tubularSegments; j++) {
        const u = (j / tubularSegments) * arc;
        vertex.x = (radius + tube * Math.cos(v)) * Math.cos(u);
        vertex.y = (radius + tube * Math.cos(v)) * Math.sin(u);
        vertex.z = tube * Math.sin(v);
        vertices.push(vertex.x, vertex.y, vertex.z);
        centre.x = radius * Math.cos(u); centre.y = radius * Math.sin(u);
        normal.subVectors(vertex, centre).normalize();
        normals.push(normal.x, normal.y, normal.z);
        uvs.push(j / tubularSegments, i / radialSegments);
      }
    }
    for (let i = 1; i <= radialSegments; i++) {
      for (let j = 1; j <= tubularSegments; j++) {
        const a = (tubularSegments + 1) * i + j - 1;
        const b2 = (tubularSegments + 1) * (i - 1) + j - 1;
        const c = (tubularSegments + 1) * (i - 1) + j;
        const d = (tubularSegments + 1) * i + j;
        index.push(a, b2, d, b2, c, d);
      }
    }
    this.setIndex(index);
    this.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    this.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    this.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  }
}

// Short aliases used by the game rig code.
const Mn = THREE.Group, K = THREE.Mesh, q = THREE.BoxGeometry, Aa = THREE.CylinderGeometry, Ra = THREE.SphereGeometry, za = HzTorusGeometry, J = THREE.MeshStandardMaterial, H = THREE.Vector3;

function Ld(e, t = {}) { return new J({ color: e, roughness: 0.82, metalness: 0, flatShading: true, ...t }); }
function Z(e, t, n, r) { var i = new K(new q(e, t, n), r); i.castShadow = true; i.receiveShadow = true; return i; }
function Rd(e, t, n = 12) { var r = new K(new Ra(e, n, Math.max(6, Math.floor(n * 0.75))), t); r.castShadow = true; r.receiveShadow = true; return r; }
function zd(e, t, n, r, i = 8) { var a = new K(new Aa(e, t, n, i), r); a.castShadow = true; a.receiveShadow = true; return a; }
function Q(e, t, n = 0, r = 0, i = 0) { t.position.set(n, r, i); e.add(t); return t; }
function hzM(c,o){return Ld(c,Object.assign({flatShading:!1},o||{}));}

function hzShade(hex,f){var n=parseInt(String(hex).replace('#',''),16);var r=Math.round(((n>>16)&255)*f),g=Math.round(((n>>8)&255)*f),b=Math.round((n&255)*f);return '#'+((1<<24)+(Math.min(255,r)<<16)+(Math.min(255,g)<<8)+Math.min(255,b)).toString(16).slice(1);}

function hzLite(hex,f){var n=parseInt(String(hex).replace('#',''),16);var r=(n>>16)&255,g=(n>>8)&255,b=n&255;r=Math.round(r+(255-r)*f);g=Math.round(g+(255-g)*f);b=Math.round(b+(255-b)*f);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);}

function hzMat(v,fallback){
  if(typeof v==='string')return hzM(v);
  if(v&&v.isMaterial)return v;
  return hzM(fallback||'#222222');
}

function hzMix(v,fn,fallback){
  if(typeof v==='string')return hzM(fn(v));
  if(v&&v.isMaterial)return v;
  return hzM(fallback||'#222222');
}

function hzSpike(p,mat,bx,by,bz,dx,dy,dz,len,rad){var d=new H(dx,dy,dz).normalize();var m=new K(new Aa(.005,rad,len,7,1),mat);m.castShadow=!0;m.position.set(bx,by,bz);m.quaternion.setFromUnitVectors(new H(0,1,0),d);m.translateY(len/2);p.add(m);return m;}

function hzFace(head,o){
  var white=hzM('#ffffff'), iris=hzMat(o.eye,'#4a6fa8'), irisD=hzMat(o.dark,'#1c2c4a'),
    irisL=hzMix(o.eye,function(c){return hzLite(c,.4);},'#7f9fd8'),
    pupil=hzMix(o.dark,function(c){return hzShade(c,.65);},'#101828'),
    brow=hzMat(o.brow,o.dark||'#222222'), lash=hzMix(o.dark,function(c){return hzShade(c,.8);},'#222222'),
    mouth=hzMat(o.mouth,'#a05a52'), line=hzMix(o.mouth,function(c){return hzShade(c,.55);},'#6a3a38');
  var r=o.eyeR||.05, xo=o.xo||.093, yo=o.y||.205;
  var bdy=(o.browY===undefined?.094:o.browY), btl=(o.browTilt===undefined?-.04:o.browTilt);
  for(var e of [1,-1]){
    var g=new Mn();g.position.set(e*xo,yo,.192);g.rotation.y=e*.32;head.add(g);
    var ew=Q(g,Rd(r,white,14),0,0,.006); ew.scale.set(.98,1.02,.3);
    var ir=Q(g,Rd(r*.76,irisD,14),0,-.002,.015); ir.scale.set(.92,.98,.24);
    var ic=Q(g,Rd(r*.62,iris,14),0,-.002,.019); ic.scale.set(.92,.98,.22);
    Q(g,Rd(r*.3,pupil,10),0,0,.0235).scale.set(.86,1,.22);
    Q(g,Rd(r*.2,irisL,8),-e*r*.24,r*.48,.028);
    Q(g,Rd(r*.13,white,8),e*r*.36,-r*.4,.0295);
    var la=new K(new za(r*1.02,.011,6,16,Math.PI*.02,Math.PI*.96),lash); la.scale.set(.98,1.02,.55); la.position.set(0,0,.021); la.rotation.z=e*.1; g.add(la);
    hzSpike(g,lash,e*r*.98,r*.42,.014,e*.9,.6,.1,.055,.013);
    var br=Q(g,Z(r*1.6,.017,.02,brow),e*.004,bdy,.013); br.rotation.z=e*btl;
  }
  var my=o.mouthY===undefined?.086:o.mouthY;
  if(o.teeth){
    var mw=o.mouthW||.075;
    var mo=Q(head,Rd(mw*.9,mouth,14),0,my+.004,.212); mo.scale.set(1.2,.62,.16);
    var te=Q(head,Rd(mw*.7,white,12),0,my+.02,.219); te.scale.set(1.14,.3,.14);
    var tg=Q(head,Rd(mw*.44,hzM('#cc554c'),10),0,my-.018,.219); tg.scale.set(1,.3,.14);
  }else{
    var sm=new K(new za(.046,.0095,6,14,Math.PI*.04,Math.PI*.92),line); sm.rotation.z=Math.PI; sm.scale.set(1.05,.6,.6); sm.position.set(0,my+.03,.217); head.add(sm);
  }
}

function HzHero(style){
  var st=style||{};
  function hex(v,fb){return /^#[0-9a-f]{6}$/i.test(String(v||''))?v:fb;}
  var skinHex=hex(st.skin,'#f0c39b'),hairHex=hex(st.hair,'#33241a'),topHex=hex(st.top,'#e0523f'),
    shirtHex=hex(st.shirt,'#f4f2e8'),pantsHex=hex(st.pants,'#3a4a63'),shoeHex=hex(st.shoe,'#20252c'),
    accentHex=hex(st.accent,'#f6f2e6'),hatHex=hex(st.hatColor,topHex),
    packHex=hex(st.packColor,'#c58b3f'),gloveHex=hex(st.glovesColor,'#20252c');
  var skin=hzM(skinHex),hair=hzM(hairHex),hairD=hzM(hzShade(hairHex,.72)),hairL=hzM(hzLite(hairHex,.2)),
    top=hzM(topHex),topD=hzM(hzShade(topHex,.78)),topL=hzM(hzLite(topHex,.16)),
    shirt=hzM(shirtHex),shirtD=hzM(hzShade(shirtHex,.85)),
    pants=hzM(pantsHex),pantsD=hzM(hzShade(pantsHex,.8)),
    shoe=hzM(shoeHex),shoeD=hzM(hzShade(shoeHex,.72)),sole=hzM('#f2f0ea'),accent=hzM(accentHex),
    hat=hzM(hatHex),hatD=hzM(hzShade(hatHex,.78)),
    pack=hzM(packHex),packD=hzM(hzShade(packHex,.78)),glove=hzM(gloveHex),
    white=hzM('#ffffff'),lace=hzM('#ece9e0'),eyeCol=hzM('#3f78b8'),eyeDark=hzM('#1b2a4a'),mouthM=hzM('#a05a52'),strap=hzM(hzShade(topHex,.55));
  var outfit=String(st.outfit||'jacket'),shorts=!!st.shorts,longHair=!!st.hairLong,hatKind=st.hat||'';
  var armTop=outfit==='vest'?shirt:top;
  var legM=outfit==='overalls'?top:pants,legD=outfit==='overalls'?topD:pantsD;
  var root=new Mn(),hips=new Mn();hips.position.y=.95;root.add(hips);
  // Hips and lower body.
  Q(hips,Z(.42,.17,.29,legM),0,.03,0);
  Q(hips,Z(.44,.05,.3,legD),0,.1,0);
  if(outfit==='robe'){
    var skirt=Q(hips,zd(.2,.34,.44,top,16),0,-.15,0);skirt.scale.set(1.2,1,.82);
    Q(hips,Z(.43,.07,.3,accent),0,.06,0);
  }else if(outfit==='coat'){
    var cs=Q(hips,zd(.215,.3,.34,top,14),0,-.12,0);cs.scale.set(1.22,1,.8);
    Q(hips,Z(.05,.32,.03,topD),0,-.13,.252);
  }else if(outfit==='overalls'){
    Q(hips,Z(.42,.08,.29,top),0,.02,0);
  }
  if(st.belt)Q(hips,Z(.43,.07,.3,strap),0,.125,0);
  if(st.sash)Q(hips,Z(.45,.09,.31,accent),0,.02,0);
  if(st.satchel)Q(hips,Z(.2,.2,.12,pack),.3,-.02,.02);
  var leg=function(side){
    var thigh=new Mn();thigh.position.set(side*.108,-.07,0);hips.add(thigh);
    if(shorts){
      Q(thigh,zd(.116,.132,.31,legM,12),0,-.14,0);
      Q(thigh,zd(.134,.138,.045,legD,12),0,-.3,0);
    }else if(outfit!=='robe'){
      Q(thigh,zd(.108,.094,.36,legM,12),0,-.19,0);
    }
    var knee=new Mn();knee.position.y=-.38;thigh.add(knee);
    if(outfit==='robe'){
      Q(knee,zd(.085,.07,.16,skin,10),0,-.08,0);
    }else if(shorts){
      Q(knee,zd(.086,.07,.14,skin,10),0,-.06,0);
    }else{
      Q(knee,zd(.092,.078,.16,legM,12),0,-.06,0);
    }
    if(shorts)Q(knee,zd(.06,.056,.2,skin,10),0,-.28,0);
    // Sneaker: upper, toe cap, white sole and accent flash.
    Q(knee,Z(.15,.1,.27,shoe),0,-.445,.045);
    Q(knee,Rd(.072,shoe,10),0,-.44,.15).scale.set(1,.86,1.08);
    Q(knee,Z(.145,.12,.055,shoeD),0,-.412,-.07);
    Q(knee,Z(.166,.042,.31,sole),0,-.503,.05);
    Q(knee,Z(.156,.03,.09,sole),0,-.47,.16);
    Q(knee,Z(.016,.05,.16,accent),side*.076,-.445,.05);
    Q(knee,Z(.1,.026,.05,lace),0,-.395,.12);
    return {thigh:thigh,knee:knee};
  };
  var legL=leg(1),legR=leg(-1);
  var chest=new Mn();chest.position.y=.06;hips.add(chest);
  // Torso: inner shirt.
  Q(chest,Z(.4,.5,.25,shirt),0,.29,0);
  Q(chest,Z(.42,.07,.27,shirtD),0,.05,0);
  Q(chest,zd(.062,.078,.13,skin,10),0,.66,0);
  if(shirtHex.toLowerCase()!=='#f4f2e8'&&shirtHex.toLowerCase()!=='#ffffff')Q(chest,Z(.2,.06,.04,shirtD),0,.6,.125);
  if(outfit==='jacket'||outfit==='coat'||outfit==='hoodie'){
    // Open jacket: back, shoulders, front panels, trim and lapels.
    Q(chest,Z(.47,.55,.12,top),0,.29,-.125);
    Q(chest,Z(.58,.11,.34,top),0,.575,-.02);
    Q(chest,Z(.5,.06,.31,topD),0,.028,-.01);
    Q(chest,Z(.22,.11,.17,topD),0,.625,-.05);
    for(var v of [1,-1]){
      Q(chest,Z(.15,.55,.11,top),v*.196,.29,.09);
      Q(chest,Z(.13,.2,.095,topD),v*.2,.48,.09);
      Q(chest,Z(.026,.54,.1,accent),v*.133,.29,.128);
      Q(chest,Z(.16,.05,.11,topD),v*.2,.04,.095);
      var lap=Q(chest,Z(.09,.27,.065,topL),v*.122,.53,.142);lap.rotation.set(-.08,0,-v*.32);
      Q(chest,Z(.07,.05,.07,accent),v*.18,.57,.122);
      if(outfit==='hoodie')Q(chest,Z(.11,.13,.05,topD),v*.17,.12,.12);
      if(st.gloves)Q(chest,Z(.1,.05,.1,glove),v*.196,.585,.06);
    }
    if(outfit!=='jacket')Q(chest,Z(.035,.055,.035,accent),0,.47,.136);
    if(outfit==='hoodie')Q(chest,Z(.3,.14,.14,topD),0,.53,-.14);
  }else if(outfit==='tee'){
    Q(chest,Z(.44,.13,.27,top),0,.53,0);
    Q(chest,Z(.43,.055,.27,topD),0,.46,0);
    Q(chest,Z(.3,.16,.03,accent),0,.3,.128);
    for(var v2 of [1,-1]){
      var cl=Q(chest,Z(.1,.14,.05,top),v2*.075,.6,.12);cl.rotation.z=v2*.32;
    }
    Q(chest,Z(.22,.06,.05,topD),0,.655,-.055);
  }else if(outfit==='vest'){
    Q(chest,Z(.42,.5,.27,top),0,.29,0);
    Q(chest,Z(.44,.09,.3,topD),0,.04,0);
    for(var v3 of [1,-1]){
      Q(chest,Z(.03,.46,.04,accent),v3*.125,.3,.135);
      Q(chest,Z(.1,.1,.035,topD),v3*.2,.14,.135);
    }
  }else if(outfit==='overalls'){
    Q(chest,Z(.36,.3,.27,top),0,.17,0);
    Q(chest,Z(.24,.34,.06,top),0,.42,.11);
    for(var v4 of [1,-1]){
      Q(chest,Z(.07,.34,.05,top),v4*.15,.5,.12).rotation.z=v4*.08;
      Q(chest,Z(.07,.07,.06,accent),v4*.157,.57,.125);
      Q(chest,Z(.13,.1,.04,topD),v4*.2,.14,.135);
    }
    Q(chest,Z(.2,.09,.08,top),0,.585,-.06);
  }
  if(st.pendant){
    var chain=Q(chest,new K(new za(.13,.014,6,18),white),0,.6,.05);chain.rotation.x=Math.PI/2+.25;
    Q(chest,Rd(.038,accent,10),0,.5,.15);
  }
  if(st.backpack){
    // Backpack with pockets on the back.
    Q(chest,Z(.34,.38,.17,pack),0,.31,-.215);
    Q(chest,Z(.35,.09,.18,packD),0,.47,-.215);
    Q(chest,Z(.22,.16,.05,packD),0,.2,-.31);
    for(var bp of [1,-1]){
      Q(chest,Z(.05,.46,.04,strap),bp*.15,.36,.13).rotation.z=bp*.04;
      Q(chest,Z(.05,.46,.04,strap),bp*.2,.4,-.12);
    }
  }
  var arm=function(side){
    var sh=new Mn();sh.position.set(side*.3,.52,0);chest.add(sh);
    Q(sh,Rd(.1,armTop,10),0,-.01,0);
    Q(sh,zd(.092,.086,.24,armTop,12),0,-.11,0);
    var cuffM=outfit==='tee'?armTop:accent;
    Q(sh,zd(.096,.092,.045,cuffM,12),0,-.225,0);
    var el=new Mn();el.position.y=-.33;sh.add(el);
    Q(el,zd(.058,.05,.24,skin,10),0,-.15,0);
    var handM=st.gloves?glove:skin;
    if(st.gloves)Q(el,zd(.062,.06,.1,glove,10),0,-.2,0);
    var hand=Q(el,Rd(.058,handM,10),0,-.3,0);hand.scale.set(.85,1.05,.9);
    Q(el,Rd(.02,handM,6),side*-.048,-.285,.03);
    return {shoulder:sh,elbow:el};
  };
  var armL=arm(1),armR=arm(-1);
  var head=new Mn();head.position.y=.7;chest.add(head);
  var face=Q(head,Rd(.235,skin,18),0,.2,0);face.scale.set(.97,1.04,.95);
  for(var e0 of [1,-1])Q(head,Rd(.046,skin,10),e0*.228,.185,-.01);
  hzFace(head,{eye:eyeCol,dark:eyeDark,brow:hairD,mouth:mouthM,mouthY:.086,browY:.1,browTilt:-.03,teeth:true,mouthW:.07});
  if(st.glasses){
    for(var g1 of [1,-1]){
      var gl=new K(new za(.082,.012,6,16),hzM('#1c2230'));gl.position.set(g1*.093,.207,.236);head.add(gl);
      Q(head,Z(.07,.012,.02,hzM('#1c2230')),g1*.093,.242,.236);
    }
    Q(head,Z(.04,.012,.02,hzM('#1c2230')),0,.21,.236);
  }
  // Hair: anime dome, back mass, side locks, fringe and spikes.
  var cap=new K(new Ra(.256,20,12,0,Math.PI*2,0,Math.PI*.52),hair);cap.castShadow=true;cap.receiveShadow=true;Q(head,cap,0,.225,-.02);
  Q(head,Rd(.242,hair,14),0,.14,-.088).scale.set(1.04,1.0,.8);
  for(var h of [1,-1]){
    Q(head,Rd(.08,hair,10),h*.212,.15,.0).scale.set(.66,1.15,1.0);
    hzSpike(head,hair,h*.2,.28,-.03,h*.66,.8,-.08,.2,.066);
    if(longHair){
      Q(head,Rd(.07,hair,10),h*.222,.02,.02).scale.set(.62,1.9,.95);
      Q(head,Rd(.05,hairL,8),h*.214,-.2,.035).scale.set(.6,1.0,.8);
    }
  }
  // Fringe: three swept bangs over the brow, mirrored with a side part.
  hzSpike(head,hair,.02,.36,.17,.12,-1,.32,.15,.072);
  hzSpike(head,hairD,-.1,.35,.165,-.35,-1,.28,.13,.062);
  hzSpike(head,hairL,.12,.35,.16,.42,-1,.26,.125,.058);
  hzSpike(head,hair,0,.42,-.02,.06,1,-.05,.22,.076);
  hzSpike(head,hairD,-.1,.4,-.05,-.42,.85,-.2,.19,.07);
  hzSpike(head,hairL,.1,.4,-.05,.42,.85,-.2,.19,.066);
  hzSpike(head,hairD,0,.3,-.22,0,.2,-1,.22,.08);
  if(longHair){
    Q(head,Rd(.24,hair,14),0,.03,-.115).scale.set(1.08,1.55,.66);
    Q(head,Rd(.16,hairL,10),0,-.2,-.09).scale.set(1.1,.5,.72);
  }
  if(hatKind==='cap'){
    var hcap=new K(new Ra(.262,18,10,0,Math.PI*2,0,Math.PI*.5),hat);hcap.castShadow=true;Q(head,hcap,0,.3,-.02);
    Q(head,Z(.42,.05,.26,hat),0,.29,.2);
    var hbrim=Q(head,zd(.24,.3,.045,hatD,14),0,.27,.31);hbrim.rotation.x=.08;
    Q(head,Rd(.04,accent,8),0,.43,-.02);
    Q(head,Rd(.07,accent,10),0,.36,.245).scale.set(1,1,.35);
  }else if(hatKind==='beanie'){
    var bn=new K(new Ra(.27,16,10,0,Math.PI*2,0,Math.PI*.48),hat);bn.castShadow=true;Q(head,bn,0,.2,.02);
    Q(head,zd(.27,.27,.075,hatD,16),0,.31,.02);
  }else if(hatKind==='bucket'){
    Q(head,zd(.3,.36,.18,hat,14),0,.33,0);
    Q(head,zd(.44,.44,.045,hatD,14),0,.255,0);
  }else if(hatKind==='straw'){
    Q(head,zd(.46,.5,.05,hat,16),0,.255,0);
    Q(head,zd(.2,.27,.15,hat,12),0,.335,0);
    Q(head,zd(.28,.28,.05,accent,12),0,.28,0);
  }else if(hatKind==='headband'){
    var hbm=new K(new za(.24,.035,6,18),accent);hbm.rotation.x=Math.PI/2;Q(head,hbm,0,.26,0);
    Q(head,Z(.07,.2,.035,accent),.2,.16,-.11);Q(head,Z(.06,.15,.03,accent),.27,.1,-.15);
  }else if(hatKind==='brim'){
    Q(head,zd(.42,.46,.05,hat,14),0,.26,0);
    Q(head,zd(.2,.24,.16,hat,12),0,.345,0);
    Q(head,zd(.25,.25,.04,accent,12),0,.285,0);
  }
  return {root:root,hips:hips,chest:chest,headGroup:head,legL:legL,legR:legR,armL:armL,armR:armR,baseHipY:hips.position.y};
}

export function buildHorizonRig(style, targetHeight = 2.02) {
  const rig = HzHero(style || {});
  const root = new THREE.Group();
  root.add(rig.root);
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(rig.root);
  const size = box.getSize(new THREE.Vector3());
  root.scale.setScalar(targetHeight / Math.max(size.y, 0.01));
  rig.root.position.y = -box.min.y;
  return { root, rig };
}
