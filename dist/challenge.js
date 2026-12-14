// Fictional skill checks. All distances are in game coordinates.
export const PACKED=6;
export const layerNames=['外层','硬芯','后层'];
export const layerOf=p=>p.layer??0;
export function currentLayer(list,zone){
 let first=Infinity;
 for(const p of list)if(!p.gone&&p.zone===zone)first=Math.min(first,layerOf(p));
 return first;
}
export const selectable=(list,zone)=>{const layer=currentLayer(list,zone);return list.filter(p=>!p.gone&&p.zone===zone&&layerOf(p)===layer)};
export function markChallenges(list){
 for(const p of list){
  // Give the player an occasional precision task even in a single-kind scene.
  if(p.core||(p.kind==='plug'&&(p.big||p.zone>0||p.seed%3===1)))p.sealed=true;
  if(p.layer!=null)continue;
  if(['amber','flake','lint'].includes(p.kind)&&(p.idx%3===0&&p.zone!==0||p.seed%7===1))p.fragile=true;
  if(p.kind==='wet'&&p.zone>0&&p.seed%3===0)p.fragile=true;
 }
 return list;
}
export const motionState=()=>({loads:[0,0,0],threat:0,wait:0,phase:'still',left:0,angle:0,power:0});
export function cool(state,dt,inUse=-1){
 for(let i=0;i<3;i++){
  if(inUse===i)continue;
  state.loads[i]=Math.max(0,state.loads[i]-dt*(inUse<0?10:21));
 }
}
export function exert(state,id,seconds,force,level=0,factor=1){
 const old=state.loads[id];
 const gain=([18,17,19][id]*seconds+force)*(1-.06*level)*factor;
 state.loads[id]=Math.min(100,old+gain);
 if(state.loads[id]>=100){state.loads[id]=72;return 'limit'}
 if(old<70&&state.loads[id]>=70)return 'warn';
 return '';
}
// A pressure check is a one-way meter: holding through the green zone hurts.
export function pressure(p,level=0,help=0){
 const span=(p.core?1.72:1.48)+.08*(p.seed%4);
 const low=.42+((p.seed>>>5)%16)*.01-help*.5;
 const width=(p.core?.185:.226)+level*.024+help;
 return {low,high:low+width,span,radius:(p.core?20:23)+level*2.5+help*50};
}
export function releaseCheck(gate,age,drift,hit){
 const f=age/gate.span;
 if(age<.18&&drift<12)return 'probe';
 if(drift>gate.radius||hit>1.14)return 'slip';
 if(f<gate.low)return 'early';
 if(f>gate.high)return 'late';
 return 'ok';
}
export const waveDuration=.85;
export function startle(m,guest,value,severity,rng=Math.random){
 // The next movement has a random delay, even after identical mistakes.
 const distress=value<guest.shake?1:.5;
 m.threat=Math.max(m.threat,Math.min(1,distress+severity*.022));
 if(m.phase==='still'){
  const next=(.48+rng()*1.3)/Math.sqrt(guest.sense);
  m.wait=m.wait>0?Math.min(m.wait,next):next;
 }
}
export function calmMotion(m,delay=0){
 Object.assign(m,{phase:'still',threat:0,left:0,wait:delay,power:0});
}
// Switching tools does not cancel an announced movement. A quiet interval
// follows each pulse so a player can always finish a difficult action.
export function motionTick(m,dt,guest,value,contact,angle,level,rng=Math.random){
 if(m.phase==='still'){
  m.wait=Math.max(0,m.wait-dt);
  if(m.wait>0)return;
  if(!m.threat&&value>=guest.shake)return;
  if(!m.threat)m.threat=.82;
  m.phase='warn';m.duration=1.08+(guest.sense<1?.22:0);m.left=m.duration;
  // Bias towards the occupied side, but use different directions each time.
  m.angle=angle+(rng()-.5)*(contact?2.22:3.8);
  m.power=(.91+rng()*.44)*(.72+.28*m.threat)*(1-level*.11);
  return 'warn';
 }
 m.left=Math.max(0,m.left-dt);
 if(m.left>0)return;
 if(m.phase==='warn'){
  m.phase='moving';m.duration=waveDuration;m.left=m.duration;
  return 'moving';
 }
 const tense=value<guest.shake;
 calmMotion(m,(tense?3.2:5.3)+rng()*3.2);
 return 'still';
}
export function pulse(m){
 if(m.phase!=='moving')return {x:0,y:0};
 const f=1-m.left/waveDuration;
 const amplitude=m.power*Math.sin(Math.PI*f)*Math.sin(Math.PI*f*1.85);
 return {x:amplitude*Math.cos(m.angle),y:amplitude*Math.sin(m.angle)};
}
// Whole head translation plus a small pivot. A side look alone has a
// stationary plane near the lens where a tip would never risk contact.
export function cameraMotion(m,x,y,reduced=false){
 const wave=pulse(m),scale=reduced?.65:1;
 const dx=wave.x*scale,dy=wave.y*scale;
 return [x-.25*dx,y-.25*dy,0,27*dx,27*dy];
}
export const impact=(gap,tool)=>gap<-[9,12,14][tool]?'injury':gap<[2.8,3.8,3.1][tool]?'bump':null;
