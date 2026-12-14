// Orthographic triangle scan conversion for tool thumbnails and the WebGL-less renderer.
// Both use the same Three.js scene, geometry, rig transforms, vertex colors and bounds.
import * as T from './three.js';
export function raster(object,s=1){
 object.updateWorldMatrix(true,true);
 const box=new T.Box3().setFromObject(object,true);
 const x=Math.floor(box.min.x*s)-2,y=Math.ceil(box.max.y*s)+2;
 const w=Math.ceil(box.max.x*s)-x+3,h=y-Math.floor(box.min.y*s)+3;
 const z=new Float32Array(w*h).fill(-1e7),rgb=new Uint8ClampedArray(w*h*4);
 object.traverse(m=>{
  if(!m.geometry||!m.geometry.userData.rgb)return;
  const geom=m.geometry,c=geom.userData.rgb,idx=geom.index.array,v=geom.attributes.position.clone();
  v.applyMatrix4(m.matrixWorld);
  for(let i=0;i<v.count;i++){v.setX(i,v.getX(i)*s-x);v.setY(i,y-v.getY(i)*s)}
  let p=v.array;
  for(let i=0;i<idx.length;i+=3){
   const a=3*idx[i],b=3*idx[i+1],d=3*idx[i+2];
   const ax=p[a],ay=p[a+1],bx=p[b],by=p[b+1],cx=p[d],cy=p[d+1];
   let den=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
   if(Math.abs(den)<.0000001)continue;
   const minX=Math.floor(Math.min(ax,bx,cx)),maxX=Math.ceil(Math.max(ax,bx,cx));
   const minY=Math.floor(Math.min(ay,by,cy)),maxY=Math.ceil(Math.max(ay,by,cy));
   for(let j=minY;j<=maxY;j++)for(let k=minX;k<=maxX;k++){
    const u=((by-cy)*(k-cx)+(cx-bx)*(j-cy))/den;
    const f=((cy-ay)*(k-cx)+(ax-cx)*(j-cy))/den;
    const l=1-u-f;
    if(u<-.00001||f<-.00001||l<-.00001)continue;
    const zz=p[a+2]*u+p[b+2]*f+p[d+2]*l,o=j*w+k;
    if(zz<z[o])continue;z[o]=zz;
    for(let e=0;e<3;e++)rgb[o*4+e]=c[a+e]*u+c[b+e]*f+c[d+e]*l;
    rgb[o*4+3]=255;
   }
  }
 });
 return {w,h,x:x/s,y:-y/s,rgb,s};
}
export function makeCanvas(result){
 let {w,h,rgb}=result;
 let c=document.createElement('canvas');c.width=w;c.height=h;
 c.getContext('2d').putImageData(new ImageData(rgb,w,h),0,0);return c;
}
