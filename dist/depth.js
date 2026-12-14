import {levels,materialAt,applyLevel} from './campaign.js';
import {PACKED,markChallenges} from './challenge.js';
import * as T from './three.js';
import {cases,random} from './cases.js';

const {sin,cos,PI,hypot,min,max,exp}=Math, tau=2*PI;
export const limit=(x,lo=0,hi=1)=>max(lo,min(x,hi));
export const easing=t=>limit(t)**2*(3-2*limit(t));
export const HALF=200, STEP=213, END=895;
export const zones=['入口','中段','深处'];
const profiles=[
 // semi axes, rotation, lateral bend and phase
 [99,94,.16,22,.52],[85,106,-.48,32,1.17],[91,87,.14,20,1.89],[80,101,.39,35,-.59]
];
export function axis(c,s){
 const [,,,bend,k]=profiles[c-1];
 return new T.Vector3(bend*sin(s*.0092+k)+6.5*sin(.017*s+.3*k),
  (.47*bend+3)*cos(s*.012+k*1.51)+5*sin(s*.027+k),-s);
}
// A single surface, parameterized by axial depth and angle. The same function
// locates the roots of hairs, wall shadows, and the contact patch of a piece.
export function wall(c,s,a){
 const [w,h,roll,,k]=profiles[c-1],t=s*.01;
 const angle=roll+.17*cos(t*1.42+k);
 const u=a-angle,ca=cos(angle),sa=sin(angle);
 const fold=sin(2.4*t+1.18*cos(a*2+1.55*t)+1.8*sin(a-.77*t)+k);
 const dimple=sin(4.9*t+.91*sin(3*a+2*t)+cos(2*a+k));
 const arch=cos(a*3+.91*sin(t*2.8)+k+1.06*t);
 let r=1+.059*arch+.04*sin(2*a-2.24*t+k)+.032*sin(a*5-t*1.23)+
  .056*fold+.018*dimple+.013*cos(8*a+2.6*t+sin(a*4-1.4*t))+.012*sin(12.6*t+cos(5*a-t)*1.54);
 if(c===3)r+=.032*sin(4*a-3*t+k)+.014*sin(6*a+t*6);
 if(c===4)r-=.082*cos(2.9*t+k);
 r*=1+.16*(1-easing((s-6)/85))-.048*easing((s-145)/580);
 r*=Math.sqrt(1-limit((s-END+92)/92)**2);
 const x=w*r*cos(u),y=h*r*sin(u);
 return axis(c,s).add(new T.Vector3(ca*x-sa*y,sa*x+ca*y,0));
}
export function moveCamera(cam,c,s,dx=0,dy=0,focus=0,shiftX=0,shiftY=0){
 const from=axis(c,s),to=axis(c,s+187);
 // Translate the entrance pupil as well as rotating it. A side look reveals
 // the far side of bends and moves near and far debris by different amounts.
 from.x+=dx*29+shiftX;from.y-=dy*26+shiftY;
 to.x+=shiftX-dx*19;to.y+=dy*17-shiftY;
 cam.position.copy(from);cam.lookAt(to);
 cam.fov=68-focus*4.6;cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
}
export const camera=()=>new T.PerspectiveCamera(68,1,3,1400);
const templates=[
 ['amber','flake','grit','plug','lint','wet','wet','amber','flake'],
 Array(12).fill('flake'),Array(9).fill('wet'),Array(9).fill('amber'),
 ['plug','grit','flake','plug','flake','grit','plug','grit','flake'],
 ['lint','grit','lint','grit','lint','grit','lint','grit','grit']
];
// Sample the wall in tube coordinates. Recesses trap material and loose
// particles settle downhill. Each patch has a shared source, flow and mass.
const widths={amber:[39,34],flake:[45,29],grit:[34,26],wet:[44,32],lint:[39,20],plug:[46,42]};
const weight={wet:1.1,grit:1.3,amber:.68,plug:.36,flake:.12,lint:.18};
const radiusAt=(c,s,a)=>wall(c,s,a).distanceTo(axis(c,s));
function pocket(c,s,a,r){
 const surround=(radiusAt(c,s+24,a)+radiusAt(c,s-24,a)+radiusAt(c,s,a-.28)+radiusAt(c,s,a+.28))/4;
 return limit((r-surround)/9,-1,1);
}
function exposed(c,eye,pos){
 // Reject sites hidden behind a nearer fold, even in the narrow profile.
 for(let t=.62;t<.999;t+=.033){
  const at=eye.clone().lerp(pos,t),s=-at.z;
  const off=at.sub(axis(c,s)),a=Math.atan2(off.y,off.x);
  const [w,h,roll,,phase]=profiles[c-1],tilt=roll+.17*cos(.0142*s+phase);
  const param=tilt+Math.atan2(sin(a-tilt)/h,cos(a-tilt)/w);
  if(radiusAt(c,s,param)<off.length()+.9)return false;
 }
 return true;
}
// A cross-section-spanning plug and two physically separated groups at
// each bend. Front deposits brace the core. Only its removal opens the back.
function packed(c,round,level){
 const rng=random(392072+round*83611),list=[],cam=camera();
 const fronts=[['amber','flake','wet','grit'],['lint','flake','amber','wet','grit'],['flake','amber','wet','lint','grit','amber']];
 const tails=[['lint',level?.id===0?'plug':'grit'],['wet','amber'],['plug','flake']];
 for(let zone=0;zone<3;zone++){
  const offset=zone*STEP;
  moveCamera(cam,c,offset);
  function edge(kind,polar,z,layer,scale,fragile){
   let best,bestScore=-Infinity;
   const angleNoise=rng()-.5,elongation=.90+.22*rng();
   for(let j=0;j<32;j++){
    const a=polar+(rng()-.5)*.29;
    const s=offset+limit(z+(rng()-.5)*20,151,266);
    const root=wall(c,s,a),radial=root.clone().sub(axis(c,s)),radius=radial.length();
    radial.normalize();
    const angle=Math.atan2(radial.y,radial.x);
    const tilt=angleNoise*.65+.19*sin(a*3+.04*s);
    const rotation=new T.Quaternion().setFromEuler(new T.Euler(-PI/2,0,angle+PI*.5,'ZXY'));
    rotation.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),tilt));
    const recess=pocket(c,s,a,radius);
    const rx=widths[kind][0]*scale*elongation*limit(radius/99,.82,1.08);
    const ry=widths[kind][1]*scale*(layer===0?.9:1.03)/elongation;
    const depth=limit(({wet:.52,amber:.7,grit:.34,flake:.4,lint:.53,plug:.76})[kind]*min(rx,ry)*(1+.14*recess),9,radius*.43);
    const center=root.clone().addScaledVector(radial,-depth);
    const p=project({zone,s,canal:c,polar:a,angle,root,center,rotation,kind,rx,ry,big:false,idx:list.length,layer,fragile,
     gone:false,loose:false,depth,radius,tilt,flow:-cos(angle),recess,remaining:1},cam);
    const d=hypot(p.x,p.y);
    let score=1.2*recess-.03*Math.abs(s-offset-z)-.04*Math.abs(d-(layer?102:137))-.9*max(0,d-156);
    for(const q of list){
     if(q.zone!==zone||q.layer!==layer)continue;
     score-=1.35*max(0,78-hypot(q.x-p.x,q.y-p.y));
    }
    if(!exposed(c,cam.position,center))score-=85;
    if(score>bestScore){bestScore=score;best=p}
   }
   best.seed=Math.floor(rng()*2147483646);list.push(best);
  }
  const first=3.9+(rng()-.5)*.8;
  const group=fronts[zone],count=group.length;
  for(let i=0;i<count;i++){
   const kind=group[i];
   const a=first+tau*i/count+.09*sin(i*3+zone);
   const size=(1.37-.06*zone)*(.95+.14*rng());
   const touchy=i===1||zone===2&&i===3;
   edge(kind,a,163+7*sin(i+zone),0,size,touchy);
  }
  const s=offset+204,center=axis(c,s);
  const polar=first+.46,root=wall(c,s,polar);
  const r=center.distanceTo(root);
  list.push({zone,s,canal:c,polar,angle:polar,root,center,rotation:new T.Quaternion(),
   kind:'plug',rx:r*.79,ry:r*.75,big:true,core:true,layer:1,sealed:true,idx:list.length,
   seed:Math.floor(rng()*2147483646),gone:false,loose:false,remaining:1,depth:r*.9,radius:r});
  project(list[list.length-1],cam);
  tails[zone].forEach((kind,i)=>edge(kind,first+.68+i*(1.03+rng()*.53),251+i*5,2,1.03,false));
 }
 return list;
}

