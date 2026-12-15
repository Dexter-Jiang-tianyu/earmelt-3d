import {Foley} from '../audio.js';
import {clamp} from './field.js';
// A single low pass on the scene, never on the close-up tool sounds.
// A real opening restores the highs sooner than abrasion of the same mass.
export function response(clarity){
 const v=clamp(clarity);
 return {cutoff:260*Math.pow(59,v),gain:.22+.72*v};
}
export class Soundscape{
 constructor(song){
  this.song=song;this.foley=new Foley();this.foley.volume=.63;this.track=0;this.on=true;
  this.amb=.74;this.value=0;this.tick=0;this.live=true;
 }
 unlock(){
  if(!this.on)return;
  this.foley.unlock();
  if(!this.foley.ctx)return;
  if(!this.ctx){
   const c=this.ctx=this.foley.ctx;
   const low=this.low=c.createBiquadFilter();low.type='lowpass';low.Q.value=.36;
   this.level=c.createGain();low.connect(this.level).connect(c.destination);
   this.ambience=Array.from({length:3},()=>{const g=c.createGain();g.gain.value=0;g.connect(low);return g});
   try{
    const music=c.createMediaElementSource(this.song),piano=c.createGain();
    piano.gain.value=.55;music.connect(piano).connect(this.ambience[0]);
   }catch{this.song.volume=.18}
   // Loop filtered noise at different periods. Each raindrop has its own
   // frequency and decay. The second wash follows the first as surf recedes.
   const noise=(out,cut,q,amp,rate)=>{
    const src=c.createBufferSource(),b=c.createBuffer(1,c.sampleRate*4,c.sampleRate);
    const samples=b.getChannelData(0);
    for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
    src.buffer=b;src.loop=true;
    const f=c.createBiquadFilter();f.type='bandpass';f.Q.value=q;f.frequency.value=cut;
    const g=c.createGain();g.gain.value=amp;
    if(rate){
     const cycle=c.createOscillator(),amount=c.createGain();cycle.frequency.value=rate;amount.gain.value=amp*.81;
     cycle.connect(amount).connect(g.gain);cycle.start();
    }
    src.connect(f).connect(g).connect(out);src.start();
   };
   noise(this.ambience[0],1600,.51,.115,.091);noise(this.ambience[0],6000,1.1,.027,.23);
   noise(this.ambience[1],655,.48,.145,.1);noise(this.ambience[1],3550,.78,.093,.104);
   noise(this.ambience[2],1160,.94,.052,.15);
   this.change(this.track);this.filter(this.value,true);
   this.hand=c.createGain();this.hand.gain.value=0;this.hand.connect(this.foley.main);
   noise(this.hand,860,1.4,.45,.95);noise(this.hand,2300,.77,.14,1.32);
  }
  if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});
  if(!this.track&&this.song.paused)this.song.play().catch(()=>{});
 }
 change(track){
  this.track=track;
  if(!this.ctx)return;
  this.ambience.forEach((g,i)=>g.gain.setTargetAtTime(i===track?1:0,this.ctx.currentTime,.09));
  if(track===0&&this.on)this.song.play().catch(()=>{});else this.song.pause();
 }
 set(enabled){
  this.on=enabled;
  this.foley.set(enabled);
  if(enabled)this.unlock();else this.song.pause();
  this.filter(this.value);
 }
 filter(value,immediate=false){
  this.value=value;
  if(!this.ctx)return;
  const {cutoff,gain}=response(value),t=this.ctx.currentTime;
  if(immediate)this.low.frequency.value=cutoff;
  else this.low.frequency.setTargetAtTime(cutoff,t,.12);
  this.level.gain.setTargetAtTime(this.on?gain*this.amb:0,t,.055);
 }
 suction(active){
  if(this.ctx)this.hand.gain.setTargetAtTime(active?.44:0,this.ctx.currentTime,.065);
 }
 ambienceTick(now){
  if(!this.on||!this.ctx||this.ctx.state!=='running'||now<this.tick)return;
  const bird=this.track===2;
  this.tick=now+(bird?1.4+Math.random()*3.3:.12+Math.random()*.53);
  if(this.track===1)return;
  const c=this.ctx,hz=bird?1750+Math.random()*1050:400+Math.random()*1150;
  const length=bird?.18:.068;
  for(let i=0;i<(bird?3:1);i++){
   const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+i*.24,f=hz*(1+i*.085);
   o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*(bird?1.47:.51),t+length*.62);
   o.frequency.linearRampToValueAtTime(f*.8,t+length);
   g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(bird?.022:.013,t+.012);
   g.gain.exponentialRampToValueAtTime(.00001,t+length);
   o.connect(g).connect(this.ambience[this.track]);o.start(t);o.stop(t+length+.01);
  }
 }
 scrape(k,x,speed){
  const f=this.foley;
  f.rub(1,x-200,['flake','amber','plug','grit'][k],clamp(speed/220,.18,1.4));
  if(k===0||k===3)f.brush(2600+Math.random()*1300,.96,.12,.043,0,x-200);
 }
 peel(x,tear){
  if(tear){this.foley.brush(2620,1,.25,.11,0,x-200);this.foley.tone(430,134,.08,.125)}
  else this.foley.peel(x-200);
 }
 finish(){
  this.suction(false);
  this.filter(1);
  this.foley.brush(660,.49,.18,1.06,.07);
  [493.88,739.99,987.77].forEach((f,j)=>this.foley.tone(f,f,.058,.94,j*.17+.1));
 }
}

