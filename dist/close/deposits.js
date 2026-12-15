import * as T from '../three.js';
import {axis,wall,limit as clamp,wallGap} from '../depth.js';
import {coloredMesh,palette} from '../models.js';
import {random} from '../cases.js';

const {sin,cos,PI,hypot,max,min,abs,sqrt,exp}=Math;
const V=T.Vector3,TAU=2*PI;
export const CANAL=3;
export const labels={plug:'硬块',amber:'黏块',flake:'薄片',grit:'碎屑'};
const swatch={
 plug:[[0,61,28,18],[.25,112,53,24],[.51,156,79,34],[.8,197,119,57],[1,238,174,95]],
 amber:[[0,116,49,12],[.3,175,81,13],[.62,229,123,18],[.84,250,177,50],[1,255,221,139]],
 flake:[[0,129,80,37],[.32,190,135,73],[.6,231,185,119],[.84,251,216,164],[1,255,240,198]]
};
// In the unwrapped wall coordinates a slope changes the footprint and an
// irregular lip curls up. Only altitude follows the inward ray of the canal.
function footprint(p,a,s){
 const x=(a-p.a)*p.r, y=s-p.s, c=cos(p.tilt),d=sin(p.tilt);
 const u=(x*c+y*d)/p.rx,v=(y*c-x*d)/p.ry;
 const k=p.phase,angle=Math.atan2(v,u),flake=p.kind==='flake';
 const margin=1+(flake?.115:.072)*sin(3*angle+k)+.062*cos(5*angle-k)+.044*sin(8*angle+k)+
  (flake?.047*cos(15*angle+k):.019*cos(13*angle));
 const t=hypot(u*(1+.13*v*sin(k)),v+.11*u*u*cos(k)+.065*sin(4*u+k))/margin;
 return {u,v,t};
}
export function point(p,i,height=p.h[i]){
 const b=p.table[i];return b.base.clone().addScaledVector(b.dir,b.gap+height);
}
function deposit(id,kind,degrees,s,rx,ry,thickness,tilt,phase,prev){
 const a=degrees*PI/180,root=wall(CANAL,s,a),r=root.distanceTo(axis(CANAL,s));
 const center=root.clone().lerp(axis(CANAL,s),thickness*.53/r);
 const p={id,kind,a,s,rx,ry,root,r,tilt,phase,center,remaining:1,lift:0,loose:0,gone:false};
 const tangent=axis(CANAL,s).sub(root).normalize();
 const hard=kind==='plug',flake=kind==='flake',n=p.n=hard?101:flake?49:69;
 p.table=[];p.h=new Float32Array(n*n);p.mass=0;
 const extX=1.35*hypot(rx*cos(tilt),ry*sin(tilt)),extY=1.35*hypot(ry*cos(tilt),rx*sin(tilt));
 p.cell=4*extX*extY/(n-1)**2;
 const steps=[];
 for(let j=0;j<n;j++){
  const axial=s+extY*(j*2/(n-1)-1),mid=axis(CANAL,axial);
  for(let i=0;i<n;i++){
   const angle=a+extX*(i*2/(n-1)-1)/r;
   const base=wall(CANAL,axial,angle),dir=mid.clone().sub(base);
   const width=dir.length();dir.normalize();
   // A compact piece bulges over its narrow footprint, with near-parallel
   // strata. A liquid film follows the wall more closely.
   if(!flake){
    dir.lerp(tangent,hard?.83:.54).normalize();
    dir.z=hard?.27:.13;
    dir.normalize();
   }
   const {u,v,t}=footprint(p,angle,axial);
   const k=phase,b=sin(5*u+k)*cos(6*v-k),f=cos(10*u+7*v+k)*sin(8*v-5*u);
   const grain=sin(23*u+13*v+k)*sin(18*v+2*cos(5*u)+k)*.6+.4*cos(41*v+13*u+k);
   const curl=clamp((-v+.18-.16*u)*1.22);
   // A dry lip can lift at its shallow end, its rear stays attached.
   const rim=clamp((t-.39)/.61);
   const gap=flake?.36+curl**2*(9+9*(u+.3)**2)+1.6*(1+b)*curl:
     .24+thickness*(hard?.34:.29)*(1-sqrt(1-rim*rim));
   const index=p.table.length;
   p.table.push({base,dir,gap,u,v,t,grain,angle,axial});
   if(t>=1||!i||!j||i===n-1||j===n-1)continue;
   let edge=1-t;
   for(const q of prev){
    const dist=footprint(q,angle,axial).t;
    edge=min(edge,(dist-1.016)*min(q.rx,q.ry)/min(rx,ry));
   }
   if(edge<=0)continue;
   const dome=(hard?.33:.28)+.67*sqrt(max(0,1-t*t));
   const ribs=cos(10*v+2*sin(7*u)+k);
   const cracks=abs(sin(6*u-3*v+2*b+.25*f))**.38;
   const broad=hard?.91+.073*ribs+.12*b+.067*f+.022*grain+.14*(cracks-.65):
      .96+.097*b+.047*f+.012*grain;
   const h=flake?thickness*(.7+.18*b+.1*ribs+.06*grain)*sqrt(clamp(edge/.09)):
     (thickness*dome*broad-gap)*sqrt(clamp(edge/.06));
   p.h[index]=min(max(.35,h),width*.76-gap);
   p.mass+=p.h[index];steps.push(index);
  }
 }
 p.indices=steps;p.start=p.mass;p.original=p.h.slice();
 p.worth=hard?36:flake?10:17;
 return p;
}
// One deposit straddles the lower fold. Its curling edges, nearby scales and
// smaller deposit in the next bend share this slope. The top stays open.
export function layout(round=0){
 const rand=random(71861+round*82619);
 const side=round%2?-1:1,offset=round?rand()*10-5:0;
 const list=[];
 const add=(kind,a,s,x,y,h,tilt)=>{
  const mult=round?.93+.135*rand():1;
  const angle=270+(a-270)*side+offset;
  const p=deposit(list.length,kind,angle,s+(round?rand()*10-5:0),x*mult,y*mult,h*mult,tilt*side,rand()*TAU,list);
  if(p.mass>1)list.push(p);
 };
 add('plug',230,216,53,53,58,-.36);
 add('amber',283,202,34,42,24,.32);
 add('flake',176,192,33,46,5.6,-.43);
 add('flake',310,259,27,49,4.5,.39);
 add('amber',253,332,40,39,31,-.32);
 add('flake',195,307,19,28,4,.64);
 const grains=[];
 // Loose granules collect in low grooves bordering the larger deposits.
 for(let j=0;j<950&&grains.length<46;j++){
  const a=(270+side*((rand()<.52?34:8)+16*(rand()+rand()-1))+offset)*PI/180;
  const s=178+rand()*109;
  const rad=1.45+rand()**1.45*3.65;
  if(list.some(p=>footprint(p,a,s).t<1+.77*rad/min(p.rx,p.ry)))continue;
  const site=wall(CANAL,s,a),base=site.clone().lerp(axis(CANAL,s),.82*rad/site.distanceTo(axis(CANAL,s)));
  if(grains.some(q=>q.pos.distanceTo(base)<(rad+q.rad)*.94))continue;
  grains.push({pos:base,rad,angle:rand()*TAU,tone:rand(),s,gone:false});
 }
 return {list,grains};
}
const white=new V(-.32,.52,.79).normalize(),half=new V(-.16,.28,.95).normalize();
// Join the exposed layer to its own underside. The same code forms the
// curved fragment carried out on the spoon from the difference in depths.
export function body(p,upper=p.h,lower=null){
 const {n}=p,visible=new Uint8Array(n*n),idx=[],used=new Set();
 const H=i=>upper[i]-(lower?lower[i]:0);
 for(const i of p.indices)if(H(i)>.001)visible[i]=1;
 const N=n*n;
 function tri(a,b,c){
  if(!visible[a]&&!visible[b]&&!visible[c])return;
  idx.push(a,b,c,N+c,N+b,N+a);
  used.add(a);used.add(b);used.add(c);
 }
 for(let y=0;y<n-1;y++)for(let x=0;x<n-1;x++){
  const a=y*n+x;tri(a,a+1,a+n);tri(a+n,a+1,a+n+1);
 }
 const ids=[...used],map=new Uint32Array(N);
 let xyz=[],rgb=[],data=[];
 for(let i=0;i<ids.length;i++)map[ids[i]]=i;
 const indices=idx.map(i=>i<N?map[i]:ids.length+map[i-N]);
 const vec=new V(),sum=new V();
 for(const i of ids){
  const b=p.table[i],a=point(p,i,upper[i]),back=point(p,i,lower?lower[i]:0);
  if(!visible[i]){
   // Interpolate the lip between adjacent samples to soften the outline.
   vec.set(0,0,0);let cnt=0;
   for(const j of [i-1,i+1,i+n,i-n])if(visible[j]){
    vec.add(point(p,j,lower?lower[j]:0));cnt++;
   }
   if(cnt)a.lerp(vec.multiplyScalar(1/cnt),.6);
   back.copy(a);
  }
  data.push({a,back,b,i});sum.add(a);
 }
 const mid=sum.multiplyScalar(1/max(1,ids.length));
 for(const rear of [false,true])for(const d of data){
  const q=rear?d.back:d.a;
  xyz.push(q.x-mid.x,q.y-mid.y,q.z-mid.z);
 }
 const geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geom.setIndex(indices);geom.computeVertexNormals();
 const normals=geom.attributes.normal,normal=new V();
 for(const rear of [false,true])for(let j=0;j<ids.length;j++){
  const {b,i}=data[j],{grain,v,u,t}=b;
  normal.fromBufferAttribute(normals,(rear?ids.length:0)+j);
  if(normal.dot(b.dir)<0)normal.negate();
  const lit=clamp(normal.dot(white)),spec=clamp(normal.dot(half));
  const exposed=clamp(1-upper[i]/max(.1,p.original[i]));
  const curl=clamp(-v+.2);
  const mottled=sin(18*u+11*v+.4*grain)*sin(10*u-13*v+p.phase);
  let val=.17+.5*lit+.16*(1-t)+.113*grain+.05*sin(15*v+5*u+p.phase)+.075*mottled;
  if(p.kind==='flake')val+=.20*curl+.08*cos(u*19+3*v)+.15*clamp((t-.79)*7);
  if(p.kind==='plug')val+=.092*cos(26*v+4*sin(7*u))+.22*exposed-.067+.058*sin(47*v+29*u);
  if(p.kind==='amber')val+=.07*sin(17*u+3*sin(9*v))-.065;
  if(!visible[i])val*=.69;
  if(rear)val=.24+.16*lit+.05*grain;
  const shine=rear?0:p.kind==='amber'?.85*spec**48+.25*spec**10:p.kind==='plug'?.33*spec**28:.16*spec**9;
  const tones=palette(swatch[p.kind],clamp(val));
  rgb.push(...tones.map((v,k)=>v+clamp(shine)*(255-k*7-v)));
 }
 geom.dispose();
 const mesh=coloredMesh(xyz,indices,rgb);
 mesh.position.copy(mid);mesh.userData.cells=ids;mesh.geometry.computeBoundingSphere();
 return mesh;
}
export function pebble(q){
 const g=new T.IcosahedronGeometry(q.rad,0),pts=g.attributes.position.array,clr=[],index=[];
 for(let j=0;j<pts.length;j+=3){
  const x=pts[j],y=pts[j+1],z=pts[j+2];
  pts[j]=x*(1+.18*y/q.rad);pts[j+1]=y*(.56+q.tone*.38);pts[j+2]=z*.85;
  const v=clamp(.47+.11*q.tone+(.51*z+.24*y-.22*x)/q.rad);
  clr.push(...palette(swatch.amber,v));index.push(j/3);
 }
 const mesh=coloredMesh(pts,index,clr);g.dispose();
 mesh.position.copy(q.pos);mesh.rotation.z=q.angle;
 return mesh;
}
export function discard(mesh){
 mesh.removeFromParent();mesh.geometry.dispose();mesh.material.dispose();
}
export function gapRange(p){
 let smallest=Infinity,largest=-Infinity;
 for(const i of p.indices){
  const h=wallGap(CANAL,point(p,i));smallest=min(smallest,h);largest=max(largest,h);
 }
 return {smallest,largest};
}
