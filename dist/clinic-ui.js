import {people,stock,price,buy,relax,settle,rewind,startVisit,fresh,migrate,snapshot} from './clinic.js';
import {normalize,award,assessment,last,goal,levels} from './campaign.js';
import {rule} from './cases.js';
const $=s=>document.querySelector(s);
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const sign=n=>(n>0?'+':'')+n;
const key='ears.clinic.v1';
const copy=snapshot;
export function clinic(events){
 let data;
 try{data=JSON.parse(localStorage.getItem(key))}catch{}
 const profile=data?.profile||fresh();
 if(migrate(profile)&&data)data.pending=null;
 normalize(profile);
 profile.practicePatient??=profile.patient;
 let accepted=null;
 let visit=startVisit(profile),pending=data?.pending,muted=false,zone=0;
 const game=$('#game'),win=$('#win'),shop=$('#shop'),peopleBox=$('#guests');
 const tags=Array.from(document.querySelectorAll('.tool'),button=>{
  const tag=document.createElement('em');button.append(tag);tag.hidden=true;return tag;
 });
 function store(){
  try{localStorage.setItem(key,JSON.stringify({profile,pending}))}catch{muted=true}
 }
 function toast(text,tone=''){
  const box=$('#float');box.textContent=text;box.className=tone;
  box.getAnimations().forEach(a=>a.cancel());
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  box.animate([{opacity:0,translate:reduce?'0':'0 8px'},{opacity:1,translate:'0',offset:.1},{opacity:1,offset:.76},{opacity:0,translate:reduce?'0':'0 -10px'}],{duration:1640});
 }
 function toolTags(piece){
  if(events.level()?.id>0)piece=null;
  tags.forEach((tag,i)=>{
   tag.hidden=!piece;
   if(!piece)return;
   const r=rule(piece,i,+profile.equipped[i]);
   tag.dataset.grade=r.blocked?'rough':r.optimal?r.action==='pressure'?'precision':'best':r.loss>=2?'rough':'soft';
   tag.textContent=r.label+(r.passes>1&&r.action!=='rock'?' ×'+r.passes:'');
  });
 }
 function update(where=zone){
  zone=where;
  const g=people[profile.patient],nervous=visit.value<g.shake;
  game.dataset.patient=profile.patient;game.classList.toggle('nervous',nervous);
  $('#who').textContent=g.name+' · '+g.age;
  $('#mood').textContent=(visit.injuries?'擦伤 '+visit.injuries+'/2':nervous?(profile.patient===2?'哭闹中':'有点紧张'):g.note)+' · 期待 '+g.goal;
  const v=visit.value;
  const l=events.level();
  $('#goalPanel').hidden=!l||events.finished();
  $('#turn').hidden=!!l&&!events.finished();
  $('#guest').title=l?'本关客人固定，点此打开关卡地图':'选择就诊人';
  if(l){
   const good=v>=l.min;
   $('#goalComfort').textContent='舒适度 '+v+' / '+l.min;
   $('#goalComfort').classList.toggle('met',good);
   $('#goalCombo').hidden=!l.combo;
   $('#goalCombo').textContent='最高连击 '+visit.best+' / '+l.combo;
   $('#goalCombo').classList.toggle('met',visit.best>=l.combo);
   $('#mobileGoal').textContent='目标 '+l.min+(l.combo?' · 连击 '+visit.best+'/'+l.combo:' · 清完 '+l.count+' 组');
   $('#goalPanel b').textContent=visit.automated?'示范中':l.mode==='perfect'?'零失误 · '+visit.misses:'本关目标';
   if(l.mode==='perfect')$('#mobileGoal').textContent+=' · 失误 '+visit.misses+'/0';
  }
  $('#mobileGoal').hidden=!l||events.finished();
  game.classList.toggle('inLevel',!!l&&!events.finished());
  $('#comfort').setAttribute('aria-valuenow',v);
  $('#comfort').classList.toggle('tense',nervous);
  $('#happy').style.width=v+'%';$('#comfort .track i').style.left=g.goal+'%';
  $('#comfort strong').textContent=v;$('#money').textContent=profile.balance;
  $('#store').setAttribute('aria-label','道具商店，余额 '+profile.balance+' 星币');
  $('#calm').hidden=!!pending||events.finished()||!visit.actions||v>=100||!!(visit.soothed&(1<<where))||!events.canRelax();
  $('#calm span').textContent='安抚 +'+Math.min(8,100-v);
  $('#combo').hidden=visit.combo<2||events.finished();
  $('#combo').textContent='完美 × '+visit.combo;
  document.querySelectorAll('.tool').forEach((b,i)=>{
   const equipped=profile.equipped[i]&&l?.id!==0;
   const name=equipped?stock[i].name:['小镊子','挖耳勺','小吸管'][i];
   b.title=name;
   const artwork='./'+(equipped?'special':'i')+i+'.webp';
   if(b.querySelector('img').getAttribute('src')!==artwork)b.querySelector('img').src=artwork;
   b.querySelector('span').textContent=name;b.classList.toggle('specialTool',equipped);
  });
 }
 function paintShop(){
  const busy=events.busy(),ready=events.canRelax()&&!events.finished()&&events.level()?.id!==0;
  $('#shop .funds b').textContent=profile.balance;
  $('#stock').innerHTML=stock.map(({name,detail},i)=>{
   const cost=price(profile,i),owned=cost===Infinity;
   const art=i<3?'<img src="./special'+i+'.webp" alt="">':icon(['puff','clock','spark','note'][i-3]);
   const state=i<3?owned?'已解锁':'永久':('× '+(i===4?profile.tokens:profile.bag[i]));
   const use=owned?profile.equipped[i]?'卸下':'装备':'使用';
   const apply=owned||i>2&&i!==4&&profile.bag[i]>0;
   return '<section>'+art+'<div><b>'+name+' <i>'+state+'</i></b><small>'+detail+'</small></div><aside>'+
    (apply?'<button data-use="'+i+'" '+(!ready&&!owned||owned&&busy&&!ready?'disabled':'')+'>'+use+'</button>':'')+
    (owned?'':'<button data-buy="'+i+'" aria-label="购买'+name+' '+cost+' 星币" '+(cost>profile.balance||busy?'disabled':'')+'>'+icon('coin')+cost+'</button>')+'</aside></section>';
  }).join('');
  $('#storeNote').textContent=muted?'当前浏览器无法保存进度。':busy?'接诊中可换装或使用库存，下次接诊前可购买。':profile.refund?'旧版升级已退回 '+profile.refund+' 星币。':'新工具永久解锁，可随时换回基础工具。第一关使用基础套装。';
  $('#records').textContent='接诊 '+profile.visits+' 次 · 累计 '+profile.stars+' 星 · 最高连击 '+profile.best+' 次';
  $('#shopBack').textContent=events.finished()?(accepted?$('#again').textContent:'接待下一位'):'返回游戏';
  $('#stock').querySelectorAll('button').forEach(b=>b.onclick=()=>{
   const i=Number(b.dataset.buy??b.dataset.use);
   let note;
   if(b.dataset.buy!=null){
    if(events.busy()||!buy(profile,i))return;
    note=i<3?'已解锁并装备'+(events.level()?.id===0?'，教学关结束后生效':''):'已放进背包';
   }else if(i<3){
    if(!profile.owned[i])return;
    profile.equipped[i]=!profile.equipped[i];note=profile.equipped[i]?'已装备':'已卸下';
   }else{
    if(!ready||!profile.bag[i])return;
    if(!events.use(i)){$('#storeNote').textContent='当前无需使用，库存未扣除。';return}
    profile.bag[i]--;shop.close();note='已使用';
   }
   events.click();store();update();paintShop();events.hints();
   $('#storeNote').textContent=stock[i].name+' · '+note;
  });
 }
 function shopOpen(){events.click();paintShop();shop.showModal()}
 $('#store').onclick=shopOpen;
 $('#shopBack').onclick=()=>{shop.close();if(events.finished())events.next(accepted)};
 $('#guest').onclick=()=>{
  if(events.level()){$('#choose').click();return}
  events.click();
  $('#clients').innerHTML=people.map((g,i)=>'<button data-patient="'+i+'" aria-pressed="'+(i===profile.patient)+'"><i class="avatar"></i><span><b>'+g.name+' · '+g.age+'</b><strong>'+g.note+' · 期待 '+g.goal+' · 诊费 '+g.fee+'</strong><small>'+g.desc+'</small></span></button>').join('');
  $('#patientNote').textContent=events.busy()?'如要更换客人，将重新开始本局。':'选择后直接开始，完成后可接待下一位。';
  $('#clients').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
   events.click();peopleBox.close();
   if(i===profile.patient&&!events.finished())return;
   events.replace(()=>{profile.patient=profile.practicePatient=i;events.play()});
  });
  peopleBox.showModal();
 };
 $('#calm').onclick=()=>{
  if(events.finished()||!events.canRelax())return;
  const amount=relax(visit,zone);
  if(amount){events.calm();update();toast('放松下来了  +'+amount,'good')}
 };
 function remaining(){return Math.max(0,Math.ceil((profile.closed-Date.now())/1000))}
 function countdown(){
  if(!pending)return;
  const t=remaining();
  $('#shutdown').textContent=t?'停业整顿 · '+t+' 秒后可重新接诊':pending.bill.bad?'整顿结束，可以重新接诊了':'';
  $('#again').disabled=$('#pickAgain').disabled=$('#cashShop').disabled=t>0;
 }
 setInterval(countdown,400);
 function showBill(){
  if(!pending)return;
  const {bill:b,prior,mission:r}=pending;
  const g=people[profile.patient];
  $('#outcome').textContent=!b.share&&!b.bad?'清洁完成':b.title;
  $('#stars').textContent=b.stars?'★'.repeat(b.stars):'';
  $('#result').innerHTML=g.name+' · 舒适度 '+visit.value+' / 期待 '+g.goal+'<br>完美 '+visit.perfect+' 次 · 最高连击 '+visit.best+' · 失误 '+visit.misses+' 次';
  $('#verdict').hidden=!r;
  $('#pickAgain').textContent=r?'关卡地图':'换个场景';
  $('#again').textContent='接待下一位';
  if(r){
   const l=levels[r.id];
   const title=b.bad?'暂停接诊':!r.passed?visit.automated?'示范结束':'再试一次':r.id===last?'全关通关':'第 '+(r.id+1)+' 关通过';
   $('#outcome').textContent=title;
   $('#stars').textContent='★'.repeat(r.stars)+'☆'.repeat(3-r.stars);
   $('#verdict').textContent=assessment(l,visit,r);
   $('#verdict').classList.toggle('pass',r.passed);
   $('#again').textContent=!r.passed?'重试第 '+(r.id+1)+' 关':r.id===last?'查看全部关卡':'进入第 '+(r.id+2)+' 关';
   $('#result').innerHTML=g.name+' · 舒适度 '+visit.value+' / 目标 '+l.min+'<br>最高连击 '+visit.best+(l.combo?' / 目标 '+l.combo:'')+' · 失误 '+visit.misses+' 次';
  }
  const line=(label,value)=>'<div><span>'+label+'</span><b>'+value+'</b></div>';
  $('#bill').innerHTML=(b.bad?line(visit.injuries>=2?'两次擦伤 · 赔付':'舒适度过低 · 赔付',-b.cost):
   line(b.share>=.999?(visit.packed?'高难诊费 ×1.6':'基础诊费'):'手动清洁 '+Math.round(b.share*100)+'% · 诊费',b.base)+
   line(b.service<0?'满意度折扣':'满意小费',sign(b.service))+line('连击与全工具奖励',sign(b.bonus))+(b.peel?line('完整剥离 × '+visit.intact,sign(b.peel)):'')+(b.cost?line('擦伤赔付',-b.cost):''))+
   (r?.bonus?line('首次通关奖励',sign(r.bonus)):'')+line('本局收支',sign(b.net)+' 星币');
  $('#rewind').disabled=!prior.tokens&&prior.balance<price(prior,4);
  $('#rewind span').textContent=prior.tokens?'时光回流 · 消耗 1 个沙漏（有 '+prior.tokens+' 个）':$('#rewind').disabled?'沙漏不足 · 下次可在商店补充':'花 95 星币买沙漏并重试';
  $('#rewind').title='撤回本局收支，回到相同布局的开局';
  $('#admire').hidden=b.bad;countdown();
  if(!win.open)win.showModal();
 }
 function accept(){
  if(!pending||remaining())return false;
  accepted=pending.mission;pending=null;store();win.close();return true;
 }
 win.addEventListener('cancel',e=>e.preventDefault());
 $('#rewind').onclick=()=>{
  if(!pending||!rewind(profile,pending.prior))return;
  events.click();pending=null;normalize(profile);win.close();events.replay();toast('时间倒流 · 回到本局开始','good');
 };
 $('#again').onclick=()=>{if(accept())events.next(accepted)};
 $('#cashShop').onclick=()=>{if(accept())shopOpen()};
 $('#admire').onclick=()=>{if(accept())events.review()};
 $('#pickAgain').onclick=()=>{if(accept())$('#choose').click()};
 return {profile,update,toast,toolTags,showBill,store,
  get visit(){return visit},get guest(){return people[profile.patient]},get pending(){return pending},
  begin(restore){
   accepted=null;visit=restore?pending.visit:startVisit(profile);store();update(0);$('#float').getAnimations().forEach(a=>a.cancel());
  },
  end(spec){
   if(pending)return;
   const prior=copy(profile),bill=settle(profile,visit,Date.now());
   const mission=award(profile,visit,bill,spec);
   pending={prior,bill,visit,spec,mission};store();toolTags(null);update();
  }
 };
}
