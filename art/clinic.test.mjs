import assert from 'node:assert/strict';
import {migrate,people,stock,fresh,buy,price,judge,rate,startVisit,relax,invoice,settle,rewind,failed} from '../dist/clinic.js';
import {rule,stroke,trace,kinds} from '../dist/cases.js';
import {distribution} from '../dist/depth.js';
for(const [id,g] of people.entries()){
 const profile={...fresh(),patient:id,balance:1000};
 const v=startVisit(profile);
 const loss=rate(v,g,'miss');
 assert.equal(loss,[-10,-7,-15][id]);assert.equal(v.misses,1);
 assert.equal(relax(v,0),8);assert.equal(relax(v,0),0);
 assert.equal(rate(v,g,'auto'),0);assert.equal(invoice(profile,v).net,0);
 for(let i=0;i<6;i++)rate(v,g,'perfect');
 v.manual=1;v.tools=7;
 assert.equal(v.combo,6);assert.equal(v.best,6);
 assert(invoice(profile,v).bonus>0);
 let prev=-Infinity;
 for(let i=21;i<=100;i++){
  v.value=i;
  const bill=invoice(profile,v);
  assert(bill.net>=prev);prev=bill.net;
  if(i===g.goal)assert.equal(bill.base+bill.service,g.fee);
  if(i>g.goal)assert(bill.service>0);
  if(i<g.goal)assert(bill.service<0);
 }
 const before=structuredClone(profile);
 const bill=settle(profile,v,1000);
 assert.equal(profile.balance,before.balance+bill.net);
 assert.equal(bill.stars,5);
 assert(rewind(profile,before));assert.equal(profile.tokens,0);
 assert.equal(profile.balance,1000);assert.equal(profile.visits,0);
 const previous=structuredClone(profile);
 while(!failed(v))rate(v,g,'miss');
 const complaint=settle(profile,v,1000);
 assert.equal(complaint.net,-180);assert.equal(profile.closed,31000);
 assert(rewind(profile,previous));
 assert.equal(profile.balance,1000-price(profile,4));assert.equal(profile.closed,0);
 assert.equal(profile.tokens,0);
 assert(!rewind(profile,{...previous,balance:2}));
}
const walk={...fresh(),balance:9999};
for(let i=0;i<3;i++){
 const old=walk.balance,amount=price(walk,i);
 assert(buy(walk,i));assert.equal(walk.balance,old-amount);assert(walk.owned[i]&&walk.equipped[i]);
 assert(!buy(walk,i));assert.equal(price(walk,i),Infinity);
}
for(const i of [3,5,6]){
 const old=walk.bag[i];assert(buy(walk,i));assert(buy(walk,i));assert.equal(walk.bag[i],old+2);
}
const legacy={levels:[2,1,1,1],balance:50,medals:[3,2],tokens:6};
assert(migrate(legacy));assert(!migrate(legacy));
assert.equal(legacy.balance,50+110+182+120+145+170);
assert.deepEqual(legacy.medals,[3,2]);assert.equal(legacy.tokens,6);
assert(!buy({...fresh(),balance:0},4));
assert.equal(startVisit(walk).value,72);
let pairs=0;
for(const kind of Object.keys(kinds))for(let t=0;t<3;t++)for(let lv=0;lv<=3;lv++){
 let p={kind,rx:61,ry:34,remaining:1,big:false};
 let moves=0;
 while(p.remaining>1e-6){
  const r=rule(p,t,lv);
  assert.equal(r.tool,t);assert(r.amount>0);
  const s=stroke(r.action);s.seconds=r.hold;
  if(r.action==='hold')trace(s,0,0,r.hold+.01);
  else if(r.action==='rock'){trace(s,-38,0);trace(s,0,0);p.loose=true}
  else if(r.action==='lift')trace(s,0,-65);
  else trace(s,75,0);
  assert.equal(s.amount,1);assert(!!judge({r,gesture:s,hit:0},lv));
  p.remaining-=r.amount;assert(++moves<6);
 }
 pairs++;
}
const sealed=distribution(4)[0];
assert(rule(sealed,2).blocked);
assert(rule(sealed,0).carve);
assert.equal(rule(sealed,1).action,'lift');
const plug={...sealed,big:false,sealed:false};
const d=rule(plug,2).hold,s=stroke('hold');s.seconds=d;
assert(d>5);
assert.equal(trace(s,0,0,d*.25),.25);
plug.remaining-=s.amount;
assert(Math.abs(rule(plug,2).hold-.75*d)<1e-6);
assert(rule(plug,2,3).hold<rule(plug,2).hold);
assert.equal(rule(plug,0).passes,3);
const one=distribution(0,18),two=distribution(0,18);
assert.deepEqual(one,two);
assert.notDeepEqual(one,distribution(0,19));
console.log('Passed',pairs,'tool/level routes, pause/resume, 3 patient curves, comfort, rewards, unlocks, shutdown and rewind.');
