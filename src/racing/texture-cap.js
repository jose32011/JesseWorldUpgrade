import * as THREE from 'three';

// A phone shares its graphics memory with the browser, and the downloaded car
// and tree models carry 2K photo maps. Drawing each large map once into a
// smaller canvas keeps the same look and frees most of that memory, which is
// what made the race tab close on a phone.
export function capTextureSize(texture,max=512){
 if(!texture||!texture.image||texture.userData?.sizeCapped)return texture;
 const width=texture.image.width||0,height=texture.image.height||0;
 if(!width||!height||Math.max(width,height)<=max)return texture;
 const scale=max/Math.max(width,height),canvas=document.createElement('canvas');
 canvas.width=Math.max(1,Math.round(width*scale));canvas.height=Math.max(1,Math.round(height*scale));
 const context=canvas.getContext('2d');if(!context)return texture;
 try{context.drawImage(texture.image,0,0,canvas.width,canvas.height);}catch{return texture;}
 const smaller=new THREE.Texture(canvas);
 smaller.colorSpace=texture.colorSpace;smaller.wrapS=texture.wrapS;smaller.wrapT=texture.wrapT;
 smaller.flipY=texture.flipY;smaller.minFilter=texture.minFilter;smaller.magFilter=texture.magFilter;
 smaller.anisotropy=texture.anisotropy;smaller.repeat.copy(texture.repeat);smaller.offset.copy(texture.offset);
 smaller.center.copy(texture.center);smaller.rotation=texture.rotation;
 smaller.userData.sizeCapped=true;smaller.needsUpdate=true;
 texture.dispose();
 return smaller;
}
