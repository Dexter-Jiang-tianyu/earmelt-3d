import assert from 'node:assert/strict';
import * as T from '../dist/three.js';
import {World} from '../dist/world.js';
import {camera,distribution} from '../dist/depth.js';
import {lining} from '../dist/canal.js';
import {makeMaterial} from '../dist/materials.js';
import {rule} from '../dist/cases.js';
import {cut,contact,screenJoints,drift} from '../dist/carve.js';
import {invoice,startVisit,fresh} from '../dist/clinic.js';

const sim=Object.assign(Object.create(World.prototype),{scene:new T.Scene(),ray:new T.Raycaster(),
 camera:camera(),canal:1,tunnel:lining(1,true),pieces:[]});
sim.scene.add(sim.tunnel.mesh);
const newCore=()=>{
 const list=sim.rebuild(2,6,null,4);
 for(const p of list)if(p.layer===0){p.gone=true;p.group.visible=false}
 sim.frame(0);return list.find(p=>p.core);
};
const geometry=p=>p.group.children[0].geometry;
const pos=p=>geometry(p).attributes.position.array;
let core=newCore();
assert.equal(rule(core,2).blocked,true);
assert(rule(core,1).amount>rule(core,0).amount);
assert(rule(core,1,1).amount>rule(core,1).amount);
assert(rule({...core,soft:true},1).amount>rule(core,1).amount);
const initial=pos(core).slice();
assert.equal(sim.pick(core.x,core.y,5,1,0),core);
let hit=contact(sim,core,core,1,false);assert(!hit.joint);
core.remaining-=cut(core,hit,rule(core,1).amount);
const modified=pos(core);
const different=modified.filter((v,i)=>v!==initial[i]).length;
assert(different>300&&different<initial.length*.45);
assert(geometry(core).index.array.every(i=>i<modified.length/3));
assert(modified.every(Number.isFinite));assert(!core.loose);
for(const b of screenJoints(core,sim.camera))cut(core,{local:b.j.point,joint:b.j},.13);
assert(core.loose&&!core.intact);
const passes=[];
for(const tool of [0,1]){
 core=newCore();
 while(!core.loose){
  assert.equal(sim.pick(core.x,core.y,5,tool,0),core);
  const r=rule(core,tool),target=contact(sim,core,core,tool,false);
  core.remaining-=cut(core,target,r.amount);
  assert(core.chips<=12&&core.remaining>0);
 }
 assert(!core.intact&&core.chips>=4);passes.push(core.chips);
}
assert(passes[0]>=passes[1]);
core=newCore();
for(const b of screenJoints(core,sim.camera)){
 assert.equal(sim.pick(b.x,b.y,5,1,0),core);
 const h=contact(sim,core,b,1,false);assert(h.joint);
 assert.equal(cut(core,h,.12),0);assert(h.joint.open);
}
assert(core.intact&&core.loose);assert.equal(rule(core,0).action,'pressure');
const profile=fresh(),v=startVisit(profile);v.manual=1;
const normal=invoice(profile,v);v.intact=1;assert.equal(invoice(profile,v).net,normal.net+55);
v.value=19;assert.equal(invoice(profile,v).peel,0);
const small={kind:'amber',rx:20,ry:16,depth:9},big={...small,rx:52,ry:43,depth:25};
assert.equal(rule(small,0).passes,1);assert(rule(big,0).passes>1);
const droplet=distribution(2,1,null,7).find(q=>q.drift);
assert.notDeepEqual(drift(droplet,0),drift(droplet,1));assert.deepEqual(drift(droplet,1),drift(droplet,1));
for(const i of [0,4,9,14,19]){
 const p=distribution(6,9,null,i).find(p=>p.core);p.group=makeMaterial(p);
 assert.equal(p.anchors.length,2+Math.floor((i+1)/5));
}
console.log('Local cuts, seam hit tests, intact payouts, drift and size scaling passed. Basic grip/scoop strokes:',passes);
