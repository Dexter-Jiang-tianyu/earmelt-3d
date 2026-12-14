import assert from 'node:assert/strict';
import * as T from '../dist/three.js';
import {World} from '../dist/world.js';
import {distribution,moveCamera,atScreen,wallGap,camera,STEP,axis,wall} from '../dist/depth.js';
import {lining} from '../dist/canal.js';
import {rule,cases,canals,kinds,random} from '../dist/cases.js';
import {startVisit,people,fresh,failed,judge,rate,settle,rewind,invoice} from '../dist/clinic.js';
import {PACKED,selectable,currentLayer,motionState,cool,exert,pressure,releaseCheck,startle,calmMotion,motionTick,cameraMotion,impact,waveDuration} from '../dist/challenge.js';

const sim=Object.assign(Object.create(World.prototype),{
 scene:new T.Scene(),camera:camera(),ray:new T.Raycaster(),canal:1,tunnel:lining(1,true),pieces:[]
});
sim.scene.add(sim.tunnel.mesh);
let picks=0,timed=0,layouts=0;
const names=Object.keys(kinds);
const play=(list,packed,rendered=false)=>{
 layouts++;
 for(let zone=0;zone<3;zone++){
  if(packed)assert.equal(list.filter(p=>p.zone===zone).length,7+zone);
  if(rendered)sim.frame(zone);
  for(let level=0;level<(packed?3:1);level++){
   const layer=selectable(list,zone);
   assert.equal(currentLayer(list,zone),level);
   if(packed){
    assert.equal(layer.length,level===0?4+zone:level===1?1:2);
    if(rendered)for(const p of list.filter(p=>p.zone===zone&&p.layer===2))assert.equal(p.group.visible,level===2);
   }
   for(const p of layer){
    if(rendered){
     const pick=sim.pick(p.x,p.y,14,rule(p).tool,zone,true);
     assert.equal(pick?.idx,p.idx,'unreachable '+p.idx+' via '+pick?.idx);picks++;
    }
    if(packed){
     assert(Math.hypot(p.x,p.y)<180);
     if(p.core){
      assert(rule(p,2).blocked);assert(rule(p,0).carve);assert(rule(p,1).carve);
      if(rendered)assert(p.group.children[0].geometry.attributes.position.array.every(Number.isFinite));
     }
    }
    if(p.fragile&&p.kind!=='wet')assert(rule(p,2).blocked);
    if(p.kind==='plug'){
     assert.equal(rule(p).action,p.big?'lift':'rock');
     p.loose=true;p.remaining=.8;
     if(p.core){assert(rule(p,2).blocked);assert(rule(p,1).blocked);assert.equal(rule(p).action,'pressure')}
    }
    const r=rule(p);assert(!r.blocked);assert(r.amount>0&&r.amount*r.passes+1e-6>=p.remaining);assert(r.optimal);
    if(r.action==='pressure'){
     const g=pressure(p),mid=(g.low+g.high)*g.span/2;
     assert.equal(releaseCheck(g,.09,0,0),'probe');
     assert.equal(releaseCheck(g,.31,0,0),'early');
     assert.equal(releaseCheck(g,mid,0,0),'ok');
     assert.equal(releaseCheck(g,mid,g.radius+1,0),'slip');
     assert.equal(releaseCheck(g,g.span,0,0),'late');
     assert(pressure(p,3).high>g.high);
     assert.equal(judge({r,precise:true},0),'perfect');
     timed++;
    }
    p.gone=true;if(rendered)p.group.visible=false;
   }
   if(rendered)sim.frame(zone);
  }
  assert.equal(selectable(list,zone).length,0);
 }
 assert(list.every(p=>p.gone));
};
for(let round=0;round<16;round++)play(sim.rebuild(round,PACKED),true,true);
for(const [id] of cases.entries())for(let i=0;i<25;i++)play(distribution(id,i),id===PACKED);
for(let canal=1;canal<=canals.length;canal++)for(let mask=1;mask<64;mask++)
 play(distribution(PACKED,7,{canal,types:names.filter((_,j)=>mask&(1<<j))}),false);
const m=motionState();
assert.equal(exert(m,2,3,14),'warn');assert.equal(exert(m,2,1.6,0),'limit');
assert.equal(m.loads[2],72);cool(m,1,2);assert.equal(m.loads[2],72);cool(m,1,0);assert.equal(m.loads[2],51);cool(m,8);assert(m.loads.every(x=>!x));
for(const c of [1,2,3,4])for(let s=140;s<740;s+=35)for(let a=-3;a<3;a+=.2){
 assert(Math.abs(wallGap(c,wall(c,s,a)))<.00001);
 assert(wallGap(c,axis(c,s))>44);
}
const rng=random(412),guest=people[0];
assert(!motionTick(m,30,guest,72,false,0,0,rng));
startle(m,guest,63,9,rng);assert(m.wait>0);
assert.equal(motionTick(m,2,guest,63,true,0,0,rng),'warn');assert(m.left>=1);
assert.equal(motionTick(m,1.5,guest,63,true,0,0,rng),'moving');
assert.equal(motionTick(m,1,guest,63,true,0,0,rng),'still');
assert(!motionTick(m,2,guest,34,false,0,0,rng));assert.equal(motionTick(m,8,guest,34,false,0,0,rng),'warn');
calmMotion(m,10);assert(!motionTick(m,9.9,guest,34,true,0,0,rng));
const totals={bump:0,injury:0,safe:0};
for(let i=0;i<15;i++)for(const p of distribution(PACKED,i)){
 const angle=Math.atan2(p.y,p.x);
 assert(wallGap(p.canal,p.center)>4);
 let hit=null;
 const w=motionState();startle(w,guest,32,12,rng);
 motionTick(w,3,guest,32,true,angle,0,rng);
 motionTick(w,2,guest,32,true,angle,0,rng);
 let minimum=Infinity;
 for(let f=.04;f<1;f+=.04){
  w.left=(1-f)*waveDuration;
  moveCamera(sim.camera,1,STEP*p.zone,...cameraMotion(w,0,0));
  minimum=Math.min(minimum,wallGap(1,atScreen(sim.camera,p.x,p.y,p.distance)));
  hit=impact(minimum,rule(p).tool);
  if(hit==='injury'||hit&&f>.38)break;
 }
 if(p.core)assert.equal(hit,null);
 totals[hit||'safe']++;
}
for(const n of Object.values(totals))assert(n>0);
const profile={...fresh(),balance:580},prior=structuredClone(profile);
const v=startVisit(profile);v.manual=1;v.packed=true;
assert.equal(invoice(profile,v).base,160);
rate(v,guest,'injury');assert.equal(v.injuries,1);assert.equal(invoice(profile,v).cost,45);assert(!failed(v));
rate(v,guest,'injury');assert.equal(v.value,34);assert(failed(v));
const bill=settle(profile,v,100);assert.equal(bill.net,-180);assert.equal(profile.closed,30100);
assert(rewind(profile,prior));assert.equal(profile.closed,0);assert.equal(profile.balance,580);
for(const r of ['blocked','overload','early','late','slip','bump','injury']){
 const costs=people.map((g,i)=>rate(startVisit({...fresh(),patient:i}),g,r));
 assert(costs[1]>costs[0]&&costs[0]>costs[2]);
}
console.log({layouts,picks,timed,totals},'All layers, fatigue, pressure, motion, contact, penalties and rewind passed.');