export function distribution(id,round=0,custom=null,levelId=-1){
 const level=levels[levelId];
 const spec=custom||cases[id],c=spec.canal;
 if(!custom&&id===PACKED)return applyLevel(markChallenges(packed(c,round,level)),level);
 const rng=random(786453+c*1823+round*14957+id*1675),rand=()=>rng()-.5;
 const many=!level&&spec.types.length===1&&spec.types[0]==='flake',n=many?4:3;
 const shuffle=a=>{
  for(let i=a.length-1;i>0;--i){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a;
 };
 let list=custom?[]:templates[id].slice();
 if(custom){
  list=[];while(list.length<n*3)list.push(...shuffle(spec.types.slice()));
 }else if(round&&id===0){
  // Keep chips with a parent deposit instead of scattering single specks.
  list=shuffle([['amber','grit','flake'],['plug','lint','wet'],['wet','amber','flake']]).flat();
 }else if(id===0)list.splice(1,2,'grit','flake');
 const out=[],cam=camera();
 for(let zone=0;zone<3;zone++){
  const offset=zone*STEP;
  moveCamera(cam,c,offset);
  const source=(id===0&&!custom&&!round?[3.92,5.68,4.48][zone]:
    1.5*PI+rand()*(spec.types.every(k=>weight[k]<.4)?5.55:3.26));
  const mass=.86+rng()*.33,dir=cos(source)<0?1:-1;
  const slope=rand()*.75;
  const patch=[];
  for(let i=0;i<n;i++){
   const idx=zone*n+i,kind=materialAt(level,zone,i)||list[idx],big=kind==='plug'&&i===0&&(id===4||custom&&!spec.types.some(k=>k!=='plug'));
   const [w,h]=widths[kind],seed=Math.floor(rng()*2147483646);
   const primary=i===0,tail=i%2===1,flow=tail?dir:-dir;
   const parent=patch[i===3?1:0];
   const lobe=primary?source:parent.polar+flow*(parent.rx+w*.75)/parent.radius;
   const theme=level?.mode;
   const scale=({micro:.64,elastic:primary?1.27:1,knots:1.14,stack:1.17,brittle:primary?1.28:.82,sand:.86,roll:.82,narrow:.87})[theme]??1;
   const size=scale*mass*(primary?1.04:tail?.72:.83)*(.91+.18*rng())*(many?.89:1);
   const aspect=theme==='roll'&&kind==='amber'?.9:theme==='knots'?1.39:level?.id>0?.67+.77*rng():.78+.47*rng();
   let best,merit=-Infinity;
   for(let j=0;j<64;j++){
    const angleRange=primary?.58:j<38?.58:2.65;
    const a=lobe+rand()*angleRange;
    const z=theme==='blind'&&tail?243:limit(primary?195+rand()*36:(parent.s-offset)+slope*(a-parent.polar)*44+rand()*78,171,248);
    const s=z+offset,root=wall(c,s,a),radial=root.clone().sub(axis(c,s)),radius=radial.length();
    radial.normalize();
    const recess=pocket(c,s,a,radius);
    // The same volume spreads wider in shallow hollows, bulks up at a bend,
    // and tapers where a neighbouring deposit has taken up the space.
    const span=size*limit(radius/92,.8,1.09),thick=1+.18*recess;
    let rx=big?radius*.81:w*span*aspect/Math.sqrt(thick);
    let ry=big?radius*.63:h*span/Math.sqrt(aspect);
    let clearance=1;
    for(const q of patch){
     const arc=Math.abs(Math.atan2(sin(a-q.polar),cos(a-q.polar)))*(radius+q.radius)/2;
     const d=hypot(arc/(rx+q.rx),(s-q.s)/(ry+q.ry));
     clearance=min(clearance,d);
    }
    rx*=limit(clearance,.72,1);
    ry*=1+.24*(1-clearance);
    const depth=big?radius*.49:limit(({wet:.36,amber:.53,grit:.21,flake:.30,lint:.44,plug:.7})[kind]*min(rx,ry)*thick,6.8,radius*.42);
    const center=root.clone().addScaledVector(radial,-depth);
    const angle=Math.atan2(radial.y,radial.x);
    const tilt=slope+.19*sin(s*.04+a*3);
    const rotation=new T.Quaternion().setFromEuler(new T.Euler(-PI/2,0,angle+PI*.5,'ZXY'));
    rotation.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),tilt));
    const p=project({zone,s,canal:c,polar:a,angle,root,center,rotation,kind,rx,ry,big,idx,priority:idx,
     gone:false,loose:false,seed,depth,radius,tilt,flow:-cos(angle),recess,remaining:1},cam);
    const d=hypot(p.x,p.y);
    let score=(theme==='blind'&&tail?.10*d:0)+.87*recess-weight[kind]*sin(angle)+.21*rng()-Math.abs(a-lobe)*1.75-
     .012*Math.abs(z-(primary?193:212))-max(0,d-148)*.13-36*max(0,.953-clearance);
    for(const q of patch){
     const ds=hypot(q.x-p.x,q.y-p.y);
     score-=max(0,(q.px+p.px)*.91-ds)*.16+max(0,42-ds)*.53;
    }
    if(d>173)score-=500+d;
    if(score>merit&&!exposed(c,cam.position,center))score-=86;
    if(score>merit){best=p;merit=score}
   }
   patch.push(best);out.push(best);
  }
 }
 return applyLevel(markChallenges(out),level);
}
export function project(p,cam){
 const v=p.center.clone().applyMatrix4(cam.matrixWorldInverse);
 p.distance=-v.z;
 v.applyMatrix4(cam.projectionMatrix);
 p.x=HALF*v.x;p.y=-HALF*v.y;
 const k=HALF*cam.projectionMatrix.elements[5]/p.distance;
 p.px=p.rx*k;p.py=p.ry*k;
 // Project the real local tangent, including the user's viewing angle.
 v.set(1,0,0).applyQuaternion(p.rotation).add(p.center).project(cam);
 p.a=Math.atan2(-v.y*HALF-p.y,v.x*HALF-p.x);
 return p;
}
export function atScreen(cam,x,y,d){
 const q=d/(cam.projectionMatrix.elements[5]*HALF);
 return new T.Vector3(x*q,-y*q,-d).applyMatrix4(cam.matrixWorld);
}

