import {currentLayer,layerOf} from './challenge.js';
import * as T from './three.js';
import {buildTool,buildStrand} from './models.js';
import {makeMaterial} from './materials.js';
import {lining} from './canal.js';
import {camera,distribution,moveCamera,project,atScreen,limit,easing,HALF,STEP} from './depth.js';
import {Software} from './software.js';

const {sin,cos,min,max,hypot}=Math;
const X=new T.Vector3(1,0,0),Z=new T.Vector3(0,0,1);
const dimension=p=>max(p.px,p.py);

export class World{
 constructor(canvas){
  this.canvas=canvas;
  this.scene=new T.Scene();this.scene.background=new T.Color(0x30111e);
  this.camera=camera();this.depth=0;this.revision=0;
  this.ray=new T.Raycaster();
  let gl=null;
  try{
   gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'low-power'});
   if(gl)this.renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true});
  }catch{}
  if(this.renderer)canvas.addEventListener('webglcontextlost',()=>{if(this.renderer&&this.view){this.optimize();this.draw()}});
  if(!this.renderer){
   if(gl){const c=canvas.cloneNode();canvas.replaceWith(c);this.canvas=c}
   this.fallback=new Software(this.canvas);
  }
  this.strand=buildStrand();this.scene.add(this.strand);this.strand.visible=false;
  this.tools=Array.from({length:6},(_,i)=>buildTool(i%3,i>=3));
  this.tools.forEach(t=>this.scene.add(t));
  this.pieces=[];this.dirtyLight=true;
 }
 async init(){await this.skin(1)}
 async skin(i){
  if(this.canal===i)return;
  const tunnel=lining(i,!this.renderer);
  if(this.tunnel){
   this.scene.remove(this.tunnel.mesh);this.tunnel.dispose();
  }
  this.canal=i;this.tunnel=tunnel;
  tunnel.mesh.traverse(m=>{m.userData.fixed=true});
  this.scene.add(tunnel.mesh);
  document.getElementById('outerEar').src='./canal'+i+'.webp';
  this.dirtyLight=true;
 }
 resize(v){
  this.view=v;
  const {w,h,dpr}=v;
  if(this.renderer){this.renderer.setPixelRatio(dpr);this.renderer.setSize(w,h,false)}
  else this.fallback.resize(w*dpr);
 }
 optimize(){
  if(!this.renderer)return;
  const replacement=this.canvas.cloneNode();
  this.renderer.dispose();this.renderer=null;this.canvas.replaceWith(replacement);
  this.canvas=replacement;this.fallback=new Software(this.canvas);this.resize(this.view);
  // Match the reduced lining used on devices that start without WebGL.
  // Preserve every target, camera transform and gesture during the switch.
  const old=this.tunnel;
  if(old){
   this.scene.remove(old.mesh);old.dispose();
   this.tunnel=lining(this.canal,true);
   this.tunnel.mesh.traverse(m=>{m.userData.fixed=true});
   this.tunnel.contact(this.pieces);this.scene.add(this.tunnel.mesh);
   this.dirtyLight=true;
  }
 }
 frame(level,dx=0,dy=0,focus=0,shiftX=0,shiftY=0){
  this.depth=level*STEP;
  moveCamera(this.camera,this.canal,this.depth,dx,dy,focus,shiftX,shiftY);
  for(const p of this.pieces){
   if(p.gone)continue;
   project(p,this.camera);
   const dist=p.s-this.depth;
   // Only reveal the next bend as the lens approaches it.
   p.group.visible=dist<360&&(p.stratum?currentLayer(this.pieces,p.zone)===p.layer:p.layer!==2||currentLayer(this.pieces,p.zone)===2);
   const dim=1-.65*easing((dist-250)/110);
   for(const m of p.group.children){
    m.material.color.setScalar(dim**2.13);m.userData.dim=dim;
   }
  }
  this.dirtyLight=true;
 }
 rebuild(round,id=0,custom=null,level=-1){
  for(const p of this.pieces){
   this.scene.remove(p.group);
   p.group.traverse(m=>{if(m.geometry){m.geometry.dispose();m.material.dispose()}});
  }
  this.pieces=distribution(id,round,custom,level);
  for(const p of this.pieces){
   p.group=makeMaterial(p);
   this.freeze(p,true);
   this.scene.add(p.group);
   p.group.position.copy(p.center);p.group.quaternion.copy(p.rotation);p.lift=0;
  }
  this.tunnel.contact(this.pieces);this.frame(0);
  return this.pieces;
 }
 freeze(p,fixed){
  for(const m of p.group.children)m.userData.fixed=fixed;
  this.revision++;
 }
 pose(p,x,y,lift,size,turn,stretch=0){
  const g=p.group,c=this.camera;
  const d=max(28,p.distance-lift*.76);
  g.position.copy(atScreen(c,x,y,d));
  const t=limit(lift/66);
  g.quaternion.copy(p.rotation);
  const towards=c.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(Z,-p.a));
  g.quaternion.slerp(towards,t*.82);
  g.rotateZ(-turn);g.rotateX(.30*sin(turn)*t);
  const sc=size*(p.wear||1)*(d/p.distance)**.62;
  g.scale.set(sc*(1+stretch),sc*(1-stretch*.7),sc);
  if(min(p.lift,lift)<55&&(!this.fallback||Math.floor(lift/13)!==Math.floor(p.lift/13)))this.dirtyLight=true;
  p.lift=lift;
 }
 pull(p,x,y,f){
  const h=this.strand;
  h.visible=f>.07&&f<.999;
  const start=p.center.clone().lerp(p.root,.25);
  const end=atScreen(this.camera,x,y,p.distance-33*f);
  const delta=end.sub(start),length=delta.length();
  h.position.copy(start);h.quaternion.setFromUnitVectors(X,delta.normalize());
  h.scale.set(length/100,1.05-f*.64,1);
 }
 pick(x,y,r,tool,zone,checkWall=true){
  const pos=new T.Vector2(x/HALF,-y/HALF);
  this.scene.updateMatrixWorld(true);
  this.ray.setFromCamera(pos,this.camera);
  let best=null,score=Infinity,direct=null,distance=Infinity,behind=null;
  const layer=currentLayer(this.pieces,zone);
  for(const item of this.pieces){
   if(item.gone||!item.group.visible||item.distance<1)continue;
   const dx=x-item.x,dy=y-item.y,t=hypot(dx,dy);
   if(t>dimension(item)*1.5+r)continue;
   if(item.zone===zone&&layerOf(item)>layer){
    if(item.core&&t<dimension(item)*1.15)behind=item;
    continue;
   }
   const hit=this.ray.intersectObject(item.group,true)[0];
   if(hit&&hit.distance<distance){direct=item;distance=hit.distance}
   if(item.zone!==zone)continue;
   const a=cos(item.a),b=sin(item.a);
   const v=hypot((a*dx+b*dy)/(item.px+r),(b*dx-a*dy)/(item.py+r));
   const val=v;
   if(v<1&&val<score){best=item;score=val}
  }
  // A bend can obscure a far target. Never allow a selection through
  // the wall, including in the small touch padding around a fragment.
  if(checkWall&&(best||direct)&&this.tunnel){
   const surface=this.ray.intersectObject(this.tunnel.mesh,false)[0];
   if(surface){
    const wallDistance=surface.distance;
    if(direct&&distance>wallDistance+1)direct=null;
    if(best&&best.center.distanceTo(this.camera.position)>wallDistance+best.ry*.65)best=null;
   }
  }
  if(direct?.zone===zone)return direct;
  return best||direct||behind;
 }
 setTool(id,x,y,angle,grip,visible=true,held=null,pro=false){
  const index=id+(pro?3:0);
  this.tools.forEach((m,i)=>m.visible=visible&&i===index);
  if(!visible)return;
  const t=this.tools[index],cam=this.camera;
  const point=held?.p.group.position;
  let z=point? -point.clone().applyMatrix4(cam.matrixWorldInverse).z:101;
  if(held&&!held.flying&&id!==1)z-=min(19,z*.18);
  if(held&&id===1)z+=8;
  if(held?.cut)z-=held.p.core?58:29;
  const d=max(22,z),q=d/(cam.projectionMatrix.elements[5]*HALF);
  const ofs=id===1?12:id===0?4:0;
  t.position.copy(atScreen(cam,x-ofs*cos(angle),y-ofs*sin(angle),d));
  t.quaternion.copy(cam.quaternion);
  t.rotateZ(-angle);t.rotateY(-.88);
  t.scale.set(q*1.1,q*.95,q*.95);t.userData.close?.(grip);
  if(id===0)t.children[0].position.z=held?-grip*40:0;
 }
 draw(){
  if(this.dirtyLight){
   this.tunnel.illuminate(this.camera,this.depth);
   this.revision++;this.dirtyLight=false;
  }
  if(this.renderer)this.renderer.render(this.scene,this.camera);
  else this.fallback.render(this.scene,this.camera,this.revision);
 }
}
