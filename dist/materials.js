import {drape,wall,axis} from './depth.js';
import * as T from './three.js';
import {coloredMesh,palette} from './models.js';
import {anchors} from './carve.js';
import {random} from './cases.js';
const {sin,cos,exp,PI,sqrt,max,min,abs,hypot}=Math,TAU=PI*2;
const sat=t=>min(1,max(0,t));
const tint={
 flake:[[0,125,75,43],[.26,174,122,77],[.55,223,182,126],[.78,247,222,182],[1,255,247,213]],
 wet:[[0,126,74,34],[.22,158,104,43],[.43,200,158,70],[.67,235,209,132],[.9,255,237,179],[1,255,249,210]],
 amber:[[0,100,34,13],[.19,151,53,10],[.43,212,91,9],[.74,248,155,27],[1,255,216,87]],
 plug:[[0,68,36,27],[.28,99,54,33],[.5,132,70,36],[.75,162,94,48],[1,215,144,79]],
 lint:[[0,135,109,103],[.5,221,212,194],[1,255,255,247]],
 grit:[[0,133,62,13],[.45,214,131,46],[.8,252,189,95],[1,255,226,154]]
};
const dot=(nx,ny,nz,a,b,c)=>sat(nx*a+ny*b+nz*c);
function layer(kind,rng,quality,shade=0,patch=null){
 const q=quality,n=q?80:24,m=q?31:9;
 let pos=[],index=[],col=[];
 const seed=rng()*TAU,k=rng()*TAU,r=rng()*TAU;
 const paper=kind==='flake'||kind==='grit',hard=kind==='plug',fuzz=kind==='lint',wet=kind==='wet';
 // Polar shell. A lifted, torn perimeter and a paper-thin return on flakes,
 // broad menisci on wet islands, compact ridges on dark cores.
 for(let i=0;i<=m;i++)for(let j=0;j<n;j++){
  let theta=TAU*j/n,t=i/m;
  let edge=1+.09*sin(3*theta+seed)+.068*cos(5*theta+k)+.055*sin(7*theta+r);
  if(paper)edge+=.076*cos(11*theta+k)+.04*sin(theta*19-k)+.034*cos(theta*26);
  if(wet)edge+=.09*cos(4*theta+r);
  let d=t>.94?1-.22*(t-.94)/.06:sin(t/.94*PI/2);
  let x=cos(theta)*d*edge, y=sin(theta)*d*edge;
  if(kind==='flake'){
   y*=.88+.22*x*sin(k);x+=.14*y*y;
  }
  // A torn edge, a matted tuft, a compact faceted core, or a
  // sagging film. Preserve a family's downhill direction across lobes.
  const fall=patch?.flow??sin(seed), ridge=patch?.recess??0;
  if(paper){
   const taper=1-.34*x*cos(r)-.18*x*x;
   y=y*taper+.13*sin(3*x+k)*x;
   x+=.17*sin(r)*y;
  }else if(hard){
   x*=1+.16*y*cos(k)+.11*ridge;
   y+=.24*x*x*sin(seed)-.12*x*cos(k);
  }else if(fuzz){
   y*=.96-.36*x*x;y+=.24*sin(3*x+r);
  }else{
   y*=1+(wet?.44:.29)*fall*x-.14*x*x;
   x+=fall*(wet?.26:.14)*(1-y*y)*(1-.44*x*x);
   y+=(wet?.18:.1)*sin(3*x+k);
  }
  let z,body=cos(t*PI*.53),base=sin(4*x+k)*cos(y*5+r),waves=sin(x*8+y*3+k)*cos(y*7-x*2+k);
  if(paper){
   const fold=.3*x*x+.32*y*y+.16*sin(4*x+seed)*cos(2*y+k)+.065*sin(y*6+x*4+r);
   z=fold+.08*body+.013*waves-.21*sat((t-.90)/.10);
   y+=.23*x*x-.074;
  }else if(hard){
   z=.56*body+.096*base+.054*waves+.027*sin(x*15+y*14+seed)*sin(y*9-x*3);
   z+=.019*cos(y*32+sin(9*x+r)*2+k)-.08*sat((t-.94)/.06);
  }else{
   z=(wet?.49:fuzz?.61:.64)*body+.093*base+.038*waves;
   if(!fuzz)z+=.06*sin(3*y+seed)*cos(7*x+k);
  }
  if(paper)z+=.24*(1+cos(r))*Math.max(0,-y)**2;
  if(wet)z*=.76+.41*fall*x+.12*sin(seed);
  if(hard)z+=.075*cos(x*6+y*3+r)+.065*ridge*body;
  pos.push(x,y,z);
  if(i){
   const a=(i-1)*n+j,b=(i-1)*n+(j+1)%n;
   index.push(a,a+n,b,b,a+n,b+n);
  }
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(index);geo.computeVertexNormals();
 const normals=geo.attributes.normal;
 for(let i=0;i<pos.length/3;i++){
  let [x,y,z]=pos.slice(i*3,i*3+3),u=normals.getX(i),v=normals.getY(i),w=normals.getZ(i);
  if(i<n){u=0;v=0;w=1}
  const t=Math.floor(i/n)/m,lit=dot(u,v,w,-.45,.63,.63);
  let noise=sin(24*x+19*y+r)*cos(26*y-15*x)*.036;
  let value=.16+.57*lit+.15*w+.13*y-.07*x+shade+noise;
  let glint=0;
  if(paper){
   value+=.049*sin(17*y+8*x+seed)+.049*sin(28*x+11*y+k)+.028;
   if(t>.76&&t<=.90)value+=.26;
   if(t>.94)value-=.24;
  }else if(hard){
   value+=.082*sin(38*y+sin(8*x+k)*2)+.07*sin(52*x+17*y)+.08*cos(36*x-29*y)-.09;
   value+=.12*max(0,.8-hypot(x-.2,y+.14));
   glint=.32*dot(u,v,w,-.37,.42,.828)**49;
  }else if(fuzz)value=.58+.27*lit+.07*y+noise;
  else{
   value+=.062*sin(x*5+y*4+k)-.1*t+.055;
   if(kind==='amber')value+=.055*cos(16*y+7*x+3*sin(4*x+r))+.025*sin(38*x+9*y+k);
   glint=.97*dot(u,v,w,-.39,.45,.802)**65+.29*dot(u,v,w,-.39,.45,.802)**13+
    .54*dot(u,v,w,.47,.65,.595)**74+.29*dot(u,v,w,.75,-.48,.45)**20;
  }
  if(kind==='amber'||wet){
   // The camera sees the axial edge of a deposit at grazing incidence.
   const d=1-sat(Math.abs(y+.4+.21*sin(x*5+r))/.21);
   glint+=.44*d**4*sat(1.22-2.35*Math.abs(x+.22))+.10*sat(-v);
  }
  const c=palette(tint[kind],sat(value));
  col.push(...c.map((val,j)=>val+(255-j*6-val)*sat(glint)));
 }
 // Close the shell at the wall, so lifted deposits have a solid back.
 if(patch){
  const steps=5;
  for(let i=1;i<=steps;i++){
   const t=i/steps,size=sqrt(1-t*t);
   for(let j=0;j<n;j++){
    const a=(m+i-1)*n+j,b=(m+i-1)*n+(j+1)%n,k=(m*n+j)*3;
    pos.push(pos[k]*size,pos[k+1]*size,pos[k+2]*(1-t)-.28*t);
    col.push(...palette(tint[kind],.33+.095*sin(8*j/n*PI+t)-.15*t));
    index.push(a,a+n,b,b,a+n,b+n);
   }
  }
 }
 geo.dispose();return coloredMesh(pos,index,col);
}
function fibers(rng){
 // Swept, tapered filaments at different heights give a loose, frayed silhouette.
 const pts=[],tri=[],color=[];
 const curl=.17+rng()*.39;
 for(let i=0;i<116;i++){
  let v=(rng()*2-1)*.89,z=.53*sqrt(max(0,1-v*v)),phase=rng()*6.28,shade=rng();
  let l=(.76+rng()*.53)*(1-.32*v*v),shift=(rng()-.5)*.52,yaw=(rng()-.5)*.65;
  let start=pts.length/3;
  for(let j=0;j<=20;j++){
   const t=j/20,x=2*t-1;
   const y=v+curl*(x*x-.4)+.26*sin(t*4+phase)+.13*sin(t*6-phase)+yaw*x;
   const width=(i<75?.067:.033)*(sin(PI*t)**.6);
   let c=palette(tint.lint,.26+shade*.52+.14*y+.16*sin(t*4));
   for(let m of [-1,1]){
    pts.push(x*l+shift,y+m*width,z*(1-.5*x*x)+shade*.2+.012*cos(t*PI));
    color.push(...c.map(a=>a+m*9));
   }
   if(j){const a=start+j*2;tri.push(a-2,a,a-1,a-1,a,a+1)}
  }
 }
 return coloredMesh(pts,tri,color);
}
// Build the end face of a compacted bolus against the actual cross-section.
// Vary the axial surface, shoulders and recessed seams, and close the back.
function compacted(p){
 const g=new T.Group(),rng=random(p.seed),phase=rng()*TAU,key=rng()*TAU;
 const n=144,rings=53,xyz=[],tri=[],tone=[],color=[];
 const pockets=Array.from({length:14},()=>[rng()*1.65-.825,rng()*1.65-.825,.09+rng()*.32,rng()*.25+.05]);
 const direction=p.polar+.36;
 for(let i=0;i<=rings;i++){
  const t=i/rings,front=t<=.72;
  const f=front?sin(t/.72*PI*.5):cos((t-.72)/.28*PI*.5);
  for(let j=0;j<n;j++){
   const a=TAU*j/n,edge=.862+.059*cos(3*a+phase)+.045*sin(5*a+key)+.027*sin(8*a-key);
   const seam=sat(.5+.5*cos(a-direction))**8;
   const span=min(.996,edge+.18*seam-.19*sat(cos(a-direction-PI))**8);
   const x=cos(a)*f*span,y=sin(a)*f*span;
   const fold=sin(x*6.3+y*2.7+phase)+.41*sin(y*10+cos(x*8)+key);
   const ripple=sin(20*x-8*y+2.3*fold+key)*cos(y*14+x*7);
   let lumps=0;
   for(const [cx,cy,w,h] of pockets)lumps+=h*exp(-((x-cx)**2+(y-cy)**2)/(w*w));
   const line=abs(sin(6*x-3*y+phase+sin(y*6+key)*1.3+.42*fold));
   const groove=exp(-line*line*92);
   const grain=sin(55*x+34*y+fold*5)*cos(47*y-9*x+ripple);
   const relief=fold*4+ripple*1.15+37*lumps+grain*.69-3.7*groove;
   const z=front?(23+relief)*sqrt(max(0,1-f*f))+2.6*fold*f:-17*sqrt(max(0,1-f*f))+2.6*fold*f;
   const s=p.s-z;
   const v=axis(p.canal,s).lerp(wall(p.canal,s,a),f*span).sub(p.center);
   xyz.push(v.x,v.y,v.z);
   tone.push(.31+.09*fold+.077*ripple+.05*grain+.2*lumps-.16*groove+.085*sin(37*x-20*y+2.5*fold)-.12*f);
   if(i){
    const k=(i-1)*n+j,l=(i-1)*n+(j+1)%n;
    tri.push(k,k+n,l,l,k+n,l+n);
   }
  }
 }
 anchors(p,xyz,n);
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setIndex(tri);geo.computeVertexNormals();
 const normal=geo.attributes.normal;
 const wax=[[0,76,36,22],[.27,122,57,22],[.58,169,87,31],[.82,211,127,43],[1,242,187,93]];
 for(let j=0;j<tone.length;j++){
  const x=normal.getX(j),y=normal.getY(j),z=normal.getZ(j);
  const lit=dot(x,y,z,-.45,.51,.72);
  const glint=dot(x,y,z,-.24,.37,.897)**43;
  const col=palette(p.honey?tint.amber:wax,sat(tone[j]+.39*lit));
  for(const {point} of p.anchors){
   const dx=xyz[3*j]-point.x,dy=xyz[3*j+1]-point.y;
   const d=hypot(dx,dy,.7*(xyz[3*j+2]-point.z));
   if(d<12){
    const w=sat((12-d)*.31);
    const stripe=[255,207+40*cos(d*.66),102+60*cos(d*.66)];
    for(let k=0;k<3;k++)col[k]+=(stripe[k]-col[k])*w;
    xyz[3*j+2]+=w*3.5;
   }
  }
  color.push(...col.map((v,k)=>v+glint*(43-k*5)));
 }
 geo.dispose();g.add(coloredMesh(xyz,tri,color));return g;
}
export function makeMaterial(p){
 if(p.core)return compacted(p);
 const g=new T.Group(),{rx,ry,kind,seed}=p,rng=random(seed);
 function part(mesh,x,y,z,sx,sy,sz,angle){
  mesh.userData.wax=true;
  mesh.position.set(x*rx,y*ry,z);
  mesh.scale.set(sx*rx,sy*ry,sz*min(rx,ry));
  mesh.rotation.z=angle;g.add(mesh);
  mesh.userData.base={point:mesh.position.clone(),scale:mesh.scale.clone(),angle};
 }
 const drift=p.flow??.65;
 if(kind==='grit'){
  const count=12+Math.floor(rx*.38);
  for(let i=0;i<count;i++){
   const t=i/count,x=(t*1.85-.86)*(drift<0?-1:1);
   const y=(rng()-.5)*(1.5-t)+.17*sin(x*4+seed);
   const r=(.09+.18*rng())*(1.12-.55*t);
   part(layer(kind,rng,0,rng()*.27-.11),x,y,.15+rng()*1.3,r,r*(.52+.5*rng()),r*.85,rng()*6);
  }
 }else if(kind==='flake'){
  const variation=rng()*.32-.14,n=1+Math.floor(sat(rx/56+rng()*.45)*2.9),lean=(rng()-.5)*.56;
  for(let i=0;i<n;i++){
   const top=i===n-1;
   part(layer(kind,rng,1,variation+(top?.05:-.17)),.24*drift*(i-(n-1)/2),
     .44*(i-(n-1)/2),i*3.7,top?.87:.68+.15*rng(),.56+.36*rng(),.66,lean+(rng()-.5)*.31);
  }
 }else if(kind==='lint'){
  part(layer(kind,rng,1),0,0,-1,.84,.73,.86,0);
  part(fibers(rng),0,0,.5,1,1,1,0);
 }else{
  part(layer(kind,rng,1,rng()*.14-.07,p),0,0,0,1,1,1,0);
  // Small beads collect along the downhill edge. A core is one joined
  // solid with low shoulders instead of a ring of disconnected spheres.
  const count=kind==='wet'?4+seed%5:kind==='plug'?2+seed%3:2+seed%2;
  for(let i=0;i<count;i++){
   const phi=(drift<0?PI:0)+(i/count-.45)*2.96+.27*rng();
   const d=kind==='wet'?.9+rng()*.29:.69+rng()*.16;
   const s=kind==='wet'?.065+.14*rng():.19+.2*rng();
   part(layer(kind,rng,0,rng()*.22-.15),d*cos(phi),d*sin(phi),.35,s,s*.86,s*1.42,rng()*PI);
  }
 }
 drape(g,p);return g;
}
export function deform(p,u,flight=0,direction=1){
 const k=p.kind;
 if(k!=='grit'&&k!=='flake'&&k!=='wet'&&k!=='lint')return;
 const meshes=p.group.children;
 for(let i=0;i<meshes.length;i++){
  const o=meshes[i],b=o.userData.base;
  o.rotation.set(0,0,b.angle);o.position.copy(b.point);o.scale.copy(b.scale);
  if(k==='grit'){
   const f=sat(u*2.06-(b.point.x/p.rx*direction+.95)*.57);
   o.position.y+=sin(i)*sin(f*PI)*6;o.position.x+=f*8;
   o.scale.multiplyScalar(max(.001,1-f));
  }else if(k==='wet'){
   const f=i===0?0:sat(u*1.62-i*.069);
   o.position.multiplyScalar(1-f*.84);o.scale.multiplyScalar(1-f*.68);
  }else if(k==='flake'){
   const lift=sat(1.28*u-.14*(2-i));
   o.rotation.x=lift*(.95-.23*i);
   o.rotation.z+=lift*(i-1)*.24;
   o.position.y+=lift*(i-1)*4;o.position.z+=lift*i*3;
   o.scale.y*=1-.24*lift;
  }else if(k==='lint'){
   o.scale.x*=1+.28*u*(1-flight);
   o.scale.y*=1-.38*u*(1-flight);
  }
 }
}
