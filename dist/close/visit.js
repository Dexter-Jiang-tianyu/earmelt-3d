import * as T from '../three.js';
import {moveCamera,atScreen,limit as clamp,easing} from '../depth.js';
import {layout,pebble,body,discard,CANAL} from './deposits.js';
import {pick,beginGrip,motion,tension,relaxed,extract,stream,screen} from './touch.js';
const {max,min,hypot,abs,sin,PI,exp}=Math;
const X=new T.Vector3(1,0,0);
const ids=[1,0,2];
export const stars=(done,comfort,whole)=>Number(done)*(1+Number(comfort>=90)+Number(whole>=2));
export class Visit{
 constructor(world,round,notify,lite=false){
  this.world=world;this.cam=world.camera;this.round=round;this.notify=notify;this.lite=lite;
  this.comfort=76;this.intact=0;this.collected=0;this.specks=0;this.version=0;
  this.tool=0;this.flight=null;this.action=null;this.view={x:0,y:0,z:0};this.zoom=0;
  const {list,grains}=layout(round);this.list=list;this.grains=grains;
  this.total=list.reduce((sum,p)=>sum+p.worth,12);
  for(const p of list){p.mesh=body(p);this.mount(p)}
  for(const q of grains){q.mesh=pebble(q);world.scene.add(q.mesh);q.mesh.userData.fixed=true}
  world.pieces=list;world.tunnel.contact(list);this.refresh();this.camera();
 }
 mount(p){p.mesh.userData.fixed=true;p.mesh.userData.body=p;this.world.scene.add(p.mesh)}
 refresh(){
  this.world.targets=this.list.filter(p=>!p.gone).map(p=>p.mesh);
  this.world.dirtyLight=true;this.version++;
  this.world.scene.updateMatrixWorld(true);
 }
 camera(){
  const {x,y,z}=this.view;
  moveCamera(this.cam,CANAL,z,x,y,z/100);
  this.world.depth=z;this.world.dirtyLight=true;
 }
 get fraction(){
  const left=this.list.reduce((n,p)=>n+p.worth*p.remaining,0)+12*(1-this.specks/this.grains.length);
  return clamp(1-left/this.total);
 }
 get clean(){return !this.world.targets.length&&this.specks===this.grains.length}
 get score(){return stars(this.clean,this.comfort,this.intact)}
 get busy(){return this.flight||this.action||this.particles||this.stabilize}
 press(pos,tool){
  this.resolve();this.tool=tool;
  const {x,y}=pos,hit=pick(this.world,x,y,tool===2?0:11);
  const near=this.grains.some(q=>{
   if(q.gone)return false;
   const c=screen(q.pos,this.cam);return hypot(c.x-x,c.y-y)<(tool===0?24:15);
  });
  const a=this.action={x,y,tool,age:0,at:pos,dist:0,look:{...this.view}};
  if(tool===2){a.vac=true;return}
  if(hit){
   Object.assign(a,beginGrip(hit,tool,this.cam));
   hit.p.mesh.userData.fixed=false;this.world.revision++;
   this.notify('touch',a);
  }else if(near)a.sweep=true;
  else a.pan=true;
 }
 move(pos,dt){
  const a=this.action;if(!a)return;
  a.at=pos;
  if(a.pan){
   this.view.x=clamp(a.look.x+(pos.x-a.x)/118,-.82,.82);
   this.view.y=clamp(a.look.y+(pos.y-a.y)/126,-.68,.68);
   this.stabilize=false;this.camera();return;
  }
  if(!a.p||a.taken)return;
  motion(a,pos.x,pos.y,dt);
  if(a.travel-a.dist>7){this.notify('rub',a);a.dist=a.travel}
  if(a.work>=1)this.lift(a);
 }
 lift(a){
  a.taken=true;this.world.strand.visible=false;
  const p=a.p,frag=extract(a,this.cam);
  if(p.mesh){p.lift=0;this.mount(p)}
  this.world.scene.add(frag.mesh);this.refresh();
  const start=screen(frag.mesh.position,this.cam);
  const offset={x:clamp(start.x-a.x,-26,26),y:clamp(start.y-a.y,-26,26)};
  this.flight={...frag,start,offset,depth:a.depth,tool:a.tool,age:0,leaving:0,
   point:{...a.at},returning:false};
  this.notify('lift',this.flight);
 }
 release(abort=false){
  const a=this.action;
  if(!a)return;
  if(a.p&&!a.taken){
   if(a.work>.68&&!abort)this.lift(a);
   else{
    relaxed(a);a.p.mesh.userData.fixed=true;this.refresh();
    if(!abort&&a.work>.12)this.notify('slip',a);
   }
  }
  if(this.flight){this.flight.returning=true;this.flight.point={...a.at}}
  this.action=null;
  this.world.strand.visible=false;
  if(a.pan&&hypot(a.at.x-a.x,a.at.y-a.y)<4)this.stabilize=true;
 }
 change(delta){
  const was=this.comfort;this.comfort=clamp(was+delta,0,100);return this.comfort-was;
 }
 resolve(){
  const b=this.flight;if(!b)return;
  this.flight=null;
  this.collected++;if(b.intact)this.intact++;
  b.gain=this.change(b.bonus);
  this.notify('collect',b);discard(b.mesh);
  if(b.whole){
   const close=this.list.some(p=>!p.gone&&p.s<250);
   this.zoom=close?0:this.specks<this.grains.length?19:40;this.stabilize=true;
  }
  if(!this.world.targets.length){this.zoom=0;this.stabilize=true}
 }
 fly(dt){
  const b=this.flight,cam=this.cam;
  b.age+=dt;
  if(b.returning)b.leaving+=dt;
  else if(this.action)b.point={...this.action.at};
  const u=easing(b.age/(this.lite?.05:.19)),k=easing(b.leaving/(this.lite?.16:.53));
  const pos={
   x:b.point.x+(295-b.point.x)*k,
   y:b.point.y+(184-b.point.y)*k-28*sin(k*PI)
  };
  const x=b.start.x+(pos.x+b.offset.x-b.start.x)*u;
  const y=b.start.y+(pos.y+b.offset.y-b.start.y)*u;
  const d=max(83,b.depth-(b.depth-145)*u-46*k);
  const m=b.mesh;
  m.position.copy(atScreen(cam,x,y,d));
  // Let a shaving curl into the spoon rather than filling the view.
  const roll=clamp(1-b.ratio)*u;
  m.scale.setScalar((d/b.depth)**.92*(1-.21*roll));
  m.rotation.set(.22*u+.23*k,-.19*u-.3*k,.08*u+.13*k);
  if(k>=1){this.resolve();return null}
  return pos;
 }
 advance(dt,tip){
  const a=this.action;
  if(a)a.age+=dt;
  let pos=tip;
  if(!a&&!this.flight&&this.stabilize){
   const v=this.view,t=this.lite?1:1-exp(-6*dt);
   v.x*=1-t;v.y*=1-t;v.z+=(this.zoom-v.z)*t;
   if(abs(v.x)+abs(v.y)+abs(this.zoom-v.z)<.004){
    v.x=v.y=0;v.z=this.zoom;this.stabilize=false;
   }
   this.camera();
  }
  if(a?.p&&!a.taken){
   pos=tension(a,this.cam);
   if(a.p.kind==='amber'&&a.work>.18){
    const h=this.world.strand;h.visible=true;
    const to=atScreen(this.cam,pos.x,pos.y,a.depth-24*a.work).sub(a.hit);
    h.position.copy(a.hit);h.quaternion.setFromUnitVectors(X,to.clone().normalize());
    h.scale.set(to.length()/100,1.45-a.work,.96);
   }
  }
  if(this.flight)pos=this.fly(dt)||tip;
  let moving=false,n=0,able=a&&(a.vac||a.sweep);
  if(able||this.particles){
   let blocked=null;
   if(able)blocked=pick(this.world,tip.x,tip.y,0);
   let seen=false;
   for(const q of this.grains){
    if(q.gone)continue;
    if(!q.flight&&able){
     const s=screen(q.pos,this.cam);
     if(hypot(s.x-tip.x,s.y-tip.y)>(a.vac?62:a.sweep?32:18))continue;
     // Occlusion is tested once as a grain enters the stream.
     if(this.world.targets.length){
      const obstacle=pick(this.world,s.x,s.y,0);
      if(obstacle&&obstacle.hit.distanceTo(this.cam.position)+q.rad<q.pos.distanceTo(this.cam.position))continue;
     }
    }else if(!q.flight)continue;
    if(stream(q,dt,this.cam,able?tip:null,this.tool,false)){
     n++;this.specks++;this.version++;
    }else if(q.flight) {moving=true;seen=true}
    if(q.flight&&q.mesh.userData.fixed){q.mesh.userData.fixed=false;this.world.revision++}
   }
   if(n){this.notify('suck',{n,tip});this.world.revision++}
   if(a?.vac){
    if(n||seen)a.wait=0;
    else if(blocked&&!a.warn&&(a.wait=(a.wait||0)+dt)>1.1){
     a.warn=true;this.notify('strain',{gain:this.change(-3)});
    }else if(!blocked)a.wait=0;
   }
  }
  this.particles=moving;
  return pos;
 }
 draw(pos,hide=false){
  const w=this.world,a=this.action,b=this.flight;
  const angle=clamp(.53-pos.y*.00135,.29,.91);
  const beneath=b&&this.tool===0?{p:{group:b.mesh},flying:true}:null;
  w.setTool(ids[this.tool],pos.x,pos.y,angle,(a?.p||b?.tool===1)?.97:0,!hide&&!a?.pan,beneath);
  const t=w.tools[ids[this.tool]];
  t.scale.multiplyScalar((a||b?.tool!=null)?.71:.83);
  if((a?.p&&this.tool===1)||b?.tool===1)t.children[0].position.z=-36;
  w.draw();
 }
 dispose(){
  this.world.strand.visible=false;
  if(this.flight)discard(this.flight.mesh);
  for(const q of this.grains)discard(q.mesh);
  for(const p of this.list)if(p.mesh)discard(p.mesh);
 }
}
