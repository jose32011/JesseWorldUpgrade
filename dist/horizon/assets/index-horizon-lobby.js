(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,ee=1029,k=1030,te=1031,ne=1033,re=33776,A=33777,j=33778,M=33779,ie=35840,ae=35841,N=35842,oe=35843,se=36196,ce=37492,le=37496,P=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,De=36492,Oe=36494,ke=36495,Ae=36283,je=36284,Me=36285,Ne=36286,Pe=2200,F=2201,Fe=2202,Ie=2300,Le=2301,I=2302,Re=2303,L=2400,R=2401,ze=2402,Be=2500,Ve=2501,He=3200,Ue=`srgb`,We=`srgb-linear`,Ge=`linear`,Ke=`srgb`,qe=7680,Je=35044,Ye=2e3;function Xe(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ze(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Qe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function $e(){let e=Qe(`canvas`);return e.style.display=`block`,e}var et={};function tt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=nt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=nt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rt(...e){let t=e.join(` `);t in et||(et[t]=!0,z(...e))}function it(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var at={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ot=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},st=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ct=1234567,lt=Math.PI/180,ut=180/Math.PI;function dt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(st[e&255]+st[e>>8&255]+st[e>>16&255]+st[e>>24&255]+`-`+st[t&255]+st[t>>8&255]+`-`+st[t>>16&15|64]+st[t>>24&255]+`-`+st[n&63|128]+st[n>>8&255]+`-`+st[n>>16&255]+st[n>>24&255]+st[r&255]+st[r>>8&255]+st[r>>16&255]+st[r>>24&255]).toLowerCase()}function ft(e,t,n){return Math.max(t,Math.min(n,e))}function pt(e,t){return(e%t+t)%t}function mt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ht(e,t,n){return e===t?0:(n-e)/(t-e)}function gt(e,t,n){return(1-n)*e+n*t}function _t(e,t,n,r){return gt(e,t,1-Math.exp(-n*r))}function vt(e,t=1){return t-Math.abs(pt(e,t*2)-t)}function yt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function bt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function xt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function St(e,t){return e+Math.random()*(t-e)}function Ct(e){return e*(.5-Math.random())}function wt(e){e!==void 0&&(ct=e);let t=ct+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tt(e){return e*lt}function Et(e){return e*ut}function Dt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ot(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function kt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function At(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function jt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mt(e,t){if(t.constructor===Float32Array)return e;let n=jt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Nt(e,t){if(t.constructor===Float32Array)return e;let n=jt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Pt={DEG2RAD:lt,RAD2DEG:ut,generateUUID:dt,clamp:ft,euclideanModulo:pt,mapLinear:mt,inverseLerp:ht,lerp:gt,damp:_t,pingpong:vt,smoothstep:yt,smootherstep:bt,randInt:xt,randFloat:St,randFloatSpread:Ct,seededRandom:wt,degToRad:Tt,radToDeg:Et,isPowerOfTwo:Dt,ceilPowerOfTwo:Ot,floorPowerOfTwo:kt,setQuaternionFromProperEuler:At,normalize:Nt,denormalize:Mt},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return It.copy(this).projectOnVector(e),this.sub(It)}reflect(e){return this.sub(It.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},It=new H,Lt=new Ft,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Rt.makeScale(e,t)),this}rotate(e){return rt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Rt.makeRotation(-e)),this}translate(e,t){return rt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Rt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rt=new U,zt=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bt=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vt(){let e={enabled:!0,workingColorSpace:We,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ut(e.r),e.g=Ut(e.g),e.b=Ut(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Wt(e.r),e.g=Wt(e.g),e.b=Wt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ge:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[We]:{primaries:t,whitePoint:r,transfer:Ge,toXYZ:zt,fromXYZ:Bt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:r,transfer:Ke,toXYZ:zt,fromXYZ:Bt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),e}var Ht=Vt();function Ut(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Wt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Gt,Kt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gt===void 0&&(Gt=Qe(`canvas`)),Gt.width=e.width,Gt.height=e.height;let t=Gt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Gt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Qe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ut(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ut(t[e]/255)*255):t[e]=Ut(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},qt=0,Jt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qt++}),this.uuid=dt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Yt(r[t].image)):e.push(Yt(r[t]))}else e=Yt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Yt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Kt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var Xt=0,Zt=new H,Qt=class e extends ot{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xt++}),this.uuid=dt(),this.name=``,this.source=new Jt(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zt).x}get height(){return this.source.getSize(Zt).y}get depth(){return this.source.getSize(Zt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null,Qt.DEFAULT_MAPPING=300,Qt.DEFAULT_ANISOTROPY=1;var $t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},en=class extends ot{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Qt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Jt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},tn=class extends en{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nn=class extends Qt{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},rn=class extends Qt{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},W=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/an.setFromMatrixColumn(e,0).length(),i=1/an.setFromMatrixColumn(e,1).length(),a=1/an.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sn,e,cn)}lookAt(e,t,n){let r=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ln.crossVectors(n,dn),ln.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ln.crossVectors(n,dn)),ln.normalize(),un.crossVectors(dn,ln),r[0]=ln.x,r[4]=un.x,r[8]=dn.x,r[1]=ln.y,r[5]=un.y,r[9]=dn.y,r[2]=ln.z,r[6]=un.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],re=r[3],A=r[7],j=r[11],M=r[15];return i[0]=a*x+o*T+s*ee+c*re,i[4]=a*S+o*E+s*k+c*A,i[8]=a*C+o*D+s*te+c*j,i[12]=a*w+o*O+s*ne+c*M,i[1]=l*x+u*T+d*ee+f*re,i[5]=l*S+u*E+d*k+f*A,i[9]=l*C+u*D+d*te+f*j,i[13]=l*w+u*O+d*ne+f*M,i[2]=p*x+m*T+h*ee+g*re,i[6]=p*S+m*E+h*k+g*A,i[10]=p*C+m*D+h*te+g*j,i[14]=p*w+m*O+h*ne+g*M,i[3]=_*x+v*T+y*ee+b*re,i[7]=_*S+v*E+y*k+b*A,i[11]=_*C+v*D+y*te+b*j,i[15]=_*w+v*O+y*ne+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=an.set(r[0],r[1],r[2]).length(),o=an.set(r[4],r[5],r[6]).length(),s=an.set(r[8],r[9],r[10]).length();i<0&&(a=-a),on.copy(this);let c=1/a,l=1/o,u=1/s;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=l,on.elements[5]*=l,on.elements[6]*=l,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,t.setFromRotationMatrix(on),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ye,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ye,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},an=new H,on=new W,sn=new H(0,0,0),cn=new H(1,1,1),ln=new H,un=new H,dn=new H,fn=new W,pn=new Ft,mn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ft(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ft(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pn.setFromEuler(this),this.setFromQuaternion(pn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER=`XYZ`;var hn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gn=0,_n=new H,vn=new Ft,yn=new W,bn=new H,xn=new H,Sn=new H,Cn=new Ft,wn=new H(1,0,0),Tn=new H(0,1,0),En=new H(0,0,1),Dn={type:`added`},On={type:`removed`},kn={type:`childadded`,child:null},An={type:`childremoved`,child:null},jn=class e extends ot{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gn++}),this.uuid=dt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new mn,r=new Ft,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new U}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vn.setFromAxisAngle(e,t),this.quaternion.multiply(vn),this}rotateOnWorldAxis(e,t){return vn.setFromAxisAngle(e,t),this.quaternion.premultiply(vn),this}rotateX(e){return this.rotateOnAxis(wn,e)}rotateY(e){return this.rotateOnAxis(Tn,e)}rotateZ(e){return this.rotateOnAxis(En,e)}translateOnAxis(e,t){return _n.copy(e).applyQuaternion(this.quaternion),this.position.add(_n.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wn,e)}translateY(e){return this.translateOnAxis(Tn,e)}translateZ(e){return this.translateOnAxis(En,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bn.copy(e):bn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(xn,bn,this.up):yn.lookAt(bn,xn,this.up),this.quaternion.setFromRotationMatrix(yn),r&&(yn.extractRotation(r.matrixWorld),vn.setFromRotationMatrix(yn),this.quaternion.premultiply(vn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dn),kn.child=e,this.dispatchEvent(kn),kn.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(On),An.child=e,this.dispatchEvent(An),An.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dn),kn.child=e,this.dispatchEvent(kn),kn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xn,e,Sn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xn,Cn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};jn.DEFAULT_UP=new H(0,1,0),jn.DEFAULT_MATRIX_AUTO_UPDATE=!0,jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=class extends jn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Nn={type:`move`},Pn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},In={h:0,s:0,l:0},Ln={h:0,s:0,l:0};function Rn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ue){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ht.workingColorSpace){if(e=pt(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Rn(i,r,e+1/3),this.g=Rn(i,r,e),this.b=Rn(i,r,e-1/3)}return Ht.colorSpaceToWorking(this,r),this}setStyle(e,t=Ue){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ue){let n=Fn[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ut(e.r),this.g=Ut(e.g),this.b=Ut(e.b),this}copyLinearToSRGB(e){return this.r=Wt(e.r),this.g=Wt(e.g),this.b=Wt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ue){return Ht.workingToColorSpace(zn.copy(this),e),Math.round(ft(zn.r*255,0,255))*65536+Math.round(ft(zn.g*255,0,255))*256+Math.round(ft(zn.b*255,0,255))}getHexString(e=Ue){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.workingToColorSpace(zn.copy(this),t);let n=zn.r,r=zn.g,i=zn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ht.workingColorSpace){return Ht.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=Ue){Ht.workingToColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,r=zn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(Ln);let n=gt(In.h,Ln.h,t),r=gt(In.s,Ln.s,t),i=gt(In.l,Ln.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new G;G.NAMES=Fn;var Bn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new G(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Vn=class extends jn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new H,Un=new H,Wn=new H,Gn=new H,Kn=new H,qn=new H,Jn=new H,Yn=new H,Xn=new H,Zn=new H,Qn=new $t,$n=new $t,er=new $t,tr=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Hn.subVectors(e,t),r.cross(Hn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Hn.subVectors(r,t),Un.subVectors(n,t),Wn.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(Un),s=Hn.dot(Wn),c=Un.dot(Un),l=Un.dot(Wn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Gn)!==null&&Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Gn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Gn.x),s.addScaledVector(a,Gn.y),s.addScaledVector(o,Gn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Qn.setScalar(0),$n.setScalar(0),er.setScalar(0),Qn.fromBufferAttribute(e,t),$n.fromBufferAttribute(e,n),er.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Qn,i.x),a.addScaledVector($n,i.y),a.addScaledVector(er,i.z),a}static isFrontFacing(e,t,n,r){return Hn.subVectors(n,t),Un.subVectors(e,t),Hn.cross(Un).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),Hn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Kn.subVectors(r,n),qn.subVectors(i,n),Yn.subVectors(e,n);let s=Kn.dot(Yn),c=qn.dot(Yn);if(s<=0&&c<=0)return t.copy(n);Xn.subVectors(e,r);let l=Kn.dot(Xn),u=qn.dot(Xn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Kn,a);Zn.subVectors(e,i);let f=Kn.dot(Zn),p=qn.dot(Zn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(qn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Jn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Jn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Kn,a).addScaledVector(qn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nr=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ir.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ir.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ir.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ir):ir.fromBufferAttribute(r,t),ir.applyMatrix4(e.matrixWorld),this.expandByPoint(ir);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ar.copy(e.boundingBox)),ar.applyMatrix4(e.matrixWorld),this.union(ar)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ir),ir.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),pr.subVectors(this.max,fr),or.subVectors(e.a,fr),sr.subVectors(e.b,fr),cr.subVectors(e.c,fr),lr.subVectors(sr,or),ur.subVectors(cr,sr),dr.subVectors(or,cr);let t=[0,-lr.z,lr.y,0,-ur.z,ur.y,0,-dr.z,dr.y,lr.z,0,-lr.x,ur.z,0,-ur.x,dr.z,0,-dr.x,-lr.y,lr.x,0,-ur.y,ur.x,0,-dr.y,dr.x,0];return!gr(t,or,sr,cr,pr)||(t=[1,0,0,0,1,0,0,0,1],!gr(t,or,sr,cr,pr))?!1:(mr.crossVectors(lr,ur),t=[mr.x,mr.y,mr.z],gr(t,or,sr,cr,pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ir).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ir).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rr=[new H,new H,new H,new H,new H,new H,new H,new H],ir=new H,ar=new nr,or=new H,sr=new H,cr=new H,lr=new H,ur=new H,dr=new H,fr=new H,pr=new H,mr=new H,hr=new H;function gr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){hr.fromArray(e,a);let o=i.x*Math.abs(hr.x)+i.y*Math.abs(hr.y)+i.z*Math.abs(hr.z),s=t.dot(hr),c=n.dot(hr),l=r.dot(hr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _r=new H,vr=new V,yr=0,br=class extends ot{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Je,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:jt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix3(e),this.setXY(t,vr.x,vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix4(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyNormalMatrix(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.transformDirection(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Mt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Nt(e,this.array):Math.round(e*t)}},xr=class extends br{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Sr=class extends br{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Cr=class extends br{constructor(e,t,n){super(new Float32Array(e),t,n)}},wr=new nr,Tr=new H,Er=new H,Dr=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?wr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Tr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Er.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Er)),this.expandByPoint(Tr.copy(e.center).sub(Er))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Or=0,kr=new W,Ar=new jn,jr=new H,Mr=new nr,Nr=new nr,Pr=new H,Fr=class e extends ot{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Or++}),this.uuid=dt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Xe(e)?Sr:xr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kr.makeRotationFromQuaternion(e),this.applyMatrix4(kr),this}rotateX(e){return kr.makeRotationX(e),this.applyMatrix4(kr),this}rotateY(e){return kr.makeRotationY(e),this.applyMatrix4(kr),this}rotateZ(e){return kr.makeRotationZ(e),this.applyMatrix4(kr),this}translate(e,t,n){return kr.makeTranslation(e,t,n),this.applyMatrix4(kr),this}scale(e,t,n){return kr.makeScale(e,t,n),this.applyMatrix4(kr),this}lookAt(e){return Ar.lookAt(e),Ar.updateMatrix(),this.applyMatrix4(Ar.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Cr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Mr.setFromBufferAttribute(n),this.morphTargetsRelative?(Pr.addVectors(this.boundingBox.min,Mr.min),this.boundingBox.expandByPoint(Pr),Pr.addVectors(this.boundingBox.max,Mr.max),this.boundingBox.expandByPoint(Pr)):(this.boundingBox.expandByPoint(Mr.min),this.boundingBox.expandByPoint(Mr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(Mr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Nr.setFromBufferAttribute(n),this.morphTargetsRelative?(Pr.addVectors(Mr.min,Nr.min),Mr.expandByPoint(Pr),Pr.addVectors(Mr.max,Nr.max),Mr.expandByPoint(Pr)):(Mr.expandByPoint(Nr.min),Mr.expandByPoint(Nr.max))}Mr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Pr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Pr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Pr.fromBufferAttribute(a,t),o&&(jr.fromBufferAttribute(e,t),Pr.add(jr)),r=Math.max(r,n.distanceToSquared(Pr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new br(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new br(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pr.fromBufferAttribute(e,t),Pr.normalize(),e.setXYZ(t,Pr.x,Pr.y,Pr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new br(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Je,this.updateRanges=[],this.version=0,this.uuid=dt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=dt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Rr=new H,zr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:jt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyMatrix4(e),this.setXYZ(t,Rr.x,Rr.y,Rr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyNormalMatrix(e),this.setXYZ(t,Rr.x,Rr.y,Rr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.transformDirection(e),this.setXYZ(t,Rr.x,Rr.y,Rr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){tt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new br(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Mt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Nt(e,this.data.array):Math.round(e*t)}},Br=new H,Vr=new H,Hr=new U,Ur=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Br.subVectors(n,t).cross(Vr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Br),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hr.getNormalMatrix(e),r=this.coplanarPoint(Br).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wr=0,Gr=class extends ot{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wr++}),this.uuid=dt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qe,this.stencilZFail=qe,this.stencilZPass=qe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ur().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Kr=class extends Gr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qr,Jr=new H,Yr=new H,Xr=new H,Zr=new V,Qr=new V,$r=new W,ei=new H,ti=new H,ni=new H,ri=new V,ii=new V,ai=new V,oi=class extends jn{constructor(e=new Kr){if(super(),this.isSprite=!0,this.type=`Sprite`,qr===void 0){qr=new Fr;let e=new Ir(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute(`position`,new zr(e,3,0,!1)),qr.setAttribute(`uv`,new zr(e,2,3,!1))}this.geometry=qr,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Yr.setFromMatrixScale(this.matrixWorld),$r.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-Xr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;si(ei.set(-.5,-.5,0),Xr,a,Yr,r,i),si(ti.set(.5,-.5,0),Xr,a,Yr,r,i),si(ni.set(.5,.5,0),Xr,a,Yr,r,i),ri.set(0,0),ii.set(1,0),ai.set(1,1);let o=e.ray.intersectTriangle(ei,ti,ni,!1,Jr);if(o===null&&(si(ti.set(-.5,.5,0),Xr,a,Yr,r,i),ii.set(0,1),o=e.ray.intersectTriangle(ei,ni,ti,!1,Jr),o===null))return;let s=e.ray.origin.distanceTo(Jr);s<e.near||s>e.far||t.push({distance:s,point:Jr.clone(),uv:tr.getInterpolation(Jr,ei,ti,ni,ri,ii,ai,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function si(e,t,n,r,i,a){Zr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Qr.copy(Zr):(Qr.x=a*Zr.x-i*Zr.y,Qr.y=i*Zr.x+a*Zr.y),e.copy(t),e.x+=Qr.x,e.y+=Qr.y,e.applyMatrix4($r)}var ci=new H,li=new H,ui=new H,di=new H,fi=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){li.copy(e).add(t).multiplyScalar(.5),ui.copy(t).sub(e).normalize(),di.copy(this.origin).sub(li);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ui),o=di.dot(this.direction),s=-di.dot(ui),c=di.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(li).addScaledVector(ui,d),f}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),r=ci.dot(ci)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,re;if(y>=b&&y>=x?(w=s,D=u,k=p,re=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,re=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,re=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let A=S/w,j=C/w,M=1/w,ie=T-A*D,ae=E-j*D,N=O-A*k,oe=ee-j*k,se=te-A*re,ce=ne-j*re,le=se*oe-ce*N,P=ie*ce-ae*se,ue=N*ae-oe*ie;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=M*(le*D+P*k+ue*re);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pi=class extends Gr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mi=new W,hi=new fi,gi=new Dr,_i=new H,vi=new H,yi=new H,bi=new H,xi=new H,Si=new H,Ci=new H,wi=new H,K=class extends jn{constructor(e=new Fr,t=new pi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Si.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(xi.fromBufferAttribute(s,e),a?Si.addScaledVector(xi,r):Si.addScaledVector(xi.sub(t),r))}t.add(Si)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gi.copy(n.boundingSphere),gi.applyMatrix4(i),hi.copy(e.ray).recast(e.near),gi.containsPoint(hi.origin)===!1&&(hi.intersectSphere(gi,_i)===null||hi.origin.distanceToSquared(_i)>(e.far-e.near)**2)||(mi.copy(i).invert(),hi.copy(e.ray).applyMatrix4(mi),(n.boundingBox===null||hi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ei(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ei(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ei(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ei(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ti(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;wi.copy(s),wi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(wi);return l<n.near||l>n.far?null:{distance:l,point:wi.clone(),object:e}}function Ei(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,vi),e.getVertexPosition(c,yi),e.getVertexPosition(l,bi);let u=Ti(e,t,n,r,vi,yi,bi,Ci);if(u){let e=new H;tr.getBarycoord(Ci,vi,yi,bi,e),i&&(u.uv=tr.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=tr.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=tr.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};tr.getNormal(vi,yi,bi,t.normal),u.face=t,u.barycoord=e}return u}var Di=new $t,Oi=new $t,ki=new $t,Ai=new $t,ji=new W,Mi=new H,Ni=new Dr,Pi=new W,Fi=new fi,Ii=class extends K{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new W,this.bindMatrixInverse=new W,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new nr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Mi),this.boundingBox.expandByPoint(Mi)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Mi),this.boundingSphere.expandByPoint(Mi)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ni.copy(this.boundingSphere),Ni.applyMatrix4(r),e.ray.intersectsSphere(Ni)!==!1&&(Pi.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(Pi),(this.boundingBox===null||Fi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Fi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $t,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Oi.fromBufferAttribute(r.attributes.skinIndex,e),ki.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Di.copy(t),t.set(0,0,0,0)):(Di.set(t.x,t.y,t.z,1),t.set(0,0,0)),Di.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ki.getComponent(e);if(r!==0){let i=Oi.getComponent(e);ji.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Ai.copy(Di).applyMatrix4(ji),r)}}return t.isVector4&&(t.w=Di.w),t.applyMatrix4(this.bindMatrixInverse)}},Li=class extends jn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Ri=class extends Qt{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zi=new W,Bi=new W,Vi=class e{constructor(e=[],t=[]){this.uuid=dt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new W)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new W;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Bi;zi.multiplyMatrices(i,t[r]),zi.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ri(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new Li),this.bones.push(i),this.boneInverses.push(new W().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Hi=class extends br{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ui=new W,Wi=new W,Gi=[],Ki=new nr,qi=new W,Ji=new K,Yi=new Dr,Xi=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,qi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ui),Ki.copy(e.boundingBox).applyMatrix4(Ui),this.boundingBox.union(Ki)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ui),Yi.copy(e.boundingSphere).applyMatrix4(Ui),this.boundingSphere.union(Yi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ji.geometry=this.geometry,Ji.material=this.material,Ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yi.copy(this.boundingSphere),Yi.applyMatrix4(n),e.ray.intersectsSphere(Yi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ui),Wi.multiplyMatrices(n,Ui),Ji.matrixWorld=Wi,Ji.raycast(e,Gi);for(let e=0,n=Gi.length;e<n;e++){let n=Gi[e];n.instanceId=i,n.object=this,t.push(n)}Gi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ri(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zi=new Dr,Qi=new V(.5,.5),$i=new H,ea=class{constructor(e=new Ur,t=new Ur,n=new Ur,r=new Ur,i=new Ur,a=new Ur){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ye,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476+Qi.distanceTo(e.center),Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if($i.x=r.normal.x>0?e.max.x:e.min.x,$i.y=r.normal.y>0?e.max.y:e.min.y,$i.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($i)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ta=new W,na=class e{constructor(){this.coordinateSystem=Ye,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ta.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ea),n[e].setFromProjectionMatrix(ta,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ea),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ra=class extends Gr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ia=new H,aa=new H,oa=new W,sa=new fi,ca=new Dr,la=new H,ua=new H,da=class extends jn{constructor(e=new Fr,t=new ra){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ia.fromBufferAttribute(t,e-1),aa.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ia.distanceTo(aa);e.setAttribute(`lineDistance`,new Cr(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),ca.radius+=i,e.ray.intersectsSphere(ca)===!1)return;oa.copy(r).invert(),sa.copy(e.ray).applyMatrix4(oa);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=fa(this,e,sa,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=fa(this,e,sa,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=fa(this,e,sa,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=fa(this,e,sa,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fa(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ia.fromBufferAttribute(s,i),aa.fromBufferAttribute(s,a),n.distanceSqToSegment(ia,aa,la,ua)>r)return;la.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(la);if(!(c<t.near||c>t.far))return{distance:c,point:ua.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var pa=new H,ma=new H,ha=class extends da{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)pa.fromBufferAttribute(t,e),ma.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+pa.distanceTo(ma);e.setAttribute(`lineDistance`,new Cr(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ga=class extends da{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},_a=class extends Gr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},va=new W,ya=new fi,ba=new Dr,xa=new H,Sa=class extends jn{constructor(e=new Fr,t=new _a){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),ba.radius+=i,e.ray.intersectsSphere(ba)===!1)return;va.copy(r).invert(),ya.copy(e.ray).applyMatrix4(va);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);xa.fromBufferAttribute(l,n),Ca(xa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)xa.fromBufferAttribute(l,a),Ca(xa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ca(e,t,n,r,i,a,o){let s=ya.distanceSqToPoint(e);if(s<n){let n=new H;ya.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var wa=class extends Qt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ta=class extends Qt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ea=class extends Qt{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Da=class extends Ea{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Oa=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},q=class e extends Fr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Cr(c,3)),this.setAttribute(`normal`,new Cr(l,3)),this.setAttribute(`uv`,new Cr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ka=class e extends Fr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Cr(a,3)),this.setAttribute(`normal`,new Cr(o,3)),this.setAttribute(`uv`,new Cr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Aa=class e extends Fr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Cr(u,3)),this.setAttribute(`normal`,new Cr(d,3)),this.setAttribute(`uv`,new Cr(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ja=class e extends Aa{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ma=class e extends Fr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Cr(i,3)),this.setAttribute(`normal`,new Cr(i.slice(),3)),this.setAttribute(`uv`,new Cr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Na=class e extends Ma{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Pa=class e extends Ma{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Fa=class e extends Ma{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ia=class e extends Fr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Cr(p,3)),this.setAttribute(`normal`,new Cr(m,3)),this.setAttribute(`uv`,new Cr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},La=class e extends Fr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Cr(s,3)),this.setAttribute(`normal`,new Cr(c,3)),this.setAttribute(`uv`,new Cr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ra=class e extends Fr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Cr(p,3)),this.setAttribute(`normal`,new Cr(m,3)),this.setAttribute(`uv`,new Cr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},za=class e extends Fr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Cr(c,3)),this.setAttribute(`normal`,new Cr(l,3)),this.setAttribute(`uv`,new Cr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ba(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ha(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ha(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Va(e){let t={};for(let n=0;n<e.length;n++){let r=Ba(e[n]);for(let e in r)t[e]=r[e]}return t}function Ha(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ua(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Wa(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ht.workingColorSpace}var Ga={clone:Ba,merge:Va},Ka=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ja=class extends Gr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ka,this.fragmentShader=qa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ba(e.uniforms),this.uniformsGroups=Ua(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new $t().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ya=class extends Ja{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},J=class extends Gr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xa=class extends J{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new G(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new G(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new G(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return rt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){rt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Za=class extends Gr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=He,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends Gr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $a(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function eo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function to(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function no(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function ro(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var io=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ao=class extends io{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:L,endingEnd:L}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case R:i=e,o=2*t-n;break;case ze:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case R:a=e,s=2*n-t;break;case ze:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},oo=class extends io{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},so=class extends io{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},co=class extends io{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=fo(n,t,g,y,r);i[p]=lo(x,o,_,b,m)}return i}};function lo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function uo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function fo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=lo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=uo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var po=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=$a(t,this.TimeBufferType),this.values=$a(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$a(e.times,Array),values:$a(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),eo(e.settings)&&(n.settings={inTangents:$a(e.settings.inTangents,Array),outTangents:$a(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new co(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ie:t=this.InterpolantFactoryMethodDiscrete;break;case Le:t=this.InterpolantFactoryMethodLinear;break;case I:t=this.InterpolantFactoryMethodSmooth;break;case Re:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ie;case this.InterpolantFactoryMethodLinear:return Le;case this.InterpolantFactoryMethodSmooth:return I;case this.InterpolantFactoryMethodBezier:return Re}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;eo(this.settings)&&(mo(this.settings.inTangents,e),mo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;eo(this.settings)&&(ho(this.settings.inTangents,e),ho(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ze(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===I,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,eo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function mo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ho(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}po.prototype.ValueTypeName=``,po.prototype.TimeBufferType=Float32Array,po.prototype.ValueBufferType=Float32Array,po.prototype.DefaultInterpolation=Le;var go=class extends po{constructor(e,t,n){super(e,t,n)}};go.prototype.ValueTypeName=`bool`,go.prototype.ValueBufferType=Array,go.prototype.DefaultInterpolation=Ie,go.prototype.InterpolantFactoryMethodLinear=void 0,go.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends po{constructor(e,t,n,r){super(e,t,n,r)}};_o.prototype.ValueTypeName=`color`;var vo=class extends po{constructor(e,t,n,r){super(e,t,n,r)}};vo.prototype.ValueTypeName=`number`;var yo=class extends io{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ft.slerpFlat(i,0,a,c-o,a,c,s);return i}},bo=class extends po{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}};bo.prototype.ValueTypeName=`quaternion`,bo.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends po{constructor(e,t,n){super(e,t,n)}};xo.prototype.ValueTypeName=`string`,xo.prototype.ValueBufferType=Array,xo.prototype.DefaultInterpolation=Ie,xo.prototype.InterpolantFactoryMethodLinear=void 0,xo.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends po{constructor(e,t,n,r){super(e,t,n,r)}};So.prototype.ValueTypeName=`vector`;var Co=class{constructor(e=``,t=-1,n=[],r=Be){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=dt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(To(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(po.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=to(o);o=no(o,1,c),s=no(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new vo(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function wo(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return vo;case`vector`:case`vector2`:case`vector3`:case`vector4`:return So;case`color`:return _o;case`quaternion`:return bo;case`bool`:case`boolean`:return go;case`string`:return xo}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function To(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=wo(e.type);if(e.times===void 0){let t=[],n=[];ro(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),eo(e.settings)&&(n.settings={inTangents:$a(e.settings.inTangents,Float32Array),outTangents:$a(e.settings.outTangents,Float32Array)}),n}var Eo={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Do(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Do(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Do(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Oo=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ko=class{constructor(e){this.manager=e===void 0?Oo:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ko.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ao={},jo=class extends Error{constructor(e,t){super(e),this.response=t}},Mo=class extends ko{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Eo.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Ao[e]!==void 0){Ao[e].push({onLoad:t,onProgress:n,onError:r});return}Ao[e]=[],Ao[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&z(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Ao[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new jo(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Eo.add(`file:${e}`,t);let n=Ao[e];delete Ao[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Ao[e];if(n===void 0)throw this.manager.itemError(e),t;delete Ao[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},No=new WeakMap,Po=class extends ko{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Eo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=No.get(a);e===void 0&&(e=[],No.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Qe(`img`);function s(){l(),t&&t(this);let n=No.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}No.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Eo.remove(`image:${e}`);let n=No.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}No.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Eo.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Fo=class extends ko{constructor(e){super(e)}load(e,t,n,r){let i=new Qt,a=new Po(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Io=class extends jn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Lo=class extends Io{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ro=new W,zo=new H,Bo=new H,Vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ea,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zo.setFromMatrixPosition(e.matrixWorld),t.position.copy(zo),Bo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ro,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ro)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ho=new H,Uo=new Ft,Wo=new H,Go=class extends jn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=Ye,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ho,Uo,Wo),Wo.x===1&&Wo.y===1&&Wo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Uo,Wo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ho,Uo,Wo),Wo.x===1&&Wo.y===1&&Wo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Uo,Wo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ko=new H,qo=new V,Jo=new V,Yo=class extends Go{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ut*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ut*2*Math.atan(Math.tan(lt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ko.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ko.x,Ko.y).multiplyScalar(-e/Ko.z),Ko.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ko.x,Ko.y).multiplyScalar(-e/Ko.z)}getViewSize(e,t){return this.getViewBounds(e,qo,Jo),t.subVectors(Jo,qo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xo=class extends Vo{constructor(){super(new Yo(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ut*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Zo=class extends Io{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Xo}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qo=class extends Vo{constructor(){super(new Yo(90,1,.5,500)),this.isPointLightShadow=!0}},$o=class extends Io{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Qo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},es=class extends Go{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ts=class extends Vo{constructor(){super(new es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends Io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.shadow=new ts}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},rs=class extends Io{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},is=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},as=new WeakMap,os=class extends ko{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&z(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&z(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Eo.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{as.has(a)===!0?(r&&r(as.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Eo.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),as.set(s,t),Eo.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Eo.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ss=-90,cs=1,ls=class extends jn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Yo(ss,cs,e,t);r.layers=this.layers,this.add(r);let i=new Yo(ss,cs,e,t);i.layers=this.layers,this.add(i);let a=new Yo(ss,cs,e,t);a.layers=this.layers,this.add(a);let o=new Yo(ss,cs,e,t);o.layers=this.layers,this.add(o);let s=new Yo(ss,cs,e,t);s.layers=this.layers,this.add(s);let c=new Yo(ss,cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},us=class extends Yo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ds=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){Ft.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;Ft.multiplyQuaternionsFlat(e,a,e,t,e,n),Ft.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},fs=`\\[\\]\\.:\\/`,ps=RegExp(`[\\[\\]\\.:\\/]`,`g`),ms=`[^\\[\\]\\.:\\/]`,hs=`[^`+fs.replace(`\\.`,``)+`]`,gs=`((?:WC+[\\/:])*)`.replace(`WC`,ms),_s=`(WCOD+)?`.replace(`WCOD`,hs),vs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ms),ys=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ms),bs=RegExp(`^`+gs+_s+vs+ys+`$`),xs=[`material`,`materials`,`bones`,`map`],Ss=class{constructor(e,t,n){let r=n||Cs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Cs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ps,``)}static parseTrackName(e){let t=bs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Cs.Composite=Ss,Cs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Cs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Cs.prototype.GetterByBindingType=[Cs.prototype._getValue_direct,Cs.prototype._getValue_array,Cs.prototype._getValue_arrayElement,Cs.prototype._getValue_toArray],Cs.prototype.SetterByBindingTypeAndVersioning=[[Cs.prototype._setValue_direct,Cs.prototype._setValue_direct_setNeedsUpdate,Cs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cs.prototype._setValue_array,Cs.prototype._setValue_array_setNeedsUpdate,Cs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cs.prototype._setValue_arrayElement,Cs.prototype._setValue_arrayElement_setNeedsUpdate,Cs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cs.prototype._setValue_fromArray,Cs.prototype._setValue_fromArray_setNeedsUpdate,Cs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ws=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:L,endingEnd:L};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=F,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case Ve:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case Be:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===Fe;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=R,r.endingEnd=R):(r.endingStart=e?this.zeroSlopeAtStart?R:L:ze,r.endingEnd=t?this.zeroSlopeAtEnd?R:L:ze)}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},Ts=new Float32Array(1),Es=class extends ot{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c[s];l===void 0&&(l={},c[s]=l);for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l[c];if(u!==void 0)++u.referenceCount,a[e]=u;else{if(u=a[e],u!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new ds(Cs.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=a;else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a[i],s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],s.length===0&&delete a[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a[r],s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),delete o[i],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new oo(new Float32Array(2),new Float32Array(2),1,Ts),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?Co.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip[o],c=null;if(n===void 0&&(n=a===null?Be:a.blendMode),s!==void 0){let e=s.actionByRoot[i];if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new ws(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?Co.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip[a];return o===void 0?null:o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r[n];if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e in n){let r=n[e].actionByRoot[t];r!==void 0&&(this._deactivateAction(r),this._removeInactiveAction(r))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let e in r){let t=r[e];t.restoreOriginalState(),this._removeInactiveBinding(t)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Ds(e,t,n,r){let i=Os(r);switch(n){case C:return e*t;case O:case ee:return e*t/i.components*i.byteLength;case k:case te:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ne:return e*t*4/i.components*i.byteLength;case re:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case N:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case P:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case De:case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Me:case Ne:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Os(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function ks(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function As(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},X={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},js={basic:{uniforms:Va([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:Va([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:Va([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:Va([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:Va([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new G(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:Va([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:Va([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:Va([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:Va([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:Va([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:Va([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:Va([X.common,X.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:Va([X.lights,X.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};js.physical={uniforms:Va([js.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var Ms={r:0,b:0,g:0},Ns=new W,Ps=new U;Ps.set(-1,0,0,0,1,0,0,0,1);function Fs(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new q(1,1,1),new Ja({name:`BackgroundCubeMaterial`,uniforms:Ba(js.backgroundCube.uniforms),vertexShader:js.backgroundCube.vertexShader,fragmentShader:js.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ns.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ps),l.material.toneMapped=Ht.getTransfer(i.colorSpace)!==Ke,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new Ia(2,2),new Ja({name:`BackgroundMaterial`,uniforms:Ba(js.background.uniforms),vertexShader:js.background.vertexShader,fragmentShader:js.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ht.getTransfer(i.colorSpace)!==Ke,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ms,Wa(e)),n.buffers.color.setClear(Ms.r,Ms.g,Ms.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Is(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ls(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Rs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function zs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ur,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Bs=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new q(5,5,5),i=new Ja({name:`CubemapFromEquirect`,uniforms:Ba(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new ls(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Vs=256,Hs=3,Us=20,Ws=256,Gs=16,Ks=3,qs=new H,Js=new G,Ys=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ls(1,10,null),this._boxMesh=new K(new q(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=qs}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Js));let h=new ls(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vs,kt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Vs:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xs(e,!1,!1),n=Math.log2(e)-Hs;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xs(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=nc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qs(),this._integrationMaterial=$s());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Gs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ks)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ws*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ec());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Xs(e,t,n){return new Bs(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:We,depthBuffer:n})}function Zs(e,t,n){return new Ja({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Qs(){return Zs(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ws}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $s(){return Zs(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gs}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ec(){return Zs(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Us}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function tc(){return Zs(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function nc(){return Zs(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Bs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ys(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ys(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function ic(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ac(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Sr:xr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function oc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function sc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function cc(e,t,n){let r=new WeakMap,i=new $t;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new nn(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new V(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function lc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var uc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function dc(e,t,n,r,i,a){let o=new tn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Fr;u.setAttribute(`position`,new Cr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Cr([0,2,0,0,2,0],2));let d=new Ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new es(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new tn(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new tn(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ea(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ht.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=uc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var fc=new Qt,pc=new Ea(1,1),mc=new Da(1),hc=new nn,gc=new rn,_c=new wa,vc=[],yc=[],bc=new Float32Array(16),xc=new Float32Array(9),Sc=new Float32Array(4);function Cc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=vc[i];if(a===void 0&&(a=new Float32Array(i),vc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function wc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Tc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ec(e,t){let n=yc[t];n===void 0&&(n=new Int32Array(t),yc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Dc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wc(n,t))return;e.uniform2fv(this.addr,t),Tc(n,t)}}function kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(wc(n,t))return;e.uniform3fv(this.addr,t),Tc(n,t)}}function Ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wc(n,t))return;e.uniform4fv(this.addr,t),Tc(n,t)}}function jc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Tc(n,t)}else{if(wc(n,r))return;Sc.set(r),e.uniformMatrix2fv(this.addr,!1,Sc),Tc(n,r)}}function Mc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Tc(n,t)}else{if(wc(n,r))return;xc.set(r),e.uniformMatrix3fv(this.addr,!1,xc),Tc(n,r)}}function Nc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Tc(n,t)}else{if(wc(n,r))return;bc.set(r),e.uniformMatrix4fv(this.addr,!1,bc),Tc(n,r)}}function Pc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wc(n,t))return;e.uniform2iv(this.addr,t),Tc(n,t)}}function Ic(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wc(n,t))return;e.uniform3iv(this.addr,t),Tc(n,t)}}function Lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wc(n,t))return;e.uniform4iv(this.addr,t),Tc(n,t)}}function Rc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wc(n,t))return;e.uniform2uiv(this.addr,t),Tc(n,t)}}function Bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wc(n,t))return;e.uniform3uiv(this.addr,t),Tc(n,t)}}function Vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wc(n,t))return;e.uniform4uiv(this.addr,t),Tc(n,t)}}function Hc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Uc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Hc(pc):fc,n.setTexture2D(t||a,i)}function Wc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||gc,i)}function Gc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Hc(mc):_c,n.setTextureCube(t||a,i)}function Kc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||hc,i)}function qc(e){switch(e){case 5126:return Dc;case 35664:return Oc;case 35665:return kc;case 35666:return Ac;case 35674:return jc;case 35675:return Mc;case 35676:return Nc;case 5124:case 35670:return Pc;case 35667:case 35671:return Fc;case 35668:case 35672:return Ic;case 35669:case 35673:return Lc;case 5125:return Rc;case 36294:return zc;case 36295:return Bc;case 36296:return Vc;case 35678:case 36198:case 36298:case 36306:case 35682:return Uc;case 35679:case 36299:case 36307:return Wc;case 35680:case 36300:case 36308:case 36293:return Gc;case 36289:case 36303:case 36311:case 36292:return Kc}}function Jc(e,t){e.uniform1fv(this.addr,t)}function Yc(e,t){let n=Cc(t,this.size,2);e.uniform2fv(this.addr,n)}function Xc(e,t){let n=Cc(t,this.size,3);e.uniform3fv(this.addr,n)}function Zc(e,t){let n=Cc(t,this.size,4);e.uniform4fv(this.addr,n)}function Qc(e,t){let n=Cc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function $c(e,t){let n=Cc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function el(e,t){let n=Cc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function tl(e,t){e.uniform1iv(this.addr,t)}function nl(e,t){e.uniform2iv(this.addr,t)}function rl(e,t){e.uniform3iv(this.addr,t)}function il(e,t){e.uniform4iv(this.addr,t)}function al(e,t){e.uniform1uiv(this.addr,t)}function ol(e,t){e.uniform2uiv(this.addr,t)}function sl(e,t){e.uniform3uiv(this.addr,t)}function cl(e,t){e.uniform4uiv(this.addr,t)}function ll(e,t,n){let r=this.cache,i=t.length,a=Ec(n,i);wc(r,a)||(e.uniform1iv(this.addr,a),Tc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Hc(pc):fc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ul(e,t,n){let r=this.cache,i=t.length,a=Ec(n,i);wc(r,a)||(e.uniform1iv(this.addr,a),Tc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||gc,a[e])}function dl(e,t,n){let r=this.cache,i=t.length,a=Ec(n,i);wc(r,a)||(e.uniform1iv(this.addr,a),Tc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Hc(mc):_c;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function fl(e,t,n){let r=this.cache,i=t.length,a=Ec(n,i);wc(r,a)||(e.uniform1iv(this.addr,a),Tc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||hc,a[e])}function pl(e){switch(e){case 5126:return Jc;case 35664:return Yc;case 35665:return Xc;case 35666:return Zc;case 35674:return Qc;case 35675:return $c;case 35676:return el;case 5124:case 35670:return tl;case 35667:case 35671:return nl;case 35668:case 35672:return rl;case 35669:case 35673:return il;case 5125:return al;case 36294:return ol;case 36295:return sl;case 36296:return cl;case 35678:case 36198:case 36298:case 36306:case 35682:return ll;case 35679:case 36299:case 36307:return ul;case 35680:case 36300:case 36308:case 36293:return dl;case 36289:case 36303:case 36311:case 36292:return fl}}var ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qc(t.type)}},hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pl(t.type)}},gl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_l=/(\w+)(\])?(\[|\.)?/g;function vl(e,t){e.seq.push(t),e.map[t.id]=t}function yl(e,t,n){let r=e.name,i=r.length;for(_l.lastIndex=0;;){let a=_l.exec(r),o=_l.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){vl(n,l===void 0?new ml(s,e,t):new hl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new gl(s),vl(n,e)),n=e}}}var bl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);yl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function xl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Sl=37297,Cl=0;function wl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Tl=new U;function El(e){Ht._getMatrix(Tl,Ht.workingColorSpace,e);let t=`mat3( ${Tl.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(e)){case Ge:return[t,`LinearTransferOETF`];case Ke:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Dl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+wl(e.getShaderSource(t),r)}return i}function Ol(e,t){let n=El(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var kl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Al(e,t){let n=kl[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var jl=new H;function Ml(){return Ht.getLuminanceCoefficients(jl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${jl.x.toFixed(4)}, ${jl.y.toFixed(4)}, ${jl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Nl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Il).join(`
`)}function Pl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Fl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Il(e){return e!==``}function Ll(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zl=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(e){return e.replace(zl,Vl)}function Vl(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Bl(n)}var Hl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ul(e){return e.replace(Hl,Wl)}function Wl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Gl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Kl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ql(e){return Kl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Jl={302:`ENVMAP_MODE_REFRACTION`};function Yl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Jl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Xl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Zl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Xl[e.combine]||`ENVMAP_BLENDING_NONE`}function Ql(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ql(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Yl(n),d=Zl(n),f=Nl(n),p=Pl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Il).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Il).join(`
`),g.length>0&&(g+=`
`)):(h=[Gl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Il).join(`
`),g=[Gl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:Al(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,Ol(`linearToOutputTexel`,n.outputColorSpace),Ml(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Il).join(`
`)),o=Bl(o),o=Ll(o,n),o=Rl(o,n),s=Bl(s),s=Ll(s,n),s=Rl(s,n),o=Ul(o),s=Ul(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=xl(i,i.VERTEX_SHADER,v),x=xl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Dl(i,b,`vertex`),n=Dl(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new bl(i,m),w=Fl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Sl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var $l=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tu(e),t.set(e,n)),n}},tu=class{constructor(e){this.id=$l++,this.code=e,this.usedTimes=0}};function nu(e){return e===1030||e===37490||e===36285}function ru(e,t,n,r,i,a){let o=new hn,s=new eu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,ee;if(x){let e=js[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,ee=t.id}let k=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,re=m.isBatchedMesh===!0,A=!!i.map,j=!!i.matcap,M=!!b,ie=M&&b.isPMREMTexture===!0,ae=!!i.aoMap,N=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:re,batchingColor:re&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:A,matcap:j,envMap:M,envMapMode:M&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?I.length-1:null,envMapSize:ie?I[0].width:null,aoMap:ae,lightMap:N,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&nu(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:A&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:N&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(A||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:A&&i.map.isVideoTexture===!0&&Ht.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=js[t];n=Ga.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Ql(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function iu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function au(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ou(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function su(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||au),r.length>1&&r.sort(t||ou),i.length>1&&i.sort(t||ou)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function cu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new su,e.set(t,[i])):n>=r.length?(i=new su,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function lu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new G};break;case`SpotLight`:n={position:new H,direction:new H,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function uu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var du=0;function fu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function pu(e){let t=new lu,n=uu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new W,o=new W;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(fu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=du++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function mu(e){let t=new pu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function hu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new mu(e),t.set(n,[a])):r>=i.length?(a=new mu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var gu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_u=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vu=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],yu=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],bu=new W,xu=new H,Su=new H;function Cu(e,t,n){let r=new ea,a=new V,o=new V,c=new $t,l=new Za,u=new Qa,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Ja({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:gu,fragmentShader:_u}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new Fr;y.setAttribute(`position`,new br(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new K(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new tn(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ea(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new Bs(a.x),p.map.depthTexture=new Da(a.x,h)):(p.map=new tn(a.x,a.y),p.map.depthTexture=new Ea(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),xu.setFromMatrixPosition(d.matrixWorld),e.position.copy(xu),Su.copy(e.position),Su.add(vu[t]),e.up.copy(yu[t]),e.lookAt(Su),e.updateMatrixWorld(),n.makeTranslation(-xu.x,-xu.y,-xu.z),bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(bu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new tn(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function wu(e,t){function n(){let t=!1,n=new $t,r=null,i=new $t(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=at[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,te=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),re=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),re=A>=1);let M=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),oe=new $t().fromArray(ae),se=new $t().fromArray(N);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==ee&&(re&&e.lineWidth(t),ee=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(k!==n||te!==r)&&(k=n,te=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+ne-1),M!==t&&(e.activeTexture(t),M=t)}function we(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+ne-1:M);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=ie[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function L(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function R(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},M=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,te=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:L,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:R}}function Tu(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Qe(`canvas`)}function O(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function ee(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function te(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ne(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&(s=u.get(`EXT_texture_norm16`),s||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?Ge:Ht.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function re(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return ee(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function M(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ie(e){N(e.target)}function ae(e){oe(e.target)}function N(e){e.removeEventListener(`dispose`,ie),M(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ae),M(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function le(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&N(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let P=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,n){let r=f.get(t);if(t.isVideoTexture&&ke(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function fe(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?xe(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let pe={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},me={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,pe[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,pe[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,pe[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,me[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,me[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,he[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),j(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=ue(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=ve(r.start,n.width,4),c=ve(t.start,n.width,4);r.start<=i+1&&s===c&&ve(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function be(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=_e(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Ht.getPrimaries(Ht.workingColorSpace),r=n.colorSpace===``?null:Ht.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=O(n.image,!1,p.maxTextureSize);t=Ae(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=ne(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);ge(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=A(n,t);if(n.isDepthTexture)u=re(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&ye(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=Ds(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=Ds(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=je(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=je(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);ee(n)&&n.mipmapsAutoUpdate===!0&&k(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function xe(t,n,r){if(n.image.length!==6)return;let i=_e(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Ht.getPrimaries(Ht.workingColorSpace),s=n.colorSpace===``?null:Ht.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=Ae(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=ne(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=A(n,h);ge(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=re(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=je(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}ee(n)&&n.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Se(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=ne(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Oe(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,De(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=re(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Oe(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ne(a.internalFormat,o,s,a.normalized,a.colorSpace);Oe(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function we(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?fe(n.depthTexture,0):de(n.depthTexture,0);let s=a.__webglTexture,c=De(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Oe(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)Oe(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)we(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?we(n.__webglFramebuffer[0],t,0):we(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Ce(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Ce(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let Ee=[];function De(e){return Math.min(p.maxSamples,e.samples)}function Oe(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function ke(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ht.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=P;return e>=p.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=de,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?be(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?be(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=fe,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&Se(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Te(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,ae),j(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Oe(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=ne(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=De(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),ge(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Se(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else Se(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);ee(n)?k(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),ge(s,i),Se(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),ee(i)&&k(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),ge(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Se(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else Se(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);ee(n)?k(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&Te(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(ee(r)&&r.mipmapsAutoUpdate===!0){let t=te(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),k(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Oe(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ee.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Oe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):N(t))}C.clear(),b.clear()}}function Eu(e,t){function n(n,r=``){let i,a=Ht.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Du=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ou=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ja({vertexShader:Du,fragmentShader:Ou,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new Ia(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends ot{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new ku,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new V,ee=null,k=null,te=new Yo;te.viewport=new $t;let ne=new Yo;ne.viewport=new $t;let re=[te,ne],A=new us,j=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Pn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Pn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Pn,C[e]=t),t.getHandSpace()};function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}j=null,M=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,N),y.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new tn(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new Ea(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new tn(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=ne.near=te.near=t,A.far=ne.far=te.far=n,(j!==A.near||M!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,M=A.far),A.layers.mask=e.layers.mask|6,te.layers.mask=A.layers.mask&-5,ne.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;oe(A,i);for(let e=0;e<a.length;e++)oe(a[e],i);A.projectionMatrix.copy(te.projectionMatrix),A.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),se(e,A,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ut*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new Yo,o.layers.enable(n),o.viewport=new $t,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Oa,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let P=new ks;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},ju=new W,Mu=new U;Mu.set(-1,0,0,0,1,0,0,0,1);function Nu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Wa(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ju.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Mu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Pu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Fu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Iu=null;function Lu(){return Iu===null&&(Iu=new Ri(Fu,16,16,k,_),Iu.name=`DFG_LUT`,Iu.minFilter=s,Iu.magFilter=s,Iu.wrapS=n,Iu.wrapT=n,Iu.generateMipmaps=!1,Iu.needsUpdate=!0),Iu}var Ru=class{constructor(e={}){let{canvas:t=$e(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([ne,te,ee]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,re=[],A=[],j=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,ie=!1,ae=null,N=null,oe=null,se=null;this._outputColorSpace=Ue;let ce=0,le=0,P=null,ue=-1,de=null,fe=new $t,pe=new $t,me=null,he=new G(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new $t(0,0,_e,ve),Ce=new $t(0,0,_e,ve),we=!1,Te=new ea,Ee=new na,De=!1,Oe=!1,ke=new W,Ae=new H,je=new $t,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,L,R,ze,Be,Ve,He,We,Ge,Ke,qe,Je,Xe,Ze,Qe,et,nt,rt,at,ot;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,lt,!1),t.addEventListener(`webglcontextrestored`,ut,!1),t.addEventListener(`webglcontextcreationerror`,dt,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}st()}catch(e){throw t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),B(`WebGLRenderer: `+e.message),e}function st(){Ie=new ic(F),Ie.init(),rt=new Eu(F,Ie),Le=new Rs(F,Ie,e,rt),I=new wu(F,Ie),Le.reversedDepthBuffer&&m&&I.buffers.depth.setReversed(!0),N=F.createFramebuffer(),oe=F.createFramebuffer(),se=F.createFramebuffer(),Re=new sc(F),L=new iu,R=new Tu(F,Ie,I,L,Le,rt,Re),ze=new rc(M),Be=new As(F),at=new Is(F,Be),Ve=new ac(F,Be,Re,at),He=new lc(F,Ve,Be,at,Re),Qe=new cc(F,Le,R),Je=new zs(L),We=new ru(M,ze,Ie,Le,at,Je),Ge=new Nu(M,L),Ke=new cu,qe=new hu(Ie),Ze=new Fs(M,ze,I,He,x,s),Xe=new Cu(M,He,Le),ot=new Pu(F,Re,Le,I),et=new Ls(F,Ie,Re),nt=new oc(F,Ie,Re),Re.programs=We.programs,M.capabilities=Le,M.extensions=Ie,M.properties=L,M.renderLists=Ke,M.shadowMap=Xe,M.state=I,M.info=Re}S!==1009&&(j=new dc(S,t.width,t.height,o,r,i));let ct=new Au(M,F);this.xr=ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){ct.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),j!==null&&j.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}j.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=Ze.getClearColor(),r=Ze.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),Ze.dispose(),Ke.dispose(),qe.dispose(),R.dispose(),L.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),at.dispose(),ot.dispose(),We.dispose(),ct.dispose(),ct.removeEventListener(`sessionstart`,vt),ct.removeEventListener(`sessionend`,yt),bt.stop()};function lt(e){e.preventDefault(),tt(`WebGLRenderer: Context Lost.`),ie=!0}function ut(){tt(`WebGLRenderer: Context Restored.`),ie=!1;let e=Re.autoReset,t=Xe.enabled,n=Xe.autoUpdate,r=Xe.needsUpdate,i=Xe.type;st(),Re.autoReset=e,Xe.enabled=t,Xe.autoUpdate=n,Xe.needsUpdate=r,Xe.type=i}function dt(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),pt(t)}function pt(e){mt(e),L.remove(e)}function mt(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=jt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;at.setup(i,r,s,n,c);let h,g=et;if(c!==null&&(h=Be.get(c),g=nt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),De===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Dt(e,t,r),e.side=0,e.needsUpdate=!0,Dt(e,t,r),e.side=2):Dt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),k=qe.get(n),k.init(t),A.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ae!==null&&ae.updateLights(k.state.lightsArray),Oe=this.localClippingEnabled,De=Je.init(this.clippingPlanes,Oe),De===!0&&Je.setGlobalState(this.clippingPlanes,t),ae!==null&&Xe.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),k=A.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function _t(e){gt&&gt(e)}function vt(){bt.stop()}function yt(){bt.start()}let bt=new ks;bt.setAnimationLoop(_t),typeof self<`u`&&bt.setContext(self),this.setAnimationLoop=function(e){gt=e,ct.setAnimationLoop(e),e===null?bt.stop():bt.start()},ct.addEventListener(`sessionstart`,vt),ct.addEventListener(`sessionend`,yt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=ct.enabled===!0&&ct.isPresenting===!0,r=j!==null&&(P===null||n)&&j.begin(M,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(t),t=ct.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,P),k=qe.get(e,A.length),k.init(t),k.state.textureUnits=R.getTextureUnits(),A.push(k),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,Ye,t.reversedDepth),Oe=this.localClippingEnabled,De=Je.init(this.clippingPlanes,Oe),O=Ke.get(e,re.length),O.init(),re.push(O),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&xt(e,t,-1/0,M.sortObjects)}xt(e,t,0,M.sortObjects),O.finish(),ae!==null&&ae.updateLights(k.state.lightsArray),M.sortObjects===!0&&O.sort(be,xe),Ne=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Ne&&Ze.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Je.beginShadows();let i=k.state.shadowsArray;if(Xe.render(i,e,t),De===!0&&Je.endShadows(),(r&&j.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Ct(n,r,e,i[t]);Ne&&Ze.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];St(O,e,n,n.viewport)}}else r.length>0&&Ct(n,r,e,t),Ne&&Ze.render(e),St(O,e,t)}P!==null&&le===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),r&&j.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),at.resetDefaultState(),ue=-1,de=null,A.pop(),A.length>0?(k=A[A.length-1],R.setTextureUnits(k.state.textureUnits),De===!0&&Je.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,re.pop(),O=re.length>0?re[re.length-1]:null,ae!==null&&ae.renderEnd()};function xt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=He.update(e),a=e.material;a.visible&&O.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,je.z,s,t)}}else a.visible&&O.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xt(i[e],t,n,r)}function St(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),De===!0&&Je.setGlobalState(M.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&wt(i,t,n),a.length>0&&wt(a,t,n),o.length>0&&wt(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Ct(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new tn(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(he),ge=M.getClearAlpha(),ge<1&&M.setClearColor(0xffffff,.5),M.clear(),Ne&&Ze.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),De===!0&&Je.setGlobalState(M.clippingPlanes,r),wt(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,d),M.setClearColor(he,ge),p!==void 0&&(r.viewport=p),M.toneMapping=f}function wt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tt(o,t,n,s,l,c)}}function Tt(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Et(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Dt(e,t,n){t.isScene!==!0&&(t=Me);let r=L.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return At(e,s),d}else s.uniforms=We.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,M),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),At(e,s),r.needsLights=Nt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Et(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ot(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Dt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function kt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=bl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function At(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function jt(e,t,n,r,i){t.isScene!==!0&&(t=Me),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ht.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=k.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;Je.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Et(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Ot(r,t,i,s,h):Dt(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,R),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,R),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,R),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,R)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,R),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,R),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Qe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Lu()),w){if(E.setValue(F,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&Mt(O,T),a&&r.fog===!0&&Ge.refreshFogUniforms(O,a),Ge.refreshMaterialUniforms(O,r,ye,ve,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}bl.upload(F,kt(v),O,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(bl.upload(F,kt(v),O,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ot.update(n,S),ot.bind(n,S)}}return S}function Mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Nt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=N),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Pt(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Pt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,rt.convert(c),rt.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Pt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,rt.convert(l),rt.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await it(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=rt.convert(t.format),_=rt.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,oe),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),at.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ye}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}};function zu(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Fr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Bu(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Bu(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Bu(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new br(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Vu(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var Hu={x:44,z:-38},Uu=new H(Hu.x,0,Hu.z),Wu={x:9.5,z:15.5};function Gu(e){return function(){e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ku(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function qu(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263);return n=Math.imul(n^n>>>13,0x4bf19f61),((n^n>>>16)>>>0)/0xffffffff}var Ju=4,Yu={x:-290,z:0,height:34,coneRadius:33,craterRadius:7,craterDepth:3.2,spawnRadius:38},Xu={x:Yu.x-24,z:Yu.z+21,height:7.5,radius:9},Zu={home:{x:0,z:0,inner:95,outer:160,theme:`home`},volcano:{x:Yu.x,z:Yu.z,inner:58,outer:106,theme:`volcano`},islet:{x:170,z:170,inner:24,outer:52,theme:`home`},city:{x:270,z:25,inner:40,outer:70,theme:`city`},forest:{x:205,z:-190,inner:48,outer:85,theme:`forest`},snow:{x:300,z:255,inner:44,outer:82,theme:`snow`},desert:{x:-190,z:215,inner:46,outer:82,theme:`desert`},research:{x:-195,z:-215,inner:42,outer:78,theme:`research`}},Qu={x:297,z:258,height:24,radius:20},$u={x:309,z:246,height:16,radius:13};function ed(e,t){for(let n of Object.values(Zu))if(n.theme!==`home`&&n.theme!==`volcano`&&Math.hypot(e-n.x,t-n.z)<n.outer+6)return n.theme;return null}var td=[{x:0,z:0,inner:95,outer:160,height:Ju},{x:Yu.x,z:Yu.z,inner:58,outer:106,height:Ju,wobble:.16},{x:170,z:170,inner:24,outer:52,height:3,wobble:.08},{x:270,z:25,inner:40,outer:70,height:4,wobble:.1},{x:205,z:-190,inner:48,outer:85,height:5,wobble:.14},{x:300,z:255,inner:44,outer:82,height:8,wobble:.12},{x:-190,z:215,inner:46,outer:82,height:3,wobble:.12},{x:-195,z:-215,inner:42,outer:78,height:4,wobble:.1},{x:20,z:310,inner:46,outer:82,height:4,wobble:.12},{x:60,z:-320,inner:42,outer:76,height:5,wobble:.12},{x:-340,z:180,inner:36,outer:64,height:3,wobble:.1}];function nd(e,t){let n=e-Yu.x,r=t-Yu.z,i=Math.atan2(r,n),a=1+.11*Math.sin(i*3+.9)+.06*Math.sin(i*5-.4);return Math.hypot(n/1.16,r/.88)*a}function rd(e,t){let n=-13;for(let r of td){let i=e-r.x,a=t-r.z,o=Math.hypot(i,a);if(r.wobble){let e=Math.atan2(a,i);o*=1+r.wobble*Math.sin(e*3+.7)+r.wobble*.6*Math.sin(e*5-1.3)}let s=1-Ku(r.inner,r.outer,o);s<=0||(n=Math.max(n,r.height*s-13*(1-s)))}let r=nd(e,t),i=Yu.height*Math.max(0,1-r/Yu.coneRadius)**1.3,a=Yu.craterDepth*(1-Ku(Yu.craterRadius,Yu.craterRadius+4.2,r)),o=e-Xu.x,s=t-Xu.z,c=Xu.height*Math.max(0,1-Math.hypot(o,s)/Xu.radius)**1.4,l=e-Qu.x,u=t-Qu.z,d=Qu.height*Math.max(0,1-Math.hypot(l,u)/Qu.radius)**1.5,f=e-$u.x,p=t-$u.z,m=$u.height*Math.max(0,1-Math.hypot(f,p)/$u.radius)**1.5;return n+i-a+c+d+m}function id(e,t){return Math.hypot(e-Yu.x,t-Yu.z)<Yu.spawnRadius}function ad(e,t,n=.8){return sd(e,t)<-n}var od=rd(Hu.x,Hu.z);var dockDeck=null,dockShip=null,dockSite=null;function sd(e,t){let n=rd(e,t),r=1-Ku(11,19,Math.hypot(e-Hu.x,t-Hu.z)),h=n+(od-n)*r*.95;return dockDeck&&dockDeck.h(e,t,h)||h}function cd(e,t,n=.45){return sd(e,t)>n}function ld(e,t){let n=1.2,r=sd(e+n,t)-sd(e-n,t),i=sd(e,t+n)-sd(e,t-n);return Math.hypot(r,i)/(2*n)}function ud(){return new H(0,sd(0,8),8)}function dd(e,t,n){for(let r=0;r<60;r++){let r=e()*Math.PI*2,i=t+e()*(n-t),a=Math.cos(r)*i,o=Math.sin(r)*i;if(cd(a,o,1.4))return new H(a,sd(a,o),o)}return new H(0,sd(0,8),8)}function fd(e){return e.index?e.toNonIndexed():e}function pd(e,t){let n=new G(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i[e*3]=n.r,i[e*3+1]=n.g,i[e*3+2]=n.b;return e.setAttribute(`color`,new br(i,3)),e}let HZ_TERRAIN_TEX=null,HZ_LEAF_TEX=null,HZ_WATER_TEX=null;
function hzAniso(tex,n){try{var r=window.horizon&&window.horizon.renderer;if(!r||!r.capabilities)return tex;var m=r.capabilities.getMaxAnisotropy();tex.anisotropy=Math.min(n||4,m);}catch(e){}return tex;}
function hzTerrainTex(){
  if(HZ_TERRAIN_TEX)return HZ_TERRAIN_TEX;
  let low=!!(window.horizon&&(window.horizon.lowMem||window.horizon.isMobileView));
  let S=low?256:512,c=document.createElement(`canvas`);c.width=c.height=S;
  let g=c.getContext(`2d`),seed=11,k=S/256;
  function rnd(){return seed=seed*16807%2147483647,seed/2147483647}
  g.fillStyle=`#ffffff`;g.fillRect(0,0,S,S);
  for(let i=0;i<Math.round(80*k);i++){
    let x=rnd()*S,y=rnd()*S,r=(14+rnd()*38)*k;
    g.globalAlpha=.035+rnd()*.06;
    g.fillStyle=[`#4c7528`,`#fff3b6`,`#5c8a2e`,`#d9e4a0`][i%4];
    g.beginPath();g.ellipse(x,y,r*1.5,r*.8,rnd()*Math.PI,0,Math.PI*2);g.fill();
  }
  // soft clover tufts
  for(let i=0;i<Math.round(90*k);i++){
    let x=rnd()*S,y=rnd()*S,r=(3+rnd()*4.5)*k;
    g.globalAlpha=.05+rnd()*.05;
    g.fillStyle=[`#8cc85e`,`#a6da78`,`#6fb24a`][i%3];
    for(let j=0;j<3;j++){let a2=rnd()*Math.PI*2;g.beginPath();g.ellipse(x+Math.cos(a2)*r*.6,y+Math.sin(a2)*r*.6,r*.9,r*.55,a2,0,Math.PI*2);g.fill();}
  }
  for(let i=0;i<Math.round(1300*k);i++){
    let x=rnd()*S,y=rnd()*S,l=(3+rnd()*8)*k,a2=(rnd()-.5)*.9;
    g.globalAlpha=.04+rnd()*.08;
    g.strokeStyle=i%3?`#3f6d26`:`#e9f2b8`;
    g.lineWidth=(.6+rnd()*.9)*k;
    g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.sin(a2)*l,y-Math.cos(a2)*l);g.stroke();
  }
  // small pastel flowers, kept light and sparse
  for(let i=0;i<Math.round(16*k);i++){
    let x=rnd()*S,y=rnd()*S,r=(1.2+rnd()*1.1)*k;
    g.globalAlpha=.5+rnd()*.22;
    g.fillStyle=[`#fffbe8`,`#fff0a8`,`#ffe0ec`,`#ffffff`][i%4];
    for(let j=0;j<5;j++){let a2=j/5*Math.PI*2;g.beginPath();g.arc(x+Math.cos(a2)*r,y+Math.sin(a2)*r,r*.6,0,Math.PI*2);g.fill();}
    g.fillStyle=`#f7e3a1`;g.beginPath();g.arc(x,y,r*.42,0,Math.PI*2);g.fill();
  }
  for(let i=0;i<Math.round(900*k);i++){
    let x=rnd()*S,y=rnd()*S,r=(.5+rnd()*1.3)*k;
    g.globalAlpha=.04+rnd()*.08;
    g.fillStyle=i%3?`#b98f54`:`#fff8dc`;
    g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();
  }
  g.globalAlpha=1;
  let tex=new Ta(c);tex.wrapS=tex.wrapT=1000;tex.repeat.set(110,110);tex.colorSpace=Ue;hzAniso(tex,8);
  HZ_TERRAIN_TEX=tex;return tex;
}
function hzLeafTex(){
  if(HZ_LEAF_TEX)return HZ_LEAF_TEX;
  let S=256,c=document.createElement(`canvas`);c.width=c.height=S;
  let g=c.getContext(`2d`),seed=7,k=2;
  function rnd(){return seed=seed*16807%2147483647,seed/2147483647}
  g.fillStyle=`#ffffff`;g.fillRect(0,0,S,S);
  for(let i=0;i<220*k;i++){
    let x=rnd()*(S+8)-4,y=rnd()*(S+8)-4,r=(2+rnd()*5)*k;
    g.globalAlpha=.07+rnd()*.14;
    g.fillStyle=[`#d6e9c4`,`#c2ddb0`,`#eef7e2`,`#ffffff`][i%4];
    g.beginPath();g.ellipse(x,y,r*1.7,r*.75,rnd()*Math.PI,0,Math.PI*2);g.fill();
  }
  for(let i=0;i<120;i++){
    let x=rnd()*S,y=rnd()*S,r=4+rnd()*6;
    g.globalAlpha=.08+rnd()*.08;g.strokeStyle=`#e9f5da`;g.lineWidth=1.2;
    g.beginPath();g.moveTo(x,y);g.lineTo(x+r*.6,y-r*.8);g.stroke();
  }
  g.globalAlpha=1;
  let tex=new Ta(c);tex.wrapS=tex.wrapT=1000;tex.colorSpace=Ue;hzAniso(tex,4);
  HZ_LEAF_TEX=tex;return tex;
}
function hzWaterTex(){
  if(HZ_WATER_TEX)return HZ_WATER_TEX;
  let S=256,c=document.createElement(`canvas`);c.width=c.height=S;
  let g=c.getContext(`2d`),seed=23;
  function rnd(){return seed=seed*16807%2147483647,seed/2147483647}
  g.fillStyle=`#e6f3fb`;g.fillRect(0,0,S,S);
  for(let i=0;i<70;i++){
    let x=rnd()*S,y=rnd()*S,w=20+rnd()*70,h=2+rnd()*5;
    g.globalAlpha=.25+rnd()*.35;g.fillStyle=i%3?`#ffffff`:`#bfdff0`;
    g.beginPath();g.ellipse(x,y,w,h,rnd()*.3-.15,0,Math.PI*2);g.fill();
  }
  for(let i=0;i<50;i++){
    let x=rnd()*S,y=rnd()*S,w=10+rnd()*40;
    g.globalAlpha=.3+rnd()*.3;g.strokeStyle=`#ffffff`;g.lineWidth=1+rnd()*1.5;
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+w*.5,y-4-rnd()*4,x+w,y);g.stroke();
  }
  g.globalAlpha=1;
  let tex=new Ta(c);tex.wrapS=tex.wrapT=1000;tex.repeat.set(40,40);tex.colorSpace=Ue;hzAniso(tex,4);
  HZ_WATER_TEX=tex;return tex;
}
function md(){
  let hi=!(window.horizon&&(window.horizon.lowMem||window.horizon.isMobileView)),parts=[];
  let trunk=pd(fd(new Aa(.14,.36,3.0,6)),0x8a6242);trunk.translate(0,1.5,0);parts.push(trunk);
  let blobs=[
    [0,3.65,0,1.55,.95,0x3f8f36],
    [1.15,3.55,.25,1.15,.85,0x4fa83c],
    [-1.1,3.6,.3,1.2,.85,0x35852f],
    [.35,3.55,-1.0,1.15,.85,0x3f8f36],
    [-.35,3.5,.95,1.1,.8,0x55ae3e],
    [.55,4.35,.1,1.05,.8,0x86cf4a],
    [-.55,4.25,-.3,1.0,.8,0x6fc045],
    [.15,3.75,1.15,.95,.75,0x62b842],
    [.05,4.75,0,.8,.7,0x9ad852]
  ];
  for(let [x,y,z,r,ys,col] of blobs){
    let o=fd(new Pa(r,hi?1:0));
    o.scale(1.08,ys,1.02);
    o.rotateY(x*2+z);
    o.translate(x,y,z);
    parts.push(pd(o,col));
  }
  return zu(parts,!1);
}
function palmGeo(){
  let parts=[];
  let segs=[[.23,.2,.95],[.19,.17,.95],[.16,.14,.95],[.14,.12,.95],[.12,.1,.9]];
  let px=0,py=0;
  for(let i=0;i<segs.length;i++){
    let [rb,rt,h]=segs[i];
    let g=pd(fd(new Aa(rt,rb,h,5)),i%2?0x9c7a52:0x8a6944);
    g.translate(0,h/2,0);
    g.rotateZ(-.07-i*.045);
    g.translate(px,py,0);
    parts.push(g);
    py+=h*.93;
    px+=i*.045;
  }
  let topX=px,topY=py+.05;
  let core=fd(new Pa(.34,0));core.translate(topX,topY-.12,0);parts.push(pd(core,0x4f9a33));
  for(let i=0;i<9;i++){
    let a=i/9*Math.PI*2+.3;
    let len=2.05+(i%3)*.25;
    let f=pd(fd(new q(.5,.075,len)),i%2?0x4fa83c:0x3d8f33);
    f.translate(0,0,len/2);
    f.rotateX(.36+(i%4)*.09);
    f.rotateY(a);
    f.translate(topX,topY,0);
    parts.push(f);
    if(i%2===0){
      let f2=pd(fd(new q(.36,.06,1.5)),0x6fc045);
      f2.translate(0,0,.75);
      f2.rotateX(.76);
      f2.rotateY(a+.25);
      f2.translate(topX,topY-.05,0);
      parts.push(f2);
    }
  }
  return zu(parts,!1);
}
function hd(e=0xc9c0a8){let t=fd(new Na(.85,0));return t.scale(1.15,.75,1),t.translate(0,.55,0),pd(t,e)}function gd(){let e=pd(fd(new Aa(.14,.34,3.4,5)),4864817);e.translate(0,1.7,0);let t=[e];for(let[e,n,r,i,a]of[[.55,2.6,.1,1,-.9],[-.5,2.1,-.2,.9,.95],[.1,3.1,-.4,.75,.25]]){let o=fd(new Aa(.07,.13,i,4));o.translate(0,i/2,0),o.rotateZ(a),o.rotateY(e*3),o.translate(e,n,r),t.push(pd(o,4536882))}return zu(t,!1)}function _d(e){let t=[],n=[0x3f9536,0x58b83f,0x2f7f30,0x7bcc4b];for(let r=0;r<6;r++){let i=fd(new ja(.11,.7+e()*.55,3,1,!1));i.translate(0,.35,0);i.rotateX((e()-.5)*1.1);i.rotateZ((e()-.5)*1.1);i.translate((e()-.5)*.6,0,(e()-.5)*.6);t.push(pd(i,n[r%n.length]))}return zu(t,!1)}
function vd(e){let t=[];for(let n=0;n<5;n++){let r=fd(new ja(.085,.62+e()*.4,3,1,!1));r.translate(0,.3,0);r.rotateX((e()-.5)*.8);r.rotateZ((e()-.5)*.8);r.translate((e()-.5)*.4,0,(e()-.5)*.4);t.push(pd(r,n%2?0x86d45e:0x59b047))}return zu(t,!1)}
function yd(e){
  let low=!!(window.horizon&&(window.horizon.lowMem||window.horizon.isMobileView)),seg=low?200:320;
  let t=new Ia(840,840,seg,seg);t.rotateX(-Math.PI/2);
  let n=t.attributes.position;
  for(let e=0;e<n.count;e++)n.setY(e,sd(n.getX(e),n.getZ(e)));
  let r=t.toNonIndexed();r.computeVertexNormals();
  let i=r.attributes.position,a=r.attributes.normal,o=new Float32Array(i.count*3),
  s=new G(0xf6e7b8),wet=new G(0xd3b57a),shellc=new G(0xfff6da),
  c=new G(0x64bd46),l=new G(0x3a8c3c),deep=new G(0x2b7433),sunny=new G(0x9ed95a),dry=new G(0xc3c77b),moss=new G(0x4c9a3c),
  rockL=new G(0xd8c9a2),rockD=new G(0x9f9a84),rockWarm=new G(0xbfa87e),
  u=new G(0xc9bc98),d=new G(0x9a9782),f=new G(0x5a4a42),p=new G(0x5b5249),m=new G(0xff7a2a),
  h=new G(0xf2f6f8),g=new G(0xb9c4cb),_=new G(0xefd9a2),v=new G(0xc09a63),y=new G(0x2b7c34),b=new G(0xa8a397),x=new G,rc=new G;
  for(let e=0;e<i.count;e+=3){
    let tx=(i.getX(e)+i.getX(e+1)+i.getX(e+2))/3,ny=(i.getY(e)+i.getY(e+1)+i.getY(e+2))/3,tz=(i.getZ(e)+i.getZ(e+1)+i.getZ(e+2))/3,
    S=1-a.getY(e),
    C=qu(Math.floor(tx*3.1),Math.floor(tz*3.1)),C2=qu(Math.floor(tx*1.35+17),Math.floor(tz*1.35+29)),
    C3=qu(Math.floor(tx*5.7+5),Math.floor(tz*5.7+11)),C4=qu(Math.floor(tx*.45+41),Math.floor(tz*.45+23)),
    C5=qu(Math.floor(tx*9.1+7),Math.floor(tz*9.1+3)),C6=qu(Math.floor(tx*17.3+3),Math.floor(tz*17.3+7)),
    C7=qu(Math.floor(tx*.19+13),Math.floor(tz*.19+31));
    if(ny<1.5)x.copy(wet).lerp(s,Math.min(1,Math.max(0,(ny+.4)/1.3)));
    else if(ny<2.9){
      let q=(ny-1.5)/1.4;
      x.copy(s);
      C6>.55&&x.lerp(shellc,Math.min(.8,(C6-.55)*1.3));
      x.lerp(dry,Math.min(1,q*1.8));
      x.lerp(c,Math.max(0,(q-.3)/.7)*.9);
      x.lerp(deep,Math.max(0,C4-.55)*.5);
    }
    else if(ny>13.5){x.copy(u).lerp(d,C2*.5)}
    else{
      x.copy(c).lerp(l,C*.55+C2*.25+C6*.12);
      C7>.56&&x.lerp(sunny,Math.min(.5,(C7-.56)*1.7));
      C7<.42&&x.lerp(deep,Math.min(.5,(.42-C7)*1.7));
      C4>.54&&x.lerp(sunny,Math.min(.7,(C4-.54)*1.6));
      C4<.38&&x.lerp(deep,Math.min(.8,(.38-C4)*1.7));
      C5>.78&&x.lerp(l,(C5-.78)*1.1);
      C5<.2&&x.lerp(sunny,Math.min(.4,(.2-C5)*1.5));
      C6>.8&&x.lerp(sunny,Math.min(.35,(C6-.8)*1.4));
      x.lerp(moss,Math.max(0,C2-.45)*.4);
    }
    if(S>.29){
      rc.copy(rockD).lerp(rockL,C2);
      rc.lerp(rockWarm,C5*.35);
      let strata=Math.sin(ny*2.2+C7*3.1)*.5+.5;
      strata>.62&&rc.lerp(rockD,Math.min(.5,(strata-.62)*1.4));
      strata<.32&&rc.lerp(rockL,Math.min(.45,(.32-strata)*1.3));
      if(C3>.42)rc.lerp(moss,Math.min(.75,(C3-.42)*1.35));
      if(ny>9)rc.lerp(rockL,Math.min(.4,(ny-9)*.04));
      x.lerp(rc,Math.min(1,(S-.29)*2.3));
    }
    let w=ed(tx,tz);
    if(w===`snow`)x.copy(h).lerp(g,Math.min(.85,S*2.2)),ny<1.4&&x.lerp(s,.65);
    else if(w===`desert`)x.copy(_).lerp(v,Math.min(.8,S*1.8)),ny<1.4&&x.lerp(s,.55);
    else if(w===`forest`)ny<1.5?x.copy(s):x.lerp(y,.55);
    else if(w===`city`||w===`research`){let e=Zu[w],n=Math.hypot(tx-e.x,tz-e.z);n<23&&x.lerp(b,1-Ku(14,23,n))}
    let T=Math.hypot(tx-Yu.x,tz-Yu.z);
    if(T<74&&ny<2.4&&x.lerp(p,.7),T<Yu.spawnRadius+16&&ny>3){let e=1-Ku(26,Yu.spawnRadius+16,T);x.lerp(f,Math.min(1,.45+e*.55)),ny>24&&x.lerp(m,Math.min(.85,(ny-24)/6))}
    x.offsetHSL(0,0,(C-.5)*.07+(C5-.5)*.03+(C6-.5)*.025);
    for(let t=0;t<3;t++)o[(e+t)*3]=x.r,o[(e+t)*3+1]=x.g,o[(e+t)*3+2]=x.b;
  }
  r.setAttribute(`color`,new br(o,3));
  let S=new K(r,new J({vertexColors:!0,flatShading:!0,roughness:.95,metalness:0,map:hzTerrainTex()}));
  return S.receiveShadow=!0,S.castShadow=!1,e.add(S),S;
}
function hzFoam(e){
  let N=110,pos=[],uv=[],idx=[];
  for(let isl of td){
    let rs=[],ok=true;
    for(let i=0;i<=N;i++){
      let a=i/N*Math.PI*2,px=Math.cos(a),pz=Math.sin(a),prev=sd(isl.x+px*1.5,isl.z+pz*1.5),r0=-1;
      for(let r=1.5;r<=isl.inner+90;r+=.75){
        let hh=sd(isl.x+px*r,isl.z+pz*r);
        if(prev>.2&&hh<=.2){r0=r-.75;break}
        prev=hh;
      }
      if(r0<0){ok=false;break}
      rs.push(r0);
    }
    if(!ok)continue;
    let base=pos.length/3;
    for(let i=0;i<=N;i++){
      let a=i/N*Math.PI*2,x=Math.cos(a),z=Math.sin(a),r0=rs[i],ri=r0-.85,ro=r0+30;
      pos.push(isl.x+x*ri,.27,isl.z+z*ri,isl.x+x*ro,.27,isl.z+z*ro);
      uv.push(i/N,0,i/N,1);
      if(i<N){let k=base+i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}
    }
  }
  let g=new Fr;
  g.setAttribute(`position`,new br(new Float32Array(pos),3));
  g.setAttribute(`uv`,new br(new Float32Array(uv),2));
  g.setIndex(idx);
  let mat=new Ja({
    transparent:!0,depthWrite:!1,side:2,
    vertexShader:`
      varying vec2 vUv;
      void main(){
        vUv=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }
    `,
    fragmentShader:`
      varying vec2 vUv;
      void main(){
        float wob=sin(vUv.x*6.2831*30.0)*0.018+sin(vUv.x*6.2831*83.0)*0.011;
        float v=vUv.y+wob;
        float foamEdge=1.0-smoothstep(0.022,0.07,v);
        float foamLine=(1.0-smoothstep(0.0,0.02,v))*smoothstep(0.08,0.12,abs(v-0.15));
        float foam=clamp(foamEdge*0.92+foamLine*0.32,0.0,1.0);
        float band=1.0-smoothstep(0.0,0.62,v);
        vec3 col=mix(vec3(0.10,0.58,0.84),vec3(0.27,0.86,0.83),band);
        col=mix(col,vec3(1.0,1.0,0.97),foam);
        float body=(1.0-smoothstep(0.30,1.0,v))*0.78;
        gl_FragColor=vec4(col,max(body,foam));
      }
    `
  });
  let m=new K(g,mat);
  m.renderOrder=1;
  m.frustumCulled=!1;
  e.add(m);
  return m;
}
function bd(e){let t=new Ia(2800,2800,64,64);t.rotateX(-Math.PI/2);let n=Float32Array.from(t.attributes.position.array),r=new K(t,new J({color:0x1f8fd0,roughness:.16,metalness:.35,transparent:!0,opacity:.86}));r.position.y=0,r.receiveShadow=!1,e.add(r),hzFoam(e);return{mesh:r,geo:t,base:n}}function xd(e,t){let n=new K(new Ra(1600,40,24),new Ja({side:1,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new G(4032196)},midColor:{value:new G(0xa9d6e8)},botColor:{value:new G(0xffdcaa)},sunDir:{value:t.clone()},sunColor:{value:new G(0xfff1c9)}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vDir;
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 botColor;
      uniform vec3 sunDir;
      uniform vec3 sunColor;
      void main() {
        float h = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = mix(botColor, midColor, smoothstep(0.4, 0.56, h));
        col = mix(col, topColor, smoothstep(0.56, 1.0, h));
        float d = max(dot(normalize(vDir), normalize(sunDir)), 0.0);
        col += sunColor * pow(d, 260.0) * 2.0;
        col += sunColor * pow(d, 9.0) * 0.16;
        gl_FragColor = vec4(col, 1.0);
      }
    `}));n.frustumCulled=!1,n.renderOrder=-10,e.add(n)}function Sd(e,t){let n=new K(new Ra(16,24,16),new pi({color:0xfff4d0,fog:!1}));n.position.copy(t).multiplyScalar(800),e.add(n);let r=document.createElement(`canvas`);r.width=r.height=128;let i=r.getContext(`2d`),a=i.createRadialGradient(64,64,4,64,64,62);a.addColorStop(0,`rgba(255,244,208,0.95)`),a.addColorStop(.35,`rgba(255,214,150,0.35)`),a.addColorStop(1,`rgba(255,200,140,0)`),i.fillStyle=a,i.fillRect(0,0,128,128);let o=new Ta(r);o.colorSpace=Ue;let s=new oi(new Kr({map:o,blending:2,depthWrite:!1,fog:!1,transparent:!0}));s.scale.setScalar(300),s.position.copy(t).multiplyScalar(780),e.add(s)}function Cd(e,t){let n=new Xi(new Pa(1,1),new J({color:0xffffff,roughness:1,flatShading:!0,transparent:!0,opacity:.9,fog:!1}),26);n.frustumCulled=!1;let r=new jn,i=[];for(let e=0;e<26;e++){let a=t()*Math.PI*2,o=120+t()*340,s={x:Math.cos(a)*o,y:70+t()*60,z:Math.sin(a)*o,sx:12+t()*22,sy:4+t()*5,sz:9+t()*14,drift:.4+t()*.7};i.push(s),r.position.set(s.x,s.y,s.z),r.scale.set(s.sx,s.sy,s.sz),r.rotation.y=t()*Math.PI,r.updateMatrix(),n.setMatrixAt(e,r.matrix)}return e.add(n),{mesh:n,clouds:i,dummy:r}}function wd(e,t){
  let low=!!(window.horizon&&(window.horizon.lowMem||window.horizon.isMobileView)),leaf=hzLeafTex();
  let n=new Xi(md(),new J({vertexColors:!0,flatShading:!0,roughness:.9,map:leaf}),low?500:720);
  n.castShadow=!0;n.receiveShadow=!0;
  let r=new Xi(hd(),new J({vertexColors:!0,flatShading:!0,roughness:.95}),low?150:240);
  r.castShadow=!0;r.receiveShadow=!0;
  let i=new Xi(vd(t),new J({vertexColors:!0,flatShading:!0,roughness:1}),low?2100:3200);
  i.castShadow=!1;i.receiveShadow=!0;
  let p=new Xi(palmGeo(),new J({vertexColors:!0,flatShading:!0,roughness:.9,map:leaf}),low?95:170);
  p.castShadow=!0;p.receiveShadow=!0;
  let a=new jn,o=new G,s=0,c=0,tc=n.count;
  for(;s<tc&&c<16000;){
    c++;
    let e=dd(t,12,174);
    if(e.y<1.8||e.y>15||ld(e.x,e.z)>.5||id(e.x,e.z)||Math.hypot(e.x-Hu.x,e.z-Hu.z)<16||Math.hypot(e.x,e.z-8)<12||Math.hypot(e.x-Wu.x,e.z-Wu.z)<11)continue;
    let sc=.65+t()*.85;
    a.position.copy(e);
    a.rotation.set((t()-.5)*.08,t()*Math.PI*2,(t()-.5)*.08);
    a.scale.set(sc,sc*(.85+t()*.45),sc);
    a.updateMatrix();
    n.setMatrixAt(s,a.matrix);
    o.setHSL(.24+t()*.08,.18+t()*.16,.84+t()*.16);
    n.setColorAt(s,o);
    s++;
  }
  let l=0,rc=r.count;
  for(c=0;l<rc&&c<7000;){
    c++;
    let e=dd(t,8,174);
    if(e.y<.9||Math.hypot(e.x-Wu.x,e.z-Wu.z)<11)continue;
    let sc=.4+t()*1.5;
    a.position.copy(e);
    a.rotation.set(t()*.6,t()*Math.PI*2,t()*.6);
    a.scale.set(sc,sc*(.6+t()*.7),sc);
    a.updateMatrix();
    r.setMatrixAt(l,a.matrix);
    o.setHSL(.11,.1+t()*.1,.8+t()*.15);
    r.setColorAt(l,o);
    l++;
  }
  let u=0,gc=i.count;
  for(c=0;u<gc&&c<24000;){
    c++;
    let e=dd(t,6,174);
    if(e.y<1.5||e.y>14||id(e.x,e.z)||Math.hypot(e.x-Hu.x,e.z-Hu.z)<17||Math.hypot(e.x-Wu.x,e.z-Wu.z)<11)continue;
    let sc=.6+t()*1.1;
    a.position.copy(e);
    a.rotation.set(0,t()*Math.PI*2,0);
    a.scale.set(sc,sc*(.7+t()*.8),sc);
    a.updateMatrix();
    i.setMatrixAt(u,a.matrix);
    o.setHSL(.25+t()*.08,.4+t()*.15,.58+t()*.22);
    i.setColorAt(u,o);
    u++;
  }
  let d=new Xi(_d(t),new J({vertexColors:!0,flatShading:!0,roughness:1,map:leaf}),low?420:620),f=0,sc=d.count;
  for(c=0;f<sc&&c<16000;){
    c++;
    let e=dd(t,6,172);
    if(e.y<1.4||e.y>15||id(e.x,e.z)||Math.hypot(e.x-Hu.x,e.z-Hu.z)<17||Math.hypot(e.x-Wu.x,e.z-Wu.z)<11)continue;
    let sz=.5+t()*1.1;
    a.position.copy(e);
    a.rotation.set(0,t()*Math.PI*2,0);
    a.scale.set(sz,sz*(.7+t()*.7),sz);
    a.updateMatrix();
    d.setMatrixAt(f,a.matrix);
    o.setHSL(.25+t()*.09,.25+t()*.2,.78+t()*.18);
    d.setColorAt(f,o);
    f++;
  }
  let m=0,pc=p.count;
  for(c=0;m<pc&&c<16000;){
    c++;
    let e=dd(t,6,150);
    if(e.y<1.42||e.y>2.6||ld(e.x,e.z)>.5||id(e.x,e.z)||Math.hypot(e.x-Hu.x,e.z-Hu.z)<20||Math.hypot(e.x,e.z-8)<15||Math.hypot(e.x-Wu.x,e.z-Wu.z)<12)continue;
    let sz=.55+t()*.75;
    a.position.copy(e);
    a.rotation.set((t()-.5)*.12,t()*Math.PI*2,(t()-.5)*.12);
    a.scale.set(sz,sz*(.85+t()*.45),sz);
    a.updateMatrix();
    p.setMatrixAt(m,a.matrix);
    o.setHSL(.24+t()*.08,.2+t()*.16,.86+t()*.14);
    p.setColorAt(m,o);
    m++;
  }
  let shN=low?70:160,sh=new Xi(new Fa(.14,0),new J({flatShading:!0,roughness:.82}),shN),shc=0;
  for(c=0;shc<shN&&c<24000;){
    c++;
    let e=dd(t,6,140);
    if(e.y<1.3||e.y>2.1||id(e.x,e.z)||Math.hypot(e.x-Hu.x,e.z-Hu.z)<21||Math.hypot(e.x,e.z-8)<16||Math.hypot(e.x-Wu.x,e.z-Wu.z)<13)continue;
    let sz=.5+t()*1.1;
    a.position.set(e.x,e.y+.02,e.z);
    a.rotation.set(t()*.5,t()*Math.PI*2,t()*.5);
    a.scale.set(sz,sz*(.28+t()*.25),sz*(.8+t()*.5));
    a.updateMatrix();
    sh.setMatrixAt(shc,a.matrix);
    let pal=[[.12,.35,.96],[.07,.3,.9],[.04,.35,.82],[.55,.05,.88],[.09,.15,.62]][Math.floor(t()*5)];
    o.setHSL(pal[0]+t()*.03,pal[1],pal[2]+t()*.08);
    sh.setColorAt(shc,o);
    shc++;
  }
  sh.count=shc;sh.receiveShadow=!0;
  e.add(n,r,i,p,d,sh);
  return {trees:n,rocks:r,grass:i,shrubs:d,palms:p};
}
function Td(e,t){let n=new Mn,r=Uu.clone();r.y=sd(r.x,r.z)-.2,n.position.copy(r);let i=new J({color:9145222,roughness:.9,flatShading:!0}),a=new pi({color:9433855,transparent:!0,opacity:.5,side:2,blending:2,depthWrite:!1}),o=new K(new Aa(15,15.6,.3,18),new J({color:0x9a988f,roughness:.95,flatShading:!0}));o.position.y=-.1,o.receiveShadow=!0,o.castShadow=!0,n.add(o);for(let e=0;e<9;e++){let r=e/9*Math.PI*2,o=3.4+t()*2.6,s=new K(new q(1.5,o,1),i);s.position.set(Math.cos(r)*12.2,.06+o/2,Math.sin(r)*12.2),s.rotation.y=-r+Math.PI/2,s.rotation.z=(t()-.5)*.12,s.castShadow=!0,s.receiveShadow=!0,n.add(s);let c=new K(new Ia(.5,1.6),a);c.position.set(Math.cos(r)*11.65,.06+o*.62,Math.sin(r)*11.65),c.rotation.y=-r+Math.PI/2,n.add(c)}let s=new K(new La(5.5,7.6,64),a.clone());s.rotation.x=-Math.PI/2,s.position.y=.08,n.add(s);let c=new K(new Aa(1.1,2.4,70,16,1,!0),new pi({color:0x9df4ff,transparent:!0,opacity:.1,side:2,blending:2,depthWrite:!1}));c.position.y=35,n.add(c);let l=[];for(let e=0;e<3;e++){let t=new K(new Fa(.55,0),new J({color:0xbdf6ff,emissive:5232879,emissiveIntensity:1.6,roughness:.2})),r=e/3*Math.PI*2+.5;t.position.set(Math.cos(r)*3.4,3.2+e*.7,Math.sin(r)*3.4),n.add(t),l.push(t)}let u=new $o(9431551,14,34,2);return u.position.set(0,4,0),n.add(u),e.add(n),{group:n,ring:s.material,beacon:c.material,crystals:l,light:u}}function Ed(e,t){let n=(e={})=>new J({vertexColors:!0,flatShading:!0,roughness:.95,...e}),r=new jn,i=new G,a=hd(4997692),o=[{name:`rocks`,geo:a,mat:n(),count:90,radius:[22,68],accept:(e,t,n)=>n>.6,size:()=>.6+t()*2.4,squash:[.6,1.4],lean:.35,shade:()=>i.setHSL(.06,.05+t()*.1,.28+t()*.24)},{name:`summitRocks`,geo:a,mat:n(),count:16,radius:[7,26],accept:(e,t,n)=>n>3,size:()=>.5+t()*1.3,squash:[.6,1.3],lean:.35,shade:()=>i.setHSL(.06,.05+t()*.1,.28+t()*.24)},{name:`trees`,geo:md(),mat:n({roughness:.9}),count:46,radius:[14,66],accept:(e,t,n)=>n>3.4&&n<14&&ld(e,t)<.85,size:()=>.6+t()*.75,squash:[.85,1.25],lean:.04,shade:()=>i.setHSL(.25+t()*.06,.35,.42+t()*.18)},{name:`deadTrees`,geo:gd(),mat:n(),count:34,radius:[12,52],accept:(e,t,n)=>n>6&&n<27&&ld(e,t)<1.05,size:()=>.55+t()*.7,squash:[.8,1.3],lean:.08,shade:()=>i.setHSL(.07,.12,.4+t()*.2)},{name:`shrubs`,geo:_d(t),mat:n({roughness:1}),count:210,radius:[9,66],accept:(e,t,n)=>n>2.6&&n<22&&ld(e,t)<1.1,size:()=>.6+t(),squash:[.7,1.4],lean:0,shade:()=>i.setHSL(.08+t()*.05,.45,.4+t()*.2),shadow:!1},{name:`chips`,geo:hd(9062956),mat:n({roughness:.7,emissive:0xff5a1a,emissiveIntensity:.55}),count:22,radius:[4,20],accept:(e,t,n)=>n>21,size:()=>.35+t()*.6,squash:[.5,1.1],lean:.4,shadow:!1}],s={};for(let n of o){let i=new Xi(n.geo,n.mat,n.count);i.castShadow=n.shadow!==!1,i.receiveShadow=!0;let[a,o]=n.radius,c=0;for(let e=0;c<n.count&&e<n.count*30;e++){let e=t()*Math.PI*2,s=a+t()*(o-a),l=Yu.x+Math.cos(e)*s,u=Yu.z+Math.sin(e)*s,d=sd(l,u);if(!n.accept(l,u,d))continue;let f=n.size();r.position.set(l,d,u),r.rotation.set((t()-.5)*2*n.lean,t()*Math.PI*2,(t()-.5)*2*n.lean),r.scale.set(f,f*(n.squash[0]+t()*(n.squash[1]-n.squash[0])),f),r.updateMatrix(),i.setMatrixAt(c,r.matrix),n.shade&&i.setColorAt(c,n.shade()),c++}i.count=c,s[n.name]=i,e.add(i)}return s}function Dd(e,t){let n=new Mn;n.position.set(Yu.x,sd(Yu.x,Yu.z),Yu.z);let r=new K(new ka(4.9,24),new pi({color:0xff8a34}));r.rotation.x=-Math.PI/2,r.position.y=.08,n.add(r);let i=new K(new La(4.9,5.5,28),new pi({color:0xff5a1a,transparent:!0,opacity:.35,side:2,blending:2,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.12,n.add(i);let a=new $o(0xff6a2a,24,90,2);a.position.y=6,n.add(a);let o=[];for(let e=0;e<9;e++){let e=new J({color:9077372,roughness:1,flatShading:!0,transparent:!0,opacity:.35,depthWrite:!1}),r=new K(new Pa(3.2,0),e);n.add(r),o.push({mesh:r,mat:e,offset:t(),drift:t()*Math.PI*2})}return e.add(n),{group:n,crater:r,glow:i,light:a,puffs:o}}function Od(e){let t=new Mn,n=ud();t.position.copy(n);let r=new K(new ja(2.1,2.2,4),new J({color:0xd8743f,roughness:.85,flatShading:!0}));r.rotation.y=Math.PI/4,r.position.set(-4.5,1.1,1.5),r.castShadow=!0,t.add(r);let i=new J({color:7623215,roughness:1,flatShading:!0});for(let e=0;e<3;e++){let n=new K(new Aa(.16,.18,1.5,6),i);n.rotation.z=Math.PI/2,n.rotation.y=e/3*Math.PI,n.position.set(0,.16,0),n.castShadow=!0,t.add(n)}let a=new K(new ja(.45,1,6),new pi({color:0xffb347,transparent:!0,opacity:.9}));a.position.y=.7,t.add(a);let o=new $o(0xffa75c,9,20,2);return o.position.y=1.2,t.add(o),e.add(t),{group:t,flame:a,fire:o}}function kd(e){let t=new Mn,n=new H(-72,30,92);t.position.copy(n),t.rotation.y=.7;let r=document.createElement(`canvas`);r.width=1024,r.height=512;let i=r.getContext(`2d`);i.fillStyle=`#f3e6c8`,i.fillRect(0,0,1024,512),i.fillStyle=`#e0623c`,i.fillRect(180,0,70,512),i.fillRect(620,0,70,512),i.fillStyle=`#3f7f74`,i.fillRect(860,0,44,512),i.fillStyle=`#f3e6c8`,i.fillRect(400,0,14,512);let a=new Ta(r);a.colorSpace=Ue;let o=new K(new Ra(10,28,18),new J({map:a,roughness:.82,flatShading:!1}));o.scale.set(1.95,.62,.72),o.castShadow=!0,t.add(o);let s=new J({color:0x9a6a3c,roughness:.85,flatShading:!0}),c=new J({color:6176546,roughness:.9,flatShading:!0}),l=new J({color:0xf6f2e6,roughness:.8,flatShading:!0}),u=new J({color:7305856,roughness:.45,metalness:.5,flatShading:!0}),d=new J({color:0xffd9a0,emissive:0xffa94d,emissiveIntensity:1.2,roughness:.3}),f=new K(new q(12,3.4,5.2),s);f.position.y=-9.4,f.castShadow=!0,t.add(f);let p=new K(new q(12.6,.5,5.6),c);p.position.y=-11.2,t.add(p);let m=new K(new q(13.4,.35,6.2),l);m.position.y=-7.6,t.add(m);for(let e of[-1,1]){let n=new K(new Aa(.08,.08,13.4,6),c);n.rotation.z=Math.PI/2,n.position.set(0,-6.7,e*3),t.add(n);for(let n=-3;n<=3;n++){let r=new K(new Aa(.06,.06,.95,6),c);r.position.set(n*1.9,-7.15,e*3),t.add(r)}}for(let e=-2;e<=2;e++){let n=new K(new Ia(1.15,1),d);n.position.set(e*2.15,-9.2,2.62),t.add(n)}let h=new K(new q(4.2,2.2,4.6),l);h.position.set(4.6,-6.2,0),h.castShadow=!0,t.add(h);let g=new K(new q(4.8,.3,5.1),c);g.position.set(4.6,-5.05,0),t.add(g);let _=new K(new Ia(3.2,1.2),d);_.position.set(6.72,-6.2,0),_.rotation.y=Math.PI/2,t.add(_);let v=[];for(let e of[-1,1]){let n=new K(new q(.35,.35,3.2),u);n.position.set(-3.2,-8.4,e*3.6),t.add(n);let r=new Mn;r.position.set(-3.2,-8.4,e*5.3),t.add(r);for(let e=0;e<3;e++){let t=new K(new q(.16,2.5,.42),l);t.rotation.z=e/3*Math.PI*2,t.position.y=0,r.add(t)}v.push(r)}let y=new Mn;y.position.x=-16.5,t.add(y);for(let e=0;e<4;e++){let t=new K(new q(5.2,3,.25),e%2?l:u);t.rotation.x=e/4*Math.PI*2,t.position.y=0,y.add(t)}let b=new J({color:3879208,roughness:1});for(let e of[-4.2,4.2])for(let n of[-2.1,2.1]){let r=new K(new Aa(.04,.04,2.6,4),b);r.position.set(e,-5.8,n),r.rotation.z=e>0?-.35:.35,t.add(r)}let x=document.createElement(`canvas`);x.width=1024,x.height=220;let S=x.getContext(`2d`);S.fillStyle=`#2b3440`,S.fillRect(0,0,1024,220),S.strokeStyle=`#ffcb6b`,S.lineWidth=12,S.strokeRect(8,8,1008,204),S.fillStyle=`#ffe9c2`,S.font=`bold 92px Outfit, system-ui, sans-serif`,S.textAlign=`center`,S.fillText(`BRAVE OLIVINE`,512,118),S.fillStyle=`#9fd8ff`,S.font=`600 44px Outfit, system-ui, sans-serif`,S.fillText(`RISING VOLT TACKLERS`,512,176);let C=new Ta(x);C.colorSpace=Ue;let w=new K(new Ia(7.6,1.6),new J({map:C,roughness:.75}));w.position.set(0,-11.9,0),w.rotation.y=.6,t.add(w);let T=new $o(0xffc37a,10,46,2);return T.position.set(0,-8,3.2),t.add(T),t.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),e.add(t),{group:t,props:v,home:n,time:0}}function Ad(){let e=pd(fd(new Aa(.14,.24,1.4,5)),7031344);e.translate(0,.7,0);let t=[e];for(let[e,n,r]of[[1.9,2.2,1.7],[3,1.6,1.4],[4,1.05,1]]){let i=fd(new ja(n,r,6));i.translate(0,e,0),t.push(pd(i,0xdfeaf0))}return zu(t,!1)}function jd(){let e=pd(fd(new Aa(.16,.3,3.8,6)),0x9a7448);e.translate(0,1.9,0);let t=[e];for(let e=0;e<7;e++){let n=e/7*Math.PI*2,r=fd(new ja(.5,3.2,3));r.scale(.35,1,1.1),r.rotateZ(Math.PI*.42),r.rotateY(n),r.translate(Math.sin(n)*1.2,3.7,Math.cos(n)*1.2),t.push(pd(r,e%2?5217094:4164154))}return zu(t,!1)}function Md(){let e=[],t=pd(fd(new Aa(.42,.52,3.6,7)),5214026);t.translate(0,1.8,0),e.push(t);for(let t of[-1,1]){let n=pd(fd(new Aa(.22,.26,1.5,6)),4685634);n.rotateZ(Math.PI/2),n.translate(t*.95,1.95+(t<0?.55:0),0),e.push(n);let r=pd(fd(new Aa(.22,.24,1.3,6)),4685634);r.translate(t*1.65,2.55+(t<0?.55:0),0),e.push(r)}return zu(e,!1)}function Nd(e,t){let n=new Mn,r=(e,t={})=>new J({color:e,roughness:.85,flatShading:!0,...t}),i=r(0xb9b3a4,{roughness:.92}),a=r(0xd9a878,{roughness:.95}),o=r(7305856,{metalness:.35,roughness:.55}),s=r(0xe0c9a0),c=r(0xf1f2ef),l=r(0x9fd8ff,{emissive:3112872,emissiveIntensity:.6,roughness:.25,metalness:.4}),u=r(9062970,{roughness:.9}),d=r(4161456),f=r(0xf4f8fb,{roughness:1}),p=r(8018490,{roughness:.95}),m=r(4161338,{roughness:.95}),h=r(7313983,{roughness:.95}),g=r(4171984,{roughness:.25,metalness:.3,transparent:!0,opacity:.85}),_=r(0xffd9a0,{emissive:0xffa94d,emissiveIntensity:.9,roughness:.4}),v=jd(),y=new J({vertexColors:!0,flatShading:!0,roughness:.95}),b=new J({vertexColors:!0,flatShading:!0,roughness:.9}),x=new J({vertexColors:!0,flatShading:!0,roughness:.95}),S=new J({vertexColors:!0,flatShading:!0,roughness:1}),C=(e,t,r,i=0)=>(e.position.set(t,sd(t,r)+i,r),e.castShadow=!0,e.receiveShadow=!0,n.add(e),e),w=(e,r,i,a,o={})=>{let s=new Xi(e,r,i);s.castShadow=o.shadow!==!1,s.receiveShadow=!0;let c=new jn,l=new G,u=o.minR??6,d=o.maxR??a.outer-10,f=0;for(let e=0;f<i&&e<i*30;e++){let e=t()*Math.PI*2,n=u+t()*(d-u),r=a.x+Math.cos(e)*n,i=a.z+Math.sin(e)*n,p=sd(r,i);if(!cd(r,i,1.4)||p<1.2||ld(r,i)>(o.maxSlope??.6)||o.skip&&o.skip(r,i))continue;let m=(o.size??1)*(.7+t()*.6);c.position.set(r,p,i),c.rotation.set(0,t()*Math.PI*2,0),c.scale.set(m,m*(o.sy??1),m),c.updateMatrix(),s.setMatrixAt(f,c.matrix),o.color&&s.setColorAt(f,o.color(l)),f++}return s.count=f,n.add(s),s},T=Zu.city;for(let[e,n,r,i]of[[-18,-12,8,8],[-6,-13,9,10],[6,-13,8,7],[18,-12,7,9],[-18,12,8,9],[-6,13,9,7],[6,13,8,11],[18,12,7,8]]){C(new K(new q(r,i,6),t()>.5?s:c),T.x+e,T.z+n,i/2);let a=n<0?3.2:-3.2;C(new K(new q(r*.9,.3,2.6),t()>.5?u:o),T.x+e,T.z+n+a,2.6);for(let t=1;t<=3;t++)C(new K(new q(r*.8,.75,.3),l),T.x+e,T.z+n+a*.98,i*t/4+.8);C(new K(new q(r*.6,2.2,.25),t()>.5?u:o),T.x+e,T.z+n+a*1,1.5),C(new K(new q(r*.7,.5,.3),_),T.x+e,T.z+n+a*1.02,3.4)}C(new K(new q(44,.12,12),i),T.x,T.z,.06),C(new K(new Aa(3.2,4.2,5,12),c),T.x,T.z,2.5),C(new K(new Aa(1.9,3,24,10),l),T.x,T.z,16);for(let e of[10,16,22]){let t=new K(new za(2.5,.16,6,14),c);t.rotation.x=Math.PI/2,C(t,T.x,T.z,e)}C(new K(new ja(1.6,7,6),c),T.x,T.z,31);for(let[e,t]of[[-22,0],[22,0],[0,-22],[0,22]])C(new K(new Aa(.16,.16,4.4,5),o),T.x+e,T.z+t,2.2),C(new K(new Ra(.42,8,6),_),T.x+e,T.z+t,4.6);w(md(),b,40,T,{minR:26,maxR:T.outer-12,size:1.05,color:e=>e.setHSL(.27+t()*.05,.5,.5+t()*.15)}),w(_d(t),S,70,T,{minR:25,maxR:T.outer-10,shadow:!1,color:e=>e.setHSL(.26+t()*.06,.45,.4+t()*.18)});let E=Zu.forest,D=new Xi(md(),b,420);D.castShadow=!0,D.receiveShadow=!0;let O=new jn,ee=new G,k=0;for(let e=0;k<420&&e<8e3;e++){let e=t()*Math.PI*2,n=7+t()*(E.outer-12),r=E.x+Math.cos(e)*n,i=E.z+Math.sin(e)*n;if(!cd(r,i,1.6)||ld(r,i)>.55||Math.hypot(r-E.x,i-E.z)<9||Math.hypot(r-(E.x+15),i-(E.z+4))<9)continue;let a=.7+t()*.8;O.position.set(r,sd(r,i),i),O.rotation.set((t()-.5)*.08,t()*Math.PI*2,(t()-.5)*.08),O.scale.set(a,a*(.9+t()*.5),a),O.updateMatrix(),D.setMatrixAt(k,O.matrix),ee.setHSL(.27+t()*.05,.4,.55+t()*.2),D.setColorAt(k,ee),k++}D.count=k,n.add(D),w(_d(t),S,900,E,{minR:5,maxR:E.outer-6,maxSlope:.7,size:.95,shadow:!1,color:e=>e.setHSL(.26+t()*.08,.5,.32+t()*.2)}),w(vd(t),S,1600,E,{minR:4,maxR:E.outer-5,maxSlope:.7,size:1.1,shadow:!1,color:e=>e.setHSL(.27+t()*.07,.55,.45+t()*.2)}),C(new K(new Aa(1.5,3,17,8),p),E.x,E.z,8.5);for(let e=0;e<5;e++){let t=e/5*Math.PI*2,n=new K(new Aa(.6,1.4,7,5),p);n.rotation.z=.7,n.rotation.y=t,C(n,E.x+Math.sin(t)*2.2,E.z+Math.cos(t)*2.2,1.4)}for(let e=0;e<9;e++){let n=e/9*Math.PI*2,r=e===0?0:6+t()*2.4;C(new K(new Pa(5.4+t()*2.6,0),e%2?h:m),E.x+Math.sin(n)*r,E.z+Math.cos(n)*r,17+t()*4)}for(let e=0;e<8;e++){let t=e/8*Math.PI*2+.3;C(new K(new q(.35,3.4,.35),m),E.x+Math.sin(t)*6.5,E.z+Math.cos(t)*6.5,14.5)}let te={x:E.x+15,z:E.z+4};C(new K(new q(10,.6,8),i),te.x,te.z,.3);for(let e of[-1,1])C(new K(new q(1.3,5.4,1.3),i),te.x+e*2.6,te.z,2.7),C(new K(new q(.4,3.6,.35),m),te.x+e*2.6,te.z+.75,2.4);C(new K(new q(6.4,1.1,1.5),i),te.x,te.z,5.9),C(new K(new q(4.2,4.4,.4),p),te.x,te.z,2.2),C(new K(new q(4.6,.4,4.4),i),te.x,te.z,.8);let ne=Zu.snow,re=new Xi(Ad(),x,320);re.castShadow=!0;let A=0;for(let e=0;A<320&&e<7e3;e++){let e=t()*Math.PI*2,n=5+t()*(ne.outer-12),r=ne.x+Math.cos(e)*n,i=ne.z+Math.sin(e)*n;if(!cd(r,i,1.6)||ld(r,i)>.6)continue;let a=.9+t()*.9;O.position.set(r,sd(r,i),i),O.rotation.set(0,t()*Math.PI*2,0),O.scale.setScalar(a),O.updateMatrix(),re.setMatrixAt(A,O.matrix),A++}re.count=A,n.add(re),w(hd(0xb9c4cb),S,90,ne,{minR:8,maxR:ne.outer-12,maxSlope:.9,size:1.1,color:e=>e.setHSL(.56,.12,.55+t()*.25)});for(let e=0;e<7;e++){let n=e/7*Math.PI*2+.4,r=30+t()*6,i=ne.x+Math.cos(n)*r,a=ne.z+Math.sin(n)*r,o=Math.atan2(ne.x-i,ne.z-a),c=new K(new q(7.2,4.2,6),s);c.rotation.y=o,C(c,i,a,2.1);let l=new K(new ja(6,3.4,4),f);l.rotation.y=Math.PI/4+o,C(l,i,a,5.9);let u=new K(new q(7.4,.3,.3),p);u.rotation.y=o,C(u,i+Math.sin(o)*3.05,a+Math.cos(o)*3.05,3.8);for(let e of[-1.5,1.5]){let t=new K(new q(1.4,1.4,.15),_);t.rotation.y=o,C(t,i+Math.sin(o)*3.05+Math.cos(o)*e,a+Math.cos(o)*3.05-Math.sin(o)*e,2.2)}}let j=Zu.desert,M=(e,t,n)=>{for(let r of[-1,1])C(new K(new q(1.5,5.4,1.5),a),e+Math.cos(n)*r*2.5,t-Math.sin(n)*r*2.5,2.7);let r=new K(new za(2.5,.5,6,12,Math.PI),a);r.rotation.y=n,C(r,e,t,5.4)};M(j.x-6,j.z-4,0),M(j.x+8,j.z+5,Math.PI/2);let ie=new K(new Aa(.7,.8,5,7),a);ie.rotation.z=Math.PI/2,ie.rotation.y=.5,C(ie,j.x-2,j.z+7,.7);let ae={x:j.x+13,z:j.z-9};C(new K(new Aa(9,9.3,.3,22),g),ae.x,ae.z,.2),w(v,y,26,j,{minR:2,maxR:j.outer-8,skip:(e,t)=>Math.hypot(e-ae.x,t-ae.z)>26,size:1}),w(Md(),S,110,j,{minR:8,maxR:j.outer-10,size:1,color:e=>e.setHSL(.28+t()*.06,.35,.45+t()*.2)}),w(_d(t),S,220,j,{minR:6,maxR:j.outer-8,shadow:!1,size:.9,color:e=>e.setHSL(.13+t()*.05,.4,.45+t()*.2)}),w(hd(0xc9a878),S,120,j,{minR:8,maxR:j.outer-10,maxSlope:.8,size:1.1,color:e=>e.setHSL(.1,.32,.55+t()*.2)});let N=Zu.research;C(new K(new q(28,1.2,18),c),N.x,N.z,.6),C(new K(new q(18,9,12),c),N.x,N.z,5.7),C(new K(new q(14,.8,9),l),N.x,N.z,10.5);for(let e of[3,5.6,8.2])C(new K(new q(16,1.1,.3),l),N.x,N.z+6.1,e);C(new K(new ja(1.6,3,4),l),N.x,N.z,12.3);let oe=new K(new Aa(11,11,4.6,18,1,!0,0,Math.PI*.7),c);oe.rotation.y=Math.PI*.2,C(oe,N.x+4,N.z-8,2.3),C(new K(new Aa(5,5,.4,20),o),N.x+17,N.z+3,.8);let se=new K(new za(4.2,.18,6,20),c);se.rotation.x=Math.PI/2,C(se,N.x+17,N.z+3,1.1),C(new K(new q(.4,2.4,.25),c),N.x+15.8,N.z+3,1.4),C(new K(new q(.4,2.4,.25),c),N.x+18.2,N.z+3,1.4),C(new K(new q(2.8,.35,.25),c),N.x+17,N.z+3,1.7),C(new K(new q(8,.5,5),g),N.x-15,N.z-2,.9);for(let[e,t]of[[-11,9],[13,-9]])C(new K(new Aa(.25,.35,13,6),o),N.x+e,N.z+t,6.5),C(new K(new Ra(.35,6,5),_),N.x+e,N.z+t,13.2);w(v,y,16,N,{minR:30,maxR:N.outer-10,size:.95}),w(md(),b,30,N,{minR:32,maxR:N.outer-8,size:1,color:e=>e.setHSL(.27+t()*.05,.45,.5+t()*.18)});let ce=Zu.islet;C(new K(new q(13,5,9),c),ce.x,ce.z,2.5),C(new K(new q(9,3.4,7),c),ce.x-2,ce.z-1.5,6.4);for(let[e,t]of[[-6,1],[6,-2]])C(new K(new Ra(2.2,12,8,0,Math.PI*2,0,Math.PI*.5),d),ce.x+e,ce.z+t,7.8);C(new K(new q(14,.4,10),c),ce.x+1,ce.z+7,.6),C(new K(new q(6,.5,4),g),ce.x+2,ce.z+7,.9),C(new K(new q(13.4,.35,2.2),d),ce.x,ce.z+4.9,3.3),w(v,y,18,ce,{minR:10,maxR:ce.outer-8,size:.9}),w(_d(t),S,40,ce,{minR:8,maxR:ce.outer-6,shadow:!1,color:e=>e.setHSL(.26+t()*.06,.5,.4+t()*.2)});for(let[e,t]of[[-4,8],[7,9]])C(new K(new Aa(.12,.12,2.6,5),c),ce.x+e,ce.z+t,1.3),C(new K(new ja(1.8,.7,8),d),ce.x+e,ce.z+t,2.8);try{hzMergeStatic(n);}catch(err){}return e.add(n),n}function Pd(e,t){let n=new J({color:8232367,roughness:1,flatShading:!0});for(let r=0;r<7;r++){let i=r/7*Math.PI*2+t()*.6,a=700+t()*120,o=30+t()*26,s=new K(new ja(o*1.3,o,7),n);s.position.set(Math.cos(i)*a,-o*.45,Math.sin(i)*a),s.rotation.y=t()*Math.PI,e.add(s)}}function Fd(e,t){let n=new Float32Array(1260),r=[];for(let e=0;e<420;e++){let i={x:(t()-.5)*90,y:t()*14+.6,z:(t()-.5)*90,phase:t()*Math.PI*2,speed:.2+t()*.5};r.push(i),n[e*3]=i.x,n[e*3+1]=i.y,n[e*3+2]=i.z}let i=new Fr;i.setAttribute(`position`,new br(n,3));let a=new Sa(i,new _a({color:0xfff2c2,size:.16,transparent:!0,opacity:.75,depthWrite:!1,blending:2,sizeAttenuation:!0}));return a.frustumCulled=!1,e.add(a),{points:a,seeds:r,geo:i}}function Id(e){let mS=/WhatsApp|FBAN|FBAV|Instagram|Line\//i.test(navigator.userAgent||``)?512:(window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches||Math.min(window.innerWidth||1024,window.innerHeight||768)<760)?1024:2048,t=Gu(20261206),n=new Lo(0xc9e8ff,8160594,1.15);e.add(n);let r=new rs(0xffe6c4,.25);e.add(r);let i=new H(.62,.5,.5).normalize(),a=new ns(0xffe2b0,3.1);a.position.copy(i).multiplyScalar(90),a.castShadow=!0,a.shadow.mapSize.set(mS,mS),a.shadow.camera.near=1,a.shadow.camera.far=260,a.shadow.camera.left=-55,a.shadow.camera.right=55,a.shadow.camera.top=55,a.shadow.camera.bottom=-55,a.shadow.bias=-6e-4,a.shadow.normalBias=.04,e.add(a),e.add(a.target),e.fog=new Bn(0xd6e7ee,.0019),yd(e);let o=bd(e);xd(e,i),Sd(e,i);let s=Cd(e,t),c=wd(e,t);Sh._veg=c;let l=Td(e,t),u=Dd(e,t),d=Ed(e,t);Nd(e,t);let f=Od(e),p=kd(e);Pd(e,t);dockDeck=buildDock(e);let m=Fd(e,t),h=new H;function g(e,t,n){let r=o.geo.attributes.position,c=r.array;for(let e=0;e<r.count;e++){let n=o.base[e*3],r=o.base[e*3+2];c[e*3+1]=Math.sin(n*.12+t*.9)*.16+Math.cos(r*.16+t*.7)*.12}r.needsUpdate=!0;for(let t=0;t<s.clouds.length;t++){let n=s.clouds[t];n.x+=n.drift*e*2.2,n.x>430&&(n.x=-430),s.dummy.position.set(n.x,n.y,n.z),s.dummy.scale.set(n.sx,n.sy,n.sz),s.dummy.rotation.y+=e*.02,s.dummy.updateMatrix(),s.mesh.setMatrixAt(t,s.dummy.matrix)}s.mesh.instanceMatrix.needsUpdate=!0,l.ring.opacity=.32+Math.sin(t*1.6)*.16,l.light.intensity=11+Math.sin(t*2.1)*4,l.crystals.forEach((n,r)=>{n.rotation.y+=e*.6,n.position.y=3.2+r*.7+Math.sin(t*1.4+r)*.25}),f.fire.intensity=8+Math.sin(t*13)*2+Math.sin(t*7.3)*1.4,f.flame.scale.setScalar(.9+Math.sin(t*11)*.12),u.light.intensity=20+Math.sin(t*2.6)*5,u.glow.material.opacity=.4+Math.sin(t*1.9)*.14;for(let e of u.puffs){let n=(t*.16+e.offset)%1;e.mesh.position.set(Math.cos(e.drift)*n*7,3+n*40,Math.sin(e.drift)*n*7),e.mesh.scale.setScalar(.7+n*2.8),e.mat.opacity=.36*(1-n)}p.group.position.y=p.home.y+Math.sin(t*.55)*.7,p.group.rotation.z=Math.sin(t*.4)*.02;for(let t of p.props)t.rotation.z+=e*14;a.target.position.copy(n),a.position.copy(n).add(h.copy(i).multiplyScalar(90));let d=m.geo.attributes.position.array;for(let t=0;t<m.seeds.length;t++){let r=m.seeds[t];r.phase+=e*r.speed;let i=r.x+Math.sin(r.phase)*2.2,a=r.z+Math.cos(r.phase*.8)*2.2,o=i-n.x,s=a-n.z;o>45&&(r.x-=90),o<-45&&(r.x+=90),s>45&&(r.z-=90),s<-45&&(r.z+=90),d[t*3]=r.x+Math.sin(r.phase)*2.2,d[t*3+1]=sd(d[t*3],d[t*3+2])+.8+(r.y+r.phase*.2)%8,d[t*3+2]=r.z+Math.cos(r.phase*.8)*2.2}m.geo.attributes.position.needsUpdate=!0}return{update:g,sun:a,hemi:n,props:c,shrine:l,volcano:u,volcanoProps:d,camp:f,airship:p,hemiLight:n}}function Ld(e,t={}){return new J({color:e,roughness:.82,metalness:0,flatShading:!0,...t})}function Z(e,t,n,r){let i=new K(new q(e,t,n),r);return i.castShadow=!0,i.receiveShadow=!0,i}function Rd(e,t,n=12){let r=new K(new Ra(e,n,Math.max(6,Math.floor(n*.75))),t);return r.castShadow=!0,r.receiveShadow=!0,r}function zd(e,t,n,r,i=8){let a=new K(new Aa(e,t,n,i),r);return a.castShadow=!0,a.receiveShadow=!0,a}function Q(e,t,n=0,r=0,i=0){return t.position.set(n,r,i),e.add(t),t}var Bd={hero:{height:1.86,skin:`#f0c39b`,hair:`#33241a`,top:`#e0523f`,shirt:`#1f2b3b`,pants:`#3a4a63`,shoe:`#20252c`,accent:`#f6f2e6`,hat:`cap`,hatColor:`#e0523f`,outfit:`jacket`,backpack:!0,gloves:!0,glovesColor:`#20252c`},friede:{height:1.8,skin:`#f0c39f`,hair:`#2fae4e`,top:`#25262c`,shirt:`#2fa34c`,pants:`#5c616b`,shoe:`#2a2b31`,accent:`#e0622c`,outfit:`jacket`,hzKey:`friede`},liko:{height:1.62,skin:`#f8d5b8`,hair:`#1f2a45`,top:`#33a6ad`,shirt:`#f7f4ee`,pants:`#242d44`,shoe:`#f6f4ef`,accent:`#f3c02f`,outfit:`jacket`,pendant:!0,likoModel:!0},roy:{height:1.66,skin:`#c98a5e`,hair:`#1c1b22`,top:`#3c2c25`,shirt:`#f6f2e8`,pants:`#d94a3b`,shoe:`#1b1b20`,accent:`#edc75c`,outfit:`tee`,shorts:!0,hzKey:`roy`,mmd:`roy`},orla:{height:1.74,skin:`#a8724e`,hair:`#b9783a`,top:`#23232b`,shirt:`#f2c230`,pants:`#e07a2a`,shoe:`#1e3a3c`,accent:`#2e9a8f`,outfit:`overalls`,hzKey:`orla`},mollie:{height:1.72,skin:`#f6cdb0`,hair:`#f08aa8`,top:`#c94a52`,shirt:`#f6d7de`,pants:`#6e6870`,shoe:`#a83a5a`,accent:`#f7b3c6`,outfit:`coat`,hairLong:!0,hzKey:`mollie`},murdock:{height:1.95,skin:`#855a3e`,hair:`#1d1a1c`,top:`#f1e6c8`,shirt:`#c93a2e`,pants:`#f2f0ea`,shoe:`#d9c07a`,accent:`#3a6fc4`,outfit:`overalls`,hzKey:`murdock`},dot:{height:1.55,skin:`#f4cfb4`,hair:`#5b3f8c`,top:`#b6a2e2`,shirt:`#33264f`,pants:`#5da56e`,shoe:`#f2e6c8`,accent:`#e86aa8`,outfit:`jacket`,hzKey:`dot`},ludlow:{height:1.62,skin:`#e8c3a0`,hair:`#ecebe6`,top:`#26364a`,shirt:`#efe6cf`,pants:`#5a4a3a`,shoe:`#3a2a1e`,accent:`#d9b04a`,outfit:`coat`,hzKey:`ludlow`}};try{let c=JSON.parse(localStorage.getItem(`horizon-custom-character-v1`)||`null`),s=c&&c.style;if(s&&typeof s===`object`){let o=Object.assign({},Bd.hero),hx=/^#[0-9a-f]{6}$/i,cl=[`skin`,`hair`,`top`,`shirt`,`pants`,`shoe`,`accent`,`hatColor`,`packColor`,`glovesColor`],fl=[`hairLong`,`glasses`,`backpack`,`gloves`,`pendant`,`shorts`,`belt`,`satchel`,`sash`];for(let k of cl)hx.test(String(s[k]||``))&&(o[k]=s[k]);[`jacket`,`tee`,`vest`,`coat`,`overalls`,`robe`,`hoodie`].includes(s.outfit)&&(o.outfit=s.outfit);let ha=s.hat;if(ha===`none`)delete o.hat;else[`cap`,`brim`,`bucket`,`straw`,`headband`,`beanie`].includes(ha)&&(o.hat=ha);for(let k of fl)typeof s[k]===`boolean`&&(o[k]=s[k]);let ht=Number(s.height);Number.isFinite(ht)&&(o.height=Math.min(2.05,Math.max(1.55,ht)));Bd.custom=o}else Bd.custom=Bd.hero}catch(e){Bd.custom=Bd.hero};function Vd(e,t,n){let r=Ld(t.pants),i=Ld(t.skin),a=Ld(t.shoe),o=new Mn;o.position.set(n*.155,-.05,0),e.add(o),Q(o,Z(.2,.44,.22,r),0,-.22,0);let s=new Mn;return s.position.y=-.44,o.add(s),Q(s,Z(.18,.42,.2,t.shorts?i:r),0,-.21,0),t.shorts&&Q(s,Z(.185,.1,.205,Ld(t.accent)),0,-.02,0),Q(s,Z(.22,.12,.34,a),0,-.42,.07),{thigh:o,knee:s}}function Hd(e,t,n){let r=Ld(t.top),i=Ld(t.skin),a=Ld(t.glovesColor||t.shoe),o=t.outfit===`tee`,s=new Mn;s.position.set(n*.33,.5,0),e.add(s),Q(s,Z(.16,.32,.18,r),0,-.16,0);let c=new Mn;return c.position.y=-.32,s.add(c),Q(c,Z(.135,.3,.15,o?i:r),0,-.15,0),Q(c,Z(.145,.075,.16,Ld(o?t.top:t.accent)),0,-.03,0),Q(c,Rd(t.gloves?.085:.075,t.gloves?a:i,10),0,-.32,0),{shoulder:s,elbow:c}}var Ud=null;function Wd(){if(Ud)return Ud;let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=58.88;return t.save(),t.beginPath(),t.arc(64,64,n,0,Math.PI*2),t.clip(),t.fillStyle=`#f4f1e6`,t.fillRect(0,0,128,128),t.fillStyle=`#e0523f`,t.fillRect(0,0,128,64),t.fillStyle=`#22252b`,t.fillRect(0,64-n*.11,128,n*.22),t.restore(),t.beginPath(),t.arc(64,64,n*.34,0,Math.PI*2),t.fillStyle=`#22252b`,t.fill(),t.beginPath(),t.arc(64,64,n*.23,0,Math.PI*2),t.fillStyle=`#f4f1e6`,t.fill(),t.beginPath(),t.arc(64,64,n-n*.05,0,Math.PI*2),t.strokeStyle=`#22252b`,t.lineWidth=n*.1,t.stroke(),Ud=new Ta(e),Ud.colorSpace=Ue,Ud.anisotropy=4,Ud}function Gd(e,t){let n=Ld(t.hatColor);if(t.hat===`cap`){let r=new K(new Ra(.25,16,10,0,Math.PI*2,0,Math.PI*.5),n);r.castShadow=!0,Q(e,r,0,.3,0),Q(e,Z(.4,.05,.26,n),0,.29,.2);let i=new K(new Aa(.088,.088,.02,18),Ld(t.accent));i.rotation.x=Math.PI/2,Q(e,i,0,.35,.238),Q(e,new K(new ka(.062,24),new J({map:Wd(),roughness:.75,metalness:0})),0,.35,.2495),Q(e,Rd(.035,Ld(t.accent),8),0,.42,0);return}if(t.hat===`brim`){Q(e,zd(.42,.46,.05,n,14),0,.25,0),Q(e,zd(.2,.24,.16,n,12),0,.34,0),Q(e,zd(.245,.245,.04,Ld(t.accent),12),0,.28,0);return}if(t.hat===`bucket`){Q(e,zd(.3,.36,.18,n,14),0,.33,0),Q(e,zd(.42,.42,.04,n,14),0,.25,0);return}if(t.hat===`straw`){Q(e,zd(.46,.5,.05,n,16),0,.25,0),Q(e,zd(.2,.27,.15,n,12),0,.33,0),Q(e,zd(.275,.275,.05,Ld(t.accent),12),0,.28,0);return}if(t.hat===`headband`){let t=new K(new za(.24,.035,6,16),n);t.rotation.x=Math.PI/2,Q(e,t,0,.26,0),Q(e,Z(.08,.2,.04,n),.18,.16,-.13),Q(e,Z(.07,.15,.035,n),.26,.1,-.17);return}if(t.hat===`beanie`){let t=new K(new Ra(.27,16,10,0,Math.PI*2,0,Math.PI*.45),n);t.castShadow=!0,Q(e,t,0,.21,.02),Q(e,zd(.27,.27,.07,n,16),0,.30,.02);return}let r=new K(new Ra(.31,14,10,0,Math.PI*2,0,Math.PI*.68),n);r.castShadow=!0,Q(e,r,0,.17,-.06),Q(e,Z(.3,.24,.16,n),0,-.06,-.26)}function Kd(e){
  var skin=hzM(e.skin), hair=hzM(e.hair), hairD=hzM(hzShade(e.hair,.72)), shirt=hzM(e.shirt), shirtD=hzM(hzShade(e.shirt,.85)),
    top=hzM(e.top), topD=hzM(hzShade(e.top,.8)), pants=hzM(e.pants), pantsD=hzM(hzShade(e.pants,.8)),
    shoe=hzM(e.shoe), shoeD=hzM(hzShade(e.shoe,.75)), accent=hzM(e.accent), white=hzM('#f4f2e8'), sole=hzM('#f2f0ea');
  var outfit=e.outfit||'jacket', shorts=!!e.shorts;
  var isLong=outfit!=='tee';
  var armM=outfit==='vest'?shirt:top;
  var legM=outfit==='overalls'?top:pants;
  var legD=hzM(hzShade(outfit==='overalls'?e.top:e.pants,.8));
  var root=new Mn(), hips=new Mn(); hips.position.y=.95; root.add(hips);
  // hips
  Q(hips,Z(.4,.17,.27,legM),0,.03,0);
  Q(hips,Z(.41,.045,.28,legD),0,.1,0);
  // robe, coat skirt and sash around the hips
  if(outfit==='robe'){
    var skirt=Q(hips,zd(.2,.34,.44,top,16),0,-.15,0); skirt.scale.set(1.2,1,.82);
    Q(hips,Z(.42,.07,.3,accent),0,.06,0);
  }else if(outfit==='coat'){
    var cs=Q(hips,zd(.215,.3,.34,top,14),0,-.12,0); cs.scale.set(1.22,1,.8);
    Q(hips,Z(.05,.32,.03,topD),0,-.13,.252);
  }else if(outfit==='overalls'){
    Q(hips,Z(.42,.08,.29,top),0,.02,0);
  }
  if(e.belt)Q(hips,Z(.42,.07,.29,shoe),0,.125,0);
  if(e.sash)Q(hips,Z(.44,.08,.3,accent),0,.02,0);
  if(e.satchel)Q(hips,Z(.2,.2,.12,accent),.3,-.02,.02);
  var leg=function(side){
    var thigh=new Mn(); thigh.position.set(side*.108,-.07,0); hips.add(thigh);
    if(shorts){
      Q(thigh,zd(.105,.114,.22,legM,12),0,-.11,0);
      Q(thigh,zd(.114,.114,.03,legD,12),0,-.225,0);
      Q(thigh,zd(.084,.074,.16,skin,12),0,-.3,0);
    }else{
      var sk=outfit==='robe'?null:1;
      if(sk)Q(thigh,zd(.105,.088,.38,legM,12),0,-.2,0);
    }
    var knee=new Mn(); knee.position.y=-.38; thigh.add(knee);
    if(outfit==='robe'){
      Q(knee,zd(.07,.056,.32,skin,12),0,-.16,0);
    }else{
      Q(knee,zd(.088,.072,.16,shorts?skin:legM,12),0,-.07,0);
      Q(knee,zd(.072,.058,.2,shorts?skin:legM,12),0,-.22,0);
      Q(knee,zd(.062,.066,.05,white,10),0,-.3,0);
    }
    Q(knee,Z(.135,.08,.24,shoe),0,-.45,.04);
    var toe=Q(knee,Rd(.07,shoe,10),0,-.44,.14); toe.scale.set(1,.8,1.05);
    Q(knee,Z(.145,.035,.265,sole),0,-.5,.045);
    Q(knee,Z(.13,.055,.06,shoeD),0,-.468,-.075);
    Q(knee,Z(.07,.02,.05,accent),0,-.403,.115);
    return {thigh:thigh,knee:knee};
  };
  var legL=leg(1), legR=leg(-1);
  var chest=new Mn(); chest.position.y=.06; hips.add(chest);
  // torso
  var base=outfit==='tee'||outfit==='hoodie'||outfit==='robe'?top:shirt;
  var torso=Q(chest,zd(.19,.165,.52,base,16),0,.29,0); torso.scale.set(1.24,1,.72);
  Q(chest,zd(.17,.185,.06,outfit==='tee'||outfit==='hoodie'||outfit==='robe'?topD:shirtD,14),0,.545,0).scale.set(1.22,1,.72);
  // sleeves of a tee
  var arm=function(side){
    var sh=new Mn(); sh.position.set(side*.255,.52,0); chest.add(sh);
    Q(sh,Rd(.086,armM,12),0,0,0);
    Q(sh,zd(.082,.074,.25,armM,12),0,-.13,0);
    var el=new Mn(); el.position.y=-.31; sh.add(el);
    if(isLong){
      Q(el,zd(.07,.06,.22,armM,12),0,-.11,0);
      Q(el,zd(.064,.063,.035,accent,12),0,-.225,0);
    }else{
      Q(el,zd(.07,.062,.1,armM,12),0,-.02,0);
      Q(el,zd(.056,.048,.16,skin,12),0,-.12,0);
    }
    var hm=e.gloves?hzM(e.glovesColor||'#20252c'):skin;
    if(e.gloves)Q(el,zd(.06,.06,.06,hm,10),0,-.215,0);
    var hand=Q(el,Rd(.056,hm,10),0,-.285,0); hand.scale.set(.88,1.05,.92);
    Q(el,Rd(.02,hm,6),side*-.05,-.27,.03);
    return {shoulder:sh,elbow:el};
  };
  var armL=arm(1), armR=arm(-1);
  // outfit layers
  if(outfit==='jacket'){
    Q(chest,Z(.42,.5,.08,top),0,.29,-.1);
    for(var v of [1,-1]){
      Q(chest,Z(.135,.5,.08,top),v*.145,.29,.095);
      var lap=Q(chest,Z(.085,.25,.05,topD),v*.11,.5,.135); lap.rotation.set(-.08,0,-v*.3);
      Q(chest,Z(.065,.14,.05,topD),v*.2,.13,.11);
    }
    Q(chest,Z(.03,.5,.03,accent),0,.29,.146);
    Q(chest,Z(.44,.055,.3,accent),0,.595,-.04);
    Q(chest,zd(.1,.11,.11,topD,12),0,.6,-.03);
  }else if(outfit==='vest'){
    Q(chest,Z(.4,.52,.08,top),0,.3,-.1);
    for(var v of [1,-1]){
      Q(chest,Z(.15,.5,.08,top),v*.145,.3,.1);
      Q(chest,Z(.11,.1,.07,top),v*.155,.535,.06);
      var lap=Q(chest,Z(.075,.22,.05,topD),v*.108,.5,.135); lap.rotation.set(-.08,0,-v*.3);
    }
    Q(chest,Z(.42,.045,.3,accent),0,.05,-.02);
    Q(chest,zd(.1,.11,.1,shirtD,12),0,.595,-.02);
  }else if(outfit==='coat'){
    Q(chest,Z(.44,.54,.09,top),0,.28,-.105);
    for(var v of [1,-1]){
      Q(chest,Z(.16,.56,.09,top),v*.155,.27,.095);
      var lap=Q(chest,Z(.1,.28,.055,topD),v*.115,.5,.14); lap.rotation.set(-.08,0,-v*.32);
      Q(chest,Z(.07,.16,.055,topD),v*.21,.12,.11);
      Q(chest,Rd(.022,accent,8),v*.115,.4,.165);
    }
    Q(chest,Z(.46,.09,.32,topD),0,.575,-.03);
    Q(chest,Z(.055,.5,.035,accent),0,.29,.147);
    Q(chest,zd(.1,.11,.11,topD,12),0,.605,-.03);
  }else if(outfit==='overalls'){
    Q(chest,Z(.26,.24,.06,top),0,.4,.115);
    for(var v of [1,-1]){
      Q(chest,Z(.06,.3,.06,top),v*.115,.53,.115).rotation.z=-v*.12;
      Q(chest,Rd(.024,accent,8),v*.1,.48,.15);
    }
    Q(chest,Z(.3,.07,.06,topD),0,.3,.125);
  }else if(outfit==='tee'){
    Q(chest,zd(.088,.1,.045,accent,14),0,.585,0);
    Q(chest,Z(.07,.09,.035,topD),0,.5,.13);
  }else if(outfit==='hoodie'){
    var hood=Q(chest,Rd(.13,top,12),0,.55,-.13); hood.scale.set(1.45,.72,.8);
    Q(chest,Z(.24,.11,.045,topD),0,.2,.135);
    for(var v of [1,-1])Q(chest,Z(.018,.17,.018,accent),v*.055,.44,.155);
    Q(chest,Z(.2,.045,.05,topD),0,.618,-.02);
  }else if(outfit==='robe'){
    for(var v of [1,-1]){
      var lap=Q(chest,Z(.11,.3,.06,topD),v*.11,.5,.13); lap.rotation.set(-.08,0,-v*.34);
    }
    Q(chest,Z(.5,.085,.33,accent),0,.08,-.01);
    Q(chest,Z(.05,.1,.035,accent),0,.42,.15);
  }
  if(e.pendant){
    var cord=hzM('#2e2620');
    for(var v of [1,-1]){ var cd=Q(chest,Z(.018,.22,.02,cord),v*.05,.52,.15); cd.rotation.z=-v*.28; }
    var gem=new J({color:0x9ff4ff,emissive:4184303,emissiveIntensity:1.6,roughness:.25});
    Q(chest,new K(new Fa(.07,0),gem),0,.39,.175);
  }
  if(e.backpack){
    Q(chest,zd(.17,.19,.4,hzM(e.packColor||'#c58b3f'),12),0,.33,-.21).scale.set(1.05,1,.62);
    for(var v of [1,-1])Q(chest,Z(.045,.36,.02,shoe),v*.17,.37,.11);
    Q(chest,Z(.32,.05,.03,shoe),0,.17,-.29);
  }
  Q(chest,zd(.066,.082,.12,skin,12),0,.63,0);
  // head
  var head=new Mn(); head.position.y=.7; chest.add(head);
  var face=Q(head,Rd(.235,skin,18),0,.2,0); face.scale.set(.97,1.04,.95);
  for(var er of [1,-1])Q(head,Rd(.044,skin,10),er*.226,.185,-.01);
  hzFace(head,{eye:'#4a6fa8',dark:'#1c2c4a',brow:e.hair,mouth:'#a05a52',nose:e.skin});
  var cap=new K(new Ra(.252,20,12,0,Math.PI*2,0,Math.PI*.46),hair); cap.castShadow=!0; cap.receiveShadow=!0; Q(head,cap,0,.235,-.025);
  Q(head,Rd(.24,hair,14),0,.15,-.085).scale.set(1.02,.95,.8);
  for(var hs of [1,-1]){
    Q(head,Rd(.074,hair,10),hs*.212,.15,0).scale.set(.62,1.1,1.0);
    if(!e.hat){
      hzSpike(head,hair,hs*.2,.3,-.01,hs*.7,.7,-.1,.2,.07);
      hzSpike(head,hair,hs*.1,.405,.17,hs*.3,-1,.5,.12,.058);
    }
  }
  if(!e.hat){
    hzSpike(head,hair,0,.415,.17,.06,-1,.55,.125,.062);
    hzSpike(head,hairD,.06,.42,-.04,.25,1,-.15,.2,.07);
  }
  if(e.hairLong){
    var lg=Q(head,Rd(.15,hair,12),0,-.14,-.12); lg.scale.set(1.1,1.7,.62);
    Q(head,Rd(.12,hairD,10),0,-.36,-.11).scale.set(1.15,.5,.62);
    for(var hs of [1,-1])Q(head,Rd(.07,hair,10),hs*.19,-.14,.0).scale.set(.62,1.7,.9);
  }
  if(e.glasses){
    var fr=hzM('#2a2c30');
    for(var gp of [1,-1]){
      var ring=Q(head,new K(new za(.062,.011,8,20),fr),gp*.093,.205,.243); ring.scale.set(.94,1.05,1);
      Q(head,Z(.02,.014,.02,fr),gp*.16,.21,.228);
      Q(head,Z(.012,.014,.2,fr),gp*.168,.212,.135).rotation.y=-gp*.14;
    }
    Q(head,Z(.04,.014,.02,fr),0,.21,.246);
  }
  if(e.hat&&Gd(head,e));
  return {root:root,hips:hips,chest:chest,headGroup:head,legL:legL,legR:legR,armL:armL,armR:armR,baseHipY:hips.position.y};
}
function Lk(){
  var skin=Ld('#f8d5b8',{flatShading:!1}), hairM=Ld('#1f2a45',{flatShading:!1}), hairTip=Ld('#3c6fd6',{flatShading:!1}),
    teal=Ld('#33a6ad'), tealD=Ld('#288b92'), tealL=Ld('#55c2c8'), cream=Ld('#f2ead8'), tee=Ld('#f7f4ee'),
    shortsM=Ld('#242d44'), sockM=Ld('#f7f5ef'), shoeM=Ld('#f6f4ef'), soleM=Ld('#2c55a6'), navyM=Ld('#1c2438'),
    blueEye=Ld('#2d6bd4',{flatShading:!1}), darkEye=Ld('#14224a',{flatShading:!1}), white=Ld('#ffffff',{flatShading:!1}),
    goldM=Ld('#f3c02f',{flatShading:!1}), goldL=Ld('#ffe27a',{flatShading:!1}), goldD=Ld('#9a6414',{flatShading:!1}),
    greenM=Ld('#3fae5a',{flatShading:!1}), greenD=Ld('#2c8646',{flatShading:!1}), cordM=Ld('#4a3526'), mouthM=Ld('#a05a52',{flatShading:!1}), browM=Ld('#182238',{flatShading:!1}), frameM=Ld('#1c2438',{flatShading:!1}), glassM=Ld('#bfe0ff',{flatShading:!1,transparent:!0,opacity:.16,roughness:.15});
  var root=new Mn(), hips=new Mn(); hips.position.y=.95; root.add(hips);
  // navy shorts: high waist, wide short legs
  Q(hips,Z(.43,.12,.29,shortsM),0,.07,0);
  Q(hips,Z(.46,.16,.31,shortsM),0,-.045,0);
  Q(hips,Z(.455,.03,.315,navyM),0,-.12,0);
  Q(hips,Z(.44,.035,.3,navyM),0,.125,0);
  var chest=new Mn(); chest.position.y=.06; hips.add(chest);
  var leg=function(side){
    var thigh=new Mn(); thigh.position.set(side*.115,-.07,0); hips.add(thigh);
    Q(thigh,Rd(.105,shortsM,10),0,-.04,0);
    Q(thigh,zd(.072,.062,.3,skin,10),0,-.2,0);
    var knee=new Mn(); knee.position.y=-.38; thigh.add(knee);
    Q(knee,zd(.06,.05,.2,skin,10),0,-.1,0);
    Q(knee,zd(.063,.058,.26,sockM,10),0,-.3,0);
    Q(knee,zd(.068,.065,.05,teal,10),0,-.178,0);
    Q(knee,Z(.15,.095,.26,shoeM),0,-.445,.04);
    var toe=Q(knee,Rd(.076,shoeM,10),0,-.43,.15); toe.scale.set(1,.76,1.12);
    Q(knee,Z(.16,.04,.285,soleM),0,-.5,.045);
    Q(knee,Z(.13,.06,.06,navyM),0,-.468,-.078);
    Q(knee,Z(.085,.02,.06,tealL),0,-.393,.12);
    return {thigh:thigh,knee:knee};
  };
  var legL=leg(1), legR=leg(-1);
  // white tee torso and neck
  Q(chest,Z(.42,.5,.25,tee),0,.29,0);
  Q(chest,Rd(.1,tee,10),0,.57,-.01).scale.set(2.5,.6,1.3);
  Q(chest,zd(.062,.075,.13,skin,10),0,.65,0);
  // teal open jacket: back, two fronts, shoulders, collar, lapels, hem, pockets
  Q(chest,Z(.5,.56,.13,teal),0,.29,-.11);
  Q(chest,Z(.17,.56,.1,teal),.185,.29,.09);
  Q(chest,Z(.17,.56,.1,teal),-.185,.29,.09);
  Q(chest,Z(.57,.11,.33,teal),0,.585,-.02);
  Q(chest,Z(.32,.08,.1,tealD),0,.63,-.05);
  var lapL=Q(chest,Z(.11,.3,.045,tealL),.135,.46,.155); lapL.rotation.set(-.12,0,-.32);
  var lapR=Q(chest,Z(.11,.3,.045,tealL),-.135,.46,.155); lapR.rotation.set(-.12,0,.32);
  Q(chest,Z(.53,.1,.32,teal),0,.015,-.04);
  for(var s of [1,-1]){
    Q(chest,Z(.125,.19,.055,tealD),s*.185,.075,.12);
    Q(chest,Z(.138,.05,.066,tealL),s*.185,.18,.125);
  }
  // gold spiral pendant on a dark cord
  var corL=Q(chest,Z(.018,.24,.02,cordM),.055,.52,.16); corL.rotation.z=-.3;
  var corR=Q(chest,Z(.018,.24,.02,cordM),-.055,.52,.16); corR.rotation.z=.3;
  var pen=Q(chest,Rd(.108,goldM,16),0,.375,.185); pen.scale.set(1,1.12,.42);
  var rim=Q(chest,new K(new za(.098,.013,8,24),goldL),0,.375,.226); rim.scale.set(1,1.12,1);
  Q(chest,new K(new za(.06,.014,8,20),goldD),0,.375,.238);
  Q(chest,new K(new za(.03,.012,8,16),goldD),0,.375,.245);
  Q(chest,Rd(.016,goldL,8),0,.375,.25);
  // arms: teal sleeve, rolled cream cuff, white under sleeve, bare forearm, hand
  var arm=function(side){
    var sh=new Mn(); sh.position.set(side*.3,.52,0); chest.add(sh);
    Q(sh,Rd(.095,teal,10),0,-.01,0);
    Q(sh,zd(.082,.075,.26,teal,10),0,-.15,0);
    Q(sh,zd(.089,.087,.055,cream,10),0,-.29,0);
    var el=new Mn(); el.position.y=-.33; sh.add(el);
    Q(el,zd(.061,.057,.07,cream,10),0,-.02,0);
    Q(el,zd(.052,.046,.24,skin,10),0,-.16,0);
    var hand=Q(el,Rd(.058,skin,10),0,-.31,0); hand.scale.set(.85,1.05,.9);
    Q(el,Rd(.021,skin,6),side*-.048,-.295,.03);
    return {shoulder:sh,elbow:el};
  };
  var armL=arm(1), armR=arm(-1);
  // head
  var head=new Mn(); head.position.y=.7; chest.add(head);
  var face=Q(head,Rd(.235,skin,18),0,.2,0); face.scale.set(1,1,.95);
  // hair: top cap, back bob, side locks with blue tips, bangs, two top tufts
  var cap=new K(new Ra(.262,18,12,0,Math.PI*2,0,Math.PI*.6),hairM); cap.castShadow=!0; cap.receiveShadow=!0; Q(head,cap,0,.22,-.02);
  var back=Q(head,Rd(.245,hairM,14),0,.125,-.095); back.scale.set(1.06,1.12,.74);
  var nape=Q(head,Rd(.17,hairTip,10),0,-.085,-.1); nape.scale.set(1.18,.62,.78);
  for(var h of [1,-1]){
    var side=Q(head,Rd(.088,hairM,10),h*.208,.03,.02); side.scale.set(.8,1.45,1.12);
    var tip=Q(head,Z(.09,.11,.13,hairTip),h*.207,-.095,.015); tip.rotation.z=h*.24;
    var bang=Q(head,Rd(.09,hairM,10),h*.085,.3,.195); bang.scale.set(.88,1.38,.44); bang.rotation.z=-h*.24;
    var bang2=Q(head,Rd(.072,hairM,10),h*.175,.268,.165); bang2.scale.set(.84,1.42,.44); bang2.rotation.z=-h*.3;
    var tuft=Q(head,zd(.002,.095,.2,hairM,5),h*.185,.475,-.035); tuft.rotation.z=-h*.92; tuft.scale.z=.55; tuft.castShadow=!0;
  }
  var midBang=Q(head,Rd(.085,hairM,10),0,.305,.21); midBang.scale.set(.78,1.32,.44);
  // green leaf hairpin
  var pin1=Q(head,Z(.078,.024,.018,greenM),.115,.35,.232); pin1.rotation.z=.55; pin1.rotation.y=-.25;
  var pin2=Q(head,Z(.062,.022,.018,greenD),.163,.332,.225); pin2.rotation.z=-.2; pin2.rotation.y=-.25;
  // face: big blue eyes, lash line, brows, mouth
  for(var e of [1,-1]){
    var ew=Q(head,Rd(.058,white,12),e*.09,.2,.197); ew.scale.set(.82,1.2,.28);
    var ei=Q(head,Rd(.041,blueEye,12),e*.09,.197,.213); ei.scale.set(.82,1.16,.28);
    var ep=Q(head,Rd(.019,darkEye,8),e*.09,.195,.226); ep.scale.set(.8,1.22,.26);
    var eh=Q(head,Rd(.011,white,6),e*.078,.226,.236);
    var el2=Q(head,Z(.088,.016,.024,darkEye),e*.09,.267,.202); el2.rotation.z=e*.1;
    var br=Q(head,Z(.08,.014,.02,browM),e*.095,.292,.212); br.rotation.z=e*-.1;
  }
  Q(head,Z(.06,.013,.018,mouthM),0,.092,.219);
  // glasses: in front of the bangs
  for(var gp of [1,-1]){
    var lens=Q(head,Rd(.06,glassM,12),gp*.09,.198,.243); lens.scale.set(.92,1.15,.08);
    var ring=Q(head,new K(new za(.068,.011,8,22),frameM),gp*.09,.198,.247); ring.scale.set(.94,1.16,1);
    Q(head,Z(.078,.014,.022,frameM),gp*.09,.264,.243);
    var temple=Q(head,Z(.014,.016,.24,frameM),gp*.16,.205,.13); temple.rotation.y=-gp*.14;
  }
  Q(head,Z(.05,.013,.016,frameM),0,.212,.247);
  return {root:root,hips:hips,chest:chest,headGroup:head,legL:legL,legR:legR,armL:armL,armR:armR,baseHipY:hips.position.y};
}
// ==== MMD series models (Dot, Liko) ====
let MZ_GLTF=null;const MZ_FILES={dot:`models/dot.glb`,liko:`models/liko.glb`,roy:`models/roy.glb`},MZ_H={dot:1.604,liko:1.755,roy:1.771},MZ_SCENES={},MZ_PEND={};
function mzCtl(e){let t=new Mn,n=e.quaternion.clone(),g=e.quaternion.clone().identity(),r=e.quaternion.clone(),r2=e.quaternion.clone();for(let p=e.parent;p;p=p.parent)g.premultiply(p.quaternion);let gi=g.clone().invert();return t.rotation._onChange(()=>{r.setFromEuler(t.rotation),r2.copy(gi).multiply(r).multiply(g),e.quaternion.copy(r2).multiply(n)}),t}
function mzRig(e){let t=new Mn;t.add(e);let n={};e.traverse(e=>{e.isBone&&(n[e.name]=e)});let r=r=>{let t=[r,r.replace(/\./g,''),r.replace(/\./g,'_'),r.replace(/ /g,'_'),r.replace(/[\. ]/g,'_')];for(let i of t)if(n[i])return n[i];return null},i=e=>{let t=r(e);return t||console.warn(`[MMD] missing bone`,e),t},a={root:t,hips:{position:{y:0}},baseHipY:0};for(let[e,r]of[[`L`,`.L`],[`R`,`.R`]]){let t=i(`足D`+r),n=i(`ひざD`+r),o=i(`腕`+r),s=i(`ひじ`+r);a[`leg`+e]={thigh:t?mzCtl(t):{rotation:{x:0}},knee:n?mzCtl(n):{rotation:{x:0}}},a[`arm`+e]={shoulder:o?mzCtl(o):{rotation:{x:0,z:0}},elbow:s?mzCtl(s):{rotation:{x:0}}}}let o=i(`上半身`),s=i(`頭`);return a.chest=o?mzCtl(o):{rotation:{x:0,y:0}},a.headGroup=s?mzCtl(s):{rotation:{x:0,y:0}},a}
function mzLoad(e,t){if(!MZ_FILES[e])return;let n=()=>{let n=MZ_SCENES[e];if(!n)return;try{let r=mzRig(ef(n));r.nativeH=MZ_H[e]||1.6,t.setRig&&t.setRig(r)}catch(t){console.warn(`[MMD] rig failed`,e,t)}};if(MZ_SCENES[e]){n();return}MZ_PEND[e]||(MZ_PEND[e]=(MZ_GLTF||(MZ_GLTF=new nf())).loadAsync(MZ_FILES[e]).then(t=>{MZ_SCENES[e]=t.scene,hzTuneModel(t.scene)}).catch(t=>{console.warn(`[MMD] load failed`,e,t)})),MZ_PEND[e].then(n)}
var qd=class{constructor(e,t=1){let n=Bd[e]||Bd.hero;this.style=n,this.rig=n.mmd?hzFit(Kd(n)):n.likoModel?Lk():n.hzKey?Hz(n.hzKey):HzHero(n),this.root=new Mn,this.root.add(this.rig.root),this.root.updateMatrixWorld(!0);let r=new nr().setFromObject(this.rig.root),i=r.getSize(new H),a=n.height/Math.max(i.y,.01)*t;this.root.scale.setScalar(a),this.rig.root.position.y=-r.min.y,this.state=`idle`,this.phase=Math.random()*Math.PI*2,this.time=Math.random()*10,this.throwTimer=0,this.jumpTimer=0;n.mmd?mzLoad(n.mmd,this):n.likoModel?mzLoad(`liko`,this):n.hzKey===`dot`&&mzLoad(`dot`,this)}setRig(e){this.rig&&this.root.remove(this.rig.root),this.rig=e,this.root.add(e.root),this.root.scale.setScalar(this.style.height/Math.max(e.nativeH||1.65,.01)),e.root.position.y=0}setState(e){this.state=e}playOnce(e){e===`throw`?this.throwTimer=.55:e===`jump`&&(this.jumpTimer=.6)}update(e){let t=this.rig;this.time+=e;let n=this.state===`run`,r=this.state===`walk`||n?1:0;this.phase+=e*(r?n?12:8:1.8);let i=n?.95:.58,a=Math.sin(this.phase)*i*r,o=Math.sin(this.time*1.7)*.03;if(t.legL.thigh.rotation.x=a,t.legR.thigh.rotation.x=-a,t.legL.knee.rotation.x=Math.max(0,-Math.sin(this.phase))*(n?1.25:.7)*r,t.legR.knee.rotation.x=Math.max(0,Math.sin(this.phase))*(n?1.25:.7)*r,t.armL.shoulder.rotation.x=-a*.85,t.armR.shoulder.rotation.x=a*.85,t.armL.shoulder.rotation.z=.1+r*.02,t.armR.shoulder.rotation.z=-.1-r*.02,t.armL.elbow.rotation.x=-.18-Math.max(0,a)*.5,t.armR.elbow.rotation.x=-.18-Math.max(0,-a)*.5,t.chest.rotation.x=r*(n?.16:.07),t.chest.rotation.y=Math.sin(this.phase)*.07*r,t.hips.position.y=t.baseHipY+Math.abs(Math.sin(this.phase))*(n?.075:.04)*r,t.hips.position.y+=Math.sin(this.time*2)*.008*(1-r),t.headGroup.rotation.y=r?0:Math.sin(this.time*.7)*.16,t.headGroup.rotation.x=r?-t.chest.rotation.x*.5:Math.sin(this.time*1.1)*.03,this.jumpTimer>0){this.jumpTimer=Math.max(0,this.jumpTimer-e);let n=1-this.jumpTimer/.6,r=Math.sin(n*Math.PI);t.legL.thigh.rotation.x=-.8*r,t.legR.thigh.rotation.x=-.35*r,t.legL.knee.rotation.x=1.15*r,t.legR.knee.rotation.x=.7*r,t.armL.shoulder.rotation.x=-2.1*r,t.armR.shoulder.rotation.x=-2.1*r,t.armL.shoulder.rotation.z=.3,t.armR.shoulder.rotation.z=-.3}if(this.throwTimer>0){this.throwTimer=Math.max(0,this.throwTimer-e);let n=1-this.throwTimer/.55,r=Math.min(1,n/.45),i=Math.max(0,(n-.45)/.55);t.armR.shoulder.rotation.x=-.4-r*1.9+i*2.6,t.armR.shoulder.rotation.z=-.15-r*.35,t.armR.elbow.rotation.x=-.3-r*1.1+i*1.2,t.chest.rotation.y=-r*.25+i*.35,t.headGroup.rotation.y=-r*.1}!r&&!this.jumpTimer&&(t.armL.shoulder.rotation.x+=o,t.armR.shoulder.rotation.x-=o)}},Jd=-24,Yd=4.6,Xd=8.8,Zd=3.2,Qd=-.55,$d=class{constructor(e){this.root=new Mn,this.root.position.set(0,4,8),this.actor=new qd(`custom`),this.root.add(this.actor.root),e.add(this.root),this.position=this.root.position,this.velocity=new H,this.yaw=Math.PI,this.onGround=!0,this.swimming=!1,this.swimDepth=0,this.speed=0,this.height=1.85,this.moving=!1,this.sprinting=!1,this.handOffset=new H(.42,1.1,.24),this.tmp=new H,this.throwAnim=0}triggerThrow(){this.throwAnim=.4,this.actor.playOnce(`throw`)}teleport(e,t){this.position.set(e,Math.max(sd(e,t),0)+.1,t),this.velocity.set(0,0,0)}update(e,t,n){let r=this.tmp.set(-Math.sin(n),0,-Math.cos(n)),i=Math.cos(n),a=-Math.sin(n),o=r.x*t.forward+i*t.strafe,s=r.z*t.forward+a*t.strafe,c=Math.hypot(o,s);c>.001&&(o/=c,s/=c),this.sprinting=t.sprint&&c>.001&&!this.swimming;let l=this.swimming?Zd:this.sprinting?Xd:Yd,u=this.onGround?12:4,d=o*l,f=s*l;this.velocity.x+=(d-this.velocity.x)*Math.min(1,e*u),this.velocity.z+=(f-this.velocity.z)*Math.min(1,e*u),t.jump&&this.onGround&&!this.swimming&&(this.velocity.y=9.2,this.onGround=!1,this.actor.playOnce(`jump`)),this.velocity.y+=Jd*e;let p=this.position.x+this.velocity.x*e,m=this.position.z+this.velocity.z*e,h=(e,t)=>!(Math.hypot(e,t)>400)&&!(Sh.stadiumBlock&&Sh.stadiumBlock(e,t,this.position.x,this.position.z));h(p,m)?(this.position.x=p,this.position.z=m):h(p,this.position.z)?(this.position.x=p,this.velocity.z*=.3):h(this.position.x,m)?(this.position.z=m,this.velocity.x*=.3):(this.velocity.x*=.2,this.velocity.z*=.2),this.position.y+=this.velocity.y*e;let g=sd(this.position.x,this.position.z);this.swimming=g<-.22999999999999998;let _=this.swimming?.12:g;this.position.y<=_&&(this.position.y=_,this.velocity.y<0&&(this.velocity.y=0),this.onGround=!0);let v=this.swimming?Qd:0;if(this.swimDepth+=(v-this.swimDepth)*Math.min(1,e*6),this.actor.root.position.y=this.swimDepth,this.speed=Math.hypot(this.velocity.x,this.velocity.z),this.moving=this.speed>.4,this.moving){let t=Math.atan2(this.velocity.x,this.velocity.z)-this.yaw;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;this.yaw+=t*Math.min(1,e*12)}this.root.rotation.y=this.yaw,this.actor.setState(this.moving?this.sprinting?`run`:`walk`:`idle`),this.actor.update(e),this.throwAnim>0&&(this.throwAnim=Math.max(0,this.throwAnim-e))}getHandWorld(e=new H){let t=Math.sin(this.yaw),n=Math.cos(this.yaw);return e.set(this.position.x+this.handOffset.x*n+this.handOffset.z*t,this.position.y+this.handOffset.y,this.position.z-this.handOffset.x*t+this.handOffset.z*n),e}};function ef(e){let t=new Map,n=new Map,r=e.clone();return tf(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function tf(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)tf(e.children[r],t.children[r],n)}var nf=class extends ko{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new uf(e)}),this.register(function(e){return new df(e)}),this.register(function(e){return new ff(e)}),this.register(function(e){return new xf(e)}),this.register(function(e){return new Sf(e)}),this.register(function(e){return new Cf(e)}),this.register(function(e){return new mf(e)}),this.register(function(e){return new hf(e)}),this.register(function(e){return new gf(e)}),this.register(function(e){return new _f(e)}),this.register(function(e){return new lf(e)}),this.register(function(e){return new vf(e)}),this.register(function(e){return new pf(e)}),this.register(function(e){return new bf(e)}),this.register(function(e){return new yf(e)}),this.register(function(e){return new sf(e)}),this.register(function(e){return new wf(e,of.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new wf(e,of.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Tf(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=is.extractUrlBase(e);a=is.resolveURL(t,this.path)}else a=is.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Mo(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Ef){try{a[of.KHR_BINARY_GLTF]=new kf(e)}catch(e){r&&r(e);return}i=JSON.parse(a[of.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new tp(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case of.KHR_MATERIALS_UNLIT:a[t]=new cf;break;case of.KHR_DRACO_MESH_COMPRESSION:a[t]=new Af(i,this.dracoLoader);break;case of.KHR_TEXTURE_TRANSFORM:a[t]=new jf;break;case of.KHR_MESH_QUANTIZATION:a[t]=new Mf;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function rf(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function af(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var of={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},sf=class{constructor(e){this.parser=e,this.name=of.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new G(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],We);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new ns(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new $o(s),o.distance=c;break;case`spot`:o=new Zo(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),qf(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},cf=class{constructor(){this.name=of.KHR_MATERIALS_UNLIT}getMaterialType(){return pi}extendParams(e,t,n){let r=[];e.color=new G(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],We),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Ue))}return Promise.all(r)}},lf=class{constructor(e){this.parser=e,this.name=of.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=af(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},uf=class{constructor(e){this.parser=e,this.name=of.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return af(this.parser,e,this.name)===null?null:Xa}extendMaterialParams(e,t){let n=af(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new V(e,e)}return Promise.all(r)}},df=class{constructor(e){this.parser=e,this.name=of.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return af(this.parser,e,this.name)===null?null:Xa}extendMaterialParams(e,t){let n=af(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},ff=class{constructor(e){this.parser=e,this.name=of.KHR_MATERIALS_DISPERSION}getMaterialType(e){return af(this.parser,e,this.name)===null?null:Xa}extendMaterialParams(e,t){let n=af(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},pf=class{constructor(e){this.parser=e,this.name=of.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return af(this.parser,e,this.name)===null?null:Xa}extendMaterialParams(e,t){let n=af(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},mf=class{constructor(e){this.parser=e,this.name=of.KHR_MATERIALS_SHEEN}getMaterialType(e){return af(this.parser,e,this.name)===null?null:Xa}extendMaterialParams(e,t){let n=af(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new G(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],We)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Ue)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},hf=class{constructor(e){this.parser=e,this.name=of.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return af(this.parser,e,this.name)===null?null:Xa}extendMaterialParams(e,t){let n=af(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},gf=class{constructor(e){this.parser=e,this.name=of.KHR_MATERIALS_VOLUME}getMaterialType(e){return af(this.parser,e,this.name)===null?null:Xa}extendMaterialParams(e,t){let n=af(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new G().setRGB(i[0],i[1],i[2],We),Promise.all(r)}},_f=class{constructor(e){this.parser=e,this.name=of.KHR_MATERIALS_IOR}getMaterialType(e){return af(this.parser,e,this.name)===null?null:Xa}extendMaterialParams(e,t){let n=af(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},vf=class{constructor(e){this.parser=e,this.name=of.KHR_MATERIALS_SPECULAR}getMaterialType(e){return af(this.parser,e,this.name)===null?null:Xa}extendMaterialParams(e,t){let n=af(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new G().setRGB(i[0],i[1],i[2],We),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Ue)),Promise.all(r)}},yf=class{constructor(e){this.parser=e,this.name=of.EXT_MATERIALS_BUMP}getMaterialType(e){return af(this.parser,e,this.name)===null?null:Xa}extendMaterialParams(e,t){let n=af(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},bf=class{constructor(e){this.parser=e,this.name=of.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return af(this.parser,e,this.name)===null?null:Xa}extendMaterialParams(e,t){let n=af(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},xf=class{constructor(e){this.parser=e,this.name=of.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Sf=class{constructor(e){this.parser=e,this.name=of.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Cf=class{constructor(e){this.parser=e,this.name=of.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},wf=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Tf=class{constructor(e){this.name=of.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==If.TRIANGLES&&e.mode!==If.TRIANGLE_STRIP&&e.mode!==If.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new W,n=new H,a=new Ft,s=new H(1,1,1),c=new Xi(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Hi(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Fr,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Hi(t.array,t.itemSize,t.normalized))}jn.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Ef=`glTF`,Df=12,Of={JSON:0x4e4f534a,BIN:5130562},kf=class{constructor(e){this.name=of.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Df),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ef)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Df,i=new DataView(e,Df),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Of.JSON){let r=new Uint8Array(e,Df+a,t);this.content=n.decode(r)}else if(r===Of.BIN){let n=Df+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Af=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=of.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Vf[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Vf[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Lf[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,We,n)})})}},jf=class{constructor(){this.name=of.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Mf=class{constructor(){this.name=of.KHR_MESH_QUANTIZATION}},Nf=class extends io{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Pf=new Ft,Ff=class extends Nf{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Pf.fromArray(i).normalize().toArray(i),i}},If={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Lf={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Rf={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},zf={33071:n,33648:r,10497:t},Bf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vf={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Hf={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Uf={CUBICSPLINE:void 0,LINEAR:Le,STEP:Ie},Wf={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Gf(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new J({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Kf(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function qf(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Jf(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Yf(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Xf(e){let t,n=e.extensions&&e.extensions[of.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Zf(n.attributes):e.indices+`:`+Zf(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Zf(e.targets[n]);return t}function Zf(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Qf(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function $f(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var ep=new W,tp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new rf,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new Fo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new os(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Kf(i,a,r),qf(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[of.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(is.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Bf[r.type],t=Lf[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new br(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Bf[r.type],o=Lf[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Ir(f,u/s),t.cache.add(n,c)),p=new zr(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new br(f,a,d);if(r.sparse!==void 0){let t=Bf.SCALAR,n=Lf[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new br(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Rf[n.magFilter]||1006,t.minFilter=Rf[n.minFilter]||1008,t.wrapS=zf[n.wrapS]||1e3,t.wrapT=zf[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Qt(e);t.needsUpdate=!0,n(t)}),t.load(is.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),qf(e,a),e.userData.mimeType=a.mimeType||$f(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[of.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[of.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[of.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new _a,Gr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ra,Gr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return J}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[of.KHR_MATERIALS_UNLIT]){let e=r[of.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new G(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],We),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Ue)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Wf.OPAQUE;if(l===Wf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Wf.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==pi&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new V(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==pi&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==pi){let e=i.emissiveFactor;o.emissive=new G().setRGB(e[0],e[1],e[2],We)}return i.emissiveTexture!==void 0&&a!==pi&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Ue)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),qf(n,i),t.associations.set(n,{materials:e}),i.extensions&&Kf(r,n,i),n})}createUniqueName(e){let t=Cs.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[of.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return rp(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Xf(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[of.KHR_DRACO_MESH_COMPRESSION]?i(o):rp(new Fr,o,t),o.mode===If.TRIANGLE_STRIP?e=e.then(e=>Vu(e,1)):o.mode===If.TRIANGLE_FAN&&(e=e.then(e=>Vu(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Gf(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===If.TRIANGLES||u.mode===If.TRIANGLE_STRIP||u.mode===If.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Ii(l,f):new K(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===If.LINES)d=new ha(l,f);else if(u.mode===If.LINE_STRIP)d=new da(l,f);else if(u.mode===If.LINE_LOOP)d=new ga(l,f);else if(u.mode===If.POINTS)d=new Sa(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&Yf(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),qf(d,i),u.extensions&&Kf(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&Kf(r,c[0],i),c[0];let l=new Mn;i.extensions&&Kf(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Yo(Pt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new es(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),qf(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new W;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Vi(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Co(i,void 0,l);return qf(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,ep)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new H().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Li:t.length>1?new Mn:t.length===1?t[0]:new jn,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),qf(o,i),i.extensions&&Kf(n,o,i),i.matrix!==void 0){let e=new W;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Mn;n.name&&(i.name=r.createUniqueName(n.name)),qf(i,n),n.extensions&&Kf(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(ef(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Gr||e instanceof Qt)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}Hf[i.path]===Hf.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(Hf[i.path]){case Hf.weights:l=vo;break;case Hf.rotation:l=bo;break;case Hf.translation:case Hf.scale:l=So;break;default:l=n.itemSize===1?vo:So}let u=r.interpolation===void 0?Le:Uf[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+Hf[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Qf(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof bo?Ff:Nf)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function np(e,t,n){let r=t.attributes,i=new nr;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new H(t[0],t[1],t[2]),new H(a[0],a[1],a[2])),e.normalized){let t=Qf(Lf[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new H,t=new H;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Qf(Lf[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Dr;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function rp(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Vf[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Ht.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ht.workingColorSpace}" not supported.`),qf(e,t),np(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Jf(e,t.targets,n)})}var ip=new WeakMap,ap=new URL(`/horizon/assets/draco_decoder-C32yEggz.wasm`,``+import.meta.url).toString(),op=new URL(`/horizon/assets/draco_wasm_wrapper-DxJM36Ib.js`,``+import.meta.url).toString(),sp=new URL(`/horizon/assets/draco_decoder-fzg4nYZr.js`,``+import.meta.url).toString();new URL(`/horizon/assets/draco_wasm_wrapper-fZCQGLGb.js`,``+import.meta.url).toString(),new URL(`/horizon/assets/draco_decoder-Z1_iN-Ht.wasm`,``+import.meta.url).toString();var cp=class extends ko{constructor(e){super(e),this.decoderPaths={js:op,wasm:ap,dep_js:sp},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL=``,this.defaultAttributeIDs={position:`POSITION`,normal:`NORMAL`,color:`COLOR`,uv:`TEX_COORD`},this.defaultAttributeTypes={position:`Float32Array`,normal:`Float32Array`,color:`Float32Array`,uv:`Float32Array`}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e==`object`?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=is.resolveURL(`draco_wasm_wrapper.js`,e),t.wasm=is.resolveURL(`draco_decoder.wasm`,e),t.dep_js=is.resolveURL(`draco_decoder.js`,e)),this}setDecoderConfig(e){return console.warn(`THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194.`),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,r){let i=new Mo(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setResponseType(`arraybuffer`),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials),i.load(e,e=>{this.parse(e,t,r)},n,r)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Ue,n).catch(n)}decodeDracoFile(e,t,n,r,i=We,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:r||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:i};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(ip.has(e)){let t=ip.get(e);if(t.key===n)return t.promise;if(e.byteLength===0)throw Error(`THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.`)}let r,i=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(i,a).then(n=>(r=n,new Promise((n,a)=>{r._callbacks[i]={resolve:n,reject:a},r.postMessage({type:`decode`,id:i,taskConfig:t,buffer:e},[e])}))).then(e=>this._createGeometry(e.geometry));return o.catch(()=>!0).then(()=>{r&&i&&this._releaseTask(r,i)}),ip.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new Fr;e.index&&t.setIndex(new br(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:r,array:i,itemSize:a,stride:o,vertexColorSpace:s}=e.attributes[n],c;c=a===o?new br(i,a):new zr(new Ir(i,o),a,0),r===`color`&&(this._assignVertexColorSpace(c,s),c.normalized=!(i instanceof Float32Array)),t.setAttribute(r,c)}return t}_assignVertexColorSpace(e,t){if(t!==`srgb`)return;let n=new G;for(let t=0,r=e.count;t<r;t++)n.fromBufferAttribute(e,t),Ht.colorSpaceToWorking(n,Ue),e.setXYZ(t,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Mo(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((t,r)=>{n.load(e,t,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!=`object`||this.decoderConfig.type===`js`,t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw Error(`THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.`);t.push(this._loadLibrary(n.dep_js,`text`))}else t.push(this._loadLibrary(n.js,`text`)),t.push(this._loadLibrary(n.wasm,`arraybuffer`));return this.decoderPending=Promise.all(t).then(t=>{let n=t[0];e||(this.decoderConfig.wasmBinary=t[1]);let r=lp.toString(),i=[`/* draco decoder */`,n,``,`/* worker */`,r.substring(r.indexOf(`{`)+1,r.lastIndexOf(`}`))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([i]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let e=new Worker(this.workerSourceURL);e._callbacks={},e._taskCosts={},e._taskLoad=0,e.postMessage({type:`init`,decoderConfig:this.decoderConfig}),e.onmessage=function(t){let n=t.data;switch(n.type){case`decode`:e._callbacks[n.id].resolve(n);break;case`error`:e._callbacks[n.id].reject(n);break;default:console.error(`THREE.DRACOLoader: Unexpected message, "`+n.type+`"`)}},this.workerPool.push(e)}else this.workerPool.sort(function(e,t){return e._taskLoad>t._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log(`Task load: `,this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==``&&URL.revokeObjectURL(this.workerSourceURL),this}};function lp(){let e,t;onmessage=function(r){let i=r.data;switch(i.type){case`init`:e=i.decoderConfig,t=new Promise(function(t){e.onModuleLoaded=function(e){t({draco:e})},DracoDecoderModule(e)});break;case`decode`:let r=i.buffer,a=i.taskConfig;t.then(e=>{let t=e.draco,o=new t.Decoder;try{let e=n(t,o,new Int8Array(r),a),s=e.attributes.map(e=>e.array.buffer);e.index&&s.push(e.index.array.buffer),self.postMessage({type:`decode`,id:i.id,geometry:e},s)}catch(e){console.error(e),self.postMessage({type:`error`,id:i.id,error:e.message})}finally{t.destroy(o)}})}};function n(e,t,n,a){let o=a.attributeIDs,s=a.attributeTypes,c,l,u=t.GetEncodedGeometryType(n);if(u===e.TRIANGULAR_MESH)c=new e.Mesh,l=t.DecodeArrayToMesh(n,n.byteLength,c);else if(u===e.POINT_CLOUD)c=new e.PointCloud,l=t.DecodeArrayToPointCloud(n,n.byteLength,c);else throw Error(`THREE.DRACOLoader: Unexpected geometry type.`);if(!l.ok()||c.ptr===0)throw Error(`THREE.DRACOLoader: Decoding failed: `+l.error_msg());let d={index:null,attributes:[]};for(let n in o){let r=self[s[n]],l,u;if(a.useUniqueIDs)u=o[n],l=t.GetAttributeByUniqueId(c,u);else{if(u=t.GetAttributeId(c,e[o[n]]),u===-1)continue;l=t.GetAttribute(c,u)}let f=i(e,t,c,n,r,l);n===`color`&&(f.vertexColorSpace=a.vertexColorSpace),d.attributes.push(f)}return u===e.TRIANGULAR_MESH&&(d.index=r(e,t,c)),e.destroy(c),d}function r(e,t,n){let r=n.num_faces()*3,i=r*4,a=e._malloc(i);t.GetTrianglesUInt32Array(n,i,a);let o=new Uint32Array(e.HEAPF32.buffer,a,r).slice();return e._free(a),{array:o,itemSize:1}}function i(e,t,n,r,i,o){let s=n.num_points(),c=o.num_components(),l=a(e,i),u=c*i.BYTES_PER_ELEMENT,d=Math.ceil(u/4)*4,f=d/i.BYTES_PER_ELEMENT,p=s*u,m=s*d,h=e._malloc(p);t.GetAttributeDataArrayForAllPoints(n,o,l,p,h);let g=new i(e.HEAPF32.buffer,h,p/i.BYTES_PER_ELEMENT),_;if(u===d)_=g.slice();else{_=new i(m/i.BYTES_PER_ELEMENT);let e=0;for(let t=0;t<s;t++){for(let n=0;n<c;n++)_[e+n]=g[t*c+n];e+=f}}return e._free(h),{name:r,count:s,itemSize:c,array:_,stride:f}}function a(e,t){switch(t){case Float32Array:return e.DT_FLOAT32;case Int8Array:return e.DT_INT8;case Int16Array:return e.DT_INT16;case Int32Array:return e.DT_INT32;case Uint8Array:return e.DT_UINT8;case Uint16Array:return e.DT_UINT16;case Uint32Array:return e.DT_UINT32}}}var up=`https://raw.githubusercontent.com/Pokemon-3D-api/assets/main/models/opt/regular/`,dp={common:{label:`Common`,size:.95,weight:5,chance:.84,color:`#9adf7a`},uncommon:{label:`Uncommon`,size:1.1,weight:3,chance:.72,color:`#7fd3f0`},rare:{label:`Rare`,size:1.35,weight:1.4,chance:.52,color:`#ffc857`},legendary:{label:`Legendary`,size:2.3,weight:0,chance:.24,color:`#ff8ad8`}},fp={normal:`#b9b6a6`,fire:`#f4792f`,water:`#3b9cea`,grass:`#6cc24a`,electric:`#f2c53d`,ice:`#7fd8e0`,fighting:`#d1543f`,poison:`#a45fa8`,ground:`#d8b06a`,flying:`#9ab8e8`,psychic:`#ef6f9a`,bug:`#a8c23f`,rock:`#b7a06a`,ghost:`#8a7fc0`,dragon:`#5f6bdb`,dark:`#6b5f54`,steel:`#9aa5b1`,fairy:`#ee9ec9`},pp=[[6,`Charizard`,[`fire`,`flying`],`rare`],[25,`Pikachu`,[`electric`],`rare`],[89,`Muk`,[`poison`],`uncommon`],[164,`Noctowl`,[`normal`,`flying`],`common`],[213,`Shuckle`,[`bug`,`rock`],`common`],[218,`Slugma`,[`fire`],`common`],[219,`Magcargo`,[`fire`,`rock`],`uncommon`],[299,`Nosepass`,[`rock`],`common`],[361,`Snorunt`,[`ice`],`common`],[855,`Polteageist`,[`ghost`],`rare`],[978,`Tatsugiri`,[`dragon`,`water`],`uncommon`],[113,`Chansey`,[`normal`],`rare`],[376,`Metagross`,[`steel`,`psychic`],`rare`],[744,`Rockruff`,[`rock`],`uncommon`],[856,`Hatenna`,[`psychic`],`uncommon`],[857,`Hattrem`,[`psychic`],`rare`],[906,`Sprigatito`,[`grass`],`uncommon`],[907,`Floragato`,[`grass`],`uncommon`],[908,`Meowscarada`,[`grass`,`dark`],`rare`],[909,`Fuecoco`,[`fire`],`uncommon`],[910,`Crocalor`,[`fire`],`uncommon`],[911,`Skeledirge`,[`fire`,`ghost`],`rare`],[912,`Quaxly`,[`water`],`uncommon`],[913,`Quaxwell`,[`water`],`uncommon`],[914,`Quaquaval`,[`water`,`fighting`],`rare`],[935,`Charcadet`,[`fire`],`uncommon`],[957,`Tinkatink`,[`fairy`,`steel`],`common`],[958,`Tinkatuff`,[`fairy`,`steel`],`uncommon`],[999,`Gimmighoul`,[`ghost`],`uncommon`],[1e3,`Gholdengo`,[`steel`,`ghost`],`rare`],[131,`Lapras`,[`water`,`ice`],`rare`],[244,`Entei`,[`fire`],`legendary`],[384,`Rayquaza`,[`dragon`,`flying`],`legendary`],[900,`Kleavor`,[`bug`,`rock`],`rare`],[930,`Arboliva`,[`grass`,`normal`],`rare`],[195,`Quagsire`,[`water`,`ground`],`uncommon`],[197,`Umbreon`,[`dark`],`rare`],[937,`Ceruledge`,[`fire`,`ghost`],`rare`],[718,`Zygarde`,[`dragon`,`ground`],`legendary`],[132,`Ditto`,[`normal`],`uncommon`],[187,`Hoppip`,[`grass`,`flying`],`common`],[285,`Shroomish`,[`grass`],`common`],[331,`Cacnea`,[`grass`],`common`],[448,`Lucario`,[`fighting`,`steel`],`rare`],[661,`Fletchling`,[`normal`,`flying`],`common`],[668,`Pyroar`,[`fire`,`normal`],`uncommon`],[672,`Skiddo`,[`grass`],`common`],[921,`Pawmi`,[`electric`],`common`],[928,`Smoliv`,[`grass`,`normal`],`common`],[1024,`Terapagos`,[`normal`],`legendary`],[26,`Raichu`,[`electric`],`rare`],[242,`Blissey`,[`normal`],`rare`],[188,`Skiploom`,[`grass`,`flying`],`common`],[189,`Jumpluff`,[`grass`,`flying`],`uncommon`],[286,`Breloom`,[`grass`,`fighting`],`uncommon`],[332,`Cacturne`,[`grass`,`dark`],`uncommon`],[362,`Glalie`,[`ice`],`uncommon`],[476,`Probopass`,[`rock`,`steel`],`uncommon`],[662,`Fletchinder`,[`fire`,`flying`],`common`],[663,`Talonflame`,[`fire`,`flying`],`uncommon`],[673,`Gogoat`,[`grass`],`uncommon`],[745,`Lycanroc`,[`rock`],`uncommon`],[858,`Hatterene`,[`psychic`,`fairy`],`rare`],[922,`Pawmo`,[`electric`,`fighting`],`common`],[923,`Pawmot`,[`electric`,`fighting`],`uncommon`],[929,`Dolliv`,[`grass`,`normal`],`uncommon`],[959,`Tinkaton`,[`fairy`,`steel`],`rare`],[7,`Squirtle`,[`water`],`uncommon`],[8,`Wartortle`,[`water`],`uncommon`],[9,`Blastoise`,[`water`],`rare`],[54,`Psyduck`,[`water`],`common`],[55,`Golduck`,[`water`],`uncommon`],[129,`Magikarp`,[`water`],`common`],[130,`Gyarados`,[`water`,`flying`],`rare`],[134,`Vaporeon`,[`water`],`rare`],[158,`Totodile`,[`water`],`uncommon`],[159,`Croconaw`,[`water`],`uncommon`],[160,`Feraligatr`,[`water`],`rare`],[258,`Mudkip`,[`water`],`uncommon`],[259,`Marshtomp`,[`water`,`ground`],`uncommon`],[260,`Swampert`,[`water`,`ground`],`rare`],[278,`Wingull`,[`water`,`flying`],`common`],[279,`Pelipper`,[`water`,`flying`],`uncommon`],[728,`Popplio`,[`water`],`uncommon`],[729,`Brionne`,[`water`],`uncommon`],[730,`Primarina`,[`water`,`fairy`],`rare`],[816,`Sobble`,[`water`],`uncommon`],[817,`Drizzile`,[`water`],`uncommon`],[818,`Inteleon`,[`water`],`rare`],[4,`Charmander`,[`fire`],`uncommon`],[5,`Charmeleon`,[`fire`],`uncommon`],[58,`Growlithe`,[`fire`],`common`],[59,`Arcanine`,[`fire`],`rare`],[77,`Ponyta`,[`fire`],`common`],[136,`Flareon`,[`fire`],`rare`],[155,`Cyndaquil`,[`fire`],`uncommon`],[156,`Quilava`,[`fire`],`uncommon`],[157,`Typhlosion`,[`fire`],`rare`],[255,`Torchic`,[`fire`],`common`],[256,`Combusken`,[`fire`,`fighting`],`uncommon`],[257,`Blaziken`,[`fire`,`fighting`],`rare`],[637,`Volcarona`,[`bug`,`fire`],`rare`],[725,`Litten`,[`fire`],`uncommon`],[726,`Torracat`,[`fire`],`uncommon`],[727,`Incineroar`,[`fire`,`dark`],`rare`],[813,`Scorbunny`,[`fire`],`common`],[814,`Raboot`,[`fire`],`uncommon`],[815,`Cinderace`,[`fire`],`rare`],[1,`Bulbasaur`,[`grass`,`poison`],`uncommon`],[2,`Ivysaur`,[`grass`,`poison`],`uncommon`],[3,`Venusaur`,[`grass`,`poison`],`rare`],[10,`Caterpie`,[`bug`],`common`],[11,`Metapod`,[`bug`],`common`],[12,`Butterfree`,[`bug`,`flying`],`uncommon`],[16,`Pidgey`,[`normal`,`flying`],`common`],[17,`Pidgeotto`,[`normal`,`flying`],`common`],[18,`Pidgeot`,[`normal`,`flying`],`uncommon`],[19,`Rattata`,[`normal`],`common`],[20,`Raticate`,[`normal`],`uncommon`],[41,`Zubat`,[`poison`,`flying`],`common`],[42,`Golbat`,[`poison`,`flying`],`uncommon`],[43,`Oddish`,[`grass`,`poison`],`common`],[44,`Gloom`,[`grass`,`poison`],`uncommon`],[45,`Vileplume`,[`grass`,`poison`],`rare`],[52,`Meowth`,[`normal`],`common`],[74,`Geodude`,[`rock`,`ground`],`common`],[95,`Onix`,[`rock`,`ground`],`uncommon`],[133,`Eevee`,[`normal`],`uncommon`],[135,`Jolteon`,[`electric`],`rare`],[143,`Snorlax`,[`normal`],`rare`],[175,`Togepi`,[`fairy`],`uncommon`],[176,`Togetic`,[`fairy`,`flying`],`uncommon`],[196,`Espeon`,[`psychic`],`rare`],[280,`Ralts`,[`psychic`,`fairy`],`common`],[281,`Kirlia`,[`psychic`,`fairy`],`uncommon`],[282,`Gardevoir`,[`psychic`,`fairy`],`rare`],[311,`Plusle`,[`electric`],`common`],[312,`Minun`,[`electric`],`common`],[359,`Absol`,[`dark`],`rare`],[700,`Sylveon`,[`fairy`],`rare`],[722,`Rowlet`,[`grass`,`flying`],`uncommon`],[723,`Dartrix`,[`grass`,`flying`],`uncommon`],[724,`Decidueye`,[`grass`,`ghost`],`rare`],[778,`Mimikyu`,[`ghost`,`fairy`],`rare`],[810,`Grookey`,[`grass`],`common`],[811,`Thwackey`,[`grass`],`uncommon`],[812,`Rillaboom`,[`grass`],`rare`],[823,`Corviknight`,[`flying`,`steel`],`rare`],[887,`Dragapult`,[`dragon`,`ghost`],`rare`],[926,`Fidough`,[`fairy`],`common`],[927,`Dachsbun`,[`fairy`],`uncommon`],[932,`Nacli`,[`rock`],`common`],[933,`Naclstack`,[`rock`],`uncommon`],[934,`Garganacl`,[`rock`],`rare`],[980,`Clodsire`,[`poison`,`ground`],`uncommon`],[996,`Frigibax`,[`dragon`,`ice`],`uncommon`],[997,`Arctibax`,[`dragon`,`ice`],`uncommon`],[998,`Baxcalibur`,[`dragon`,`ice`],`rare`],[144,`Articuno`,[`ice`,`flying`],`legendary`],[145,`Zapdos`,[`electric`,`flying`],`legendary`],[146,`Moltres`,[`fire`,`flying`],`legendary`],[249,`Lugia`,[`psychic`,`flying`],`legendary`],[250,`Ho-Oh`,[`fire`,`flying`],`legendary`],[150,`Mewtwo`,[`psychic`],`legendary`],[151,`Mew`,[`psychic`],`legendary`],[243,`Raikou`,[`electric`],`legendary`],[245,`Suicune`,[`water`],`legendary`],[378,`Regice`,[`ice`],`legendary`],[379,`Registeel`,[`steel`],`legendary`],[380,`Latias`,[`dragon`,`psychic`],`legendary`],[381,`Latios`,[`dragon`,`psychic`],`legendary`],[383,`Groudon`,[`ground`],`legendary`],[385,`Jirachi`,[`steel`,`psychic`],`legendary`],[483,`Dialga`,[`steel`,`dragon`],`legendary`],[484,`Palkia`,[`water`,`dragon`],`legendary`],[487,`Giratina`,[`ghost`,`dragon`],`legendary`],[491,`Darkrai`,[`dark`],`legendary`],[493,`Arceus`,[`normal`],`legendary`],[643,`Reshiram`,[`dragon`,`fire`],`legendary`],[644,`Zekrom`,[`dragon`,`electric`],`legendary`],[646,`Kyurem`,[`dragon`,`ice`],`legendary`],[716,`Xerneas`,[`fairy`],`legendary`],[717,`Yveltal`,[`dark`,`flying`],`legendary`],[785,`Tapu Koko`,[`electric`,`fairy`],`legendary`],[791,`Solgaleo`,[`psychic`,`steel`],`legendary`],[792,`Lunala`,[`psychic`,`ghost`],`legendary`],[802,`Marshadow`,[`fighting`,`ghost`],`legendary`],[888,`Zacian`,[`fairy`,`steel`],`legendary`],[889,`Zamazenta`,[`fighting`,`steel`],`legendary`],[890,`Eternatus`,[`poison`,`dragon`],`legendary`],[1007,`Koraidon`,[`fighting`,`dragon`],`legendary`],[1008,`Miraidon`,[`electric`,`dragon`],`legendary`],[152,`Chikorita`,[`grass`],`common`],[153,`Bayleef`,[`grass`],`uncommon`],[154,`Meganium`,[`grass`],`rare`],[252,`Treecko`,[`grass`],`common`],[253,`Grovyle`,[`grass`],`uncommon`],[254,`Sceptile`,[`grass`],`rare`],[387,`Turtwig`,[`grass`],`common`],[388,`Grotle`,[`grass`],`uncommon`],[389,`Torterra`,[`grass`,`ground`],`rare`],[390,`Chimchar`,[`fire`],`common`],[391,`Monferno`,[`fire`,`fighting`],`uncommon`],[392,`Infernape`,[`fire`,`fighting`],`rare`],[393,`Piplup`,[`water`],`common`],[394,`Prinplup`,[`water`],`uncommon`],[395,`Empoleon`,[`water`,`steel`],`rare`],[495,`Snivy`,[`grass`],`common`],[496,`Servine`,[`grass`],`uncommon`],[497,`Serperior`,[`grass`],`rare`],[498,`Tepig`,[`fire`],`common`],[499,`Pignite`,[`fire`,`fighting`],`uncommon`],[500,`Emboar`,[`fire`,`fighting`],`rare`],[501,`Oshawott`,[`water`],`common`],[502,`Dewott`,[`water`],`uncommon`],[503,`Samurott`,[`water`],`rare`],[147,`Dratini`,[`dragon`],`uncommon`],[148,`Dragonair`,[`dragon`],`uncommon`],[149,`Dragonite`,[`dragon`,`flying`],`rare`],[246,`Larvitar`,[`rock`,`ground`],`uncommon`],[247,`Pupitar`,[`rock`,`ground`],`uncommon`],[248,`Tyranitar`,[`rock`,`dark`],`rare`],[371,`Bagon`,[`dragon`],`uncommon`],[372,`Shelgon`,[`dragon`],`uncommon`],[373,`Salamence`,[`dragon`,`flying`],`rare`],[443,`Gible`,[`dragon`,`ground`],`uncommon`],[444,`Gabite`,[`dragon`,`ground`],`uncommon`],[445,`Garchomp`,[`dragon`,`ground`],`rare`],[92,`Gastly`,[`ghost`,`poison`],`common`],[93,`Haunter`,[`ghost`,`poison`],`uncommon`],[94,`Gengar`,[`ghost`,`poison`],`rare`],[179,`Mareep`,[`electric`],`common`],[180,`Flaaffy`,[`electric`],`uncommon`],[181,`Ampharos`,[`electric`],`rare`],[447,`Riolu`,[`fighting`],`uncommon`],[656,`Froakie`,[`water`],`uncommon`],[657,`Frogadier`,[`water`],`uncommon`],[658,`Greninja`,[`water`,`dark`],`rare`],[212,`Scizor`,[`bug`,`steel`],`rare`],[330,`Flygon`,[`ground`,`dragon`],`rare`],[350,`Milotic`,[`water`],`rare`],[442,`Spiritomb`,[`ghost`,`dark`],`rare`],[468,`Togekiss`,[`fairy`,`flying`],`rare`],[609,`Chandelure`,[`ghost`,`fire`],`rare`],[681,`Aegislash`,[`steel`,`ghost`],`rare`],[706,`Goodra`,[`dragon`],`rare`],[784,`Kommo-o`,[`dragon`,`fighting`],`rare`],[983,`Kingambit`,[`dark`,`steel`],`rare`]].map(([e,t,n,r])=>({id:e,name:t,types:n,tier:r,size:dp[r].size})),mp=new Map(pp.map(e=>[e.id,e]));function hp(e){return e.types.includes(`water`)?`sea`:e.types.includes(`fire`)?`volcano`:`land`}var gp=[{id:`friede`,name:`Captain Friede`,role:`Rising Volt Tacklers`,partner:25,pos:[2,18],lines:[`Welcome aboard, new tracker. Captain Pikachu and I run the Brave Olivine.`,`Our missions take us all over the world. Here, we start with the altar at the shrine.`,`A calm throw is a true throw. Sprint at a wild Pokémon and it will run.`]},{id:`liko`,name:`Liko`,role:`Rising Volt Tacklers`,partner:906,pos:[-7,9],lines:[`I am Liko. Sprigatito and I travel with the crew. Nice to meet you.`,`My pendant glows when something big is near. It points to the altar.`,`Sprigatito is shy, but it trusts a quiet trainer. Try the meadow first.`]},{id:`roy`,name:`Roy`,role:`Rising Volt Tacklers`,partner:909,pos:[7,9],lines:[`I am Roy! One day I will catch the black Rayquaza. Fuecoco and I train for it.`,`A legendary needs a Master Ball. Save your coins for one.`,`Fuecoco loves hot ground. Fire Pokémon live on the volcano island, west of here.`]},{id:`orla`,name:`Orla`,role:`Ship engineer`,partner:376,pos:[16,12],lines:[`I keep the Brave Olivine in the air. Metagross keeps me company in the engine room.`,`A lure calls wild Pokémon to you. Use one when the island feels empty.`,`If a ball fails, step back. A scared Pokémon is almost impossible to catch.`]},{id:`mollie`,name:`Mollie`,role:`Ship doctor`,partner:113,pos:[-14,13],lines:[`I am Mollie, the doctor. Chansey and I look after the crew.`,`Rest when you need it. A tired trainer throws badly.`,`Legendary Pokémon are not monsters. Stay calm and aim true.`]},{id:`murdock`,name:`Murdock`,role:`Ship cook`,partner:744,pos:[12,20],lines:[`Murdock here. I cook for the crew, and Rockruff eats most of it.`,`A full stomach makes a steady hand. Try the supply post by the camp.`,`The altar holds an old secret. Liko knows more than she says.`]},{id:`dot`,name:`Dot`,role:`Ship tech`,partner:912,pos:[19,17],lines:[`I am Dot. I run the ship systems, and I stream as Nidothing.`,`Quaxly keeps me on schedule. He is louder than I am.`,`Win a Gym badge and a new island opens. The airship at the dock can take you.`]},{id:`ludlow`,name:`Ludlow`,role:`Ship hand`,partner:195,pos:[-11,21],lines:[`Ludlow here. I fished these seas long before the Brave Olivine flew.`,`Quagsire and I take the slow paths. Slow is fine.`,`Walk to a stadium door for a badge. The Gym Masters wait inside.`]}],_p=[{id:`crew`,type:`talk`,npc:`friede`,title:`Join the Rising Volt Tacklers`,desc:`Talk to Captain Friede by the camp.`},{id:`sprigatito`,type:`catch`,species:906,title:`Liko’s partner`,desc:`Catch a Sprigatito in the meadow.`},{id:`fuecoco`,type:`catch`,species:909,title:`Roy’s fire partner`,desc:`Catch a Fuecoco on the volcano island.`},{id:`terapagos`,type:`catch`,species:1024,title:`The hidden Terapagos`,desc:`Catch Terapagos at the altar.`},{id:`rayquaza`,type:`catch`,species:384,title:`The black Rayquaza`,desc:`Catch the Rayquaza that circles the altar.`}];function vp(e){return mp.get(e)||null}var yp=new Ft,bp=new H;function xp(e){return String(e).replace(/^[0-9]+[_\s-]+/,``).replace(/[^a-z]/gi,``).toLowerCase()}function Sp(e){return e.getWorldPosition(new H)}function Cp(e,t){return e.getWorldPosition(bp),t.worldToLocal(bp.clone())}function wp(e,t,n){let r=null,i=.001,a=null,o=.001,s=0;for(let n of e)s+=Cp(n,t).x;s/=Math.max(1,e.length);for(let c of e){if(!n(xp(c.name)))continue;let e=Cp(c,t).x-s;e>i?(r=c,i=e):-e>o&&(a=c,o=-e)}return r&&a?{pos:r,neg:a}:null}var Tp=/tail|feeler|fin|wing|antenna|whisker|ear|horn|arm|hand|toe|finger|jaw|eye|mouth/;function Ep(e){let t=0;return e.traverse(e=>{e.isBone&&t++}),t}function Dp(e,t){if(e.length<4)return null;let n=e.map(e=>({bone:e,p:Cp(e,t)})),r=n.map(e=>e.p.y),i=Math.min(...r),a=Math.max(.001,Math.max(...r)-i),o=a*.06,s=n.filter(e=>e.p.y<=i+a*.3&&Math.abs(e.p.x)>o&&!Tp.test(xp(e.bone.name))&&Ep(e.bone)<=4),c=null;for(let e of s)if(!(e.p.x<=0))for(let t of s){if(t.p.x>=0||Math.abs(e.p.x+t.p.x)>e.p.x*.4||Math.abs(e.p.y-t.p.y)>a*.12)continue;let n=(e.p.y+t.p.y)*.5;(!c||n<c.level)&&(c={pos:e.bone,neg:t.bone,level:n})}return c}function Op(e,t){let n=null;return e.traverse(r=>{!n&&r!==e&&r.isBone&&t(xp(r.name))&&(n=r)}),n}function kp(e){let t=null,n=-1,r=(i,a)=>{i!==e&&i.isBone&&a>n&&(t=i,n=a);for(let e of i.children)r(e,a+1)};return r(e,0),t}var Ap=class{constructor(e){this.model=e,this.baseY=e.position.y,this.state=`idle`,this.time=Math.random()*12,this.phase=Math.random()*Math.PI*2,this.swing=0,this.gait=0,this.motion=0,this.rest=new Map,this.baseRot=e.rotation.clone(),e.updateMatrixWorld(!0);let t=[];e.traverse(e=>{e.isBone&&t.push(e)}),this.bones=t;let n=new nr().setFromObject(e);this.height=Math.max(.25,n.getSize(new H).y),this.stepRate=2.4/this.height**.35;let r=new Ft;e.getWorldQuaternion(r),this.axisX=new H(1,0,0).applyQuaternion(r).normalize(),this.axisY=new H(0,1,0).applyQuaternion(r).normalize(),this.axisZ=new H(0,0,1).applyQuaternion(r).normalize();for(let e of t){let t=new Ft;e.parent.getWorldQuaternion(t);let n=t.clone().invert();this.rest.set(e,{q:e.quaternion.clone(),axes:{x:this.axisX.clone().applyQuaternion(n).normalize(),y:this.axisY.clone().applyQuaternion(n).normalize(),z:this.axisZ.clone().applyQuaternion(n).normalize()}})}let i=wp(t,e,e=>/thigh|upleg|legj/.test(e))||wp(t,e,e=>/leg/.test(e)&&!/foot|toe|knee|mesh|lod|finger/.test(e))||Dp(t,e);if(i){let t=e=>/leg|shin|calf|knee|foot|ankle/.test(e);this.legs={pos:{thigh:i.pos,shin:Op(i.pos,t)},neg:{thigh:i.neg,shin:Op(i.neg,t)}};let n=e=>/foot|toe|ankle|paw/.test(e),r=Op(this.legs.pos.shin||this.legs.pos.thigh,n),a=Op(this.legs.neg.shin||this.legs.neg.thigh,n);this.feet=r&&a?{pos:r,neg:a}:null;let o=kp(i.pos)||this.legs.pos.shin||i.pos;this.legLength=Math.max(.06,Sp(i.pos).distanceTo(Sp(o))),this.legLength>this.height*.95&&(this.legLength=this.height*.95);let s=this.feet?this.feet.pos:this.legs.pos.shin||this.legs.pos.thigh,c=this.feet?this.feet.neg:this.legs.neg.shin||this.legs.neg.thigh;this.legVec={pos:Cp(s,e).sub(Cp(this.legs.pos.thigh,e)),neg:Cp(c,e).sub(Cp(this.legs.neg.thigh,e))}}else this.legs=null,this.feet=null,this.legVec=null,this.legLength=Math.max(.06,this.height*.4);let a=wp(t,e,e=>/arm|shoulder/.test(e)&&!/forearm|lowerarm/.test(e));if(a){this.arms={pos:a.pos,neg:a.neg};let e=new H(0,-1,0).applyQuaternion(r).normalize();for(let t of[a.pos,a.neg]){let n=kp(t);if(!n)continue;let r=Sp(n).sub(Sp(t)).normalize(),i=r.angleTo(e);if(i<.35)continue;let a=new H().crossVectors(r,e);if(a.lengthSq()<1e-6)continue;let o=this.rest.get(t);if(!o)continue;let s=new Ft;t.parent.getWorldQuaternion(s),a.applyQuaternion(s.invert()).normalize(),o.q.premultiply(new Ft().setFromAxisAngle(a,Math.min(i,1.35)))}}else this.arms=null;let o=wp(t,e,e=>/forearm|lowerarm/.test(e)&&!/hand|paw/.test(e));this.forearms=o?{pos:o.pos,neg:o.neg}:null;let s=wp(t,e,e=>/hand|paw/.test(e)&&!/foot|toe/.test(e));this.hands=s?{pos:s.pos,neg:s.neg}:null;let c=wp(t,e,e=>/wing/.test(e));this.wings=c;let l=t.find(e=>/hips$|hip$|waist|pelvis/.test(xp(e.name)))||this.legs?.pos.thigh,u=l?Cp(l,e):new H;this.tail=t.filter(e=>/tail/.test(xp(e.name))).map(t=>({bone:t,d:Cp(t,e).distanceTo(u)})).sort((e,t)=>e.d-t.d).slice(0,10).map(e=>e.bone),this.head=t.find(e=>/^head$|head$/.test(xp(e.name))&&!/fore/.test(xp(e.name)))||null,this.forward=1,this.head&&Cp(this.head,e).z<-.01&&(this.forward=-1)}setState(e){this.state=e}set(e,t,n){if(!e)return;let r=this.rest.get(e);r&&e.quaternion.copy(r.q).premultiply(yp.setFromAxisAngle(r.axes[t],n))}pose(e,t=0,n=0,r=0){if(!e)return;let i=this.rest.get(e);i&&(e.quaternion.copy(i.q),t&&e.quaternion.premultiply(yp.setFromAxisAngle(i.axes.x,t)),n&&e.quaternion.premultiply(yp.setFromAxisAngle(i.axes.y,n)),r&&e.quaternion.premultiply(yp.setFromAxisAngle(i.axes.z,r)))}update(e,t=0){this.time+=e;let n=this.state===`walk`||this.state===`run`,r=n?Math.max(0,t):0;this.motion+=(r-this.motion)*Math.min(1,e*6),this.gait+=((n&&this.motion>.05?1:0)-this.gait)*Math.min(1,e*7),this.gait<.002&&(this.gait=0);let i=this.motion;if(!this.legs&&!this.arms&&!this.wings&&!this.tail.length&&!this.head){let t=n?Math.sin(this.phase)*.07*this.gait:Math.sin(this.time*1.6)*.012,r=n?Math.abs(Math.sin(this.phase))*this.height*.05*this.gait:Math.sin(this.time*2.1)*this.height*.006;i>.05&&(this.phase+=e*Math.PI*2*Math.min(3.6,1+i*.6)),this.model.rotation.z=t,this.model.position.y=this.baseY+r;return}let a=Pt.clamp(i/(2.2*this.legLength),.9,4.2);i>.05&&(this.phase+=e*Math.PI*2*a);let o=i>.05?Math.min(.85,i/(4*this.legLength*a)):0,s=Math.min(.65,Math.asin(o))*this.gait,c=this.phase,l=Math.cos(c),u=Math.sin(c),d=-l*s;this.swing=d;let f=Math.min(.9,1.2*s),p=Math.max(0,-u)*f,m=Math.max(0,u)*f;if(this.legs&&(this.set(this.legs.pos.thigh,`x`,d),this.set(this.legs.neg.thigh,`x`,-d),this.set(this.legs.pos.shin,`x`,p),this.set(this.legs.neg.shin,`x`,m),this.feet&&(this.set(this.feet.pos,`x`,-p*.55),this.set(this.feet.neg,`x`,-m*.55))),this.arms){let e=d*.7,t=Math.sin(this.time*2.4)*(1-this.gait);this.pose(this.arms.pos,-e,0,-t*.16),this.pose(this.arms.neg,e,0,t*.16),this.forearms&&(this.pose(this.forearms.pos,-Math.abs(e)*.5-t*.45,0,0),this.pose(this.forearms.neg,-Math.abs(e)*.5-t*.45,0,0)),this.hands&&(this.pose(this.hands.pos,-e*.35-t*.35,0,t*.2),this.pose(this.hands.neg,e*.35-t*.35,0,-t*.2))}if(this.wings){let e=n?8+i*.8:4.4,t=Math.sin(this.time*e)*(n?.2+i*.03:.13);this.set(this.wings.pos,`z`,-t),this.set(this.wings.neg,`z`,t)}if(this.tail.length){let e=n?1.5+i*.12:1.2,t=n?2.4+i*.35:1.8;this.tail.forEach((n,r)=>{let i=Math.sin(this.time*t-r*.5)*(.16+r*.05)*e,a=Math.sin(this.time*t*2-r*.6)*.05*e;this.pose(n,a,i,0)})}let h=this.forward*Math.min(.12,i*.024)*this.gait,g=-u*.05*this.gait,_=l*.045*this.gait;if(this.model.rotation.x=this.baseRot.x+h,this.model.rotation.y=this.baseRot.y+_,this.model.rotation.z=this.baseRot.z+g,this.head){let e=Math.sin(c*2)*.035*this.gait,t=-_*.6+Math.sin(this.time*.6)*.03*(1-this.gait);this.pose(this.head,e-h*.55+Math.sin(this.time*1.4)*.02,t,0)}let v;if(this.legVec){let e=this.legVec.pos,t=this.legVec.neg,n=e.y*(1-Math.cos(d))+e.z*Math.sin(d),r=t.y*(1-Math.cos(-d))+t.z*Math.sin(-d);v=Math.max(n,r)}else v=-this.legLength*(1-Math.cos(d));let y=this.legLength*.25*Math.abs(h),b=Math.sin(this.time*1.8)*this.height*.006*(1-this.gait),x=this.legs?0:Math.sin(this.time*1.8)*this.height*.035;this.model.position.y=this.baseY+b+v+y+x}},jp=new nf,Mp=new cp;Mp.setDecoderPath(`/horizon/draco/`),jp.setDRACOLoader(Mp);var Np=new Map([[668,`668-M.glb`]]);function Pp(e){return!e||e.startsWith(`http://`)||e.startsWith(`https://`)?e:`https://`+e.replace(/^\/+/,``)}var Fp=class{constructor(){this.urls=new Map}load(){for(let e of pp){let t=Np.get(e.id)||`${e.id}.glb`;this.urls.set(e.id,Pp(up+t))}return console.info(`[Pokémon Horizon] ${this.urls.size} models indexed for the Horizons roster.`),this}urlFor(e){return this.urls.get(e)||`https://raw.githubusercontent.com/Pokemon-3D-api/assets/main/models/opt/regular/`+e+`.glb`}has(e){return this.urls.size===0||this.urls.has(e)}};function Ip(e,t){for(let n of t){let t=e.find(e=>n.test(e.name));if(t)return t}return null}var Lp=new Map([[25,-Math.PI/2],[921,-Math.PI/2]]);function Rp(e,t){let n=Lp.get(t.id);n&&(e.rotation.x+=n),e.updateMatrixWorld(!0);let r=new nr().setFromObject(e),i=r.getSize(new H),a=t.size/Math.max(i.y,1e-4);e.scale.multiplyScalar(a),e.updateMatrixWorld(!0),r.setFromObject(e);let o=r.getCenter(new H);return e.position.x-=o.x,e.position.z-=o.z,e.position.y-=r.min.y,t.id===384&&e.traverse(e=>{if(!e.isMesh)return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e&&(e.color&&e.color.multiplyScalar(.2),e.emissive&&e.emissive.multiplyScalar(.15))}),e.traverse(e=>{if(!e.isMesh)return;e.castShadow=!0,e.receiveShadow=!1,e.frustumCulled=!0;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e&&(e.shadowSide=0)}),e}function Zz(scene){scene.updateMatrixWorld(!0);var b=new nr().setFromObject(scene),h=Math.max(.25,b.max.y-b.min.y),top=b.min.y+h*.2,cx=(b.min.x+b.max.x)/2,v=new H();scene.traverse(function(o){if(!o.isMesh||!o.geometry||!o.geometry.attributes||!o.geometry.attributes.position)return;var pos=o.geometry.attributes.position,moved=0;for(var i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i);o.localToWorld(v);if(v.y<top){v.x=cx+(v.x-cx)*.6;v.y=b.min.y+(v.y-b.min.y)*1.55;o.worldToLocal(v);pos.setXYZ(i,v.x,v.y,v.z);moved++}}if(moved){pos.needsUpdate=!0;o.geometry.computeBoundingBox();o.geometry.computeBoundingSphere()}})}var zp=class{constructor(e){this.dex=e,this.cache=new Map,this.failed=new Set}async get(e){if(this.cache.has(e.id))return this.cache.get(e.id);let t=jp.loadAsync(this.dex.urlFor(e.id)).then(t=>(Rp(t.scene,e),e.id===906&&Zz(t.scene),hzTuneModel(t.scene),t)).catch(t=>(console.warn(`[Pokémon Horizon] Could not load #${e.id} ${e.name}`,t),this.failed.add(e.id),null));return this.cache.set(e.id,t),t}async preload(e,t){await this.get(e),t&&t()}},Bp=null;function Vp(){if(Bp)return Bp;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);return t.fillStyle=`rgba(255,255,255,0.92)`,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.fill(),t.fillStyle=`#e2453a`,t.font=`bold 92px system-ui, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`!`,64,70),Bp=new Ta(e),Bp.colorSpace=Ue,Bp}function Hp(e){let t=new Mn,n=fp[e.types[0]]||`#b9b6a6`,r=new J({color:n,roughness:.7,flatShading:!0}),i=new K(new Ra(.45,12,10),r);i.position.y=.45,i.scale.set(1,.95,1),i.castShadow=!0,t.add(i);let a=new K(new Ra(.32,12,10),r);a.position.set(0,1.02,.08),a.castShadow=!0,t.add(a);let o=new J({color:n,roughness:.7,flatShading:!0});for(let e of[-1,1]){let n=new K(new ja(.1,.4,4),o);n.position.set(e*.16,1.32,.02),n.rotation.z=e*.24,n.castShadow=!0,t.add(n)}let s=new J({color:1710624,roughness:.3});for(let e of[-1,1]){let n=new K(new Ra(.055,8,6),s);n.position.set(e*.12,1.06,.28),t.add(n)}let c=e.size/1.5;return t.scale.setScalar(c),t}var Up=class{constructor({species:e,gltf:t,scene:n,position:r,home:i,isLegendary:a=!1,aquatic:o=!1}){this.species=e,this.scene=n,this.aquatic=o,this.airborne=!!(e.types&&e.types.indexOf(`flying`)>=0),this.hover=Math.max(1.1,Math.min(2.8,.75+e.size*.9)),this.home=i?i.clone():r.clone(),this.isLegendary=a,this.source=t?t.scene:null,this.frozen=!1,this.removed=!1,this.state=`idle`,this.stateTimer=1+Math.random()*2,this.nearTime=0,this.target=r.clone(),this.animTime=Math.random()*10,this.facing=Math.random()*Math.PI*2,this.procedural=!1,this.root=new Mn,this.root.position.copy(r),this.body=new Mn,this.root.add(this.body);let s;if(t){s=ef(t.scene);let e=t.animations||[],n=Ip(e,[/idle/i,/wait/i,/breath/i,/default/i]),r=Ip(e,[/walk/i,/step/i,/move/i]),i=Ip(e,[/run/i,/gallop/i]);let flyClip=this.airborne?Ip(e,[/fly/i,/hover/i,/float/i,/air/i,/glide/i]):null;flyClip&&(n=flyClip),n||r||i?(this.mixer=new Es(s),this.actions={},n&&(this.actions.idle=this.mixer.clipAction(n)),r&&(this.actions.walk=this.mixer.clipAction(r)),i&&(this.actions.run=this.mixer.clipAction(i)),this.actions.idle=this.actions.idle||this.actions.walk||this.actions.run,this.actions.walk=this.actions.walk||this.actions.idle,this.actions.run=this.actions.run||this.actions.walk,this.procedural=!this.actions.idle,this.play(`idle`,0)):this.procedural=!0}else s=Hp(e),this.procedural=!0;this.model=s,this.body.add(s),this.rig=this.procedural?new Ap(s):null;let c=new oi(new Kr({map:Vp(),transparent:!0,depthWrite:!1,depthTest:!1}));c.scale.setScalar(.6),c.position.y=e.size+.55,c.visible=!1,this.alert=c,this.root.add(c),this.root.rotation.y=this.facing,this.airborne?this.root.position.y=Math.max(0,sd(r.x,r.z))+this.hover:o&&(this.root.position.y=-.15),this.scene.add(this.root)}play(e,t=.25){if(!this.actions)return;let n=this.actions[e];n&&n!==this.current&&(this.current&&this.current.fadeOut(t),n.reset().setEffectiveWeight(1).fadeIn(t).play(),this.current=n)}setFrozen(e){this.frozen=e,e&&(this.state=`idle`,this.play(`idle`,.2))}hide(){this.root.visible=!1}show(){this.root.visible=!0,this.root.scale.setScalar(1)}startFlee(){this.nearTime>=10&&(this.state=`flee`,this.stateTimer=3.2,this.alert.visible=!0,this.play(`run`))}faceTowards(e,t,n){let r=Math.atan2(e,t)-this.root.rotation.y;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;this.root.rotation.y+=r*Math.min(1,n*8)}moveTowards(e,t,n,r){let i=e-this.root.position.x,a=t-this.root.position.z,o=Math.hypot(i,a);if(o<.4)return!0;let s=this.root.position.x+i/o*n*r,c=this.root.position.z+a/o*n*r;return(this.airborne?Math.hypot(s,c)>390:this.aquatic?!ad(s,c,1):!cd(s,c,1.1))||(this.root.position.x=s,this.root.position.z=c,this.root.position.y=this.airborne?Math.max(0,sd(s,c))+this.hover:this.aquatic?-.15:sd(s,c),this.faceTowards(i,a,r),!1)}pickWanderPoint(){let e=Math.random()*Math.PI*2,t=this.airborne?3+Math.random()*7:2+Math.random()*6,n=this.home.x+Math.cos(e)*t,r=this.home.z+Math.sin(e)*t;return this.airborne?Math.hypot(n,r)>390?this.home.clone():new H(n,0,r):cd(n,r,1.4)?new H(n,sd(n,r),r):this.home.clone()}update(e,t,n){if(this.removed||this.frozen||!this.root.visible){this.mixer&&this.mixer.update(e*.2),this.rig&&(this.rig.setState(`idle`),this.rig.update(e*.4,0));return}this.mixer&&this.mixer.update(e);let r=t.x-this.root.position.x,i=t.z-this.root.position.z,a=Math.hypot(r,i);let r1=a<3.6||a<9.5&&n;r1?(this.nearTime=(this.nearTime||0)+e):this.nearTime=0,r1&&this.nearTime>=10&&this.state!==`flee`&&(this.state=`flee`,this.stateTimer=2.6,this.alert.visible=!0,this.play(`run`));let o=this.root.position.x,s=this.root.position.z;if(this.state===`flee`){this.stateTimer-=e;let t=new H(-r,0,-i).normalize().multiplyScalar(10);this.moveTowards(this.root.position.x+t.x,this.root.position.z+t.z,5.4,e),(this.stateTimer<=0||a>20)&&(this.state=`idle`,this.stateTimer=1.4,this.alert.visible=!1,this.home.copy(this.root.position),this.play(`idle`),this.nearTime=0)}else if(this.state===`wander`){let t=this.moveTowards(this.target.x,this.target.z,1.5,e);this.play(`walk`),t&&(this.state=`idle`,this.stateTimer=1+Math.random()*3,this.play(`idle`))}else this.stateTimer-=e,this.play(`idle`),a<13&&this.faceTowards(r,i,e),this.stateTimer<=0&&(this.state=`wander`,this.target=this.pickWanderPoint(),this.play(`walk`));if(this.rig){let t=e>0?Math.hypot(this.root.position.x-o,this.root.position.z-s)/e:0;this.rig.setState(this.state===`flee`?`run`:this.state===`wander`?`walk`:`idle`),this.rig.update(e,t)}this.animTime+=e*(this.state===`flee`?14:this.state===`wander`?9:2.6),this.alert.position.y=this.species.size+.55+Math.sin(this.animTime*3)*.06,this.airborne?(this.root.position.y=Math.max(0,sd(this.root.position.x,this.root.position.z))+this.hover+Math.sin(this.animTime*1.5)*.2,this.body.rotation.z+=(Math.sin(this.animTime*(this.state===`wander`?4.5:2.2))*(this.state===`flee`?.26:.12)-this.body.rotation.z)*Math.min(1,e*3),this.body.rotation.x+=(Math.sin(this.animTime*2)*.05-this.body.rotation.x)*Math.min(1,e*3)):this.aquatic&&(this.root.position.y=-.15+Math.sin(this.animTime*1.6)*.07)}dispose(){this.removed=!0,this.mixer&&this.mixer.stopAllAction(),this.scene.remove(this.root),this.root.traverse(e=>{e.isMesh&&e.material&&e.material.map&&e.material.userData.portraitMap&&e.material.map.dispose()}),this.alert.material.dispose()}},Wp=new H;function Gp(e,t,n=19,r=Pt.degToRad(28)){let i=t.getWorldDirection(Wp).clone(),a=null,o=1/0;for(let s of e){if(s.removed||s.frozen||!s.root.visible)continue;let e=s.root.position.clone().add(new H(0,s.species.size*.55,0)).sub(t.position),c=e.length();if(c>n)continue;let l=e.normalize().dot(i),u=Math.acos(Math.min(1,Math.max(-1,l)));if(u>r)continue;let d=c*(1+u*1.6);d<o&&(o=d,a=s)}return a}function Kp(e,t){let n=dp[e.species.tier].chance;return e.state===`flee`&&(n-=.14),t||(n+=.06),e.state===`idle`&&(n+=.04),Math.max(.05,Math.min(.96,n))}var qp=class{constructor(e,t,n){this.scene=e,this.dex=t,this.cache=n,this.wilds=[],this.maxWilds=20,this.pending=0,this.spawnTimer=.6,this.caughtIds=new Set,this.legendaryAlive=!1,this.random=Gu(Date.now()|0)}eligibleSpecies(e=`land`){return pp.filter(t=>t.tier!==`legendary`&&!this.cache.failed.has(t.id)&&this.dex.has(t.id)&&hp(t)===e)}pickSpecies(e=`land`){let t=this.eligibleSpecies(e);if(!t.length)return null;let n=new Map;for(let e of this.wilds)n.set(e.species.id,(n.get(e.species.id)||0)+1);let r=0,i=t.map(e=>{let t=dp[e.tier].weight;return(n.get(e.id)||0)>=2&&(t=0),this.caughtIds.has(e.id)&&(t*=.5),r+=t,t});if(r<=0)return t[Math.floor(this.random()*t.length)];let a=this.random()*r;for(let e=0;e<t.length;e++)if(a-=i[e],a<=0)return t[e];return t[t.length-1]}pickLegendary(e){if(!(Math.hypot(e.x-Uu.x,e.z-Uu.z)<55)||this.legendaryAlive)return null;let t=pp.filter(e=>e.tier===`legendary`&&!this.caughtIds.has(e.id)&&this.dex.has(e.id)&&!this.cache.failed.has(e.id));return!t.length||this.random()>.3?null:t[Math.floor(this.random()*t.length)]}findSpawnPoint(e,t=`land`){for(let n=0;n<28;n++){let n=this.random()*Math.PI*2,r=t===`sea`?14+this.random()*46:18+this.random()*70,i=e.x+Math.cos(n)*r,a=e.z+Math.sin(n)*r;if(!(Math.hypot(i,a)>400)){if(t===`sea`){if(!ad(i,a,1.2))continue;return new H(i,-.15,a)}if(cd(i,a,1.6)){if(t===`volcano`){if(!id(i,a))continue}else if(id(i,a))continue;if(!(Math.hypot(i,a-8)<10))return new H(i,sd(i,a),a)}}}return null}async spawn(e,t=null,n=null){if(this.pending+this.wilds.length>=this.maxWilds+1)return null;this.pending++;try{let r=t,i=n,a=!1,o=!1;if(!r){let t=this.pickLegendary(e);t&&(r=t,a=!0)}if(!r){let t=[`land`,`sea`,`volcano`];for(let e=t.length-1;e>0;e--){let n=Math.floor(this.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}for(let n of t){let t=this.findSpawnPoint(e,n),a=t?this.pickSpecies(n):null;if(a){r=a,i=t,o=n===`sea`;break}}if(!r)return null}if(!i){if(a){let e=this.random()*Math.PI*2,t=7+this.random()*8;i=new H(Uu.x+Math.cos(e)*t,0,Uu.z+Math.sin(e)*t),i.y=sd(i.x,i.z)}else return null}let s=await this.cache.get(r);if(this.wilds.length>=this.maxWilds+1)return null;let c=new Up({species:r,gltf:s,scene:this.scene,position:i,isLegendary:a,aquatic:o});return a&&(this.legendaryAlive=!0),this.wilds.push(c),c}finally{this.pending--}}async fill(e,t=12){let n=[];for(let r=0;r<t;r++)n.push(this.spawn(e));await Promise.all(n)}remove(e){e.isLegendary&&(this.legendaryAlive=!1),e.dispose(),this.wilds=this.wilds.filter(t=>t!==e)}update(e,t,n){for(let r of this.wilds)r.update(e,t,n);for(let e of[...this.wilds])e.frozen||Math.hypot(e.root.position.x-t.x,e.root.position.z-t.z)>170&&this.remove(e);this.spawnTimer-=e,this.spawnTimer<=0&&(this.spawnTimer=.55,this.wilds.length+this.pending<this.maxWilds&&this.spawn(t))}dispose(){for(let e of this.wilds)e.dispose();this.wilds=[]}},Jp=new Map;function Yp(e){return String(e||``).split(`-`).filter(Boolean).map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(` `)}function Xp(e){if(Jp.has(e))return Jp.get(e);let t=(async()=>{try{let t=new AbortController,n=setTimeout(()=>t.abort(),7e3),r=await fetch(`https://pokeapi.co/api/v2/pokemon/${e}/`,{signal:t.signal});if(clearTimeout(n),!r.ok)throw Error(`PokéAPI responded ${r.status}`);let i=await r.json();return{name:Yp(i.name),types:(i.types||[]).map(e=>Yp(e.type.name)),abilities:(i.abilities||[]).map(e=>`${Yp(e.ability.name)}${e.is_hidden?` (hidden)`:``}`)}}catch(t){return console.warn(`[Pokémon Horizon] PokéAPI data unavailable for #${e}`,t),null}})();return Jp.set(e,t),t}function Zp(e,t){for(let n of t){let t=e.find(e=>n.test(e.name));if(t)return t}return null}function Qp(e){let t=document.createElement(`canvas`);t.width=512,t.height=160;let n=t.getContext(`2d`);n.fillStyle=`rgba(22, 30, 34, 0.82)`,n.strokeStyle=`rgba(255, 226, 176, 0.9)`,n.lineWidth=6,n.beginPath(),n.moveTo(34,8),n.lineTo(478,8),n.quadraticCurveTo(504,8,504,34),n.lineTo(504,110),n.quadraticCurveTo(504,144,478,144),n.lineTo(34,144),n.quadraticCurveTo(8,144,8,110),n.lineTo(8,34),n.quadraticCurveTo(8,8,34,8),n.closePath(),n.fill(),n.stroke(),n.textAlign=`center`,n.fillStyle=`#ffe9c2`,n.font=`bold 52px Outfit, system-ui, sans-serif`,n.fillText(e.name,256,76),n.fillStyle=`#9fd8ff`,n.font=`500 34px Outfit, system-ui, sans-serif`,n.fillText(e.role,256,122);let r=new Ta(t);return r.colorSpace=Ue,r}function $p(e,t){if(cd(e,t,1.2))return new H(e,sd(e,t),t);for(let n=2;n<=16;n+=2)for(let r=0;r<8;r++){let i=r/8*Math.PI*2,a=e+Math.cos(i)*n,o=t+Math.sin(i)*n;if(cd(a,o,1.2))return new H(a,sd(a,o),o)}return new H(e,sd(e,t),t)}var em=class{constructor({def:e,scene:t,partnerGltf:n,partnerSpecies:r}){this.def=e,this.scene=t,this.partnerInfo=null,this.lineIndex=0,this.root=new Mn,this.root.position.copy($p(e.pos[0],e.pos[1])),this.root.rotation.y=Math.random()*Math.PI*2,this.actor=new qd(e.id),this.root.add(this.actor.root),this.home=this.root.position.clone(),this.target=this.home.clone(),this.state=`idle`,this.timer=1+Math.random()*3,this.phase=Math.random()*10,this.speed=0;let i=new oi(new Kr({map:Qp(e),transparent:!0,depthWrite:!1}));if(i.scale.set(3.1,.97,1),i.position.y=2.45,i.material.opacity=0,this.plate=i,this.root.add(i),n&&r){let e=new Mn;e.position.set(.95,0,.15),e.scale.setScalar(.88);let t=ef(n.scene);e.add(t),e.rotation.y=-.5,e.userData.partnerName=r.name;let i=Zp(n.animations||[],[/idle/i,/wait/i,/breath/i,/default/i]);i?(this.partnerMixer=new Es(t),this.partnerMixer.clipAction(i).play()):this.partnerRig=new Ap(t),this.partner=e,this.partnerBaseY=e.position.y,this.root.add(e)}this.scene.add(this.root)}talk(){let e=this.def.lines||[`…`],t=e[this.lineIndex%e.length];return this.lineIndex++,t}pickPoint(){let e=Math.random()*Math.PI*2,t=1.4+Math.random()*3.6,n=this.home.x+Math.cos(e)*t,r=this.home.z+Math.sin(e)*t;return cd(n,r,1.2)?new H(n,sd(n,r),r):this.home.clone()}moveTowards(e,t,n,r){let i=e-this.root.position.x,a=t-this.root.position.z,o=Math.hypot(i,a);if(o<.25)return!0;let s=this.root.position.x+i/o*n*r,c=this.root.position.z+a/o*n*r;if(!cd(s,c,1.1))return!0;this.root.position.set(s,sd(s,c),c),this.speed=n;let l=Math.atan2(i,a)-this.root.rotation.y;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;return this.root.rotation.y+=l*Math.min(1,r*7),!1}update(e,t,n){let r=t.x-this.root.position.x,i=t.z-this.root.position.z,a=Math.hypot(r,i);if(this.speed=0,this.state===`walk`?this.moveTowards(this.target.x,this.target.z,1.35,e)&&(this.state=`idle`,this.timer=2+Math.random()*4):(this.timer-=e,this.timer<=0&&(Math.random()<.55?(this.state=`walk`,this.target=this.pickPoint()):this.timer=2.5+Math.random()*4)),this.state!==`walk`&&a<7){let t=Math.atan2(r,i)-this.root.rotation.y;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;this.root.rotation.y+=t*Math.min(1,e*3.4)}let o=this.speed>.1;this.actor.setState(o?`walk`:`idle`),this.actor.update(e),this.partner&&(this.partnerMixer&&this.partnerMixer.update(e),this.partnerRig?(this.partnerRig.setState(this.state===`walk`?`walk`:`idle`),this.partnerRig.update(e,this.speed)):this.partner.position.y=this.partnerBaseY+Math.sin(n*2.4+this.phase)*.04);let s=+(a<22);this.plate.material.opacity+=(s-this.plate.material.opacity)*Math.min(1,e*5),this.plate.position.y=2.45+Math.sin(n*1.6+this.phase)*.03}get partnerName(){return this.partner?this.partner.userData.partnerName:null}},tm=class{constructor(e,t){this.scene=e,this.cache=t,this.list=[]}async spawnAll(){let e=gp.map(async e=>{let t=vp(e.partner),n=t?await this.cache.get(t):null;n||console.warn(`[Pokémon Horizon] ${e.name} has no partner model.`);let r=new em({def:e,scene:this.scene,partnerGltf:n,partnerSpecies:n?t:null});return this.list.push(r),t&&Xp(e.partner).then(e=>{r.partnerInfo=e}),r});return await Promise.all(e),console.info(`[Pokémon Horizon] ${this.list.length} character NPCs placed on the island.`),this.list}nearest(e,t=4.2){let n=null,r=t;for(let t of this.list){let i=Math.hypot(t.root.position.x-e.x,t.root.position.z-e.z);i<r&&(r=i,n=t)}return n}update(e,t,n){for(let r of this.list)r.update(e,t,n)}},nm=e=>document.getElementById(e),$={},rm={};function im(e){rm=e,$={loading:nm(`loadingScreen`),loadingText:nm(`loadingText`),loadingBar:nm(`loadingBar`),loadingPct:nm(`loadingPct`),title:nm(`titleScreen`),start:nm(`startBtn`),continueBtn:nm(`continueBtn`),hud:nm(`hud`),ballCount:nm(`ballCount`),ballLabel:nm(`ballLabel`),coinCount:nm(`coinCount`),dexCount:nm(`dexCount`),dexTotal:nm(`dexTotal`),dexBtn:nm(`dexBtn`),soundBtn:nm(`soundBtn`),prompt:nm(`prompt`),crosshair:nm(`crosshair`),questStep:nm(`questStep`),questTitle:nm(`questTitle`),questDesc:nm(`questDesc`),party:nm(`party`),toasts:nm(`toasts`),dexPanel:nm(`dexPanel`),dexGrid:nm(`dexGrid`),dexCaught:nm(`dexCaught`),dexClose:nm(`dexCloseBtn`),pause:nm(`pausePanel`),resume:nm(`resumeBtn`),menu:nm(`pauseMenuBtn`),shopBtn:nm(`shopBtn`),shopPanel:nm(`shopPanel`),shopGrid:nm(`shopGrid`),shopCoins:nm(`shopCoins`),shopStock:nm(`shopStock`),shopClose:nm(`shopCloseBtn`)},$.start.addEventListener(`click`,()=>{rm.onStart?.()}),$.continueBtn.addEventListener(`click`,()=>{rm.onContinue?.()}),$.dexBtn.addEventListener(`click`,()=>rm.onToggleDex?.()),$.dexClose.addEventListener(`click`,()=>rm.onToggleDex?.()),$.soundBtn.addEventListener(`click`,()=>rm.onSound?.()),$.resume.addEventListener(`click`,()=>rm.onResume?.()),$.menu?.addEventListener(`click`,()=>rm.onMenu?.()),$.shopBtn.addEventListener(`click`,()=>rm.onToggleShop?.()),$.shopClose.addEventListener(`click`,()=>rm.onToggleShop?.())}function am(e,t){$.loadingText.textContent=e;let n=Math.round(t*100);$.loadingBar.style.width=`${n}%`,$.loadingPct.textContent=`${n}%`}function om(){$.loading.classList.add(`hidden`)}function sm(e){$.continueBtn.classList.toggle(`hidden`,!e),$.title.classList.remove(`hidden`)}function cm(){$.title.classList.add(`hidden`)}function lm(){$.hud.classList.remove(`hidden`)}function um(){$.hud.classList.add(`hidden`)}function dm({balls:e,ballLabel:t,coins:n,caught:r,total:i}){$.ballCount.textContent=String(e),$.ballLabel.textContent=(t||`Poké Ball`).toUpperCase(),$.coinCount.textContent=String(n),$.dexCount.textContent=String(r),$.dexTotal.textContent=String(i)}function fm({step:e,total:t,title:n,desc:r}){$.questStep.textContent=`${e} / ${t}`,$.questTitle.textContent=n,$.questDesc.textContent=r}function pm(e){if($.party.innerHTML=``,!e.length){let e=document.createElement(`div`);e.className=`party-empty`,e.textContent=`No Pokémon caught yet`,$.party.appendChild(e)}else for(let t of e){let e=document.createElement(`div`);if(e.className=`party-slot`,e.title=t.species.name,t.portrait){let n=document.createElement(`img`);n.src=t.portrait,n.alt=t.species.name,e.appendChild(n)}else{let n=document.createElement(`span`);n.className=`party-badge`,n.style.background=fp[t.species.types[0]]||`#888`,n.textContent=t.species.name.slice(0,1),e.appendChild(n)}let n=document.createElement(`span`);n.className=`party-name`,n.textContent=t.species.name,e.appendChild(n),$.party.appendChild(e)}}var mm=null;function hm(e,t=`idle`){let n=e?`${t}:${e}`:``;n!==mm&&(mm=n,e?($.prompt.innerHTML=e,$.prompt.classList.remove(`hidden`),$.crosshair.classList.toggle(`on-target`,t===`target`)):($.prompt.classList.add(`hidden`),$.crosshair.classList.remove(`on-target`)))}function gm(e,t=`info`,n=3400){let r=document.createElement(`div`);r.className=`toast ${t}`,r.textContent=e,$.toasts.appendChild(r),setTimeout(()=>{r.classList.add(`out`),setTimeout(()=>r.remove(),420)},n)}function _m(e){return e.map(e=>`<span class="chip" style="--chip:${fp[e]||`#999`}">${e}</span>`).join(``)}function vm(e,t){let n=0;$.dexGrid.innerHTML=``;let r=[...pp].sort((e,t)=>e.id-t.id);for(let i of r){let r=e.has(i.id);r&&n++;let a=document.createElement(`div`);a.className=`dex-card ${r?`found`:`locked`}`;let o=r?t.get(i.id):null,s=o?`<img src="${o}" alt="${i.name}" loading="lazy">`:`<span class="dex-q">?</span>`;a.innerHTML=`
      <div class="dex-thumb" style="--tier:${dp[i.tier].color}">${s}</div>
      <div class="dex-meta">
        <span class="dex-num">#${String(i.id).padStart(3,`0`)} · ${dp[i.tier].label}</span>
        <strong>${r?i.name:`???`}</strong>
        <div class="dex-types">${r?_m(i.types):`<span class="chip unknown">unknown</span>`}</div>
      </div>`,$.dexGrid.appendChild(a)}$.dexCaught.textContent=`${n} / ${pp.length}`,$.dexPanel.classList.remove(`hidden`)}function ym(){$.dexPanel.classList.add(`hidden`)}function bm(e){$.shopCoins.textContent=String(e.coins),$.shopStock.textContent=e.stock,$.shopGrid.innerHTML=``;for(let t of e.items){let n=document.createElement(`div`);n.className=`shop-item${t.featured?` featured`:``}`;let r=t.disabled||e.coins<t.price,i=t.qtyLabel?`<b>${t.qtyLabel}</b>`:``,a=t.note?` <em class="owned">${t.note}</em>`:``,o=t.owned?`Owned`:`${t.price} coins`;n.innerHTML=`
      <div class="shop-icon"><span class="shop-ball" style="--ball:${t.color||`#e8453c`}"></span>${i}</div>
      <div class="shop-info">
        <strong>${t.name}${a}</strong>
        <p>${t.blurb}</p>
      </div>
      <button class="btn primary shop-buy" data-item="${t.id}"${r?` disabled`:``}>${o}</button>`,$.shopGrid.appendChild(n)}$.shopGrid.querySelectorAll(`.shop-buy`).forEach(e=>{e.addEventListener(`click`,()=>rm.onBuy?.(e.dataset.item))})}function xm(e){bm(e),$.shopPanel.classList.remove(`hidden`)}function Sm(e){bm(e)}function Cm(){$.shopPanel.classList.add(`hidden`)}function wm(e){$.pause.classList.toggle(`hidden`,!e)}function Tm(e){let t=$.soundBtn.querySelector(`.btn-ico`);t?t.textContent=e?`🔊`:`🔇`:$.soundBtn.textContent=e?`🔊`:`🔇`,$.soundBtn.classList.toggle(`off`,!e)}var Em=null,Dm=null,Om=null,km=null;function Am(e){if(!e)return null;try{if(!Em){Em=new Ru({antialias:!0,alpha:!1,preserveDrawingBuffer:!0}),Em.setSize(256,256,!1),Em.outputColorSpace=Ue,Em.toneMapping=4,Em.toneMappingExposure=1.15,Em.setClearColor(860464,1),Dm=new Vn,Dm.add(new Lo(0xdff0ff,7176028,2.1));let e=new ns(0xfff1d4,3.4);e.position.set(3,5,4),Dm.add(e);let t=new ns(9427199,2.6);t.position.set(-4,3,-3),Dm.add(t),Om=new Yo(30,1,.01,100)}km&&=(Dm.remove(km),null);let t=ef(e);t.updateMatrixWorld(!0);let n=new nr().setFromObject(t).getBoundingSphere(new Dr);if(!Number.isFinite(n.radius)||n.radius<=0)return null;t.position.sub(n.center),Dm.add(t),km=t;let r=n.radius/Math.sin(Pt.degToRad(15))*.92,i=new H(.55,.32,.78).normalize().multiplyScalar(r);return Om.position.copy(i),Om.lookAt(0,0,0),Om.updateMatrixWorld(),Em.render(Dm,Om),Em.domElement.toDataURL(`image/jpeg`,.82)}catch(e){return console.warn(`[Pokémon Horizon] Portrait capture failed`,e),null}}var jm=new class{constructor(){this.enabled=!0,this.ctx=null,this.noiseBuffer=null}ensure(){if(!this.enabled)return null;if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx.state===`suspended`&&this.ctx.resume(),this.ctx}noise(){let e=this.ensure();if(!e)return null;if(!this.noiseBuffer){let t=e.createBuffer(1,e.sampleRate*.6,e.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;this.noiseBuffer=t}let t=e.createBufferSource();return t.buffer=this.noiseBuffer,t}tone(e,t,{type:n=`sine`,gain:r=.12,delay:i=0,glide:a=null}={}){let o=this.ensure();if(!o)return;let s=o.currentTime+i,c=o.createOscillator(),l=o.createGain();c.type=n,c.frequency.setValueAtTime(e,s),a&&c.frequency.exponentialRampToValueAtTime(a,s+t),l.gain.setValueAtTime(1e-4,s),l.gain.exponentialRampToValueAtTime(r,s+.015),l.gain.exponentialRampToValueAtTime(1e-4,s+t),c.connect(l).connect(o.destination),c.start(s),c.stop(s+t+.05)}throw(){let e=this.ensure();if(!e)return;let t=this.noise();if(!t)return;let n=e.createBiquadFilter();n.type=`bandpass`,n.frequency.setValueAtTime(1600,e.currentTime),n.frequency.exponentialRampToValueAtTime(320,e.currentTime+.35);let r=e.createGain();r.gain.setValueAtTime(.18,e.currentTime),r.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.36),t.connect(n).connect(r).connect(e.destination),t.start(),t.stop(e.currentTime+.4)}hit(){this.tone(520,.12,{type:`square`,gain:.09,glide:180})}caught(){this.tone(523.25,.16,{type:`triangle`,gain:.14}),this.tone(659.25,.16,{type:`triangle`,gain:.14,delay:.11}),this.tone(783.99,.24,{type:`triangle`,gain:.14,delay:.22}),this.tone(1046.5,.5,{type:`sine`,gain:.1,delay:.34})}fail(){this.tone(330,.18,{type:`sawtooth`,gain:.07,glide:190}),this.tone(180,.28,{type:`sine`,gain:.09,delay:.14})}pickup(){this.tone(880,.1,{type:`sine`,gain:.1}),this.tone(1320,.14,{type:`sine`,gain:.08,delay:.08})}ui(){this.tone(660,.07,{type:`sine`,gain:.05})}},Mm=new G(0xff7a5c),Nm=[/idle/i,/wait/i,/breath/i,/default/i],Pm=[/run/i,/gallop/i,/walk/i,/move/i],Fm=[/attack/i,/punch/i,/bite/i,/tackle/i,/kick/i,/swing/i,/slash/i,/scratch/i,/headbutt/i],Im=1.05,Lm={ally:new H(-1.85,0,.85),foe:new H(1.55,0,-.95)};function Rm(e,t){for(let n of t){let t=(e||[]).find(e=>n.test(e.name));if(t)return t}return null}function zm(e,t,n=.2){let r=e.actions?.[t];r&&e.clip!==r&&(e.clip&&e.clip.fadeOut(n),r.reset().setEffectiveWeight(1).fadeIn(n).play(),e.clip=r)}var Bm=class{constructor(e){this.canvas=e,this.renderer=new Ru({canvas:e,antialias:!(window.horizon&&window.horizon.lowMem),alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,window.horizon&&window.horizon.lowMem?1:2)),this.renderer.outputColorSpace=Ue,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.08,this.scene=new Vn,this.camera=new Yo(36,1,.1,80),this.camera.position.set(0,1.65,5.35),this.camera.lookAt(0,.78,-.15),this.scene.add(new Lo(0xdff2ff,4150080,2.1));let t=new ns(0xfff0d2,3);t.position.set(3.5,6,4.5),this.scene.add(t);let n=new ns(9427199,1.8);n.position.set(-4,3.5,-3.5),this.scene.add(n);let r=new K(new ka(4.4,48),new J({color:2837050,roughness:.95}));r.rotation.x=-Math.PI/2,this.scene.add(r),this.ring=new K(new La(3.05,3.22,64),new pi({color:0xffcb6b,transparent:!0,opacity:.3,side:2,depthWrite:!1})),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.004,this.scene.add(this.ring),this.actors={ally:null,foe:null},this.time=0,this.last=0,this.raf=0,this.running=!1,this.onResize=()=>this.resize(),window.addEventListener(`resize`,this.onResize),this.resize()}resize(){let e=this.canvas.clientWidth||640,t=this.canvas.clientHeight||320;this.renderer.setSize(e,t,!1);let n=e/Math.max(t,1);this.camera.aspect=n;let r=Pt.degToRad(this.camera.fov)/2,i=2*Math.atan(Math.tan(r)*n),a=2.75/Math.max(.1,Math.tan(i/2)),o=Math.min(11,Math.max(5.35,a));this.camera.position.set(0,1.65+(o-5.35)*.16,o),this.camera.lookAt(0,.8,-.15),this.camera.updateProjectionMatrix()}setModels({ally:e,foe:t}){this.clearActors(),this.actors.ally=this.makeActor(e,`ally`),this.actors.foe=this.makeActor(t,`foe`),this.resize(),this.enter(),this.start()}makeActor({gltf:e,species:t,height:n}={},r){let i=new Mn,a=n||(r===`foe`?1.3:1.05),o=[],s={},c=null,l=null,u=null;if(e&&e.scene){c=ef(e.scene),c.updateMatrixWorld(!0);let t=new nr().setFromObject(c),n=t.getSize(new H),r=a/Math.max(n.y,.001);c.scale.multiplyScalar(r),c.updateMatrixWorld(!0),t.setFromObject(c),c.position.y-=t.min.y,c.traverse(e=>{if(!e.isMesh)return;e.castShadow=!0;let t=(Array.isArray(e.material)?e.material:[e.material]).map(e=>e&&e.clone());e.material=Array.isArray(e.material)?t:t[0];for(let e of t)e&&e.emissive&&o.push({material:e,base:e.emissive.clone(),intensity:e.emissiveIntensity??1})});let i=e.animations||[],d=Rm(i,Nm),f=Rm(i,Pm),p=Rm(i,Fm);d||f||p?(l=new Es(c),d&&(s.idle=l.clipAction(d).play()),f&&(s.run=l.clipAction(f)),p&&(s.strike=l.clipAction(p),s.strike.setLoop(Pe,1),s.strike.clampWhenFinished=!0)):u=new Ap(c)}else{let e=new G(fp[t?.types?.[0]]||`#b9b6a6`),n=new K(new Ra(.42,16,12),new J({color:e,roughness:.7,flatShading:!0}));n.position.y=.55,n.castShadow=!0,c=new Mn,c.add(n),o.push({material:n.material,base:n.material.emissive.clone(),intensity:1}),u=new Ap(c)}i.add(c);let d=Lm[r].clone(),f=Lm[r===`ally`?`foe`:`ally`],p=Math.atan2(f.x-d.x,f.z-d.z),m=new H(f.x-d.x,0,f.z-d.z).normalize();i.position.copy(d),i.rotation.y=p,this.scene.add(i);let h=new K(new ka(.72,24),new pi({color:0,transparent:!0,opacity:.22,depthWrite:!1}));return h.rotation.x=-Math.PI/2,h.position.set(d.x,.006,d.z),this.scene.add(h),{root:i,model:c,base:d,baseYaw:p,dir:m,shadow:h,materials:o,mixer:l,rig:u,actions:s,clip:null,phase:Math.random()*6,action:null,flash:0}}enter(){for(let e of[`ally`,`foe`]){let t=this.actors[e];t&&(t.action={type:`enter`,t:0,dur:.5})}}attack(e){let t=this.actors[e];t&&(t.action={type:`lunge`,t:0,dur:.8})}hit(e){let t=this.actors[e];t&&(t.action={type:`hit`,t:0,dur:.5},t.flash=1)}faint(e){let t=this.actors[e];t&&(t.action={type:`faint`,t:0,dur:.75})}caught(e){let t=this.actors[e];t&&(t.action={type:`caught`,t:0,dur:.7})}start(){if(this.running)return;this.running=!0,this.last=performance.now();let e=t=>{if(!this.running)return;let n=Math.min((t-this.last)/1e3,.05);this.last=t,this.update(n),this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}stop(){this.running=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0}update(e){this.time+=e;for(let t of[`ally`,`foe`]){let n=this.actors[t];if(!n)continue;let{root:r,base:i,dir:a}=n;r.position.copy(i),r.rotation.set(0,n.baseYaw,0),r.scale.setScalar(1);let o=n.action,s=!1,c=0;if(o){o.t+=e;let t=Math.min(1,o.t/o.dur);if(o.type===`enter`){let e=Math.min(1,t*1.5);r.scale.setScalar(e),r.position.y+=(1-e)*.4}else if(o.type===`lunge`){let e=t<.42?t/.42:t>.74?Math.max(0,1-(t-.74)/.26):1,n=e*e*(3-2*e),i=Im*n;r.position.x+=a.x*i,r.position.z+=a.z*i,r.position.y+=Math.sin(Math.PI*Math.min(1,t/.8))*.12,r.rotation.x=-n*.12,s=t<.42||t>.74,c=t>.4&&t<.8?Math.sin((t-.4)/.4*Math.PI):0}else o.type===`hit`?(r.position.x-=a.x*.18*(1-t),r.position.z-=a.z*.18*(1-t),r.position.x+=Math.sin(t*46)*.09*(1-t),r.rotation.z=Math.sin(t*30)*.09*(1-t)):o.type===`faint`?(r.rotation.z=-t*1.35,r.position.y-=t*.3,r.position.x-=a.x*t*.2,r.position.z-=a.z*t*.2):o.type===`caught`&&(r.scale.setScalar(Math.max(.02,1-t)),r.position.y+=t*.7);t>=1&&(n.action=null)}let l=e>0?Math.hypot(r.position.x-i.x,r.position.z-i.z)/e:0;if(n.rig){if(n.rig.setState(s?`run`:`idle`),n.rig.update(e,l),c>0){let e=n.rig;e.pose(e.arms?.pos,-c*1.5,0,0),e.pose(e.arms?.neg,-c*1.5,0,0),e.pose(e.head,c*.25,0,0),e.model.rotation.x=e.baseRot.x+c*.2*(e.forward||1)}zm(n,s?`run`:c>0?`strike`:`idle`)}else n.model.rotation.y=Math.sin(this.time*.6+n.phase)*.05,r.position.y+=Math.sin(this.time*2.1+n.phase)*.03,zm(n,s?`run`:c>0?`strike`:`idle`);n.flash>0&&(n.flash=Math.max(0,n.flash-e*2.6));for(let e of n.materials)e.material.emissive.copy(e.base).lerp(Mm,Math.min(1,n.flash)),e.material.emissiveIntensity=e.intensity+n.flash*1.8;n.shadow&&(n.shadow.position.x=r.position.x,n.shadow.position.z=r.position.z,n.shadow.material.opacity=.22),n.mixer?.update(e)}this.ring.material.opacity=.22+Math.sin(this.time*1.8)*.1,this.renderer.render(this.scene,this.camera)}clearActors(){for(let e of[`ally`,`foe`]){let t=this.actors[e];if(t){this.scene.remove(t.root),t.shadow&&(this.scene.remove(t.shadow),t.shadow.geometry.dispose(),t.shadow.material.dispose()),t.mixer&&t.mixer.stopAllAction();for(let e of t.materials)e.material.dispose();this.actors[e]=null}}}clear(){this.stop(),this.clearActors()}},Vm=e=>document.getElementById(e),Hm=e=>new Promise(t=>setTimeout(t,e)),Um={tackle:[`Tackle`,`normal`,36],"quick-attack":[`Quick Attack`,`normal`,44],"body-slam":[`Body Slam`,`normal`,82],"hyper-voice":[`Hyper Voice`,`normal`,90],"tera-starstorm":[`Tera Starstorm`,`normal`,120],ember:[`Ember`,`fire`,42],"flame-wheel":[`Flame Wheel`,`fire`,58],flamethrower:[`Flamethrower`,`fire`,90],"fire-blast":[`Fire Blast`,`fire`,110],"bitter-blade":[`Bitter Blade`,`fire`,90],"water-gun":[`Water Gun`,`water`,42],"aqua-jet":[`Aqua Jet`,`water`,52],surf:[`Surf`,`water`,90],absorb:[`Absorb`,`grass`,40],"razor-leaf":[`Razor Leaf`,`grass`,55],"seed-bomb":[`Seed Bomb`,`grass`,80],"energy-ball":[`Energy Ball`,`grass`,90],spark:[`Spark`,`electric`,42],"thunder-shock":[`Thunder Shock`,`electric`,46],"electro-ball":[`Electro Ball`,`electric`,75],thunderbolt:[`Thunderbolt`,`electric`,90],"icy-wind":[`Icy Wind`,`ice`,55],"ice-beam":[`Ice Beam`,`ice`,90],"low-kick":[`Low Kick`,`fighting`,50],"aura-sphere":[`Aura Sphere`,`fighting`,85],"poison-sting":[`Poison Sting`,`poison`,40],"poison-jab":[`Poison Jab`,`poison`,80],"gunk-shot":[`Gunk Shot`,`poison`,100],earthquake:[`Earthquake`,`ground`,95],"wing-attack":[`Wing Attack`,`flying`,55],"air-slash":[`Air Slash`,`flying`,80],confusion:[`Confusion`,`psychic`,50],psychic:[`Psychic`,`psychic`,90],"bug-bite":[`Bug Bite`,`bug`,55],"x-scissor":[`X-Scissor`,`bug`,85],"rock-throw":[`Rock Throw`,`rock`,50],"rock-slide":[`Rock Slide`,`rock`,78],"stone-edge":[`Stone Edge`,`rock`,100],astonish:[`Astonish`,`ghost`,35],"shadow-sneak":[`Shadow Sneak`,`ghost`,45],"shadow-claw":[`Shadow Claw`,`ghost`,75],"shadow-ball":[`Shadow Ball`,`ghost`,90],bite:[`Bite`,`dark`,55],"feint-attack":[`Feint Attack`,`dark`,60],"dark-pulse":[`Dark Pulse`,`dark`,85],"dragon-breath":[`Dragon Breath`,`dragon`,55],"dragon-claw":[`Dragon Claw`,`dragon`,80],"dragon-pulse":[`Dragon Pulse`,`dragon`,90],"metal-claw":[`Metal Claw`,`steel`,50],"iron-head":[`Iron Head`,`steel`,80],"flash-cannon":[`Flash Cannon`,`steel`,85],"iron-tail":[`Iron Tail`,`steel`,90],"fairy-wind":[`Fairy Wind`,`fairy`,45],"draining-kiss":[`Draining Kiss`,`fairy`,55],moonblast:[`Moonblast`,`fairy`,90]},Wm={6:[`flamethrower`,`air-slash`,`dragon-claw`,`fire-blast`],25:[`thunderbolt`,`quick-attack`,`iron-tail`,`electro-ball`],89:[`poison-jab`,`gunk-shot`,`body-slam`,`bite`],164:[`air-slash`,`psychic`,`wing-attack`,`quick-attack`],213:[`stone-edge`,`bug-bite`,`rock-slide`,`body-slam`],218:[`ember`,`flamethrower`,`rock-slide`,`body-slam`],219:[`flamethrower`,`rock-slide`,`stone-edge`,`ember`],299:[`rock-throw`,`rock-slide`,`stone-edge`,`tackle`],361:[`ice-beam`,`icy-wind`,`bite`,`tackle`],855:[`shadow-ball`,`shadow-sneak`,`psychic`,`dark-pulse`],978:[`dragon-pulse`,`surf`,`dragon-breath`,`water-gun`],113:[`body-slam`,`thunderbolt`,`ice-beam`,`psychic`],376:[`psychic`,`flash-cannon`,`iron-head`,`earthquake`],744:[`rock-throw`,`bite`,`tackle`,`rock-slide`],856:[`confusion`,`fairy-wind`,`draining-kiss`,`psychic`],857:[`psychic`,`moonblast`,`draining-kiss`,`confusion`],906:[`razor-leaf`,`energy-ball`,`bite`,`tackle`],907:[`energy-ball`,`razor-leaf`,`bite`,`quick-attack`],908:[`energy-ball`,`dark-pulse`,`moonblast`,`x-scissor`],909:[`ember`,`flamethrower`,`bite`,`tackle`],910:[`ember`,`flamethrower`,`flame-wheel`,`bite`],911:[`flamethrower`,`shadow-ball`,`fire-blast`,`bite`],912:[`water-gun`,`aqua-jet`,`wing-attack`,`tackle`],913:[`water-gun`,`aqua-jet`,`wing-attack`,`surf`],914:[`surf`,`aqua-jet`,`low-kick`,`wing-attack`],935:[`ember`,`flame-wheel`,`flamethrower`,`bite`],957:[`fairy-wind`,`metal-claw`,`draining-kiss`,`tackle`],958:[`moonblast`,`metal-claw`,`draining-kiss`,`fairy-wind`],999:[`shadow-sneak`,`shadow-ball`,`tackle`,`dark-pulse`],1e3:[`flash-cannon`,`shadow-ball`,`thunderbolt`,`iron-head`],131:[`surf`,`ice-beam`,`water-gun`,`body-slam`],244:[`flamethrower`,`fire-blast`,`bite`,`stone-edge`],384:[`dragon-pulse`,`air-slash`,`dragon-claw`,`earthquake`],900:[`x-scissor`,`stone-edge`,`rock-slide`,`quick-attack`],930:[`energy-ball`,`seed-bomb`,`razor-leaf`,`hyper-voice`],197:[`dark-pulse`,`bite`,`feint-attack`,`quick-attack`],937:[`bitter-blade`,`shadow-claw`,`psychic`,`quick-attack`],718:[`earthquake`,`dragon-pulse`,`stone-edge`,`dragon-claw`],132:[`tackle`,`quick-attack`,`body-slam`,`bite`],187:[`razor-leaf`,`fairy-wind`,`tackle`,`absorb`],285:[`absorb`,`razor-leaf`,`tackle`,`seed-bomb`],331:[`razor-leaf`,`poison-sting`,`energy-ball`,`tackle`],448:[`aura-sphere`,`low-kick`,`flash-cannon`,`quick-attack`],661:[`wing-attack`,`quick-attack`,`tackle`,`air-slash`],668:[`flamethrower`,`hyper-voice`,`bite`,`fire-blast`],672:[`razor-leaf`,`seed-bomb`,`body-slam`,`tackle`],921:[`spark`,`thunder-shock`,`quick-attack`,`thunderbolt`],928:[`absorb`,`razor-leaf`,`seed-bomb`,`tackle`],1024:[`tera-starstorm`,`hyper-voice`,`earthquake`,`body-slam`]},Gm={normal:[`tackle`,`quick-attack`,`body-slam`,`hyper-voice`],fire:[`ember`,`flame-wheel`,`flamethrower`,`fire-blast`],water:[`water-gun`,`aqua-jet`,`surf`,`ice-beam`],grass:[`absorb`,`razor-leaf`,`seed-bomb`,`energy-ball`],electric:[`spark`,`thunder-shock`,`electro-ball`,`thunderbolt`],ice:[`icy-wind`,`ice-beam`,`water-gun`,`body-slam`],fighting:[`low-kick`,`aura-sphere`,`quick-attack`,`body-slam`],poison:[`poison-sting`,`poison-jab`,`gunk-shot`,`bite`],ground:[`earthquake`,`rock-throw`,`body-slam`,`stone-edge`],flying:[`wing-attack`,`air-slash`,`quick-attack`,`tackle`],psychic:[`confusion`,`psychic`,`shadow-ball`,`quick-attack`],bug:[`bug-bite`,`x-scissor`,`quick-attack`,`tackle`],rock:[`rock-throw`,`rock-slide`,`stone-edge`,`tackle`],ghost:[`astonish`,`shadow-sneak`,`shadow-claw`,`shadow-ball`],dragon:[`dragon-breath`,`dragon-claw`,`dragon-pulse`,`air-slash`],dark:[`bite`,`feint-attack`,`dark-pulse`,`quick-attack`],steel:[`metal-claw`,`iron-head`,`flash-cannon`,`iron-tail`],fairy:[`fairy-wind`,`draining-kiss`,`moonblast`,`quick-attack`]},Km={fire:[`grass`,`ice`,`bug`,`steel`],water:[`fire`,`ground`,`rock`],grass:[`water`,`ground`,`rock`],electric:[`water`,`flying`],ice:[`grass`,`ground`,`flying`,`dragon`],fighting:[`normal`,`rock`,`steel`,`ice`,`dark`],poison:[`grass`,`fairy`],ground:[`fire`,`electric`,`poison`,`rock`,`steel`],flying:[`grass`,`fighting`,`bug`],psychic:[`fighting`,`poison`],bug:[`grass`,`psychic`,`dark`],rock:[`fire`,`ice`,`flying`,`bug`],ghost:[`psychic`,`ghost`],dragon:[`dragon`],dark:[`psychic`,`ghost`],steel:[`ice`,`rock`,`fairy`],fairy:[`fighting`,`dragon`,`dark`]},qm={fire:[`fire`,`water`,`rock`,`dragon`],water:[`water`,`grass`,`dragon`],grass:[`fire`,`grass`,`poison`,`flying`,`bug`,`dragon`,`steel`],electric:[`electric`,`grass`,`dragon`],ice:[`fire`,`water`,`ice`,`steel`],fighting:[`poison`,`flying`,`psychic`,`bug`,`fairy`],poison:[`poison`,`ground`,`rock`,`ghost`],ground:[`grass`,`bug`],flying:[`electric`,`rock`,`steel`],psychic:[`psychic`,`steel`],bug:[`fire`,`fighting`,`poison`,`flying`,`ghost`,`steel`,`fairy`],rock:[`fighting`,`ground`,`steel`],ghost:[`dark`],dragon:[`steel`],dark:[`fighting`,`dark`,`fairy`],steel:[`fire`,`water`,`electric`,`steel`],fairy:[`fire`,`poison`,`steel`]};function Jm(e){return e===`legendary`?14:e===`rare`?9:e===`uncommon`?6:4}function Ym(e,t){let n=e.tier===`legendary`?40:e.tier===`rare`?18:e.tier===`uncommon`?10:0;return Math.round(44+t*3.4+n)}function Xm(e){return(Wm[e.id]||Gm[e.types[0]]||Gm.normal).map(e=>Um[e]).filter(Boolean).map(([e,t,n])=>({name:e,type:t,power:n}))}function Zm(e,t){let n=1;for(let r of t||[])(Km[e]||[]).includes(r)&&(n*=2),(qm[e]||[]).includes(r)&&(n*=.5);return n}function Qm(e,t,n){let r=Zm(e.type,n),i=e.power*(.35+t/26)*r;return Math.max(1,Math.round(i*(.86+Math.random()*.28)))}function $m(e){return e>1?` Super effective!`:e<1?` Not very effective.`:``}var eh=class{constructor(e={}){this.hooks=e,this.active=!1,this.busy=!1,this.wild=null,this.fighter=null,this.stage=null,this.moves=[],this.foeMoves=[],this.foeMax=1,this.foeHp=1,this.allyMax=1,this.allyHp=1,this.els={panel:Vm(`battlePanel`),canvas:Vm(`battleCanvas`),foeName:Vm(`foeName`),foeLevel:Vm(`foeLevel`),foeHp:Vm(`foeHp`),allyName:Vm(`allyName`),allyLevel:Vm(`allyLevel`),allyHp:Vm(`allyHp`),log:Vm(`battleLog`),moves:Vm(`moveGrid`),ball:Vm(`battleBall`),run:Vm(`battleRun`)},this.els.run&&(this.els.run.onclick=()=>this.flee()),this.els.ball&&(this.els.ball.onclick=()=>this.useBall())}start({wild:e,fighter:t}){if(!this.els.panel||!e||!t)return;this.wild=e,this.pvp=null,this.fighter=t,this.foeSpecies=e.species,this.foeLevel=Jm(e.species.tier),this.foeMax=Ym(e.species,this.foeLevel),this.foeHp=this.foeMax,this.allyMax=Ym(t.species,t.level),this.allyHp=this.allyMax,this.moves=Xm(t.species),this.foeMoves=Xm(e.species),this.busy=!0,this.active=!0,this.els.foeName.textContent=e.species.name,this.els.foeLevel.textContent=`Lv ${this.foeLevel}`,this.fighterName=t.species.name,this.els.allyName.textContent=this.fighterName,this.els.allyLevel.textContent=`Lv ${t.level}`,this.renderMoves(),this.renderBall(),this.refreshBars(),this.setLog(`A wild ${e.species.name} appeared!`),this.els.ball&&this.els.ball.classList.remove(`hidden`);let n=Vm(`battleTag`);n&&(n.textContent=`WILD BATTLE`),this.els.panel.classList.remove(`hidden`),jm.ui(),this.loadStage(t.species,e.species)}startPvp({foe:e,fighter:t,myTurn:n=!1}){if(!this.els.panel||!e||!t)return;this.wild=null,this.pvp={id:e.id,name:e.name,myTurn:n},this.fighter=t,this.foeSpecies=e.species,this.foeLevel=e.level,this.foeMax=Ym(e.species,e.level),this.foeHp=this.foeMax,this.allyMax=Ym(t.species,t.level),this.allyHp=this.allyMax,this.moves=Xm(t.species),this.foeMoves=Xm(e.species),this.busy=!n,this.active=!0,this.els.foeName.textContent=`${e.name}'s ${e.species.name}`,this.els.foeLevel.textContent=`Lv ${e.level}`,this.fighterName=t.species.name,this.els.allyName.textContent=this.fighterName,this.els.allyLevel.textContent=`Lv ${t.level}`;let r=Vm(`battleTag`);r&&(r.textContent=`TRAINER BATTLE`),this.els.ball&&this.els.ball.classList.add(`hidden`),this.renderMoves(),this.refreshBars(),this.setLog(n?`The trainer battle starts. Your turn.`:`${e.name} is ready. Waiting for their move…`),this.els.panel.classList.remove(`hidden`),jm.ui(),this.loadStage(t.species,e.species)}async loadStage(e,t){let n=this.hooks.getModel,[r,i]=await Promise.all([n?n(e):null,n?n(t):null]).catch(()=>[null,null]);!this.active||!this.els.canvas?this.busy=!1:(this.stage||=new Bm(this.els.canvas),this.stage.setModels({ally:{gltf:r,species:e,height:1.15},foe:{gltf:i,species:t,height:1.42}}),this.busy=!1,this.pvp?this.setLog(this.pvp.myTurn?`Your turn. Choose a move.`:`Waiting for ${this.pvp.name}…`):this.setLog(`Go, ${this.fighterName}! A wild ${t.name} appeared.`))}renderMoves(){let e=this.els.moves;e&&(e.innerHTML=``,this.moves.forEach((t,n)=>{let r=document.createElement(`button`);r.className=`move-btn`,r.style.setProperty(`--move`,fp[t.type]||`#b9b6a6`),r.innerHTML=`<strong>${t.name}</strong><span>${t.type} · ${t.power}</span>`,r.addEventListener(`click`,()=>this.useMove(n)),e.appendChild(r)}))}renderBall(){if(!this.els.ball)return;let e=this.hooks.equippedBall?.(),t=this.hooks.ballCount?.()??0;this.els.ball.textContent=e?`BAG · ${e.label} ×${t}`:`BAG`,this.els.ball.disabled=t<=0}refreshBars(){this.els.foeHp&&(this.els.foeHp.style.width=`${Math.max(0,this.foeHp/this.foeMax*100)}%`,this.els.foeHp.classList.toggle(`low`,this.foeHp/this.foeMax<.3)),this.els.allyHp&&(this.els.allyHp.style.width=`${Math.max(0,this.allyHp/this.allyMax*100)}%`,this.els.allyHp.classList.toggle(`low`,this.allyHp/this.allyMax<.3))}setLog(e){this.els.log&&(this.els.log.textContent=e)}async useMove(e){if(!this.active||this.busy||this.pvp&&!this.pvp.myTurn)return;let t=this.moves[e];if(!t||(this.busy=!0,this.stage?.attack(`ally`),jm.hit(),this.setLog(`${this.fighterName} used ${t.name}!`),await Hm(300),!this.active))return;let n=Zm(t.type,this.foeSpecies.types),r=Qm(t,this.fighter.level,this.foeSpecies.types);if(this.foeHp=Math.max(0,this.foeHp-r),this.stage?.hit(`foe`),this.refreshBars(),this.setLog(`${this.fighterName} used ${t.name}!${$m(n)} −${r} HP`),this.pvp){if(this.hooks.sendBattleMove?.({name:t.name,type:t.type},r),this.foeHp<=0){this.hooks.sendBattleEnd?.(`win`),this.stage?.faint(`foe`),await Hm(1100),this.finish(`win`);return}this.pvp.myTurn=!1,this.busy=!1,this.setLog(`${this.fighterName} used ${t.name}! Waiting for ${this.pvp.name}…`)}else if(await Hm(700),this.active){if(this.foeHp<=0)return this.win();await this.foeTurn()}}async remoteMove(e,t){if(!this.active||!this.pvp)return;this.busy=!0;let n=typeof e?.name==`string`?e.name.slice(0,24):`Attack`,r=Math.max(1,Math.min(200,Math.round(Number(t)||1)));this.stage?.attack(`foe`),jm.hit(),this.setLog(`${this.pvp.name} used ${n}!`),await Hm(300),this.active&&(this.allyHp=Math.max(0,this.allyHp-r),this.stage?.hit(`ally`),this.refreshBars(),this.setLog(`${this.pvp.name} used ${n}! −${r} HP`),await Hm(650),this.active&&(this.allyHp<=0?(this.hooks.sendBattleEnd?.(`lose`),this.stage?.faint(`ally`),await Hm(1100),this.finish(`lose`)):(this.pvp.myTurn=!0,this.busy=!1,this.setLog(`Your turn. Pick a move.`))))}remoteEnd(e){if(!this.active)return;let t=this.pvp?this.pvp.name:`The other trainer`;this.setLog(e===`run`?`${t} left the battle.`:`The trainer battle is over.`),this.finish(`remote`)}async foeTurn(){if(!this.active||this.pvp)return;let e=this.foeMoves[Math.floor(Math.random()*this.foeMoves.length)];if(this.stage?.attack(`foe`),jm.hit(),this.setLog(`Wild ${this.wild.species.name} used ${e.name}!`),await Hm(300),!this.active)return;let t=Zm(e.type,this.fighter.species.types),n=Qm(e,this.foeLevel,this.fighter.species.types);if(this.allyHp=Math.max(0,this.allyHp-n),this.stage?.hit(`ally`),this.refreshBars(),this.setLog(`Wild ${this.wild.species.name} used ${e.name}!${$m(t)} −${n} HP`),await Hm(750),this.active){if(this.allyHp<=0)return this.lose();this.busy=!1}}async useBall(){if(!this.active||this.busy||this.pvp)return;this.busy=!0;let e=this.hooks.throwBall?.()||{text:`No balls left.`};this.setLog(e.text),this.renderBall(),e.caught?(this.stage?.caught(`foe`),jm.caught(),await Hm(950),this.finish(`caught`)):e.empty?this.busy=!1:(jm.fail(),await Hm(700),this.renderBall(),await this.foeTurn())}async win(){this.busy=!0,this.stage?.faint(`foe`),this.setLog(`${this.wild.species.name} fainted! You won the battle.`),jm.caught(),await Hm(1150),this.finish(`win`)}async lose(){this.busy=!0,this.stage?.faint(`ally`),this.setLog(`Your Pokémon fainted. You lost the battle.`),jm.fail(),await Hm(1150),this.finish(`lose`)}flee(){this.active&&!this.busy&&(this.pvp&&this.hooks.sendBattleEnd?.(`run`),this.finish(`run`))}finish(e){if(!this.active)return;this.active=!1,this.busy=!1,this.els.panel?.classList.add(`hidden`),this.stage?.stop();let t=this.wild;this.wild=null,this.hooks.onFinish?.(e,t)}},th=e=>document.getElementById(e),nh=[`hero`,`liko`,`roy`,`friede`,`orla`,`mollie`,`murdock`],rh=.14,ih=6e3,ah=40;function oh(e){let t=document.createElement(`canvas`);t.width=512,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`rgba(6, 20, 29, 0.82)`,n.strokeStyle=`rgba(255, 203, 107, 0.9)`,n.lineWidth=5,n.roundRect?(n.beginPath(),n.roundRect(6,6,500,116,28),n.fill(),n.stroke()):(n.fillRect(6,6,500,116),n.strokeRect(6,6,500,116)),n.fillStyle=`#ffe9c2`,n.font=`bold 54px Outfit, system-ui, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(String(e||`Trainer`).slice(0,16),256,66);let r=new Ta(t);return r.colorSpace=Ue,r}var sh=class{constructor(e,t){this.id=e,this.style=nh[Math.floor(Math.random()*nh.length)],this.scene=t,this.actor=new qd(this.style),this.root=new Mn,this.root.add(this.actor.root),this.target=new H,this.prev=new H,this.yaw=0,this.ready=!1,this.moving=!1,this.plate=new oi(new Kr({map:oh(`Trainer`),transparent:!0,depthWrite:!1})),this.plate.scale.set(1.95,.49,1),this.plate.position.y=2.35,this.root.add(this.plate),t.add(this.root)}setName(e){this.name=e;let t=this.plate.material.map;this.plate.material.map=oh(e),this.plate.material.needsUpdate=!0,t&&t.dispose()}setPosition(e,t,n,r){Number.isFinite(e)&&Number.isFinite(n)&&(this.ready?(this.target.set(e,Number.isFinite(t)?t:this.target.y,n),Number.isFinite(r)&&(this.yaw=r)):(this.root.position.set(e,Number.isFinite(t)?t:0,n),this.prev.copy(this.root.position),this.target.copy(this.root.position),this.yaw=Number.isFinite(r)?r:0,this.root.rotation.y=this.yaw,this.ready=!0))}update(e){if(this.ready){this.prev.copy(this.root.position),this.root.position.lerp(this.target,1-Math.exp(-e*9));let t=this.yaw-this.root.rotation.y;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;this.root.rotation.y+=t*Math.min(1,e*9),this.moving=this.root.position.distanceTo(this.prev)>e*.5}this.actor.setState(this.moving?`walk`:`idle`),this.actor.update(e),this.plate.material.map&&(this.plate.material.rotation=0)}dispose(){this.scene.remove(this.root),this.plate.material.map?.dispose(),this.plate.material.dispose()}},ch=class{constructor(e,t={}){this.scene=e,this.hooks=t,this.remotes=new Map,this.players=new Map,this.rooms=[],this.battleTarget=null,this.incoming=null,this.socket=null,this.status=`solo`,this.id=null,this.url=null,this.sendTimer=0,this.retryTimer=0,this.wantOnline=!1,this.name=localStorage.getItem(`horizon-name`)||`Tracker`,this.room=localStorage.getItem(`horizon-room`)||`brave-olivine`,this.els={panel:th(`mpPanel`),status:th(`mpStatus`),list:th(`mpList`),log:th(`mpLog`),input:th(`mpInput`),name:th(`mpName`),room:th(`mpRoom`),connect:th(`mpConnect`),close:th(`mpClose`),button:th(`mpBtn`),count:th(`onlineCount`),send:th(`mpSend`),challenge:th(`challengePanel`),challengeName:th(`challengeName`),challengeAccept:th(`challengeAccept`),challengeDecline:th(`challengeDecline`),hostBtn:th(`mpHost`),titleStatus:th(`titleMpStatus`),titleCode:th(`titleRoomCode`),titleHost:th(`titleHostBtn`),titleJoin:th(`titleJoinBtn`),lobbies:document.querySelectorAll(`.lobby-list`)},this.els.challengeAccept?.addEventListener(`click`,()=>this.acceptChallenge()),this.els.challengeDecline?.addEventListener(`click`,()=>this.declineChallenge()),this.bind(),this.setStatus(`solo`,`You are offline. Solo adventure.`),this.renderList()}bind(){let{button:e,close:t,connect:n,input:r,send:i}=this.els;e&&(e.onclick=()=>this.togglePanel()),t&&(t.onclick=()=>this.closePanel()),n&&(n.onclick=()=>this.toggleConnection()),this.els.hostBtn&&(this.els.hostBtn.onclick=()=>this.hostRoom()),this.els.titleHost&&(this.els.titleHost.onclick=()=>this.hostRoom()),this.els.titleJoin&&(this.els.titleJoin.onclick=()=>this.joinRoom(this.els.titleCode?.value)),this.els.titleCode&&(this.els.titleCode.value=this.room,this.els.titleCode.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Enter`&&(e.preventDefault(),this.joinRoom(this.els.titleCode.value))})),i&&(i.onclick=()=>this.sendChat()),r&&r.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Enter`&&(e.preventDefault(),this.sendChat())}),this.els.name&&(this.els.name.value=this.name,this.els.name.addEventListener(`change`,()=>{this.name=(this.els.name.value||`Tracker`).slice(0,16),localStorage.setItem(`horizon-name`,this.name),this.send({t:`join`,name:this.name,room:this.room})})),this.els.room&&(this.els.room.value=this.room,this.els.room.addEventListener(`change`,()=>this.setRoom(this.els.room.value)))}hostRoom(){let e=`hz-${Math.random().toString(36).slice(2,6)}`;return this.setRoom(e),this.log(`You host room ${e.toUpperCase()}. Your room is listed. Other trainers tap Join.`),e}joinRoom(e){let t=String(e||``).toLowerCase().replace(/[^a-z0-9-]/g,``).slice(0,24);return t?(this.setRoom(t),t):(this.setTitleStatus(`Type a room code first.`),null)}setRoom(e){let t=String(e||``).toLowerCase().replace(/[^a-z0-9-]/g,``).slice(0,24)||`brave-olivine`;if(this.room=t,localStorage.setItem(`horizon-room`,t),this.els.room&&(this.els.room.value=t),this.els.titleCode&&(this.els.titleCode.value=t),this.players.clear(),this.clearRemotes(),this.renderRoom(),this.socket){let e=this.socket;this.socket=null,this.wantOnline=!0;try{e.close()}catch{}}this.connect()}setTitleStatus(e){this.els.titleStatus&&(this.els.titleStatus.textContent=e)}get panelOpen(){return!(!this.els.panel||this.els.panel.classList.contains(`hidden`))}defaultUrl(){let e=new URLSearchParams(location.search).get(`mp`);return e===`off`?null:e||(location.protocol===`file:`||!location.host?null:`${location.protocol===`https:`?`wss`:`ws`}://${location.host}/horizon`)}autoConnect(){let e=this.defaultUrl();e?this.connect(e):this.setStatus(`solo`,`Online play is off. Solo adventure.`)}connect(e=this.defaultUrl()){if(this.url=e,this.wantOnline=!!e,clearTimeout(this.retryTimer),!e){this.setStatus(`solo`,`Online play is off. Solo adventure.`);return}if(this.socket&&(this.socket.readyState===0||this.socket.readyState===1))return;this.setStatus(`connecting`,`Connecting to the Brave Olivine relay…`);let t;try{t=new WebSocket(e)}catch{this.setStatus(`offline`,`Could not open the relay. Solo play.`),this.setTitleStatus(`No relay at ${e.replace(/^ws/,`http`)}. Start the JesseWorld server on port 3001.`),this.scheduleRetry();return}this.socket=t,t.onopen=()=>{try{t.send(JSON.stringify({t:`join`,name:this.name,room:this.room}))}catch{}this.setStatus(`connecting`,`Connected. Waiting for the room list…`),console.info(`[Pokémon Horizon] relay open at`,this.url)},t.onmessage=e=>this.receive(e.data),t.onclose=e=>{this.socket===t&&(console.info(`[Pokémon Horizon] relay closed: code ${e.code}${e.reason?` — ${e.reason}`:``} at ${this.url}`),this.socket=null,this.clearRemotes(),this.players.clear(),this.renderRoom(),this.wantOnline?(this.setStatus(`offline`,`Relay closed. Retrying in a few seconds. Solo play for now.`),this.setTitleStatus(`No relay at ${String(this.url||``).replace(/^ws/,`http`)}. Start the JesseWorld server on port 3001.`),this.scheduleRetry()):this.setStatus(`solo`,`You are offline. Solo adventure.`))},t.onerror=()=>{}}scheduleRetry(){clearTimeout(this.retryTimer),this.wantOnline&&(this.retryTimer=setTimeout(()=>{this.wantOnline&&this.connect(this.url)},ih))}disconnect(){this.wantOnline=!1,clearTimeout(this.retryTimer),this.socket&&=(this.socket.close(),null),this.clearRemotes(),this.players.clear(),this.renderRoom(),this.setStatus(`solo`,`You are offline. Solo adventure.`)}toggleConnection(){this.wantOnline?this.disconnect():this.connect()}send(e){if(this.socket&&this.socket.readyState===1)try{this.socket.send(JSON.stringify(e))}catch{}}receive(e){let t;try{t=JSON.parse(e)}catch{return}if(t&&typeof t==`object`){if(t.t===`welcome`){this.id=t.id,this.roomName=t.room||this.room,this.players=new Map((t.players||[]).filter(e=>e&&e.id&&e.id!==this.id).map(e=>[e.id,e])),this.syncRemotes();let e=this.players.size;this.setStatus(`online`,`Connected to “${this.roomName}” — ${e} other trainer${e===1?``:`s`}.`)}else if(t.t===`join`){if(t.id===this.id)return;this.players.set(t.id,{id:t.id,name:t.name||`Trainer`}),this.addRemote(t.id,t.name),this.renderRoom(),this.log(`${t.name||`A trainer`} joined the room.`)}else if(t.t===`leave`){let e=t.id===this.battleTarget;this.players.delete(t.id),this.removeRemote(t.id),this.renderRoom(),e&&(this.clearBattle(),this.hooks.onBattleEnd?.({id:t.id,outcome:`run`}))}else t.t===`rooms`?(this.rooms=Array.isArray(t.rooms)?t.rooms:[],this.renderLobby()):t.t===`pos`?this.remotes.get(t.id)?.setPosition(t.x,t.y,t.z,t.yaw):t.t===`chat`?this.log(`${t.name||`Trainer`}: ${String(t.text||``).slice(0,160)}`):t.t===`challenge`?this.hooks.canFight&&!this.hooks.canFight()?(this.send({t:`challengeDecline`,target:t.from}),this.log(`${t.name||`A trainer`} wanted to battle, but you are busy.`)):(this.incoming={from:t.from,name:t.name,fighter:t.fighter},this.showChallenge(t.name||`A trainer`),this.log(`${t.name||`A trainer`} challenges you to a battle.`)):t.t===`challengeSent`?this.log(`Challenge sent to ${t.name||`trainer`}.`):t.t===`challengeDecline`?(this.incoming=null,this.hideChallenge(),this.log(`${t.name||`Trainer`} declined the battle.`),this.hooks.onBattleDeclined?.()):t.t===`challengeStart`?(this.incoming=null,this.hideChallenge(),this.battleTarget=t.id,this.hooks.onBattleStart?.({id:t.id,name:t.name||`Trainer`,fighter:t.fighter,initiator:!!t.initiator})):t.t===`battleMove`?this.hooks.onBattleMove?.(t):t.t===`battleEnd`?this.hooks.onBattleEnd?.(t):t.t===`error`?this.log(String(t.message||`Action failed.`).slice(0,160)):t.t===`system`&&this.log(String(t.text||``).slice(0,160))}}challenge(e){let t=this.players.get(e);t&&(!this.socket||this.socket.readyState!==1?this.log(`The relay is offline.`):(this.send({t:`challenge`,target:e,fighter:this.fighterPayload()}),this.log(`Challenge sent to ${t.name}.`)))}fighterPayload(){let e=this.hooks.myFighter?.();return!e||!e.species?null:{species:e.species.id,level:Math.round(e.level)}}acceptChallenge(){this.incoming&&(this.send({t:`challengeAccept`,target:this.incoming.from,fighter:this.fighterPayload()}),this.incoming=null,this.hideChallenge())}declineChallenge(){this.incoming&&=(this.send({t:`challengeDecline`,target:this.incoming.from}),null),this.hideChallenge()}showChallenge(e){this.els.challenge&&(this.els.challengeName&&(this.els.challengeName.textContent=e),this.els.challenge.classList.remove(`hidden`))}hideChallenge(){this.els.challenge?.classList.add(`hidden`)}sendBattleMove(e,t){this.battleTarget&&this.send({t:`battleMove`,target:this.battleTarget,move:e,damage:t})}sendBattleEnd(e){this.battleTarget&&this.send({t:`battleEnd`,target:this.battleTarget,outcome:e})}clearBattle(){this.battleTarget=null,this.status===`online`&&this.renderRoom()}addRemote(e,t){if(!e||this.remotes.has(e))return;let n=new sh(e,this.scene);n.setName(t||`Trainer`),this.remotes.set(e,n)}removeRemote(e){let t=this.remotes.get(e);t&&(t.dispose(),this.remotes.delete(e))}clearRemotes(){for(let e of this.remotes.values())e.dispose();this.remotes.clear()}syncRemotes(){for(let e of[...this.remotes.keys()])this.players.has(e)||this.removeRemote(e);for(let[e,t]of this.players)this.addRemote(e,t.name)}update(e,t){for(let t of this.remotes.values())t.update(e);if(!this.socket||this.socket.readyState!==1||!t||(this.sendTimer-=e,this.sendTimer>0))return;this.sendTimer=rh;let n=e=>Math.round(e*100)/100;this.send({t:`pos`,x:n(t.x),y:n(t.y),z:n(t.z),yaw:n(t.yaw)})}togglePanel(){this.els.panel&&(this.els.panel.classList.toggle(`hidden`),this.panelOpen&&(this.renderRoom(),this.els.input?.focus()))}closePanel(){this.els.panel?.classList.add(`hidden`)}renderRoom(){let e=this.players.size;this.els.count&&(this.els.count.textContent=String(e)),this.status===`online`&&this.els.status&&(this.els.status.textContent=`Connected to “${this.roomName||this.room}” — ${e} other trainer${e===1?``:`s`}.`),this.renderList(),this.renderLobby()}renderLobby(){for(let e of this.els.lobbies||[]){e.innerHTML=``;let t=this.rooms.slice(0,8);if(t.length)for(let n of t){let t=document.createElement(`div`),r=n.room===this.room;t.className=r?`lobby-row current`:`lobby-row`;let i=document.createElement(`strong`);i.textContent=String(n.room||``).toUpperCase();let a=document.createElement(`small`),o=Number(n.count)||0,s=(n.names||[]).slice(0,2).join(`, `);a.textContent=`${o} trainer${o===1?``:`s`}${s?` · ${s}`:``}`;let c=document.createElement(`button`);c.className=`lobby-join`,c.textContent=r?`Here`:`Join`,c.disabled=r,c.addEventListener(`click`,()=>this.setRoom(n.room)),t.append(i,a,c),e.appendChild(t)}else{let t=document.createElement(`p`);t.className=`mp-empty`,t.textContent=this.wantOnline?`No open room yet. Host one.`:`Offline. Press Connect to see rooms.`,e.appendChild(t)}}}renderList(){let e=this.els.list;if(e){if(e.innerHTML=``,!this.players.size){let t=document.createElement(`p`);t.className=`mp-empty`,t.textContent=this.wantOnline?`No other trainer yet. Open the game in a second tab or on a phone to test.`:`You are playing solo. Press Connect to meet other trainers.`,e.appendChild(t)}else for(let t of this.players.values()){let n=document.createElement(`div`);n.className=`mp-player`;let r=document.createElement(`span`);r.className=`mp-dot`;let i=document.createElement(`strong`);i.textContent=t.name||`Trainer`;let a=document.createElement(`button`);a.className=`mp-battle`,a.textContent=`Battle`,a.disabled=!!this.battleTarget,a.addEventListener(`click`,()=>{this.challenge(t.id),a.textContent=`Sent`,a.disabled=!0}),n.append(r,i,a),e.appendChild(n)}}}setStatus(e,t){this.status=e,this.els.status&&(this.els.status.textContent=t),e===`online`?this.setTitleStatus(`Online in room ${String(this.roomName||this.room).toUpperCase()}.`):e===`connecting`?this.setTitleStatus(`Joining room ${String(this.room).toUpperCase()}…`):e===`offline`?this.setTitleStatus(`The relay is closed. Retrying. Solo play for now.`):this.setTitleStatus(`Online is off. Solo adventure.`),this.els.connect&&(this.els.connect.textContent=e===`online`||e===`connecting`?`Disconnect`:`Connect`,this.els.connect.classList.toggle(`on`,e===`online`)),this.els.button&&this.els.button.classList.toggle(`online`,e===`online`),this.renderRoom()}log(e){let t=this.els.log;if(!t)return;let n=document.createElement(`p`);for(n.className=`mp-line`,n.textContent=e,t.appendChild(n);t.children.length>ah;)t.firstElementChild.remove();t.scrollTop=t.scrollHeight}sendChat(){let e=this.els.input;if(!e)return;let t=e.value.trim().slice(0,160);t&&(!this.socket||this.socket.readyState!==1?this.log(`Chat needs the relay. Press Connect first.`):(this.send({t:`chat`,text:t}),this.log(`You: ${t}`),e.value=``))}},lh=e=>document.getElementById(e),uh=class{constructor(e={}){this.hooks=e,this.pad=lh(`touchPad`),this.stick=lh(`stick`),this.knob=lh(`stickKnob`),this.canvas=e.canvas||lh(`game`),this.forward=0,this.strafe=0,this.sprint=!1,this.jumpQueued=!1,this.stickPointer=null,this.lookPointer=null,this.lastLook={x:0,y:0},this.bind()}bind(){if(this.pad&&this.pad.querySelectorAll(`[data-touch]`).forEach(e=>{e.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation();let n=e.dataset.touch;if(n===`sprint`){this.sprint=!this.sprint,e.classList.toggle(`on`,this.sprint);return}e.classList.add(`press`),setTimeout(()=>e.classList.remove(`press`),140);let r=`on${n.charAt(0).toUpperCase()}${n.slice(1)}`;this.hooks[r]?.()})}),this.stick){let e=e=>{e.pointerId===this.stickPointer&&(this.stickPointer=null,this.forward=0,this.strafe=0,this.knob&&(this.knob.style.transform=`translate(-50%, -50%)`))};this.stick.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.stickPointer=e.pointerId;try{this.stick.setPointerCapture(e.pointerId)}catch{}this.moveStick(e)}),this.stick.addEventListener(`pointermove`,e=>{e.pointerId===this.stickPointer&&(e.preventDefault(),this.moveStick(e))}),this.stick.addEventListener(`pointerup`,e),this.stick.addEventListener(`pointercancel`,e)}if(this.canvas){this.canvas.addEventListener(`pointerdown`,e=>{this.lookPointer=e.pointerId,this.lastLook={x:e.clientX,y:e.clientY}}),this.canvas.addEventListener(`pointermove`,e=>{if(e.pointerId!==this.lookPointer)return;let t=e.clientX-this.lastLook.x,n=e.clientY-this.lastLook.y;this.lastLook={x:e.clientX,y:e.clientY},this.hooks.onLook?.(t,n)});let e=e=>{e.pointerId===this.lookPointer&&(this.lookPointer=null)};this.canvas.addEventListener(`pointerup`,e),this.canvas.addEventListener(`pointercancel`,e)}}moveStick(e){let t=this.stick.getBoundingClientRect(),n=t.left+t.width/2,r=t.top+t.height/2,i=t.width*.42,a=e.clientX-n,o=e.clientY-r,s=Math.hypot(a,o)||1;s>i&&(a=a/s*i,o=o/s*i),this.strafe=a/i,this.forward=-o/i,this.knob&&(this.knob.style.transform=`translate(calc(-50% + ${a}px), calc(-50% + ${o}px))`)}show(){this.pad?.classList.remove(`hidden`)}hide(){this.pad?.classList.add(`hidden`)}read(){let e=this.jumpQueued;return this.jumpQueued=!1,{forward:this.forward,strafe:this.strafe,sprint:this.sprint,jump:e}}},dh=`pokemon-horizon-save-v1`,fh=15,ph=140,mh={x:2,z:14},hh=9,gh=[{id:`poke`,label:`Poké Ball`,bonus:0,color:`#e2413a`},{id:`great`,label:`Great Ball`,bonus:.14,color:`#4a90e2`},{id:`ultra`,label:`Ultra Ball`,bonus:.28,color:`#ffd166`},{id:`master`,label:`Master Ball`,bonus:1,color:`#b07de0`}],_h=[{id:`poke1`,kind:`ball`,ball:`poke`,name:`Poké Ball`,qty:1,price:20,color:`#e2413a`,blurb:`The reliable standard. One ball.`},{id:`poke10`,kind:`ball`,ball:`poke`,name:`Poké Ball ×10`,qty:10,price:180,color:`#e2413a`,blurb:`Bulk buy — two balls free.`},{id:`great3`,kind:`ball`,ball:`great`,name:`Great Ball ×3`,qty:3,price:120,color:`#4a90e2`,blurb:`A better catch rate (+14%).`},{id:`great10`,kind:`ball`,ball:`great`,name:`Great Ball ×10`,qty:10,price:360,color:`#4a90e2`,blurb:`Ten Great Balls at a trainer’s price.`},{id:`ultra2`,kind:`ball`,ball:`ultra`,name:`Ultra Ball ×2`,qty:2,price:190,color:`#ffd166`,blurb:`High performance (+28% catch rate).`},{id:`master1`,kind:`ball`,ball:`master`,name:`Master Ball`,qty:1,price:600,color:`#b07de0`,blurb:`Never fails. Save it for a legend.`},{id:`lure`,kind:`lure`,name:`Lure`,qty:1,price:110,color:`#8ef0d0`,blurb:`Calls three wild Pokémon to your clearing.`},{id:`charm`,kind:`charm`,name:`Lucky Charm`,qty:1,price:350,color:`#ffcb6b`,blurb:`Permanent +5% catch rate. One per trainer.`}],vh={common:12,uncommon:18,rare:32,legendary:90};function yh(e=0xe2413a){let t=new Mn,n=new J({color:0xf6f2e7,roughness:.35,metalness:.05}),r=new J({color:e,roughness:.35,metalness:.05}),i=new J({color:2369582,roughness:.5}),a=new K(new Ra(.3,20,14),n);a.castShadow=!0,t.add(a);let o=new K(new Ra(.302,20,10,0,Math.PI*2,0,Math.PI/2),r);o.castShadow=!0,t.add(o);let s=new K(new za(.3,.035,8,26),i);s.rotation.x=Math.PI/2,t.add(s);let c=new K(new Aa(.085,.085,.05,14),i);c.rotation.x=Math.PI/2,c.position.z=.28,t.add(c);let l=new K(new Ra(.06,12,8),n);return l.position.z=.3,t.add(l),t}function bh(e){e.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())})}function xh(e){let t=new Mn;t.position.set(Wu.x,sd(Wu.x,Wu.z),Wu.z),t.rotation.y=-1.4;let n=new J({color:0x9a988f,roughness:.95,flatShading:!0}),r=new J({color:0xa9763f,roughness:.85,flatShading:!0}),i=new J({color:6964518,roughness:.9,flatShading:!0}),a=new J({color:4156250,roughness:.82,flatShading:!0}),o=new J({color:0xe0523f,roughness:.7,flatShading:!0}),s=new J({color:0xf6f2e6,roughness:.8,flatShading:!0}),c=new J({color:0xffd9a0,emissive:0xffa94d,emissiveIntensity:1.1,roughness:.35}),l=new J({color:0xf0c39b,roughness:.8,flatShading:!0}),u=new K(new q(10.6,.5,8.6),n);u.position.y=.25,t.add(u);let d=3.9,f=new K(new q(9.2,d,.35),r);f.position.set(0,2.45,-3.35),t.add(f);for(let e of[-1,1]){let n=new K(new q(.35,d,7.1),r);n.position.set(e*4.42,2.45,0),t.add(n);let i=new K(new q(3,d,.35),r);i.position.set(e*3.1,2.45,3.35),t.add(i);let a=new K(new q(1.7,1.5,.16),s);a.position.set(e*3.1,2.3,3.56),t.add(a);let o=new K(new Ia(1.4,1.2),c);o.position.set(e*3.1,2.3,3.65),t.add(o)}let p=new K(new q(3.1,1.15,.35),r);p.position.set(0,4.4-.58,3.35),t.add(p);let m=new K(new Ia(3,2.75),new pi({color:2759440}));m.position.set(0,1.88,3.18),t.add(m);let h=new $o(0xffb45e,5,16,2);h.position.set(0,2.2,2.1),t.add(h);for(let e of[-1,1]){let n=new K(new q(10.4,.3,4.7),a);n.position.set(0,5.45,e*1.8),n.rotation.x=e*.72,t.add(n)}let g=new K(new Aa(.22,.22,10.5,8),i);g.rotation.z=Math.PI/2,g.position.set(0,6.02,0),t.add(g);let _=new K(new q(10.4,.24,2.8),r);_.position.set(0,.62,4.5),t.add(_);for(let e=0;e<2;e++){let n=new K(new q(6.4,.18,.8),i);n.position.set(0,.2+e*.22,6.1+e*.75),t.add(n)}for(let e of[-4.6,4.6])for(let n of[4.55,5.9]){let r=new K(new q(.2,3.3,.2),i);r.position.set(e,.74+1.65,n),t.add(r)}let v=new K(new q(10.6,.14,3.1),s);v.position.set(0,4.15,4.6),v.rotation.x=.16,t.add(v);for(let e=0;e<5;e++){let n=new K(new q(1,.15,3.12),o);n.position.set(-4.2+e*2.1,4.16,4.6),n.rotation.x=.16,t.add(n)}let y=document.createElement(`canvas`);y.width=1024,y.height=256;let b=y.getContext(`2d`);b.fillStyle=`#241507`,b.fillRect(0,0,1024,256),b.strokeStyle=`#ffcb6b`,b.lineWidth=14,b.strokeRect(10,10,1004,236),b.textAlign=`center`,b.fillStyle=`#ffcb6b`,b.font=`bold 104px Outfit, system-ui, sans-serif`,b.fillText(`BRAVE OLIVINE`,512,118),b.fillStyle=`#f6f2e6`,b.font=`600 56px Outfit, system-ui, sans-serif`,b.fillText(`BALLS · LURES · CHARMS`,512,196);let x=new Ta(y);x.colorSpace=Ue;let S=new K(new Ia(5.6,1.4),new J({map:x,roughness:.75}));S.position.set(0,3.82,3.56),t.add(S);let C=new K(new Aa(.3,.36,.9,8),o);C.position.set(2.5,1.19,4.95),t.add(C);let w=new K(new Ra(.26,14,10),l);w.position.set(2.5,1.83,4.95),t.add(w);let T=new K(new Ra(.27,14,8,0,Math.PI*2,0,Math.PI/2),i);T.position.set(2.5,1.91,4.95),t.add(T);let E=new K(new q(3.4,.95,1),r);E.position.set(-3,1.215,4.75),t.add(E);let D=new K(new q(3.6,.12,1.15),s);D.position.set(-3,1.75,4.75),t.add(D),[0xe2413a,4886754,0xffd166,0xb07de0].forEach((e,n)=>{let r=yh(e);r.scale.setScalar(.45),r.position.set(-4.05+n*.7,1.89,4.75),t.add(r)});for(let e of[[4,1.24,4.6],[4,1.24,5.75],[4,2.24,4.6]]){let n=new K(new q(1.1,1,1),i);n.position.set(e[0],e[1],e[2]),n.rotation.y=.12,t.add(n)}for(let e of[-5.2,5.2]){let n=new K(new Aa(.08,.1,2.8,6),i);n.position.set(e,.74+1.4,6),t.add(n);let r=new K(new Ra(.22,12,8),c);r.position.set(e,.74+2.9,6),t.add(r)}let O=new $o(0xffb45e,8,20,2);O.position.set(0,3.4,5.4),t.add(O);let ee=new K(new Fa(.44,0),new J({color:0xffd166,emissive:0xe8a13c,emissiveIntensity:1.5,roughness:.3}));ee.position.set(0,7.1,.4),t.add(ee);let k=new K(new La(2.2,2.8,40),new pi({color:0xffce6b,transparent:!0,opacity:.35,side:2,blending:2,depthWrite:!1}));return k.rotation.x=-Math.PI/2,k.position.set(0,.09,7.8),t.add(k),t.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),ee.castShadow=!1,k.castShadow=!1,S.castShadow=!1,e.add(t),{group:t,marker:ee,ring:k,markerBaseY:ee.position.y}}var Sh=new class{constructor(e){this.canvas=e,this.inApp=/WhatsApp|FBAN|FBAV|Instagram|Line\//i.test(navigator.userAgent||``),this.lowMem=this.inApp||!!(window.matchMedia&&(window.matchMedia(`(pointer: coarse)`).matches||window.matchMedia(`(hover: none)`).matches))||navigator.maxTouchPoints>0&&Math.min(window.innerWidth||1024,window.innerHeight||768)<=1024&&Math.max(window.innerWidth||1024,window.innerHeight||768)<=1366,this.isMobileView=(window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches||Math.min(window.innerWidth||1024,window.innerHeight||768)<760||this.inApp),this.renderer=new Ru({canvas:e,antialias:!this.isMobileView,powerPreference:this.lowMem?`default`:`high-performance`}),this.qualityCeil=this.isMobileView?Math.min(window.devicePixelRatio||1,this.inApp?1:1.3,Math.sqrt((this.inApp?9e5:1100000)/Math.max(1,(window.innerWidth||390)*(window.innerHeight||844)))):Math.min(window.devicePixelRatio||1,1.75),this.qualityRatio=this.qualityCeil,this.qualityFloor=this.isMobileView?Math.min(this.qualityCeil,.7):1,this.qualityFrames=0,this.qualityTime=0,this.renderer.setPixelRatio(this.qualityRatio),this.renderer.shadowMap.enabled=!this.isMobileView,this.renderer.shadowMap.type=1,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.02,this.renderer.outputColorSpace=Ue,this.scene=new Vn,this.camera=new Yo(58,1,.1,2600),this.camera.position.set(0,8,22),this.lastTime=0,this.elapsed=0,this.state=`boot`,this.paused=!1,this.dexOpen=!1,this.throwing=!1,this.target=null,this.balls=fh,this.greatBalls=0,this.ultraBalls=0,this.masterBalls=0,this.ballIndex=0,this.charm=!1,this.coins=ph,this.shopOpen=!1,this.nearShop=!1,this.npcs=null,this.nearNpc=null,this.nearPlayer=null,this.shop=null,this.caught=new Set,this.portraits=new Map,this.questIndex=0,this.questSpawnTimer=0,this.questNotified=new Set,this.pickups=[],this.tweens=[],this.bursts=[],this.keys=new Set,this.jumpQueued=!1,this.pointerLocked=!1,this.dragging=!1,this.camYaw=Math.PI*.15,this.camPitch=.24,this.camDist=7.6,this.hudCache=``,this.savedData=null,this.isTouch=!1,this.inBattle=!1,this.touch=null,this.battle=null,this.multiplayer=null}get hasSave(){return!!this.savedData}async boot(){this.bindEvents(),this.resize(),this.world=Id(this.scene),Sh.camScan&&Sh.camScan(this),this.shop=xh(this.scene),im({onStart:()=>this.startGame(!1),onContinue:()=>this.startGame(!0),onToggleDex:()=>this.toggleDex(),onResume:()=>this.setPaused(!1),onMenu:()=>this.backToMenu(),onSound:()=>this.toggleSound(),onToggleShop:()=>this.toggleShop(),onBuy:e=>this.buyItem(e)}),Tm(jm.enabled),am(`Charting the Horizon…`,.06),this.dex=await new Fp().load(),this.cache=new zp(this.dex),this.battle=new eh({getModel:e=>this.cache.get(e),equippedBall:()=>this.equippedType(),ballCount:()=>this.ballStock(this.equippedType().id),throwBall:()=>this.battleThrowBall(),onFinish:(e,t)=>this.endBattle(e,t),sendBattleMove:(e,t)=>this.multiplayer?.sendBattleMove(e,t),sendBattleEnd:e=>this.multiplayer?.sendBattleEnd(e)}),this.multiplayer=new ch(this.scene,{myFighter:()=>this.pickFighter(),sendBattleMove:(e,t)=>this.multiplayer?.sendBattleMove(e,t),sendBattleEnd:e=>this.multiplayer?.sendBattleEnd(e),onBattleStart:e=>this.startPvp(e),onBattleDeclined:()=>this.multiplayer?.renderRoom(),canFight:()=>this.canPlay(),onBattleMove:e=>this.battle?.remoteMove(e.move,e.damage),onBattleEnd:e=>this.battle?.remoteEnd(e.outcome)}),this.multiplayer.autoConnect();let e=[25,906,909,912,921,935],t=0;await Promise.all(e.map(n=>this.cache.preload(vp(n)).then(()=>{t++,am(`Summoning wild Pokémon…`,.18+t/e.length*.78)}))),this.player=new $d(this.scene),this.player.teleport(mh.x,mh.z),this.initCompanion(),this.wilds=new qp(this.scene,this.dex,this.cache),this.wilds.maxWilds=this.inApp?5:this.lowMem?8:20,this.npcs=new tm(this.scene,this.cache),this.npcs.spawnAll().catch(e=>console.warn(`[Pokémon Horizon] NPCs failed to load`,e)),this.loadSave(),om(),sm(this.hasSave),this.state=`title`,this.lastTime=performance.now(),this.renderer.setAnimationLoop(()=>{document.hidden||this.animate()})}bindEvents(){window.addEventListener(`resize`,()=>this.resize()),document.addEventListener(`keydown`,e=>{let t=e.target?.tagName;t!==`INPUT`&&t!==`TEXTAREA`&&(e.code===`Tab`?(e.preventDefault(),this.shopOpen||this.toggleDex()):e.code===`Escape`?this.shopOpen?this.closeShop():this.dexOpen?this.closeDex():this.inBattle?this.battle?.flee():this.multiplayer?.panelOpen?this.multiplayer.closePanel():this.state===`playing`&&this.setPaused(!this.paused):e.code===`KeyB`&&!e.repeat?this.canPlay()&&this.startBattle():e.code===`KeyQ`&&!e.repeat?this.canPlay()&&this.switchBall():e.code===`KeyF`&&!e.repeat?this.nearShop&&this.canPlay()&&this.openShop():(e.code===`Space`&&e.preventDefault(),this.keys.add(e.code),e.code===`Space`&&!e.repeat&&(this.jumpQueued=!0),e.code===`KeyE`&&!e.repeat&&this.canPlay()&&this.throwBall()))}),document.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>this.keys.clear()),this.canvas.addEventListener(`contextmenu`,e=>e.preventDefault()),this.canvas.addEventListener(`mousedown`,e=>{this.coarsePointer||this.canPlay()&&(e.button===2?this.dragging=!0:e.button===0&&(this.pointerLocked?this.throwBall():(this.requestLook(),this.dragging=!0)))}),window.addEventListener(`mouseup`,e=>{(e.button===2||e.button===0)&&(this.dragging=!1)}),window.addEventListener(`mousemove`,e=>{this.state!==`playing`||this.paused||this.dexOpen||this.shopOpen||(this.pointerLocked||this.dragging)&&(this.camYaw-=e.movementX*.0026,this.camPitch=Pt.clamp(this.camPitch+e.movementY*.0022,.02,1.12))}),this.canvas.addEventListener(`wheel`,e=>{this.state!==`playing`||this.dexOpen||this.shopOpen||(e.preventDefault(),this.camDist=Pt.clamp(this.camDist+e.deltaY*.004,3.4,12))},{passive:!1}),document.addEventListener(`pointerlockchange`,()=>{this.pointerLocked=document.pointerLockElement===this.canvas,this.pointerLocked||this.state!==`playing`||this.paused||this.dexOpen||this.shopOpen||this.throwing||this.inBattle||this.setPaused(!0)}),window.addEventListener(`beforeunload`,()=>this.save());let e=document.getElementById(`battleBtn`);e&&(e.onclick=()=>this.startBattle());let t=document.getElementById(`pauseBattleBtn`);t&&(t.onclick=()=>{this.setPaused(!1),this.wilds&&(this.target=Gp(this.wilds.wilds,this.camera,26,Math.PI)),this.startBattle()});let n=document.getElementById(`pauseOnlineBtn`);n&&(n.onclick=()=>this.multiplayer?.togglePanel()),this.setupInputMode()}setupInputMode(){let e=window.matchMedia(`(pointer: coarse)`).matches;this.coarsePointer=e,this.isTouch=(e||window.matchMedia(`(hover: none)`).matches)||navigator.maxTouchPoints>0&&!window.matchMedia(`(hover: hover) and (pointer: fine)`).matches&&Math.min(window.innerWidth||1024,window.innerHeight||768)<=1024&&Math.max(window.innerWidth||1024,window.innerHeight||768)<=1366,document.body.classList.toggle(`touch`,this.isTouch),this.isTouch&&(this.touch=new uh({canvas:this.canvas,onLook:(e,t)=>{this.canPlay()&&(this.camYaw-=e*.005,this.camPitch=Pt.clamp(this.camPitch+t*.004,.02,1.12))},onThrow:()=>this.throwBall(),onJump:()=>{this.jumpQueued=!0},onBall:()=>{this.canPlay()&&this.switchBall()},onDex:()=>this.toggleDex(),onShop:()=>{this.state===`playing`&&!this.paused&&this.toggleShop()},onBattle:()=>this.startBattle(),onMenu:()=>{this.state===`playing`&&this.setPaused(!this.paused)}}),this.touch.show())}canPlay(){return this.state===`playing`&&!this.paused&&!this.dexOpen&&!this.shopOpen&&!this.throwing&&!this.inBattle}requestLook(){if(this.isTouch)return;let e=this.canvas.requestPointerLock?.();e&&typeof e.catch==`function`&&e.catch(()=>{})}resize(){let e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)}startGame(e){this.state=`playing`,this.paused=!1,wm(!1),cm(),lm(),this.touch?.show(),this.requestLook(),e&&this.savedData?(this.applySave(this.savedData),gm(`Voyage resumed — welcome back, Tracker.`,`good`)):(this.balls=fh,this.greatBalls=0,this.ultraBalls=0,this.masterBalls=0,this.ballIndex=0,this.charm=!1,this.coins=ph,this.caught=new Set([906]),this.portraits.clear(),this.questIndex=0,this.questNotified.clear(),this.questSpawnTimer=0,this.player.teleport(mh.x,mh.z),gm(`Welcome aboard the Brave Olivine.`,`good`),setTimeout(()=>{this.state===`playing`&&gm(`Walk, don’t sprint — sprinting spooks wild Pokémon.`,`info`)},3200)),this.pickups.length||this.createPickups(),this.wilds.fill(this.player.position,this.inApp?3:this.lowMem?5:14),this.questSpawnTimer=1.5,this.refreshHud(),this.refreshQuest(),this.save()}applySave(e){if(this.balls=Number.isFinite(e.balls)?e.balls:fh,this.greatBalls=Number.isFinite(e.greatBalls)?e.greatBalls:0,this.ultraBalls=Number.isFinite(e.ultraBalls)?e.ultraBalls:0,this.masterBalls=Number.isFinite(e.masterBalls)?e.masterBalls:0,this.charm=!!e.charm,this.ballIndex=0,this.ensureBallSelection(),this.coins=Number.isFinite(e.coins)?e.coins:ph,this.questIndex=Number.isFinite(e.questIndex)?Math.min(Math.max(0,Math.floor(e.questIndex)),_p.length):0,this.questNotified=new Set,this.caught=new Set((e.caught||[]).filter(e=>vp(e))),this.caught.add(906),this.portraits=new Map(Object.entries(e.portraits||{}).filter(([e])=>{let t=vp(Number(e));return t&&this.caught.has(t.id)})),this.portraits=new Map([...this.portraits].map(([e,t])=>[Number(e),t])),Array.isArray(e.pos)&&e.pos.length===2){let[t,n]=e.pos;Math.hypot(t,n)<400?this.player.teleport(t,n):this.player.teleport(mh.x,mh.z)}this.pickups.length||this.createPickups(),this.save()}save(){if(this.state===`boot`||this.state===`title`)return;let e={v:1,balls:this.balls,greatBalls:this.greatBalls,ultraBalls:this.ultraBalls,masterBalls:this.masterBalls,charm:this.charm,coins:this.coins,caught:[...this.caught],portraits:Object.fromEntries(this.portraits),questIndex:this.questIndex,pos:[this.player.position.x,this.player.position.z],at:Date.now()};this.savedData=e;try{localStorage.setItem(dh,JSON.stringify(e))}catch{try{delete e.portraits,localStorage.setItem(dh,JSON.stringify(e))}catch(e){console.warn(`[Pokémon Horizon] Save failed`,e)}}}loadSave(){try{let e=localStorage.getItem(dh);if(!e)return;let t=JSON.parse(e);t&&t.v===1&&(this.savedData=t)}catch(e){console.warn(`[Pokémon Horizon] Save could not be read`,e)}}refreshHud(){let e=this.equippedType();dm({balls:this.ballStock(e.id),ballLabel:e.label,coins:this.coins,caught:this.caught.size,total:pp.length}),pm([...this.caught].slice(-6).reverse().map(e=>({species:vp(e),portrait:this.portraits.get(e)||null})))}refreshQuest(){let e=_p.length,t=_p[this.questIndex];fm(t?{step:this.questIndex+1,total:e,title:t.title,desc:t.desc}:{step:e,total:e,title:`The crew sails on`,desc:`All missions complete. Keep filling the Pokédex.`})}advanceQuest(e,t){let n=_p[this.questIndex];n&&(e===`talk`&&n.type===`talk`&&n.npc===t||e===`catch`&&n.type===`catch`&&n.species===t)&&this.completeQuest()}completeQuest(){let e=_p[this.questIndex];if(e){for(this.questIndex+=1,this.coins+=80,jm.caught(),gm(`Mission complete — ${e.title}. +80 coins.`,`good`,5e3),this.questSpawnTimer=1.5;_p[this.questIndex]&&_p[this.questIndex].type===`catch`&&this.caught.has(_p[this.questIndex].species);)gm(`${_p[this.questIndex].title} — already caught.`,`info`,3600),this.questIndex+=1;this.questIndex>=_p.length&&gm(`All Rising Volt missions complete. The Brave Olivine sails on.`,`good`,6500),this.refreshHud(),this.refreshQuest(),this.save()}}updateQuest(e){if(this.state!==`playing`||!this.wilds||(this.questSpawnTimer-=e,this.questSpawnTimer>0))return;this.questSpawnTimer=2.4;let t=_p[this.questIndex];if(!t||t.type!==`catch`)return;let n=vp(t.species);n&&!this.caught.has(n.id)&&(this.wilds.pending>0||this.wilds.wilds.some(e=>e.species.id===n.id&&!e.removed)||this.spawnQuestTarget(n))}spawnQuestTarget(e){let t=e.tier===`legendary`,n=null;if(t){let e=Math.random()*Math.PI*2,t=6+Math.random()*7,r=Uu.x+Math.cos(e)*t,i=Uu.z+Math.sin(e)*t;n=new H(r,sd(r,i),i)}else{let t=hp(e);if(n=this.wilds.findSpawnPoint(this.player.position,t),!n){this.hintQuestSpot(t);return}}if(!n)return;let r=_p[this.questIndex]?.id;this.wilds.spawn(this.player.position,e,n).then(n=>{n&&r&&!this.questNotified.has(r)&&(this.questNotified.add(r),t?gm(`${e.name} appeared at the altar.`,`good`,5200):gm(`${e.name} is nearby — look around.`,`good`,4200))})}hintQuestSpot(e){let t=`hint-${e}`;this.questNotified.has(t)||(this.questNotified.add(t),e===`volcano`?gm(`Fire Pokémon live on the volcano island. Swim west and look for the smoke.`,`info`,6500):e===`sea`&&gm(`Water Pokémon swim in the sea. Wade in and look for the splash.`,`info`,6e3))}toggleDex(){this.state!==`boot`&&this.state!==`title`&&(this.dexOpen?this.closeDex():this.openDex())}openDex(){this.throwing||(this.dexOpen=!0,this.keys.clear(),document.pointerLockElement&&document.exitPointerLock(),vm(this.caught,this.portraits),jm.ui())}closeDex(){this.dexOpen=!1,ym()}toggleShop(){this.shopOpen?this.closeShop():this.openShop()}openShop(){this.state!==`playing`||this.paused||this.dexOpen||this.throwing||this.shopOpen||(this.shopOpen=!0,this.keys.clear(),document.pointerLockElement&&document.exitPointerLock(),xm(this.shopView()),jm.ui())}closeShop(){this.shopOpen&&(this.shopOpen=!1,Cm())}ballStock(e){return e===`poke`?this.balls:e===`great`?this.greatBalls:e===`ultra`?this.ultraBalls:e===`master`?this.masterBalls:0}addBalls(e,t){e===`poke`?this.balls+=t:e===`great`?this.greatBalls+=t:e===`ultra`?this.ultraBalls+=t:e===`master`&&(this.masterBalls+=t),this.ensureBallSelection()}consumeBall(e){e===`poke`?--this.balls:e===`great`?--this.greatBalls:e===`ultra`?--this.ultraBalls:e===`master`&&--this.masterBalls,this.ensureBallSelection()}equippedType(){return gh[this.ballIndex]||gh[0]}ensureBallSelection(){if(this.ballStock(this.equippedType().id)>0)return;let e=gh.findIndex(e=>this.ballStock(e.id)>0);e>=0&&(this.ballIndex=e)}switchBall(){for(let e=1;e<=gh.length;e++){let t=(this.ballIndex+e)%gh.length;if(this.ballStock(gh[t].id)>0){this.ballIndex=t,this.refreshHud(),jm.ui(),gm(`${gh[t].label} selected.`,`info`,1600);return}}gm(`No balls left — the shop is by the camp.`,`warn`,2400)}shopView(){return{coins:this.coins,stock:`${this.balls} Poké · ${this.greatBalls} Great · ${this.ultraBalls} Ultra · ${this.masterBalls} Master`,items:_h.map(e=>{let t=e.kind===`charm`&&this.charm;return{id:e.id,name:e.name,blurb:e.blurb,price:e.price,color:e.color,qtyLabel:e.kind===`ball`?`×${e.qty}`:``,featured:e.kind===`master`||e.kind===`charm`,note:t?`owned`:``,owned:t,disabled:t}})}}buyItem(e){let t=_h.find(t=>t.id===e);t&&(t.kind===`charm`&&this.charm?gm(`You already carry a Lucky Charm.`,`warn`,2200):this.coins<t.price?gm(`Not enough coins — catch more Pokémon to earn some.`,`warn`,2400):(this.coins-=t.price,t.kind===`ball`?this.addBalls(t.ball,t.qty):t.kind===`lure`?this.useLure():t.kind===`charm`&&(this.charm=!0),jm.pickup(),Sm(this.shopView()),t.kind===`ball`?gm(`Bought ${t.name} for ${t.price} coins.`,`good`,2600):t.kind===`lure`?gm(`The lure is cast — wild Pokémon are closing in.`,`good`,3e3):gm(`Lucky Charm equipped: +5% catch rate for good.`,`good`,3400),this.refreshHud(),this.save()))}useLure(){for(let e=0;e<3;e++)this.wilds.spawn(this.player.position);this.burst(this.player.position.clone().add(new H(0,1,0)),`#8ef0d0`),jm.ui()}updateShop(e){if(!this.shop)return;if(this.shop.marker.rotation.y+=e*1.5,this.shop.marker.position.y=this.shop.markerBaseY+Math.sin(this.elapsed*2)*.12,this.shop.ring.material.opacity=.28+Math.sin(this.elapsed*1.8)*.14,!this.player){this.nearShop=!1;return}let t=this.shop.group.position.x-this.player.position.x,n=this.shop.group.position.z-this.player.position.z;this.nearShop=Math.hypot(t,n)<hh}backToMenu(){this.state===`playing`&&(this.inBattle&&this.battle?.flee(),this.dexOpen&&this.toggleDex(),this.shopOpen&&this.closeShop(),this.multiplayer?.closePanel(),this.save(),this.paused=!1,this.keys.clear(),wm(!1),hm(null),this.state=`title`,um(),sm(this.hasSave),this.touch?.hide(),document.pointerLockElement&&document.exitPointerLock())}setPaused(e){this.state===`playing`&&this.paused!==e&&(this.paused=e,this.keys.clear(),e?(this.save(),document.pointerLockElement&&document.exitPointerLock(),wm(!0)):(wm(!1),this.requestLook()))}toggleSound(){jm.enabled=!jm.enabled,Tm(jm.enabled),jm.enabled&&jm.ui()}createPickups(){let e=Gu(90210);for(let t=0;t<12;t++){let t=dd(e,12,96),n=new Mn,r=yh();r.scale.setScalar(.9),n.add(r);let i=new K(new La(.5,.78,26),new pi({color:0xffce6b,transparent:!0,opacity:.55,side:2,blending:2,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=-.55,n.add(i),n.position.copy(t).add(new H(0,1,0)),this.scene.add(n),this.pickups.push({group:n,ball:r,ring:i,baseY:n.position.y,active:!0,respawnAt:0,phase:e()*6})}}updatePickups(e){for(let t of this.pickups){if(!t.active){this.elapsed>=t.respawnAt&&(t.active=!0,t.group.visible=!0);continue}if(t.phase+=e,t.group.position.y=t.baseY+Math.sin(t.phase*2)*.18,t.ball.rotation.y+=e*1.6,t.ring.rotation.z+=e*.8,t.ring.material.opacity=.4+Math.sin(t.phase*2.4)*.2,!this.canPlay())continue;let n=t.group.position.x-this.player.position.x,r=t.group.position.z-this.player.position.z;Math.hypot(n,r)<2&&Math.abs(t.group.position.y-this.player.position.y)<3&&(t.active=!1,t.group.visible=!1,t.respawnAt=this.elapsed+42,this.balls+=3,this.coins+=5,jm.pickup(),gm(`Found 3 Poké Balls and 5 coins.`,`good`,2400),this.refreshHud(),this.save())}}updateTweens(e){for(let t of[...this.tweens]){t.time+=e;let n=Math.min(1,t.time/t.duration);t.fn(n),n>=1&&(this.tweens=this.tweens.filter(e=>e!==t),t.resolve())}}tween(e,t){return new Promise(n=>{this.tweens.push({time:0,duration:e,fn:t,resolve:n})})}wait(e){return new Promise(t=>setTimeout(t,e))}burst(e,t){let n=new Float32Array(102),r=[];for(let e=0;e<34;e++){let e=new H(Math.random()-.5,Math.random()*.9,Math.random()-.5).normalize().multiplyScalar(1.6+Math.random()*2.6);r.push(e)}let i=new Fr;i.setAttribute(`position`,new br(n,3));let a=new _a({color:new G(t||`#ffd166`),size:.24,transparent:!0,opacity:1,blending:2,depthWrite:!1}),o=new Sa(i,a);o.position.copy(e),this.scene.add(o),this.bursts.push({points:o,geo:i,mat:a,velocities:r,life:0,duration:1.15})}updateBursts(e){for(let t of[...this.bursts]){t.life+=e;let n=t.geo.attributes.position.array;for(let r=0;r<t.velocities.length;r++){let i=t.velocities[r];n[r*3]+=i.x*e,n[r*3+1]+=i.y*e,n[r*3+2]+=i.z*e,i.y-=3.4*e}t.geo.attributes.position.needsUpdate=!0,t.mat.opacity=Math.max(0,1-t.life/t.duration),t.life>=t.duration&&(this.scene.remove(t.points),t.geo.dispose(),t.mat.dispose(),this.bursts=this.bursts.filter(e=>e!==t))}}challengePlayer(){let e=this.multiplayer,t=this.nearPlayer;if(!e||e.status!==`online`||!t)return!1;if(e.battleTarget||e.incoming){gm(`A battle is already pending.`,`warn`,1800);return!0}if(!e.players.has(t.id))return!1;return e.challenge(t.id),gm(`Battle request sent to ${t.name}.`,`good`,2200),!0}async throwBall(){if(!this.canPlay())return;let e=this.target;if(this.nearStadium&&window.horizonStadium){window.horizonStadium.enter(this.nearStadium.id);return}if(this.nearAirship&&window.horizonStadium){window.horizonStadium.airship();return}if(this.nearNpc&&(!e||Math.hypot(e.root.position.x-this.player.position.x,e.root.position.z-this.player.position.z)>10)){this.talkToNpc(this.nearNpc);return}if(!e){if(!this.challengePlayer()){if(this.nearNpc)this.talkToNpc(this.nearNpc);else if(this.nearStadium&&window.horizonStadium)window.horizonStadium.enter(this.nearStadium.id);else if(this.nearAirship&&window.horizonStadium)window.horizonStadium.airship();else gm(`No Pokémon in range — get closer and aim at one.`,`warn`,2200)}return}let t=this.equippedType();if(this.ballStock(t.id)<=0){gm(`No ${t.label}s left — press Q to switch balls.`,`warn`,3e3);return}this.consumeBall(t.id),this.refreshHud(),this.throwing=!0,hm(null),this.player.triggerThrow(),jm.throw();let n=yh(t.color);this.scene.add(n);let r=this.player.getHandWorld(new H),i=e.root.position.clone().add(new H(0,e.species.size*.5,0));n.position.copy(r),await this.tween(.5,e=>{n.position.lerpVectors(r,i,e),n.position.y+=Math.sin(e*Math.PI)*3.8,n.rotation.x-=.4,n.rotation.y+=.25}),jm.hit(),e.setFrozen(!0),await this.tween(.26,t=>{e.root.scale.setScalar(Math.max(.02,1-t))}),e.hide(),n.position.copy(i),await this.tween(.28,e=>{n.position.y=i.y-e*1.1});let a=Math.min(1,Kp(e,!1)+t.bonus+(this.charm?.05:0)),o=t.id===`master`||Math.random()<a,s=o?3:1+Math.floor(Math.random()*2);for(let e=0;e<s;e++)await this.tween(.72,e=>{n.rotation.z=Math.sin(e*Math.PI*3)*.42}),n.rotation.z=0,await this.wait(150);if(o){let t=e.species;this.caught.add(t.id),this.advanceQuest(`catch`,t.id);let r=vh[t.tier]??12;this.coins+=r;let i=Am(e.source);i&&this.portraits.set(t.id,i),jm.caught(),this.burst(e.root.position.clone().add(new H(0,1,0)),dp[t.tier].color),gm(`Gotcha! ${t.name} was caught. +${r} coins.`,`good`),this.wilds.remove(e),this.refreshHud(),this.save(),await this.tween(.5,e=>{n.scale.setScalar(1-e),n.position.y+=e*1.4}),this.scene.remove(n),bh(n),t.tier===`legendary`&&gm(`${t.name} — a legend of the Horizons joins the crew.`,`good`,5e3)}else jm.fail(),gm(`${e.species.name} broke free!`,`warn`),e.show(),e.startFlee(),await this.wait(120),this.scene.remove(n),bh(n);this.throwing=!1}readInput(){let e=this.touch?this.touch.read():null;if(!this.canPlay())return{forward:0,strafe:0,sprint:!1,jump:!1};let t=+!!this.keys.has(`KeyW`)-!!this.keys.has(`KeyS`),n=+!!this.keys.has(`KeyD`)-!!this.keys.has(`KeyA`);e&&(t+=e.forward,n+=e.strafe),t=Pt.clamp(t,-1,1),n=Pt.clamp(n,-1,1);let r=this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`)||!!e?.sprint,i=this.jumpQueued||!!e?.jump;return this.jumpQueued=!1,{forward:t,strafe:n,sprint:r,jump:i}}updateCamera(e){let t=this.player.position,n=Math.cos(this.camPitch),d=this.camDist;if(Sh.camClear){let a=Sh.camClear(t.x,t.y+1.45,t.z,this.camYaw,this.camPitch,d);this._camOb=this._camOb==null?a:(a<this._camOb?a:this._camOb+(a-this._camOb)*Math.min(1,e*4)),d=Math.min(d,this._camOb)}let r=new H(t.x+Math.sin(this.camYaw)*n*d,t.y+1.45+Math.sin(this.camPitch)*d,t.z+Math.cos(this.camYaw)*n*d),i=sd(r.x,r.z)+1.1;r.y<i&&(r.y=i),this.camera.position.lerp(r,1-Math.exp(-e*16)),this.camera.lookAt(t.x,t.y+1.35,t.z)}updateTargeting(){let b=document.getElementById(`touchThrow`);if(!this.canPlay()){this.target=null,this.nearPlayer=null,hm(null),b&&(b.removeAttribute(`data-mode`),b.setAttribute(`aria-label`,`Throw ball, talk or battle`),b.title=`Throw ball, talk or battle`,b.querySelector(`.btn-label`)&&(b.querySelector(`.btn-label`).textContent=`Throw`));return}let e=Gp(this.wilds.wilds,this.camera,this.isTouch?24:19,Pt.degToRad(this.isTouch?80:28));this.target=e;{let _p=this.player.position;this.nearStadium=Sh.findStadium?Sh.findStadium(_p.x,_p.z):null;this.nearAirship=!!(Sh.nearestDock&&Sh.nearestDock(_p.x,_p.z));}let c=null;if(this.multiplayer&&this.multiplayer.status===`online`&&this.multiplayer.remotes){let r=this.multiplayer,l=4.6;for(let[a,o]of r.remotes){if(!o||!o.ready)continue;let s=r.players.get(a);if(!s)continue;let i=Math.hypot(o.root.position.x-this.player.position.x,o.root.position.z-this.player.position.z);i<l&&(l=i,c={id:a,name:s.name||`Trainer`})}}this.nearPlayer=c;let t=this.equippedType(),n=this.ballStock(t.id),r=this.nearShop?`<span class="sep"></span><span class="key">F</span> Shop`:``,talk=!!this.nearNpc&&(!e||Math.hypot(e.root.position.x-this.player.position.x,e.root.position.z-this.player.position.z)>10);b&&(b.dataset.mode=this.nearStadium||this.nearAirship?`enter`:talk?`talk`:e?`throw`:this.nearPlayer?`battle`:this.nearNpc?`talk`:`throw`,b.title=this.nearStadium?`Enter stadium`:this.nearAirship?`Airship`:talk?`Talk`:e?`Throw ball`:this.nearPlayer?`Battle`:this.nearNpc?`Talk`:`Throw ball`,b.setAttribute(`aria-label`,b.title),b.querySelector(`.btn-label`)&&(b.querySelector(`.btn-label`).textContent=this.nearStadium?`Enter`:this.nearAirship?`Enter`:talk?`Talk`:e?`Throw`:this.nearPlayer?`Battle`:this.nearNpc?`Talk`:`Throw`));if(this.nearStadium)hm(`<span class="key">${this.isTouch?`ENTER`:`E`}</span> Enter <strong>${this.nearStadium.name}</strong> <span class="muted">· ${this.nearStadium.leader}</span>`,`idle`);else if(this.nearAirship)hm(`<span class="key">${this.isTouch?`ENTER`:`E`}</span> Airship travel <span class="muted">— go to an island</span>`,`idle`);else if(talk){let n=this.nearNpc.partnerName;hm(`<span class="key">${this.isTouch?`TALK`:`E`}</span> Talk to <strong>${this.nearNpc.def.name}</strong>${n?` <span class="muted">and ${n}</span>`:``}${r}`,`idle`)}else if(e&&!this.nearStadium){let n=Math.round(Math.min(1,Kp(e,this.player.sprinting)+t.bonus+(this.charm?.05:0))*100);hm(`<span class="key">${this.isTouch?`THROW`:`E`}</span> throw a <strong>${t.label}</strong> at <strong>${e.species.name}</strong><span class="chance">${n}%</span>${r}`,`target`)}else if(this.nearPlayer)hm(`<span class="key">${this.isTouch?`BATTLE`:`E`}</span> Battle <strong>${this.nearPlayer.name}</strong>`,`idle`);else if(this.nearNpc){let e=this.nearNpc.partnerName;hm(`<span class="key">${this.isTouch?`TALK`:`E`}</span> Talk to <strong>${this.nearNpc.def.name}</strong>${e?` <span class="muted">and ${e}</span>`:``}`,`idle`)}else this.nearStadium?hm(`<span class="key">${this.isTouch?`ENTER`:`E`}</span> Enter <strong>${this.nearStadium.name}</strong> <span class="muted">· ${this.nearStadium.leader}</span>`,`idle`):this.nearAirship?hm(`<span class="key">${this.isTouch?`ENTER`:`E`}</span> Airship travel <span class="muted">— go to an island</span>`,`idle`):this.nearShop?hm(`<span class="key">F</span> Brave Olivine Supply <span class="muted">— balls, lures & charms</span>`,`idle`):hm(n>0?`<span class="key">${this.isTouch?`THROW`:`E`}</span> throw a ${t.label} <span class="muted">— aim at a wild Pokémon</span>`:`<span class="muted">Out of balls — press Q to switch, or visit the shop by camp</span>`,`idle`)}talkToNpc(e){if(!e)return;jm.ui();let t=e.partnerInfo;if(t){let e=[t.name];t.types.length&&e.push(t.types.join(` / `)),t.abilities.length&&e.push(t.abilities.join(`, `)),gm(e.join(` · `),`good`,6e3)}let n=e.partnerName?` (${e.partnerName})`:``;gm(`${e.def.name}${n}: “${e.talk()}”`,`info`,5600),this.advanceQuest(`talk`,e.def.id)}animate(){let e=performance.now();if(this.isMobileView&&!document.hidden&&this.state===`playing`&&!this.inBattle&&!this.paused&&!this.dexOpen&&!this.shopOpen){this.qualityTime+=Math.min(e-this.lastTime,60);if(++this.qualityFrames>=20){let m=this.qualityTime/this.qualityFrames;this.qualityTime=0;this.qualityFrames=0;if(m>20&&this.qualityRatio>this.qualityFloor){this.qualityRatio=Math.max(this.qualityFloor,this.qualityRatio-.15);this.qualityGood=0;this.renderer.setPixelRatio(this.qualityRatio);}else if(m<13&&this.qualityRatio<this.qualityCeil){this.qualityGood=(this.qualityGood||0)+1;if(this.qualityGood>=6){this.qualityGood=0;this.qualityRatio=Math.min(this.qualityCeil,this.qualityRatio+.1);this.renderer.setPixelRatio(this.qualityRatio);}}else this.qualityGood=0;}}else{this.qualityTime=0;this.qualityFrames=0}let t=Math.min((e-this.lastTime)/1e3,.05);this.lastTime=e,this.elapsed+=t,this.state===`title`&&(this.camYaw+=t*.055),this.paused||this.dexOpen||this.shopOpen||this.inBattle||(this.player.update(t,this.readInput(),this.camYaw),this.wilds&&this.wilds.update(t,this.player.position,this.player.sprinting),this.updatePickups(t),this.updateQuest(t));let n=!this.paused&&!this.dexOpen&&!this.shopOpen&&!this.inBattle;this.npcs&&(this.npcs.update(n?t:0,this.player.position,this.elapsed),this.nearNpc=n?this.npcs.nearest(this.player.position,4.2):null),this.updateCompanion&&this.updateCompanion(n?t:0,this.elapsed),this.updateDock&&this.updateDock(n?t:0,this.elapsed),this.updateStadiums&&this.updateStadiums(n?t:0,this.elapsed),this.world.update(t,this.elapsed,this.player.position),this.updateTweens(t),this.updateBursts(t),this.updateCamera(t),this.updateShop(t),this.updateTargeting(),this.multiplayer&&this.player&&this.multiplayer.update(t,{x:this.player.position.x,y:this.player.position.y,z:this.player.position.z,yaw:this.player.yaw}),this.renderer.render(this.scene,this.camera)}pickFighter(){this.caught.add(906);let e=[...this.caught];return{species:(e.length?vp(e[e.length-1]):vp(906))||vp(906),level:6+Math.min(24,this.caught.size*2),partner:!1}}startBattle(){if(!this.canPlay()||this.inBattle||!this.battle)return;let e=this.target||Gp(this.wilds.wilds,this.camera,this.isTouch?24:19,Pt.degToRad(this.isTouch?80:30));e?(this.inBattle=!0,this.keys.clear(),document.pointerLockElement&&document.exitPointerLock(),e.setFrozen(!0),this.battle.start({wild:e,fighter:this.pickFighter()})):gm(`No Pokémon in range — get closer and aim at one.`,`warn`,2200)}registerCatch(e){let t=e.species;this.caught.add(t.id),this.advanceQuest(`catch`,t.id);let n=vh[t.tier]??12;this.coins+=n;let r=Am(e.source);return r&&this.portraits.set(t.id,r),jm.caught(),e.root&&this.burst(e.root.position.clone().add(new H(0,1,0)),dp[t.tier].color),this.wilds.remove(e),this.refreshHud(),this.save(),gm(`Gotcha! ${t.name} was caught. +${n} coins.`,`good`),n}battleThrowBall(){let e=this.battle?.wild,t=this.equippedType();if(!e)return{empty:!0,text:`No target.`};if(this.ballStock(t.id)<=0)return{empty:!0,text:`No ${t.label}s left — the shop has more.`};this.consumeBall(t.id),this.refreshHud();let n=Math.max(0,this.battle.foeHp/Math.max(1,this.battle.foeMax)),r=Math.min(1,Kp(e,!1)+t.bonus+(this.charm?.05:0)+(1-n)*.3);return t.id===`master`||Math.random()<r?(this.registerCatch(e),{caught:!0,text:`Gotcha! ${e.species.name} was caught.`}):{text:`${e.species.name} broke free!`}}startPvp(e){if(!e||!e.fighter||this.inBattle)return;let t=vp(e.fighter.species);t&&(this.inBattle=!0,this.keys.clear(),document.pointerLockElement&&document.exitPointerLock(),this.multiplayer?.closePanel?.(),this.battle.startPvp({foe:{id:e.id,name:e.name,species:t,level:e.fighter.level},fighter:this.pickFighter(),myTurn:!!e.initiator}))}endBattle(e,t){if(this.inBattle=!1,this.multiplayer?.clearBattle(),this.lastTime=performance.now(),t&&!t.removed){if(e===`win`){let e=Math.round((vh[t.species.tier]??12)*.75);this.coins+=e,this.wilds.remove(t),this.refreshHud(),this.save(),gm(`Battle won — ${t.species.name} fainted. +${e} coins.`,`good`,4200)}else t.show(),t.setFrozen(!1),(e===`run`||e===`lose`)&&t.startFlee(),e===`lose`&&gm(`You lost the battle. Catch more Pokémon to get stronger.`,`warn`,4200)}}}(document.getElementById(`game`));Sh.species=function(e){return vp(e)||null},Sh.terrainH=function(e,t){return sd(e,t)},Sh.sdc=function(e,t,n){return cd(e,t,n)},window.horizon=Sh,Sh.initCompanion=function(){
  var self=this,sp=vp(906);
  if(!sp||!this.cache)return;
  this.companion=null;
  Promise.resolve(this.cache.get(sp)).then(function(g){
    if(!g||self.companion)return;
    // Use the Pokemon 3D API model 906.glb as it is (one mesh, no bones).
    var root=new Mn(),model=ef(g.scene);
    model.traverse(function(o){if(o.isMesh){o.castShadow=true;o.receiveShadow=false;}});
    root.add(model);
    root.scale.setScalar(.9);
    self.scene.add(root);
    var basePos=model.position.clone(),baseRot=model.rotation.clone();
    self.companion={root:root,model:model,basePos:basePos,baseRot:baseRot,phase:0,gait:0,speed:0};
  }).catch(function(){});
}
Sh.updateCompanion=function(e,t){
  var c=this.companion,pl=this.player;
  if(!c||!pl)return;
  var dt=Math.min(Math.max(0,e),.1),p=pl.position,y=pl.yaw;
  var spot=$p(p.x-Math.sin(y)*1.15-Math.cos(y)*.95,p.z-Math.cos(y)*1.15+Math.sin(y)*.95);
  var dx=spot.x-c.root.position.x,dz=spot.z-c.root.position.z,dist=Math.hypot(dx,dz);
  var moving=false;
  if(dist>24){c.root.position.set(spot.x,spot.y,spot.z);c.speed=0;c.gait=0;c.phase=0;}
  else if(dist>.3){
    var maxS=Math.max(4.6,Math.min(11,(pl.speed||0)*1.4+1.6));
    var spd=Math.min(maxS,Math.max(1.6,dist*4.5));
    var step=Math.min(dist,spd*dt);
    var nx=c.root.position.x+dx/dist*step,nz=c.root.position.z+dz/dist*step;
    if(cd(nx,nz,.4)||Math.hypot(nx-p.x,nz-p.z)<2.2){c.root.position.x=nx;c.root.position.z=nz;}
    c.root.position.y=sd(c.root.position.x,c.root.position.z);
    var ty=Math.atan2(dx,dz),d=ty-c.root.rotation.y;
    while(d>Math.PI)d-=Math.PI*2;
    while(d<-Math.PI)d+=Math.PI*2;
    c.root.rotation.y+=d*Math.min(1,dt*10);
    moving=step>.0005;
    c.speed+=(spd-c.speed)*Math.min(1,dt*8);
  }else{
    c.root.position.y=sd(c.root.position.x,c.root.position.z);
    c.speed+=(0-c.speed)*Math.min(1,dt*10);
  }
  c.gait+=((moving?1:0)-c.gait)*Math.min(1,dt*(moving?8:6));
  var g=Math.min(1,c.gait),sp=c.speed;
  if(g>.01)c.phase+=dt*Math.PI*2*Math.min(4.6,1.35+sp*.62);
  var sn=Math.sin(c.phase),cs=Math.cos(c.phase);
  // The API model has no rig, so animate the whole body: hop, rock side to side and sway.
  var hop=Math.abs(sn)*.11*g*Math.min(1.2,.8+sp*.05);
  c.model.position.y=c.basePos.y+hop+(Math.sin(t*2.1)*.006+.004)*(1-g);
  c.model.rotation.x=c.baseRot.x+(.02+Math.min(.09,sp*.018))*g+cs*.028*g;
  c.model.rotation.z=c.baseRot.z+sn*(.075+Math.min(.03,sp*.004))*g;
  c.model.rotation.y=c.baseRot.y+sn*.05*g;
}
Sh.mapTerrain=function(){
  if(Sh._mapTerrain)return Sh._mapTerrain;
  var N=96,min=-200,max=200,cells=[];
  for(var j=0;j<N;j++)for(var i=0;i<N;i++){
    var x=min+(i+.5)/N*(max-min),z=min+(j+.5)/N*(max-min),h=rd(x,z);
    cells.push(h<-3?0:h<-.25?1:h<.3?2:h<2.2?3:h<7?4:h<14?5:6);
  }
  Sh._mapTerrain={n:N,min:min,max:max,cells:cells};
  return Sh._mapTerrain;
}
Sh.mapInfo=function(){
  var pl=this.player,mp=this.multiplayer,out={x:0,z:0,yaw:Math.PI,players:[],room:``,status:`solo`,count:0,dock:null,places:[]};
  if(pl){out.x=pl.position.x;out.z=pl.position.z;out.yaw=pl.yaw;}
  out.places.push({name:`Camp`,x:9.5,z:15.5,kind:`camp`});
  out.places.push({name:`Altar`,x:44,z:-38,kind:`altar`});
  if(mp){
    out.room=mp.room||``;out.status=mp.status||`solo`;
    if(mp.players)out.count=mp.players.size;
    if(mp.remotes)mp.remotes.forEach(function(r){
      var rp=r.root.position;
      if(!r.ready&&Math.abs(rp.x)+Math.abs(rp.z)<.01)return;
      out.players.push({name:r.name||`Trainer`,x:rp.x,z:rp.z,yaw:r.yaw||0,d:Math.hypot(rp.x-out.x,rp.z-out.z)});
    });
  }
  if(dockSite){
    out.dock={x:dockSite.x,z:dockSite.z,shipX:dockSite.shipX,shipZ:dockSite.shipZ};
    out.places.push({name:`Pokémon Dock`,x:dockSite.x,z:dockSite.z,kind:`dock`});
  }
  if(Sh.stadiumSites)for(var si=0;si<Sh.stadiumSites.length;si++){var sto=Sh.stadiumSites[si];out.places.push({name:sto.name,x:sto.x,z:sto.z,kind:`stadium`});}
  return out;
}
Sh.updateDock=function(e,t){
  if(!dockShip)return;
  dockShip.group.position.y=dockShip.baseY+Math.sin(t*.55)*.11;
  dockShip.group.rotation.z=Math.sin(t*.42)*.012;
  dockShip.group.rotation.x=Math.sin(t*.37)*.007;
}
function buildDock(scene){
  // Pier root: where the main island shore meets the sea, under the Brave Olivine.
  var dx=-.615,dz=.789,x=9.5,z=15.5,n=0;
  while(n++<400&&rd(x,z)>1.15){x+=dx*.5;z+=dz*.5;}
  var ox=x,oz=z,deckY=1.15,L=32,W=5.2;
  var grp=new Mn();
  grp.position.set(ox,deckY,oz);
  var ang=Math.atan2(dx,dz);
  grp.rotation.y=ang;
  scene.add(grp);
  var wood=Ld(0xb5854e,{roughness:.86}),wood2=Ld(0x9c6c3a,{roughness:.9}),dark=Ld(0x5b4130,{roughness:.9}),rope=Ld(0xd9c9a6,{roughness:.95});
  function box(w,h,d,m,px,py,pz){var o=Z(w,h,d,m);o.position.set(px||0,py||0,pz||0);grp.add(o);return o;}
  function cyl(rt,rb,h,m,px,py,pz,rx,rz){var o=new K(new Aa(rt,rb,h,10),m);o.castShadow=true;o.position.set(px||0,py||0,pz||0);if(rx)o.rotation.x=rx;if(rz)o.rotation.z=rz;grp.add(o);return o;}
  // Pier deck: planks, beams and piles.
  for(var p=0;p<21;p++)box(W,.16,1.55,p%2?wood:wood2,0,-.08,-1.8+p*1.7);
  for(var bm=-1.5;bm<=L+1;bm+=5.3)box(W+.6,.3,.34,dark,0,-.31,bm);
  for(var pq=0;pq<=L+1;pq+=8.4){
    for(var sx of[-1,1]){
      box(.36,11,.36,dark,sx*(W/2-.25),-5.3,pq);
      cyl(.17,.2,.85,dark,sx*(W/2-.22),.43,pq+1.1);
    }
  }
  // Railings.
  for(var rl of[-1,1]){
    box(.12,.12,L+3.4,rope,rl*(W/2-.08),1.02,L/2-1.4);
    box(.1,.1,L+3.4,rope,rl*(W/2-.08),.55,L/2-1.4);
    for(var rp=-1.5;rp<=L+1;rp+=3.35)box(.13,.98,.13,dark,rl*(W/2-.08),.49,rp);
  }
  // Lamp posts with warm lamps.
  var lampMat=new J({color:0xffe2a8,emissive:0xffb347,emissiveIntensity:1.15,roughness:.35});
  for(var lz of[3,12,21,30]){
    for(var ls of[-1,1]){
      cyl(.07,.11,3.1,dark,ls*(W/2-.14),1.55,lz);
      var lamp=new K(new Ra(.19,12,10),lampMat);lamp.position.set(ls*(W/2-.14),3.25,lz);grp.add(lamp);
      var cap=new K(new Aa(.24,.3,.18,10),dark);cap.position.set(ls*(W/2-.14),3.47,lz);grp.add(cap);
    }
  }
  // Entrance arch with the dock sign.
  function textTex(text,fg,bg,w,h,size){
    var cv=document.createElement(`canvas`);cv.width=w||512;cv.height=h||128;
    var c2=cv.getContext(`2d`);
    c2.fillStyle=bg||`#3f2a1c`;c2.fillRect(0,0,cv.width,cv.height);
    c2.strokeStyle=`#ffcb6b`;c2.lineWidth=10;c2.strokeRect(8,8,cv.width-16,cv.height-16);
    c2.fillStyle=fg||`#fff3d6`;c2.font=`bold ${size||64}px Outfit, system-ui, sans-serif`;
    c2.textAlign=`center`;c2.textBaseline=`middle`;c2.fillText(text,cv.width/2,cv.height/2+4);
    var t=new Ta(cv);t.colorSpace=Ue;return t;
  }
  for(var ap of[-1,1])box(.32,4.2,.32,dark,ap*(W/2+.05),2.0,-2.6);
  box(W+1.4,.3,.34,dark,0,4.02,-2.6);
  var signMat=new J({map:textTex(`POKÉMON DOCK`,`#fff3d6`,`#3f2a1c`,512,128,62),roughness:.8});
  var sign=new K(new q(4.6,1.05,.18),signMat);sign.position.set(0,3.4,-2.62);sign.castShadow=true;grp.add(sign);
  // ---- Large transport ship moored on the right side of the pier ----
  var ship=new Mn(),sx0=8.9,sz0=20,shipY=-deckY;
  ship.position.set(sx0,shipY,sz0);
  grp.add(ship);
  var hullWhite=Ld(0xf4f1e8,{roughness:.72}),hullRed=Ld(0x8e2f2a,{roughness:.82}),hullBlue=Ld(0x2c6fb2,{roughness:.7}),hullDark=Ld(0x1b2f42,{roughness:.8}),teak=Ld(0xd9c7a3,{roughness:.85}),glass=Ld(0x16324a,{roughness:.25,metalness:.35}),winLit=new J({color:0xffd88a,emissive:0xffb44a,emissiveIntensity:.95,roughness:.35}),funnelRed=Ld(0xc8393a,{roughness:.66}),blackMat=Ld(0x22262b,{roughness:.8}),orange=Ld(0xf08a2c,{roughness:.6});
  function sbox(w,h,d,m,px,py,pz,rx,ry,rz){
    var o=Z(w,h,d,m);o.position.set(px||0,py||0,pz||0);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;ship.add(o);return o;
  }
  function scyl(rt,rb,h,m,px,py,pz,rx,rz,seg){
    var o=new K(new Aa(rt,rb,h,seg||12),m);o.castShadow=true;o.position.set(px||0,py||0,pz||0);if(rx)o.rotation.x=rx;if(rz)o.rotation.z=rz;ship.add(o);return o;
  }
  // Hull: red lower body, white upper hull, blue stripe, dark keel.
  sbox(10,3.0,41,hullRed,0,-.2,0);
  sbox(10.8,3.4,43,hullWhite,0,2.55,0);
  sbox(10.9,.5,43.15,hullBlue,0,1.45,0);
  sbox(9.2,1.1,38,hullDark,0,-1.75,0);
  // Bow and stern cones.
  var bow=scyl(.06,5.4,4.4,hullWhite,0,2.45,23.4,Math.PI/2,0,16);bow.scale.set(1,.63,1);
  var stern=scyl(.06,5.4,2.6,hullWhite,0,2.45,-22.6,-Math.PI/2,0,16);stern.scale.set(1,.63,1);
  // Main deck and bulwarks.
  sbox(11.2,.28,43.4,teak,0,4.42,0);
  for(var hb of[-1,1]){
    sbox(.24,.7,43.4,hullWhite,hb*5.35,4.86,0);
    sbox(.14,.16,43.4,hullWhite,hb*5.3,5.72,0);
    for(var bp=-20;bp<=20;bp+=4)sbox(.12,.9,.12,hullDark,hb*5.3,5.25,bp);
  }
  // Deck cargo containers.
  var cCols=[Ld(0xe0523f,{roughness:.7}),Ld(0x3f7f74,{roughness:.7}),Ld(0xf2b33d,{roughness:.7}),Ld(0x4a79c9,{roughness:.7}),Ld(0x8a5bb0,{roughness:.7})];
  var ci=0;
  for(var rz2=1.5;rz2<=15.5;rz2+=4.9){
    for(var rx2 of[-3.35,-.55,2.25]){
      var hgt=(ci%3===1)?2:1;
      for(var t2=0;t2<hgt;t2++)sbox(2.55,2.45,4.55,cCols[(ci+t2*2)%cCols.length],rx2,5.8+t2*2.5,rz2);
      ci++;
    }
  }
  // Superstructure at the stern.
  sbox(9.6,2.8,10,hullWhite,0,5.95,-13);
  sbox(9.7,.8,10.1,glass,0,6.75,-13);
  for(var wx=-3.6;wx<=3.6;wx+=1.8)sbox(1.15,.55,.12,winLit,wx,6.75,-7.93);
  sbox(8.0,2.5,7.4,hullWhite,0,8.6,-13.6);
  sbox(8.1,.75,7.5,glass,0,9.3,-13.6);
  for(var wx2=-2.7;wx2<=2.7;wx2+=1.8)sbox(1.15,.5,.12,winLit,wx2,9.3,-9.83);
  sbox(9.4,2.3,4.8,hullWhite,0,11,-14.8);
  sbox(9.5,1.0,4.9,glass,0,11.3,-14.8);
  for(var wx3=-3.8;wx3<=3.8;wx3+=1.9)sbox(1.3,.62,.12,winLit,wx3,11.3,-12.33);
  sbox(9.9,.32,5.3,hullWhite,0,12.3,-14.8);
  // Funnel, mast and radar.
  scyl(1.12,1.38,5.4,funnelRed,0,14.1,-8.2);
  scyl(1.2,1.2,.8,blackMat,0,16.6,-8.2);
  scyl(1.26,1.33,.55,hullWhite,0,14.9,-8.2);
  scyl(.11,.15,5.2,hullWhite,0,15.0,-15.4,0,0,8);
  sbox(2.7,.13,.13,hullWhite,0,16.4,-15.4);
  sbox(1.25,.5,.55,hullWhite,0,14.4,-15.4);
  sbox(.5,.2,.2,glass,0,14.4,-15.1);
  // Lifeboats on both sides.
  for(var lb of[-1,1]){
    for(var lz2 of[-17.8,-12.4]){
      var boat=scyl(.52,.52,3.4,orange,lb*5.85,6.35,lz2,Math.PI/2,0,10);
      boat.scale.set(1,.8,1);
    }
  }
  // Ship name boards.
  var nameMat=new J({map:textTex(`S.S. SEAFARER`,`#16324a`,`#f4f1e8`,512,96,52),roughness:.75});
  for(var nb of[-1,1]){
    var nbMesh=new K(new q(.12,1.0,7.6),nameMat);nbMesh.position.set(nb*5.43,3.05,9.2);ship.add(nbMesh);
    nbMesh.rotation.y=nb<0?Math.PI:0;
  }
  // Gangway from the pier up to a side door on the ship.
  sbox(1.6,2.2,.24,hullDark,3.46,4.3,19.4);
  sbox(1.5,.15,2.8,teak,2.74,3.05,19.3);
  var ramp=new K(new q(1.4,.16,8.4),teak);ramp.position.set(2.68,2.1,13.9);ramp.rotation.x=-.233;ship.add(ramp);
  for(var rr of[-.72,.72]){
    var rail=new K(new q(.09,.09,8.4),rope);rail.position.set(2.68+rr,2.95,13.9);rail.rotation.x=-.233;ship.add(rail);
  }
  try{hzMergeStatic(grp);hzMergeStatic(ship);}catch(err){}
  dockShip={group:ship,baseY:shipY};
  // Deck height for the pier so the player and Sprigatito can walk on it.
  dockDeck={h:function(wx,wz,base){
    for(var di=0;di<seaDocks.length;di++){
      var dk=seaDocks[di];
      if(!dk.hw||!dk.len)continue;
      var lx=wx-dk.pierX,lz=wz-dk.pierZ,al=lx*dk.dx+lz*dk.dz,side=-lx*dk.dz+lz*dk.dx;
      if(al>=(dk.deckFrom||-2)&&al<=dk.len+1.2&&Math.abs(side)<=dk.hw+.12&&dk.deckY>base)base=dk.deckY;
    }
    return base;
  }};
  var cw=Math.cos(ang),sw2=Math.sin(ang);
  dockSite={
    x:ox+dx*16,z:oz+dz*16,
    shipX:ox+sx0*cw+sz0*dx,
    shipZ:oz-sx0*dx+sz0*cw
  };
  var hmx=ox+dx*16-dz*7.4,hmz=oz+dz*16+dx*7.4;
  seaDocks.push({id:`home`,name:`Home Island`,x:dockSite.x,z:dockSite.z,pierX:ox,pierZ:oz,dx:dx,dz:dz,entryX:9.5,entryZ:15.5,moorX:hmx,moorZ:hmz,yaw:ang,group:grp,hw:W/2,len:L,deckY:deckY,deckFrom:-2.6,railFrom:-1.5,railTo:L+1.0,solids:[{x:sx0,z:sz0,hx:5.7,hz:23.6}]});
  try{buildSeaDocks(scene);}catch(err){console.warn(`[Pokémon Horizon] Sea docks`,err);}
  console.info(`[Pokémon Horizon] Pokémon Dock built at`,Math.round(ox),Math.round(oz));
  return dockDeck;
};
// ==== World stadiums: walk-in Gym buildings ====
var stadiumSites=[];
Sh.stadiumSites=stadiumSites;
function shadeHex(hex,f){
  var s=String(hex||'#c9a36b').replace('#','');
  if(s.length===3)s=s[0]+s[0]+s[1]+s[1]+s[2]+s[2];
  var n=parseInt(s,16); if(isNaN(n))n=0xc9a36b;
  var r=Math.min(255,Math.max(0,Math.round((n>>16&255)*f))),g=Math.min(255,Math.max(0,Math.round((n>>8&255)*f))),b=Math.min(255,Math.max(0,Math.round((n&255)*f)));
  return 'rgb('+r+','+g+','+b+')';
}
function stadiumFitText(c,text,y,maxW,size){
  c.font='bold '+size+'px Outfit, system-ui, sans-serif';
  var w=c.measureText(text).width;
  if(w>maxW){size=Math.max(18,Math.floor(size*maxW/w));c.font='bold '+size+'px Outfit, system-ui, sans-serif';}
  c.fillText(text,256,y);
}
function stadiumSignTex(top,bottom,bg,fg){
  var cv=document.createElement('canvas'); cv.width=512; cv.height=160;
  var c=cv.getContext('2d');
  c.fillStyle=bg; c.fillRect(0,0,512,160);
  c.strokeStyle=fg; c.lineWidth=10; c.strokeRect(8,8,496,144);
  c.fillStyle=fg; c.textAlign='center'; c.textBaseline='middle';
  stadiumFitText(c,top,60,468,60);
  stadiumFitText(c,bottom,116,468,30);
  var t=new Ta(cv); t.colorSpace=Ue; return t;
}
function stadiumBadgeTex(icon,bg,fg){
  var cv=document.createElement('canvas'); cv.width=256; cv.height=256;
  var c=cv.getContext('2d');
  c.fillStyle=bg; c.fillRect(0,0,256,256);
  c.fillStyle='#f7f4ea'; c.beginPath(); c.arc(128,128,112,0,Math.PI*2); c.fill();
  c.fillStyle=fg; c.beginPath(); c.arc(128,128,92,0,Math.PI*2); c.fill();
  c.fillStyle='#fff'; c.font='bold 116px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
  c.textAlign='center'; c.textBaseline='middle'; c.fillText(icon||'★',128,136);
  var t=new Ta(cv); t.colorSpace=Ue; return t;
}
Sh.addStadium=function(cfg){
  var x=cfg.x,z=cfg.z,y=sd(x,z),s=cfg.scale||1,yaw=cfg.yaw||0;
  var color=cfg.color||'#c9a36b';
  var col=Ld(color,{roughness:.55,flatShading:!1});
  var colD=Ld(shadeHex(color,.72),{roughness:.65});
  var stone=Ld('#ece7db',{roughness:.85});
  var stoneD=Ld('#cfc8b8',{roughness:.88});
  var white=Ld('#f7f4ea',{roughness:.6});
  var gold=Ld('#f2c94c',{roughness:.35,metalness:.35});
  var dark=Ld('#1b2233',{roughness:.6});
  var roof=Ld(color,{roughness:.5,flatShading:!1});
  var glowM=new J({color:color,emissive:color,emissiveIntensity:.95,roughness:.35});
  var grp=new Mn(); grp.position.set(x,y,z); grp.rotation.y=yaw; grp.scale.setScalar(s); Sh.scene.add(grp);
  function bx(w,h,d,m,px,py,pz,rx,ry,rz){var o=Z(w,h,d,m);o.position.set(px||0,py||0,pz||0);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;grp.add(o);return o;}
  function cy(rt,rb,h,m,px,py,pz,seg,rx){var o=new K(new Aa(rt,rb,h,seg||18),m);o.castShadow=!0;o.receiveShadow=!0;o.position.set(px||0,py||0,pz||0);if(rx)o.rotation.x=rx;grp.add(o);return o;}
  // Foundation and steps (sunk into the ground so slopes do not show a gap)
  cy(14.9,16.2,6.2,stoneD,0,-2.3,0,28);
  cy(13.9,14.3,.5,stone,0,.8,0,28);
  // Arena bowl
  cy(11.6,12.2,5.0,stone,0,3.6,0,28);
  cy(11.9,11.9,.75,col,0,5.1,0,28);
  cy(12.15,12.3,.32,white,0,5.62,0,28);
  // Roof dome
  var dome=new K(new Ra(11.9,28,12,0,Math.PI*2,0,Math.PI*.5),roof); dome.castShadow=!0; dome.receiveShadow=!0; dome.position.set(0,5.75,0); dome.scale.y=.6; grp.add(dome);
  var band=new K(new za(11.95,.34,8,40),white); band.rotation.x=Math.PI/2; band.position.set(0,5.95,0); band.castShadow=!0; grp.add(band);
  cy(.5,.9,1.6,gold,0,13.3,0,12);
  var orb=new K(new Ra(.9,14,10),colD); orb.position.set(0,14.4,0); orb.castShadow=!0; grp.add(orb);
  // Corner towers
  for(var ta2 of [-1,1]) for(var tb of [-1,1]){
    var tx=ta2*8.6,tz=tb*8.6;
    cy(1.35,1.6,6.4,stone,tx,4.2,tz,14);
    cy(1.55,1.7,.5,col,tx,7.5,tz,14);
    cy(.04,1.9,2.3,colD,tx,8.9,tz,14);
  }
  // Gatehouse
  bx(8.8,5.8,3.4,stone,0,3.9,11.0);
  bx(9.2,.55,3.8,col,0,6.95,11.0);
  bx(6.0,.5,1.4,white,0,7.35,12.0);
  // Door and frame
  bx(3.6,4.2,.4,dark,0,3.25,12.85);
  bx(4.6,.4,.55,colD,0,5.5,12.85);
  bx(.42,4.3,.6,gold,-2.1,3.25,12.85);
  bx(.42,4.3,.6,gold,2.1,3.25,12.85);
  bx(3.0,3.5,.14,glowM,0,3.05,13.04);
  cy(.5,.56,5.8,white,-4.1,3.9,13.1,12);
  cy(.5,.56,5.8,white,4.1,3.9,13.1,12);
  cy(.72,.72,.35,gold,-4.1,6.95,13.1,14,Math.PI/2);
  cy(.72,.72,.35,gold,4.1,6.95,13.1,14,Math.PI/2);
  // Steps to the door
  bx(11.4,.36,2.4,stoneD,0,.22,13.6);
  bx(9.8,.36,1.6,stone,0,.58,13.4);
  bx(8.2,.36,1.2,stone,0,.94,13.3);
  // Entry pad
  var pad=new K(new Aa(2.3,2.3,.12,24),glowM); pad.position.set(0,.08,16.6); grp.add(pad);
  var beam=new K(new Aa(1.5,2.2,17,18,1,!0),new pi({color:color,transparent:!0,opacity:.2,blending:2,depthWrite:!1,side:2})); beam.position.set(0,8.6,16.6); grp.add(beam);
  // Flags by the gate
  for(var fs of [-1,1]){
    cy(.11,.14,6.4,dark,fs*6.6,3.2,12.6,8);
    bx(2.0,1.25,.12,col,fs*7.65,5.85,12.6);
    bx(2.0,.16,.14,white,fs*7.65,5.15,12.6);
  }
  // Sign above the door and badge on the dome
  var signMat=new J({map:stadiumSignTex(cfg.name.toUpperCase(),cfg.leader.toUpperCase()+' · '+cfg.badge.toUpperCase(),shadeHex(color,.55),'#fff3d6'),roughness:.75});
  bx(7.4,2.2,.34,signMat,0,8.35,11.45);
  bx(7.9,.24,.42,colD,0,9.6,11.45);
  bx(7.9,.24,.42,colD,0,7.1,11.45);
  var badgeMat=new J({map:stadiumBadgeTex(cfg.icon,color,shadeHex(color,.62)),roughness:.5});
  bx(3.2,3.2,.34,badgeMat,0,10.75,8.9);
  // Gym Master by the entrance
  var actor=null;
  try{
    if(Bd&&typeof qd===`function`){
      var sk='gym_'+cfg.id;
      Bd[sk]={height:1.82,skin:cfg.skin||'#f0c39b',hair:cfg.hair||'#3a2a1e',top:color,shirt:'#f2efe6',pants:'#2b3340',shoe:'#23262e',accent:'#ffcb05',outfit:'jacket'};
      actor=new qd(sk);
      actor.root.position.set(-5.2,0,17.6);
      actor.root.scale.multiplyScalar(1/s);
      grp.add(actor.root);
    }
  }catch(err){}
  try{hzMergeStatic(grp);}catch(err){}
  var sinY=Math.sin(yaw),cosY=Math.cos(yaw);
  var site={id:cfg.id,name:cfg.name,leader:cfg.leader,badge:cfg.badge,x:x,y:y,z:z,yaw:yaw,scale:s,group:grp,glowM:glowM,actor:actor,
    r:6.2*s,hitR:15.9*s,entryX:x+sinY*16.6*s,entryZ:z+cosY*16.6*s,sideX:sinY,sideZ:cosY};
  stadiumSites.push(site);
  try{Sh.clearStadiumArea&&Sh.clearStadiumArea(site);}catch(err){}
  return site;
};
Sh.findStadium=function(px,pz){
  var best=null;
  for(var i=0;i<stadiumSites.length;i++){
    var st=stadiumSites[i],d=Math.hypot(px-st.entryX,pz-st.entryZ);
    if(d<=st.r&&(!best||d<best.d))best={id:st.id,name:st.name,leader:st.leader,d:d};
  }
  return best;
};
Sh.dockBlock=function(nx,nz,ox,oz){
  for(var i=0;i<seaDocks.length;i++){
    var dk=seaDocks[i];
    if(!dk.hw||!dk.len)continue;
    var tlx=nx-dk.pierX,tlz=nz-dk.pierZ,tal=tlx*dk.dx+tlz*dk.dz,tsx=tlx*dk.dz-tlz*dk.dx;
    var olx=ox-dk.pierX,olz=oz-dk.pierZ,oal=olx*dk.dx+olz*dk.dz,osx=olx*dk.dz-olz*dk.dx;
    // Railings: do not cross a side rail on or off the pier.
    if(tal>=dk.railFrom&&tal<=dk.railTo){
      var tin=Math.abs(tsx)<dk.hw-.18,oin=Math.abs(osx)<dk.hw-.18;
      if(tin!==oin)return true;
    }
    // Ship hulls and boats are solid.
    if(dk.solids)for(var j=0;j<dk.solids.length;j++){
      var so=dk.solids[j];
      if(Math.abs(tsx-so.x)<so.hx&&Math.abs(tal-so.z)<so.hz){
        if(!(Math.abs(osx-so.x)<so.hx&&Math.abs(oal-so.z)<so.hz))return true;
      }
    }
  }
  // The island ferry is solid while it is docked.
  if(seaFerry&&seaFerry.group&&!seaFerry.sailing){
    var fp=seaFerry.group.position,fa=seaFerry.group.rotation.y,fc=Math.cos(fa),fs=Math.sin(fa);
    var fdx=nx-fp.x,fdz=nz-fp.z,flx=fdx*fc-fdz*fs,flz=fdx*fs+fdz*fc;
    if(Math.abs(flx)<3.6&&Math.abs(flz)<10.6){
      var odx=ox-fp.x,odz=oz-fp.z,olx=odx*fc-odz*fs,olz=odx*fs+odz*fc;
      if(!(Math.abs(olx)<3.6&&Math.abs(olz)<10.6))return true;
    }
  }
  return false;
};
Sh.stadiumBlock=function(nx,nz,ox,oz){
  for(var i=0;i<stadiumSites.length;i++){
    var st=stadiumSites[i],dx=nx-st.x,dz=nz-st.z;
    if(dx*dx+dz*dz>st.hitR*st.hitR)continue;
    var odx=ox-st.x,odz=oz-st.z;
    if(odx*odx+odz*odz<=st.hitR*st.hitR)continue;
    return true;
  }
  if(Sh.dockBlock&&Sh.dockBlock(nx,nz,ox,oz))return true;
  return false;
};
Sh.updateStadiums=function(e,t){
  for(var i=0;i<stadiumSites.length;i++){
    var st=stadiumSites[i];
    if(st.glowM)st.glowM.emissiveIntensity=.75+Math.sin(t*2.4+st.x*.05)*.35;
    if(st.actor&&e>0)st.actor.update(Math.min(e,.05));
  }
};
// ==== Rising Volt Tacklers: series-accurate character models ====
function hzM(c,o){return Ld(c,Object.assign({flatShading:!1},o||{}));}
function hzShade(hex,f){var n=parseInt(String(hex).replace('#',''),16);var r=Math.round(((n>>16)&255)*f),g=Math.round(((n>>8)&255)*f),b=Math.round((n&255)*f);return '#'+((1<<24)+(Math.min(255,r)<<16)+(Math.min(255,g)<<8)+Math.min(255,b)).toString(16).slice(1);}
function hzLite(hex,f){var n=parseInt(String(hex).replace('#',''),16);var r=(n>>16)&255,g=(n>>8)&255,b=n&255;r=Math.round(r+(255-r)*f);g=Math.round(g+(255-g)*f);b=Math.round(b+(255-b)*f);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);}
function hzSpike(p,mat,bx,by,bz,dx,dy,dz,len,rad){var d=new H(dx,dy,dz).normalize();var m=new K(new Aa(.005,rad,len,7,1),mat);m.castShadow=!0;m.position.set(bx,by,bz);m.quaternion.setFromUnitVectors(new H(0,1,0),d);m.translateY(len/2);p.add(m);return m;}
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
function hzFit(r){
  try{if(r&&r.chest&&r.chest.scale)r.chest.scale.x=.86;if(r&&r.headGroup&&r.headGroup.scale)r.headGroup.scale.set(1.06,1.06,1.06);}catch(e){}
  return r;
}
function Hz(k){
  if(k==='roy')return RoyRig();
  if(k==='friede')return hzFit(FriedeRig());
  if(k==='orla')return hzFit(OrlaRig());
  if(k==='mollie')return hzFit(MollieRig());
  if(k==='murdock')return hzFit(MurdockRig());
  if(k==='dot')return DotRig();
  if(k==='ludlow')return hzFit(LudlowRig());
  return Lk();
}
function RoyRig(){
  var skin=hzM('#cd9166'), hair=hzM('#1b1a21'), hairD=hzM('#111016'),
    pink=hzM('#e8469a'), pinkD=hzM('#c8307e'), pinkL=hzM('#f568b2'),
    white=hzM('#f7f3e8'), whiteD=hzM('#e2dccb'),
    vest=hzM('#4a352c'), vestD=hzM('#38271f'), lining=hzM('#eed170'), liningL=hzM('#f8e6a0'),
    shorts=hzM('#db4a34'), shortsD=hzM('#bd3a28'), sandal=hzM('#19191e'), sole=hzM('#6f4d35'),
    silver=hzM('#d9dee4'), glass=hzM('#8fd6cc'), watchD=hzM('#3a3f47'), yellow=hzM('#f2c431'),
    irisM=hzM('#c0205c'), dark=hzM('#22101c'), browM=hzM('#16151b'), mouthDark=hzM('#3d1519'), tongue=hzM('#c9524a'),
    strapM=hzM('#23232b');
  var root=new Mn(), hips=new Mn(); hips.position.y=.95; root.add(hips);
  Q(hips,Z(.42,.16,.29,shorts),0,.03,0);
  Q(hips,Z(.44,.07,.31,shortsD),0,.115,0);
  var leg=function(side){
    var thigh=new Mn(); thigh.position.set(side*.108,-.07,0); hips.add(thigh);
    Q(thigh,zd(.116,.132,.31,shorts,12),0,-.14,0);
    Q(thigh,zd(.134,.138,.045,shortsD,12),0,-.3,0);
    var knee=new Mn(); knee.position.y=-.38; thigh.add(knee);
    Q(knee,zd(.082,.07,.12,skin,10),0,-.04,0);
    Q(knee,zd(.07,.054,.24,skin,10),0,-.17,0);
    Q(knee,zd(.052,.046,.08,skin,10),0,-.32,0);
    // bare foot in a black strap sandal
    Q(knee,Rd(.07,skin,10),0,-.43,.035).scale.set(1,.72,1.5);
    Q(knee,Z(.16,.042,.3,sole),0,-.5,.05);
    Q(knee,Z(.15,.03,.26,sandal),0,-.482,.05);
    Q(knee,Z(.16,.05,.075,sandal),0,-.42,.115);
    Q(knee,Z(.155,.05,.06,sandal),0,-.442,.165);
    Q(knee,Z(.03,.022,.13,sandal),0,-.425,.13);
    Q(knee,Z(.15,.09,.03,sandal),0,-.43,-.06);
    return {thigh:thigh,knee:knee};
  };
  var legL=leg(1), legR=leg(-1);
  var chest=new Mn(); chest.position.y=.06; hips.add(chest);
  // white short-sleeve shirt
  Q(chest,Z(.42,.52,.25,white),0,.29,0);
  Q(chest,Z(.44,.13,.27,white),0,.45,0);
  Q(chest,Z(.43,.055,.27,whiteD),0,.045,0);
  for(var c of [1,-1]){
    var cl=Q(chest,Z(.1,.14,.045,white),c*.075,.6,.125); cl.rotation.z=c*.32;
  }
  Q(chest,Z(.2,.06,.05,whiteD),0,.655,-.06);
  // brown vest, open, pale yellow lining, popped yellow collar and trim
  Q(chest,Z(.47,.53,.11,vest),0,.29,-.125);
  Q(chest,Z(.58,.1,.33,vest),0,.572,-.02);
  Q(chest,Z(.3,.09,.09,vestD),0,.622,-.06);
  for(var v of [1,-1]){
    Q(chest,Z(.15,.53,.1,vest),v*.2,.29,.095);
    Q(chest,Z(.12,.2,.09,vestD),v*.2,.48,.09);
    Q(chest,Z(.024,.52,.085,lining),v*.141,.29,.12);
    Q(chest,Z(.16,.05,.105,lining),v*.2,.042,.095);
    Q(chest,Z(.1,.09,.035,vestD),v*.205,.15,.152);
    Q(chest,Z(.11,.028,.04,lining),v*.205,.198,.156);
    var lap=Q(chest,Z(.072,.28,.06,lining),v*.128,.535,.143); lap.rotation.set(-.08,0,-v*.3);
    // popped collar flap beside the neck
    var colY=Q(chest,Z(.088,.145,.05,liningL),v*.108,.62,.08); colY.rotation.set(-.2,0,-v*.28);
    Q(chest,Z(.07,.045,.06,lining),v*.17,.575,.12);
  }
  // wide black bag strap from his right shoulder to left hip
  var strap=Q(chest,Z(.048,.64,.022,strapM),0,.33,.15); strap.rotation.z=.52;
  Q(chest,zd(.062,.075,.13,skin,10),0,.66,0);
  var arm=function(side){
    var sh=new Mn(); sh.position.set(side*.3,.52,0); chest.add(sh);
    Q(sh,zd(.1,.094,.24,white,12),0,-.11,0);
    Q(sh,zd(.104,.1,.06,whiteD,12),0,-.222,0);
    var el=new Mn(); el.position.y=-.33; sh.add(el);
    Q(el,zd(.058,.05,.24,skin,10),0,-.15,0);
    var hand=Q(el,Rd(.058,skin,10),0,-.3,0); hand.scale.set(.85,1.05,.9);
    Q(el,Rd(.02,skin,6),side*-.048,-.285,.03);
    if(side===1){
      // silver watch with teal face on his left wrist
      Q(el,zd(.066,.061,.055,watchD,10),0,-.262,0);
      Q(el,zd(.068,.063,.03,silver,10),0,-.262,0);
      Q(el,Z(.014,.04,.042,glass),side*.068,-.262,.004);
    }else{
      // yellow wristband on his right wrist
      Q(el,zd(.065,.06,.05,yellow,10),0,-.262,0);
    }
    return {shoulder:sh,elbow:el};
  };
  var armL=arm(1), armR=arm(-1);
  var head=new Mn(); head.position.y=.7; chest.add(head);
  var face=Q(head,Rd(.235,skin,18),0,.2,0); face.scale.set(.97,1.04,.95);
  for(var e of [1,-1]) Q(head,Rd(.048,skin,10),e*.228,.185,-.01);
  // almond eyes, dark lash line, thick brows, open grin
  for(var e of [1,-1]){
    var ew=Q(head,Rd(.046,white,12),e*.09,.207,.2); ew.scale.set(.98,.92,.26);
    var ei=Q(head,Rd(.032,irisM,12),e*.088,.203,.215); ei.scale.set(.95,.95,.28);
    var ep=Q(head,Rd(.016,dark,8),e*.088,.203,.227); ep.scale.set(.9,.95,.26);
    Q(head,Rd(.01,white,6),e*.079,.216,.235);
    var lash=Q(head,Z(.098,.02,.024,dark),e*.09,.24,.214); lash.rotation.z=e*.12;
    var brow=Q(head,Z(.1,.022,.022,browM),e*.093,.297,.214); brow.rotation.z=e*.17;
  }
  var mo=Q(head,Rd(.07,mouthDark,14),0,.092,.212); mo.scale.set(1.18,.56,.16);
  var te=Q(head,Rd(.056,white,12),0,.107,.219); te.scale.set(1.14,.28,.14);
  var tg=Q(head,Rd(.034,tongue,10),0,.068,.219); tg.scale.set(1.05,.3,.14);
  // black hair: dome, back mass, side tufts and spikes
  var cap=new K(new Ra(.266,18,12,0,Math.PI*2,0,Math.PI*.42),hair); cap.castShadow=!0; cap.receiveShadow=!0; Q(head,cap,0,.232,-.02);
  Q(head,Rd(.245,hair,14),0,.15,-.08).scale.set(1.04,1.0,.82);
  for(var hh of [1,-1]){
    Q(head,Rd(.082,hair,10),hh*.212,.15,.01).scale.set(.72,1.2,1.05);
  }
  // his right side (viewer left): swept black spikes
  var k1=Q(head,zd(.002,.06,.17,hair,6),-.2,.31,-.02); k1.rotation.z=1.02; k1.rotation.x=.15;
  var k2=Q(head,zd(.002,.055,.15,hair,6),-.225,.235,-.03); k2.rotation.z=1.28; k2.rotation.x=.3;
  var k3=Q(head,zd(.002,.05,.14,hairD,6),-.17,.4,-.03); k3.rotation.z=.55; k3.rotation.x=-.2;
  var k4=Q(head,zd(.002,.05,.14,hairD,6),-.08,.46,-.02); k4.rotation.z=.2; k4.rotation.x=-.3;
  // his left side and back spikes behind the quiff
  var k5=Q(head,zd(.002,.055,.16,hair,6),.225,.27,-.07); k5.rotation.z=-.95; k5.rotation.x=.35;
  var k6=Q(head,zd(.002,.05,.15,hairD,6),0,.36,-.18); k6.rotation.x=-.95;
  var k7=Q(head,zd(.002,.05,.15,hairD,6),.13,.32,-.17); k7.rotation.x=-1.0; k7.rotation.z=-.3;
  // big pink quiff swept down his left temple with pointed tips
  var q0=Q(head,Rd(.1,pink,12),.07,.38,.12); q0.scale.set(.6,1.22,.55); q0.rotation.z=.55;
  var q1=Q(head,Rd(.135,pink,12),.135,.33,.165); q1.scale.set(.64,1.42,.58); q1.rotation.z=.52;
  var q2=Q(head,Rd(.1,pinkD,10),.115,.29,.215); q2.scale.set(.46,.95,.36); q2.rotation.z=.52;
  var q3=Q(head,Rd(.085,pinkL,10),.08,.42,.13); q3.scale.set(.5,.72,.42); q3.rotation.z=.55;
  var t1=Q(head,zd(.058,.01,.22,pink,8),.225,.15,.17); t1.rotation.z=2.62; t1.rotation.x=.12;
  var t2=Q(head,zd(.048,.008,.16,pinkD,8),.185,.115,.19); t2.rotation.z=2.88; t2.rotation.x=.1;
  var t3=Q(head,zd(.05,.008,.16,pink,8),.025,.46,.11); t3.rotation.z=.22; t3.rotation.x=-.15;
  // black fringe on his right side
  var b1=Q(head,Rd(.082,hair,10),-.098,.345,.168); b1.scale.set(.85,.78,.42); b1.rotation.z=.28;
  var b2=Q(head,zd(.002,.05,.15,hair,5),-.175,.335,.14); b2.rotation.z=.95; b2.rotation.x=.3;
  return {root:root,hips:hips,chest:chest,headGroup:head,legL:legL,legR:legR,armL:armL,armR:armR,baseHipY:hips.position.y};
}
function FriedeRig(){
  var skin=hzM('#f0c39f'), hair=hzM('#2fae4e'), hairD=hzM('#22823b'), hairL=hzM('#59d26c'),
    dark=hzM('#3a1c0a'), mouth=hzM('#8a3f3c'), white=hzM('#ffffff'),
    jacket=hzM('#25262c'), jacketD=hzM('#17181d'), jacketL=hzM('#34353e'),
    tee=hzM('#2fa34c'), collar=hzM('#8fd45c'), orange=hzM('#e0622c'), red=hzM('#c93b2c'),
    pants=hzM('#5c616b'), pantsD=hzM('#474c55'), cuff=hzM('#9aa0a8'), sock=hzM('#e9e9e4'),
    shoe=hzM('#2a2b31'), shoeD=hzM('#17181c'), sole=hzM('#e0622c'), lace=hzM('#e9e9e4'),
    bag=hzM('#f0c33c'), bagD=hzM('#c8991f'), strap=hzM('#f2f0e6');
  var root=new Mn(), hips=new Mn(); hips.position.y=.95; root.add(hips);
  Q(hips,Z(.42,.17,.29,pants),0,.03,0);
  Q(hips,Z(.44,.04,.3,strap),0,.11,0);
  // yellow pouch bag on his back
  Q(hips,Z(.26,.17,.14,bag),0,.01,-.23);
  Q(hips,Z(.27,.055,.15,bagD),0,.085,-.23);
  Q(hips,Z(.1,.08,.04,bagD),0,.01,-.31);
  var leg=function(side){
    var thigh=new Mn(); thigh.position.set(side*.108,-.07,0); hips.add(thigh);
    Q(thigh,zd(.1,.09,.34,pants,12),0,-.18,0);
    var knee=new Mn(); knee.position.y=-.38; thigh.add(knee);
    Q(knee,zd(.085,.072,.2,pants,12),0,-.11,0);
    Q(knee,zd(.09,.086,.06,cuff,12),0,-.205,0);
    Q(knee,zd(.064,.06,.06,sock,10),0,-.27,0);
    // dark sneaker with orange-red sole and trim
    Q(knee,Z(.145,.1,.26,shoe),0,-.445,.045);
    Q(knee,Rd(.07,shoe,10),0,-.44,.145).scale.set(1,.86,1.08);
    Q(knee,Z(.14,.13,.055,shoe),0,-.415,-.07);
    Q(knee,Z(.162,.042,.3,sole),0,-.502,.05);
    Q(knee,Z(.152,.028,.09,sole),0,-.47,.155);
    Q(knee,Z(.015,.05,.16,orange),side*.074,-.445,.05);
    Q(knee,Z(.1,.024,.05,lace),0,-.398,.12);
    Q(knee,Z(.09,.02,.05,shoeD),0,-.362,.085);
    return {thigh:thigh,knee:knee};
  };
  var legL=leg(1), legR=leg(-1);
  var chest=new Mn(); chest.position.y=.06; hips.add(chest);
  // bright green tee
  Q(chest,Z(.4,.5,.25,tee),0,.28,0);
  // black jacket, open, with orange-red trim and green collar
  Q(chest,Z(.47,.54,.12,jacket),0,.29,-.12);
  Q(chest,Z(.58,.11,.34,jacket),0,.572,-.02);
  Q(chest,Z(.5,.06,.31,jacketD),0,.028,-.01);
  Q(chest,Z(.2,.1,.15,collar),0,.618,.02);
  for(var v of [1,-1]){
    Q(chest,Z(.15,.55,.11,jacket),v*.196,.29,.095);
    Q(chest,Z(.032,.55,.095,orange),v*.133,.29,.14);
    Q(chest,Z(.09,.045,.22,orange),v*.175,.585,.02);
    Q(chest,Z(.09,.028,.035,orange),v*.2,.36,.154);
    Q(chest,Z(.1,.105,.04,jacketL),v*.2,.145,.153);
    Q(chest,Z(.103,.025,.045,jacketD),v*.2,.185,.158);
    var lap=Q(chest,Z(.095,.27,.065,jacketL),v*.125,.525,.14); lap.rotation.set(-.08,0,-v*.33);
    Q(chest,Z(.07,.05,.07,orange),v*.178,.565,.12);
  }
  // red zip pull at the neck opening
  Q(chest,Z(.035,.05,.035,red),0,.47,.135);
  Q(chest,zd(.062,.075,.13,skin,10),0,.66,0);
  var arm=function(side){
    var sh=new Mn(); sh.position.set(side*.3,.52,0); chest.add(sh);
    Q(sh,zd(.096,.09,.24,jacket,12),0,-.11,0);
    Q(sh,zd(.098,.094,.05,jacketD,12),0,-.222,0);
    Q(sh,zd(.099,.096,.024,orange,12),0,-.252,0);
    var el=new Mn(); el.position.y=-.33; sh.add(el);
    Q(el,zd(.058,.05,.24,skin,10),0,-.15,0);
    var hand=Q(el,Rd(.058,skin,10),0,-.3,0); hand.scale.set(.85,1.05,.9);
    Q(el,Rd(.02,skin,6),side*-.048,-.285,.03);
    return {shoulder:sh,elbow:el};
  };
  var armL=arm(1), armR=arm(-1);
  var head=new Mn(); head.position.y=.7; chest.add(head);
  var face=Q(head,Rd(.235,skin,18),0,.2,0); face.scale.set(.97,1.04,.95);
  for(var e of [1,-1]) Q(head,Rd(.044,skin,10),e*.226,.185,-.01);
  hzFace(head,{eye:'#c8742e',dark:'#3a1c0a',brow:'#1f6a30',mouth:'#8a3f3c',mouthY:.082,browY:.1,browTilt:-.02,teeth:true,mouthW:.08,nose:'#f0c39f'});
  // spiky green hair
  var cap=new K(new Ra(.252,20,12,0,Math.PI*2,0,Math.PI*.5),hair); cap.castShadow=!0; cap.receiveShadow=!0; Q(head,cap,0,.225,-.02);
  Q(head,Rd(.238,hairD,14),0,.15,-.085).scale.set(1.02,.96,.8);
  for(var h of [1,-1]){
    Q(head,Rd(.08,hair,10),h*.212,.13,-.02).scale.set(.62,1.15,1.0);
    hzSpike(head,hair,h*.2,.29,-.03,h*.62,.8,-.1,.22,.07);
    hzSpike(head,hairD,h*.19,.15,-.07,h*.85,-.1,-.35,.17,.065);
  }
  hzSpike(head,hair,0,.4,0,.08,1,0,.3,.09);
  hzSpike(head,hairL,.09,.39,-.02,.45,1,-.1,.26,.08);
  hzSpike(head,hair,-.09,.39,-.02,-.5,1,-.1,.26,.08);
  hzSpike(head,hair,.08,.38,-.12,.3,.8,-.6,.24,.075);
  hzSpike(head,hairD,-.08,.36,-.16,-.35,.6,-.8,.24,.08);
  hzSpike(head,hairD,0,.28,-.23,0,.2,-1,.22,.085);
  hzSpike(head,hairL,.08,.41,.17,.3,-1,.5,.11,.058);
  hzSpike(head,hair,-.09,.4,.17,-.3,-1,.5,.12,.06);
  hzSpike(head,hair,.02,.42,.17,.05,-1,.55,.1,.055);
  return {root:root,hips:hips,chest:chest,headGroup:head,legL:legL,legR:legR,armL:armL,armR:armR,baseHipY:hips.position.y};
}
function OrlaRig(){
  var skin=hzM('#a8724e'), hair=hzM('#b9783a'), tip=hzM('#e8822a'), brow=hzM('#5a3a1c'), mouth=hzM('#7a4034'), dark=hzM('#1a1a20'),
    tee=hzM('#23232b'), pants=hzM('#e07a2a'), pantsD=hzM('#c4661e'), jacketY=hzM('#f2c230'), jacketYD=hzM('#d9a820'),
    glove=hzM('#2e9a8f'), gloveD=hzM('#237a72'), boot=hzM('#1e3a3c'), sole=hzM('#c9a36b'), belt=hzM('#2a2a30'), buckle=hzM('#c9ccd4'), pack=hzM('#3d3d48');
  var root=new Mn(), hips=new Mn(); hips.position.y=.95; root.add(hips);
  Q(hips,Z(.44,.2,.3,pants),0,-.03,0);
  Q(hips,Z(.46,.08,.31,belt),0,.11,0);
  Q(hips,Z(.075,.065,.03,buckle),0,.11,.16);
  // yellow jacket tied around the waist
  Q(hips,Z(.5,.14,.35,jacketY),0,.0,0);
  var knot=Q(hips,Rd(.085,jacketY,10),0,.05,.2); knot.scale.set(1.1,.85,.75);
  for(var j of [1,-1]){
    var slv=Q(hips,Z(.12,.3,.1,jacketY),j*.15,-.12,.185); slv.rotation.z=j*.14;
    Q(hips,Z(.105,.055,.11,jacketYD),j*.17,-.27,.19).rotation.z=j*.14;
  }
  Q(hips,Z(.22,.11,.09,pack),.08,.1,.21).rotation.z=-.08;
  Q(hips,Z(.12,.035,.095,pack),.0,.108,.225);
  var leg=function(side){
    var thigh=new Mn(); thigh.position.set(side*.12,-.07,0); hips.add(thigh);
    Q(thigh,zd(.112,.108,.32,pants,10),0,-.2,0);
    Q(thigh,Z(.09,.12,.04,pantsD),side*.07,-.24,.08);
    var knee=new Mn(); knee.position.y=-.38; thigh.add(knee);
    Q(knee,zd(.108,.1,.22,pants,10),0,-.1,0);
    Q(knee,zd(.098,.104,.07,pantsD,10),0,-.22,0);
    Q(knee,zd(.086,.092,.22,boot,10),0,-.34,0);
    Q(knee,zd(.094,.096,.05,gloveD,10),0,-.25,0);
    Q(knee,Z(.16,.085,.27,boot),0,-.45,.04);
    var toe=Q(knee,Rd(.08,boot,10),0,-.44,.14); toe.scale.set(1,.76,1.1);
    Q(knee,Z(.17,.045,.29,sole),0,-.51,.045);
    return {thigh:thigh,knee:knee};
  };
  var legL=leg(1), legR=leg(-1);
  var chest=new Mn(); chest.position.y=.06; hips.add(chest);
  Q(chest,Z(.4,.48,.25,tee),0,.29,0);
  Q(chest,Rd(.11,tee,10),0,.56,-.01).scale.set(2.4,.6,1.25);
  Q(chest,zd(.062,.075,.13,skin,10),0,.65,0);
  Q(chest,Z(.3,.16,.04,tee),0,.34,.128);
  Q(chest,zd(.062,.075,.13,skin,10),0,.65,0);
  var arm=function(side){
    var sh=new Mn(); sh.position.set(side*.3,.52,0); chest.add(sh);
    Q(sh,Rd(.098,tee,10),0,-.01,0);
    Q(sh,zd(.086,.08,.18,tee,10),0,-.1,0);
    Q(sh,zd(.088,.086,.04,gloveD,10),0,-.2,0);
    var el=new Mn(); el.position.y=-.33; sh.add(el);
    Q(el,zd(.056,.049,.22,skin,10),0,-.14,0);
    Q(el,zd(.06,.062,.08,glove,10),0,-.25,0);
    var hand=Q(el,Rd(.06,glove,10),0,-.31,0); hand.scale.set(.85,1.05,.9);
    Q(el,Rd(.022,glove,6),side*-.05,-.295,.03);
    return {shoulder:sh,elbow:el};
  };
  var armL=arm(1), armR=arm(-1);
  var head=new Mn(); head.position.y=.7; chest.add(head);
  var face=Q(head,Rd(.235,skin,18),0,.2,0); face.scale.set(.97,1.04,.95);
  for(var e of [1,-1]) Q(head,Rd(.044,skin,10),e*.226,.185,-.01);
  hzFace(head,{eye:'#4a9c5c',dark:'#173a20',brow:brow,mouth:mouth,mouthY:.088,browY:.094,nose:'#a8724e'});
  var cap=new K(new Ra(.254,20,12,0,Math.PI*2,0,Math.PI*.52),hair); cap.castShadow=!0; cap.receiveShadow=!0; Q(head,cap,0,.222,-.02);
  Q(head,Rd(.24,hair,14),0,.14,-.095).scale.set(1.05,1.0,.78);
  var bun=Q(head,Rd(.11,hair,12),0,.465,-.14); bun.scale.set(1,1,.95);
  var band=Q(head,new K(new za(.09,.022,8,18),tip),0,.435,-.11); band.rotation.x=.32;
  for(var h of [1,-1]){
    Q(head,Rd(.07,hair,10),h*.224,.06,-.035).scale.set(.6,1.35,.95);
    Q(head,Rd(.05,tip,10),h*.218,-.085,-.035).scale.set(.52,.6,.8);
    Q(head,Rd(.065,hair,8),h*.205,.27,-.03).scale.set(.62,.85,.9);
  }
  Q(head,Rd(.09,tip,10),0,-.03,-.15).scale.set(1.6,.55,.7);
  hzSpike(head,hair,-.1,.385,.175,-.15,-1,.3,.085,.05);
  hzSpike(head,hair,.02,.395,.18,.05,-1,.3,.09,.052);
  hzSpike(head,tip,.115,.385,.172,.2,-1,.3,.08,.044);
  return {root:root,hips:hips,chest:chest,headGroup:head,legL:legL,legR:legR,armL:armL,armR:armR,baseHipY:hips.position.y};
}
function MollieRig(){
  var skin=hzM('#f6cdb0'), hair=hzM('#f08aa8'), hairL=hzM('#f7b3c6'), brow=hzM('#c96a88'), mouth=hzM('#b05a68'), dark=hzM('#2a2438'),
    dress=hzM('#f6d7de'), dressD=hzM('#e8bfca'), jacket=hzM('#c94a52'), jacketG=hzM('#a8a8b0'), jacketGD=hzM('#8c8c96'),
    tights=hzM('#6e6870'), shoe=hzM('#a83a5a'), sole=hzM('#5a2a3a'), band=hzM('#9a9aa4'), clip=hzM('#f2c94c'), white=hzM('#ffffff');
  var root=new Mn(), hips=new Mn(); hips.position.y=.95; root.add(hips);
  // dress skirt
  Q(hips,zd(.2,.34,.32,dress,12),0,-.1,0);
  Q(hips,zd(.335,.345,.05,dressD,12),0,-.25,0);
  var leg=function(side){
    var thigh=new Mn(); thigh.position.set(side*.105,-.07,0); hips.add(thigh);
    Q(thigh,zd(.068,.06,.34,tights,10),0,-.18,0);
    var knee=new Mn(); knee.position.y=-.38; thigh.add(knee);
    Q(knee,zd(.058,.048,.2,tights,10),0,-.1,0);
    Q(knee,zd(.052,.046,.16,tights,10),0,-.27,0);
    Q(knee,Z(.13,.075,.24,shoe),0,-.44,.04);
    var toe=Q(knee,Rd(.062,shoe,10),0,-.43,.14); toe.scale.set(1,.76,1.1);
    Q(knee,Z(.14,.035,.26,sole),0,-.5,.045);
    Q(knee,Z(.135,.025,.05,white),0,-.405,.09);
    return {thigh:thigh,knee:knee};
  };
  var legL=leg(1), legR=leg(-1);
  var chest=new Mn(); chest.position.y=.06; hips.add(chest);
  Q(chest,Z(.4,.48,.25,dress),0,.29,0);
  Q(chest,Z(.18,.06,.2,white),0,.55,.04);
  Q(chest,zd(.062,.072,.13,skin,10),0,.64,0);
  // cropped red and gray jacket
  Q(chest,Z(.46,.36,.13,jacket),0,.42,-.11);
  Q(chest,Z(.16,.36,.1,jacket),.185,.42,.09);
  Q(chest,Z(.16,.36,.1,jacket),-.185,.42,.09);
  Q(chest,Z(.55,.1,.32,jacket),0,.6,-.02);
  Q(chest,Z(.46,.07,.31,jacketG),0,.255,-.1);
  Q(chest,Z(.34,.09,.13,jacketG),0,.64,-.05);
  var lapL=Q(chest,Z(.1,.2,.07,jacketG),.12,.54,.14); lapL.rotation.z=-.35;
  var lapR=Q(chest,Z(.1,.2,.07,jacketG),-.12,.54,.14); lapR.rotation.z=.35;
  Q(chest,Z(.09,.2,.04,white),.095,.53,.13).rotation.z=-.3;
  Q(chest,Z(.09,.2,.04,white),-.095,.53,.13).rotation.z=.3;
  var arm=function(side){
    var sh=new Mn(); sh.position.set(side*.29,.54,0); chest.add(sh);
    Q(sh,Rd(.09,jacket,10),0,-.01,0);
    Q(sh,zd(.08,.076,.26,jacket,10),0,-.14,0);
    Q(sh,zd(.083,.081,.055,jacketG,10),0,-.28,0);
    var el=new Mn(); el.position.y=-.32; sh.add(el);
    Q(el,zd(.06,.056,.06,jacketG,10),0,-.02,0);
    Q(el,zd(.05,.045,.22,skin,10),0,-.15,0);
    var hand=Q(el,Rd(.056,skin,10),0,-.29,0); hand.scale.set(.85,1.05,.9);
    Q(el,Rd(.019,skin,6),side*-.046,-.275,.03);
    return {shoulder:sh,elbow:el};
  };
  var armL=arm(1), armR=arm(-1);
  var head=new Mn(); head.position.y=.7; chest.add(head);
  var face=Q(head,Rd(.235,skin,18),0,.2,0); face.scale.set(.97,1.04,.95);
  for(var e of [1,-1]) Q(head,Rd(.044,skin,10),e*.226,.185,-.01);
  hzFace(head,{eye:'#6f8fb0',dark:'#1e2c44',brow:brow,mouth:mouth,mouthY:.088,browY:.096,nose:'#f6cdb0'});
  var cap=new K(new Ra(.256,20,12,0,Math.PI*2,0,Math.PI*.55),hair); cap.castShadow=!0; cap.receiveShadow=!0; Q(head,cap,0,.22,-.02);
  Q(head,Rd(.25,hair,14),0,.03,-.11).scale.set(1.08,1.72,.7);
  for(var h of [1,-1]){
    Q(head,Rd(.074,hair,10),h*.228,.03,.02).scale.set(.64,1.8,.92);
    Q(head,Rd(.054,hairL,10),h*.216,-.25,.03).scale.set(.66,1.0,.85);
    var clipM=Q(head,Z(.04,.06,.025,clip),h*.252,.12,.015); clipM.rotation.z=h*.1;
  }
  var headband=Q(head,new K(new za(.228,.022,8,26),band),0,.405,-.01); headband.rotation.x=Math.PI/2+.28;
  hzSpike(head,hair,-.11,.385,.18,-.22,-1,.3,.12,.058);
  hzSpike(head,hair,0,.395,.19,-.05,-1,.3,.13,.062);
  hzSpike(head,hairL,.1,.385,.18,.22,-1,.3,.12,.056);
  hzSpike(head,hair,.16,.365,.16,.65,-1,.25,.11,.05);
  var tailTop=Q(head,Rd(.1,hair,10),0,-.34,-.08); tailTop.scale.set(1.05,.6,.8);
  return {root:root,hips:hips,chest:chest,headGroup:head,legL:legL,legR:legR,armL:armL,armR:armR,baseHipY:hips.position.y};
}
function MurdockRig(){
  var skin=hzM('#855a3e'), hairM=hzM('#1d1a1c'), gray=hzM('#9a9aa2'), dark=hzM('#15131a'), mouth=hzM('#4a2a22'), beard=hzM('#33262a'),
    shirt=hzM('#f1e6c8'), shirtD=hzM('#d9cba6'), red=hzM('#c93a2e'), redD=hzM('#a82a20'), shorts=hzM('#f2f0ea'), blue=hzM('#3a6fc4'),
    sandal=hzM('#d9c07a'), sandalD=hzM('#b89a52'), watch=hzM('#2a2a30');
  var root=new Mn(), hips=new Mn(); hips.position.y=.95; root.add(hips);
  Q(hips,Z(.5,.12,.34,shorts),0,.08,0);
  Q(hips,Z(.54,.2,.36,shorts),0,-.05,0);
  Q(hips,Z(.55,.035,.37,shirtD),0,-.155,0);
  for(var sb of [1,-1]){
    Q(hips,Z(.22,.16,.34,shorts),sb*.135,-.19,0);
    Q(hips,Z(.035,.16,.1,blue),sb*.25,-.19,.08);
    Q(hips,Z(.035,.16,.1,blue),sb*.25,-.19,-.08);
  }
  var leg=function(side){
    var thigh=new Mn(); thigh.position.set(side*.135,-.07,0); hips.add(thigh);
    Q(thigh,zd(.1,.085,.26,skin,10),0,-.24,0);
    var knee=new Mn(); knee.position.y=-.38; thigh.add(knee);
    Q(knee,zd(.082,.066,.22,skin,10),0,-.1,0);
    Q(knee,zd(.07,.068,.1,blue,10),0,-.26,0);
    var foot=Q(knee,Z(.17,.07,.26,skin),0,-.43,.045);
    Q(knee,Rd(.08,skin,8),0,-.42,.14).scale.set(1,.66,1.05);
    Q(knee,Z(.18,.05,.31,sandal),0,-.5,.05);
    Q(knee,Z(.175,.045,.075,sandalD),0,-.405,.06);
    Q(knee,Z(.16,.045,.06,sandalD),0,-.43,.155);
    return {thigh:thigh,knee:knee};
  };
  var legL=leg(1), legR=leg(-1);
  var chest=new Mn(); chest.position.y=.06; hips.add(chest);
  Q(chest,Z(.52,.52,.32,shirt),0,.3,0);
  Q(chest,Z(.3,.12,.33,shirtD),0,.575,-.01);
  // shirt details: red X marks, pocket, buttons
  Q(chest,Z(.11,.11,.03,shirtD),.15,.37,.168);
  Q(chest,Z(.115,.025,.035,red),.15,.4,.17);
  Q(chest,Z(.025,.11,.035,red),.15,.37,.17);
  for(var cx of [.08,-.08]){
    var x1=Q(chest,Z(.09,.025,.03,red),cx,.11,.168); x1.rotation.z=.7;
    var x2=Q(chest,Z(.09,.025,.03,red),cx,.11,.168); x2.rotation.z=-.7;
  }
  for(var cb of [.25,.32,.46,.53])Q(chest,zd(.018,.018,.02,shirtD,8),0,cb,.168,0,Math.PI/2);
  Q(chest,zd(.085,.095,.1,skin,10),0,.64,0);
  // red neckerchief
  var scarf=Q(chest,Rd(.115,red,12),0,.615,.02); scarf.scale.set(1.25,.52,1.1);
  Q(chest,Rd(.05,red,8),0,.585,.17).scale.set(1.1,.9,.7);
  for(var st of [1,-1]){
    var tailS=Q(chest,Z(.07,.18,.035,red),st*.055,.49,.185); tailS.rotation.z=st*.22;
  }
  var arm=function(side){
    var sh=new Mn(); sh.position.set(side*.36,.52,0); chest.add(sh);
    Q(sh,Rd(.115,shirt,10),0,-.01,0);
    Q(sh,zd(.1,.094,.2,shirt,10),0,-.11,0);
    Q(sh,zd(.102,.098,.045,shirtD,10),0,-.22,0);
    var el=new Mn(); el.position.y=-.33; sh.add(el);
    Q(el,zd(.075,.064,.24,skin,10),0,-.14,0);
    var hand=Q(el,Rd(.07,skin,10),0,-.3,0); hand.scale.set(.88,1.05,.92);
    Q(el,Rd(.024,skin,6),side*-.055,-.285,.03);
    return {shoulder:sh,elbow:el};
  };
  var armL=arm(1), armR=arm(-1);
  armL.shoulder.add(Q(armL.shoulder,Z(.21,.06,.11,red),0,-.17,0));
  var wb=Q(armR.elbow,zd(.066,.064,.045,watch,10),0,-.26,0);
  var head=new Mn(); head.position.y=.7; chest.add(head);
  var face=Q(head,Rd(.24,skin,18),0,.2,0); face.scale.set(.97,1.04,.95);
  for(var e of [1,-1]) Q(head,Rd(.046,skin,10),e*.228,.185,-.01);
  hzFace(head,{eye:'#4a3428',dark:'#140d0a',brow:'#2a2224',mouth:'#4a2a22',mouthY:.1,browY:.096,eyeR:.048,nose:'#855a3e'});
  // short black buzz cut with gray marks and short beard
  var cap=new K(new Ra(.25,20,12,0,Math.PI*2,0,Math.PI*.55),hairM); cap.castShadow=!0; cap.receiveShadow=!0; Q(head,cap,0,.232,-.02);
  var dots=[];
  for(var hp of [1,-1])for(var hd of [1,-1]){
    var dv=new H(hp*.34,.8,hd*.42).normalize();
    var mk=new K(new Aa(.034,.034,.022,8),gray);
    mk.position.copy(dv.clone().multiplyScalar(.251)).add(new H(0,.232,-.02));
    mk.quaternion.setFromUnitVectors(new H(0,1,0),dv);
    mk.castShadow=!0; head.add(mk);
  }
  var beardM=Q(head,Rd(.16,beard,14),0,-.005,.075); beardM.scale.set(1.05,.4,.62);
  for(var h of [1,-1]){
    var mu=Q(head,Rd(.038,beard,10),h*.042,.148,.208); mu.scale.set(1.35,.42,.4); mu.rotation.z=-h*.22;
  }
  Q(head,Rd(.035,beard,10),0,.122,.212).scale.set(1.0,.4,.4);
  return {root:root,hips:hips,chest:chest,headGroup:head,legL:legL,legR:legR,armL:armL,armR:armR,baseHipY:hips.position.y};
}
function DotRig(){
  var skin=hzM('#f4cfb4'), hair=hzM('#5b3f8c'), pink=hzM('#e86aa8'), brow=hzM('#3a2660'), mouth=hzM('#a05a52'), dark=hzM('#2a1640'),
    tank=hzM('#33264f'), jack=hzM('#b6a2e2'), jackD=hzM('#9a84cc'), jackW=hzM('#ece6f8'), pants=hzM('#5da56e'), pantsD=hzM('#4a8a5c'),
    cyan=hzM('#4fd0d8'), cyanD=hzM('#2f9aa4'), slip=hzM('#f2e6c8'), slipD=hzM('#d9c9a2'), teal=hzM('#3a9a94');
  var root=new Mn(), hips=new Mn(); hips.position.y=.95; root.add(hips);
  Q(hips,Z(.36,.14,.26,pants),0,.04,0);
  Q(hips,Z(.38,.07,.27,pantsD),0,.115,0);
  var leg=function(side){
    var thigh=new Mn(); thigh.position.set(side*.1,-.07,0); hips.add(thigh);
    Q(thigh,zd(.092,.088,.3,pants,10),0,-.18,0);
    var knee=new Mn(); knee.position.y=-.38; thigh.add(knee);
    Q(knee,zd(.086,.082,.2,pants,10),0,-.09,0);
    Q(knee,zd(.082,.09,.07,pantsD,10),0,-.2,0);
    // Snorlax slipper
    var sl=Q(knee,Rd(.105,slip,12),0,-.43,.06); sl.scale.set(1.08,.78,1.5);
    var cap2=Q(knee,Rd(.086,teal,10),0,-.42,.16); cap2.scale.set(1.05,.74,.95);
    Q(knee,Rd(.014,dark,6),side*.038,-.375,.225);
    Q(knee,Rd(.014,dark,6),side*-.038,-.375,.225);
    Q(knee,Z(.04,.016,.02,dark),0,-.41,.235);
    return {thigh:thigh,knee:knee};
  };
  var legL=leg(1), legR=leg(-1);
  var chest=new Mn(); chest.position.y=.06; hips.add(chest);
  Q(chest,Z(.36,.46,.22,tank),0,.29,0);
  Q(chest,Z(.16,.3,.24,tank),0,.42,0);
  Q(chest,zd(.056,.068,.12,skin,10),0,.63,0);
  // light purple open jacket
  Q(chest,Z(.44,.46,.12,jack),0,.28,-.1);
  Q(chest,Z(.14,.46,.1,jack),.165,.28,.075);
  Q(chest,Z(.14,.46,.1,jack),-.165,.28,.075);
  Q(chest,Z(.52,.1,.31,jack),0,.56,-.02);
  Q(chest,Z(.48,.075,.3,jackD),0,.02,-.05);
  Q(chest,Z(.3,.08,.12,jackW),0,.615,-.04);
  var lapL=Q(chest,Z(.09,.22,.05,jackW),.115,.44,.125); lapL.rotation.z=-.3;
  var lapR=Q(chest,Z(.09,.22,.05,jackW),-.115,.44,.125); lapR.rotation.z=.3;
  for(var pk of [1,-1]){
    Q(chest,Z(.11,.14,.05,jackD),pk*.17,.1,.1);
    Q(chest,Z(.12,.04,.06,jackW),pk*.17,.17,.105);
  }
  // cyan headphones around the neck
  var band=Q(chest,new K(new za(.16,.032,8,22),cyan),0,.58,.03); band.rotation.x=Math.PI/2+.12;
  for(var hc of [1,-1]){
    var cup=Q(chest,Rd(.078,cyan,12),hc*.165,.575,.07); cup.scale.set(.75,1,1);
    Q(chest,Rd(.05,cyanD,10),hc*.175,.575,.115).scale.set(.6,1,1);
  }
  var arm=function(side){
    var sh=new Mn(); sh.position.set(side*.28,.54,0); chest.add(sh);
    Q(sh,Rd(.088,jack,10),0,-.01,0);
    Q(sh,zd(.078,.072,.28,jack,10),0,-.14,0);
    Q(sh,zd(.083,.081,.055,jackW,10),0,-.3,0);
    var el=new Mn(); el.position.y=-.32; sh.add(el);
    Q(el,zd(.05,.044,.22,skin,10),0,-.14,0);
    var hand=Q(el,Rd(.054,skin,10),0,-.28,0); hand.scale.set(.85,1.05,.9);
    Q(el,Rd(.019,skin,6),side*-.045,-.265,.03);
    return {shoulder:sh,elbow:el};
  };
  var armL=arm(1), armR=arm(-1);
  var head=new Mn(); head.position.y=.7; chest.add(head);
  var face=Q(head,Rd(.235,skin,18),0,.2,0); face.scale.set(1,1,.95);
  hzFace(head,{eye:'#7a4fa8',dark:'#2a1640',brow:brow,mouth:mouth,mouthY:.092,browY:.092});
  var cap=new K(new Ra(.258,18,12,0,Math.PI*2,0,Math.PI*.53),hair); cap.castShadow=!0; cap.receiveShadow=!0; Q(head,cap,0,.245,-.028);
  var back=Q(head,Rd(.25,hair,14),0,.07,-.11); back.scale.set(1.1,1.4,.72);
  var nape=Q(head,Rd(.16,pink,10),0,-.16,-.08); nape.scale.set(1.15,.55,.75);
  for(var h of [1,-1]){
    var lock=Q(head,Rd(.085,hair,10),h*.21,.0,.03); lock.scale.set(.76,1.6,1.05);
    var tip=Q(head,Z(.085,.12,.12,pink),h*.21,-.14,.02); tip.rotation.z=h*.2;
    var bang=Q(head,Rd(.085,hair,10),h*.085,.335,.19); bang.scale.set(.85,1.0,.44); bang.rotation.z=-h*.28;
  }
  // long side bang over the right side, pink streak
  var longBang=Q(head,Rd(.08,hair,10),-.205,.27,.15); longBang.scale.set(.68,1.5,.42); longBang.rotation.z=.12;
  var midBang=Q(head,Rd(.09,hair,10),.02,.345,.205); midBang.scale.set(.86,1.0,.44); midBang.rotation.z=-.2;
  var streak=Q(head,Rd(.05,pink,8),.06,.34,.22); streak.scale.set(.45,1.0,.36); streak.rotation.z=-.25;
  return {root:root,hips:hips,chest:chest,headGroup:head,legL:legL,legR:legR,armL:armL,armR:armR,baseHipY:hips.position.y};
}
function LudlowRig(){
  var skin=hzM('#e8c3a0'), hair=hzM('#ecebe6'), white=hzM('#f4f3ee'), dark=hzM('#3a3a1e'), mouth=hzM('#9a6a52'), brow=hzM('#f2f1ec'),
    coat=hzM('#26364a'), coatD=hzM('#1c2a3a'), shirt=hzM('#efe6cf'), belt=hzM('#5a3a22'), gold=hzM('#d9b04a'), pants=hzM('#5a4a3a'), boot=hzM('#3a2a1e'), sole=hzM('#231812');
  var root=new Mn(), hips=new Mn(); hips.position.y=.95; root.add(hips);
  Q(hips,Z(.5,.2,.34,pants),0,-.03,0);
  Q(hips,Z(.52,.08,.35,belt),0,.11,0);
  Q(hips,Z(.08,.065,.03,gold),0,.11,.18);
  var leg=function(side){
    var thigh=new Mn(); thigh.position.set(side*.13,-.07,0); hips.add(thigh);
    Q(thigh,zd(.095,.082,.3,pants,10),0,-.17,0);
    var knee=new Mn(); knee.position.y=-.38; thigh.add(knee);
    Q(knee,zd(.078,.068,.18,pants,10),0,-.07,0);
    Q(knee,zd(.082,.086,.2,boot,10),0,-.24,0);
    Q(knee,Z(.16,.09,.26,boot),0,-.43,.04);
    var toe=Q(knee,Rd(.08,boot,10),0,-.42,.14); toe.scale.set(1,.76,1.1);
    Q(knee,Z(.17,.045,.28,sole),0,-.5,.045);
    return {thigh:thigh,knee:knee};
  };
  var legL=leg(1), legR=leg(-1);
  var chest=new Mn(); chest.position.y=.06; hips.add(chest);
  Q(chest,Z(.46,.5,.3,shirt),0,.29,0);
  Q(chest,Z(.48,.55,.14,coat),0,.27,-.13);
  Q(chest,Z(.18,.55,.11,coat),.19,.27,.08);
  Q(chest,Z(.18,.55,.11,coat),-.19,.27,.08);
  Q(chest,Z(.6,.12,.35,coat),0,.57,-.02);
  Q(chest,Z(.56,.1,.34,coatD),0,-.01,-.04);
  Q(chest,Z(.36,.1,.14,coatD),0,.63,-.05);
  var lapL=Q(chest,Z(.11,.26,.05,coatD),.13,.5,.135); lapL.rotation.z=-.35;
  var lapR=Q(chest,Z(.11,.26,.05,coatD),-.13,.5,.135); lapR.rotation.z=.35;
  for(var bt of [.2,.34,.46])Q(chest,Rd(.022,gold,8),.13,bt,.15);
  Q(chest,zd(.07,.085,.1,skin,10),0,.64,0);
  var arm=function(side){
    var sh=new Mn(); sh.position.set(side*.34,.53,0); chest.add(sh);
    Q(sh,Rd(.11,coat,10),0,-.01,0);
    Q(sh,zd(.096,.09,.28,coat,10),0,-.14,0);
    Q(sh,zd(.1,.098,.055,shirt,10),0,-.29,0);
    var el=new Mn(); el.position.y=-.33; sh.add(el);
    Q(el,zd(.06,.052,.22,skin,10),0,-.13,0);
    var hand=Q(el,Rd(.062,skin,10),0,-.27,0); hand.scale.set(.88,1.05,.92);
    Q(el,Rd(.022,skin,6),side*-.05,-.255,.03);
    return {shoulder:sh,elbow:el};
  };
  var armL=arm(1), armR=arm(-1);
  var head=new Mn(); head.position.y=.7; chest.add(head);
  var face=Q(head,Rd(.235,skin,18),0,.2,0); face.scale.set(.97,1.04,.95);
  for(var e of [1,-1]) Q(head,Rd(.044,skin,10),e*.226,.185,-.01);
  hzFace(head,{eye:'#7a8a3a',dark:'#2a300e',brow:'#f2f1ec',mouth:'#9a6a52',mouthY:.1,browY:.1,nose:'#e8c3a0'});
  // white side hair, small top tuft, bushy brows, mustache and beard
  var back=Q(head,Rd(.2,hair,12),0,.12,-.11); back.scale.set(1.2,.78,.6);
  for(var h of [1,-1]){
    Q(head,Rd(.088,hair,10),h*.212,.17,-.01).scale.set(.62,.95,1.0);
    Q(head,Rd(.055,hair,8),h*.2,.05,.06).scale.set(.6,1.1,.7);
    var browW=Q(head,Rd(.055,white,10),h*.093,.305,.2); browW.scale.set(1.3,.5,.4); browW.rotation.z=-h*.14;
    var st=Q(head,Rd(.052,white,10),h*.05,.142,.206); st.scale.set(1.45,.55,.55); st.rotation.z=-h*.22;
  }
  var chinBeard=Q(head,Rd(.15,white,14),0,-.01,.1); chinBeard.scale.set(1.22,.86,.78);
  var jawBeard=Q(head,Rd(.2,white,14),0,.05,-.03); jawBeard.scale.set(1.02,.55,.9);
  return {root:root,hips:hips,chest:chest,headGroup:head,legL:legL,legR:legR,armL:armL,armR:armR,baseHipY:hips.position.y};
}
// ==== Camera obstacle avoidance + clear stadium entries ====
(function(){
  var S=Sh;
  S.clearStadiumArea=function(site){
    var veg=S._veg; if(!veg||!site) return;
    var sc=site.scale||1, ux=Math.sin(site.yaw), uz=Math.cos(site.yaw), ex=site.entryX, ez=site.entryZ;
    function near(x,z){
      if(Math.hypot(x-site.x,z-site.z)<20*sc) return true;
      if(Math.hypot(x-ex,z-ez)<8.5*sc) return true;
      var dx=x-ex, dz=z-ez, along=dx*ux+dz*uz, side=Math.abs(dx*uz-dz*ux);
      return along>0&&along<28*sc&&side<5.5*sc;
    }
    function clear(mesh,extra){
      if(!mesh||!mesh.instanceMatrix) return 0;
      var arr=mesh.instanceMatrix.array, n=mesh.count, hit=0;
      for(var i=0;i<n;i++){
        var o=i*16, x=arr[o+12], z=arr[o+14];
        var sx=Math.hypot(arr[o],arr[o+1],arr[o+2]); if(sx<1e-4) continue;
        if(near(x,z)||(extra&&extra(x,z))){ for(var k=0;k<12;k++) arr[o+k]=0; arr[o+13]=-1000; hit++; }
      }
      if(hit) mesh.instanceMatrix.needsUpdate=true;
      return hit;
    }
    clear(veg.trees); clear(veg.rocks); clear(veg.shrubs); if(veg.palms) clear(veg.palms);
    if(veg.grass) clear(veg.grass,function(x,z){
      if(Math.hypot(x-ex,z-ez)<8*sc) return true;
      var dx=x-ex, dz=z-ez, along=dx*ux+dz*uz, side=Math.abs(dx*uz-dz*ux);
      return along>0&&along<28*sc&&side<3.2*sc;
    });
    S._vegDirty=1;
  };
  S.camScan=function(game){
    try{
      var sc=(game&&game.scene)||S.scene; if(!sc||!game||!game.terrainH) return;
      var list=[], V=null;
      sc.traverse(function(o){
        if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||!o.geometry) return;
        if(o.material&&o.material.transparent&&o.material.opacity<0.6) return;
        V=V||o.position.constructor;
        o.geometry.computeBoundingBox();
        var bb=o.geometry.boundingBox; if(!bb) return;
        var mnx=1e9,mny=1e9,mnz=1e9,mxx=-1e9,mxy=-1e9,mxz=-1e9, v=new V();
        for(var c=0;c<8;c++){
          v.set(c&1?bb.max.x:bb.min.x, c&2?bb.max.y:bb.min.y, c&4?bb.max.z:bb.min.z).applyMatrix4(o.matrixWorld);
          if(v.x<mnx)mnx=v.x; if(v.x>mxx)mxx=v.x; if(v.y<mny)mny=v.y; if(v.y>mxy)mxy=v.y; if(v.z<mnz)mnz=v.z; if(v.z>mxz)mxz=v.z;
        }
        var w=mxx-mnx, d=mxz-mnz, hh=mxy-mny;
        if(hh<1.3||hh>18||w>24||d>24||Math.max(w,d)<0.7) return;
        var gx=(mnx+mxx)/2, gz=(mnz+mxz)/2;
        var ground=0; try{ ground=game.terrainH(gx,gz)||0; }catch(e){}
        if(mny>ground+12) return;
        if(mxy<ground+1.0) return;
        list.push([mnx-0.2,mxx+0.2,mny,mxy+0.25,mnz-0.2,mxz+0.2]);
      });
      S._camBoxes=list;
    }catch(e){ S._camBoxes=[]; }
  };
  function vegCols(){
    if(S._vegCols&&!S._vegDirty) return S._vegCols;
    var cols=[], veg=S._veg;
    function add(mesh,rmul,hmul){
      if(!mesh||!mesh.instanceMatrix) return;
      var arr=mesh.instanceMatrix.array, n=mesh.count;
      for(var i=0;i<n;i++){
        var o=i*16, sx=Math.hypot(arr[o],arr[o+1],arr[o+2]), sy=Math.hypot(arr[o+4],arr[o+5],arr[o+6]);
        if(sx<1e-3||sy<1e-3) continue;
        cols.push([arr[o+12], arr[o+14], rmul*sx, arr[o+13]+hmul*sy]);
      }
    }
    if(veg){ add(veg.trees,1.9,4.2); add(veg.rocks,1.0,1.2); }
    S._vegCols=cols; S._vegDirty=0;
    return cols;
  }
  S.camClear=function(px,py,pz,yaw,pitch,want){
    try{
      var vx=Math.sin(yaw)*Math.cos(pitch)*want, vz=Math.cos(yaw)*Math.cos(pitch)*want, dy=Math.sin(pitch)*want;
      var vh2=vx*vx+vz*vz, minT=1, MARGIN=0.6;
      function circle(ox,oz,r,top){
        if(vh2<1e-6) return;
        var fx=px-ox, fz=pz-oz, c=fx*fx+fz*fz-r*r;
        if(c<=0) return;
        var b=2*(fx*vx+fz*vz), a=vh2, disc=b*b-4*a*c;
        if(disc<=0) return;
        var sq=Math.sqrt(disc), t1=(-b-sq)/(2*a), t2=(-b+sq)/(2*a);
        if(t2<=0||t1>=1) return;
        var th=t1<0?0:t1;
        if(py+dy*th>top) return;
        if(th<minT) minT=th;
      }
      function box(x1,x2,z1,z2,top){
        if(px>x1&&px<x2&&pz>z1&&pz<z2) return;
        var t0=0, t1=1;
        if(Math.abs(vx)<1e-6){ if(px<x1||px>x2) return; }
        else{ var a1=(x1-px)/vx, b1=(x2-px)/vx; if(a1>b1){var q=a1;a1=b1;b1=q;} if(a1>t0)t0=a1; if(b1<t1)t1=b1; if(t0>t1) return; }
        if(Math.abs(vz)<1e-6){ if(pz<z1||pz>z2) return; }
        else{ var a2=(z1-pz)/vz, b2=(z2-pz)/vz; if(a2>b2){var q2=a2;a2=b2;b2=q2;} if(a2>t0)t0=a2; if(b2<t1)t1=b2; if(t0>t1) return; }
        if(py+dy*t0>top) return;
        if(t0<minT) minT=t0;
      }
      var cols=vegCols(), reach=want+4, i, c;
      for(i=0;i<cols.length;i++){ c=cols[i]; if(Math.abs(c[0]-px)>reach||Math.abs(c[1]-pz)>reach) continue; circle(c[0],c[1],c[2]+0.35,c[3]); }
      var bxs=S._camBoxes||[];
      for(i=0;i<bxs.length;i++){ var b=bxs[i]; if(px<b[0]-want-1||px>b[1]+want+1||pz<b[4]-want-1||pz>b[5]+want+1) continue; box(b[0],b[1],b[4],b[5],b[3]); }
      var sts=S.stadiumSites||[];
      for(i=0;i<sts.length;i++){ var st=sts[i], sc=st.scale||1; circle(st.x,st.z,13.8*sc,(st.y||0)+13.5*sc); }
      if(minT>=1) return want;
      return Math.max(1.35,Math.min(want,want*minT-MARGIN));
    }catch(e){ return want; }
  };
})();
// ==== Island docks, sea ferry, anime-style hero rigs ====
var seaDocks=[], seaFerry=null, ferrySail=null;
Sh.docks=seaDocks;
// One sea dock for every island except Home Island (Home has its own pier).
var SEA_ISLAND_DOCKS=[
  {id:'volcano',name:'Ember Isle',x:-290,z:0},
  {id:'islet',name:'Tide Islet',x:170,z:170},
  {id:'city',name:'Neon City',x:270,z:25},
  {id:'forest',name:'Verdant Woods',x:205,z:-190},
  {id:'desert',name:'Sunscorch Desert',x:-190,z:215},
  {id:'research',name:'Research Atoll',x:-195,z:-215},
  {id:'snow',name:'Frostpeak',x:300,z:255},
  {id:'cove',name:'Coral Cove',x:20,z:310},
  {id:'meadow',name:'Windmill Meadow',x:60,z:-320},
  {id:'harbor',name:'Sunset Harbor',x:-340,z:180}
];
var seaDockMats=null;
function seaDockMatsGet(){
  if(seaDockMats)return seaDockMats;
  seaDockMats={
    wood:Ld(0xb5854e,{roughness:.86}),wood2:Ld(0x9c6c3a,{roughness:.9}),dark:Ld(0x5b4130,{roughness:.9}),
    rope:Ld(0xd9c9a6,{roughness:.95}),lamp:new J({color:0xffe2a8,emissive:0xffb347,emissiveIntensity:1.15,roughness:.35})
  };
  return seaDockMats;
}
function seaDockSignTex(text,fg,bg){
  var cv=document.createElement('canvas');cv.width=512;cv.height=128;
  var c=cv.getContext('2d');
  c.fillStyle=bg||'#3f2a1c';c.fillRect(0,0,512,128);
  c.strokeStyle='#ffcb6b';c.lineWidth=10;c.strokeRect(8,8,496,112);
  c.fillStyle=fg||'#fff3d6';c.textAlign='center';c.textBaseline='middle';
  var size=54;c.font='bold '+size+'px Outfit, system-ui, sans-serif';
  var w=c.measureText(text).width;
  if(w>460){size=Math.max(22,Math.floor(size*460/w));c.font='bold '+size+'px Outfit, system-ui, sans-serif';}
  c.fillText(text,256,68);
  var t=new Ta(cv);t.colorSpace=Ue;return t;
}
function seaFindShore(x,z,ang){
  var dx=Math.cos(ang),dz=Math.sin(ang),n=0;
  while(n++<500&&sd(x,z)>0.95){x+=dx*.5;z+=dz*.5;}
  return {x:x,z:z,dx:dx,dz:dz};
}
function buildIslandPier(scene,def){
  var ang=Math.atan2(-def.z,-def.x);
  var shore=seaFindShore(def.x,def.z,ang);
  var dx=shore.dx,dz=shore.dz,ox=shore.x,oz=shore.z,deckY=1.1,L=24,W=4.6;
  var grp=new Mn();grp.position.set(ox,deckY,oz);grp.rotation.y=Math.atan2(dx,dz);scene.add(grp);
  var m=seaDockMatsGet();
  function box(w,h,d,m2,px,py,pz){var o=Z(w,h,d,m2);o.position.set(px||0,py||0,pz||0);grp.add(o);return o;}
  function cyl(rt,rb,h,m2,px,py,pz,seg){var o=new K(new Aa(rt,rb,h,seg||10),m2);o.castShadow=true;o.position.set(px||0,py||0,pz||0);grp.add(o);return o;}
  // Planks, beams and piles.
  for(var p=0;p<16;p++)box(W,.16,1.55,p%2?m.wood:m.wood2,0,-.08,-1.2+p*1.7);
  for(var bm=-1;bm<=L+1;bm+=6)box(W+.5,.28,.34,m.dark,0,-.31,bm);
  for(var pq=0;pq<=L+1;pq+=8){
    for(var sx of [-1,1]){
      box(.32,10,.32,m.dark,sx*(W/2-.24),-4.8,pq);
      cyl(.15,.18,.8,m.dark,sx*(W/2-.2),.4,pq+1.0);
    }
  }
  // Railings.
  for(var rl of [-1,1]){
    box(.11,.11,L+2.6,m.rope,rl*(W/2-.08),1.0,L/2-1.2);
    box(.09,.09,L+2.6,m.rope,rl*(W/2-.08),.55,L/2-1.2);
    for(var rp=-1.2;rp<=L+1;rp+=2.9)box(.12,.95,.12,m.dark,rl*(W/2-.08),.48,rp);
  }
  // Lamp posts.
  for(var lz of [6,17]){
    for(var ls of [-1,1]){
      cyl(.07,.1,2.9,m.dark,ls*(W/2-.14),1.45,lz);
      var lamp=new K(new Ra(.18,10,8),m.lamp);lamp.position.set(ls*(W/2-.14),3.05,lz);grp.add(lamp);
      var cap=new K(new Aa(.22,.28,.16,8),m.dark);cap.position.set(ls*(W/2-.14),3.24,lz);grp.add(cap);
    }
  }
  // Entrance arch with the island sign.
  for(var ap of [-1,1])box(.3,3.9,.3,m.dark,ap*(W/2+.05),1.85,-1.9);
  box(W+1.3,.28,.32,m.dark,0,3.75,-1.9);
  var signMat=new J({map:seaDockSignTex(def.name.toUpperCase(),'#fff3d6','#3f2a1c'),roughness:.8});
  var sign=new K(new q(4.2,1.0,.18),signMat);sign.position.set(0,3.15,-1.92);sign.castShadow=true;grp.add(sign);
  // A small moored rowboat beside the pier end (waterline is local y=-deckY).
  var boat=new Mn();boat.position.set(W/2+1.5,-deckY+.34,L-3.4);grp.add(boat);
  function bb(w,h,d,m2,px,py,pz){var o=Z(w,h,d,m2);o.position.set(px||0,py||0,pz||0);boat.add(o);return o;}
  bb(1.5,.42,3.4,m.wood2,0,0,0);bb(1.7,.16,3.6,m.dark,0,-.2,0);
  bb(1.24,.3,3.0,m.wood,0,.2,0);bb(1.3,.12,.34,m.wood2,0,.3,-.5);bb(1.3,.12,.34,m.wood2,0,.3,.7);
  try{hzMergeStatic(grp);hzMergeStatic(boat);}catch(err){}
  // Register the dock.
  var pierMidX=ox+dx*(L-1.6),pierMidZ=oz+dz*(L-1.6);
  var side=W/2+3.0;
  var moorX=pierMidX+dz*side,moorZ=pierMidZ-dx*side;
  var entryX=ox-dx*3.0,entryZ=oz-dz*3.0;
  if(!(sd(entryX,entryZ)>0.8)){entryX=ox-dx*1.4;entryZ=oz-dz*1.4;}
  var dock={id:def.id,name:def.name,x:pierMidX,z:pierMidZ,pierX:ox,pierZ:oz,dx:dx,dz:dz,entryX:entryX,entryZ:entryZ,moorX:moorX,moorZ:moorZ,yaw:Math.atan2(dx,dz),group:grp,hw:W/2,len:L,deckY:deckY,deckFrom:-2.0,railFrom:-1.2,railTo:L+1.0,solids:[{x:W/2+1.5,z:L-3.4,hx:1.0,hz:2.0}]};
  seaDocks.push(dock);
  return dock;
}
function makeSeaFerry(scene){
  var g=new Mn();
  var hullW=Ld(0xf4f1e8,{roughness:.7}),hullR=Ld(0x8e2f2a,{roughness:.82}),hullB=Ld(0x2c6fb2,{roughness:.72}),
    teak=Ld(0xd9c7a3,{roughness:.85}),glass=Ld(0x16324a,{roughness:.25,metalness:.35}),
    lit=new J({color:0xffd88a,emissive:0xffb44a,emissiveIntensity:.95,roughness:.35}),
    red=Ld(0xc8393a,{roughness:.66}),dark=Ld(0x22262b,{roughness:.8}),orange=Ld(0xf08a2c,{roughness:.6});
  function b(w,h,d,m,x,y,z){var o=Z(w,h,d,m);o.position.set(x||0,y||0,z||0);g.add(o);return o;}
  function c(rt,rb,h,m,x,y,z,rx,rz,seg){var o=new K(new Aa(rt,rb,h,seg||12),m);o.castShadow=true;o.position.set(x||0,y||0,z||0);if(rx)o.rotation.x=rx;if(rz)o.rotation.z=rz;g.add(o);return o;}
  // y=0 is the waterline. Hull: red lower body, white upper hull, blue stripe.
  b(6.2,2.4,19,hullR,0,.5,0);
  b(6.7,2.5,20.5,hullW,0,2.0,0);
  b(6.8,.45,20.6,hullB,0,1.15,0);
  b(5.6,1.0,17.6,hullB,0,-.25,0);
  var bow=c(.05,3.3,3.0,hullW,0,1.95,11.8,Math.PI/2,0,14);bow.scale.set(1,.6,1);
  var stern=c(.05,3.3,1.6,hullW,0,1.95,-11.2,-Math.PI/2,0,14);stern.scale.set(1,.6,1);
  // Deck and bulwarks.
  b(7.0,.24,20.8,teak,0,3.25,0);
  for(var hb of [-1,1]){
    b(.2,.62,20.8,hullW,hb*3.4,3.62,0);
    b(.12,.14,20.8,hullW,hb*3.36,4.3,0);
    for(var bp=-9.5;bp<=9.5;bp+=3.2)b(.1,.8,.1,dark,hb*3.36,3.95,bp);
  }
  // Main cabin with lit windows.
  b(5.8,2.2,8.6,hullW,0,4.5,-2.4);
  b(5.9,.75,8.7,glass,0,5.0,-2.4);
  for(var wx=-2.1;wx<=2.11;wx+=1.05)b(.82,.46,.1,lit,wx,4.72,1.92);
  for(var sww of [-1,1])for(var wz=-5.8;wz<=.6;wz+=1.4)b(.1,.46,.86,lit,sww*2.93,4.72,wz);
  b(6.0,.22,8.8,hullW,0,5.66,-2.4);
  // Upper bridge.
  b(4.6,1.9,5.2,hullW,0,6.55,-3.4);
  b(4.7,.68,5.3,glass,0,6.9,-3.4);
  for(var wx2=-1.6;wx2<=1.61;wx2+=1.05)b(.8,.44,.1,lit,wx2,6.72,-.78);
  b(5.0,.3,5.6,hullW,0,7.6,-3.4);
  // Funnel and mast.
  c(.82,1.02,3.5,red,0,9.0,-3.4);
  c(.9,.9,.5,dark,0,10.85,-3.4);
  c(.9,.95,.42,hullW,0,9.7,-3.4);
  c(.07,.1,4.0,hullW,0,8.4,2.6,0,0,8);
  b(2.2,.11,.11,hullW,0,9.8,2.6);
  // Lifeboats on both sides.
  for(var lb of [-1,1])for(var lz of [-5.2,-1.0]){
    var bt=c(.46,.46,2.9,orange,lb*3.9,4.62,lz,Math.PI/2,0,10);bt.scale.set(1,.8,1);
  }
  // Ferry name boards.
  var nameMat=new J({map:seaDockSignTex('ISLAND FERRY','#16324a','#f4f1e8'),roughness:.75});
  for(var nb of [-1,1]){
    var nm=new K(new q(.1,.8,4.6),nameMat);nm.position.set(nb*3.42,2.05,1.5);g.add(nm);
    nm.rotation.y=nb<0?Math.PI:0;
  }
  g.traverse(function(o){if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
  try{hzMergeStatic(g);}catch(err){}
  return g;
}
function buildSeaDocks(scene){
  for(var i=0;i<SEA_ISLAND_DOCKS.length;i++){
    try{buildIslandPier(scene,SEA_ISLAND_DOCKS[i]);}catch(err){console.warn('[Pokémon Horizon] Pier failed',SEA_ISLAND_DOCKS[i].id,err);}
  }
  try{
    var fg=makeSeaFerry(scene);
    var home=Sh.dockFor('home');
    if(home){
      fg.position.set(home.moorX,0,home.moorZ);
      fg.rotation.y=home.yaw;
      scene.add(fg);
      seaFerry={group:fg,dockId:'home',baseX:home.moorX,baseZ:home.moorZ,yaw:home.yaw};
    }
  }catch(err){console.warn('[Pokémon Horizon] Ferry failed',err);}
  console.info('[Pokémon Horizon] Sea docks built:',seaDocks.length);
}
Sh.dockFor=function(id){
  for(var i=0;i<seaDocks.length;i++)if(seaDocks[i].id===id)return seaDocks[i];
  return null;
};
Sh.nearestDock=function(px,pz){
  var best=null,bd=1e9;
  for(var i=0;i<seaDocks.length;i++){
    var dk=seaDocks[i];
    var d=Math.min(Math.hypot(px-dk.x,pz-dk.z),Math.hypot(px-dk.entryX,pz-dk.entryZ));
    if(d<16&&d<bd){bd=d;best=dk;}
  }
  if(dockSite){
    var hd=Math.hypot(px-dockSite.shipX,pz-dockSite.shipZ);
    if(hd<14&&hd<bd){for(var j=0;j<seaDocks.length;j++)if(seaDocks[j].id==='home')return seaDocks[j];}
  }
  return best;
};
Sh.ferry=function(){return seaFerry?{x:seaFerry.group.position.x,z:seaFerry.group.position.z,dockId:seaFerry.sailing?null:seaFerry.dockId}:null;};
Sh.sailFerry=function(from,to,duration,done){
  if(!seaFerry||!from||!to){if(done)done();return false;}
  var p0x=from.moorX,p0z=from.moorZ,p2x=to.moorX,p2z=to.moorZ;
  var mx=(p0x+p2x)/2,mz=(p0z+p2z)/2;
  // Bow the path away from the islands, out to open sea.
  var nx=p2z-p0z,nz=-(p2x-p0x),nl=Math.hypot(nx,nz)||1;nx/=nl;nz/=nl;
  var d0=Math.hypot(mx,mz)||1;
  var side=((nx*mx+nz*mz)/d0)<0?1:-1;
  var dist=Math.hypot(p2x-p0x,p2z-p0z);
  var bow=Math.min(130,dist*.3+16);
  var p1x=mx+nx*side*bow,p1z=mz+nz*side*bow;
  var dur=Math.max(.8,Number(duration)||4);
  seaFerry.sailing=true;
  ferrySail={t:0,dur:dur,p0x:p0x,p0z:p0z,p1x:p1x,p1z:p1z,p2x:p2x,p2z:p2z,toId:to.id,done:done||null};
  return true;
};
// Island map info: every dock plus the ferry.
Sh.mapInfo=function(){
  var pl=this.player,mp=this.multiplayer,out={x:0,z:0,yaw:Math.PI,players:[],room:``,status:`solo`,count:0,dock:null,ferry:null,places:[]};
  if(pl){out.x=pl.position.x;out.z=pl.position.z;out.yaw=pl.yaw;}
  out.places.push({name:`Camp`,x:9.5,z:15.5,kind:`camp`});
  out.places.push({name:`Altar`,x:44,z:-38,kind:`altar`});
  if(mp){
    out.room=mp.room||``;out.status=mp.status||`solo`;
    if(mp.players)out.count=mp.players.size;
    if(mp.remotes)mp.remotes.forEach(function(r){
      var rp=r.root.position;
      if(!r.ready&&Math.abs(rp.x)+Math.abs(rp.z)<.01)return;
      out.players.push({name:r.name||`Trainer`,x:rp.x,z:rp.z,yaw:r.yaw||0,d:Math.hypot(rp.x-out.x,rp.z-out.z)});
    });
  }
  if(dockSite){
    out.dock={x:dockSite.x,z:dockSite.z,shipX:dockSite.shipX,shipZ:dockSite.shipZ};
  }
  for(var di=0;di<seaDocks.length;di++){
    var dk=seaDocks[di];
    out.places.push({name:dk.name+` Dock`,x:dk.pierX,z:dk.pierZ,kind:`dock`});
  }
  if(seaFerry)out.ferry={x:seaFerry.group.position.x,z:seaFerry.group.position.z};
  if(Sh.stadiumSites)for(var si=0;si<Sh.stadiumSites.length;si++){var sto=Sh.stadiumSites[si];out.places.push({name:sto.name,x:sto.x,z:sto.z,kind:`stadium`});}
  return out;
};
Sh.updateDock=function(e,t){
  if(dockShip){
    dockShip.group.position.y=dockShip.baseY+Math.sin(t*.55)*.11;
    dockShip.group.rotation.z=Math.sin(t*.42)*.012;
    dockShip.group.rotation.x=Math.sin(t*.37)*.007;
  }
  if(!seaFerry)return;
  var fg=seaFerry.group;
  if(ferrySail){
    ferrySail.t+=Math.max(0,e||0);
    var f=Math.min(1,ferrySail.t/ferrySail.dur),u=f*f*(3-2*f);
    var a=(1-u)*(1-u),b=2*(1-u)*u,c2=u*u;
    var x=a*ferrySail.p0x+b*ferrySail.p1x+c2*ferrySail.p2x;
    var z=a*ferrySail.p0z+b*ferrySail.p1z+c2*ferrySail.p2z;
    var tx=2*(1-u)*(ferrySail.p1x-ferrySail.p0x)+2*u*(ferrySail.p2x-ferrySail.p1x);
    var tz=2*(1-u)*(ferrySail.p1z-ferrySail.p0z)+2*u*(ferrySail.p2z-ferrySail.p1z);
    fg.position.set(x,Math.sin(t*1.6)*.12,z);
    if(Math.abs(tx)+Math.abs(tz)>1e-4){
      var yaw=Math.atan2(tx,tz),cur=fg.rotation.y,d=yaw-cur;
      while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;
      fg.rotation.y=cur+d*Math.min(1,Math.max(0,(e||0))*4);
    }
    fg.rotation.z=Math.sin(t*1.3)*.02;
    fg.rotation.x=Math.sin(t*1.1)*.012;
    if(f>=1){
      var to=Sh.dockFor(ferrySail.toId);
      seaFerry.dockId=ferrySail.toId;seaFerry.sailing=false;
      if(to){seaFerry.baseX=to.moorX;seaFerry.baseZ=to.moorZ;}
      var cb=ferrySail.done;ferrySail=null;
      if(cb){try{cb();}catch(err){}}
    }
  } else {
    fg.position.set(seaFerry.baseX+Math.sin(t*.4)*.2,Math.sin(t*1.2)*.07,seaFerry.baseZ+Math.cos(t*.36)*.2);
    fg.rotation.z=Math.sin(t*1.1)*.014;
    fg.rotation.x=Math.sin(t*.9)*.008;
  }
};

// ---- Anime-style rig for the Hero and the custom trainer ----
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

// ---- Quality + performance helpers ----
function hzTuneModel(root){
  try{
    root.traverse(function(o){
      if(!o.isMesh)return;
      var m=o.material;if(!m)return;
      var mats=Array.isArray(m)?m:[m];
      for(var i=0;i<mats.length;i++){
        var mt=mats[i];if(!mt)continue;
        if(mt.map)hzAniso(mt.map,4);
        if(mt.isMeshPhysicalMaterial&&window.horizon&&(window.horizon.lowMem||window.horizon.isMobileView)&&!mt._hzStd){
          mt._hzStd=true;
          try{
            var st=new J({map:mt.map||null,color:mt.color?mt.color.clone():0xffffff,roughness:.82,metalness:0,transparent:!!mt.transparent,opacity:mt.opacity===undefined?1:mt.opacity,side:mt.side,alphaTest:mt.alphaTest||0});
            if(mt.transparent)st.depthWrite=mt.depthWrite;
            o.material=st;
          }catch(err){}
        }
      }
    });
  }catch(e){}
}
function hzMergeStatic(grp){
  if(!grp||!grp.children||grp.children.length<2)return 0;
  var buckets={},i,c,key,removed=0;
  grp.updateMatrixWorld();
  for(i=0;i<grp.children.length;i++){
    c=grp.children[i];
    if(!c.isMesh||c.isInstancedMesh||c.isSkinnedMesh||!c.geometry||!c.material||Array.isArray(c.material))continue;
    if(c.children&&c.children.length)continue;
    var g=c.geometry,at=g.attributes;
    if(!at.position||!at.normal||!at.uv)continue;
    if(g.morphAttributes&&Object.keys(g.morphAttributes).length)continue;
    var extra=null;
    for(var k in at)if(k!=='position'&&k!=='normal'&&k!=='uv'){extra=k;break;}
    if(extra)continue;
    key=c.material.uuid+'|'+(g.index?'i':'n')+'|'+(c.castShadow?'1':'0')+(c.receiveShadow?'1':'0');
    (buckets[key]||(buckets[key]=[])).push(c);
  }
  for(key in buckets){
    var arr=buckets[key];
    if(arr.length<2)continue;
    var mat=arr[0].material,geos=[];
    try{
      for(i=0;i<arr.length;i++){
        c=arr[i];c.updateMatrix();
        var g2=c.geometry.clone();
        g2.applyMatrix4(c.matrix);
        geos.push(g2);
      }
      var merged=zu(geos,false);
      if(!merged)continue;
      var mesh=new K(merged,mat);
      mesh.castShadow=arr[0].castShadow;mesh.receiveShadow=arr[0].receiveShadow;
      grp.add(mesh);
      for(i=0;i<arr.length;i++){grp.remove(arr[i]);}
      removed+=arr.length-1;
    }catch(e){}
  }
  return removed;
}

Sh.boot().catch(e=>{console.error(`[Pokémon Horizon] Failed to start`,e);let t=document.getElementById(`loadingText`);t&&(t.textContent=`Something went wrong while loading the island. Check the console.`)});