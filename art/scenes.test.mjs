import {strict as assert} from 'node:assert';
import {readFileSync,statSync} from 'node:fs';
import {cases,canals,kinds,stroke,trace,rule,cue} from '../dist/cases.js';
import {distribution as layout,STEP} from '../dist/depth.js';
import {makeMaterial,deform} from '../dist/materials.js';
import {raster} from '../dist/raster.js';
const names=Object.keys(kinds);
const verify=(pieces,types)=>{
 assert.deepEqual([...new Set(pieces.map(p=>p.kind))].sort(),types.slice().sort());
 assert(pieces.length>=5);
 pieces.forEach((p,i)=>{
  assert.equal(p.idx,i);assert(Number.isFinite(p.x+p.y+p.rx+p.ry+p.a));assert(p.rx>0&&p.ry>0);
  assert(p.s-p.zone*STEP>140&&p.s-p.zone*STEP<270);assert.equal(p.center.z,-p.s);
  assert(cue(p).length<=20);
  assert([0,1,2].includes(rule(p).tool));
 });
};
let combinations=0;
for(const [i,item] of cases.entries())for(let round=0;round<50;round++)verify(layout(i,round),item.types);
for(let canal=1;canal<=canals.length;canal++){
 for(const f of ['.webp','-z.png'])assert(statSync('dist/canal'+canal+f).size>4000);
 for(let i=1;i<1<<names.length;i++){
  const types=names.filter((t,j)=>i&(1<<j));
  verify(layout(0,4,{types,canal}),types);combinations++;
 }
}
for(const kind of names){
 assert(statSync('dist/'+kind+'.webp').size>1000);
 const p={kind,seed:18,rx:34,ry:20};p.group=makeMaterial(p);
 for(const u of [0,.4,.96,1,0]){
  deform(p,u);
  p.group.updateMatrixWorld(true);
  for(const child of p.group.children)assert(child.matrixWorld.elements.every(x=>Number.isFinite(x)));
 }
 const r=raster(p.group,1.5);assert(r.rgb.some(x=>x>0));
}
for(const action of ['rock','hold','comb','lift','sweep','pull'])assert.equal(trace(stroke(action),0,0,.02)<.1,true);
assert.equal(trace(stroke('pull'),-80,0),1);
assert.equal(trace(stroke('lift'),0,72),0);
assert.equal(trace(stroke('lift'),0,-72),1);
assert.equal(trace(stroke('comb'),-76,0),0);
assert.equal(trace(stroke('comb'),66,2),1);
assert.equal(trace(stroke('sweep'),0,-80),0);
assert.equal(trace(stroke('sweep'),-70,0),1);
assert.equal(trace(stroke('hold'),75,0,1),0);
assert.equal(trace(stroke('hold'),0,0,.85),1);
for(let side of [-1,1]){
 const s=stroke('rock');assert.equal(trace(s,side*38,0),.5);
 assert.equal(trace(s,side*3,0),1);
}
assert.equal(rule({kind:'plug'}).tool,1);
assert.equal(rule({kind:'plug',loose:true}).tool,0);
assert.equal(rule({kind:'plug',loose:true}).action,'pull');
assert(readFileSync('dist/index.html','utf8').includes('playsinline'));
for(const name of ['soda','metro','honey','porch'])assert(statSync('dist/'+name+'.mp3').size>200000);
assert(statSync('dist/evening.mp3').size>1e6);
console.log('Verified '+combinations+' custom combinations, '+cases.length*50+' preset rounds, 6 meshes, positive and negative inputs, two-stage plug and sound assets.');
