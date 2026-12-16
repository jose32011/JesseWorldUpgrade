import * as THREE from 'three';

// Race sky: one dome shader gives a graded sky, soft drifting clouds, a sun
// glow and optional stars. No downloaded textures and no extra draw calls.
const PALETTES={
 mountain:{top:0x2b79bd,horizon:0xa9dcf0,sun:0xfff2ce,clouds:1,stars:0},
 desert:{top:0x3b92c4,horizon:0xf4d5a4,sun:0xfff0c2,clouds:.5,stars:0},
 ice:{top:0x4b8cc2,horizon:0xe4f1f8,sun:0xfff6e2,clouds:.75,stars:0},
 space:{top:0x04060f,horizon:0x161c38,sun:0xffe6b8,clouds:0,stars:1},
};

const vertexShader=`varying vec3 skyDirection;void main(){skyDirection=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`;

const fragmentShader=`
varying vec3 skyDirection;
uniform vec3 topColor,horizonColor,sunColor,sunDirection;
uniform float time,cloudAmount,starAmount;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.55;for(int i=0;i<3;i++){v+=a*noise(p);p=mat2(1.6,-1.2,1.2,1.6)*p+13.7;a*=.5;}return v;}
void main(){
 vec3 d=normalize(skyDirection);
 float h=max(d.y,0.0);
 vec3 color=mix(horizonColor,topColor,pow(h,.55));
 float facing=max(dot(d,sunDirection),0.0);
 color+=sunColor*pow(facing,300.0)*1.7;
 color+=sunColor*pow(facing,10.0)*.15;
 if(cloudAmount>.001){
  vec2 uv=d.xz/(h+.22)*2.4+vec2(time*.004,time*.0016);
  float n=fbm(uv)*.68+fbm(uv*2.3+4.7)*.32;
  float cloud=smoothstep(.5,.78,n)*smoothstep(.01,.14,h)*cloudAmount;
  float lit=smoothstep(.35,.8,fbm(uv+sunDirection.xz*.15));
  vec3 tone=mix(vec3(.70,.77,.86),vec3(1.0,.99,.96),lit);
  color=mix(color,tone,cloud*.82);
 }
 if(starAmount>.001){
  vec2 starUV=d.xz/(abs(d.y)+.25)*95.0;
  float star=pow(hash(floor(starUV)),80.0)*smoothstep(0.0,.28,d.y);
  color+=vec3(.86,.9,1.0)*star*starAmount*1.6;
 }
 gl_FragColor=vec4(color,1.0);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;

// Phone sky: the same colours, sun and soft clouds with one cheap noise layer
// instead of the full multi-octave clouds. Much less work for every pixel.
const liteFragmentShader=`
varying vec3 skyDirection;
uniform vec3 topColor,horizonColor,sunColor,sunDirection;
uniform float time,cloudAmount,starAmount;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
void main(){
 vec3 d=normalize(skyDirection);
 float h=max(d.y,0.0);
 vec3 color=mix(horizonColor,topColor,pow(h,.55));
 float facing=max(dot(d,sunDirection),0.0);
 color+=sunColor*pow(facing,300.0)*1.7;
 color+=sunColor*pow(facing,10.0)*.15;
 if(cloudAmount>.001){
  vec2 uv=d.xz/(h+.22)*2.4+vec2(time*.004,time*.0016);
  float n=noise(uv)*.72+noise(uv*2.3+4.7)*.28;
  float cloud=smoothstep(.5,.78,n)*smoothstep(.01,.14,h)*cloudAmount;
  color=mix(color,vec3(.93,.96,1.0),cloud*.72);
 }
 if(starAmount>.001){
  vec2 starUV=d.xz/(abs(d.y)+.25)*95.0;
  float star=pow(hash(floor(starUV)),80.0)*smoothstep(0.0,.28,d.y);
  color+=vec3(.86,.9,1.0)*star*starAmount*1.6;
 }
 gl_FragColor=vec4(color,1.0);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;

export function createRaceSky(scene,theme='mountain',sunDirection=new THREE.Vector3(.58,.73,-.36),lite=false){
 const palette=PALETTES[theme]||PALETTES.mountain;
 const uniforms={
  topColor:{value:new THREE.Color(palette.top)},
  horizonColor:{value:new THREE.Color(palette.horizon)},
  sunColor:{value:new THREE.Color(palette.sun)},
  sunDirection:{value:sunDirection.clone().normalize()},
  time:{value:0},cloudAmount:{value:palette.clouds},starAmount:{value:palette.stars},
 };
 const dome=new THREE.Mesh(new THREE.SphereGeometry(1,lite?16:32,lite?8:16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms,vertexShader,fragmentShader:lite?liteFragmentShader:fragmentShader}));
 dome.name='Race sky dome';
 dome.renderOrder=-1000;
 dome.frustumCulled=false;
 dome.scale.setScalar(1500);
 scene.add(dome);
 return {
  update(camera,time){
   dome.position.copy(camera.position);
   dome.scale.setScalar(camera.far*.9);
   uniforms.time.value=time;
  },
 };
}
