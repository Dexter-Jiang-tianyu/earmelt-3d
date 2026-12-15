import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {Plug,X,Y} from '../dist/ten/field.js';
import {surface} from '../dist/ten/relief.js';
import {Film} from '../dist/ten/film.js';
import {response} from '../dist/ten/sound.js';

test('the standalone night visit only reads packaged assets',()=>{
 const doc=readFileSync('dist/ten/index.html','utf8');
 for(const [,file] of doc.matchAll(/(?:src|href)="(\.\.?\/[^"]+)"/g))assert(existsSync('dist/ten/'+file.split('?')[0]),file);
 const js=readFileSync('dist/ten/play.js','utf8');
 assert.doesNotMatch(js,/localStorage|sessionStorage|fetch\(/);
});
test('swept tools carve the actual route, leave a distant point untouched, open the core and unfilter the mix',()=>{
 const f=new Plug(),i=f.nearest(200,200),far=f.nearest(200,270);
 const a=f.height[i];
 const pass=()=>{f.sweep(100,200,300,200,150);f.settle()};
 pass();
 assert(f.height[i]>0&&f.height[i]<a);assert.equal(f.height[far],f.original[far]);
 const thin=f.clarity;
 pass();
 assert.equal(f.height[i],0);assert(f.clarity>thin);assert(f.clarity>f.fraction);
 assert(response(f.clarity).cutoff>response(thin).cutoff);
 assert(response(1).cutoff>15000&&response(0).cutoff<300&&response(1).gain>response(0).gain*3);
 const geom=surface(f,450);
 assert(!geom.index.array.includes(i));
 assert(geom.index.array.includes(far));geom.dispose();
});
test('a continuous ring releases the intact centre only when severed',()=>{
 const f=new Plug(),mid=f.nearest(200,200);
 f.settle(true);assert.equal(f.fraction,0);
 for(let n=0;n<2;n++){
  for(let j=0;j<48;j++){
   const a=j*Math.PI/24,b=a+Math.PI/24;
   f.sweep(200+75*Math.cos(a),200+75*Math.sin(a),200+75*Math.cos(b),200+75*Math.sin(b),150);f.settle();
  }
  if(!n)assert.equal(f.height[mid],f.original[mid]);
 }
 assert.equal(f.height[mid],0);assert(f.chain>=1);assert(f.largest>.25);
 const part=f.pieces.find(p=>p.ratio>.25);
 assert(part.cells.some((id,i)=>i%3===0&&id===mid));assert.equal(part.reason,'fall');
 assert(surface(f,440,part).index.count>0);
});
test('grip, tension memory, slow peel and fast tear yield different results',()=>{
 const slow=new Plug(),fast=new Plug(),partial=new Plug();
 assert(!slow.gripAt(30,30));
 for(const f of [slow,fast,partial])assert(f.gripAt(200,200));
 const {i,length}=partial.grip;partial.stretch(215,200,.3);partial.release();
 assert(partial.stress[i]>0&&partial.fraction===0&&!partial.held.some(Boolean));
 partial.gripAt(200,200);assert(partial.grip.length<length);
 let evt='';
 for(let j=1;j<=50&&!evt;j++)evt=slow.stretch(200+j*3,200,.03);
 assert.equal(evt,'peel');assert.equal(fast.stretch(320,200,.03),'tear');
 assert(slow.fraction>fast.fraction*1.3);assert.equal(slow.whole,1);assert.equal(fast.whole,0);
 assert(!slow.grip&&!fast.grip);
});
test('loose particles spiral into the nozzle, far grains and hard interiors remain',()=>{
 const f=new Plug();f.grains.length=0;
 for(const d of [12,33,64,86,105,121])f.grain(200-d,200,0,0,0,0,true);
 let n=0;
 for(let i=0;i<125;i++)n+=f.grainsStep(1/60,{x:200,y:200},2);
 assert.equal(n,5);assert.equal(f.grains.length,1);
 const hard=f.height.findIndex((h,i)=>h>24&&f.kind[i]===2);
 assert(hard>=0);f.dig(X(hard),Y(hard),500,80,2);
 assert.equal(f.height[hard],f.original[hard]);
 f.grains.length=0;f.grain(200,200,0,0,2,0,true);
 f.dig(200,200,120,90);f.grainsStep(.015,null,0);
 assert(f.grains[0].vy>0);
});
test('new layouts can always be finished with either spoon or tweezers',()=>{
 for(let j=0;j<12;j++){
  const f=new Plug(19+j*7919);f.settle(true);
  assert(f.fraction<.005);
  if(j%2){
   for(let k=0;k<3&&!f.clean;k++)for(let y=65;y<=345;y+=20){
    f.sweep(46,y,354,y,250);f.settle();
   }
  }else{
   for(let k=0;k<50&&!f.clean;k++){
    const i=f.height.findIndex(h=>h>0);assert(i>=0);
    const x=X(i),y=Y(i);assert(f.gripAt(x,y));
    for(let s=1;s<38&&f.grip;s++)f.stretch(x+5*s,y,.05);
   }
  }
  assert(f.clean,'layout '+j);assert.equal(f.fraction,1);assert(f.clarity>.9999);assert(!f.height.some(Boolean));
 }
});
test('time lapse holds actual first and last frames and returns to final after 4.52 s',()=>{
 const drawn=[];
 const canvas=()=>({getContext:()=>({drawImage:img=>drawn.push(img)}),setAttribute(){}});
 globalThis.document={createElement:canvas};
 try{
  const screen=canvas(),tag={lastChild:{}},film=new Film(screen,tag,{lastChild:{}});
  film.capture(1,2,{fraction:0,version:0,clarity:0},0,true);
  const initial=film.frames[0].canvas;
  for(let i=1;i<=280;i++)film.capture(1,2,{fraction:i/280,version:i,clarity:i/280},i*.1,i===280);
  assert.equal(film.frames.length,64);
  const final=film.frames.at(-1).canvas;
  film.play();assert.equal(drawn.at(-1),initial);let v=0;
  for(let i=0;i<45;i++)film.update(.1,x=>{assert(x>=v);v=x});
  assert(film.playing);film.update(.03,()=>{});assert(!film.playing&&tag.hidden&&!screen.hidden);
  assert.equal(drawn.at(-1),final);
  film.compare();assert.equal(drawn.at(-1),initial);
  film.rest();assert.equal(drawn.at(-1),final);
  film.reset();assert(!film.frames.length&&screen.hidden);
 }finally{delete globalThis.document}
});
