import * as T from './three.js';
import {random} from './cases.js';
import {coloredMesh} from './models.js';
import {wall,axis,limit,END} from './depth.js';
const {PI,sin,cos,min,max,exp}=Math;
const srgb=Float32Array.from({length:256},(_,v)=>T.ColorManagement.toWorkingColorSpace(new T.Color(v/255,0,0),T.SRGBColorSpace).r);
const linear=x=>srgb[max(0,min(255,x|0))];
const tau=2*PI;
function grain(){
 const n=384,r=random(7421),pixels=new Uint8Array(n*n*4);
 const fields=[6,17,41,97,186].map(n=>({n,rand:Float32Array.from({length:n*n},()=>r()-.5)}));
 function sample({n,rand},u,v){
  let i=u*n|0,j=v*n|0,dx=u*n-i,dy=v*n-j,x=(i+1)%n,y=(j+1)%n;
  return (rand[i+j*n]*(1-dx)+rand[x+j*n]*dx)*(1-dy)+(rand[i+y*n]*(1-dx)+rand[x+y*n]*dx)*dy;
 }
 for(let i=0;i<n*n;i++){
  const u=(i%n)/n,v=(i/n|0)/n;
  const f=sample(fields[0],u,v)*6+sample(fields[1],u,v)*4+sample(fields[2],u,v)*3+
    sample(fields[3],u,v)*3+sample(fields[4],u,v)*3+(r()-.5)*3;
  const t=249+f*.64;
  pixels[i*4]=t;pixels[i*4+1]=t+f*.76;pixels[i*4+2]=t+f*.8;pixels[i*4+3]=255;
 }
 const tex=new T.DataTexture(pixels,n,n,T.RGBAFormat);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipMapLinearFilter;
 tex.generateMipmaps=true;tex.needsUpdate=true;return tex;
}
export function lining(c,low=false){
 const count=low?108:192,steps=low?137:226,span=count+1;
 let points=[],rgb=[],uv=[],index=[],mottled=[];
 const rng=random(300+c*97);
 for(let i=0;i<=steps;i++){
  const s=-26+(END+26)*i/steps;
  for(let j=0;j<=count;j++){
   const a=j*tau/count;
   const pos=wall(c,s,a);
   points.push(pos.x,pos.y,pos.z);
   uv.push(2*j/count,s/292);
   const ridge=.44*sin(14*a+sin(.095*s)*2+.076*s)+.3*cos(29*a-.14*s)+.28*sin(a*47+s*.51);
   const flush=sin(4*a+s*.071+1.8*cos(3*a-.045*s))*.52+.38*cos(a*7+s*.084)+.20*ridge;
   if(j===count)mottled.push(...mottled.slice(-count*2,-count*2+2));
   else mottled.push(flush,ridge*.5+rng()-.5);
   rgb.push(0,0,0);
   if(i&&j){
    const b=i*span+j;
    index.push(b-span-1,b-span,b,b-span-1,b,b-1);
   }
  }
 }
 const mesh=coloredMesh(points,index,rgb);
 const g=mesh.geometry;
 const normals=g.attributes.normal;
 for(let i=0;i<=steps;i++){
  const m=i*span,n=m+count;
  const avg=new T.Vector3().fromBufferAttribute(normals,m).add(new T.Vector3().fromBufferAttribute(normals,n)).normalize();
  for(const j of [m,n])normals.setXYZ(j,avg.x,avg.y,avg.z);
 }
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 if(!low)mesh.material.map=grain();
 mesh.material.side=T.DoubleSide;
 const soft=new Float32Array(mottled),v=g.attributes.position.array,n=normals.array;
 const paint=g.attributes.color,raw=g.userData.rgb;
 const shadows=new Float32Array(v.length/3);
 let records=[];
 function contact(pieces){
  records=[];
  for(const p of pieces){
   let indices=[],strength=[];
   const patch=p.root.clone().lerp(p.center,.11);
   const thin=p.kind==='grit'||p.kind==='flake';
   patch.z+=thin?-10:7;patch.y-=thin?2:6;
   const rad=p.rx*(thin?.99:1.2);
   for(let i=0;i<v.length;i+=3){
    const x=(v[i]-patch.x)/rad,y=(v[i+1]-patch.y)/rad,z=(v[i+2]-patch.z)/(p.ry*1.96);
    const m=x*x+y*y+z*z;
    if(m<4){indices.push(i/3);strength.push((thin?.68:1.08)*exp(-m*1.74)+.19*exp(-m*.59))}
   }
   records.push({indices,strength,p});
  }
 }
 function illuminate(cam,depth){
  shadows.fill(0);
  for(const {indices,strength,p} of records){
   if(p.gone)continue;
   const f=(1-limit((p.lift||0)/55))*Math.sqrt(p.remaining??1);
   for(let i=0;i<indices.length;i++)shadows[indices[i]]+=strength[i]*f;
  }
  const eye=cam.position,moist=c===3?.87:.7,t=paint.array;
  for(let i=0,k=0;i<v.length;i+=3,k++){
   let s=-v[i+2]-depth;
   if(s<0)continue;
   const vx=eye.x-v[i],vy=eye.y-v[i+1],vz=eye.z-v[i+2];
   let x=vx-29,y=vy+43,z=vz-42;
   let len=1/Math.sqrt(x*x+y*y+z*z+1e-6);
   let facing=limit((x*n[i]+y*n[i+1]+z*n[i+2])*len);
   const fall=1/(1+(s/236)**2.65);
   const cap=limit((END+v[i+2])/34);
   const f=soft[k*2]*cap,grain=soft[k*2+1]*cap;
   facing=facing*cap+.43*(1-cap);
   const bright=.78+.52*facing+.027*f+.012*grain;
   const shadow=1-.65*min(.99,shadows[k]);
   let light=fall*bright*shadow;
   const w=limit(facing+.025*grain);
   const w4=w*w*w*w;
   const spec=moist*fall*shadow*(32*w4+64*w4**5+94*w4**15);
   const glow=light*(1.21-.23*light);
   const r=57+glow*(201+f*3)+spec;
   const green=30+light*((c===3?136:143)+f*4)+12*light*light+spec;
   const b=48+light*((c===3?110:102)+f*3)+15*light*light+spec;
   raw[i]=r;raw[i+1]=green;raw[i+2]=b;t[i]=linear(r);t[i+1]=linear(green);t[i+2]=linear(b);
  }
  paint.needsUpdate=true;
 }
 // Sparse tapered outer hairs. The arc leaves the surface and follows
 // the canal so that its silhouette changes with the camera baseline.
 const hair=[],links=[],colors=[];
 for(let i=0;i<19;i++){
  const angle=rng()*tau,s=103+rng()*230;
  const sign=rng()>.5?1:-1;
  const len=rng()*15+10,turn=sign*(.09+.28*rng()),rise=1+rng()*6;
  const base=wall(c,s,angle),inward=axis(c,s).sub(base).normalize();
  const tint=rng()*.22+.81;
  const start=hair.length/3;
  for(let j=0;j<=10;j++){
   const p=j/10;
   const spot=wall(c,s-len*p,angle+turn*p*p).addScaledVector(inward,(rise+3)*sin(p*1.94)-1);
   const r=(.76-p*.54);
   for(const e of [-1,1]){
    hair.push(spot.x-r*e*sin(angle),spot.y+r*e*cos(angle),spot.z);
    colors.push(191*tint,120*tint,105*tint);
   }
   if(j){let n=start+2*j;links.push(n-2,n,n-1,n-1,n,n+1)}
  }
 }
 const fuzz=coloredMesh(hair,links,colors);
 mesh.add(fuzz);
 return {mesh,contact,illuminate,dispose(){
  mesh.material.map?.dispose();
  for(const m of [fuzz,mesh]){m.geometry.dispose();m.material.dispose()}
 }};
}
