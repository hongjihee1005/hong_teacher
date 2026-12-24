/* 창체 영상 재생기 — 움직이는 그림(SVG) + 녹음 목소리(mp3) + 자막. CCV.mount(상자,{title,logo,scenes:[{s,art,t,d}],src}) */
(function(G){'use strict';
const I={play:'<svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M6 4.5h4.2v15H6zM13.8 4.5H18v15h-4.2z"/></svg>',prev:'<svg viewBox="0 0 24 24"><path d="M6 5h2.6v14H6zM20 5v14L9.5 12z"/></svg>',next:'<svg viewBox="0 0 24 24"><path d="M15.4 5H18v14h-2.6zM4 5v14l10.5-7z"/></svg>',full:'<svg viewBox="0 0 24 24"><path d="M4 4h6v2.4H6.4V10H4zM14 4h6v6h-2.4V6.4H14zM4 14h2.4v3.6H10V20H4zM17.6 14H20v6h-6v-2.4h3.6z"/></svg>'};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let cur=null;
function mount(el,o){const sc=o.scenes||[];if(!sc.length)return null;const has=!!o.src&&sc.every(x=>x.d);let i=0,play=false,au=null,tm=0,rate=1,shown=-1,bad=false,raf=0,ended=false;
 el.innerHTML=`<div class="ccv live" tabindex="-1"><div class="cs"><div class="pic"></div>${o.logo?`<img class="lg" src="${esc(o.logo)}" alt="">`:''}<button class="tt" type="button" aria-label="영상 재생"><span>${I.play}</span><b>${esc(o.title)}</b></button></div><div class="cp" aria-live="off"></div><div class="ct"><button class="pp" type="button" aria-label="재생">${I.play}</button><button class="pv hidem" type="button" aria-label="앞 장면">${I.prev}</button><button class="nx" type="button" aria-label="뒤 장면">${I.next}</button><div class="bar">${sc.map((_,k)=>`<button type="button" data-k="${k}" aria-label="${k+1}번째 장면"></button>`).join('')}</div><button class="sp hidem" type="button" title="빠르기">보통</button><button class="fs" type="button" aria-label="전체 화면">${I.full}</button></div><p class="nt" hidden></p></div>`;
 const R=el.firstElementChild,q=s=>R.querySelector(s),note=t=>{const n=q('.nt');n.textContent=t||'';n.hidden=!t};
 const show=(k,enter)=>{i=k;if(shown!==k){shown=k;q('.pic').outerHTML=`<div class="pic">${CCART.svg(sc[k].art,{alt:sc[k].s})}</div>`;q('.pic').querySelectorAll('.it').forEach((x,n)=>x.style.setProperty('--k',n));R.classList.remove('enter');if(enter){void R.offsetWidth;R.classList.add('enter')}}
  q('.cp').innerHTML=`<span>${CCEM.html(sc[k].s,o.L)}</span>`;R.querySelectorAll('.bar button').forEach((b,n)=>b.classList.toggle('on',n<=k));o.onscene&&o.onscene(k)};
 const ui=()=>{q('.pp').innerHTML=play?I.pause:I.play;q('.pp').setAttribute('aria-label',play?'멈춤':'재생');R.classList.toggle('playing',play)};
 const stop=()=>{play=false;clearTimeout(tm);cancelAnimationFrame(raf);if(au)au.pause();try{speechSynthesis.cancel()}catch(e){}ui()};
 const fin=()=>{stop();ended=true;q('.tt').hidden=false;q('.tt b').textContent='다시 보기';o.onend&&o.onend()};
 /* o.hold(장면) 이 참이면 그 장면이 끝난 자리에서 멈춤(학생용 깜짝 문제) → api.resume()으로 이어 봄 */
 const hold=()=>{if(!o.hold||!o.hold(i))return false;stop();return true};
 const loop=()=>{if(!play)return;const t=au.currentTime;let k=sc.findIndex(x=>t<x.t+x.d);if(k<0)k=sc.length-1;if(k===i+1&&hold())return;if(k!==i)show(k,true);raf=requestAnimationFrame(loop)};
 const step=()=>{/* 녹음이 없을 때: 브라우저 목소리 → 자막만 */if(!play)return;const s=sc[i].s,go=()=>{if(!play||hold())return;if(i+1>=sc.length){fin();return}show(i+1,true);step()};clearTimeout(tm);
  let v=null;try{v=speechSynthesis.getVoices().find(x=>/^ko/i.test(x.lang))}catch(e){}
  if(v&&!o.mute){const u=new SpeechSynthesisUtterance(s);u.voice=v;u.lang='ko-KR';u.rate=.95*rate;let d=0;const nx=()=>{if(!d){d=1;clearTimeout(tm);tm=setTimeout(go,350)}};u.onend=nx;u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))nx()};speechSynthesis.speak(u);tm=setTimeout(nx,s.length*330/rate+4000)}
  else tm=setTimeout(go,Math.max(2600,s.length*155)/rate)};
 const start=async()=>{if(cur&&cur!==api)cur.stop();cur=api;q('.tt').hidden=true;if(ended){ended=false;shown=-1;show(0,true);if(au)au.currentTime=0}play=true;ui();if(shown<0||!R.classList.contains('enter')){const k=i;shown=-1;show(k,true)}
  if(has&&!bad){if(!au){au=new Audio(o.src);au.preload='auto';au.addEventListener('ended',()=>{if(!hold())fin()});au.addEventListener('error',()=>{if(!bad){bad=true;note('목소리 파일을 불러오지 못해 이 기기의 목소리나 자막으로 보여 줘요.');if(play)step()}});if(i){const at=sc[i].t+.01;au.currentTime=at;au.addEventListener('loadedmetadata',()=>{if(Math.abs(au.currentTime-at)>.5)au.currentTime=at},{once:true})}}au.playbackRate=rate;try{await au.play();raf=requestAnimationFrame(loop)}catch(e){if(play&&!bad){if(e.name==='NotAllowedError')stop();else{bad=true;step()}}}}
  else step()};
 const go=k=>{k=Math.max(0,Math.min(sc.length-1,k));ended=false;q('.tt').hidden=true;clearTimeout(tm);show(k,true);if(au&&!bad)au.currentTime=sc[k].t+.01;else if(has&&!bad){au=null}if(play&&(!has||bad)){try{speechSynthesis.cancel()}catch(e){}step()}};
 const tog=()=>play?stop():start();
 R.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target.closest('.cs'))tog();return}
  if(b.classList.contains('tt')||b.classList.contains('pp'))tog();else if(b.classList.contains('pv'))go(i-1);else if(b.classList.contains('nx'))go(i+1);else if(b.dataset.k)go(+b.dataset.k);
  else if(b.classList.contains('sp')){rate=rate===1?.85:rate===.85?1.2:1;b.textContent={1:'보통',0.85:'천천히',1.2:'빠르게'}[rate];if(au){au.playbackRate=rate;au.preservesPitch=true}}
  else if(b.classList.contains('fs')){document.fullscreenElement?document.exitFullscreen():R.requestFullscreen&&R.requestFullscreen().catch(()=>note('이 화면에서는 전체 화면을 쓸 수 없어요.'))}});
 const resume=()=>{if(i+1>=sc.length)return fin();if(au&&!bad)au.currentTime=sc[i+1].t+.01;show(i+1,true);start()};
 const api={stop,go,el:R,start,resume};q('.tt b').textContent=o.title;show(0,false);
 if(!has)note(o.nosound||'');return api}
G.CCV={mount,stop(){cur&&cur.stop()}};
})(typeof window!=='undefined'?window:globalThis);
