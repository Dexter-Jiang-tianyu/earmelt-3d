import {lining} from '../canal.js';
import {World} from '../world.js';
import {limit as clamp} from '../depth.js';
import {CANAL,labels} from './structure.js';
import {twilight} from '../ten/sky.js';
import {Room} from '../close/room.js';
import {Film} from '../close/replay.js';
import {Visit} from './visit.js';
import {Tray} from '../close/tray.js';

const $=s=>document.querySelector(s),pad=$('#pad'),overlay=$('#details');
const buttons=Array.from(document.querySelectorAll('.tool')),g=overlay.getContext('2d');
const lite=matchMedia('(prefers-reduced-motion: reduce)').matches;
const world=new World($('#scene')),sound=new Room($('#piano'));
const film=new Film($('#film'),$('#replaying'),$('#watch')),tray=new Tray($('#tray'));
const names=['雨夜钢琴','海边潮汐','林间鸟鸣'],icons=['rain','wave','leaf'];
const home=()=>({x:119,y:33});
const keys=new Set(),cases=Array.from(document.querySelectorAll('[data-case]'));
let mode=new URLSearchParams(location.search).get('case')==='plug'?'plug':'ring',pending=null;
let f,round=0,tool=0,tip=home(),hand=null,lastMove,dirty=true,finishing=false,done=false,age=0,paused=false;
let now=0,last=0,slow=0,toastAt=0,scrapeAt=0,dustAt=0,quoteAt=0;
const sparkles=[];
function resize(){
 twilight($('#sky'));
 const w=pad.clientWidth,dpr=Math.min(devicePixelRatio,1080/w,2);
 if(world.view?.w===w&&world.view.dpr===dpr)return;
 world.resize({w,h:w,dpr});world.revision++;
 overlay.width=overlay.height=Math.ceil(w*dpr);
 g.setTransform(overlay.width/400,0,0,overlay.width/400,0,0);
 dirty=true;
}
function status(){
 const v=f.clean?100:Math.min(99,Math.round(f.fraction*100));
 $('.meter i').style.width=v+'%';$('.meter b').textContent=v+'%';
 $('.meter').setAttribute('aria-valuenow',v);
 $('#comfort').textContent=f.comfort;
 $('#count').textContent='已取出 '+f.collected+(mode==='ring'?' 片':' 块')+(f.specks?' · '+f.specks+' 粒':'');
 const core=f.list[0],grit=f.grains.length-f.specks;
 let statusLine='拖动异物清理，拖动空白处转动耳镜';
 if(f.collected||f.specks){
  if(!f.world.targets.length)statusLine='底部剩余 '+grit+' 粒细屑';
  else if(mode==='ring')statusLine='完整取出 '+f.intact+' 片　·　剩余 '+f.world.targets.length+' 片';
  else statusLine='硬栓剩余 '+Math.round(core.remaining*100)+'%　·　'+(core.ready?'已松动':core.contact<.77?'边缘松动':'仍在附着');
 }
 $('#hint').textContent=finishing?'清洁完成':statusLine;
}
function say(line){
 $('#quote').textContent=line;quoteAt=now+2.5;
}
function toast(line,gain=0){
 const e=$('#toast');e.textContent=line;
 if(gain){
  const i=document.createElement('i');i.className=gain<0?'low':'';
  i.textContent='  '+(gain<0?'':'+' )+gain+' ♥';e.append(i);
 }
 e.hidden=false;toastAt=now+1.25;
}
function event(type,a){
 const fx=sound.foley;
 if(type==='touch')fx.touch(a.tool===0?1:0,a.x);
 if(type==='rub'&&now>scrapeAt){
  fx.rub(a.tool===0?1:0,a.x,a.p.kind,clamp(a.speed/260,.22,1.3));scrapeAt=now+.082;
 }
 if(type==='slip')fx.brush(470,.6,.09,.11,0,a.x);
 if(type==='strain'){toast(mode==='ring'?'薄片还粘在壁上':'硬栓吸不动',a.gain);say('有点痒…');status()}
 if(type==='lift'){
  if(a.kind==='flake'&&!a.forced)sound.peel(a.start.x+200,false);
  else fx.pop(a.tool,a.start.x,a.kind);
  if(!lite)for(let j=0;j<(a.whole?7:3);j++){
   const r=Math.random()*6.28;
   sparkles.push({x:a.start.x+200,y:a.start.y+200,dx:Math.cos(r),dy:Math.sin(r),age:0});
  }
  status();
 }
 if(type==='collect'){
  tray.deposit(a);
  fx.tone(1120,612,.052,.078);fx.tone(1610,1270,.026,.17,.03);
  if(a.forced){toast(a.kind==='plug'?'拉得太急了':'拉得太急，扯碎了',a.gain);say('轻一点…')}
  else{
   const word=a.intact?'完整取出':a.whole?'取出':a.loosened?'硬栓松动了':'取下一块';
   toast(word+(a.whole?labels[a.kind]:''),a.gain);
   if(a.whole)say(a.kind==='plug'?'这下轻松多了！':'嗯，很舒服。');
  }
  status();
 }
 if(type==='suck'){
  tray.dust(a.n);
  if(now>dustAt){fx.tone(570+Math.random()*370,221,.05,.08,0,a.tip.x);dustAt=now+.044}
  if(f.specks===f.grains.length){const gain=f.change(3);toast('碎屑已清空',gain)}
  status();
 }
}
function again(roll=false){
 cancel();f?.dispose();if(roll)round++;
 film.reset();tray.reset();sparkles.length=0;
 done=finishing=false;age=0;dirty=true;tip=home();toastAt=quoteAt=0;
 $('#night').classList.remove('done');$('#actions').hidden=false;$('#finish').hidden=true;
 $('#toast').hidden=true;$('#quote').textContent='今天也拜托你啦。';
 for(const b of cases)b.setAttribute('aria-pressed',String(b.dataset.case===mode));
 $('#bonus').textContent=mode==='ring'?'完整取出至少两片薄片，可得第三颗星。':'最后整块带出原硬栓的 30% 以上，可得第三颗星。';
 f=new Visit(world,round,event,lite,mode);status();choose(mode==='ring'?1:0);
 g.clearRect(0,0,400,400);f.draw(tip,true);film.capture(world.canvas,overlay,f,now,true);
 $('#loading').hidden=true;
}
function end(){
 cancel();finishing=true;age=0;dirty=true;sound.finish();
 $('#night').classList.add('done');$('#toast').hidden=true;
 say(f.comfort>=90?'舒服！下次还来。':'清爽多了，谢谢！');status();
}
function result(){
 done=true;dirty=false;film.capture(world.canvas,overlay,f,now,true);
 $('#actions').hidden=true;$('#finish').hidden=false;
 $('#story').textContent='★'.repeat(f.score)+'☆'.repeat(3-f.score)+'　'+
  (mode==='ring'?'完整取出 '+f.intact+' 片':'末次取出 '+Math.round(f.savedCore*100)+'%')+' · 按住对比';
 film.rest();
}
function watch(){if(film.playing)film.rest();else film.play()}
function cancel(){
 keys.clear();if(hand!==null)release(true);
}
function release(abort=false){
 const id=hand;hand=null;
 if(typeof id==='number'&&pad.hasPointerCapture(id))pad.releasePointerCapture(id);
 if(done){if(!film.playing)film.rest();return}
 f?.release(abort);sound.suction(false);dirty=true;
}
function choose(n){
 if(finishing)return;
 cancel();tool=n;f.tool=n;
 buttons.forEach((el,i)=>el.setAttribute('aria-pressed',String(n===i)));
 dirty=true;
}
function begin(id,pos,stamp){
 if(hand!==null||paused||finishing&&!done)return;
 sound.unlock();hand=id;lastMove=stamp;
 if(typeof id==='number')pad.setPointerCapture(id);
 if(done){film.compare();return}
 tip=pos;dirty=true;f.press(tip,tool);
 if(tool===2)sound.suction(true);
}
function moveTo(pos,stamp){
 if(finishing||paused)return;
 tip=pos;dirty=true;
 if(hand===null)return;
 const dt=clamp((stamp-lastMove)/1000,.002,.22);lastMove=stamp;
 f.move(pos,dt);
}
function local(e){
 const r=pad.getBoundingClientRect();
 return {x:clamp(400*(e.clientX-r.left)/r.width-200,-222,222),y:clamp(400*(e.clientY-r.top)/r.height-200,-222,222)};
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
pad.onlostpointercapture=pad.onpointercancel=e=>{if(hand===e.pointerId)release(true)};
pad.oncontextmenu=e=>e.preventDefault();
pad.onpointerleave=()=>{if(hand===null&&!finishing){tip=home();dirty=true}};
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
 moveTo({x:clamp(tip.x+x*k,-183,183),y:clamp(tip.y+y*k,-183,183)},stamp);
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
$('#bed').oninput=e=>{sound.amb=Number(e.target.value)/100;sound.mix()};
$('#fx').oninput=e=>{sound.foley.volume=Number(e.target.value)/100;sound.foley.set(sound.on)};
function dialog(id){
 cancel();paused=true;$(id).showModal();
}
$('#help').onclick=()=>dialog('#options');
function reset(next){
 if(next!==mode){
  mode=next;round=0;
  const url=new URL(location.href);url.searchParams.set('case',mode);
  history.replaceState(null,'',url);
 }
 again();
}
function request(next){
 if(f.fraction<=0||done){reset(next);return}
 pending=next;
 const same=next===mode;
 $('#resetTitle').textContent=same?'重新开始这次清洁？':'换一个布局？';
 $('#confirm p').textContent=same?'当前进度会清空，你可以换一种挖法。':'切换后，本局清洁进度会清空。';
 $('#startOver').textContent=same?'重新开始':'确认切换';
 dialog('#confirm');
}
for(const b of cases)b.onclick=()=>{if(b.dataset.case!==mode)request(b.dataset.case)};
$('#reset').onclick=()=>request(mode);
$('#startOver').onclick=()=>{$('#confirm').close();reset(pending)};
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

function details(dt){
 g.clearRect(0,0,400,400);
 if(!lite&&f.action?.vac){
  g.save();g.translate(200+tip.x,200+tip.y);g.rotate(now*4);
  g.lineWidth=.8;g.strokeStyle='#fffbddac';
  for(let j=0;j<4;j++){
   g.rotate(Math.PI/2);g.beginPath();g.moveTo(9,3);g.quadraticCurveTo(22,12,31,-2);g.stroke();
  }
  g.restore();
 }
 for(let j=sparkles.length-1;j>=0;j--){
  const s=sparkles[j],u=(s.age+=dt)/.45;
  if(u>=1){sparkles.splice(j,1);continue}
  const d=26+u*28,r=4.2*Math.sin(u*Math.PI);
  g.save();g.translate(s.x+d*s.dx,s.y+d*s.dy);g.fillStyle='#fff7cd';g.beginPath();
  for(let i=0;i<8;i++){const k=i%2?.28:1;g.lineTo(Math.cos(i*Math.PI/4)*k*r,Math.sin(i*Math.PI/4)*k*r*1.3)}
  g.fill();g.restore();
 }
}
function loop(stamp){
 const elapsed=(stamp-last)/1000;last=stamp;
 const dt=clamp(elapsed,.001,.064);
 requestAnimationFrame(loop);
 if(paused||document.hidden)return;
 now+=dt;sound.ambienceTick(now);
 if(now>=toastAt&&!$('#toast').hidden)$('#toast').hidden=true;
 if(!finishing&&quoteAt&&now>=quoteAt){
  $('#quote').textContent=f.comfort>=92?'好放松啊…':'嗯，就这样。';quoteAt=0;
 }
 if(done){film.update(Math.min(.2,elapsed));return}
 keyboard(dt,stamp);
 if(!dirty&&!f.busy&&!sparkles.length&&!finishing)return;
 if(world.renderer&&f.busy){
  slow=elapsed>.081?slow+1:Math.max(0,slow-1);
  if(slow>6){world.optimize()}
 }
 const record=!!(f.action||f.flight||f.particles||f.stabilize);
 const pos=f.advance(dt,tip);
 if(f.clean&&!f.flight&&!finishing)end();
 if(finishing)age+=dt;
 f.draw(pos,finishing);details(dt);
 if(record&&!finishing)film.capture(world.canvas,overlay,f,now);
 dirty=false;
 if(finishing&&age>.72&&!f.stabilize)result();
}
async function start(){
 world.canal=CANAL;world.tunnel=lining(CANAL,!world.renderer);
 world.tunnel.mesh.traverse(m=>m.userData.fixed=true);
 world.scene.add(world.tunnel.mesh);resize();again();
 window.addEventListener('resize',resize);
 if(window.ResizeObserver)new ResizeObserver(resize).observe(pad);
 requestAnimationFrame(loop);
}
start().catch(e=>{$('#loading').textContent='耳镜未能加载，请刷新';console.error(e)});
