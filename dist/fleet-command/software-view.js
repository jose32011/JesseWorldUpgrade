import * as T from './vendor/three.module.js';

// Draw the same Three.js models when a browser has WebGL disabled.
export class SoftwareView {
  domElement = document.createElement('canvas');
  pixelRatio = 1;
  width = 1;
  height = 1;
  last = 0;
  time = 0;

  constructor() {
    this.ctx = this.domElement.getContext('2d');
    if (!this.ctx) throw new Error('Canvas 2D is unavailable');
  }

  setPixelRatio(ratio) { this.pixelRatio = Math.min(1.2, ratio); }

  setSize(width,height) {
    this.width=width;
    this.height=height;
    this.domElement.width=Math.round(width*this.pixelRatio);
    this.domElement.height=Math.round(height*this.pixelRatio);
  }

  setAnimationLoop(frame) {
    const next = now => {
      requestAnimationFrame(next);
      if(now-this.last<40) return;
      this.last=now;
      this.time=now/1000;
      frame(now);
    };
    requestAnimationFrame(next);
  }

  drawSea(camera) {
    const {ctx,width:w,height:h,time}=this;
    const direction=camera.getWorldDirection(new T.Vector3());
    const horizon=Math.max(-h*.7, h*(.5+direction.y*1.33));
    const sky=ctx.createLinearGradient(0,0,0,Math.max(10,horizon));
    sky.addColorStop(0,'#294c65');
    sky.addColorStop(.68,'#919fa2');
    sky.addColorStop(1,'#e9bb89');
    ctx.fillStyle=sky;
    ctx.fillRect(0,0,w,h);
    if(horizon>4){
      const cx=w*(.18+Math.sin(camera.rotation.y)*.09), cy=horizon*.67;
      const glow=ctx.createRadialGradient(cx,cy,1,cx,cy,Math.max(60,horizon*.82));
      glow.addColorStop(0,'#ffe4b5');
      glow.addColorStop(.25,'#fac997aa');
      glow.addColorStop(1,'#eba37200');
      ctx.fillStyle=glow;
      ctx.fillRect(0,0,w,horizon);
      ctx.fillStyle='#ffe0a6';
      ctx.beginPath();
      ctx.arc(cx,cy,Math.max(4,h*.024),0,Math.PI*2);
      ctx.fill();
    }
    const line=Math.max(0,horizon);
    const sea=ctx.createLinearGradient(0,line,0,h);
    sea.addColorStop(0,'#547986');
    sea.addColorStop(.42,'#265165');
    sea.addColorStop(1,'#0e2d40');
    ctx.fillStyle=sea;
    ctx.fillRect(0,line,w,h-line);
    for(let row=1;row<28;row++){
      const depth=(row/28)**2;
      const y=line+depth*(h-line);
      ctx.lineWidth=.5+depth;
      ctx.strokeStyle=row%4===0?'#b4dce633':'#8cacb91a';
      ctx.beginPath();
      for(let x=0;x<=w+9;x+=9){
        const wave=y+Math.sin(x*.019*(1.4-depth)+row*2.17+time*1.75)*(1+depth*4);
        if(!x)ctx.moveTo(x,wave);
        else ctx.lineTo(x,wave);
      }
      ctx.stroke();
    }
  }

