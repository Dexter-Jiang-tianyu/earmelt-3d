// All audio is local and procedurally generated. No microphone or sound downloads.
export class Foley {
 enabled=true;
 volume=.56;
 asmr=false;
 unlock(){
  if(!this.enabled)return;
  try{
   if(!this.ctx){
    let c=this.ctx=new (window.AudioContext||window.webkitAudioContext)();
    this.main=c.createGain();this.main.gain.value=this.volume;this.main.connect(c.destination);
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
  if(this.ctx)this.main.gain.setTargetAtTime(value?this.volume:0,this.ctx.currentTime,.02);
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
 rub(tool,x,kind,speed=.5){
  const v=Math.min(1.35,.45+speed);
  if(kind==='grit'){
   for(let i=0;i<4;i++)this.brush(910+Math.random()*3500,1.8,.13*v,.035,i*.016,x+i*4);
   return;
  }
  if(kind==='amber'){
   this.tone(215+speed*104,96,.068*v,.135,0,x);
   this.brush(840+speed*1240,2,.13*v,.091,.02,x);return;
  }
  if(kind==='flake'){
   this.brush(2460+speed*940,1.4,.14*v,.102,0,x);this.brush(1670,1,.124,.076,.038,x);return;
  }
  if(kind==='lint'){this.brush(1400,.72,.105,.28,0,x);return}
  if(kind==='plug'){this.brush(360+speed*230,.85,.19*v,.16,0,x);this.brush(1740+speed*460,1.8,.08*v,.06,.03,x);return}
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
 peel(x){
  for(let i=0;i<6;i++)this.brush(1400-i*150,1.6,.165,.114,i*.043,x-i*7);
  this.tone(440,83,.19,.24,.23,x);this.brush(115,.75,.22,.29,.22,x);
 }
 click(){if(!this.asmr)this.tone(573,730,.084,.129)}
 win(){if(this.asmr)return;[523.25,659.26,783.99,1046.5].forEach((v,i)=>this.tone(v,v,.105,.81,.145*i))}
}

export class Soundtrack{
 constructor(el,button,slider,fx){
  const $=s=>document.querySelector(s);
  const tracks=[['soda','弹珠汽水','木琴 · 112'],['porch','午后阳台','波萨诺瓦 · 98'],['metro','霓虹快线','电子律动 · 124'],['honey','蜂蜜拿铁','摇摆爵士 · 87'],['evening','晚风','轻钢琴 · 60']];
  this.index=0;this.shuffle=true;this.fx=fx;
  this.el=el;this.button=button;this.slider=slider;
  this.enabled=true;this.level=22;this.started=false;
  try{
   this.enabled=localStorage.getItem('ears.music')!=='off';
   this.shuffle=localStorage.getItem('ears.shuffle')!=='no';
   this.index=Number(localStorage.getItem('ears.song'))||0;
   if(!tracks[this.index])this.index=0;
   fx.volume=Math.max(0,Math.min(1,Number(localStorage.getItem('ears.fx')??.56)));
   const n=Number(localStorage.getItem('ears.level'));
   if(n>=1&&n<=100)this.level=n;
  }catch{}
  const choose=(i,play=true)=>{
   this.index=i;el.src='./'+tracks[i][0]+'.mp3';
   this.refresh();if(play)this.start();
  };
  const next=()=>choose((this.index+1+Math.floor(Math.random()*(tracks.length-1)))%tracks.length);
  tracks.forEach(([,title,genre],i)=>{
   const item=document.createElement('button');
   item.innerHTML='<b>0'+(i+1)+'</b><span>'+title+'</span><small>'+genre+' BPM</small>';
   item.onclick=()=>{this.enabled=true;choose(i)};
   $('#songs').append(item);
  });
  $('#mixMode').onclick=()=>{this.shuffle=!this.shuffle;this.refresh()};
  $('#skipSong').onclick=()=>{this.enabled=true;next()};
  $('#asmr').onclick=()=>{
   this.enabled=!this.enabled;
   if(this.enabled)this.start();else{el.pause();if(!fx.enabled)$('#audio').click()}
   this.refresh();
  };
  $('#fxLevel').oninput=e=>{
   fx.volume=Number(e.target.value)/100;
   if(!fx.enabled)$('#audio').click();else fx.set(true);
   fx.brush(1010,.8,.1,.16);this.refresh();
  };
  el.onended=()=>{if(this.shuffle&&this.enabled)next()};
  document.addEventListener('new-visit',e=>{if(e.detail.advance&&this.started&&this.enabled&&this.shuffle)next()});
  slider.oninput=()=>{this.level=Number(slider.value);this.enabled=true;this.start();this.refresh()};
  button.onclick=()=>{$('#soundDesk').showModal();this.start()};
  $('#soundDesk .cta').onclick=()=>$('#soundDesk').close();
  choose(this.index,false);
  el.onplaying=()=>button.classList.add('playing');
  el.onpause=()=>button.classList.remove('playing');
  el.onerror=()=>{this.enabled=false;this.refresh();button.title='音乐加载失败，点按重试'};
  document.addEventListener('visibilitychange',()=>{
   if(document.hidden)el.pause();
   else if(this.started&&this.enabled)this.start();
  });
 }
 refresh(){
  const text='音乐与音效';
  const $=s=>document.querySelector(s);
  this.fx.asmr=!this.enabled;
  this.el.loop=!this.shuffle;
  $('#mixMode').textContent=this.shuffle?'随机播放':'单曲循环';
  $('#asmr').setAttribute('aria-pressed',String(!this.enabled));
  $('#fxValue').textContent=Math.round(this.fx.volume*100)+'%';$('#fxLevel').value=Math.round(this.fx.volume*100);
  [...$('#songs').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===this.index&&this.enabled)));
  try{
   localStorage.setItem('ears.song',this.index);localStorage.setItem('ears.shuffle',this.shuffle?'yes':'no');
   localStorage.setItem('ears.fx',this.fx.volume);
  }catch{}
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
