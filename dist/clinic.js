// Game balance only. No real payments or medical claims.
export const people=[
 {name:'小悠',age:'成人',note:'耐受适中',start:72,goal:86,sense:1,fee:100,shake:42,desc:'喜欢流畅的动作，适合练习连击。'},
 {name:'陈爷爷',age:'长者',note:'耐受较高',start:78,goal:82,sense:.65,fee:85,shake:30,desc:'不太怕痒，操作失误时扣分较少。'},
 {name:'朵朵',age:'儿童',note:'比较敏感',start:69,goal:90,sense:1.5,fee:135,shake:62,desc:'紧张时会哭闹、晃头，记得及时安抚。'}
];
export const stock=[
 {name:'防滑镊子',cost:110,detail:'更容易夹准，缩短拉取距离。'},
 {name:'柔边耳勺',cost:120,detail:'缩短刮取距离，减少用力时的不适。'},
 {name:'静音吸管',cost:145,detail:'提升吸力，扩大吸取时的稳定范围。'},
 {name:'云朵枕',cost:170,detail:'每级开局舒适度 +4，减轻晃动。'},
 {name:'时光沙漏',cost:95,detail:'结算时用 1 个，撤回本局收支和停业，原局重试。'}
];
export const limit=(v,a=0,b=100)=>Math.min(b,Math.max(a,v));
export const fresh=()=>({balance:120,levels:[0,0,0,0],tokens:1,visits:0,best:0,stars:0,closed:0,patient:0,seq:0});
export const price=(profile,i)=>i===4?stock[i].cost:profile.levels[i]===3?Infinity:Math.round(stock[i].cost*(1+profile.levels[i]*.65));
export function buy(profile,i){
 const cost=price(profile,i);
 if(profile.balance<cost)return false;
 profile.balance-=cost;
 if(i===4)profile.tokens++;else profile.levels[i]++;
 return true;
}
export function startVisit(p){
 const guest=people[p.patient];
 return {value:guest.start+p.levels[3]*4,perfect:0,combo:0,best:0,misses:0,actions:0,manual:0,automated:0,tools:0,soothed:0,bumps:0,injuries:0,packed:false};
}
export function relax(v,zone){
 if(v.soothed&(1<<zone)||v.value>=100)return 0;
 v.soothed|=1<<zone;
 const old=v.value;v.value=limit(old+8);
 return v.value-old;
}
export function judge(a,level){
 const s=a.gesture;
 if(a.bot)return 'auto';
 if(a.tapped)return 'assist';
 if(a.r.action==='pressure'&&a.r.optimal)return a.precise?'perfect':'normal';
 if(a.r.loss>=2)return 'rough';
 if(a.hit>.66+level*.075)return 'normal';
 let accurate=false;
 switch(s.action){
  case 'hold':accurate=s.travel<=14+level*5;break;
  case 'lift':accurate=Math.abs(s.dx)<18+level*5;break;
  case 'comb':case 'sweep':case 'rock':accurate=Math.abs(s.dy)<19+level*5;break;
  case 'pull':accurate=s.path<=s.travel*1.2+level*5;break;
 }
 return accurate?'perfect':'normal';
}
export function rate(v,guest,result,loss=0){
 const old=v.value;
 v.actions++;
 if(result==='auto'){v.automated++;v.combo=0;return 0}
 const costs={miss:10,blocked:9,overload:15,slip:13,late:15,early:10,bump:8,injury:19};
 const fail=result in costs,perfect=result==='perfect';
 if(result==='injury')v.injuries=(v.injuries||0)+1;
 if(result==='bump')v.bumps=(v.bumps||0)+1;
 if(perfect){
  v.perfect++;v.combo++;v.best=Math.max(v.best,v.combo);
 }else v.combo=0;
 if(fail)v.misses++;
 const gain=perfect?3+(v.combo>=3?1:0):result==='normal'?1:0;
 const penalty=fail?costs[result]:loss;
 v.value=limit(v.value+gain-Math.round(penalty*guest.sense));
 return v.value-old;
}
export const failed=v=>v.value<=20||v.injuries>=2;
export function invoice(p,v){
 const g=people[p.patient],bad=failed(v);
 const total=v.value,over=total>g.goal;
 const title=bad?'暂停接诊':over?'超出期待':total===g.goal?'正合心意':total>=65?'还算满意':total>=40?'有些不适':'体验不佳';
 const stars=bad?0:over?5:total===g.goal?4:total>=65?3:total>=40?2:1;
 // Award only the share cleaned by hand. Watching can never mint money.
 const share=v.manual?Math.min(1,v.manual):0;
 const base=bad?0:Math.round(g.fee*share*(v.packed?1.6:1));
 const service=bad?0:Math.round(base*(over?.25+.02*(total-g.goal):Math.max(-.9,(total-g.goal)*.02)));
 const bonus=!bad&&total>=65?Math.round(share*(Math.max(0,v.best-1)*3+(v.tools===7?15:0))):0;
 const cost=bad?Math.min(p.balance,180):v.injuries?Math.min(45,base+service+bonus+p.balance):0;
 return {bad,title,stars,base,bonus,service,cost,net:base+service+bonus-cost,share};
}
export function settle(p,v,now){
 const bill=invoice(p,v);
 p.balance+=bill.net;
 if(bill.bad)p.closed=now+30000;
 else if(bill.share){p.visits++;p.stars+=bill.stars;p.best=Math.max(p.best,v.best)}
 return bill;
}
export function rewind(profile,prior){
 // 'prior' is captured immediately before settlement, including purchases.
 if(!prior.tokens&&prior.balance<stock[4].cost)return false;
 Object.assign(profile,prior,{levels:prior.levels.slice()});
 if(!profile.tokens)buy(profile,4);
 profile.tokens--;
 return true;
}
