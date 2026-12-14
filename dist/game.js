import {contact,cut,drift,screenJoints} from './carve.js';
import {tools} from './cases.js';
import {PACKED,currentLayer,selectable,layerNames,motionState,cool,exert,startle,calmMotion,motionTick,cameraMotion,pressure,releaseCheck,impact} from './challenge.js';
import {levels,frontier,playable,nextLevel,goal} from './campaign.js';
import {cases,rule,cue,stroke,trace} from './cases.js';
import {deform} from './materials.js';
import {setupMenu} from './menu.js';
import {World} from './world.js';
import {judge,rate,people,failed} from './clinic.js';
import {clinic} from './clinic-ui.js';
import {zones,HALF,project,atScreen,wallGap} from './depth.js';
import {Foley} from './audio.js';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const {min,max,PI,cos,sin,hypot,random,round}=Math;
const clamp=(x,a=0,b=1)=>min(b,max(a,x));
const smooth=x=>clamp(x)**2*(3-2*clamp(x)),mix=(a,b,k)=>a+(b-a)*k;
const move=(a,b,v)=>mix(a,b,1-Math.exp(-v));
const slow=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fx=$('#effects'),ctx=fx.getContext('2d'),stage=$('#stage'),audio=new Foley();
const world=new World($('#scene')),tip=$('#tip'),autoBtn=$('#auto');
let levelId=-1,stillUntil=0,driftTime=0;
const guided=()=>levelId<=0;
const gear=i=>Number(levelId!==0&&ward.profile.equipped[i]);
const mission=()=>levels[levelId];
let caseId=PACKED,custom=null,mark=null,switching=false;
let view,ready=false,time=0,prev=0,lastRender=0,tool=0,roundNo=0,pieces=[],count=0,finished=false,finishAt=Infinity;
let hand=null,active=null,watch=false,paused=false,approach=null,nextAt=0,particles=[],hintUntil=Infinity;
let target={x:108,y:85},tipPose={x:93,y:57,angle:.49,close:0},pointer=null,highlight=null;
let slowFrames=0,zone=0,unlocked=0,journey=null,lookX=0,lookY=0;
const steps=all('#zones button');
const seat={x:108,y:85};
let dirty=true,shimmer=0,swap=0,lastPointer=0;
const toolBtns=all('.tool');
const changeIcon=(button,name)=>button.querySelector('use').setAttribute('href','#'+name);
let replacing;
const isBusy=()=>!finished&&(count>0||!!active||watch||ward.visit.actions>0||pieces.some(p=>p.soft||p.loose||p.remaining<1));
function confirmReplace(callback){
 if(!isBusy())return callback();
 replacing=callback;$('#reset').showModal();
}
const ward=clinic({
 click(){audio.unlock();audio.click()},
 finished:()=>finished,busy:isBusy,level:mission,
 canRelax:()=>!watch&&!journey&&!active&&!hand&&zone===unlocked,
 calm(){calmMotion(motion,10);clearWarnings();audio.tone(523,783,.12,.46);cameraLook(lookX,lookY)},
 use(i){
  if(i===3){
   if(ward.visit.value===100&&!trouble())return false;
   ward.visit.value=min(100,ward.visit.value+12);calmMotion(motion,10);clearWarnings();
   cameraLook(lookX,lookY);ward.toast('云朵糖 · 舒适度 '+ward.visit.value,'good');
  }else if(i===5){
   const batch=here().filter(p=>!p.soft&&(p.fragile||p.core||p.big||['amber','flake','lint'].includes(p.kind)));
   if(!batch.length)return false;
   for(const p of batch){p.soft=true;sparkle(p.x,p.y,9)}
   audio.brush(2300,.8,.28,.75);ward.toast('软化喷雾 · 已软化 '+batch.length+' 组','good');
  }else if(i===6){
   stillUntil=time+15;motion.loads.fill(0);calmMotion(motion,15);clearWarnings();cameraLook(lookX,lookY);
   ward.toast('静心铃 · 平静 15 秒','good');
  }else return false;
  audio.tone(482,760,.13,.26);return true;
 },
 hints(){dirty=true;if(!finished&&!active&&!watch)recommend()},
 replace:confirmReplace,play:()=>newRound(),
 replay:()=>newRound(false),
 next(result){
  if(result){
   const next=nextLevel(result);
   if(next==null){$('#choose').click();return}
   startCase(levels[next].caseId,null,next);return;
  }
  ward.profile.patient=ward.profile.practicePatient=(ward.profile.patient+1)%people.length;newRound();
 },
 review(){travel(0)}
});
const forTool=p=>rule(p,tool,gear(tool));
function guidance(p){
 if(levelId!==0)return cue(p,tool,gear(tool));
 const r=rule(p);
 if(p.core&&!p.loose)return p.chips?'硬芯 · 用勺上刮或用镊子拉下小块':'耳勺上刮金色接缝可整取，刮中间可分挖';
 return r.short+' · '+tools[r.tool]+' · '+r.hint;
}
function closeVisit(bad=false){
 finished=true;clearWarnings();flag.hidden=true;watch=paused=false;modeUi();clearMark();hideHint();shimmer=time;
 finishAt=time+(bad?.12:1.16);
 $('#recenter').hidden=hypot(lookX,lookY)<.025;
 if(bad){
  cancelGrab();hand=pointer=highlight=null;
  audio.tone(330,160,.11,.45);
 }else{
  sparkle(-30,12,slow?8:40,true);audio.win();
 }
 stage.style.cursor='default';dirty=true;
 ward.end({caseId,custom,roundNo,level:levelId,parts:pieces.map(p=>[p.remaining,p.loose,p.gone])});
}
function feedback(a,type,extra=''){
 const v=ward.visit,l=mission();
 const guest=l?{...ward.guest,sense:ward.guest.sense*l.penalty}:ward.guest;
 const delta=rate(v,guest,type,a.r.loss);
 if(type==='auto'){ward.update();return}
 const perfect=type==='perfect';
 const reason={miss:'手滑了',overload:'工具过载',blocked:a.tool===2?'吸不动':'强行拉扯',early:'松手太早',late:'用力过大',slip:'偏离目标',bump:'碰到耳壁',injury:'耳壁擦伤'}[type];
 if(delta<0&&(!l||l.moves)&&type!=='bump'&&type!=='injury')startle(motion,ward.guest,v.value,-delta);
 let text=reason|| (perfect?'完美'+(v.combo>1?' ×'+v.combo:''):delta<0?'有点用力':type==='assist'?'轻点完成':'稳稳拿下');
 if(delta)text+='  '+(delta>0?'+':'')+delta;
 if(type==='injury')text+=' · '+v.injuries+'/2';
 else if(guided()&&type==='overload')text+=' · 先换工具';
 else if(v.value<ward.guest.shake&&delta<0)text+=' · '+(ward.profile.patient===2?'哭闹了':'有点紧张');
 else if(extra)text+=' · '+extra;
 ward.toast(text,delta<0?'bad':perfect?'good':'');
 if(perfect){
  if(!audio.asmr){
  const tone=587.33*2**(min(8,v.combo-1)/12);
  audio.tone(tone,tone,.085,.24,.02,a.p.x);
  audio.tone(tone*1.5,tone*1.5,.055,.28,.11,a.p.x);
  }
  sparkle(a.p.x,a.p.y,slow?3:9,true);
 }else if(delta<0&&!audio.asmr)audio.tone(310,198,.086,.23);
 ward.update();
 if(failed(v))closeVisit(true);
}
// Independent gauges use contact time plus a one-off cost per attempt.
// Tool changes only help when an instrument actually gets a rest.
let motion=motionState();
const gauges=toolBtns.map(b=>{
 const shell=document.createElement('span');shell.className='load';
 shell.setAttribute('role','meter');shell.setAttribute('aria-valuemin','0');shell.setAttribute('aria-valuemax','100');
 shell.setAttribute('aria-label','工具负荷');
 const ink=document.createElement('i');shell.append(ink);b.append(shell);
 return {shell,ink,b,last:-1};
});
const timing=$('#timing'),danger=$('#danger'),flag=$('#layerFlag'),portrait=$('#portrait');
function drawGauges(){
 gauges.forEach((g,id)=>{
  const at=round(motion.loads[id]);if(at===g.last)return;
  g.last=at;g.ink.style.transform='scaleX('+(at/100)+')';g.shell.setAttribute('aria-valuenow',at);
  g.b.classList.toggle('high',at>=70);g.b.classList.toggle('hot',at>=87);
 });
}
function layerFlag(){
 const left=here(),p=left[0],l=mission();
 flag.hidden=!p||(p.layer==null&&!l)||finished||!!journey;
 if(!flag.hidden){
  flag.dataset.layer=p.layer??'level';
  const chapter=l?'第 '+(l.id+1)+' 关 · ':'';
  const name=l&&l.id>0?l.name+(p.core&&p.loose?' · 已松动':''):p.layer==null?l.name:layerNames[p.layer]+' · '+(p.core?(p.loose?'已松动':'需松动'):'剩 '+left.length+' 组');
  flag.querySelector('span').textContent=chapter+name;
 }
}
function resetMotionUI(){
 if(!danger.hidden){
  danger.hidden=true;delete $('#game').dataset.risk;
  portrait.style.translate=portrait.style.rotate='';
 }
}
function clearWarnings(){
 resetMotionUI();timing.hidden=true;
}
function resetChallenge(){
 motion=motionState();clearWarnings();drawGauges();
}
function showPressure(a,age){
 const gate=a.gate,f=clamp(age/gate.span);
 timing.hidden=false;timing.classList.toggle('low',a.p.y<-32);
 timing.querySelector('i').style.cssText='left:'+gate.low*100+'%;width:'+(gate.high-gate.low)*100+'%';
 if(!a.needle){
  const needle=timing.querySelector('strong');
  needle.getAnimations().forEach(anim=>anim.cancel());
  a.needle=needle.animate([{left:'0%'},{left:'100%'}],{duration:gate.span*1000,fill:'forwards'});
  a.needle.currentTime=age*1000;
 }
 const green=f>=gate.low&&f<=gate.high;
 if(green&&!a.chimed){audio.tone(810,1030,.058,.15);a.chimed=true}
 timing.classList.toggle('good',green);
 const label=!guided()?'力度':green?'现在松手！':f<gate.low?'按住 · 等待绿区':'用力过大';
 if(timing.querySelector('b').textContent!==label)timing.querySelector('b').textContent=label;
}
function retract(a,type){
 if(!a||active!==a)return;
 timing.hidden=true;
 cancelGrab();hand=pointer=highlight=null;target={...seat};
 advise(a.p);
 if(type)feedback(a,type);
 else ward.update();
}
function strain(a,age){
 if(a.bot||a.flying||a.assist&&!a.tapped||!hand&&!a.tapped)return false;
 const effort=age>=.19||a.gesture.travel>16||a.tapped||
  a.r.action==='hold'&&a.gesture.amount>.045;
 if(!effort)return false;
 const dt=max(0,age-(a.lastCharge||0));
 const force=a.committed?0:(a.r.action==='hold'?14:a.p.core?25:23);
 a.committed=true;a.lastCharge=age;
 const status=exert(motion,a.tool,dt,force,gear(a.tool),mission()?.fatigue??1);
 drawGauges();
 if(status==='limit'){
  retract(a,'overload');return true;
 }
 if(status==='warn'){
  ward.toast(guided()?'负荷过高 · 换工具或休息':'负荷过高','bad');
  audio.tone(450,330,.08,.16);
 }
 return false;
}
function trouble(){
 return motion.phase!=='still';
}
function safeRelease(a){
 if(!a||active!==a)return;
 if(a.r.action==='hold'&&a.gesture.amount>.045&&a.gesture.amount<.95){
  partial(a,a.p.remaining*a.gesture.amount,true);
 }else retract(a);
}
function warningUI(contact){
 if(!trouble()){resetMotionUI();return}
 const warn=motion.phase==='warn';
 if(danger.hidden||$('#game').dataset.risk!==motion.phase){
  danger.hidden=false;$('#game').dataset.risk=motion.phase;
 }
 const text=warn?(contact?'要晃头了 · 快松手！':'要晃头了 · 先等等'):'晃头中 · 暂停操作';
 if(danger.querySelector('b').textContent!==text)danger.querySelector('b').textContent=text;
 danger.querySelector('i').style.transform='scaleX('+clamp(motion.left/motion.duration)+')';
}
function wobble(dt){
 if(finished)return;
 const a=active;
 const contact=a&&!a.flying&&!a.done&&!a.assist&&hand&&!a.bot;
 const inUse=contact||(a?.tapped&&!a.flying);
 cool(motion,dt,inUse?a.tool:-1);drawGauges();
 if(watch||journey||mission()?.moves===false){resetMotionUI();return}
 const piece=contact?a.p:highlight||mark||here()[0];
 const angle=piece?Math.atan2(piece.y,piece.x):0;
 // Use elapsed seconds for warning and recovery just as for contact time.
 // During the short lurch keep enough samples to test the swept tip.
 const elapsed=motion.phase==='moving'?min(dt,.2):dt;
 if(time<stillUntil){calmMotion(motion,0);return}
 if(['restless','final'].includes(mission()?.mode)&&motion.wait<=0&&motion.phase==='still')motion.threat=.86;
 const phase=motionTick(motion,elapsed,ward.guest,ward.visit.value,!!contact||!!highlight,angle,0);
 if(phase==='warn'){
  audio.tone(540,410,.12,.18);audio.tone(540,410,.11,.18,.19);
  if(hand?.touch&&navigator.vibrate&&!slow)navigator.vibrate([25,40,25]);
 }
 warningUI(contact);
 if(motion.phase!=='moving'&&phase!=='still')return;
 const viewMotion=cameraMotion(motion,lookX,lookY,slow);
 if(!slow&&motion.phase==='moving'){
  const [,,,dx,dy]=viewMotion;
  portrait.style.translate=(-dx*1.65)+'em '+(-dy*1.3)+'em';
  portrait.style.rotate=(dy*.08-dx*.065)+'deg';
 }
 world.frame(zone,...viewMotion);dirty=true;
 if(!contact)return;
 // The tool stays under the hand; the actual wall moves past it. Clearance
 // uses the tube section at the contact depth, not the viewport perimeter.
 const p=a.p;
 hand.shakeX=p.x-hand.anchorX;hand.shakeY=p.y-hand.anchorY;
 if(motion.phase==='moving'){
  const u=1-motion.left/motion.duration;
  const tipX=hand.anchorX+clamp(hand.rawX||0,-24,24)*.45;
  const tipY=hand.anchorY+clamp(hand.rawY||0,-24,24)*.45;
  const gap=wallGap(p.canal,atScreen(world.camera,tipX,tipY,p.distance));
  a.minGap=min(a.minGap??Infinity,gap);
  const hit=impact(a.minGap,a.tool);
  if(hit&&(hit==='injury'||u>.38)){
   const severe=hit==='injury';
   retract(a,hit);
   if(!finished){
    calmMotion(motion,4);
    world.frame(zone,lookX,lookY);warningUI();
    audio.tone(severe?220:315,139,.12,.37);dirty=true;
   }
  }
 }
 if(phase==='still'&&active===a)safeRelease(a);
}
function applyWear(p){
 // Scale about the contact point, never around a floating mesh centroid.
 if(!p.home){p.home=p.center.clone();p.w=p.rx;p.h=p.ry}
 const ratio=.27+.73*Math.sqrt(p.remaining);
 p.wear=ratio;p.rx=p.w*ratio;p.ry=p.h*ratio;
 p.center.copy(p.root).lerp(p.home,ratio);
 project(p,world.camera);
 world.dirtyLight=true;
}
function removeMass(a,amount){
 const p=a.p,portion=min(p.remaining,amount);
 p.remaining=max(0,p.remaining-portion);
 if(!a.bot){
  ward.visit.manual+=portion/pieces.length;
  ward.visit.tools|=1<<a.tool;
 }
}
function partial(a,amount,pausedHold=false){
 const p=a.p;
 removeMass(a,amount);applyWear(p);resetPose(p);
 world.strand.visible=false;active=null;dirty=true;target={...seat};
 progress();audio.brush(810,.86,.16,.19,0,p.x);sparkle(p.x,p.y,5);
 const tail='剩余 '+Math.ceil(p.remaining*100)+'%';
 if(pausedHold){
  ward.toast('已保留进度 · '+tail);ward.update();
 }else feedback(a,judge(a,gear(a.tool)),tail);
 if(!finished)advise(p);
}