// Transform every vertex in the local tangent plane to the same curved
// surface used by the lining. A droplet's downhill tail, a sheet's lifted rim
// and the underside of a core all follow the local bend.
export function drape(group,p){
 if(!p.center)return;
 const {canal:c,polar:a,radius:r,depth:h,kind,tilt}=p;
 const cs=cos(tilt),sn=sin(tilt),v=new T.Vector3();
 const toWorld=new T.Matrix4().makeRotationFromQuaternion(p.rotation).setPosition(p.center);
 for(const [j,m] of group.children.entries()){
  m.updateMatrix();
  const back=toWorld.clone().multiply(m.matrix).invert(),pos=m.geometry.attributes.position;
  for(let i=0;i<pos.count;i++){
   v.fromBufferAttribute(pos,i).applyMatrix4(m.matrix);
   const x=v.x*cs-v.y*sn,y=v.x*sn+v.y*cs;
   const axial=p.s+y;
   const tang=a+x/r;
   const target=wall(c,axial,tang),inward=axis(c,axial).sub(target).normalize();
   let gap;
   if(kind==='grit')gap=.65+v.z*.84;
   else if(kind==='flake')gap=1.25+v.z*.69+.08*(p.ry-y);
   else if(kind==='lint')gap=2+v.z*.86;
   else if(j===0){
    const z=v.z/min(p.rx,p.ry);
    gap=.85+h*(kind==='plug'?2.12:kind==='wet'?2.25:1.9)*z;
   }else gap=.85+v.z;
   target.addScaledVector(inward,max(.15,gap));
   v.copy(target).applyMatrix4(back);
   pos.setXYZ(i,v.x,v.y,v.z);
  }
  pos.needsUpdate=true;m.geometry.computeVertexNormals();
 }
}

// Signed clearance at a tool tip, including the rotated elliptical cross-
// section and folds. Negative when a sudden motion carries it into the wall.
export function wallGap(c,point){
 const s=-point.z,mid=axis(c,s),v=point.clone().sub(mid);
 const [w,h,roll,,k]=profiles[c-1],tilt=roll+.17*cos(s*.0142+k);
 const a=Math.atan2(v.y,v.x)-tilt;
 const param=tilt+Math.atan2(sin(a)/h,cos(a)/w);
 return wall(c,s,param).distanceTo(mid)-v.length();
}
