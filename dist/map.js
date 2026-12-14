import {levels,chapters,starCount,frontier,playable,cleared,goal} from './campaign.js';
import {people} from './clinic.js';
const $=s=>document.querySelector(s);
const num=n=>String(n).padStart(2,'0');
const stars=n=>'<span class="mapStars" aria-label="'+n+' 星">'+'<i>★</i>'.repeat(n)+'<i class="unlit">★</i>'.repeat(3-n)+'</span>';
export function createMap(profile,audio){
 const map=$('#route'),list=$('#stops'),nav=$('#chapterTabs');
 let id=0;
 const tabs=chapters.map(([name],chapter)=>{
  const button=document.createElement('button');
  button.innerHTML='<span>'+num(chapter+1)+'</span>'+name;
  button.onclick=()=>{audio.click();id=Math.min(chapter*5+4,Math.max(chapter*5,frontier(profile)));draw()};
  nav.append(button);return button;
 });
 function draw(){
  const l=levels[id],ch=l.chapter,guest=people[l.patient],available=playable(profile,id);
  const total=cleared(profile),score=starCount(profile);
  map.dataset.palette=ch;
  $('#trailTitle').textContent=total===levels.length?(score===levels.length*3?'全星达成':'全关通关'):'已通关 '+total+' / '+levels.length;
  $('#trailStars').textContent='★ '+score+' / '+levels.length*3;
  $('#trailFill').style.width=total/levels.length*100+'%';
  tabs.forEach((b,k)=>b.setAttribute('aria-pressed',ch===k));
  list.replaceChildren();
  for(const stage of levels.slice(ch*5,ch*5+5)){
   const k=stage.id,locked=!playable(profile,k),b=document.createElement('button'),n=profile.medals[k];
   b.dataset.state=n?'done':locked?'locked':'open';
   b.setAttribute('aria-pressed',id===k);
   b.setAttribute('aria-label','第 '+(k+1)+' 关 '+stage.name+'，'+(locked?'锁定':n?n+' 星':'可挑战'));
   b.innerHTML='<strong>'+num(k+1)+'</strong><img alt="" src="./'+stage.picture+'.webp"><span class="stageName">'+stage.name+
    '<small>'+(stage.boss?'首领 · ':'')+people[stage.patient].name+' · '+stage.count+' 组</small></span>'+
    (locked?'<svg><use href="#lock"/></svg>':n?stars(n):'<b>挑战</b>');
   b.onclick=()=>{audio.click();id=k;draw();list.children[k%5].focus({preventScroll:true})};
   list.append(b);
  }
  $('#levelTask').textContent=goal(l);
  $('#levelStory').textContent=l.tip;
  $('#levelBest').textContent='三星须达 '+guest.goal+' 舒适度、零失误、完美连击 '+Math.max(2,l.combo+1);
  $('#caseNote').textContent=available?profile.medals[id]?'本关最佳 '+profile.medals[id]+' 星 · 重玩可刷新纪录':'手动清完并达标 · 首通奖励 '+l.bonus+' 星币':'通关第 '+id+' 关后解锁';
  const go=$('#begin');go.disabled=!available;
  go.textContent=available?(profile.medals[id]?'重玩':'进入')+'第 '+(id+1)+' 关':'尚未解锁';
 }
 return {draw,select(n){id=n;draw()},get selected(){return levels[id]}};
}
