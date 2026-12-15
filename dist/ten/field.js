// Depth in each column is continuous. Invalidating a column changes both the
// rendered surface and the graph that carries the load to the canal wall.
export const N=157, STEP=2, ORIGIN=200-(N-1)*STEP/2, CELLS=N*N;
export const X=i=>ORIGIN+(i%N)*STEP,Y=i=>ORIGIN+Math.floor(i/N)*STEP;
export const clamp=(v,lo=0,hi=1)=>Math.min(hi,Math.max(lo,v));
export const mix=(a,b,u)=>a+(b-a)*u;
const {sin,cos,hypot,exp,abs,max,min,floor,sqrt,PI}=Math;
export function random(seed){
 return ()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
}
const sizes=[.74,1.08,.89,.60]; // brittle crust, amber, caramel core, paper
function valueNoise(rng){
 const grid=Float32Array.from({length:65536},()=>rng()-.5);
 return (x,y)=>{
  const a=floor(x),b=floor(y),i=(a&255)+(b&255)*256,j=((a+1)&255)+(b&255)*256;
  let u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);
  return mix(mix(grid[i],grid[j],u),mix(grid[(i+256)&65535],grid[(j+256)&65535],u),v);
 };
}
const directions=[1,-1,N,-N];
export class Plug{
 constructor(seed=19){
  this.seed=seed;this.rng=random(seed);this.version=1;
  const rng=this.rng,noise=valueNoise(rng),phase=rng()*6.28;
  for(const k of ['height','original','tone','seam','weight','strength','stress'])this[k]=new Float32Array(CELLS);
  for(const k of ['kind','patch','root','seen','held'])this[k]=new Uint8Array(CELLS);
  this.queue=new Int32Array(CELLS);
  this.mass=0;this.area=0;this.air=0;this.totalWeight=0;this.roots=[];
  this.grains=[];this.pieces=[];this.flakes=0;this.largest=0;this.chain=0;this.whole=0;
  this.grip=null;this.lastType=0;this.pending=0;this.lost=0;
  // Warped cells produce irregular seams. The wall only binds at broad
  // pressure points, leaving the inner crust free if its supports are cut.
  const nuclei=[[0,-6,1]];
  for(let band=1;band<=2;band++){
   const n=band===1?6:10;
   for(let j=0;j<n;j++){
    const a=phase+2*PI*(j+rng()*.31)/n+band*.3,r=(band===1?61:112)+rng()*22;
    nuclei.push([r*cos(a),r*sin(a),[0,2,3,0,1,2,3,1,0,2][(j+band*2)%10]]);
   }
  }
  for(let i=0;i<CELLS;i++){
   const x=X(i)-200,y=Y(i)-201;
   const a=Math.atan2(y,x),d=hypot(x,y*1.055),r=125+9*sin(a*3+phase)+10*cos(5*a-.48*phase)+5*sin(8*a+2)+3*cos(13*a+phase)+10*noise(x/14,y/14);
   const margin=r-d;
   if(margin<.4)continue;
   const b=noise(x/38,y/35),wrinkle=noise(x/12,y/11),fuzz=noise(x/4,y/4);
   const u=x+27*noise(x/32,y/42)+9*wrinkle+4*sin(y*.13+phase),v=y+22*noise(x/47-30,y/34+21)+9*noise(x/16,y/22);
   let near=1e5,next=1e5,idx=0;
   for(let j=0;j<nuclei.length;j++){
    const q=nuclei[j],delta=(u-q[0])**2+(v-q[1])**2;
    if(delta<near){next=near;near=delta;idx=j}else if(delta<next)next=delta;
   }
   const kind=nuclei[idx][2],gap=(sqrt(next)-sqrt(near))*.5;
   const crust=kind===0||kind===3;
   const seam=exp(-gap*.5);
   const ridge=cos(.6*(x*.24+y*.42+3.5*cos(x*.1+phase)+6*b));
   const terrace=kind===3?2.4*ridge:crust?1.5*ridge:.6*ridge;
   const h=(15+19*clamp(margin/64)+[0,8,2,-3][kind]+b*14+9*exp(-near/1040)+
    (crust?4:2)*wrinkle+terrace+(crust?1.7:.8)*fuzz)*(1-.26*seam)*sqrt(clamp(margin/18));
   this.original[i]=this.height[i]=max(1,h);
   this.seam[i]=seam;this.kind[i]=kind;this.patch[i]=1+idx;
   this.tone[i]=b*.26+wrinkle*.16+fuzz*(crust?.26:.12)+ridge*.035+rng()*.048;
   this.strength[i]=sizes[kind]*(1-.35*seam)*(.95+.3*b);
   this.weight[i]=.16+1.6*exp(-d*d/5700);
   this.totalWeight+=this.weight[i];this.mass+=this.height[i];this.area++;
   // Seven roots in separated arcs. Outside a root an incision genuinely
   // severs the material instead of decrementing a boss hit counter.
   if(margin<11&&cos(7*a+phase)>.57){
    this.root[i]=1;this.roots.push(i);
   }
  }
  this.start=this.mass;
  // Small loose pieces can be moved independently from the very first frame.
  for(let j=0;j<91;j++){
   const a=phase+floor(j/19)*1.47+rng()*.44,r=105+36*rng();
   this.grain(200+r*cos(a),200+r*sin(a),0,0,j%4,0,true);
  }
 }
 get fraction(){return clamp(1-this.mass/this.start)}
 get openness(){return clamp(this.air/this.totalWeight)}
 get clarity(){return clamp(.14*this.fraction+.86*Math.pow(this.openness,.39))}
 get clean(){return this.mass<=.01}
 surface(i){return this.height[i]>.58*this.original[i]?this.kind[i]:this.height[i]>.29*this.original[i]?2:0}
 visit(x,y,r,fn){
  const l=max(1,Math.ceil((x-r-ORIGIN)/STEP)),t=max(1,Math.ceil((y-r-ORIGIN)/STEP));
  const w=min(N-2,floor((x+r-ORIGIN)/STEP)),h=min(N-2,floor((y+r-ORIGIN)/STEP));
  for(let b=t;b<=h;b++)for(let a=l;a<=w;a++){
   const i=a+b*N,d2=(X(i)-x)**2+(Y(i)-y)**2;
   if(d2<=r*r&&this.height[i])fn(i,d2);
  }
 }
 nearest(x,y,r=12){
  let k=-1,best=Infinity;
  this.visit(x,y,r,(i,d)=>{if(d<best){best=d;k=i}});
  return k;
 }
 lower(i,depth){
  const h=this.height[i];if(!h)return 0;
  const remains=h-depth;
  this.height[i]=remains<1.35?0:remains;
  const amount=h-this.height[i];
  this.mass-=amount;
  if(!this.height[i]){
   this.air+=this.weight[i];this.lost++;
  }
  return amount;
 }
 // Each swept disk removes a bowl-shaped cross section. Integrate by
 // distance rather than event count, even with sparse touch events.
 sweep(x,y,toX,toY,speed=140,tool=0){
  const d=hypot(toX-x,toY-y);if(!d)return 0;
  const steps=Math.ceil(d/3.4);let total=0;
  for(let j=1;j<=steps;j++){
   total+=this.dig(mix(x,toX,j/steps),mix(y,toY,j/steps),d/steps,speed,tool);
  }
  return total;
 }
 dig(x,y,travel,speed,tool=0){
  const fast=clamp(speed/420),r=tool===2?24:(19+fast*4.5);
  let removed=0,origin=-1,closest=Infinity;
  this.visit(x,y,r,(i,d)=>{
   const layer=this.surface(i),wear=this.height[i]/this.original[i],edge=this.seam[i];
   let power=travel*(.87+fast*.31)/this.strength[i];
   if(tool===2){
    // Vacuum readily dislodges light fragments, but cannot cut sealed rock.
    const soft=layer===3||wear<.35||this.height[i]<10;
    if(!soft&&layer!==1)return;
    power=travel*(soft?.93:.16);
   }else if(layer===0&&fast>.57)power*=1+.68*edge+this.tone[i]*.5;
   const dz=this.lower(i,power*(1-d/(r*r))**1.45);
   if(dz&&d<closest){closest=d;origin=i;this.lastType=layer}
   removed+=dz;
  });
  if(removed){
   this.pending+=removed;this.version++;
   if(this.pending>540&&origin>=0){
    const n=min(7,floor(this.pending/540));this.pending%=540;
    for(let j=0;j<n;j++)this.grain(X(origin),Y(origin),this.rng()*128-64,-35-94*this.rng(),this.lastType);
   }
  }
  return removed;
 }
 grain(x,y,vx,vy,k,z=0,rest=false){
  const rng=this.rng;
  if(this.grains.length>=360)this.grains.splice(0,18);
  this.grains.push({x,y,vx,vy,k,z,rest,r:1.1+3.6*rng()**1.8,spin:rng()*6,tilt:.32+.55*rng(),life:0});
 }
 // Dynamic loose grains on the curved floor, with finite-inertia suction.
 grainsStep(dt,tip,tool){
  let moving=false,n=0,sucked=0;
  for(const p of this.grains){
   p.life+=dt;
   const dx=(tip?.x??1e4)-p.x,dy=(tip?.y??1e4)-p.y,d=hypot(dx,dy);
   const suction=tip&&tool===2&&d<109;
   const radius=149-p.r-((p.tilt-.32)*27);
   // A flake rests on surviving matter or on the curved lower wall.
   // Cutting the supporting surface frees it, even if the tool missed it.
   const supported=()=>this.nearest(p.x,p.y,4)>=0||hypot(p.x-200,p.y-201)>=radius-.6;
   if(p.rest&&!supported())p.rest=false;
   if(suction){
    if(d<11){sucked++;continue}
    p.rest=false;
    const k=(1-d/115)**1.6*dt*3900/d;
    const orbit=.43*clamp((d-9)/40);
    p.vx+=(dx-dy*orbit)*k;p.vy+=(dy+dx*orbit)*k;
    p.z=clamp(1-d/75);
   }else if(tip&&d<19&&tool===0&&p.life>.1){
    p.rest=false;p.vx-=dx*4;p.vy-=dy*5;p.vy-=16;
   }
   if(!p.rest){
    moving=true;
    const damping=Math.exp(-(suction?5+5*p.z:1.95)*dt);
    p.vx*=damping;p.vy=p.vy*damping+(suction?0:290*dt);
    p.x+=dt*p.vx;p.y+=dt*p.vy;p.spin+=dt*p.vx*.055;
    const u=p.x-200,v=p.y-201,dist=hypot(u,v);
    if(dist>radius){
     const nx=u/dist,ny=v/dist,out=max(0,nx*p.vx+ny*p.vy);
     p.x=200+nx*radius;p.y=201+ny*radius;
     p.vx-=1.32*out*nx;p.vy-=1.32*out*ny;
     if(!suction){p.vx*=.73;p.vy*=.73;if(hypot(p.vx,p.vy)<14||p.life>2.2)p.rest=true}
    }
    if(!suction&&p.life>.34&&p.y>208&&this.rng()<dt*1.7&&supported())p.rest=true;
   }
   this.grains[n++]=p;
  }
  this.grains.length=n;this.moving=moving;return sucked;
 }
 // Breadth-first search is shared by tensile patches and support failure.
 flood(seed,patch=0){
  let t=1;const {queue,seen,height}=this;
  seen[seed]=1;queue[0]=seed;
  for(let head=0;head<t;head++){
   const i=queue[head];
   for(const d of directions){
    const j=i+d;
    if(!seen[j]&&height[j]&&(!patch||this.patch[j]===patch)){
     seen[j]=1;queue[t++]=j;
    }
   }
  }
  return t;
 }
 separate(indices,reason,dx=0,dy=0){
  if(!indices.length)return;
  let mass=0,sx=0,sy=0,kind=0;
  const cells=[];
  for(const i of indices){
   const h=this.height[i];if(!h)continue;
   const k=this.surface(i);
   cells.push(i,h,k);mass+=h;sx+=X(i)*h;sy+=Y(i)*h;kind=k;
   this.lower(i,h);
  }
  if(!mass)return;
  const x=sx/mass,y=sy/mass,ratio=mass/this.start;
  if(cells.length>42){
   this.pieces.push({x,y,mass,ratio,kind,cells,reason,dx,dy,spin:this.rng()-.5});
   this.largest=max(this.largest,ratio);
   if(reason==='fall'&&ratio>.004)this.chain++;
   if(reason==='peel')this.whole++;
  }
  for(let j=0;j<min(24,Math.ceil(cells.length/40));j++)
   this.grain(x+dx,y+dy,this.rng()*170-85,-this.rng()*90,kind);
  this.version++;
 }
 settle(force=false){
  if(!this.lost&&!force)return;
  const {seen,height,queue,roots}=this;
  seen.fill(0);
  for(const root of roots)if(height[root]&&!seen[root])this.flood(root);
  for(let i=0;i<CELLS;i++)if(height[i]&&!seen[i]){
   const size=this.flood(i);
   this.separate(queue.subarray(0,size),'fall');
  }
  // Finish wisps left on the rim so the last millimetre never blocks play.
  if(this.mass<this.start*.018){
   let size=0;
   for(let i=0;i<CELLS;i++)if(height[i])queue[size++]=i;
   this.separate(queue.subarray(0,size),'fall');
   this.mass=0;
  }
  this.lost=0;
 }
 gripAt(x,y){
  const i=this.nearest(x,y,15);
  if(i<0)return false;
  this.seen.fill(0);this.held.fill(0);
  const ids=this.queue.slice(0,this.flood(i,this.patch[i]));
  let sx=0,sy=0;
  for(const k of ids){this.held[k]=1;sx+=X(k);sy+=Y(k)}
  const kind=this.surface(i),soft=kind===1;
  const length=(soft?91:kind===3?62:74)*(.77+min(.56,ids.length/2200))*(1-this.stress[i]*.46);
  this.grip={i,ids,kind,x,y,cx:sx/ids.length,cy:sy/ids.length,dx:0,dy:0,len:0,length,age:0,speed:0};
  this.version++;return true;
 }
 stretch(x,y,dt){
  const p=this.grip;if(!p)return '';
  p.age+=dt;
  const dx=x-p.x,dy=y-p.y,len=hypot(dx,dy);
  p.speed=mix(p.speed,max(0,(len-p.len)/max(dt,.006)),1-exp(-dt*19));
  p.dx=dx;p.dy=dy;p.len=len;
  this.version++;
  const snap=p.kind===1?475:p.kind===3?355:410;
  const torn=p.speed>snap&&len>max(23,p.length*.33)&&p.ids.length>110;
  if(!torn&&len<p.length)return '';
  // A fast pull tears the flap off near its grip. A slow peel frees the
  // full connected piece. The opening is exactly the footprint removed.
  let ids=p.ids;
  if(torn){
   const r=clamp(17+sqrt(p.ids.length)*.3,19,34);
   ids=ids.filter(i=>hypot(X(i)-p.x,Y(i)-p.y)<r);
   for(const i of p.ids)this.stress[i]=clamp(this.stress[i]+.21);
  }
  this.separate(ids,torn?'tear':'peel',dx*.7,dy*.7);
  this.release();this.settle(true);
  return torn?'tear':'peel';
 }
 release(){
  const p=this.grip;if(!p)return;
  for(const k of p.ids)this.stress[k]=clamp(this.stress[k]+min(.27,p.len/p.length*.28));
  this.grip=null;this.held.fill(0);this.version++;
 }
}

