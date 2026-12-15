import {raster,makeCanvas} from '../raster.js';
import {random} from '../cases.js';
// Draw a small orthographic impression of the extracted mesh. Placement
// and size stay stable for the current visit, even when the camera moves.
export class Tray{
 constructor(canvas){this.canvas=canvas;this.g=canvas.getContext('2d');this.reset()}
 reset(){
  this.g.clearRect(0,0,520,320);this.placed=0;
  this.rng=random(238813);
 }
 deposit(b){
  const o=b.mesh;
  o.rotation.set(.65*(this.rng()-.5),.6*(this.rng()-.5),this.rng()*1.9-.95);
  o.position.set(0,0,0);o.scale.setScalar(1);
  const image=makeCanvas(raster(o,2.2));
  const i=this.placed++,g=this.g;
  const size=(b.kind==='plug'?205:b.kind==='amber'?141:115)*Math.pow(b.ratio,.34);
  const k=size/Math.max(image.width,image.height);
  const x=[164,319,239,109,369,247,165,344,399,135][i%10]+(this.rng()-.5)*40;
  const y=[122,160,224,188,110,88,219,209,181,97][i%10]+(this.rng()-.5)*31;
  g.save();g.translate(x,y);g.scale(k,k);
  g.shadowColor='#4a2a3b77';g.shadowBlur=7;g.shadowOffsetY=6;
  g.drawImage(image,-image.width/2,-image.height/2);g.restore();
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
   this.canvas.animate?.([{transform:'translateY(0)'},{transform:'translateY(3px)'},{transform:'translateY(0)'}],{duration:220});
 }
 dust(n){
  const g=this.g;
  while(n--){
   const x=256+(this.rng()-.5)*362,y=207+this.rng()*49;
   const r=2+this.rng()*4.6;
   g.save();g.translate(x,y);g.rotate(this.rng()*3);
   g.beginPath();g.ellipse(0,0,r,.62*r,0,0,2*Math.PI);
   g.fillStyle='#d58729';g.strokeStyle='#894114';g.lineWidth=1;g.fill();g.stroke();g.restore();
  }
 }
}
