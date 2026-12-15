// Two different constructions in canal coordinates. A thin angular sleeve
// uses depth/azimuth, while the occlusive plug is sampled along the axis.
import {wall,axis,limit as clamp,easing,moveCamera,camera} from '../depth.js';
import {random} from '../cases.js';
import {CANAL} from '../close/deposits.js';
export {CANAL,discard,labels} from '../close/deposits.js';
const {cos,sin,PI,hypot,atan2,min,max,abs,exp,sqrt}=Math,TAU=2*PI;
const arc=(x,y)=>atan2(sin(x-y),cos(x-y));
function record(kind,n,id,phase){
 return {kind,n,id,phase,table:[],indices:[],h:new Float32Array(n*n),remaining:1,loose:0,lift:0,gone:false};
}
function seal(p){
 p.mass=0;
 for(let i=0;i<p.h.length;i++)if(p.h[i]>0){p.indices.push(i);p.mass+=p.h[i]}
 p.start=p.mass;p.original=p.h.slice();
 return p;
}
export function locus(a,s,r){
 const mid=axis(CANAL,s);
 return mid.lerp(wall(CANAL,s,a),r);
}
export function point(p,i,height=p.h[i]){
 const b=p.table[i];
 if(p.kind==='flake')return b.base.clone().addScaledVector(b.dir,b.gap+height);
 // Narrow rounded front and back shoulders transition into a wedged middle.
 // A cut in the face uncovers material further *inside* the same bent tube.
 const s=b.back-height;
 const lead=clamp((162-s)/48),tail=clamp((s-222)/44);
 const k=1-.054*lead**2-.081*tail**2;
 return locus(b.a,s,b.r*k);
}
function flank(a,t){
 return 169+10*sin(2*a+t)+6*cos(5*a-1.8*t)+4*sin(11*a+t)+2.6*sin(21*a)+1.65*cos(39*a-t);
}
function rear(a,t){
 return 286+23*sin(3*a-t)+11*cos(5*a+t)+8*sin(10*a-t)+4.2*cos(28*a+t);
}
// Angular boundaries are shared. At any axial fraction the next strip
// starts exactly on this one's moving seam, including the 2 PI seam.
export function sleeve(round){
 const rnd=random(74203+round*44159),phase=rnd()*TAU;
 const count=7+round%3,weights=Array.from({length:count},()=>.56+rnd()*.88);
 const sum=weights.reduce((a,b)=>a+b,0);
 const cuts=[phase];
 for(const w of weights)cuts.push(cuts.at(-1)+w*TAU/sum);
 const boundary=(a,v)=>a+.176*sin(5*v+.6*phase)+.149*v+.068*sin(3*a+v*8+phase)+.024*cos(21*v+6*a)+.011*cos(43*v+7*a);
 const list=[];
 for(let j=0;j<count;j++){
  const n=51,p=record('flake',n,j,rnd()*TAU);
  const span=cuts[j+1]-cuts[j],worn=.6+.47*rnd();
  p.sleevePhase=phase;p.s=221;p.rx=span*43;p.ry=46;
  const mid=boundary((cuts[j]+cuts[j+1])/2,.46);
  p.root=wall(CANAL,p.s,mid);
  p.center=locus(mid,p.s,.965);p.worth=span*88/TAU;
  for(let y=0;y<n;y++){
   const v=clamp((y-1)/(n-3)),a0=boundary(cuts[j],v),a1=boundary(cuts[j+1],v);
   for(let x=0;x<n;x++){
    const u=clamp((x-1)/(n-3));
    // Adjacent sheets meet along the same curved border with one raised edge.
    const a=a0+(a1-a0)*u;
    const k=p.phase,front=flank(a,phase),end=rear(a,phase);
    const s=front+(end-front)*v;
    const base=wall(CANAL,s,a),dir=axis(CANAL,s).sub(base).normalize();
    const b=sin(8*a+3*v+phase)+.56*sin(19*a-4*v);
    const grain=sin(43*a+v*12)*cos(s*.47+3*b)+.43*cos(92*a+11*v+phase);
    const lip=1-easing(v/(.23+.08*sin(7*a+phase)));
    const side=(1-easing(u/.17))*(.48+.38*sin(10*v+k));
    // Each lamella tapers into the substrate then curls up into a torn lip.
    const fold=2.47*v-.68*u+.23*sin(6*a+k)+.1*sin(17*a-2*v)+.046*cos(32*a+k);
    const wave=fold-Math.floor(fold);
    const lobe=clamp(.8+.31*cos(9*a-3*v+k)+.17*sin(21*a+2*v)+.11*grain);
    const ridge=lobe*easing(wave/.092)*(1-easing((wave-.092)/.27));
    const crease=clamp(1-abs(wave-.018)/.075)*lobe;
    const gap=.19+(8+2.8*b+1.9*cos(11*a+k))*lip*worn+7.3*side;
    const thick=(2.1+.79*sin(12*a+3*v)+.46*grain+6*ridge+1.6*side)*worn;
    const i=p.table.length;
    p.table.push({a,s,base,dir,gap,u,v,t:clamp(max(1-v,1-u,u)),grain,ridge,crease,side,lip,b});
    if(x&&x<n-1&&y&&y<n-1)p.h[i]=max(.6,thick);
   }
  }
  list.push(seal(p));
 }
 return list;
}
function channel(a,opening,phase){
 const w=arc(a,opening);
 const angle=w+.083*sin(6*w+.74*phase)+.044*cos(12*w+phase);
 const gap=exp(-((angle/.481)**2));
 return .998-gap*(.445+.048*cos(9*a+phase)+.033*sin(15*a-phase))-.011*(1+sin(5*a))*(.5+.5*sin(3*a+phase));
}
// Smooth seeded variation at several scales breaks up parallel ridges.
function mottling(rnd){
 const size=128,grid=Float32Array.from({length:size*size},()=>rnd()*2-1);
 return (x,y)=>{
  const i=Math.floor(x),j=Math.floor(y),sx=easing(x-i),sy=easing(y-j);
  const value=(u,v)=>grid[(u&127)+size*(v&127)];
  return (1-sy)*((1-sx)*value(i,j)+sx*value(i+1,j))+sy*((1-sx)*value(i,j+1)+sx*value(i+1,j+1));
 };
}
export function stopper(round){
 const rnd=random(4502+round*65099),phase=rnd()*TAU;
 const opening=round?rnd()*2.34+.37:.82;
 const n=119,p=record('plug',n,0,phase),noise=mottling(rnd);
 p.opening=opening;p.s=181;p.rx=68;p.ry=61;p.worth=88;
 p.center=axis(CANAL,p.s);p.root=wall(CANAL,p.s,opening+PI);
 p.seats=[];p.arcCount=96;p.load=new Float32Array(p.arcCount);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const u=(2*x/(n-1)-1)*1.04,v=(2*y/(n-1)-1)*1.04;
  const a=atan2(v,u),r=hypot(u,v),outer=channel(a,opening,phase),t=r/outer;
  const k=phase;
  const w=u+.085*cos(v*6+k)+.046*sin(9*u-3*v);
  const z=v+.12*sin(u*4+k)+.048*cos(v*8+u*3);
  const folds=sin(8*w+4*z+k)+.62*cos(10*z-7*w-k)+.32*sin(14*w+9*z);
  const swirl=9*z-4*w+3.1*sin(3*w+2*z+k)+.48*cos(10*z-k);
  const seam=exp(-10*abs(sin(swirl)));
  const fleck=noise(u*39,v*38);
  const grain=.56*noise(17*w,17*z)+.55*fleck+.28*noise(67*u,64*v);
  const lumps=noise(4*w,4*z);
  const broad=exp(-((u+.15)**2*4+(v+.12)**2*3.8));
  const rolled=1-sqrt(max(0,1-min(1,t)**3));
  const bed=clamp(.62-.94*v+.35*u);
  const front=143+20*bed-29*broad+10*rolled+5.4*folds+3.3*sin(swirl)+5.7*seam+1.95*grain+10*lumps;
  const back=244-21*rolled+6*cos(5*u+k)*sin(v*5)+3*folds;
  const i=p.table.length;
  p.table.push({a,r,u,v,t,back,grain,folds,seam,swirl,front,lumps,fleck});
  if(r>outer)continue;
  const edge=clamp((outer-r)/.026);
  p.h[i]=max(3,(back-front)*sqrt(edge));
  if(r>.94){
   const j=Math.floor((a+PI)/TAU*p.arcCount)%p.arcCount;
   p.load[j]+=p.h[i];p.seats.push({i,j});
  }
 }
 p.anchors=p.load.reduce((sum,w)=>sum+(w>0),0);
 return seal(p);
}
// Contact is local. Repeatedly scraping in a hole cannot weaken the
// opposite wall. Only the angular sectors actually touched lose their grip.
export function attached(p){
 const now=new Float32Array(p.arcCount);
 for(const {i,j} of p.seats)now[j]+=p.h[i];
 let sum=0;
 for(let i=0;i<now.length;i++)if(p.load[i])sum+=clamp((now[i]/p.load[i]-.28)/.72);
 return sum/p.anchors;
}
export function shadows(list){
 const result=[];
 for(const p of list){
  if(p.kind==='flake'){
   result.push(p);
   for(const f of [.12,.38,.63,.87]){
    const b=p.table[p.n*2+Math.round(f*p.n)];
    result.push({root:b.base,center:b.base,rx:13,ry:12,kind:'flake',
     get gone(){return p.gone},get lift(){return p.lift},get remaining(){return p.remaining}});
   }
   continue;
  }
  for(let j=0;j<24;j++){
   const a=TAU*j/24;
   if(channel(a,p.opening,p.phase)<.932)continue;
   const root=wall(CANAL,162+16*clamp(.62-sin(a)),a);
   const near=p.seats.filter(b=>abs(arc(p.table[b.i].a,a))<.215);
   const sum=near.reduce((n,b)=>n+p.original[b.i],0);
   if(!sum)continue;
   result.push({root,center:root,kind:'plug',rx:23,ry:21,
    get gone(){return p.gone},get lift(){return p.lift},
    get remaining(){return near.reduce((n,b)=>n+p.h[b.i],0)/sum}});
  }
 }
 return result;
}
function fallout(round,mode,phase){
 const rng=random(74379+round*5723);
 const eye=camera();moveCamera(eye,CANAL,0);
 const grains=[];
 // Crumbs rest on the floor just in front of the deposit. Do not seed the
 // middle of the tube, the wall behind the plug or outside the viewport.
 for(let i=0;i<500&&grains.length<(mode==='ring'?13:15);i++){
  const a=4.49+(rng()+rng()-1)*.82;
  const rad=1.22+rng()**1.72*2.85;
  const s=mode==='ring'?Math.min(157,flank(a,phase)-rad-1.5)-14*rng():137+15*rng();
  const pos=wall(CANAL,s,a);
  const dir=axis(CANAL,s).sub(pos).normalize();
  pos.addScaledVector(dir,rad*.32);
  const q=pos.clone().project(eye);
  if(hypot(q.x,q.y)>.938||grains.some(g=>pos.distanceTo(g.pos)<.94*(rad+g.rad)))continue;
  grains.push({pos,rad,angle:a,tone:rng(),s,mode,gone:false});
 }
 return grains;
}
export function layout(round=0,mode='ring'){
 const list=mode==='ring'?sleeve(round):[stopper(round)];
 return {list,grains:fallout(round,mode,list[0].sleevePhase)};
}
