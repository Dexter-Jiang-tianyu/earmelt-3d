// These are rules for the toy, not real-world procedures.
export const tools=['小镊子','挖耳勺','小吸管'];
export const kinds={
 amber:{name:'油性黏块',short:'黏块',tool:0,action:'pull',hint:'夹住往外拉',duration:1.78},
 flake:{name:'干性薄片',short:'干片',tool:1,action:'lift',hint:'从下向上轻刮',duration:1.24},
 wet:{name:'柔软湿块',short:'湿块',tool:2,action:'hold',hint:'原地按住吸取',duration:1.61},
 plug:{name:'深色硬栓',short:'硬栓',tool:1,action:'rock',hint:'左右来回松动',duration:1.72},
 lint:{name:'棉絮纤维',short:'棉絮',tool:0,action:'comb',hint:'向右梳出',duration:1.56},
 grit:{name:'松散细屑',short:'细屑',tool:2,action:'sweep',hint:'横向扫过',duration:1.19}
};
const loose={name:'已松动的硬栓',short:'松动硬栓',tool:0,action:'pull',hint:'夹住往外拉',duration:1.69};
// For regular deposits, removal per pass is a fraction of
// the ORIGINAL mass, so tools can be mixed and the last pass is finite.
const actions={
 pull:'夹住往外拉',lift:'向上轻刮',hold:'按住吸取',comb:'向右梳出',rock:'左右晃松',sweep:'横向扫过'
};
const ways={
 amber:[['pull',1,0],['lift',.56,1],['hold',1,0,2.9]],
 flake:[['pull',.56,0],['lift',1,0],['hold',1,0,2.1]],
 wet:[['pull',.36,4],['lift',.6,1],['hold',1,0,.84]],
 plug:[['pull',.35,6],['rock',.2,0],['hold',1,0,4.65]],
 loose:[['pull',1,0],['lift',.8,1],['hold',1,0,2.65]],
 lint:[['comb',1,0],['lift',.55,3],['hold',1,0,2.4]],
 grit:[['pull',.34,2],['lift',.56,0],['sweep',1,0]]
};
export function rule(p,t,level=0){
 const base=p.loose?loose:kinds[p.kind];
 t??=base.tool;
 const short=p.core?(p.loose?'松动硬芯':'嵌顿硬芯'):p.sealed&&!p.loose?'嵌顿硬栓':
  p.fragile?({amber:'黏连块',flake:'贴壁薄片',lint:'缠结棉絮',wet:'敏感湿块'})[p.kind]:base.short;
 const block=(label,hint)=>({...base,short,tool:t,action:'blocked',blocked:true,optimal:false,passes:1,amount:0,loss:0,label,hint});
 if(p.sealed){
  if(!p.loose&&t===2)return block('吸不动','先用耳勺左右晃松');
  if(!p.loose&&t===0)return block('勿强拉','先用耳勺左右晃松');
  if(p.core&&p.loose&&t!==0)return block(t===2?'吸不动':'勿硬撬','换镊子，绿区松手');
 }
 if(p.fragile&&t===2&&p.kind!=='wet')return block('吸不动','换'+tools[base.tool]+'，绿区松手');
 const timed=p.core&&p.loose||p.fragile;
 if(timed){
  return {...base,short,tool:t,action:'pressure',amount:1,hold:0,optimal:t===base.tool,
   loss:t===base.tool?0:3,label:t===base.tool?'控力':'费力',passes:1,hint:'按住至绿区松手',duration:1.65};
 }
 const [action,power,cost,seconds]=ways[p.loose?'loose':p.kind][t];
 const left=p.remaining??1,optimal=t===base.tool;
 const bulk=Math.min(1.3,Math.max(.79,Math.sqrt((p.w??p.rx??36)*(p.h??p.ry??30)/1140)));
 const amount=power===1?1:power*(1+level*.2)/(p.big&&!p.loose&&t===0?1.35:1);
 const hold=action==='hold'?Math.max(.42,seconds*left*bulk/(1+level*.24)):0;
 const loss=cost?Math.max(1,cost-level):0;
 const label=loss>1?'费力':optimal?'推荐':loss?'稍重':action==='hold'?'慢吸':'轻柔';
 const hint=action==='hold'?(hold>1.4?'按住慢吸':'按住吸取')+' '+hold.toFixed(1)+'秒':actions[action];
 return {...base,short,tool:t,optimal,action,amount,hold,loss,label,hint,passes:Math.ceil(left/amount-1e-6),duration:hold?hold+.3:base.duration};
}
export const cue=(p,t,level=0)=>{
 const r=rule(p,t,level);
 return r.short+' · '+r.hint+(r.action!=='rock'&&r.passes>1?' ×'+r.passes:'')+(r.loss>1?' · 费力':'');
};
export const canals=['宽圆','斜长','柔润','窄弯'];
export const cases=[
 {name:'混合清洁',canal:1,desc:'六种混合',types:['amber','flake','wet','plug','lint','grit']},
 {name:'层层干片',canal:2,desc:'轻刮薄片',types:['flake']},
 {name:'柔润湿块',canal:3,desc:'吸走湿块',types:['wet']},
 {name:'油性黏块',canal:1,desc:'拉开黏丝',types:['amber']},
 {name:'深色硬栓',canal:4,desc:'松动再夹取',types:['plug','grit','flake']},
 {name:'棉絮细屑',canal:2,desc:'梳出再清扫',types:['lint','grit']},
 {name:'重度堵塞',canal:1,desc:'三层堵塞 · 基础诊费 ×1.6',types:Object.keys(kinds)}
];
export function random(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
export function stroke(action){
 return {action,dx:0,dy:0,travel:0,turn:false,sign:0,extreme:0,path:0,stationary:0,amount:0};
}
// Measure in pixels relative to the original touch, regardless of camera movement.
export function trace(s,x,y,dt=0){
 s.path+=Math.hypot(x-s.dx,y-s.dy);s.dx=x;s.dy=y;
 const d=Math.hypot(x,y);
 s.travel=Math.max(s.travel,d);
 switch(s.action){
  case 'pull':s.amount=d/71;break;
  case 'comb':s.amount=Math.min(x/58,1.38-Math.abs(y)/105);break;
  case 'lift':s.amount=-y/46;break;
  case 'sweep':s.amount=Math.abs(x)/57;break;
  case 'hold':
   s.stationary=d<(s.radius??39)?s.stationary+dt:Math.max(0,s.stationary-dt*2);
   s.amount=s.stationary/(s.seconds??.84);break;
  case 'rock':
   if(!s.sign&&Math.abs(x)>7)s.sign=Math.sign(x);
   const reach=x*s.sign;
   if(!s.turn&&reach<-7){s.sign=-s.sign;s.extreme=-reach}
   s.extreme=Math.max(s.extreme,x*s.sign);
   if(s.extreme>=24)s.turn=true;
   s.amount=s.turn?.5+Math.max(0,s.extreme-x*s.sign)/49:.5*s.extreme/24;
   break;
 }
 s.amount=Math.min(1,Math.max(0,s.amount));
 return s.amount;
}
