import {PACKED} from './challenge.js';
import {people} from './clinic.js';
export const chapters=[
 ['初诊日','材质'],['小风波','运动'],['深弯处','视角'],['夜班','精度']
];
// Each string is one depth band. Capitals mark pressure-sensitive pieces.
// A number counts the front braces of a full-width deposit.
const table=[
 ['初次上手',1,PACKED,[4],45,0,'入门练习 · 三件工具、六种材质，加上一整块硬芯。','lesson','amber'],
 ['金沙滩',0,5,['ggg','fgw'],64,2,'细沙铺满了入口，深处还留着一小片水洼。','sand','grit'],
 ['拉丝糖',0,3,['aal','aAw'],66,2,'黏丝藕断丝连，越往里阻力越大。','elastic','amber'],
 ['千层酥',1,1,['ffg','Fff','af'],70,2,'干片一层压着一层，底下还藏着什么？','stack','flake'],
 ['沉睡巨石',0,PACKED,[1],72,2,'第一枚巨型硬芯，厚壳上有三道琥珀色的接缝。','stone','plug'],
 ['结成一团',0,5,['lgl','lLa','lfg'],69,2,'棉絮缠在一起，零星的细屑夹在纤维之间。','knots','lint'],
 ['坐不住',2,0,['waf','glA'],70,2,'朵朵坐不住，时不时就想扭头看看门外。','restless','wet'],
 ['潮汐',0,2,['wwg','fwW','gaw'],72,3,'一串水珠在弧面上来回滑动。','tide','wet'],
 ['针眼弯',0,4,['pgF','wl','pag'],74,3,'狭长的弯道里，一点空间都很珍贵。','narrow','plug'],
 ['蜜蜡封印',2,PACKED,[3],75,3,'一整片金黄的蜜蜡，表面连着四道接缝。','honey','amber'],
 ['背光面',0,5,['lfA','agL','fwg'],75,3,'弯道的背面有几处若隐若现的影子。','blind','lint'],
 ['碎饼干',1,1,['fgg','Fgg','fga'],78,3,'一碰就碎的脆片，落下的碎屑也算在内。','brittle','flake'],
 ['怕痒的客人',2,0,['WlA','FgL','Awa'],77,3,'朵朵今天对细微的触碰都很敏感。','sensitive','flake'],
 ['滚珠迷局',0,3,['gaw','aga','pAg'],79,3,'圆珠在弯道里打转，转眼就换了个位置。','roll','amber'],
 ['双重门',0,PACKED,[2,3],81,4,'两道堵塞之间，隔着一段短短的弯道。','double','plug'],
 ['微尘',0,5,['glF','wag','Lfg'],81,4,'细小的纤维和碎屑藏进了褶皱。','micro','grit'],
 ['夹心千层',0,4,['lFp','aWl','fAp'],82,4,'三段截然不同的夹层，越往里越紧实。','layers','flake'],
 ['失重时刻',2,2,['gWw','agl','waF'],83,4,'弯道里的小颗粒一会儿聚拢，一会儿散开。','gravity','wet'],
 ['零失误委托',0,0,['AlF','Wpg','Lwf'],85,4,'小悠今天的委托有一个特别条件，全程零失误。','perfect','amber'],
 ['最后一诊',2,PACKED,[4,5,6],88,5,'三道巨型堵塞，朵朵已经开始不耐烦了。','final','plug']
];
const names={w:'wet',f:'flake',a:'amber',l:'lint',g:'grit',p:'plug'};
export const levels=table.map(([name,patient,caseId,bands,min,combo,tip,mode,picture],id)=>({
 id,name,patient,caseId,bands,min,combo,tip,mode,picture,chapter:Math.floor(id/5),boss:id%5===4,
 count:bands.reduce((sum,b)=>sum+(typeof b==='string'?b.length:b+3),0),
 fatigue:id?Math.min(1,.62+.026*id):.23, penalty:id?Math.min(1,.76+.018*id):.32,
 pressureHelp:id?Math.max(0,.11-.006*id):.20,
 moves:id>=2,bonus:25+Math.floor(id/5)*15+(id%5===4?50:0)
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
 filtered.forEach((p,i)=>{
  p.idx=i;p.mode=level.mode;
  if(p.core){
   p.joints=level.id===0?2:3+Math.floor(level.id/5);
   p.honey=level.mode==='honey'||level.mode==='double'&&p.zone===1;
  }
  if(level.id===0){p.fragile=false;p.sealed=p.kind==='plug'}
  if(['stack','layers','brittle'].includes(level.mode)){
   p.stratum=true;p.layer=i-filtered.findIndex(q=>q.zone===p.zone);
  }
  if((level.mode==='tide'&&p.kind==='wet')||(level.mode==='roll'&&p.kind==='amber')||
    (level.mode==='gravity'&&['grit','wet','amber'].includes(p.kind)))p.drift=true;
 });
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
 return (l.mode==='perfect'?'零失误 · ':'')+'舒适度 ≥ '+l.min+(l.combo?' · 完美连击 ≥ '+l.combo:'');
}
export function grade(l,v,complete){
 if(l.mode==="perfect"&&v.misses||!complete||v.automated||v.manual<1-1e-6||v.value<l.min||v.best<l.combo)return 0;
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
 if(!r.complete)return '本关未完成 · 再试一次';
 if(v.automated||v.manual<1-1e-6)return '演示不计通关，请亲手清完本关。';
 if(!r.passed){
  const missing=[];
  if(l.mode==='perfect'&&v.misses)missing.push('本关要求零失误');
  if(v.value<l.min)missing.push('舒适度还差 '+(l.min-v.value)+' 点');
  if(v.best<l.combo)missing.push('还需达成 '+l.combo+' 次完美连击');
  return missing.join(' · ');
 }
 if(r.first&&l.id===last)return '已完成全部 20 关！可以回到地图挑战满星。';
 if(r.first&&l.id%5===4)return '新章节已解锁 · '+chapters[l.chapter+1][0];
 if(r.first)return '已解锁第 '+(l.id+2)+' 关 · '+levels[l.id+1].name;
 if(r.stars>r.previous)return '刷新星级纪录！';
 return '本关最佳 '+Math.max(r.previous,r.stars)+' 星 · 可重复挑战';
}
