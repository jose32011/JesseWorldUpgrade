import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {RACE_CARS} from './tracks.js';
import {capTextureSize} from './texture-cap.js';
import {simplifyMaterials} from '../mobile-graphics.js';

// Downloaded CC0 car bodies (public/models/racing/cars). Each file is one mesh
// with a baked livery, so the model keeps its own paint, glass and wheels.
// Model front is +Z, like the built-in cars.
const BODIES={
 comet:{file:'gt-race-car',length:4.54},
 viper:{file:'drift-sedan',length:4.62},
 ridge:{file:'group-b-rally-car',length:4.42},
 thunder:{file:'drag-racing-muscle-car',length:4.78},
};

const loader=new GLTFLoader(),files=new Map();
function loadFile(name){
 if(!files.has(name)){
  files.set(name,loader.loadAsync(`/models/racing/cars/${name}.glb`).catch(error=>{files.delete(name);throw error;}));
 }
 return files.get(name);
}

function createTemplate(gltf,config,type,maxTexture=0){
 const source=gltf.scene;
 source.updateMatrixWorld(true);
 const box=new THREE.Box3().setFromObject(source),size=box.getSize(new THREE.Vector3()),centre=box.getCenter(new THREE.Vector3());
 const scale=config.length/Math.max(size.z,.001),group=new THREE.Group();
 group.name=type.name;
 source.traverse(part=>{
  if(!part.isMesh)return;
  part.castShadow=true;part.receiveShadow=false;
  // Keep the photo maps, but soften the very glossy specular of the source.
  for(const material of Array.isArray(part.material)?part.material:[part.material]){
   if(!material)continue;
   if(material.roughness!==undefined)material.roughness=Math.max(.32,material.roughness);
   if(material.metalness!==undefined)material.metalness=Math.min(.85,material.metalness);
   material.envMapIntensity=1.15;
   // A phone keeps a 512 px copy of the baked livery, not the 2K original.
   if(maxTexture)for(const key of ['map','normalMap','roughnessMap','metalnessMap','emissiveMap','aoMap'])if(material[key])material[key]=capTextureSize(material[key],maxTexture);
  }
 });
 const holder=new THREE.Group();
 holder.add(source);
 holder.scale.setScalar(scale);
 holder.position.set(-centre.x*scale,-box.min.y*scale,-centre.z*scale);
 group.add(holder);
 group.userData.glbCar=true;
 return group;
}

// Resolves with the downloaded bodies keyed by race car id. The caller keeps
// the built-in cars until this finishes, so the track is never empty.
export async function buildRaceCarLibrary(types=RACE_CARS,maxTexture=0,lite=false){
 const library=new Map();
 await Promise.all(types.map(async type=>{
  const config=BODIES[type.id];
  if(!config)return;
  const model=createTemplate(await loadFile(config.file),config,type,maxTexture);
  if(lite)simplifyMaterials(model);
  library.set(type.id,model);
 }));
 return library;
}
