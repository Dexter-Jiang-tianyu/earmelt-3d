import * as T from '../three.js';
import {coloredMesh,palette} from '../models.js';
import {limit as clamp} from '../depth.js';
import {point} from './structure.js';
const {cos,sin,max,abs}=Math;
const rind=[[0,92,51,34],[.2,157,104,62],[.44,206,159,107],[.66,235,207,162],[.85,252,231,201],[1,255,246,221]];
const wax=[[0,32,17,20],[.2,58,27,20],[.38,94,43,23],[.64,155,76,26],[.84,187,113,46],[1,231,161,79]];
const light=new T.Vector3(-.41,.55,.83).normalize(),lamp=new T.Vector3(-.2,.26,1).normalize();
export function body(p,upper=p.h,lower=null){
 const n=p.n,N=n*n,film=p.kind==='flake';
 const active=new Uint8Array(N),ids=[],map=new Int32Array(N).fill(-1),faces=[];
 for(const i of p.indices)active[i]=upper[i]-(lower?lower[i]:0)>.001;
 function vertex(i){
  if(map[i]===-1){map[i]=ids.length;ids.push(i)}
  return map[i];
 }
 function tri(a,b,c){
  if(active[a]||active[b]||active[c])faces.push(vertex(a),vertex(b),vertex(c));
 }
 for(let j=0;j<n-1;j++)for(let k=0;k<n-1;k++){
  const a=j*n+k;
  tri(a,a+1,a+n);tri(a+n,a+1,a+n+1);
 }
 const count=ids.length,backFaces=faces.length;
 for(let j=0;j<backFaces;j+=3)faces.push(faces[j+2]+count,faces[j+1]+count,faces[j]+count);
 const pts=new Float32Array(count*6),colors=new Uint8ClampedArray(count*6);
 const mid=new T.Vector3(),avg=new T.Vector3();
 for(let j=0;j<count;j++){
  const i=ids[j];
  let q=point(p,i,upper[i]),b=point(p,i,lower?lower[i]:0);
  if(!active[i]){
   avg.set(0,0,0);let weight=0;
   for(const k of [i-1,i+1,i-n,i+n,i+n-1,i-n+1]){
    if(!active[k])continue;
    const lo=lower?lower[k]:0;
    avg.add(point(p,k,lo+(upper[k]-lo)*.32));weight++;
   }
   if(weight)q.lerp(avg.multiplyScalar(1/weight),film?.41:.95);
   b=q;
  }
  q.toArray(pts,j*3);b.toArray(pts,(j+count)*3);
  mid.add(q).add(b);
 }
 mid.multiplyScalar(.5/max(1,count));
 for(let j=0;j<pts.length;j+=3){pts[j]-=mid.x;pts[j+1]-=mid.y;pts[j+2]-=mid.z}
 // Round the exposed perimeter of a steep excavation. Apply the same
 // relaxation to the collision triangles and to the mesh in the dish.
 if(!film){
  const src=pts.slice();
  for(let j=0;j<count;j++){
   const i=ids[j],rim=!active[i];
   if(!rim&&p.original[i]===upper[i]&&!lower)continue;
   const around=[i-1,i+1,i-n,i+n,i+n-1,i-n+1].map(k=>map[k]).filter(k=>k>=0);
   if(!around.length)continue;
   for(let k=0;k<3;k++){
    const shift=around.reduce((sum,z)=>sum+src[3*z+k],0)/around.length-src[3*j+k];
    pts[3*j+k]+=shift*(rim?.61:.41);
    if(rim)pts[3*(j+count)+k]=pts[3*j+k];
   }
  }
 }
 const temp=new T.BufferGeometry();
 temp.setAttribute('position',new T.BufferAttribute(pts,3));temp.setIndex(faces);temp.computeVertexNormals();
 const normal=new T.Vector3(),normals=temp.attributes.normal;
 for(let j=0;j<2*count;j++){
  const i=ids[j%count],d=p.table[i],rear=j>=count;
  normal.fromBufferAttribute(normals,j);
  if(film?normal.dot(d.dir)<0:normal.z<0)normal.negate();
  const lit=clamp(normal.dot(light)),spec=clamp(normal.dot(lamp));
  let value,gloss;
  if(film){
   const {u,v,grain,side,ridge,crease,lip,b}=d;
   const depth=.16*(1-v);
   const seam=clamp(1-(1-u)*10);
   value=.29+.19*lit+.055*grain+.29*ridge-.26*crease+.063*b+depth+.14*lip+.24*side+
     .053*cos(11*u+7*v+p.phase)+.023*cos(39*v+2.8*b)-.23*seam;
   if(!active[i])value+=.14;
   if(rear)value=.39+.15*grain+.18*lip+.1*lit;
   gloss=.18*spec**11+.19*ridge*lit;
  }else{
   const {u,v,t,grain,seam,swirl,folds,fleck,lumps}=d;
   const cut=clamp((p.original[i]-upper[i])/16);
   const ridge=.5+.5*sin(4*swirl+2.7*folds+grain*.38);
   const depth=clamp((d.back-upper[i]-160)/75);
   value=.18+.315*lit+.036*folds+.091*grain-.163*seam+.064*ridge-.175*lumps+
    .115*cos(5*u+2*v+p.phase)+.075*sin(9*v+folds)+.235*cut-.26*depth-.18*clamp((t-.61)*3);
   value+=clamp((fleck-.62)*5)*.32;
   if(rear)value=.23+.07*grain+.13*lit;
   gloss=(.78*spec**41+.135*spec**12)*(.85+.21*grain)+.047*ridge**4*(1-seam);
  }
  const base=palette(film?rind:wax,clamp(value));
  for(let c=0;c<3;c++)colors[3*j+c]=base[c]+(255-9*c-base[c])*clamp(gloss*(rear?.34:1));
 }
 temp.dispose();
 const mesh=coloredMesh(pts,faces,colors);
 mesh.position.copy(mid);mesh.userData.cells=ids;mesh.geometry.computeBoundingSphere();
 return mesh;
}

// Small slivers lie along the tangent of the lower wall. Their angular
// outline, thickness and colour inherit the material of the main deposit.
export function pebble(q){
 const pts=[],faces=[],colors=[],film=q.mode==='ring',s=q.tone*5;
 const tone=film?rind:wax;
 const t=film?.52+.29*q.tone:.32+.26*q.tone;
 pts.push(0,0,q.rad*.75);colors.push(...palette(tone,t+.16));
 for(let j=0;j<8;j++){
  const a=j*Math.PI*.25,r=q.rad*(1+.27*cos(3*a+s)+.16*sin(5*a-s));
  const x=r*cos(a),y=r*sin(a);
  pts.push(x*1.31,y*(film?.31:.45),.3*y+.36*x*sin(s));
  colors.push(...palette(tone,clamp(t-.17*cos(a)-.12*sin(a+s))));
  faces.push(0,j+1,(j+1)%8+1);
 }
 const m=coloredMesh(pts,faces,colors);
 m.position.copy(q.pos);m.rotation.z=q.angle+1.57+.4*sin(s*2);
 return m;
}
