import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {capTextureSize} from './texture-cap.js';

// Trees and bushes from the rpg project (KayKit "Stylized Nature", CC0).
// Each file is a small glTF with two masked materials (bark and leaves), so the
// forest is drawn with one instanced mesh per part instead of one clone each.
const BASE='/models/racing/nature/';
const loader=new GLTFLoader(),baked=new Map();

function loadBaked(name){
 if(!baked.has(name)){
  baked.set(name,loader.loadAsync(`${BASE}${name}.gltf`).then(gltf=>{
   const source=gltf.scene;
   source.updateMatrixWorld(true);
   const parts=[],bounds=new THREE.Box3();
   source.traverse(node=>{
    if(!node.isMesh||!node.geometry?.attributes?.position)return;
    // Bake the node transform into the geometry so instances can share it.
    const geometry=node.geometry.clone();
    geometry.applyMatrix4(node.matrixWorld);
    geometry.computeBoundingBox();
    bounds.union(geometry.boundingBox);
    for(const material of Array.isArray(node.material)?node.material:[node.material]){
     if(!material)continue;
     material.side=THREE.DoubleSide;
     material.shadowSide=THREE.DoubleSide;
     material.roughness=.95;
     material.metalness=0;
    }
    parts.push({geometry,material:node.material});
   });
   return {parts,height:Math.max(.01,bounds.max.y-bounds.min.y),base:bounds.min.y};
  }).catch(error=>{baked.delete(name);throw error;}));
 }
 return baked.get(name);
}

async function plant(scene,name,spots,maxTexture=0,lite=false){
 const {parts,height,base}=await loadBaked(name);
 // Phones keep a small copy of the bark and leaf maps.
 if(maxTexture)for(const part of parts)for(const material of Array.isArray(part.material)?part.material:[part.material]){
  if(!material)continue;
  for(const key of ['map','normalMap','roughnessMap','metalnessMap','emissiveMap','aoMap'])if(material[key])material[key]=capTextureSize(material[key],maxTexture);
 }
 // Phones drop the normal map and PBR lighting on trees but keep the cut-out
 // leaf and bark photos, so the forest still looks like the desktop forest.
 if(lite)for(const part of parts){
  const convert=material=>{
   if(!material||!material.isMeshStandardMaterial)return material;
   return new THREE.MeshLambertMaterial({map:material.map,color:material.color.clone(),alphaTest:material.alphaTest||.5,side:THREE.DoubleSide,transparent:material.transparent,opacity:material.opacity});
  };
  part.material=Array.isArray(part.material)?part.material.map(convert):convert(part.material);
 }
 const matrix=new THREE.Matrix4(),position=new THREE.Vector3(),scaling=new THREE.Vector3(),quaternion=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0);
 for(const part of parts){
  const instances=new THREE.InstancedMesh(part.geometry,part.material,spots.length);
  instances.name=`Race forest ${name}`;
  spots.forEach((spot,index)=>{
   const scale=spot.height/height;
   quaternion.setFromAxisAngle(up,spot.rotation??0);
   position.set(spot.x,spot.y-base*scale,spot.z);
   scaling.setScalar(scale);
   matrix.compose(position,quaternion,scaling);
   instances.setMatrixAt(index,matrix);
  });
  instances.instanceMatrix.needsUpdate=true;
  instances.castShadow=true;
  instances.receiveShadow=true;
  instances.computeBoundingSphere();
  scene.add(instances);
 }
 return spots.length;
}

// Resolves with the number of trees added. The race starts without waiting, so
// trees appear a moment after the ground.
export async function plantRaceForest(scene,spots,{maxTexture=0,lite=false}={}){
 const groups=new Map();
 for(const spot of spots){
  if(!groups.has(spot.file))groups.set(spot.file,[]);
  groups.get(spot.file).push(spot);
 }
 const counts=await Promise.all([...groups].map(([name,list])=>plant(scene,name,list,maxTexture,lite).catch(()=>0)));
 return counts.reduce((sum,count)=>sum+count,0);
}
