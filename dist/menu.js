import {cases,canals,kinds,tools} from './cases.js';
import {createMap} from './map.js';
import {frontier} from './campaign.js';
import {Soundtrack} from './audio.js';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const pressed=(b,v)=>b.setAttribute('aria-pressed',String(v));
const previews=[['wet','amber','flake'],['flake'],['wet'],['amber'],['plug'],['grit','lint'],['amber','plug','flake']];
const thumb=t=>'<img alt="" draggable="false" src="./'+t+'.webp">';
const sample=list=>'<i class="sample '+(list.length>1?'many':'')+'">'+list.map(thumb).join('')+'</i>';
export function setupMenu({getSpec,start,audio,profile}){
 const song=new Soundtrack($('#track'),$('#music'),$('#volume'),audio);
 const wake=e=>{
  if(e.target.closest?.('#music'))return;
  song.start();
 };
 document.addEventListener('click',wake,true);
 $('#stage').addEventListener('pointerdown',wake);
 $('#stage').addEventListener('pointerup',wake);
 document.addEventListener('keydown',wake);
 const picker=$('#picker'),canalList=$('#canals'),box=$('#presets'),options=$('#materials');
 let selected=0,free=false,story=false,canal=1,types=new Set();
 const map=createMap(profile,audio);
 const moves=$('#moves');
 Object.entries(kinds).forEach(([id,m])=>{
  const how=id==='plug'?'耳勺晃松，再用镊子取出':tools[m.tool]+' · '+m.hint;
  moves.insertAdjacentHTML('beforeend','<section>'+thumb(id)+'<b>'+m.name+'</b><span>'+how+'</span></section>');
  const b=document.createElement('button');
  b.innerHTML=sample([id])+m.name;b.dataset.kind=id;options.append(b);
  b.onclick=()=>{
   if(types.has(id))types.delete(id);else types.add(id);
   paint();audio.click();
  };
 });
 cases.forEach((item,i)=>{
  const b=document.createElement('button');b.innerHTML=sample(previews[i])+item.name;
  if(item.name==='重度堵塞'){
   b.className='special';
   b.innerHTML=sample(previews[i])+'<span><b>重度堵塞</b><small>清外层、松硬芯，再清后层</small></span><em>高难</em>';
  }
  b.onclick=()=>{selected=i;paint();audio.click()};box.append(b);
 });
 canals.forEach((name,i)=>{
  const b=document.createElement('button');
  b.innerHTML='<i style="--asset:url(./canal'+(i+1)+'.webp)"></i>'+name;
  b.onclick=()=>{canal=i+1;paint();audio.click()};canalList.append(b);
 });
 function paint(){
  box.hidden=free||story;$('#customize').hidden=!free||story;
  $('#route').hidden=!story;
  $('#pickTitle').textContent=story?'关卡地图':'自由练习';
  pressed($('#campaign'),story);pressed($('#fixed'),!free&&!story);pressed($('#free'),free&&!story);
  if(story){map.draw();return}
  all('#presets button').forEach((b,i)=>pressed(b,i===selected));
  all('#canals button').forEach((b,i)=>pressed(b,canal===i+1));
  all('#materials button').forEach(b=>pressed(b,types.has(b.dataset.kind)));
  $('#checkAll').textContent=types.size===6?'清空':'全选';
  const active=cases[selected];
  const n=$('#caseNote');
  n.textContent=free?(types.size?'已选 '+types.size+' 种 · 随耳壁分布':'请至少选一种清洁对象'):canals[active.canal-1]+'耳道 · '+active.desc;
  const go=$('#begin');go.disabled=free&&!types.size;
  go.textContent=getSpec().inProgress?'清空进度并开始':'开始这一局';
 }
 $('#checkAll').onclick=()=>{types=types.size===6?new Set():new Set(Object.keys(kinds));paint()};
 $('#campaign').onclick=()=>{story=true;paint()};
 $('#fixed').onclick=()=>{story=false;free=false;paint()};
 $('#free').onclick=()=>{story=false;free=true;paint()};
 const openPicker=()=>{
  audio.unlock();audio.click();
  const spec=getSpec();
  selected=spec.id;free=!!spec.custom;story=spec.level>=0;
  map.select(story&&!spec.finished?spec.level:frontier(profile));
  const options=spec.custom||cases[selected];
  canal=options.canal;types=new Set(options.types);
  paint();picker.showModal();picker.scrollTop=0;
 };
 $('#choose').onclick=openPicker;
 $('#begin').onclick=()=>{
  audio.click();
  if(story){const l=map.selected;start(l.caseId,null,l.id);return}
  const custom=free?{name:'自由组合',canal,types:[...types]}:null;
  start(selected,custom);
 };
 const assist=$('#assist');
 try{assist.checked=localStorage.getItem('ears.assist')==='yes'}catch{}
 assist.onchange=()=>{try{localStorage.setItem('ears.assist',assist.checked?'yes':'no')}catch{}};
}