function dust(){
 let stars=[[76,17,31,1],[91,37,44,0],[95,62,21,1],[70,38,17,0],[82,52,26,1],[74,68,21,0],[65,15,13,0],[89,68,12,0],[98,25,14,0],[76.5,21,9,0],[88.5,39,12,0],[85,15,8,0],[84,28,11,0],[63,75,17,0]];
 for(let i=0;i<45;i++){
  let a=document.createElement('i');
  let [x,y,d,gold]=stars[i]||[48+random()*52,7+random()*83,i<21?19+random()*36:3+random()*6,0];
  if(i<stars.length)a.innerHTML='<svg><use href="#spark"/></svg>';
  else a.className=i<21?'blur':'dot';
  a.style.cssText='width:'+d+'px;height:'+d+'px;left:'+x+'%;top:'+y+'%;animation-delay:-'+random()*7+'s;'+(gold?'color:#ffed96;filter:drop-shadow(0 2px 4px #ffe39780)':'');
  $('#dust').append(a);
 }
}
function resize(){
 const W=window.innerWidth,H=window.innerHeight;
 const dock=$('#dock').getBoundingClientRect(),bar=$('#meters').getBoundingClientRect();
 const portrait=bar.top>$('header').getBoundingClientRect().bottom;
 const low=H<581&&!portrait;
 let top=bar.bottom+(portrait?H<=685?102:118:25),base=low?dock.top-15:dock.top-34-tip.offsetHeight;
 const size=round(min(max(124,base-top),W*(portrait?.913:.625)));
 const mid=round((top+base)/2);
 const root=document.documentElement.style;
 root.setProperty('--lens',size+'px');root.setProperty('--y',mid+'px');
 root.setProperty('--stepTop',round((top-49+max(0,(base-top-size)*.21)))+'px');
 root.setProperty('--side',max(0,(W-size)*.5)+'px');
 const w=size,h=size,x=w/2,y=h/2,scale=w/(2*HALF);
 const dpr=min(devicePixelRatio||1,2.4,1130/w);
 view={w,h,x,y,scale,dpr,portrait};
 fx.width=round(w*dpr);fx.height=round(h*dpr);world.resize(view);dirty=true;
 if(ready&&(paused||$('dialog[open]'))){world.draw();overlays(0)}
}
const here=()=>selectable(pieces,zone);
function updateDepth(){
 steps.forEach((b,i)=>{
  const n=pieces.filter(p=>p.zone===i&&!p.gone).length;
  const total=pieces.filter(p=>p.zone===i).length;
  b.hidden=total===0;
  const locked=i>unlocked;
  b.dataset.state=locked?'locked':!n?'clean':'open';
  b.setAttribute('aria-pressed',i===zone?'true':'false');
  b.setAttribute('aria-label',zones[i]+(locked?'，未解锁':n?'，剩余 '+n+' 组':'，已清洁'));
  b.querySelector('small').textContent=(total-n)+' / '+total;
 });
 $('#zones').style.setProperty('--step',zone);layerFlag();
}
function cameraLook(x,y){
 lookX=clamp(x,-1,1);lookY=clamp(y,-1,1);
 const d=hypot(lookX,lookY);
 if(d>1){lookX/=d;lookY/=d}
 world.frame(zone,lookX,lookY);
 $('#recenter').hidden=watch||hypot(lookX,lookY)<.025;
 dirty=true;
}
function travel(next){
 if(journey||!ready)return;
 if(next>unlocked){
  if(!watch&&!finished)showHint('先清完'+zones[unlocked]+'的异物',1.6);
  return;
 }
 hand=null;approach=highlight=pointer=null;
 clearMark();$('#recenter').hidden=true;
 const from=zone;zone=next;
 journey={from,x:lookX,y:lookY,t:time,duration:slow?.12:from===zone?.49:1.36+.21*Math.abs(from-zone)};
 lookX=lookY=0;dirty=true;
 updateDepth();ward.update(zone);stage.style.cursor='grab';
 if(!finished)showHint(from===zone?'视角归位':(zone<from?'回看':'进入')+zones[zone]+'…');
 if(from!==zone&&!finished&&!audio.asmr)audio.tone(349+zone*74,392+zone*74,.056,.58);
}
function focus(){
 if(!journey)return;
 const j=journey,k=clamp((time-j.t)/j.duration),u=smooth(k);
 world.frame(mix(j.from,zone,u),j.x*(1-u),j.y*(1-u));dirty=true;
 if(k>=1){
  journey=null;layerFlag();ward.update(zone);target={...seat};tipPose={...seat,angle:.49,close:0};
  nextAt=time+.35;
  if(watch||finished)hideHint();
  else if(zone===unlocked)recommend();
  else showHint('这里已清洁 · 点「'+zones[unlocked]+'」继续');
 }
}
function visit(i){
 if(!ready||journey||hand||active&&!watch||trouble())return;
 audio.unlock();audio.click();
 if(i>unlocked){if(!watch)showHint('先清完'+zones[unlocked]+'的异物',1.55);return}
 manual();
 if(!journey)travel(i);
}
function showHint(text,duration=Infinity){
 if(!guided())return;
 if(tip.querySelector('span').textContent!==text)tip.querySelector('span').textContent=text;tip.classList.remove('hidden','warn');hintUntil=time+duration;
}
function hideHint(){tip.classList.add('hidden');hintUntil=-1}
function modeUi(){
 ward.update(zone);
 autoBtn.setAttribute('aria-pressed',String(watch&&!paused));
 if(!guided()){
  changeIcon(autoBtn,'bag');autoBtn.querySelector('span').textContent='随身背包';return;
 }
 changeIcon(autoBtn,watch&&!paused?'pause':'play');
 autoBtn.querySelector('span').textContent=watch?(paused?'继续观看':'暂停观看'):mission()?'观看示范':'自动采耳';
}
function progress(){
 updateDepth();
 const n=min(count===pieces.length?100:99,round(100*pieces.reduce((v,p)=>v+1-p.remaining,0)/pieces.length));
 $('#percent').textContent=n+'%';
 $('#progress').setAttribute('aria-valuenow',n);
 $('#fill').style.width=n+'%';
 $('#status').textContent='已清洁 '+count+' / '+pieces.length+' 组';
 if(count&&!slow)$('#meters').animate([{scale:1},{scale:1.045},{scale:1}],{duration:320});
}
function clearMark(){
 mark=null;ward.toolTags(null);toolBtns.forEach(b=>b.classList.remove('suggest'));
}
function advise(p,wrong=false){
 clearMark();
 if(!guided()||!p||p.gone||finished){hideHint();return}
 if(levelId===0)p=here()[0]||p;
 mark=p;
 if(levelId===0)toolBtns[rule(p).tool].classList.add('suggest');
 const r=forTool(p);ward.toolTags(p);
 showHint(guidance(p));
 tip.classList.toggle('warn',wrong||r.loss>1||r.blocked===true);
}
function recommend(){
 const rest=here();
 const p=rest.find(p=>p.loose)||rest.find(p=>rule(p).tool===tool)||rest[0];
 if(p)advise(p);else clearMark();
}
function changeTool(i,byHand=true){
 if(byHand&&hand)return;
 if(byHand){
  audio.unlock();audio.click();
  manual();if(active?.flying)collect(active);else if(active)cancelGrab();
  ward.update();
 }
 tool=i;toolBtns.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
 swap=1;dirty=true;
 if(byHand&&!finished&&!journey){
  if(mark&&!mark.gone)advise(mark);
  else recommend();
 }
}
function setSpent(p,done){
 p.gone=done;p.group.visible=!done;world.dirtyLight=true;
}
function newRound(inc=true,autoplay=false,restore=false){
 if(inc)roundNo=++ward.profile.seq;
 stillUntil=driftTime=0;
 document.dispatchEvent(new CustomEvent('new-visit',{detail:{advance:inc}}));
 resetChallenge();
 stage.style.cursor='grab';
 if(hand&&stage.hasPointerCapture(hand.id))stage.releasePointerCapture(hand.id);
 for(const dlg of all('dialog[open]'))dlg.close();
 hand=active=approach=highlight=pointer=null;world.strand.visible=false;journey=null;zone=unlocked=lookX=lookY=0;$('#recenter').hidden=true;
 watch=autoplay;paused=finished=false;finishAt=Infinity;nextAt=time+.65;
 const l=mission();
 tip.hidden=!guided();tip.setAttribute('aria-hidden',String(!guided()));
 if(!guided())tip.querySelector('span').textContent='';
 if(l)ward.profile.patient=l.patient;
 particles=[];pieces=world.rebuild(roundNo,caseId,custom,levelId);count=0;
 ward.begin(restore);ward.visit.packed=!custom&&caseId===PACKED&&levelId!==0;
 if(restore){
  pieces.forEach((p,i)=>{
   const [rem,loose,gone]=ward.pending.spec.parts[i];
   p.remaining=rem;p.loose=loose;setSpent(p,gone);
   if(gone)count++;else if(rem<1||loose){applyWear(p);resetPose(p)}
  });
  zone=unlocked=pieces.find(p=>!p.gone)?.zone??pieces.at(-1).zone;world.frame(zone);finished=true;
 }
 const scene=custom||cases[caseId];
 $('#choose span').textContent=l?'关卡地图':scene.name;
 $('#choose').title=l?goal(l):'关卡地图与自由练习';
 $('#choose').setAttribute('aria-label',l?'关卡地图，当前第 '+(levelId+1)+' 关':'切换场景，当前为'+scene.name);
 const first=pieces[0];
 changeTool(guided()?rule(first).tool:0,false);progress();modeUi();
 target={...seat};tipPose={...target,angle:.49,close:0};
 clearMark();if(watch||finished)hideHint();else advise(first);
 ward.update(zone);
 dirty=true;
}
async function startCase(id,choice,rank=-1){
 if(switching||rank!==-1&&!playable(ward.profile,rank))return;
 if($('#picker').open&&isBusy()){
  $('#picker').close();
  confirmReplace(()=>startCase(id,choice,rank));return;
 }
 switching=true;const button=$('#begin');
 button.disabled=true;button.textContent='正在准备…';
 try{
  await world.skin((choice||cases[id]).canal);
  caseId=id;custom=choice;levelId=rank;
  if(rank<0)ward.profile.patient=ward.profile.practicePatient??0;
  newRound();
 }catch(err){
  console.error(err);$('#caseNote').textContent='场景加载失败，请重试';
 }finally{switching=false;button.disabled=false;button.textContent='开始这一局'}
}
function resetPose(p){
 world.pose(p,p.x,p.y,p.loose?15:0,1,p.loose?.33:0);
 deform(p,0);world.freeze(p,true);
}
function cancelGrab(){
 if(!active)return;
 const p=active.p;
 timing.hidden=true;
 if(!p.gone)resetPose(p);
 active=null;world.strand.visible=false;dirty=true;
}
function manual(){
 if(watch){
  watch=paused=false;approach=null;modeUi();
  $('#recenter').hidden=hypot(lookX,lookY)<.025;
  if(!finished&&!journey)recommend();
  if(active?.flying)collect(active);else if(active)cancelGrab();
  ward.update();
 }
}
function toggleWatch(confirmed=false){
 if(!guided()){
  if(!hand&&!active&&!journey)$('#store').click();return;
 }
 audio.unlock();audio.click();
 if(!ready||hand)return;
 if(trouble()&&!watch&&!finished){showHint('等晃头结束再开始',1.6);return}
 if(!watch&&mission()&&confirmed!==true){$('#demo').showModal();return}
 if(finished){newRound(true,true);return}
 if(!watch){
  if(active&&!active.flying)cancelGrab();
  hand=null;watch=true;paused=false;nextAt=time+.25;
  pointer=highlight=approach=null;clearMark();hideHint();
  if(!journey&&(zone!==unlocked||hypot(lookX,lookY)>.01))travel(unlocked);
 }else paused=!paused;
 modeUi();dirty=true;
}
function pos(ev){
 const rect=stage.getBoundingClientRect();
 return {x:(ev.clientX-rect.left-view.x)/view.scale,y:(ev.clientY-rect.top-view.y)/view.scale};
}
function startStroke(e){
 hand.ox=e.clientX;hand.oy=e.clientY;
 hand.downAt=e.timeStamp;hand.lastAt=e.timeStamp;
 hand.unit=clamp(view.scale,.55,1.18)*(1-.085*gear(tool));
}
function grab(p,assist=false,e=null){
 if(!p||active||p.gone)return;
 const r=forTool(p);
 if(hand&&e){
  startStroke(e);hand.anchorX=p.x;hand.anchorY=p.y;
  if(!p.core&&p.mode!=='lesson'){
   hand.unit*=clamp(Math.sqrt(p.rx*p.ry/1100),.73,1.25);
   if(p.mode==='elastic'&&p.kind==='amber')hand.unit*=1.22;
  }
 }
 const hit=pointer?hypot(pointer.x-p.x,pointer.y-p.y)/max(17,p.px,p.py):0;
 active={p,tool,age:0,progress:0,assist,gesture:stroke(r.action),r,ang:-.24,autoFrom:0,flight:0,flying:false,rumble:0,hit,bot:watch};
 if(r.carve){
  active.cut=contact(world,p,pointer,tool,watch);
  active.hit=active.cut.joint?.12:min(.65,hit);
  if(hand){hand.anchorX=active.cut.x;hand.anchorY=active.cut.y}
 }
 if(r.action==='pressure'&&!watch){
  active.gate=pressure(p,gear(tool),mission()?.pressureHelp??0);
  showPressure(active,max(0,(performance.now()-hand.downAt)/1000));
 }
 active.gesture.seconds=r.hold||.84;active.gesture.radius=32+5*gear(2);
 world.freeze(p,false);
 target=active.cut||{x:p.x,y:p.y};highlight=approach=null;clearMark();
 if(watch)hideHint();else{ward.toolTags(p);showHint(guidance(p));tip.classList.toggle('warn',r.loss>1||!!r.blocked)}
 audio.touch(tool,p.x);ward.update();dirty=true;
}
function findTarget(point,extra){
 return world.pick(point.x,point.y,extra+gear(tool)*6,tool,zone,!!hand);
}
function onDown(e){
 if(!ready||journey||hand||e.button!==0||switching||ward.pending)return;
 e.preventDefault();audio.unlock();manual();
 if(active?.flying)collect(active);
 if(journey||active||ward.pending)return;
 if(motion.phase==='moving')return;
 stage.setPointerCapture(e.pointerId);
 pointer=pos(e);lastPointer=time;
 hand={id:e.pointerId,touch:e.pointerType==='touch'};
 const p=findTarget(pointer,hand.touch?15:6);
 if(levelId===0&&!finished&&p&&p!==here()[0]&&zone===unlocked){
  advise(here()[0]);hand=null;stage.releasePointerCapture(e.pointerId);return;
 }
 if(levelId===0&&!finished&&p&&tool!==rule(p).tool&&!(p.core&&!p.loose&&tool===0)){
  ward.toast(guidance(p));advise(p);hand=null;stage.releasePointerCapture(e.pointerId);return;
 }
 if(p?.core&&p.zone===zone&&!finished&&currentLayer(pieces,zone)===0){
  ward.toast(guided()?'先清外层 · 还剩 '+here().length+' 组':'被挡住了');recommend();
  hand=null;stage.releasePointerCapture(e.pointerId);return;
 }
 if(p&&p.zone===zone&&!finished)grab(p,false,e);
 else{
  hand.view=true;hand.start=pointer;hand.x=lookX;hand.y=lookY;
  hand.blocked=p&&p.zone!==zone;highlight=null;
  stage.style.cursor='grabbing';dirty=true;
 }
}
function measure(e){
 if(!active||active.flying||active.assist||active.done||!hand)return;
 const a=active;
 const elapsed=Math.max(0,e.timeStamp-hand.lastAt)/1000;
 hand.lastAt=Math.max(e.timeStamp,hand.lastAt);
 hand.rawX=(e.clientX-hand.ox)/hand.unit;hand.rawY=(e.clientY-hand.oy)/hand.unit;
 if(motion.phase==='moving')return;
 const f=trace(a.gesture,hand.rawX-(hand.shakeX||0),hand.rawY-(hand.shakeY||0),elapsed);
 if(f===1&&motion.phase==='still')a.done=true;
 if(a.gesture.turn&&a.r.action==='rock')showHint('已晃动 · 现在往回');
}
function onMove(e){
 if(!ready||(finished&&!hand)||journey||(hand&&e.pointerId!==hand.id)||(!hand&&(watch||e.pointerType==='touch')))return;
 pointer=pos(e);lastPointer=time;
 if(hand?.view){
  const dx=pointer.x-hand.start.x,dy=pointer.y-hand.start.y;
  if(hand.moved||hypot(dx,dy)>4){
   hand.moved=true;
   cameraLook(hand.x+dx/107,hand.y+dy/107);
   if(!finished)showHint('拖动查看 · 松开固定视角');
  }
  return;
 }
 if(hand){measure(e);return}
 if(!active){
  const hit=findTarget(pointer,6);
  if(hit?.core&&hit.zone===zone&&currentLayer(pieces,zone)===0){
   highlight=null;stage.style.cursor='not-allowed';
   showHint('硬芯被卡住了 · 先清外层',1.15);return;
  }
  highlight=hit?.zone===zone?hit:null;
  stage.style.cursor=highlight?'pointer':'grab';
  if(highlight){if(highlight!==mark||hintUntil!==Infinity)advise(highlight);target={x:pointer.x+27,y:pointer.y+22}}
  else target={x:seat.x+pointer.x*.08,y:seat.y+pointer.y*.08};
 }
}
function onUp(e){
 if(!hand||e.pointerId!==hand.id)return;
 if(hand.view){
  stage.style.cursor='grab';dirty=true;
  if(!finished){
   if(zone!==unlocked)showHint('这里已清洁 · 点「'+zones[unlocked]+'」继续');
   else if(hand.blocked&&!hand.moved)showHint('先清完'+zones[zone]+' · 再往里走',1.7);
   else if(!hand.moved)showHint('拖动空白处可转动视角',1.8);
   else if(mark)advise(mark);else recommend();
  }
 }
 if(active&&!active.flying&&!watch){
  const a=active;
  if(e.type==='pointerup')measure(e);

  const age=max(0,(e.timeStamp-hand.downAt)/1000);
  const tap=guided()&&$('#assist').checked&&a.gesture.travel<14&&e.timeStamp-hand.downAt<290;
  if(e.type!=='pointerup'){retract(a)}
  else if(trouble()&&!a.done){safeRelease(a)}
  else if(strain(a,age)){/* The overloaded tool was already retracted. */}
  else if(a.r.blocked){retract(a,age>.28||a.gesture.travel>16?'blocked':null)}
  else if(a.gate){
   const result=releaseCheck(a.gate,age,a.gesture.travel,a.hit);
   if(result==='ok'){
    a.precise=Math.abs(age/a.gate.span-(a.gate.low+a.gate.high)/2)<(a.gate.high-a.gate.low)*.34&&a.hit<.76;
    a.assist=a.fast=true;a.autoFrom=a.age;a.fromProgress=a.progress;timing.hidden=true;
   }else retract(a,result==='probe'?null:result);
  }
  else if(a.done||a.gesture.amount>=.95||tap){
   a.assist=true;a.autoFrom=a.age;a.fromProgress=a.progress;
   a.fast=a.done||a.gesture.amount>=.95;a.tapped=!a.fast;
  }else if(e.type==='pointerup'&&a.r.action==='hold'&&a.gesture.amount>.045&&a.gesture.travel<a.gesture.radius){
   partial(a,a.p.remaining*a.gesture.amount,true);
  }else{
   cancelGrab();advise(a.p);
   if(e.type==='pointerup'&&a.gesture.travel>=19&&(a.r.action!=='hold'||a.gesture.travel>=a.gesture.radius))feedback(a,'miss');
  }
 }
 hand=null;pointer=null;highlight=null;target={...seat};
 ward.update();
 if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId);
}
function scheduleWatch(){
 if(!watch||paused||active||time<nextAt||finished||journey)return;
 if(zone!==unlocked){travel(unlocked);return}
 if(!approach){
  const rest=here();
  const p=rest.find(p=>p.loose)||rest.find(p=>rule(p).tool===tool)||rest[0];
  if(!p)return;
  const which=rule(p).tool;
  if(tool!==which)changeTool(which,false);
  // Lead the instrument by a small parallax move, then hold the
  // camera completely still while the tool is in contact.
  const distance=max(54,hypot(p.x,p.y));
  approach={p,x:tipPose.x,y:tipPose.y,t:time,fromX:lookX,fromY:lookY,
   toX:-p.x*.50/distance,toY:-p.y*.50/distance};
 }
 let {p,x,y,t}=approach,u=smooth((time-t)/.79);
 if(!slow&&time-t<.99){
  const lead=smooth((time-t)/.73);
  cameraLook(mix(approach.fromX,approach.toX,lead),mix(approach.fromY,approach.toY,lead));
 }
 target={x:mix(x,p.x,u),y:mix(y,p.y,u)-21*sin(PI*u)};
 if(u>=1&&time-t>.99)grab(p,true);
}
function sparkle(x,y,n,rich=false){
 for(let k=0;k<n;k++){
  const a=random()*2*PI,v=(rich?120:65)+random()*(rich?256:98);
  particles.push({x,y,vx:v*cos(a),vy:v*sin(a)-26,r:(rich?6:2.5)+random()*(rich?15:7),age:0,life:.45+random()*.54,spin:random()*PI,star:k%3!==1,col:['#ffed95','#fffefa','#fff4cc','#ffdb61'][k%4]});
 }
}
function loosen(a){
 const p=a.p;p.loose=true;removeMass(a,min(p.remaining*.2,a.r.amount));applyWear(p);resetPose(p);progress();
 world.strand.visible=false;active=null;dirty=true;
 target={x:p.x+43,y:p.y-20};
 audio.tone(195,319,.116,.16,0,p.x);sparkle(p.x,p.y,5);
 feedback(a,judge(a,gear(a.tool)),'已松动');
 if(finished)return;
 if(watch)nextAt=time+.45;else advise(p);
}
function excavate(a){
 const p=a.p,h=a.cut,wide=!!gear(a.tool);
 const amount=cut(p,h,a.r.amount,wide);
 removeMass(a,amount);
 resetPose(p);world.dirtyLight=true;active=null;world.strand.visible=false;target={...seat};dirty=true;
 const left=p.anchors?.filter(j=>!j.open).length;
 progress();audio.pop(a.tool,h.x,p.honey?'amber':p.kind);
 crumbs(h.x,h.y,h.joint?4:wide?17:10);
 const note=p.loose?'已松动':h.joint?'接缝剩 '+left+' 处':'剩余 '+Math.ceil(p.remaining*100)+'%';
 feedback(a,judge(a,gear(a.tool)),note);
 if(!finished){if(watch)nextAt=time+.35;else advise(p)}
}
function crumbs(x,y,n){
 if(slow)return;
 for(let i=0;i<n;i++)particles.push({x,y,vx:(random()-.5)*197,vy:random()*120-110,r:6+random()*12,age:0,
  life:.55+random()*.45,spin:random()*4,crumb:true,col:['#dd842f','#ad5724','#ffcb66'][i%3]});
}
function detach(a){
 const p=a.p;a.flying=true;world.strand.visible=false;
 a.ax=a.x;a.ay=a.y;
 let goal=a.ang;
 if(watch||a.tool===2)goal=a.tool===1?-1.02:-.27;
 const maxX=(view.w-view.x)/view.scale-42;
 a.ex=clamp(a.ax+cos(goal)*225,-view.x/view.scale+38,maxX);
 a.ey=clamp(a.ay+sin(goal)*210,-221,189);
 if(hypot(a.ex-p.x,a.ey-p.y)<91){a.ex=min(maxX,169);a.ey=-87}
 sparkle(p.x,p.y,slow?3:11);
 audio.pop(a.tool,p.x,p.kind);
 if(p.intact){
  sparkle(p.x,p.y,slow?6:29,true);audio.peel(p.x);
 }else if(p.mode==='brittle'&&p.kind==='flake')crumbs(p.x,p.y,20);
 if(hand?.touch&&navigator.vibrate&&!slow)navigator.vibrate(12);
}
function collect(a){
 if(a.p.gone||finished)return;
 removeMass(a,a.p.remaining);setSpent(a.p,true);active=null;count++;
 if(a.p.intact&&!a.bot&&!ward.visit.automated)ward.visit.intact++;
 if(!a.bot&&!a.gate&&gear(a.tool)&&!a.p.core&&!a.p.stratum&&a.tool!==1){
  const kinds=a.tool===2?['wet','grit']:['lint','amber'];
  if(kinds.includes(a.p.kind)){
   const nearby=here().filter(q=>kinds.includes(q.kind)&&!q.fragile&&hypot(q.x-a.p.x,q.y-a.p.y)<(a.tool===2?138:112));
   for(const q of nearby.slice(0,a.tool===2?2:1)){
    sparkle(q.x,q.y,7);audio.pop(a.tool,q.x,q.kind);
    removeMass({...a,p:q},q.remaining);setSpent(q,true);count++;
   }
  }
 }
 if(a.p.core||a.p.stratum)world.frame(zone,lookX,lookY);
 progress();
 const reveal=a.p.intact&&!a.bot&&!ward.visit.automated?'完整剥离 +55':!guided()?'':a.p.core?'后层已露出':a.p.layer===0&&currentLayer(pieces,zone)===1?'硬芯已露出':'';
 feedback(a,judge(a,gear(a.tool)),reveal);
 if(finished)return;
 if(count===pieces.length){
  closeVisit();
 }else if(!here().length){
  unlocked=zone+1;travel(unlocked);
 }else if(watch){
  nextAt=time+.43;target={x:149,y:-2};
 }else{
  target={...seat};recommend();
 }
 dirty=true;
}
function stepGrab(dt){
 const a=active,p=a.p,k=a.tool,act=a.r.action,s=a.gesture;
 let x=p.x,y=p.y,lift=0,turn=0,size=1,stretch=0,grip=0,offX=0,offY=0;
 if(!a.flying){
  a.age+=dt;
  let want;
  const held=hand?max(0,(performance.now()-hand.downAt)/1000):a.age;
  if(!a.done&&strain(a,held))return 0;
  if(!a.assist&&!a.done&&motion.phase==='moving'){
   // The moving ear must not complete a stroke on the player's behalf.
   world.pose(p,p.x,p.y,p.loose?15:0,1,p.loose?.33:0);
   target={x:hand.anchorX+clamp(hand.rawX||0,-24,24)*.45,y:hand.anchorY+clamp(hand.rawY||0,-24,24)*.45};
   return .65;
  }
  if(a.assist){
   const dur=a.fast?.23:watch?a.r.duration:a.r.duration*.51;
   if(a.tapped&&act==='hold')showHint('轻点辅助 · 正在吸取');
   want=mix(a.fromProgress||0,1.1,smooth((a.age-a.autoFrom)/dur));
  }else{
   // Use real time spent holding the pointer, independent of frame rate.
   const now=performance.now();
   const elapsed=hand?Math.max(0,now-hand.lastAt)/1000:0;
   if(hand)hand.lastAt=Math.max(hand.lastAt,now);
   want=a.done?1:trace(s,(hand?.rawX||0)-(hand?.shakeX||0),(hand?.rawY||0)-(hand?.shakeY||0),elapsed);
   if(act==='blocked'){
    if(!trouble()&&(held>.35||s.travel>16)){retract(a,'blocked');return 0}
    want=0;
   }else if(act==='pressure'){
    showPressure(a,held);
    const state=releaseCheck(a.gate,held,s.travel,a.hit);
    if(!trouble()&&(state==='late'||state==='slip')){retract(a,state);return 0}
    want=clamp(held/a.gate.span)*.59;
   }
   if(want===1&&!trouble())a.done=true;
   if(trouble()&&!a.done)want=min(.89,want);
   if(act==='hold'&&!watch){
    const left=Math.ceil((1-s.amount)*p.remaining*100);
    showHint(hypot(s.dx,s.dy)>=s.radius?'移回目标 · 稳住吸管':a.r.short+' · 剩余 '+left+'% · 松手可暂停');
   }
  }
  if(a.done&&!a.assist)want=1.12;
  a.progress=move(a.progress,want,dt*16);
  const f=clamp(a.progress),ease=smooth((a.age-.035)/.18);
  const jig=sin(a.age*28)*f*(1-f)*6;
  grip=ease;
  if(a.cut){
   x=p.x;y=p.y;offX=a.cut.x-x+(act==='lift'?sin(f*PI)*4:cos(a.ang)*24*f);
   offY=a.cut.y-y-(act==='lift'?f*28:f*12);
   grip=.3+.7*f;
  }else if(act==='pressure'||act==='blocked'){
   const u=smooth((f-.48)/.52);
   a.ang=-.58;x+=48*u;y-=35*u;turn=.14*f;lift=42*u;
   size=1-.06*sin(PI*f);offY=3;grip=.3+f*.7;
  }else if(act==='rock'){
   const rock=(s.sign||1)*sin(2*PI*f);
   x+=rock*9;y-=f*8;turn=.27*rock+.32*f;lift=14*f;
   offX=rock*9;offY=9;
  }else if(act==='lift'){
   a.ang=-1.23;
   x+=sin(f*PI)*8;y-=f*52;lift=f*47;turn=-f*.48;size=1+.14*f;offY=10;
  }else if(act==='sweep'){
   a.ang=0;offX=(f*2-1)*p.px*.96*(s.dx<0?-1:1);offY=3*sin(f*PI*2);
   lift=12*f;size=1-.33*f;
  }else if(act==='hold'){
   a.ang=.37;offX=7;offY=4;
   const ratio=(.27+.73*Math.sqrt(p.remaining*(1-f)))/(p.wear||1);
   const anchor=p.root.clone().project(world.camera);
   x=mix(p.x,anchor.x*HALF,1-ratio);y=mix(p.y,-anchor.y*HALF,1-ratio);
   size=ratio;lift=6*f;turn=f*.08;stretch=.04*sin(f*19)*f;
  }else{
   a.ang=act==='comb'?-.045:s.travel>10?Math.atan2(s.dy,s.dx):-.24;
   const d=(p.kind==='amber'?73:p.kind==='plug'?41:59)*f;
   x+=cos(a.ang)*d+jig;y+=sin(a.ang)*d+jig*.4;lift=f*45;
   turn=p.loose?.33-.55*f:act==='comb'?-.1*f:f*.21;
   size=1+.12*f;stretch=p.kind==='amber'?.2*f:.025*f;
   if(p.kind==='amber')world.pull(p,x,y,f);
  }
  const chip=act!=='rock'&&a.r.amount+1e-6<p.remaining;
  if(chip&&!a.cut){
   x=mix(p.x,x,.19);y=mix(p.y,y,.19);lift*=.24;turn*=.52;size=1-.17*f;
  }
  a.x=x;a.y=y;a.size=size;a.turn=turn;deform(p,chip?f*.32:f,0,s.dx<0?-1:1);
  if(time>a.rumble&&a.progress>.026){
   audio.rub(k,x+offX,p.honey?'amber':p.kind,clamp((s.path-(a.lastPath||0))/45,.18,1.4));a.lastPath=s.path;a.rumble=time+.08+random()*.068;
  }
  if(a.progress>=.984&&a.age>.205&&(a.assist||a.done)){
   if(!a.committed&&!a.bot&&!a.assist&&strain(a,max(.2,held)))return 0;
   if(a.cut){excavate(a);return 0}
   if(act==='rock'){loosen(a);return 0}
   if(chip){partial(a,a.r.amount);return 0}
   detach(a);
  }
 }else{
  a.flight+=dt/(p.intact&&!slow?1.58:k===2?.38:watch?1.1:.82);
  const f=clamp(a.flight),u=1-(1-f)**2;
  lift=43+u*108;
  if(k===2){
   x=a.ax+u*24;y=a.ay+u*13;size=a.size*(1-smooth(f/.72));turn=a.turn+u*1.14;offX=7;
  }else{
   x=mix(a.ax,a.ex,u);y=mix(a.ay,a.ey,u)-sin(PI*u)*36;
   size=(a.size+.28*sin(PI*f))*(1-smooth((f-.61)/.39));
   stretch=sin(f*19)*.11*Math.exp(-f*4);
   turn=a.turn+sin(f*5)*.27;grip=1-smooth((f-.7)/.3);offY=k===1?10:0;
  }
  deform(p,1,u);
  if(f>=1){collect(a);return 0}
 }
 world.pose(p,x,y,lift,max(.001,size),turn,stretch);
 target={x:x+offX,y:y+offY};
 return grip;
}
function star(x,y,r,turn,fill){
 ctx.save();ctx.translate(x,y);ctx.rotate(turn);
 ctx.beginPath();ctx.moveTo(0,-r);
 for(let i=0;i<4;i++){ctx.quadraticCurveTo(r*.1,-r*.11,r*.85,0);ctx.rotate(PI/2)}
 ctx.fillStyle=fill;ctx.fill();ctx.restore();
}
function overlays(dt){
 const {w,h,dpr,scale:s,x,y}=view;
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
 ctx.translate(x,y);ctx.scale(s,s);
 if(active&&!active.flying&&motion.phase!=='moving'){
  const a=active,k=a.tool;
  if(a.progress>.03&&!watch&&!a.assist&&!a.gate){
   ctx.beginPath();ctx.arc(a.cut?.x??a.p.x,a.cut?.y??a.p.y,a.cut?24:max(a.p.px,a.p.py)+10,-PI/2,PI*2*a.progress-PI/2);
   ctx.strokeStyle='#fff7d5';ctx.lineWidth=3.2;ctx.lineCap='round';ctx.stroke();
  }
  if(k===2&&a.x!=null&&!a.r.blocked)for(let i=0;i<8;i++){
   const f=(time*2+i/8)%1,angle=i*2.4,dist=58*(1-f);
   ctx.globalAlpha=sin(PI*f);star(a.x+dist*cos(angle),a.y+dist*sin(angle),3.6,0,'#ffedab');
  }
 }
 const guide=!guided()?null:levelId===0?mark:highlight&&!highlight.gone?highlight:mark;
 if(!active&&guide&&!watch&&!guide.gone&&!finished&&!journey&&guide.zone===zone&&!hand?.view){
  const p=guide;
  ctx.save();
  ctx.globalAlpha=slow?.85:.72+.2*sin(time*3.8);
  if(p.core&&!p.loose&&p.anchors){
   const b=screenJoints(p,world.camera).find(b=>!b.j.open);
   if(b){ctx.beginPath();ctx.arc(b.x,b.y,20,0,PI*2);ctx.strokeStyle='#fff6ce';ctx.lineWidth=2;ctx.stroke()}
  }
  const ringX=p.core?p.px*.67:min(78,p.px)+8,ringY=p.core?p.py*.68:min(60,p.py)+9;
  ctx.beginPath();ctx.ellipse(p.x,p.y,ringX,ringY,p.a,0,PI*2);
  ctx.lineWidth=2;ctx.strokeStyle=rule(p).tool===tool?'#fffce6':'#ffe69a';
  ctx.setLineDash([5,5]);ctx.stroke();
  const x1=p.x+ringY*sin(p.a),y1=p.y-ringY*cos(p.a);
  star(x1,y1,8,0,'#fff7bf');
  if(forTool(p).action==='pressure'){
   ctx.setLineDash([]);ctx.lineWidth=2.5;ctx.strokeStyle='#99ffdc';ctx.fillStyle='#81ffd53d';
   ctx.beginPath();ctx.arc(p.x,p.y,13,0,PI*2);ctx.fill();ctx.stroke();
  }
  ctx.restore();
 }
 if(finished&&!failed(ward.visit)){
  for(let i=0;i<6;i++){
   const a=i*1.0472+.22,f=(time-shimmer)*2.6+i*2;
   ctx.globalAlpha=.72+.28*sin(f);
   star(cos(a)*145,sin(a)*143,12+6*sin(f),.19,'#fffde9');
  }
 }
 particles=particles.filter(p=>{
  p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*146;p.vx*=Math.exp(-dt*2.2);
  const t=clamp(p.age/p.life);ctx.globalAlpha=1-t*t;
  if(p.crumb){
   p.vy+=390*dt;
   ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.spin+t*6);ctx.fillStyle=p.col;
   ctx.beginPath();ctx.ellipse(0,0,p.r*(1-t)*.67,p.r*(1-t)*.41,0,0,PI*2);ctx.fill();ctx.restore();
  }else if(p.star)star(p.x,p.y,p.r*(1-t*.7),p.spin+t*1.7,p.col);
  else {ctx.fillStyle=p.col;ctx.beginPath();ctx.arc(p.x,p.y,p.r*(1-t)*.54,0,PI*2);ctx.fill()}
  return t<1;
 });
 ctx.globalAlpha=1;
}
function loop(ts){
 requestAnimationFrame(loop);
 const raw=(ts-prev)/1000;prev=ts;
 if(!ready||document.hidden||paused||$('dialog[open]'))return;
 const dt=clamp(raw,0,.24);time+=dt;
 // Cache the projected geometry when software WebGL misses many consecutive frames.
 if(world.renderer&&time>.5){
  slowFrames=clamp(slowFrames+(raw>.068?1:-.16),0,15);
  if(slowFrames>5){world.optimize();dirty=true}
 }
 focus();
 if(time>hintUntil&&hintUntil>0){
  if(!watch&&!journey&&!active&&!finished&&zone===unlocked)recommend();
  else if(!finished&&zone!==unlocked)showHint('这里已清洁 · 点「'+zones[unlocked]+'」继续');
  else hideHint();
 }
 if(finished&&time>=finishAt){
  finishAt=Infinity;
  ward.showBill();
 }
 scheduleWatch();wobble(clamp(raw,0,.55));
 if(!finished&&!active&&!journey&&!watch&&!slow&&time>stillUntil&&!trouble()&&here().some(p=>p.drift)){
  driftTime+=dt;
  for(const p of here())if(p.drift){
   project(p,world.camera);
   const pos=drift(p,driftTime);p.x=pos.x;p.y=pos.y;
   world.pose(p,p.x,p.y,0,1,pos.turn);dirty=true;
  }
 }
 let grip=active?stepGrab(dt):0;
 if(!hand&&!active&&!watch&&time-lastPointer>1.8){target={...seat};highlight=null}
 const before={...tipPose};
 const t=tipPose,rate=active?(active.flying?38:25):15;
 t.x=move(t.x,target.x,rate*dt);t.y=move(t.y,target.y,rate*dt);
 t.close=move(t.close,grip,26*dt);swap*=Math.exp(-dt*7.8);
 t.angle=move(t.angle,.49-clamp(t.y/1800,-.11,.083)+clamp(t.x/3800,-.054,.05),6*dt);
 const idle=!hand&&!active&&!watch&&!finished&&!journey;
 const animated=!slow&&idle&&world.renderer;
 const should=dirty||!idle&&!finished||hypot(before.x-t.x,before.y-t.y)>.008||swap>.01||ts-lastRender>66&&animated;
 if(should){
  const breath=animated?sin(time*1.6):0;
  world.setTool(tool,t.x+swap*59,t.y+swap*45+breath*2.4,t.angle+breath*.008,t.close,
   !finished&&!journey&&!hand?.view&&zone===unlocked,active,gear(tool));
  world.draw();dirty=false;lastRender=ts;
 }
 overlays(dt);
}
function dialogs(){
 // No input can bypass a pending receipt during its short reveal.
 for(const type of ['pointerdown','click','keydown'])document.addEventListener(type,e=>{
  if(ward.pending&&!$('#win').contains(e.target)){e.stopImmediatePropagation();e.preventDefault()}
 },true);
 steps.forEach((button,i)=>button.onclick=()=>visit(i));
 $('#recenter').onclick=()=>visit(zone);

 for(const d of all('dialog'))d.addEventListener('cancel',e=>{if(switching)e.preventDefault()});
 $('#showDemo').onclick=()=>{$('#demo').close();toggleWatch(true)};
 $('#how').onclick=()=>{audio.unlock();audio.click();$('#instructions').showModal()};
 $('#replay').onclick=()=>{
  if(!ready)return;
  audio.unlock();audio.click();confirmReplace(()=>newRound());
 };
 $('#confirm').onclick=()=>{audio.unlock();audio.click();$('#reset').close();replacing?.();replacing=null};
 for(const b of all('.close,#instructions .cta'))b.onclick=()=>{if(!switching)b.closest('dialog').close()};
 for(const d of all('dialog'))d.addEventListener('click',e=>{
  if(e.target===d&&!switching&&d!==$('#win')){
   const b=d.getBoundingClientRect();
   if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close();
  }
 });
}
async function init(){
 dust();dialogs();resize();
 await world.init();
 setupMenu({getSpec:()=>({id:caseId,custom,level:levelId,finished,inProgress:isBusy()}),start:startCase,audio,profile:ward.profile});
 const resume=ward.pending?.spec;
 if(resume){
  caseId=resume.caseId;custom=resume.custom;roundNo=resume.roundNo;levelId=resume.level??-1;
  await world.skin((custom||cases[caseId]).canal);
 }else{
  levelId=frontier(ward.profile);caseId=mission().caseId;
  roundNo=ward.profile.seq;await world.skin(cases[caseId].canal);
 }
 newRound(false,false,!!resume);swap=0;ready=true;
 if(resume){world.draw();ward.showBill()}
 else if(ward.profile.refund&&!ward.profile.refundSeen){
  ward.toast('升级已退回 '+ward.profile.refund+' 星币','good');
  ward.profile.refundSeen=true;ward.store();
 }
 stage.addEventListener('pointerdown',onDown);stage.addEventListener('pointermove',onMove);
 stage.addEventListener('pointerup',onUp);stage.addEventListener('pointercancel',onUp);
 stage.addEventListener('lostpointercapture',onUp);
 stage.addEventListener('pointerleave',()=>{if(!hand&&!watch&&!active){pointer=highlight=null;target={x:108,y:85}}});
 stage.addEventListener('contextmenu',e=>e.preventDefault());
 toolBtns.forEach((b,i)=>b.onclick=()=>changeTool(i));
 autoBtn.onclick=toggleWatch;
 $('#audio').onclick=()=>{
  audio.set(!audio.enabled);audio.click();let on=audio.enabled;
  changeIcon($('#audio'),on?'sound':'mute');$('#audio').setAttribute('aria-pressed',String(on));
  $('#audio').title=on?'关闭音效':'开启音效';$('#audio').setAttribute('aria-label',$('#audio').title);
 };
 window.addEventListener('resize',resize);document.fonts.ready.then(resize);
 document.addEventListener('keydown',e=>{
  if(ward.pending||$('dialog[open]')||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;
  if(['1','2','3'].includes(e.key))changeTool(+e.key-1);
  if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();toggleWatch()}
  if(e.key.toLowerCase()==='r'&&!watch)visit(zone);
  if(e.key.toLowerCase()==='m')$('#music').click();
 });
 document.addEventListener('visibilitychange',()=>{if(audio.ctx&&audio.enabled){if(document.hidden)audio.ctx.suspend();else audio.unlock()}prev=performance.now()});
 prev=performance.now();loop(prev);
 $('#loading').classList.add('done');$('#loading').setAttribute('aria-hidden','true');
}
init().catch(e=>{
 console.error(e);
 $('#loading').innerHTML='加载失败，请刷新后重试';
});
