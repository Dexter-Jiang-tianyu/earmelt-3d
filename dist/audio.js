// All audio is local and procedurally generated. No microphone or sound downloads.
export class Foley {
 enabled=true;
 unlock(){
  if(!this.enabled)return;
  try{
   if(!this.ctx){
    let c=this.ctx=new (window.AudioContext||window.webkitAudioContext)();
    this.main=c.createGain();this.main.gain.value=.56;this.main.connect(c.destination);
    this.noise=c.createBuffer(1,c.sampleRate,c.sampleRate);
    const a=this.noise.getChannelData(0);
    for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
   }
   if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});
  }catch{}
 }
 set(value){
  this.enabled=value;
  if(value)this.unlock();
  if(this.ctx)this.main.gain.setTargetAtTime(value?.56:0,this.ctx.currentTime,.02);
 }
 env(node,level,len,delay=0,x=0,attack=.015){
  const c=this.ctx,t=c.currentTime+delay,g=c.createGain();
  g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(level,t+attack);
  g.gain.exponentialRampToValueAtTime(.0001,t+len);
  if(c.createStereoPanner){
   const pan=c.createStereoPanner();pan.pan.value=Math.max(-.7,Math.min(.7,x/360));node.connect(g).connect(pan).connect(this.main);
  }else node.connect(g).connect(this.main);
  return t;
 }
 tone(start,end,level,len,delay=0,x=0){
  if(!this.ctx||!this.enabled)return;
  let osc=this.ctx.createOscillator(),t=this.env(osc,level,len,delay,x,.006);
  osc.frequency.setValueAtTime(start,t);osc.frequency.exponentialRampToValueAtTime(end,t+len*.65);
  osc.start(t);osc.stop(t+len);
 }
 brush(freq,q,level,len,delay=0,x=0){
  if(!this.ctx||!this.enabled)return;
  let c=this.ctx,src=c.createBufferSource(),f=c.createBiquadFilter();
  src.buffer=this.noise;src.loop=true;f.type='bandpass';f.frequency.value=freq;f.Q.value=q;src.connect(f);
  let t=this.env(f,level,len,delay,x,Math.min(len*.12,.09));
  src.start(t,Math.random()*.7);src.stop(t+len);
 }
 touch(tool,x){
  if(tool===0){this.tone(1080,653,.04,.081,.04,x);this.brush(2360,2,.16,.093,.04,x)}
  else if(tool===1){this.brush(1010,.67,.17,.33,0,x);this.brush(2720,1.6,.10,.27,.025,x)}
  else {this.brush(610,1.25,.14,.75,.02,x);this.tone(186,270,.026,.61,0,x)}
 }
 rub(tool,x,kind){
  if(kind==='flake'||kind==='grit'){
   this.brush(3210,1.4,.14,.102,0,x);this.brush(1670,1,.124,.076,.038,x);return;
  }
  if(kind==='lint'){this.brush(1400,.72,.105,.28,0,x);return}
  if(kind==='plug'){this.brush(416,.85,.17,.16,0,x);return}
  if(kind==='wet'){this.brush(500,1.72,.105,.32,0,x);this.tone(330+Math.random()*60,262,.031,.15,.05,x);return}
  if(tool===2)this.brush(820,1.2,.095,.28,0,x);
  else {
   this.brush(800+Math.random()*850,1.1,tool===1?.12:.085,.16,0,x);
   this.brush(2800,2,.041,.09,.025,x);
  }
 }
 pop(tool,x,kind){
  if(kind==='flake'){
   this.brush(2150,1,.24,.16,0,x);this.brush(3490,1,.14,.07,.042,x);return;
  }
  if(kind==='wet'){this.tone(325,133,.108,.17,0,x);this.tone(439,213,.059,.13,.09,x);return}
  if(kind==='lint'){this.brush(1234,.8,.14,.22,0,x);this.tone(542,730,.042,.18,.065,x);return}
  if(kind==='plug'){this.tone(194,95,.115,.219,0,x);this.brush(815,1,.18,.15,0,x);return}
  this.tone(tool===2?600:270,tool===2?115:586,.186,.13,0,x);
  this.brush(620,1.2,.165,.12,0,x);
  this.tone(946,827,.03,.15,.053,x);
 }
 click(){this.tone(573,730,.084,.129)}
 win(){[523.25,659.26,783.99,1046.5].forEach((v,i)=>this.tone(v,v,.105,.81,.145*i))}
}

export class Soundtrack{
 constructor(el,button,slider){
  this.el=el;this.button=button;this.slider=slider;
  this.enabled=true;this.level=22;this.started=false;
  try{
   this.enabled=localStorage.getItem('ears.music')!=='off';
   const n=Number(localStorage.getItem('ears.level'));
   if(n>=1&&n<=100)this.level=n;
  }catch{}
  this.refresh();
  slider.oninput=()=>{this.level=Number(slider.value);this.enabled=true;this.start();this.refresh()};
  button.onclick=()=>{
   this.enabled=!this.enabled;
   if(this.enabled)this.start();else el.pause();
   this.refresh();
  };
  el.onplaying=()=>button.classList.add('playing');
  el.onpause=()=>button.classList.remove('playing');
  el.onerror=()=>{this.enabled=false;this.refresh();button.title='音乐加载失败，点按重试'};
  document.addEventListener('visibilitychange',()=>{
   if(document.hidden)el.pause();
   else if(this.started&&this.enabled)this.start();
  });
 }
 refresh(){
  const text=this.enabled?'关闭背景音乐':'开启背景音乐';
  this.button.title=text;
  this.button.setAttribute('aria-label',text);this.button.setAttribute('aria-pressed',String(this.enabled));
  this.button.querySelector('use').setAttribute('href',this.enabled?'#note':'#silent');
  this.slider.value=this.level;
  document.querySelector('#musicValue').textContent=this.level+'%';
  if(this.gain)this.gain.gain.setTargetAtTime(this.level/100,this.ctx.currentTime,.055);
  else this.el.volume=this.level/100;
  try{localStorage.setItem('ears.music',this.enabled?'on':'off');localStorage.setItem('ears.level',this.level)}catch{}
 }
 start(){
  if(!this.enabled||document.hidden)return;
  const player=this.el;
  if(!this.started){
   this.started=true;
   try{
    this.ctx=new (window.AudioContext||window.webkitAudioContext)();
    const g=this.ctx.createGain();g.gain.value=this.level/100;g.connect(this.ctx.destination);
    this.ctx.createMediaElementSource(player).connect(g);this.gain=g;player.volume=1;
   }catch{player.volume=this.level/100}
  }
  if(this.ctx?.state==='suspended')this.ctx.resume().catch(()=>{});
  if(player.error)player.load();
  if(player.paused)player.play().catch(()=>{this.button.classList.remove('playing')});
 }
}
