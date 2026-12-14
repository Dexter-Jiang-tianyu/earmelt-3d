import * as T from './three.js';

const {sin,cos,sqrt,PI,exp,max,min,pow}=Math, TAU=PI*2;
const clamp=t=>max(0,min(1,t)), bell=(t,w)=>exp(-t*t/(w*w));
export function palette(stops,t) {
 let i=1;while(i<stops.length-1&&t>stops[i][0])++i;
 const a=stops[i-1],b=stops[i],f=clamp((t-a[0])/(b[0]-a[0]));
 return [a[1]+f*(b[1]-a[1]),a[2]+f*(b[2]-a[2]),a[3]+f*(b[3]-a[3])];
}
const silver=[[-1,96,82,126],[-.91,194,177,205],[-.78,245,227,216],[-.60,148,133,160],[-.36,80,81,122],[-.17,117,132,159],[.02,192,205,218],[.27,225,233,244],[.53,255,255,255],[.63,244,255,255],[.77,181,195,220],[.89,149,164,204],[1,249,255,255]];
const lilac=[[-1,118,82,177],[-.84,139,96,205],[-.62,127,82,193],[-.36,156,116,222],[.04,180,143,242],[.46,208,180,255],[.68,230,209,255],[.87,200,170,253],[1,239,226,255]];
const mint=[[-1,51,133,157],[-.82,72,169,174],[-.54,43,164,168],[-.21,80,192,187],[.34,119,226,207],[.64,204,255,240],[.84,138,234,223],[1,223,255,247]];
const peach=[[-1,186,88,113],[-.79,228,120,146],[-.46,231,105,131],[.07,251,143,160],[.42,255,172,187],[.66,255,223,224],[.81,255,179,186],[1,255,234,214]];
const milk=[[-1,134,123,161],[-.85,220,207,233],[-.44,197,190,222],[.12,244,246,255],[.68,255,255,255],[1,204,217,245]];
const gold=[[-1,176,84,42],[-.87,255,209,110],[-.58,199,106,40],[-.31,216,138,51],[.13,255,206,112],[.47,255,252,196],[.72,255,184,54],[1,255,250,167]];
const metal=(c,t,brightness)=>palette(c,t).map(x=>x*brightness);
const toLinear=new Float32Array(Array.from({length:256},(_,i)=>T.ColorManagement.toWorkingColorSpace(new T.Color(i/255,i/255,i/255),T.SRGBColorSpace).r));
export function coloredMesh(p,idx,colors){
 const geo=new T.BufferGeometry(), rgb=new Uint8ClampedArray(colors);
 geo.userData.rgb=rgb;
 geo.setIndex(idx);
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(Float32Array.from(rgb,x=>toLinear[x]),3));
 geo.computeVertexNormals();
 return new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
}
function connect(indices,a,b,c,d){indices.push(a,b,c,b,d,c)}
// Lathed segments with a bent centerline and a continuous softbox reflection.
function lathe(group,profiles,shade=silver,n=60,finish=null){
 let p=[],idx=[],col=[];
 for(let i=0;i<profiles.length;i++){
  const [x,r,y=0,z=0,depth=1,shadeBias=1]=profiles[i];
  let left=profiles[max(0,i-1)],right=profiles[min(profiles.length-1,i+1)];
  let slope=Math.atan2(right[1]-left[1],right[0]-left[0]);
  for(let j=0;j<n;j++){
   let a=TAU*j/n,v=cos(a),h=sin(a);
   p.push(x,y+v*r,z+h*r*depth);
   let tint=v*.96+sin(slope)*.14+sin(x*.013)*.035;
   let value=(1+sin(slope)*.13-.14*(1-cos(slope)))*shadeBias;
   let c=metal(shade,tint,value);
   if(finish)c=finish(c,x,v,h,slope);
   col.push(...c);
   let a0=(i-1)*n+j,a1=(i-1)*n+(j+1)%n;
   if(i)connect(idx,a0,a1,a0+n,a1+n);
  }
 }
 const m=coloredMesh(p,idx,col);group.add(m);return m;
}
function handle(g,start,r,mat,end,offset=0){
 let px=[[start-5,r*.68],[start-4,r*.82],[start-2,r*.96],[start,r],[start+4,r],[start+10,r],[start+15,r]];
 for(let i=0;i<10;i++){
  const x=start+20+i*13;
  px.push([x,r],[x+2,r-.65],[x+3.8,r-1.75],[x+5,r-1.85],[x+7,r-.8],[x+9,r]);
 }
 px.push([start+160,r],[start+180,r],[start+204,r],[start+220,r],[end-37,r],[end-19,r*.92],[end-7,r*.7],[end,r*.35],[end+1,.01]);
 lathe(g,px.map(([x,w])=>[x,w,offset]),mat,52,(c,x,v,h,slope)=>{
  let shine=bell(v-.54,.08)*.54*clamp((x-start)/12)*clamp((end-x)/16);
  return c.map(y=>y+(255-y)*shine);
 });
 const band=(x,m)=>lathe(g,[[x,r*.94,offset],[x+1,r+.45,offset],[x+3,r+1,offset],[x+7,r+1,offset],[x+8,r+.3,offset],[x+9,r*.97,offset]],m);
 band(start+1,silver);band(start+171,silver);
}
function arm(side){
 const g=new T.Group();
 // Hinge at the far end. Each prong rotates separately around the pivot.
 const row=[[0,.2,19],[1,3,19],[4,5,19.5],[11,6,21],[22,6,24],[36,6.5,27],[55,7,29.6],[77,8,31],[106,10.5,32],[145,12,32],[185,13,31],[228,13,30],[320,14,25],[446,15,20],[570,16,16],[653,15,15],[672,13,13],[684,6,6],[686,.5,1]];
 lathe(g,row.map(([x,r,y])=>[x,r,y*side,0,1.1]),silver,64,(c,x,v,h)=>{
  let shade=1-(side*v<0?.11:0)*clamp((x-100)/140);
  return c.map(y=>y*shade);
 });
 const pad=new T.Group();
 handle(pad,208,17.8,lilac,634);
 pad.position.set(0,side*42,4);pad.rotation.z=-side*.041;g.add(pad);
 return g;
}
export function buildTool(index,pro=false){
 let g=new T.Group();
 if(!index){
  const a=arm(1),b=arm(-1);g.add(a,b);
  if(pro){
   const mid=arm(1);mid.rotation.x=1.57;g.add(mid);
   lathe(g,[[93,16],[99,19],[115,18],[119,15]],gold);
  }
  g.userData.close=u=>{for(let [m,k] of [[a,1],[b,-1]]){
   const theta=k*u*.023;m.rotation.z=theta;m.position.y=-k*u*14.7;
  }};
 }else if(index===1){
  lathe(g,[[42,2,0,-6],[51,7,0,-5],[55,8,0,-2],[63,8],[92,7],[167,8],[196,13],[206,18],[216,18],[224,0]],silver);
  // A recessed polished bowl, made from concentric elliptical sections.
  const p=[],col=[],idx=[],rings=[[.001,-6],[.2,-6],[.48,-4],[.72,-1],[.86,3],[.95,7],[1,8],[1.02,6],[1,2],[.9,-6],[.6,-11],[.001,-14]];
  let n=90;
  for(let i=0;i<rings.length;i++){
   const [r,z]=rings[i];
   for(let j=0;j<n;j++){
    let a=TAU*j/n,u=r*cos(a),v=r*sin(a);
    p.push(21+34*u,23*v*(1-u*.27),z+10);
    col.push(...metal(silver,i<6?(-.17-v*.84+u*.34):(v*.64-u*.38+.37),i===5||i===6?1.25:.96));
    const k=(i-1)*n+j,l=(i-1)*n+(j+1)%n;
    if(i)connect(idx,k,l,k+n,l+n);
   }
  }
  if(pro){
   const ring=new T.TorusGeometry(29,5,14,70),colors=[];
   for(let i=0;i<ring.attributes.position.count;i++)colors.push(...palette(gold,ring.attributes.normal.getY(i)));
   const rim=coloredMesh(ring.attributes.position.array,Array.from(ring.index.array),colors);
   rim.position.set(14,0,3);rim.scale.x=1.22;g.add(rim);ring.dispose();
   lathe(g,[[70,8],[74,12],[87,12],[91,8]],gold);
  }else g.add(coloredMesh(p,idx,col));
  handle(g,213,25,pro?lilac:mint,647);
 }else{
  lathe(g,[[0,12],[1,15],[6,16],[14,16],[19,13],[67,14],[110,16],[119,20],[133,24],[144,25],[149,28],[155,30],[168,30]],milk);
  lathe(g,[[12,15],[14,17],[18,17],[20,15]],peach);
  lathe(g,[[112,19],[117,23],[121,24],[126,24],[130,23]],silver);
  lathe(g,[[160,28],[165,32],[174,37],[188,38],[202,36],[214,31]],milk);
  if(pro)lathe(g,[[-9,18],[-9,25],[-3,26],[16,20],[30,18],[34,14]],mint);
  handle(g,206,34,pro?mint:peach,602);
 }
 return g;
}
function seedRandom(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
// Closed 3-D surfaces. Noise is evaluated in object space to keep all seams welded.
export function nugget(seed,type,detail=1){
 let rand=seedRandom(seed),p=[],idx=[],col=[],n=detail?86:32,m=detail?49:18;
 let phase=Array.from({length:20},()=>rand()*TAU), hue=type%3;
 const b=phase;
 function surface(u,v,w){
  let a=sin(u*4.8+b[2])*sin(v*5.2+b[4])*cos(w*4.8+b[8]);
  let r=1+.105*a+.12*sin(3.4*u-3.1*v+b[0])*cos(w*4.5+b[1])+.076*sin(6*u+2*v+b[9])*sin(3*w+v*5+b[6]);
  r+=.035*sin(u*9+v*6+b[1])*cos(v*7+w*8+b[3])+.014*cos(w*13+u*14+b[15])*sin(10*v+u*8);
  if(hue===1)r+=.07*a-.12*u*v;
  if(hue===2)r+=.09*sin(3*v+u*2)*w;
  return [u*r,v*r,w*r*(hue===1?.54:.78)];
 }
 for(let i=0;i<=m;i++)for(let j=0;j<n;j++){
  let a=TAU*j/n,lat=PI*i/m;
  let [x,y,z]=surface(cos(a)*sin(lat),sin(a)*sin(lat),cos(lat));
  p.push(x,y,z);
  const k=(i-1)*n+j,l=(i-1)*n+(j+1)%n;
  if(i)connect(idx,k,k+n,l,l+n);
 }
 const shape=new T.BufferGeometry();shape.setAttribute('position',new T.Float32BufferAttribute(p,3));shape.setIndex(idx);shape.computeVertexNormals();
 const normals=shape.getAttribute('normal');
 const colors=[
 [[0,120,48,16],[.2,175,75,18],[.46,232,125,22],[.73,255,169,38],[1,255,216,95]],
 [[0,100,35,18],[.2,146,56,17],[.46,179,69,13],[.73,213,98,17],[1,255,160,33]],
 [[0,141,53,12],[.2,189,92,16],[.46,241,147,18],[.73,255,197,45],[1,255,231,118]]
 ][hue];
 for(let i=0;i<p.length;i+=3){
  let [x,y,z]=p.slice(i,i+3),nx=normals.getX(i/3),ny=normals.getY(i/3),nz=normals.getZ(i/3);
  if(i<n*3){nx=ny=0;nz=1}
  let key=clamp(-.44*nx+.57*ny+.63*nz);
  let lum=.07+.52*key+.15*nz+.13*y-.05*x+.15;
  lum+=.047*sin(19*x-6*y+z*5)*cos(22*y+x*7)+.035*sin(29*x+24*y+37*z);
  let c=palette(colors,lum);
  let spec=pow(clamp(-.36*nx+.49*ny+.793*nz),42)*.97+pow(clamp(.68*nx+.31*ny+.664*nz),50)*.28;
  let rim=pow(clamp(.76*nx-.52*ny+.39*nz),5)*.62;
  for(let j=0;j<3;j++){
   c[j]=c[j]*(1-rim)+[255,163,24][j]*rim;
   c[j]+=([255,248,183][j]-c[j])*spec;
  }
  col.push(...c);
 }
 shape.dispose();return coloredMesh(p,idx,col);
}
export function surfaceMesh(image,depth,[x,y,w,h],slices=140){
 const cols=slices,rows=Math.round(h/w*slices);
 const sheet=new T.PlaneGeometry(w,h,cols,rows);
 const tex=new T.Texture(image);tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;
 let pos=sheet.attributes.position;
 if(depth){
  const canvas=document.createElement('canvas');canvas.width=cols+1;canvas.height=rows+1;
  const ctx=canvas.getContext('2d');ctx.drawImage(depth,0,0,cols+1,rows+1);
  let pixels=ctx.getImageData(0,0,cols+1,rows+1).data;
  for(let i=0;i<pos.count;i++)pos.setZ(i,pixels[i*4]);
  sheet.computeVertexNormals();
 }
 const mesh=new T.Mesh(sheet,new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));
 mesh.position.set(x+w/2,-y-h/2,0);mesh.userData.rect=[w,h];return mesh;
}

// Tapered strand drawn between the pulled mass and its last contact point.
export function buildStrand(){
 const g=new T.Group();
 const amber=[[-1,131,51,13],[-.62,175,73,6],[-.26,220,109,8],[.18,243,143,14],[.53,255,199,61],[.67,255,219,98],[1,239,155,17]];
 let rows=[];
 for(let i=0;i<=36;i++){
  let t=i/36;
  rows.push([t*100,(.75+8*pow(2*t-1,4)+3*pow(t,6))*clamp(1-(1-t)**114-t**114),-1.7*sin(t*PI)]);
 }
 lathe(g,rows,amber,16);
 return g;
}
