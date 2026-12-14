// Contact points are kept in the deposit's local frame, so a dent stays
// where the tool touched it even after the viewer changes angle.
import * as T from './three.js';
import {atScreen,HALF} from './depth.js';
import {coloredMesh} from './models.js';
const {hypot,cos,sin,PI,max,min}=Math;
export function anchors(p,xyz,n){
 const count=p.joints??4;
 p.anchors=Array.from({length:count},(_,i)=>{
  const a=p.polar+i*2*PI/count,idx=n*20+Math.round((a/(2*PI)%1+1)*n)%n;
  return {point:new T.Vector3().fromArray(xyz,3*idx),open:false};
 });
}
export function screenJoints(p,cam){
 p.group.updateWorldMatrix(true,false);
 return p.anchors.map(j=>{
  const pos=p.group.localToWorld(j.point.clone()).project(cam);
  return {x:pos.x*HALF,y:-pos.y*HALF,j};
 });
}
export function contact(world,p,point,tool,bot){
 const joints=p.core?screenJoints(p,world.camera).filter(b=>!b.j.open):[];
 const at=bot&&joints.length?joints[0]:point||p;
 const x=at.x,y=at.y;
 const near=joints.find(b=>hypot(b.x-x,b.y-y)<(p.mode==='lesson'?27:21));
 const joint=tool===1?near?.j:null;
 const hit=bot?null:world.ray.intersectObject(p.group,true)[0];
 const local=joint?.point||p.group.worldToLocal(hit?.point.clone()||atScreen(world.camera,x,y,p.distance));
 return {x,y,local,joint};
}
export function cutMesh(p,local,wide,joint){
 const radius=(p.core?30:min(p.rx,p.ry)*.61)*(wide?1.37:1);
 const v=new T.Vector3(),dir=new T.Vector3(0,0,1).applyQuaternion(p.rotation.clone().invert());
 for(const mesh of p.group.children){
  mesh.updateMatrix();
  const inverse=mesh.matrix.clone().invert(),g=mesh.geometry;
  const a=g.attributes.position,pts=Array.from(a.array),rgb=Array.from(g.userData.rgb);
  for(let i=0;i<a.count;i++){
   v.fromBufferAttribute(a,i).applyMatrix4(mesh.matrix);
   const dx=v.x-local.x,dy=v.y-local.y,dz=v.z-local.z;
   const d=hypot(dx,dy,dz*.43)/(joint?24:radius);
   if(d>=1)continue;
   const u=(1-d*d)**2;
   if(joint){
    v.x*=1-.23*u;v.y*=1-.23*u;v.z+=u*10;
   }else if(p.core){
    // A shallow lip is left above the closed rear shell. Subsequent
    // passes widen the cut instead of inverting the back face.
    const depth=max(0,v.z+9);
    v.z-=min(depth*.81,(wide?33:24)*u);
    const edge=min(1,hypot(v.x,v.y)/p.radius);
    v.x*=1-.33*u*edge;v.y*=1-.33*u*edge;
   }else v.addScaledVector(dir,-u*p.depth*.42);
   v.applyMatrix4(inverse).toArray(pts,3*i);
   const glow=joint?[86,44,28]:[224-74*u,147-69*u,64-32*u];
   for(let c=0;c<3;c++)rgb[3*i+c]+= (glow[c]-rgb[3*i+c])*min(1,u*3);
  }
  const update=coloredMesh(pts,Array.from(g.index.array),rgb);
  mesh.geometry=update.geometry;update.material.dispose();g.dispose();
 }
}
export function cut(p,hit,amount,wide=false){
 const {joint,local}=hit;
 if(joint){
  joint.open=true;
  if(p.anchors.every(j=>j.open)){p.loose=true;p.intact=!p.chips}
 }else{
  p.chips=(p.chips||0)+1;
  if(p.remaining-amount<=.22)p.loose=true;
 }
 cutMesh(p,local,wide,joint);
 return joint?0:min(p.remaining-.1,amount);
}
// The same deterministic path is used for picking and rendering. Drift
// pauses as soon as the player establishes contact.
export function drift(p,t){
 const phase=p.seed%19+t*(p.mode==='roll'?1.8:1.16);
 const swing=sin(phase)*(p.mode==='gravity'?31:p.mode==='roll'?26:17);
 const r=max(1,hypot(p.x,p.y)),dx=-p.y/r,dy=p.x/r;
 return {x:p.x+dx*swing,y:p.y+dy*swing,turn:swing/55};
}
