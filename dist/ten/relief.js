import * as T from '../three.js';
import {camera,moveCamera} from '../depth.js';
import {lining} from '../canal.js';
import {coloredMesh,buildTool} from '../models.js';
import {Software} from '../software.js';
import {N,CELLS,X,Y,clamp,mix} from './field.js';
const {sin,cos,hypot,max,min,exp,PI,sqrt,abs}=Math;
const linear=Float32Array.from({length:256},(_,n)=>T.ColorManagement.toWorkingColorSpace(new T.Color(n/255,0,0),T.SRGBColorSpace).r);
const colors=[[207,124,55],[226,117,28],[158,74,33],[233,163,84]];
const scratch=new Float32Array(CELLS), band=new Uint8Array(CELLS);
const ind=new Uint16Array(CELLS*6);
// Build a relief from the remaining volume. Triangles bordering a through-
// cut terminate at the rear plane. Empty regions contain no triangles.
// The positions lie on the camera rays sampled by the input grid.
export function surface(field,focal,chunk=null){
 const h=chunk?scratch:field.height;
 let cx=0,cy=0;
 if(chunk){
  h.fill(0);
  for(let j=0;j<chunk.cells.length;j+=3){
   const i=chunk.cells[j];h[i]=chunk.cells[j+1];band[i]=chunk.cells[j+2];
  }
  cx=chunk.x-200;cy=200-chunk.y;
 }
 const pos=new Float32Array(3*CELLS),rgb=new Uint8ClampedArray(3*CELLS);
 const light=new Float32Array(3*CELLS);
 const grip=chunk?null:field.grip;
 let last=0;
 for(let i=N+1;i<CELLS-N-1;i++){
  const z=h[i],east=h[i+1],south=h[i+N],west=h[i-1],north=h[i-N];
  if(z||east||south||h[i+N+1]){
   ind[last++]=i;ind[last++]=i+N;ind[last++]=i+1;
   ind[last++]=i+1;ind[last++]=i+N;ind[last++]=i+N+1;
  }
  if(!z&&!east&&!west&&!north&&!south&&!h[i+N+1]&&!h[i-N-1]&&!h[i+N-1]&&!h[i-N+1])continue;
  let x=X(i),y=Y(i);
  const k=chunk?band[i]:field.surface(i);
  const seam=field.seam[i],tone=field.tone[i];
  const dome=.25*(north+south+west+east);
  let lift=0;
  if(grip&&field.held[i]){
   const w=clamp(.25+.75*exp(-((x-grip.x)**2+(y-grip.y)**2)/1460));
   const factor=w*clamp(grip.len/grip.length*2);
   lift=factor*min(37,grip.len*.63);
   x+=factor*grip.dx*.84;y+=factor*grip.dy*.84;
  }
  if(!z){
   x+=.82*Math.sign(east-west);
   y+=.82*Math.sign(south-north);
  }
  const height=z?z*.75+dome*.25:0,depth=192-height*.9-lift;
  const u=i*3;
  pos[u]=(x-200-cx)*depth/focal;
  pos[u+1]=(200-y-cy)*depth/focal;
  pos[u+2]=chunk?163-depth:-depth;
  // Combine diffuse, broad subsurface highlights, crevice shadows and
  // sharper reflected light on the elastic amber. Shared by both renderers.
  const dx=(west-east)*.235,dy=(south-north)*.235;
  const inv=1/sqrt(1+dx*dx+dy*dy),diff=clamp((-.42*dx+.64*dy+.64)*inv);
  const spec=clamp((-.207*dx+.367*dy+.907)*inv);
  const polish=(k===1?112:k===3?24:23)*spec**(k===1?30:14);
  const ao=clamp(.5+(z-dome)*.133,.1,.77);
  const base=colors[k];
  const strength=z?(.47+.46*diff+.30*ao+.148*height/43+tone)*(1-.29*seam)*(1-.21*field.stress[i]):.35;
  const fresh=clamp((field.original[i]-z)*.13);
  const edge=(z>0?clamp((z-dome)/5):0);
  const gloss=polish+(1-inv)*edge*22+lift*.85;
  rgb[u]=base[0]*strength+gloss+fresh*19;
  rgb[u+1]=base[1]*strength+gloss*.91+fresh*20;
  rgb[u+2]=base[2]*strength+gloss*.71+fresh*14;
  light[u]=linear[rgb[u]];light[u+1]=linear[rgb[u+1]];light[u+2]=linear[rgb[u+2]];
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.BufferAttribute(pos,3));
 geo.setAttribute('color',new T.BufferAttribute(light,3));
 geo.setIndex(new T.BufferAttribute(ind.slice(0,last),1));geo.userData.rgb=rgb;
 return geo;
}
function createThread(){
 const pos=[],tri=[],rgb=[];
 for(let i=0;i<17;i++)for(let j=0;j<9;j++){
  const u=cos(j*PI/4);
  pos.push(0,0,0);rgb.push(239+u*28,155+u*66,53+u*42);
  const n=i*9+j;
  if(i&&j)tri.push(n-1,n-10,n,n-10,n-9,n);
 }
 const strand=coloredMesh(pos,tri,rgb);
 strand.frustumCulled=false;return strand;
}
function threadShape(obj,x,y,dx,dy,stretch,offset,focal){
 const pos=obj.geometry.attributes.position;
 const d=hypot(dx,dy)||1,slack=5+7*(1-stretch);
 for(let i=0;i<=16;i++){
  const t=i/16;
  const r=(.67+2.1*(1-stretch)+3.8*(2*t-1)**6)*(offset?.53:1);
  for(let j=0;j<9;j++){
   const a=j*PI/4,shade=r*cos(a)+offset*(1-t*.36);
   const depth=135-t*21+r*sin(a);
   pos.setXYZ(i*9+j,(x+dx*t+shade*dy/d-200)*depth/focal,
    (200-y-dy*t+shade*dx/d-slack*sin(t*PI))*depth/focal,-depth);
  }
 }
 pos.needsUpdate=true;
}
export class Scope{
 constructor(canvas,lowMotion=false){
  this.el=canvas;this.lite=lowMotion;
  this.scene=new T.Scene();
  this.scene.background=new T.Color(0x301421);
  this.cam=camera();moveCamera(this.cam,1,0);
  this.scene.add(this.cam);
  this.focal=this.cam.projectionMatrix.elements[5]*200;
  this.wall=lining(1,true);this.wall.illuminate(this.cam,0);
  this.wall.mesh.traverse(m=>m.userData.fixed=true);this.scene.add(this.wall.mesh);
  this.wax=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
  this.wax.frustumCulled=false;this.cam.add(this.wax);
  this.tools=[1,0,2].map(i=>buildTool(i));
  for(const g of this.tools)this.cam.add(g);
  this.thread=[createThread(),createThread(),createThread()];
  for(const g of this.thread)this.cam.add(g);
  this.flying=[];this.rev=0;
  try{
   const gl=canvas.getContext('webgl2',{antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:'low-power'});
   if(gl)this.gpu=new T.WebGLRenderer({canvas,context:gl,preserveDrawingBuffer:true,antialias:true});
  }catch{}
  if(!this.gpu)this.software();
  else canvas.addEventListener('webglcontextlost',()=>{if(this.gpu)this.software()});
 }
 software(){
  if(this.soft)return;
  const copy=this.el.cloneNode(false);
  this.el.replaceWith(copy);this.el=copy;
  this.gpu?.dispose();this.gpu=null;
  this.soft=new Software(copy);
  if(this.size)this.resize(this.size);
 }
 resize(size){
  this.size=size;
  const resolution=clamp(Math.round(size*min(2,devicePixelRatio)),420,this.gpu?1110:690);
  if(this.gpu)this.gpu.setSize(resolution,resolution,false);else this.soft.resize(resolution);
  this.rev++;
 }
 reset(){
  this.field=null;
  this.flying.forEach(p=>{this.cam.remove(p.mesh);p.mesh.geometry.dispose()});
  this.flying.length=0;
 }
 update(f){
  if(this.field!==f||this.version!==f.version){
   this.field=f;this.version=f.version;
   this.wax.geometry.dispose();
   this.wax.geometry=surface(f,this.focal);
   this.wax.visible=!f.clean;
   this.wax.userData.fixed=!f.grip;
   this.rev++;
  }
  const grip=f.grip;
  for(let i=0;i<3;i++){
   const t=this.thread[i];
   t.visible=!!grip&&grip.len>7;
   if(t.visible)threadShape(t,grip.x,grip.y,grip.dx,grip.dy,clamp(grip.len/grip.length),[0,7,-5][i],this.focal);
  }
  for(const p of f.pieces.splice(0)){
   const mesh=new T.Mesh(surface(f,this.focal,p),this.wax.material);
   mesh.frustumCulled=false;this.cam.add(mesh);
   this.flying.push({mesh,age:0,p});
  }
 }
 frame(dt,f,tool,tip,down){
  this.update(f);
  for(let j=this.flying.length-1;j>=0;j--){
   const b=this.flying[j],{mesh,p}=b;
   b.age+=dt;
   const u=clamp(b.age/(this.lite?.32:p.ratio>.11?1.07:.68));
   const fall=p.reason==='fall',z=163-u*(fall?41:75);
   const x=p.x+p.dx+u*(fall?32*p.spin:p.dx*.93+24);
   const y=p.y+p.dy+(fall?225*u*u-12*u:p.dy*u*.48-65*sin(u*PI)+196*u*u*u);
   mesh.position.set((x-200)*z/this.focal,(200-y)*z/this.focal,-z);
   mesh.rotation.set(.72*u,p.spin*u,p.spin*u*1.8);
   mesh.scale.setScalar((1-clamp((u-.57)/.43)**2)*(1-.19*u));
   if(u>=1){this.cam.remove(mesh);mesh.geometry.dispose();this.flying.splice(j,1)}
  }
  this.tools.forEach((t,i)=>t.visible=i===tool&&!!tip);
  if(tip){
   const obj=this.tools[tool],z=99,k=z/this.focal;
   const angle=clamp(.55-(tip.y-200)*.0013,.32,.8);
   const inset=tool===0?9:tool===1?4:0;
   obj.position.set((tip.x-200-inset*cos(angle))*k,(200-tip.y+inset*sin(angle))*k,-z);
   obj.rotation.set(0,0,-angle);obj.rotateY(-.95);
   obj.scale.setScalar(k*(down?.76:.84));
   obj.userData.close?.(down?.89:0);
  }
  if(this.gpu)this.gpu.render(this.scene,this.cam);else this.soft.render(this.scene,this.cam,this.rev);
 }
}

