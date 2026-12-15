import {atScreen,limit as clamp,easing} from '../depth.js';
import {beginGrip as take} from '../close/touch.js';
import {point,attached,discard} from './structure.js';
import {body} from './mesh.js';
export {screen,pick,motion,relaxed,stream} from '../close/touch.js';
const {max,hypot,sin,cos,PI}=Math;
export function beginGrip(h,tool,cam){
 const a=take(h,tool,cam),p=h.p;
 if(p.kind==='flake'){
  const cell=p.table[a.index];
  a.distance=(tool===1?45:53)-10*cell.lip+9*cell.v;
  a.pull=p.mesh.userData.cells.map(i=>{
   const b=p.table[i];
   return Math.min(1,hypot((cell.u-b.u)*.85,(b.v-cell.v)*.92));
  });
 }else{
  a.distance=(tool===1?63:43)*(1-.23*p.loose);
  if(p.ready&&p.groups?.length>1){
   const cell=nearest(p,h.hit),selected=new Set(p.groups.find(ids=>ids.includes(cell)));
   a.moving=p.mesh.userData.cells.map(i=>selected.has(i));
  }
 }
 return a;
}
export function tension(a,cam){
 const {p,work:w}=a,film=p.kind==='flake';
 const resistance=film?.91:p.ready?.71:.25;
 const x=a.x+a.dx*resistance,y=a.y+a.dy*resistance;
 const delta=atScreen(cam,x,y,a.depth-w*(film?32:p.ready?24:6)).sub(a.hit);
 const pos=p.mesh.geometry.attributes.position,raw=pos.array;
 for(let j=0;j<pos.count;j++){
  const dist=film?a.pull[j%a.pull.length]:0;
  const peel=film?easing((w+.18-dist)/.38):0;
  const fixed=a.moving&&!a.moving[j%a.moving.length];
  const k=film?peel*(1-.56*dist):fixed?0:a.weight[j]*(p.ready?.52:1)+(p.ready?.48:0);
  const turn=film?9*sin(PI*clamp((w+.1-dist)/.54)):0;
  raw[3*j]=a.source[3*j]+delta.x*k;
  raw[3*j+1]=a.source[3*j+1]+delta.y*k;
  raw[3*j+2]=a.source[3*j+2]+delta.z*k+turn;
 }
 pos.needsUpdate=true;p.lift=(film?36:p.ready?26:5)*w;
 return {x,y};
}
// Support is a path to a surviving root. An island severed by a through-cut
// comes out with the bite. Other rooted pieces must be picked up separately.
function sweepLoose(p){
 const n=p.n,marks=new Uint8Array(n*n),groups=[];
 for(const i of p.indices){
  if(marks[i]||!p.h[i])continue;
  const ids=[i];marks[i]=1;let fixed=false,weight=0;
  for(let k=0;k<ids.length;k++){
   const j=ids[k],b=p.table[j];
   if(p.kind==='flake'?b.gap<1.7:b.r>.927)fixed=true;
   weight+=p.h[j];
   for(const adj of [j-1,j+1,j+n,j-n]){
    if(p.h[adj]&&!marks[adj]){marks[adj]=1;ids.push(adj)}
   }
  }
  groups.push({ids,fixed,weight});
 }
 groups.sort((a,b)=>b.weight-a.weight);
 p.groups=[];
 for(const g of groups){
  if(groups.length>1&&(!g.fixed||g.weight<p.start*.024)){
   for(const i of g.ids)p.h[i]=0;
  }else p.groups.push(g.ids);
 }
}
function nearest(p,hit,cells=p.indices){
 let best=-1,d=Infinity;
 for(const i of cells)if(p.h[i]){
  const r=point(p,i).distanceToSquared(hit);
  if(r<d){d=r;best=i}
 }
 return best;
}
function fracture(p,a,cam){
 const dir=atScreen(cam,a.x+a.dx,a.y+a.dy,a.depth).sub(a.hit);
 dir.z=0;dir.normalize();
 const radius=a.tool===1?22:28;
 const reach=a.tool===1?6:28;
 const power=a.tool===1?42:59;
 const before=p.h.slice();
 for(const i of p.indices){
  if(!p.h[i])continue;
  const d=point(p,i).sub(a.hit),along=clamp(d.dot(dir),0,reach);
  d.addScaledVector(dir,-along);
  // The direction of the tool and clearance of the cutting edge determine
  // which columns recede. Nearby points on the far surface remain protected.
  const r=hypot(d.x,d.y,d.z*.42);
  const edge=clamp(1-(r/radius)**2);
  if(edge>0){
   const slice=power*edge**.86*(1+.12*p.table[i].grain);
   p.h[i]=max(0,p.h[i]-slice);
   if(p.h[i]<4)p.h[i]=0;
  }
 }
 // Round the cutter imprint across its boundary. Smoothing the removal
 // fraction keeps thin rims from sticking out as long axial spikes.
 const n=p.n,delta=new Float32Array(n*n),next=new Float32Array(n*n);
 for(const i of p.indices)if(before[i])delta[i]=1-p.h[i]/before[i];
 const offsets=[-1,1,-n,n,n-1,1-n,n+1,-n-1];
 for(let k=0;k<4;k++){
  for(const i of p.indices){
   if(!before[i])continue;
   let sum=0,w=0;
   for(const offset of offsets){
    const j=i+offset;
    if(before[j]){sum+=delta[j];w++}
   }
   next[i]=w?.2*delta[i]+.8*sum/w:delta[i];
  }
  delta.set(next);
 }
 for(const i of p.indices){
  if(!before[i]||delta[i]<.003)continue;
  p.h[i]=before[i]*(1-clamp(delta[i]));
  if(p.h[i]<5)p.h[i]=0;
 }
}
export function extract(a,cam){
 const {p,tool,speed}=a,film=p.kind==='flake',pinch=tool===1;
 const old=p.h.slice(),mass=p.mass,wasReady=p.ready;
 const torn=film&&p.remaining>.87&&speed>(pinch?570:710);
 const forced=torn||(!film&&pinch&&!wasReady&&speed>540);
 if(torn){
  // Tear back to an existing free edge, keeping the other side attached.
  const b=p.table[a.index],reverse=b.u>.5;
  for(const i of p.indices){
   const {u,v}=p.table[i];
   if((reverse?1-u:u)<.48+.073*sin(15*v+p.phase)+.027*cos(38*v))p.h[i]=0;
  }
 }else if(!film&&p.ready&&p.groups?.length>1){
  const cell=nearest(p,a.hit);
  const piece=p.groups.find(ids=>ids.includes(cell));
  if(piece)for(const i of piece)p.h[i]=0;
 }else if(film||p.ready)p.h.fill(0);
 else fracture(p,a,cam);
 if(!film||torn)sweepLoose(p);
 p.mass=p.h.reduce((s,h)=>s+h,0);
 if(p.mass>=mass-.01){
  // A grazing ray may intersect the triangulated side of a deep excavation.
  // Remove a narrow bite of the closest real surface, never the entire plug.
  const best=nearest(p,a.hit);
  if(best>=0){
   const hit=point(p,best);
   for(const i of p.indices)if(p.h[i]&&point(p,i).distanceToSquared(hit)<17*17)p.h[i]=max(0,p.h[i]-29);
   sweepLoose(p);
   p.mass=p.h.reduce((s,h)=>s+h,0);
  }
 }
 if(p.mass<p.start*.045){p.mass=0;p.h.fill(0)}
 p.remaining=p.mass/p.start;p.gone=p.mass===0;
 if(!film){
  p.contact=attached(p);
  // Hollowing out a plug still held around its perimeter takes more work.
  const support=clamp((p.contact-.65)/.35);
  p.loose=clamp(max((1-p.contact)/.42,(1-p.remaining)/(.525+.215*support)));
  p.ready=p.loose>=.999;
 }
 const taken=body(p,old,p.h);
 discard(p.mesh);p.mesh=p.gone?null:body(p);
 const intact=p.gone&&film&&mass===p.start;
 return {mesh:taken,kind:p.kind,whole:p.gone,intact,ratio:(mass-p.mass)/p.start,forced,
  bonus:forced?-4:intact?4:p.gone?5:mass-p.mass>p.start*.015?2:0,loosened:!p.gone&&!film&&!wasReady&&p.ready};
}
