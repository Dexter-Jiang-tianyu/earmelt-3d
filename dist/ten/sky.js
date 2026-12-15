import {random,clamp} from './field.js';
const {sin,cos,PI}=Math;
// The skyline is rendered once at each viewport size.
export function twilight(el){
 const g=el.getContext('2d'),w=el.clientWidth,h=el.clientHeight,ratio=Math.min(devicePixelRatio,2);
 el.width=w*ratio;el.height=h*ratio;g.scale(ratio,ratio);
 const rng=random(317),grad=g.createLinearGradient(0,0,0,h);
 ['#181d48','#353776','#7261ac','#e891ab','#512f6d'].forEach((c,i)=>grad.addColorStop([0,.35,.59,.81,1][i],c));
 g.fillStyle=grad;g.fillRect(0,0,w,h);
 const glow=(x,y,r,c)=>{
  const a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,'transparent');
  g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r);
 };
 glow(w*.78,h*.72,h*.56,'#ffb5a75e');
 for(let i=0;i<Math.min(310,w*h/4600);i++){
  const x=rng()*w,y=rng()*.68*h,r=.5+rng()**3*1.5;
  g.fillStyle=['#ffd694bf','#fff9e0','#dbcbffaf'][i%3];
  if(i%11){
   g.beginPath();g.arc(x,y,r,0,2*PI);g.fill();continue;
  }
  glow(x,y,r*14,'#ffe8cb65');
  g.beginPath();
  for(let j=0;j<8;j++){
   const l=(j%2?.99:5)*r;
   g.lineTo(x+.7*cos(j*PI/4)*l,y+sin(j*PI/4)*l);
  }
  g.closePath();g.fillStyle='#ffe4a4eb';g.fill();
 }
 for(let i=0;i<15;i++){
  const x=w*rng(),y=h*(.53+rng()*.23),r=w*(.04+rng()*.19);
  g.fillStyle='#ffd6e114';g.beginPath();
  g.moveTo(x-r,y);g.bezierCurveTo(x-r*.6,y+2,x-r*.4,y-r*.12,x-r*.21,y-r*.05);
  g.bezierCurveTo(x+r*.12,y-r*.14,x+r*.1,y+r*.015,x+r,y);
  g.quadraticCurveTo(x,y+5,x-r,y);g.fill();
 }
 for(let i=0;i<2;i++){
  g.beginPath();g.moveTo(0,h);
  for(let x=0;x<w+36;x+=34){
   g.lineTo(x,h*(.725+i*.059+.029*sin(x*.019+i)+.032*sin(x*.0071-i)+.028*rng()));
  }
  g.lineTo(w,h);g.fillStyle=['#74619b','#574d89'][i];g.fill();
 }
 const u=Math.min(1.6,Math.max(.56,h/820));
 for(let d=0;d<3;d++){
  for(let x=-35;x<w;){
   const b=(22+48*rng())*u*(d+1)*.81,y=(.73+d*.095+rng()*.085)*h;
   const base=['#56447b','#373564','#21234d'][d];
   g.fillStyle=base;g.fillRect(x,y,b+1,h);
   g.fillRect(x+b*.18,y-b*.17,b*.11,b*.24);
   if(d||rng()<.5){
    g.beginPath();g.moveTo(x-5,y+1);g.lineTo(x+b*.5,y-b*(.14+rng()*.26));g.lineTo(x+b+4,y+1);g.fill();
   }
   if(rng()<.17){
    g.fillRect(x+b*.76,y-44*u,1.7*u,45*u);g.fillRect(x+b*.76-9*u,y-38*u,19*u,1.7*u);
   }
   const ww=Math.max(2,3.7*u*(d+1));
   for(let j=x+b*.14;j<x+b*.92-ww;j+=ww*2.15)for(let k=y+ww;k<h;k+=ww*2.9){
    if(rng()<.59)continue;
    g.fillStyle=rng()<.6?'#ffcb86be':'#f9a09d80';g.fillRect(j,k,ww,ww*1.37);
    if(rng()<.3)glow(j+ww*.5,k+ww*.6,ww*2.7,'#ffb57c4b');
   }
   x+=b;
  }
 }
 const mist=g.createLinearGradient(0,h*.78,0,h);mist.addColorStop(0,'#17123700');mist.addColorStop(1,'#161234ac');
 g.fillStyle=mist;g.fillRect(0,0,w,h);
}
export function wave(el,t,clarity,playing){
 const g=el.getContext('2d');g.clearRect(0,0,400,132);
 const color=g.createLinearGradient(0,0,400,0);
 ['#ffc9a4','#fff6ca','#bcffe7'].forEach((c,i)=>color.addColorStop(i*.5,c));
 g.strokeStyle=color;g.lineWidth=6;g.lineCap='round';
 const v=(playing?.48+clarity*.52:0);
 g.beginPath();
 for(let j=0;j<39;j++){
  const x=10+10*j,k=sin(PI*j/38),y=1+v*(4+k*(22+15*sin(t*4+j*.37)+14*cos(t*2-j*1.37)+10*sin(t*2.5+j*.8)));
  g.moveTo(x,66-y);g.lineTo(x,66+y);
 }
 g.stroke();
}
const shades=['#de9548','#ed9b22','#ad5a22','#faca79'];
export function chips(g,f,tip,fade,t){
 g.clearRect(0,0,400,400);
 if(fade>=1)return;
 if(tip){
  g.save();g.translate(tip.x,tip.y);g.rotate(-t*5);g.lineWidth=1.05;
  for(let i=0;i<6;i++){
   g.rotate(PI/3);
   g.beginPath();g.moveTo(8,1);g.quadraticCurveTo(20,14,42+6*(i%3),-5);
   g.strokeStyle=i%2?'#fff8da99':'#ffffef4a';g.stroke();
  }
  g.restore();
 }
 for(const p of f.grains){
  const z=p.z,r=p.r*(1-z*.55)*(1-fade);
  if(r<.35)continue;
  const x=p.x+fade*(200-p.x),y=p.y+fade*fade*200;
  if(z>.08){
   g.beginPath();g.moveTo(x,y);g.lineTo(x-p.vx*.025,y-p.vy*.025);
   g.strokeStyle='#fff0b09c';g.lineWidth=Math.min(r,2);g.stroke();
  }
  g.save();g.translate(x,y);g.rotate(p.spin);g.scale(r,r*p.tilt);
  g.beginPath();g.moveTo(-1,-.2);g.lineTo(-.58,-.93);g.lineTo(.58,-.87);g.lineTo(1,.02);g.lineTo(.51,1.12);g.lineTo(-.7,.73);g.closePath();
  g.fillStyle=shades[p.k];g.lineWidth=.42;g.strokeStyle='#743011b0';g.stroke();g.fill();
  g.fillStyle='#ffefae';g.beginPath();g.moveTo(-1,-.2);g.lineTo(-.58,-.93);g.lineTo(.58,-.87);g.lineTo(.27,-.3);g.fill();
  g.restore();
 }
}
