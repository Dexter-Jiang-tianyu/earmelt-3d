import {Plug,clamp} from './field.js';
import {Scope} from './relief.js';
import {Soundscape} from './sound.js';
import {twilight,wave,chips} from './sky.js';
import {Film} from './film.js';

const $=selector=>document.querySelector(selector),pad=$('#pad'),overlay=$('#details');
const g=overlay.getContext('2d'),buttons=Array.from(document.querySelectorAll('.tool'));
const lite=matchMedia('(prefers-reduced-motion: reduce)').matches;
const scope=new Scope($('#scene'),lite),sound=new Soundscape($('#piano'));
const film=new Film($('#film'),$('#replaying'),$('#watch'));
const names=['雨夜钢琴','海边潮汐','林间鸟鸣'],icons=['rain','wave','leaf'];
const hints=[$('#hint').textContent,'夹住往外拉，慢一点试试','按住吸走松散的碎屑'];
const lines=[
 ['外面好像下雨了…','好像有琴声…','雨声好近啊','每个音都听清了！'],
 ['远处有声音…','是海浪吗？','听见潮水了…','像坐在海边一样！'],
 ['好安静啊…','树上好像有动静','有小鸟在唱歌…','听见整片森林了！']
];
const keys=new Set();
let f,seed=19,tool=0,tip,hand=null,lastMove,dirty=true,finishing=false,done=false,age=0,paused=false;
let now=0,last=0,barsAt=0,slow=0,changed=true,wearAt=0,lastSound=0,dustAt=0;
function resize(){
 twilight($('#sky'));
 if(scope.size===pad.clientWidth&&overlay.width===Math.min(1080,Math.round(pad.clientWidth*devicePixelRatio)))return;
 scope.resize(pad.clientWidth);
 overlay.width=overlay.height=Math.min(1080,Math.round(pad.clientWidth*devicePixelRatio));
 g.setTransform(overlay.width/400,0,0,overlay.width/400,0,0);
 dirty=true;
 if(f)scope.frame(0,f,tool,finishing?null:tip,false);
}
function status(){
 const v=f.clean?100:Math.min(99,Math.round(f.fraction*100));
 $('.meter i').style.width=v+'%';$('.meter b').textContent=v+'%';
 $('.meter').setAttribute('aria-valuenow',v);
 const line=lines[sound.track][f.clean?3:f.clarity>.55?2:f.clarity>.17?1:0];
 if($('#quote').textContent!==line)$('#quote').textContent=line;
}
function again(roll=false){
 cancel();if(roll)seed+=7919;
 film.reset();scope.reset();f=new Plug(seed);
 done=finishing=false;age=0;changed=true;dirty=true;tip={x:299,y:265};
 $('#night').classList.remove('done');$('#actions').hidden=false;$('#finish').hidden=true;
 sound.filter(0,true);status();choose(0);
 scope.frame(0,f,0,null,false);chips(g,f,null,0,0);film.capture(scope.el,overlay,f,now,true);
 $('#loading').hidden=true;
}
function end(){
 if(finishing)return;
 cancel();finishing=true;age=0;dirty=true;sound.finish();
 $('#night').classList.add('done');$('#hint').textContent='听，声音清晰了…';
}
function result(){
 done=true;dirty=false;
 film.capture(scope.el,overlay,f,now,true);
 $('#actions').hidden=true;$('#finish').hidden=false;
 $('#story').textContent='听清了！按住耳镜，对比清洁前后';
 if(!lite)watch();else film.rest();
}
function watch(){
 if(film.playing){film.rest();sound.filter(1)}
 else {film.play();sound.filter(0)}
}
function cancel(){
 keys.clear();
 if(hand!==null)release();
}
function release(){
 const id=hand;hand=null;
 if(typeof id==='number'&&pad.hasPointerCapture(id))pad.releasePointerCapture(id);
 if(done){if(!film.playing){film.rest();sound.filter(1)}return}
 if(f?.grip)f.release();
 sound.suction(false);dirty=true;
}
function choose(n){
 if(finishing)return;
 cancel();tool=n;
 buttons.forEach((el,i)=>el.setAttribute('aria-pressed',String(n===i)));
 $('#hint').textContent=hints[n];dirty=true;
}
function material(amount,speed){
 if(!amount)return;
 dirty=changed=true;
 if(tool===0&&now>=wearAt){sound.scrape(f.lastType,tip.x,speed);wearAt=now+.073}
}
function begin(id,pos,stamp){
 if(hand!==null||paused||finishing&&!done)return;
 sound.unlock();hand=id;lastMove=stamp;
 if(typeof id==='number')pad.setPointerCapture(id);
 if(done){film.compare();sound.filter(0);return}
 tip=pos;dirty=true;
 if(tool===1){
  if(f.gripAt(tip.x,tip.y))sound.foley.touch(0,tip.x-200);
 }else{
  if(tool===2)sound.suction(true);
  material(f.dig(tip.x,tip.y,tool===2?2:7,65,tool),65);
 }
}
function moveTo(pos,stamp){
 if(finishing||paused)return;
 const prev=tip;tip=pos;dirty=true;
 if(hand===null)return;
 const dt=clamp((stamp-lastMove)/1000,.003,.2);lastMove=stamp;
 const speed=Math.hypot(pos.x-prev.x,pos.y-prev.y)/dt;
 if(tool===1){
  const freed=f.stretch(pos.x,pos.y,dt);
  if(freed){changed=true;sound.peel(pos.x,freed==='tear')}
 }else material(f.sweep(prev.x,prev.y,pos.x,pos.y,speed,tool),speed);
}
function local(e){
 const r=pad.getBoundingClientRect();
 return {x:clamp(400*(e.clientX-r.left)/r.width,-26,426),y:clamp(400*(e.clientY-r.top)/r.height,-26,426)};
}
pad.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary)return;
 e.preventDefault();pad.focus({preventScroll:true});begin(e.pointerId,local(e),e.timeStamp);
};
pad.onpointermove=e=>{
 if(!e.isPrimary||hand!==null&&e.pointerId!==hand)return;
 if(hand===null&&e.pointerType!=='mouse')return;
 const path=e.getCoalescedEvents?.();
 for(const p of path?.length?path:[e])moveTo(local(p),p.timeStamp);
};
pad.onpointerup=e=>{
 if(hand!==e.pointerId)return;
 moveTo(local(e),e.timeStamp);release();
};
pad.onlostpointercapture=pad.onpointercancel=e=>{if(hand===e.pointerId)release()};
pad.oncontextmenu=e=>e.preventDefault();
pad.onpointerleave=()=>{if(hand===null&&!finishing){tip={x:299,y:265};dirty=true}};
buttons.forEach((el,i)=>el.onclick=()=>{sound.unlock();choose(i);sound.foley.click();pad.focus({preventScroll:true})});
window.addEventListener('keydown',e=>{
 if(paused||e.altKey||e.metaKey||e.ctrlKey)return;
 if(['1','2','3'].includes(e.key)&&!finishing){
  if(!e.repeat)buttons[Number(e.key)-1].click();
  return;
 }
 if(e.code==='Escape'){cancel();if(film.playing)watch();return}
 if(!['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))return;
 if(e.target!==pad&&e.target!==document.body)return;
 e.preventDefault();
 if(e.code==='Space'){if(!e.repeat)begin('keyboard',tip,performance.now())}
 else keys.add(e.code);
});
window.addEventListener('keyup',e=>{
 keys.delete(e.code);
 if(e.code==='Space'&&hand==='keyboard')release();
});
function keyboard(dt,stamp){
 if(!keys.size||finishing||typeof hand==='number')return;
 const x=+keys.has('ArrowRight')-keys.has('ArrowLeft'),y=+keys.has('ArrowDown')-keys.has('ArrowUp');
 const k=dt*(tool===1?113:179)/Math.max(1,Math.hypot(x,y));
 moveTo({x:clamp(tip.x+x*k,3,397),y:clamp(tip.y+y*k,3,397)},stamp);
}
$('#watch').onclick=()=>{sound.unlock();watch()};
$('#next').onclick=()=>{sound.unlock();again(true);pad.focus({preventScroll:true})};
$('#track').onclick=()=>{
 sound.unlock();const n=(sound.track+1)%3;sound.change(n);
 $('#track b').textContent=names[n];$('.weather use').setAttribute('href','#'+icons[n]);
 $('#track').setAttribute('aria-label','切换声景，当前是'+names[n]);status();
};
$('#speaker').onclick=()=>{
 sound.set(!sound.on);
 const btn=$('#speaker');btn.title=sound.on?'静音':'开启声音';
 btn.setAttribute('aria-label',btn.title);btn.setAttribute('aria-pressed',String(sound.on));
 $('#speaker use').setAttribute('href',sound.on?'#sound':'#mute');
};
$('#bed').oninput=e=>{sound.amb=Number(e.target.value)/100;sound.filter(sound.value)};
$('#fx').oninput=e=>{sound.foley.volume=Number(e.target.value)/100;sound.foley.set(sound.on)};
function dialog(id){
 cancel();paused=true;$(id).showModal();
}
$('#help').onclick=()=>dialog('#options');
$('#reset').onclick=()=>{if(f.fraction>0&&!done)dialog('#confirm');else again()};
$('#startOver').onclick=()=>{$('#confirm').close();again()};
for(const b of document.querySelectorAll('.close'))b.onclick=()=>b.closest('dialog').close();
for(const d of document.querySelectorAll('dialog')){
 d.onclose=()=>{paused=false;last=performance.now()};
 d.onclick=e=>{if(e.target!==d)return;
  const b=d.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()};
}
window.addEventListener('blur',cancel);
document.addEventListener('visibilitychange',()=>{
 last=performance.now();cancel();
 if(document.hidden){sound.ctx?.suspend().catch(()=>{});sound.song.pause()}
 else if(sound.ctx&&sound.on)sound.unlock();
});
function physics(dt){
 const held=hand!==null&&!finishing;
 if(held&&tool!==1)material(f.dig(tip.x,tip.y,dt*(tool===2?95:19),25,tool),30);
 if(f.lost)f.settle();
 if(f.pieces.length){
  const fall=f.pieces.find(p=>p.reason==='fall'&&p.ratio>.003);
  if(fall&&now>lastSound){sound.foley.pop(1,fall.x-200,'plug');lastSound=now+.15}
  dirty=changed=true;
 }
 if(changed){status();sound.filter(f.clarity);if(f.clean)end()}
 if(finishing)age+=dt;
 if(f.moving||dirty||held){
  const n=Math.ceil(dt*60)||1;
  let sucked=0;
  for(let j=0;j<n;j++)sucked+=f.grainsStep(dt/n,held?tip:null,tool);
  if(sucked&&now>dustAt){
   sound.foley.tone(420+Math.random()*260,205,.048,.105,0,tip.x-200);
   dustAt=now+.043;
  }
 }
}
function loop(stamp){
 const elapsed=(stamp-last)/1000;last=stamp;
 const dt=clamp(elapsed,.001,.066);
 requestAnimationFrame(loop);
 if(paused||document.hidden)return;
 now+=dt;
 if(now>=barsAt){
  wave($('#bars'),lite?0:now,sound.value,sound.on);
  barsAt=now+.042;
 }
 sound.ambienceTick(now);
 if(done){film.update(Math.min(.2,elapsed),v=>sound.filter(v));return}
 keyboard(dt,stamp);
 const active=hand!==null;
 if(!active&&!dirty&&!f.moving&&!scope.flying.length&&!finishing)return;
 if(scope.gpu&&active){
  slow=elapsed>.081?slow+1:Math.max(0,slow-1);
  if(slow>=6)scope.software();
 }
 physics(dt);
 const drifting=!!scope.flying.length;
 if(dirty||drifting||finishing||f.version!==scope.version)scope.frame(dt,f,tool,finishing?null:tip,active);
 chips(g,f,active&&tool===2?tip:null,clamp(age/.88),lite?0:now);
 if(changed||f.grip||drifting||active&&tool===2)film.capture(scope.el,overlay,f,now);
 dirty=changed=false;
 if(finishing&&age>1.18&&!scope.flying.length)result();
}
resize();again();
window.addEventListener('resize',resize);
if(window.ResizeObserver)new ResizeObserver(resize).observe(pad);
requestAnimationFrame(loop);
