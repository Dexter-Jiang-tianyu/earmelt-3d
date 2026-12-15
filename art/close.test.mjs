import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import * as T from '../dist/three.js';
import {axis,camera,wallGap} from '../dist/depth.js';
import {lining} from '../dist/canal.js';
import {layout,point,gapRange,CANAL} from '../dist/close/deposits.js';
import {Visit,stars} from '../dist/close/visit.js';
import {pick,screen} from '../dist/close/touch.js';

const tunnel=lining(CANAL,true);
function visit(round=0,notify=()=>{}){
 const w={scene:new T.Scene(),camera:camera(),ray:new T.Raycaster(),tunnel,strand:{},revision:0};
 return new Visit(w,round,notify);
}
function locate(f,p){
 for(const frac of [.50,.35,.7,.25,.8,.15,.9,.07,.04,.97,.42,.62,.94]){
  const i=p.indices[Math.floor(p.indices.length*frac)];
  if(p.h[i]<=0)continue;
  const a=screen(point(p,i),f.cam);
  if(Math.hypot(a.x,a.y)<176&&pick(f.world,a.x,a.y,0)?.p===p)return a;
 }
 for(const i of p.indices.filter((_,i)=>i%13===0)){
  if(!p.h[i])continue;
  const a=screen(point(p,i),f.cam);
  if(Math.hypot(a.x,a.y)<181&&pick(f.world,a.x,a.y,0)?.p===p)return a;
 }
}
function sweep(f,a,tool,fast=false){
 f.press(a,tool);
 const x=a.x>0?-1:1;
 if(fast)f.move({x:a.x+96*x,y:a.y-40},.023);
 else for(let j=1;j<=26;j++)f.move({x:a.x+3*j*x,y:a.y-j},.03);
 f.release();
 assert(f.flight);
 const shape=f.flight;
 f.resolve();return shape;
}
test('close-up assets are packaged and sound is independent of the condition of the ear',()=>{
 const file=s=>readFileSync('dist/close/'+s,'utf8');
 for(const [,url] of file('index.html').matchAll(/(?:href|src)="(\.\.?\/[^"]+)"/g))
  assert(existsSync('dist/close/'+url.split('?')[0]),url);
 assert.doesNotMatch(file('room.js'),/clarity|lowpass|fraction|gain.*comfort/);
 assert.doesNotMatch(file('play.js')+file('index.html'),/听清|听见|localStorage|sessionStorage|\.filter\(/);
});
test('all deposits have seated roots, a clear passage and separate locations along the bend',()=>{
 for(let r=0;r<8;r++){
  const {list,grains}=layout(r);
  assert.equal(list.length,6);assert.equal(grains.length,46);
  assert(Math.max(...list.map(p=>p.s))-Math.min(...list.map(p=>p.s))>115);
  for(const p of list){
   assert(p.indices.length>160);
   const contact=p.indices.map(i=>wallGap(CANAL,point(p,i,0)));
   assert(Math.min(...contact)>.05&&Math.min(...contact)<.5);
   assert(gapRange(p).smallest>0);
   // Radius varies across the bend. Measure the opening from the local
   // centreline rather than subtracting thickness from a constant radius.
   assert(p.indices.every(i=>{
    const q=point(p,i);return axis(CANAL,-q.z).distanceTo(q)>14;
   }));
  }
  assert(grains.every(q=>q.pos.y<0&&wallGap(CANAL,q.pos)>0));
 }
});
test('a held camera angle changes the projection, touching blank space recentres the lens',()=>{
 const f=visit(),p=f.list[0];
 assert(!pick(f.world,12,-40,0));
 const first=screen(p.mesh.position,f.cam);
 f.press({x:12,y:-40},0);f.move({x:80,y:-73},.22);f.release();
 const second=screen(p.mesh.position,f.cam);assert(Math.hypot(first.x-second.x,first.y-second.y)>5);
 assert.equal(f.fraction,0);
 f.press({x:10,y:-40},0);f.release();assert(f.stabilize);
 for(let i=0;i<100;i++)f.advance(.016,{x:0,y:0});
 assert.equal(f.view.x,0);
 f.dispose();
});
test('a local spoon bite conserves the volume, neighbouring pieces stay unchanged',()=>{
 const f=visit(),p=f.list[0],a=locate(f,p);
 const part=sweep(f,a,0);
 assert(!part.whole&&part.ratio>.001&&part.ratio<.4);
 const sum=p.h.reduce((s,n)=>s+n,0);
 assert(Math.abs(sum+(part.ratio-1)*p.start)<.1);
 assert(p.indices.some(i=>p.h[i]===p.original[i])&&p.indices.some(i=>p.h[i]<p.original[i]));
 assert(f.list.slice(1).every(q=>q.start===q.mass));
 f.dispose();
});
test('speed matters on the same flake, releasing early preserves the material',()=>{
 const slow=visit(),fast=visit(),pos=locate(slow,slow.list[2]);
 slow.press(pos,1);slow.move({x:pos.x+4,y:pos.y},.11);slow.release();
 assert.equal(slow.fraction,0);
 const a=sweep(slow,pos,1),b=sweep(fast,pos,1,true);
 assert(a.intact&&a.whole&&b.forced);
 assert(slow.comfort>fast.comfort);
 assert.equal(stars(false,100,3),0);assert.equal(stars(true,89,1),1);
 slow.dispose();fast.dispose();
});
test('sustained suction cannot remove an anchored core',()=>{
 const f=visit(),p=f.list[0],a=locate(f,p);f.press(a,2);
 for(let j=0;j<120;j++)f.advance(.016,a);
 f.release();assert.equal(p.mass,p.start);
 assert.equal(f.comfort,73);f.dispose();
});
test('depth, occlusion, tool pickup and cleanup work together on left and right bends',()=>{
 for(let j=0;j<4;j++){
  const f=visit(j);
  for(let k=0;k<22&&f.world.targets.length;k++){
   let found;
   for(const p of f.list)if(!p.gone){
    const pos=locate(f,p);
    if(pos){found={pos,p};break}
   }
   assert(found,'every stage should have a reachable deposit, round '+j);
   const fraction=f.fraction;
   sweep(f,found.pos,found.p.kind==='plug'?0:1);
   assert(f.fraction>fraction);
   for(let i=0;i<68&&f.stabilize;i++)f.advance(.03,found.pos);
  }
  assert.equal(f.world.targets.length,0);
  for(const q of f.grains){
   if(q.gone)continue;
   const pos=screen(q.pos,f.cam);
   const k=Math.min(1,172/Math.hypot(pos.x,pos.y));
   pos.x*=k;pos.y*=k;
   f.press(pos,2);
   for(let t=0;t<18;t++)f.advance(.03,pos);
   f.release();
  }
  assert.equal(f.fraction,1);assert.equal(f.score,3);assert(f.clean);f.dispose();
 }
});