  render(scene,camera,stage,markers,boardGrid) {
    const {ctx,width:w,height:h,pixelRatio}=this;
    ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
    this.drawSea(camera);
    scene.updateMatrixWorld();
    camera.updateMatrixWorld();
    const screen=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    const project=point=>{
      point.applyMatrix4(screen);
      return [(1+point.x)*w/2,(1-point.y)*h/2,point.z];
    };
    if(boardGrid.visible) {
      const vertices=boardGrid.geometry.getAttribute('position');
      const point=new T.Vector3();
      ctx.strokeStyle='#94dce585';
      ctx.lineWidth=1;
      ctx.beginPath();
      for(let index=0;index<vertices.count;index+=2) {
        const a=project(point.fromBufferAttribute(vertices,index).applyMatrix4(boardGrid.matrixWorld));
        const b=project(point.fromBufferAttribute(vertices,index+1).applyMatrix4(boardGrid.matrixWorld));
        if(a[2]<0 || b[2]<0 || a[2]>1 || b[2]>1) continue;
        ctx.moveTo(a[0],a[1]);
        ctx.lineTo(b[0],b[1]);
      }
      ctx.stroke();
    }
    for (const ship of stage.children) {
      if(!ship.visible) continue;
      const bow=project(new T.Vector3(-1.5,0,0).applyMatrix4(ship.matrixWorld));
      const stern=project(new T.Vector3(1.5,0,0).applyMatrix4(ship.matrixWorld));
      const distance=Math.hypot(bow[0]-stern[0],bow[1]-stern[1]);
      const heading=Math.atan2(stern[1]-bow[1],stern[0]-bow[0]);
      const x=(bow[0]+stern[0])/2, y=(bow[1]+stern[1])/2;
      if(stern[2]<0 || stern[2]>1 || distance<5) continue;
      for(let ring=0;ring<4;ring++){
        const wave=(ring+this.time*.7)%4;
        ctx.beginPath();
        ctx.ellipse(x,y,distance*(1+wave*.24),distance*(.12+wave*.065),heading,0,Math.PI*2);
        ctx.strokeStyle='rgba(176,224,229,'+(.25-wave*.05)+')';
        ctx.lineWidth=1;
        ctx.stroke();
      }
    }
    const triangles=[];
    const source=new T.Vector3(), edge1=new T.Vector3(), edge2=new T.Vector3();
    const light=new T.Vector3(-.56,.55,.49).normalize();
    stage.traverseVisible(mesh=>{
      if(!mesh.isMesh) return;
      const {geometry,material}=mesh;
      const positions=geometry.getAttribute('position');
      const indices=geometry.getIndex();
      const projected=[],world=[];
      for(let vertex=0;vertex<positions.count;vertex++){
        source.fromBufferAttribute(positions,vertex).applyMatrix4(mesh.matrixWorld);
        world.push(source.clone());
        projected.push(project(source));
      }
      const color=material.color.getHex();
      const length=indices?.count ?? positions.count;
      for(let n=0;n<length;n+=3) {
        const i=indices?indices.getX(n):n, j=indices?indices.getX(n+1):n+1, k=indices?indices.getX(n+2):n+2;
        const a=projected[i], b=projected[j], c=projected[k];
        if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>=0) continue;
        if(a[2]<0 || b[2]<0 || c[2]<0 || a[2]>1 || b[2]>1 || c[2]>1) continue;
        if(world[i].y+world[j].y+world[k].y<-.20) continue;
        const shade=.65+Math.max(0,edge1.subVectors(world[j],world[i]).cross(edge2.subVectors(world[k],world[i])).normalize().dot(light))*.66;
        const tint=[(color>>16)&255,(color>>8)&255,color&255].map(channel=>Math.min(255,Math.round(channel*shade+7)));
        triangles.push({a,b,c,depth:(a[2]+b[2]+c[2])/3,color:'rgb('+tint.join(',')+')'});
      }
    });
    for(const mark of markers.children) {
      if(!mark.visible) continue;
      const [x,y,z]=project(mark.position.clone());
      if(z<0||z>1) continue;
      ctx.strokeStyle='#'+mark.material.color.getHexString();
      ctx.lineWidth=1.5;
      ctx.beginPath();ctx.ellipse(x,y,6,3,0,0,Math.PI*2);ctx.stroke();
    }
    triangles.sort((a,b)=>b.depth-a.depth);
    for(const {a,b,c,color} of triangles) {
      ctx.beginPath();
      ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.closePath();
      ctx.fillStyle=color;ctx.strokeStyle=color;ctx.lineWidth=.67;
      ctx.fill();ctx.stroke();
    }
    for(const object of scene.children) {
      if(!object.isSprite && !object.userData.projectile) continue;
      const [x,y,z]=project(object.position.clone());
      if(z<0||z>1) continue;
      const radius=Math.max(2,object.scale.x*(1-z)*h*1.9);
      const color='#'+object.material.color.getHexString();
      ctx.globalAlpha=object.material.opacity;
      const glow=ctx.createRadialGradient(x,y,0,x,y,radius);
      glow.addColorStop(0,color);
      glow.addColorStop(1,color+'00');
      ctx.fillStyle=glow;
      ctx.fillRect(x-radius,y-radius,radius*2,radius*2);
    }
    ctx.globalAlpha=1;
  }
}
