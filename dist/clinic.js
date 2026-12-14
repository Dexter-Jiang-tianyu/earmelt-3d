// Game balance only. No real payments or medical claims.
export const people=[
 {name:'小悠',age:'成人',note:'耐受适中',start:72,goal:86,sense:1,fee:100,shake:42,desc:'喜欢流畅的动作，适合练习连击。'},
 {name:'陈爷爷',age:'长者',note:'耐受较高',start:78,goal:82,sense:.65,fee:85,shake:30,desc:'不太怕痒，操作失误时扣分较少。'},
 {name:'朵朵',age:'儿童',note:'比较敏感',start:69,goal:90,sense:1.5,fee:135,shake:62,desc:'紧张时会哭闹、晃头，记得及时安抚。'}
];
export const stock=[
 {name:'三爪镊',cost:190,detail:'宽夹口可同时带走附近的棉絮或黏块。'},
 {name:'环形勺',cost:245,detail:'挖出更宽的缺口，单次能带走更多硬块。'},
 {name:'旋风吸管',cost:290,detail:'同时吸走附近的湿块和细屑，硬芯除外。'},
 {name:'云朵糖',cost:38,detail:'本局舒适度 +12，平复晃动 10 秒。'},
 {name:'时光沙漏',cost:95,detail:'结算时撤回本局收支和停业，重试相同布局。'},
 {name:'软化喷雾',cost:55,detail:'软化当前层，分块更快，普通敏感块免控力。'},
 {name:'静心铃',cost:46,detail:'清空工具负荷，让客人和滑动的异物静止 15 秒。'}
];
export const limit=(v,a=0,b=100)=>Math.min(b,Math.max(a,v));
export const fresh=()=>({version:7,balance:120,owned:[false,false,false],equipped:[false,false,false],bag:{3:1,5:0,6:0},tokens:1,visits:0,best:0,stars:0,closed:0,patient:0,seq:0});
export function migrate(p){
 if(p.version>=7)return false;
 let refund=0;
 [110,120,145,170].forEach((base,i)=>{
  for(let n=0;n<Math.min(3,p.levels?.[i]||0);n++)refund+=Math.round(base*(1+n*.65));
 });
 Object.assign(p,{...fresh(),...p,version:7,refund,balance:p.balance+refund});
 delete p.levels;
 return true;
}
export const price=(p,i)=>!stock[i]||i<3&&p.owned[i]?Infinity:stock[i].cost;
export function buy(p,i){
 const cost=price(p,i);
 if(p.balance<cost)return false;
 p.balance-=cost;
 if(i===4)p.tokens++;
 else if(i<3)p.equipped[i]=p.owned[i]=true;
 else p.bag[i]++;
 return true;
}
export function snapshot(p){
 return {...p,owned:p.owned.slice(),equipped:p.equipped.slice(),bag:{...p.bag},medals:p.medals?.slice()};
}
export function startVisit(p){
 const guest=people[p.patient];
 return {value:guest.start,intact:0,perfect:0,combo:0,best:0,misses:0,actions:0,manual:0,automated:0,tools:0,soothed:0,bumps:0,injuries:0,packed:false};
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
 const peel=bad?0:(v.intact||0)*55;
 return {bad,title,stars,base,bonus,peel,service,cost,net:base+service+bonus+peel-cost,share};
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
 Object.assign(profile,snapshot(prior));
 if(!profile.tokens)buy(profile,4);
 profile.tokens--;
 return true;
}
