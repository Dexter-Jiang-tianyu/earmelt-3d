import {clamp} from './field.js';
// Keep snapshots only in RAM. Thin the closest adjacent samples first so
// spending a long time holding an empty patch cannot erase the opening.
export class Film{
 constructor(screen,tag,button){
  this.screen=screen;this.tag=tag;this.button=button;
  this.ctx=screen.getContext('2d',{alpha:false});screen.width=screen.height=400;
  this.reset();
 }
 reset(){
  this.stop();this.frames=[];this.nextTime=0;
 }
 capture(scene,overlay,field,time,force=false){
  if(!force&&time<this.nextTime)return;
  const frames=this.frames,prev=frames[frames.length-1];
  const p=field.fraction;
  if(!force&&prev&&prev.version===field.version&&time-prev.time<.145)return;
  this.nextTime=time+.064;
  let canvas;
  if(frames.length>=64){
   let best=Infinity,drop=1;
   for(let j=1;j<frames.length-1;j++){
    const left=frames[j-1],right=frames[j+1];
    const weight=right.p-left.p+Math.min(1,right.time-left.time)*.009;
    if(weight<best){drop=j;best=weight}
   }
   canvas=frames.splice(drop,1)[0].canvas;
  }else{
   canvas=document.createElement('canvas');canvas.width=canvas.height=this.screen.width;
  }
  const g=canvas.getContext('2d',{alpha:false});
  g.drawImage(scene,0,0,canvas.width,canvas.height);
  g.drawImage(overlay,0,0,canvas.width,canvas.height);
  frames.push({canvas,p,time,clarity:field.clarity,version:field.version});
 }
 stop(){
  this.playing=false;this.screen.hidden=this.tag.hidden=true;this.index=-1;
  this.button.lastChild.textContent='看回放';
 }
 rest(){
  this.stop();
  if(this.frames.length){
   this.show(this.frames.length-1);this.tag.hidden=true;
   this.screen.setAttribute('aria-label','清洁后');
  }
 }
 compare(){
  this.stop();this.screen.setAttribute('aria-label','清洁前');this.show(0);this.tag.lastChild.textContent='清洁前';
 }
 play(){
  this.stop();this.screen.setAttribute('aria-label','本次清洁过程回放');this.playing=true;this.elapsed=0;this.show(0);
  this.tag.lastChild.textContent='清洁回放';this.button.lastChild.textContent='结束回放';
 }
 show(i){
  this.screen.hidden=this.tag.hidden=false;
  this.ctx.drawImage(this.frames[i].canvas,0,0);this.index=i;
 }
 update(dt,filter){
  if(!this.playing)return;
  this.elapsed+=dt;
  const i=Math.round(clamp((this.elapsed-.52)/3.34)*(this.frames.length-1));
  if(i!==this.index){this.show(i);filter(this.frames[i].clarity)}
  if(this.elapsed>=4.52){this.rest();filter(1)}
 }
}
