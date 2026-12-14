import {cut,contact} from '../dist/carve.js';
import assert from 'node:assert/strict';
import * as T from '../dist/three.js';
import {levels,chapters,normalize,frontier,starCount,cleared,playable,award,grade,nextLevel,assessment} from '../dist/campaign.js';
import {fresh,people,startVisit,settle,rewind,rate,judge} from '../dist/clinic.js';
import {cases,rule,stroke,trace} from '../dist/cases.js';
import {distribution,camera} from '../dist/depth.js';
import {selectable,pressure,releaseCheck,PACKED} from '../dist/challenge.js';
import {lining} from '../dist/canal.js';
import {World} from '../dist/world.js';
assert.equal(chapters.length,4);
assert.equal(levels.length,20);
const p=fresh();
p.owned=[true,false,true];p.tokens=2;p.balance=620;
normalize(p);assert.deepEqual(p.owned,[true,false,true]);assert.equal(p.balance,620);assert.equal(p.tokens,2);
assert.equal(frontier(p),0);assert(!playable(p,-1));assert(!playable(p,1));assert(!playable(p,12));
const corrupt={medals:[2,0,3,99]};normalize(corrupt);assert.equal(frontier(corrupt),1);
const sim=Object.assign(Object.create(World.prototype),{scene:new T.Scene(),camera:camera(),ray:new T.Raycaster(),pieces:[]});
let pulls=0,passes=0;
for(const l of levels){
 const {id,caseId}=l;
 const guest=people[l.patient];p.patient=l.patient;
 assert.equal(frontier(p),id);assert(playable(p,id));assert(!playable(p,id+1));
 if(id){
  const prev=levels[id-1];
  for(const key of ['combo','fatigue','penalty'])assert(l[key]>=prev[key]);
 }
 for(let round=0;round<10;round++){
  const layout=distribution(caseId,round,null,id);
  assert.equal(layout.length,l.count);
  assert.deepEqual([...new Set(layout.map(p=>p.zone))],l.bands.map((b,i)=>i));
  if(l.boss)assert(layout.some(p=>p.core));
  if(id===0)assert.equal(new Set(layout.map(p=>p.kind)).size,6);
  if(id===1)assert(layout.filter(p=>p.kind==='grit').length>=4);
  if(id===19)assert.equal(layout.filter(p=>p.core).length,3);
  if(l.mode==='tide')assert(layout.some(p=>p.drift));
  if(l.mode==='layers')assert(layout.every(p=>p.stratum));
 }
 if(sim.tunnel){sim.scene.remove(sim.tunnel.mesh);sim.tunnel.dispose()}
 sim.canal=cases[caseId].canal;sim.tunnel=lining(sim.canal,true);sim.scene.add(sim.tunnel.mesh);
 const list=sim.rebuild(0,caseId,null,id);
 const v=startVisit(p);v.packed=caseId===PACKED;
 for(let zone=0;zone<l.bands.length;zone++){
  sim.frame(zone);
  while(selectable(list,zone).length){
   const obj=selectable(list,zone)[0];
   const r=rule(obj);assert(r.optimal&&!r.blocked);
   assert.equal(sim.pick(obj.x,obj.y,12,r.tool,zone)?.idx,obj.idx,'level '+id+' target '+obj.idx);
   const s=stroke(r.action);
   let precise=false;
   if(s.action==='pressure'){
    const gate=pressure(obj,0,l.pressureHelp);
    const mid=(gate.low+gate.high)/2*gate.span;
    precise=releaseCheck(gate,mid,0,0)==='ok';assert(precise);
   }else{
    s.seconds=r.hold;
    if(s.action==='hold')trace(s,0,0,r.hold+.02);
    else if(s.action==='rock'){trace(s,-35,0);trace(s,0,0)}
    else if(s.action==='lift')trace(s,0,-62);
    else trace(s,77,0);
    assert.equal(s.amount,1);
   }
   const type=judge({gesture:s,r,hit:0,precise},0);assert.equal(type,'perfect');
   rate(v,guest,type);v.tools|=1<<r.tool;pulls++;
   const fraction=r.carve?cut(obj,contact(sim,obj,obj,r.tool,true),r.amount):Math.min(obj.remaining,r.amount);v.manual+=fraction/list.length;
   obj.remaining-=fraction;
   if(r.action==='rock')obj.loose=true;
   else if(obj.remaining<1e-6){obj.gone=true;obj.group.visible=false;sim.frame(zone)}
   assert(pulls<500);
  }
 }
 assert.equal(grade(l,v,true),3);assert.equal(grade(l,v,false),0);
 assert.equal(grade(l,{...v,automated:1},true),0);assert.equal(grade(l,{...v,manual:.99},true),0);
 assert.equal(grade(l,{...v,value:l.min-1},true),0);assert.equal(grade(l,{...v,value:l.min},true),l.min>=guest.goal?3:1);
 if(l.combo)assert.equal(grade(l,{...v,best:l.combo-1},true),0);
 assert.equal(grade(l,{...v,misses:1},true),l.mode==='perfect'?0:2);
 const spec={level:id,parts:list.map(q=>[q.remaining,q.loose,q.gone])};
 const prior=structuredClone(p),bill=settle(p,v,1000);
 const normal=bill.net;const result=award(p,v,bill,spec);
 assert.equal(bill.net,normal+l.bonus);
 assert.equal(result.first,true);assert.equal(p.balance,prior.balance+bill.net);assert.equal(starCount(p),(id+1)*3);
 assert.equal(cleared(p),id+1);assert.equal(nextLevel(result),id===19?null:id+1);assert(assessment(l,v,result));
 const save=JSON.parse(JSON.stringify({profile:p,pending:{prior,bill,visit:v,spec,mission:result}}));
 normalize(save.profile);assert.deepEqual(p,save.profile);
 assert(rewind(save.profile,save.pending.prior));assert.deepEqual(save.profile.medals,prior.medals);
 assert.equal(save.profile.balance,prior.balance);assert.equal(save.profile.tokens,prior.tokens-1);
 const replay=award(p,{...v,value:l.min},{...bill},spec);assert.equal(replay.bonus,0);assert.equal(p.medals[id],3);
 const failed=award(p,{...v,value:l.min-1},{...bill},spec);
 assert.equal(nextLevel(failed),id);assert.equal(failed.stars,0);assert.equal(p.medals[id],3);
 assert.equal(award(p,v,bill,{...spec,level:-1}),null);
 passes++;
}
assert.equal(starCount(p),60);assert.equal(cleared(p),20);
console.log('Passed '+passes+' levels, '+pulls+' successful inputs, 200 layouts, 60 stars, unlocks, saves, rewind and repeat rewards.');
