// Level data is separate from the seven free-play scenes. IDs are append-only
// so an older save keeps its meaning when new chapters are added.
import {PACKED} from './challenge.js';
import {people} from './clinic.js';
export const chapters=[
 ['初次接诊','熟悉三件工具'],['独立接诊','换工具与松动硬栓'],
 ['精细操作','控制力度与安抚'],['深层挑战','逐层清除堵塞']
];
// w: wet, f: flake, a: amber, l: lint, g: grit, p: plug. A capital
// designates a pressure-sensitive deposit. Each string is a depth band.
const table=[
 ['轻柔吸取',1,2,['www'],45,0,'小吸管对准湿块，按住不动。中途松手也能保留进度。'],
 ['薄片练习',1,1,['ff','ff'],50,0,'用挖耳勺按住薄片向上刮。清完入口会自动前进。'],
 ['夹取与梳理',1,3,['aaa','ll'],55,0,'镊子夹住黏块向外拉，遇到棉絮就向右梳出。'],
 ['轮换工具',0,0,['awf','gwl'],58,1,'负荷条变橙时换工具。细屑要用吸管横扫。'],
 ['弯道深处',0,5,['lg','fw','agl'],61,2,'观察弯道里的目标。客人要晃头时，立即松手。'],
 ['松动硬栓',0,4,['pf','gwf','pla'],65,2,'嵌顿硬栓要用耳勺左右来回晃松，再用镊子夹出。'],
 ['绿区松手',0,0,['aFw','glf','paw'],68,2,'薄片上出现绿色瞄点时，按住中心，指针进入绿区立刻松手。'],
 ['安抚朵朵',2,0,['wla','Fwg','gAl'],71,2,'朵朵更敏感。每段可安抚一次，恢复舒适度并暂时稳住镜头。'],
 ['贴壁难题',2,4,['pgF','wAl','pLg'],74,3,'贴壁薄片、黏连块和缠结棉絮都需要控力。避开晃头再动手。'],
 ['硬芯初现',0,PACKED,[4,5],78,3,'先清外层，晃松硬芯后换镊子控力夹出，再清后层。'],
 ['三段深潜',0,PACKED,[4,4,5],83,4,'三段都有堵塞。留意工具负荷，把安抚留到紧张时使用。'],
 ['最后一诊',2,PACKED,[4,5,6],88,5,'朵朵的三段耳道完全堵塞。注意晃头预警，尽量保持完美连击。']
];
const names={w:'wet',f:'flake',a:'amber',l:'lint',g:'grit',p:'plug'};
const pictures=['wet','flake','amber','grit','lint','plug','flake','amber','lint','plug','plug','plug'];
export const levels=table.map(([name,patient,caseId,bands,min,combo,tip],id)=>({
 id,name,patient,caseId,bands,min,combo,tip,chapter:Math.floor(id/3),picture:pictures[id],
 count:bands.reduce((sum,b)=>sum+(typeof b==='string'?b.length:b+3),0),
 fatigue:[.22,.3,.42,.65,.75,.82,.86,.9,.95,.96,1,1][id],
 penalty:[.45,.55,.65,.75,.82,.87,.9,.9,.95,.97,1,1][id],
 pressureHelp:[0,0,0,0,0,0,.14,.10,.07,.05,.025,0][id],
 moves:id>=4,bonus:20+Math.floor(id/3)*10+(id%3===2?25:0)
}));
export const last=levels.length-1;
export function materialAt(level,zone,i){
 const mark=level?.bands[zone]?.[i];
 return mark&&names[mark.toLowerCase()];
}
export function applyLevel(list,level){
 if(!level)return list;
 const perBand=[0,0,0];
 const filtered=list.filter(p=>{
  const band=level.bands[p.zone];
  if(band==null)return false;
  if(level.caseId===PACKED)return p.layer!==0||perBand[p.zone]++<band;
  const code=band[perBand[p.zone]++];
  if(!code)return false;
  p.fragile=code!==code.toLowerCase();
  p.sealed=p.kind==='plug';
  return true;
 });
 filtered.forEach((p,i)=>p.idx=i);
 return filtered;
}
export function normalize(profile){
 let open=true;
 profile.medals=levels.map((_,i)=>{
  const n=profile.medals?.[i];
  if(!open||!Number.isInteger(n)||n<1||n>3){open=false;return 0}
  return n;
 });
}
export const cleared=profile=>profile.medals.filter(Boolean).length;
export const frontier=profile=>Math.min(last,cleared(profile));
export const starCount=profile=>profile.medals.reduce((n,s)=>n+s,0);
export const playable=(profile,id)=>Number.isInteger(id)&&id>=0&&id<=frontier(profile);
export function goal(l){
 return '舒适度 ≥ '+l.min+(l.combo?' · 完美连击 ≥ '+l.combo:'');
}
export function grade(l,v,complete){
 if(!complete||v.automated||v.manual<1-1e-6||v.value<l.min||v.best<l.combo)return 0;
 if(v.value<people[l.patient].goal)return 1;
 return v.misses===0&&v.best>=Math.max(2,l.combo+1)?3:2;
}
// Record once at settlement. Reopening the pending receipt is read-only.
export function award(profile,visit,bill,spec){
 const l=levels[spec.level];
 if(!l||!playable(profile,l.id))return null;
 const complete=!bill.bad&&spec.parts.length===l.count&&spec.parts.every(part=>part[2]);
 const stars=grade(l,visit,complete),previous=profile.medals[l.id];
 const first=!!stars&&!previous;
 const bonus=first?l.bonus:0;
 if(stars>previous){
  profile.medals=profile.medals.slice();profile.medals[l.id]=stars;
 }
 profile.balance+=bonus;bill.net+=bonus;
 return {id:l.id,stars,previous,first,bonus,complete,passed:stars>0};
}
export function nextLevel(result){
 if(!result.passed)return result.id;
 return result.id===last?null:result.id+1;
}
export function assessment(l,v,r){
 if(!r.complete)return '本关未完成，安抚客人后再试一次。';
 if(v.automated||v.manual<1-1e-6)return '演示不计通关，请亲手清完本关。';
 if(!r.passed){
  const missing=[];
  if(v.value<l.min)missing.push('舒适度还差 '+(l.min-v.value)+' 点');
  if(v.best<l.combo)missing.push('还需达成 '+l.combo+' 次完美连击');
  return missing.join(' · ');
 }
 if(r.first&&l.id===last)return '已完成全部 12 关！可以回到地图挑战满星。';
 if(r.first&&l.id%3===2)return '新章节已解锁 · '+chapters[l.chapter+1][0];
 if(r.first)return '已解锁第 '+(l.id+2)+' 关 · '+levels[l.id+1].name;
 if(r.stars>r.previous)return '刷新星级纪录！';
 return '本关最佳 '+Math.max(r.previous,r.stars)+' 星 · 可重复挑战';
}
