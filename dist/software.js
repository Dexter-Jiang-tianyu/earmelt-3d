// Same perspective camera and triangle meshes as WebGL, including depth
// testing. Used for browsers with disabled or very slow accelerated graphics.
import * as T from './three.js';
export class Software{
 constructor(canvas){
  this.ctx=canvas.getContext('2d',{alpha:false});
  this.pv=new T.Matrix4();this.mvp=new T.Matrix4();this.buf=new Float32Array(256);
 }
 resize(size){
  const n=this.n=Math.min(780,Math.ceil(size));
  this.ctx.canvas.width=this.ctx.canvas.height=n;
  this.image=this.ctx.createImageData(n,n);
  this.bytes=this.image.data;this.z=new Float32Array(n*n);
  this.cache=null;
 }
 render(scene,cam,revision){
  scene.updateMatrixWorld(true);
  this.pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
  if(this.cache!==revision){
   new Uint32Array(this.bytes.buffer).fill(0xff1d1029);this.z.fill(-1);
   scene.traverseVisible(m=>{if(m.isMesh&&m.userData.fixed)this.paint(m)});
   if(!this.bg){this.bg=new Uint8ClampedArray(this.bytes.length);this.oldZ=new Float32Array(this.z.length)}
   if(this.bg.length!==this.bytes.length){this.bg=new Uint8ClampedArray(this.bytes.length);this.oldZ=new Float32Array(this.z.length)}
   this.cache=revision;this.bg.set(this.bytes);this.oldZ.set(this.z);
  }else{this.bytes.set(this.bg);this.z.set(this.oldZ)}
  scene.traverseVisible(m=>{if(m.isMesh&&!m.userData.fixed)this.paint(m)});
  this.ctx.putImageData(this.image,0,0);
 }
 paint(mesh){
  const matrix=this.mvp.multiplyMatrices(this.pv,mesh.matrixWorld).elements;
  const g=mesh.geometry,p=g.attributes.position.array,c=g.userData.rgb,idx=g.index.array;
  if(!c)return;
  if(this.buf.length<p.length)this.buf=new Float32Array(p.length+1024);
  const n=this.n,v=this.buf,z=this.z,out=this.bytes,dim=mesh.userData.dim??1;
  for(let i=0;i<p.length;i+=3){
   const a=p[i],b=p[i+1],d=p[i+2];
   const w=matrix[3]*a+matrix[7]*b+matrix[11]*d+matrix[15];
   const f=.5*n/w;
   v[i]=n*.5+f*(matrix[0]*a+matrix[4]*b+matrix[8]*d+matrix[12]);
   v[i+1]=n*.5-f*(matrix[1]*a+matrix[5]*b+matrix[9]*d+matrix[13]);
   v[i+2]=w>3?1/w:-1;
  }
  for(let i=0;i<idx.length;i+=3){
   const a=idx[i]*3,b=idx[i+1]*3,d=idx[i+2]*3;
   const az=v[a+2],bz=v[b+2],dz=v[d+2];
   if(az<0||bz<0||dz<0)continue;
   const ax=v[a],ay=v[a+1],bx=v[b],by=v[b+1],cx=v[d],cy=v[d+1];
   if((ax<0&&bx<0&&cx<0)||(ax>=n&&bx>=n&&cx>=n)||(ay<0&&by<0&&cy<0)||(ay>=n&&by>=n&&cy>=n))continue;
   const det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
   if(Math.abs(det)<1e-7)continue;
   const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(n-1,Math.floor(Math.max(ax,bx,cx)));
   const y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(n-1,Math.floor(Math.max(ay,by,cy)));
   const ux=(by-cy)/det,uy=(cx-bx)/det,tx=(cy-ay)/det,ty=(ax-cx)/det;
   for(let y=y0;y<=y1;y++){
    let u=ux*(x0-cx)+uy*(y-cy),t=tx*(x0-cx)+ty*(y-cy);
    for(let x=x0,j=n*y+x0;x<=x1;x++,u+=ux,t+=tx,j++){
     if(u<-.00002||t<-.00002||u+t>1.00002)continue;
     const q=u*az,r=t*bz,l=(1-t-u)*dz,depth=q+r+l;
     if(z[j]>depth)continue;
     z[j]=depth;
     const w=dim/depth;
     for(let k=0;k<3;k++)out[j*4+k]=(q*c[a+k]+r*c[b+k]+l*c[d+k])*w;
     out[j*4+3]=255;
    }
   }
  }
 }
}
