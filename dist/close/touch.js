import * as T from '../three.js';
import {limit as clamp,atScreen} from '../depth.js';
import {body,discard,point} from './deposits.js';
const {min,max,exp,sqrt,hypot,abs}=Math;
const v=new T.Vector3();
export const sizeOf=m=>m.geometry.boundingSphere.radius;
export const screen=(point,cam)=>{
 const q=point.clone().project(cam);return {x:q.x*200,y:-q.y*200};
};
// Raycast the actual curved meshes, keeping the first unobstructed contact.
// Touch padding uses nearby rays, never a bounding circle through a solid.
export function pick(world,x,y,padding=10){
 const {camera,ray,targets,tunnel}=world;
 function at(xx,yy){
  ray.setFromCamera({x:xx/200,y:-yy/200},camera);
  const found=ray.intersectObjects(targets,false)[0];
  if(!found)return null;
  const limit=ray.intersectObject(tunnel.mesh,false)[0];
  if(limit&&limit.distance+1<found.distance)return null;
  const p=found.object.userData.body;
  return {p,hit:found.point,x:xx,y:yy,index:p.mesh.userData.cells[found.face.a%p.mesh.userData.cells.length]};
 }
 const hit=at(x,y);if(hit||!padding)return hit;
 for(const r of [padding*.54,padding])for(let i=0;i<8;i++){
  const h=at(x+r*Math.cos(i*.7854),y+r*Math.sin(i*.7854));
  if(h)return h;
 }
 return null;
}
export function beginGrip(h,tool,cam){
 const {p,hit,index}=h;
 const {kind}=p,lip=clamp((p.table[index].t-.39)*1.7);
 const depth=-hit.clone().applyMatrix4(cam.matrixWorldInverse).z;
 const length=kind==='plug'?tool===1?61:45:kind==='amber'?49:32;
 const distance=length*(1-.24*lip)*(1-.25*p.loose)*clamp(1.12-.001*(depth-175),.82,1.15);
 const m=p.mesh,arr=m.geometry.attributes.position.array,source=arr.slice(),weight=[];
 const span=kind==='plug'?26:kind==='amber'?33:38;
 for(let j=0;j<arr.length;j+=3){
  v.fromArray(arr,j).add(m.position);
  weight.push(exp(-v.distanceToSquared(hit)/(span*span)));
 }
 return {...h,tool,depth,source,weight,distance,lip,len:0,dx:0,dy:0,speed:0,travel:0,work:0};
}
export function motion(a,x,y,dt){
 const dx=x-a.x,dy=y-a.y,d=hypot(dx,dy);
 a.speed+=(max(0,d-a.len)/max(.008,dt)-a.speed)*(1-exp(-16*dt));
 a.travel+=hypot(dx-a.dx,dy-a.dy);
 a.dx=dx;a.dy=dy;a.len=d;
 a.work=clamp(d/a.distance);
 return a.work;
}
export function relaxed(a){
 const attr=a.p.mesh.geometry.attributes.position;
 attr.array.set(a.source);attr.needsUpdate=true;
 a.p.lift=0;
}
export function tension(a,cam){
 const {p,work:w}=a;
 const hard=p.kind==='plug',sheet=p.kind==='flake',pull=a.tool===1;
 const anchored=hard&&p.remaining>.56&&p.loose<.78;
 const fraction=anchored?.17:sheet?.91:pull?.74:.54;
 const x=a.x+a.dx*fraction,y=a.y+a.dy*fraction;
 const to=atScreen(cam,x,y,a.depth-(anchored?7:sheet?30:24)*w);
 const delta=to.clone().sub(a.hit);
 const attr=p.mesh.geometry.attributes.position,arr=attr.array;
 const f=anchored?.015:sheet?w*.48:w*.28;
 for(let j=0;j<arr.length;j+=3){
  const z=f+(1-f)*a.weight[j/3];
  arr[j]=a.source[j]+delta.x*z;arr[j+1]=a.source[j+1]+delta.y*z;arr[j+2]=a.source[j+2]+delta.z*z;
 }
 attr.needsUpdate=true;p.lift=(anchored?5:26)*w;
 return {x,y};
}
// Limit each bite by the cutting edge / jaw width, the path of the gesture
// across the local surface and the amount of solid below that surface.
export function extract(a,cam){
 const {p,tool,speed,hit,depth}=a;
 const hard=p.kind==='plug',sheet=p.kind==='flake',pinch=tool===1;
 const was=p.mass,old=p.h.slice(),bound=hard&&p.remaining>.56&&p.loose<.78;
 const rip=pinch&&speed>(sheet?515:630)&&p.remaining>.52;
 const partial=bound||rip||(p.kind==='amber'&&!pinch&&p.remaining>.68&&a.lip<.46);
 const before=p.remaining;
 let amount=0;
 if(partial){
  const dir=atScreen(cam,a.x+a.dx,a.y+a.dy,depth).sub(hit).normalize();
  const width=(pinch?hard?19:16:hard?22:20)*(1+.18*p.loose);
  for(const i of p.indices){
   if(p.h[i]<=0)continue;
   const q=point(p,i).sub(hit);
   const t=clamp(q.dot(dir),0,pinch?6:30);
   const dist=q.addScaledVector(dir,-t).length();
   if(dist>=width*1.38)continue;
   const factor=clamp(1-(dist/(width*1.38))**2);
   const bite=(hard?(pinch?26:36):36)*factor**1.28;
   const h=max(0,p.h[i]-bite);p.h[i]=h<.8?0:h;
   amount+=old[i]-p.h[i];
  }
  // A deep cut near the base weakens the joint more than shaving the crown.
  let base=0;
  for(const i of p.indices)if(p.h[i]>0)base++;
  p.loose=clamp(p.loose+(pinch?.081:.132)+(.79+.58*a.lip)*amount/was+(.14*(1-base/p.indices.length)));
 }
 if(!partial||(was-amount)/p.start<.12||amount<.001){
  amount=was;p.h.fill(0);p.gone=true;
 }
 p.mass=max(0,was-amount);p.remaining=p.mass/p.start;
 const cut=body(p,old,p.h);
 discard(p.mesh);p.mesh=p.gone?null:body(p);
 const intact=p.gone&&before>.998;
 const forced=rip||(pinch&&bound&&speed>510);
 const bonus=forced?-4:intact?5:p.gone?3:2;
 return {mesh:cut,kind:p.kind,whole:p.gone,intact,ratio:amount/p.start,forced,bonus,
  loosened:bound&&!p.gone&&(p.loose>=.78||p.remaining<=.56)};
}
// Vacuum travel takes place in world space and terminates at the nozzle.
// While unsupported the particles rotate into the stream at finite speed.
export function stream(q,dt,cam,tip,tool,blocked){
 if(q.gone)return false;
 if(!q.flight){
  if(!tip||blocked)return false;
  const s=screen(q.pos,cam),d=hypot(tip.x-s.x,tip.y-s.y);
  if(d>(tool===2?61:tool===0?28:15))return false;
  q.flight={t:0,src:q.pos.clone(),x:tip.x,y:tip.y,s,tool,d};
 }
 const f=q.flight;
 f.t+=dt/(.18+f.d*.0032);
 if(tip&&tool===f.tool){f.x=tip.x;f.y=tip.y}
 const u=clamp(f.t),l=u*u*(3-2*u),delta=f.tool===2?Math.sin(u*Math.PI)*.34:0;
 const x=f.s.x+(f.x-f.s.x)*l+(f.y-f.s.y)*delta;
 const y=f.s.y+(f.y-f.s.y)*l-(f.x-f.s.x)*delta;
 const z=-f.src.clone().applyMatrix4(cam.matrixWorldInverse).z;
 q.pos.copy(atScreen(cam,x,y,z-(z-105)*l));
 q.mesh.position.copy(q.pos);q.mesh.rotation.z+=dt*8;
 q.mesh.scale.setScalar(max(.03,1-.99*l*l*l));
 if(f.t>=1){q.gone=true;q.mesh.visible=false;return true}
 return false;
}
