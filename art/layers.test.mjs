import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import * as T from '../dist/three.js';
import {camera,wallGap} from '../dist/depth.js';
import {lining} from '../dist/canal.js';
import {layout,point,attached,CANAL} from '../dist/layers/structure.js';
import {Visit,stars} from '../dist/layers/visit.js';
import {pick,screen} from '../dist/layers/handling.js';

const tunnel=lining(CANAL,true);
function visit(round=0,mode='ring',notify=()=>{}){
 const w={scene:new T.Scene(),camera:camera(),ray:new T.Raycaster(),tunnel,strand:{},revision:0};
 return new Visit(w,round,notify,false,mode);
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

test('both layouts are available without changing the original game or the operator audio',()=>{
 const file=s=>readFileSync('dist/layers/'+s,'utf8');
 for(const [,url] of file('index.html').matchAll(/(?:href|src)="(\.\.?\/[^"]+)"/g))
  assert(existsSync('dist/layers/'+url.split('?')[0]),url);
 assert.doesNotMatch(file('../close/room.js'),/clarity|lowpass|fraction|gain.*comfort/);
 assert.doesNotMatch(file('play.js')+file('index.html'),/听清|听见|localStorage|sessionStorage/);
 assert.match(file('index.html'),/data-case="ring"/);assert.match(file('index.html'),/data-case="plug"/);
});
test('the sleeve meets at every seam from its curled lip to the seated rear',()=>{
 for(let r=0;r<9;r++){
  const {list,grains}=layout(r);
  assert.equal(list.length,7+r%3);assert.equal(grains.length,13);
  for(const [j,p] of list.entries()){
   const next=list[(j+1)%list.length],n=p.n;
   for(let y=1;y<n-1;y++){
    const a=p.table[y*n+n-2],b=next.table[y*n+1];
    assert(a.base.distanceTo(b.base)<1e-6);
    assert(Math.abs(a.s-b.s)<1e-6);
    assert(a.a>p.table[y*n+1].a);
   }
   assert(p.indices.every(i=>wallGap(CANAL,point(p,i))>0));
   assert(p.indices.filter(i=>p.table[i].gap<.3).length>p.indices.length*.5);
   assert(p.indices.some(i=>p.table[i].gap>4));
  }
 }
});
test('one continuous plug obstructs most of the bore, with an off-centre gap and broad support',()=>{
 for(let r=0;r<9;r++){
  const {list,grains}=layout(r,'plug'),p=list[0];
  assert.equal(list.length,1);assert.equal(grains.length,15);
  const fill=p.indices.length/(Math.PI*((p.n-1)/2/1.04)**2);
  assert(fill>.84&&fill<.96);
  assert(p.anchors>=.66*p.arcCount&&p.anchors<.9*p.arcCount);
  assert.equal(attached(p),1);
  assert(p.indices.every(i=>wallGap(CANAL,point(p,i))>0));
  assert(p.h[(p.n*p.n-1)/2]>65);
 }
 const f=visit(0,'plug');
 assert.equal(pick(f.world,0,0,0)?.p,f.list[0]);f.dispose();
});
test('a scoop makes a deeper hole, leaving other parts untouched and the rim anchored',()=>{
 const f=visit(0,'plug'),p=f.list[0],pos={x:0,y:0};
 const hit=pick(f.world,0,0,0);
 const part=sweep(f,pos,0);
 assert(!part.whole&&part.ratio>.001&&part.ratio<.4);
 assert.equal(attached(p),1);
 const sum=p.h.reduce((s,n)=>s+n,0);
 assert(Math.abs(sum+(part.ratio-1)*p.start)<.1);
 assert(p.indices.some(i=>p.h[i]===p.original[i])&&p.indices.some(i=>p.h[i]<p.original[i]));
 const behind=pick(f.world,0,0,0);
 assert(behind&&behind.hit.z<hit.hit.z-10);
 for(let k=0;k<8&&pick(f.world,0,0,0);k++)sweep(f,pos,0);
 assert(!pick(f.world,0,0,0));assert(!p.gone);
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
 const f=visit(0,'plug'),p=f.list[0],a={x:0,y:0};f.press(a,2);
 for(let j=0;j<120;j++)f.advance(.016,a);
 f.release();assert.equal(p.mass,p.start);
 assert.equal(f.comfort,73);f.dispose();
});
for(const mode of ['ring','plug'])test(mode+' can be cleared by real ray hits with three stars',()=>{
 for(let j=0;j<4;j++){
  const f=visit(j,mode);
  for(let k=0;k<48&&f.world.targets.length;k++){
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
  assert.equal(f.world.targets.length,0,JSON.stringify([mode,j,f.collected,f.fraction]));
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
