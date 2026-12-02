(function(){/* 메뉴 칸마다 파스텔 색: 노랑·연두·초록·하늘·연보라·분홍·주황·파랑 */
var PAL=['#E9B730','#98C54A','#4DB283','#55B2E0','#9F86E3','#E784AF','#F0985A','#5C8EE6'];
document.querySelectorAll('main .grid').forEach(function(g){var i=0;[].forEach.call(g.children,function(c){var a=c.matches('a.card.room')?c:c.querySelector(':scope>a.card.room');if(!a)return;
 if(/^(\.\.\/)*(korean|math|social|science)\//.test(a.getAttribute('href')||''))return;/* 과목 카드는 과목 색(theme.css)이 칠함 */
 var col=PAL[i++%PAL.length];a.style.setProperty('--acc',col);if(c!==a)c.style.setProperty('--acc',col);
 var sub=c.querySelector('.r-sub');if(sub){var j=0;sub.querySelectorAll('.r-item').forEach(function(r){r.style.setProperty('--acc',PAL[j++%PAL.length])})}})});
var ts=document.querySelector('.ts-main');if(ts){ts.style.setProperty('--acc',PAL[0]);['#55B2E0','#9F86E3','#E784AF','#4DB283'].forEach(function(c,k){var ch=document.querySelectorAll('.ts-chip')[k];if(ch)ch.style.setProperty('--acc',c)})}
})();
(function(){function fix(){document.querySelectorAll('.tag[style],.legend span[style]').forEach(function(e){var b=e.style.backgroundColor||e.style.background;if(b){e.style.setProperty('--acc',b);e.style.background='';e.style.color=''}})}
fix();var raf=0;new MutationObserver(function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;fix()})}).observe(document.body,{childList:true,subtree:true});})();
(function(){var tg=[].slice.call(document.querySelectorAll('.r-tg'));if(!tg.length)return;
function close(ex){tg.forEach(function(b){if(b!==ex&&b.getAttribute('aria-expanded')==='true'){b.setAttribute('aria-expanded','false');document.getElementById(b.getAttribute('aria-controls')).hidden=true;b.closest('.rw').classList.remove('open')}})}
tg.forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var o=b.getAttribute('aria-expanded')==='true';close(b);
 b.setAttribute('aria-expanded',o?'false':'true');document.getElementById(b.getAttribute('aria-controls')).hidden=o;b.closest('.rw').classList.toggle('open',!o)})});
document.addEventListener('click',function(e){if(!e.target.closest('.rw'))close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});})();
(function(){/* 단원 제목만 보이고, 누르면 그 단원 자료가 펼쳐짐 */
var LK='hj-lastunit:'+location.pathname;var hs=[].slice.call(document.querySelectorAll('main h2, main h3.unit')).filter(function(h){return /^[^0-9가-힣A-Za-z]*\d+\s*단원/.test(h.textContent.trim())});
var CH='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
hs.forEach(function(h,i){var items=[],n=h.nextElementSibling;
 while(n&&!/^H[23]$/.test(n.tagName)&&!(n.classList&&(n.classList.contains('unit')||n.classList.contains('ugrp')||n.classList.contains('hjfoot')))){items.push(n);n=n.nextElementSibling}
 var cnt=0;items.forEach(function(e){cnt+=e.querySelectorAll('a.card').length});if(!cnt)return;
 var id='ub'+i;items.forEach(function(e){e.hidden=true;e.setAttribute('data-ub',id)});
 h.classList.add('u-toggle');h.setAttribute('data-ubh',id);h.setAttribute('role','button');h.setAttribute('tabindex','0');h.setAttribute('aria-expanded','false');
 var old=h.querySelector('small');if(old)old.remove();
 h.insertAdjacentHTML('beforeend','<span class="u-cnt">'+cnt+'개</span><span class="u-chev">'+CH+'</span>');
 function t(){var o=h.getAttribute('aria-expanded')==='true';h.setAttribute('aria-expanded',o?'false':'true');items.forEach(function(e){e.hidden=o})}
 h.addEventListener('click',t);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}});
 items.forEach(function(e){e.addEventListener('click',function(ev){if(ev.target.closest('a.card')){try{localStorage.setItem(LK,String(i))}catch(_){}}})});});
/* 지난번 단원: 이 기기에서 마지막으로 연 차시의 단원만 펼쳐 두고 '지난번' 표시(스크롤은 하지 않음, 주소에 #가 있으면 그쪽을 따름) */
if(hs.length&&!location.hash){var last=null;try{last=localStorage.getItem(LK)}catch(_){}
 var hd=last!==null&&document.querySelector('.u-toggle[data-ubh="ub'+last+'"]');
 if(hd){hd.click();var uc=hd.querySelector('.u-cnt');(uc||hd).insertAdjacentHTML(uc?'beforebegin':'beforeend','<span class="u-last">지난번</span>')}}
})();
(function(){/* 단원 단추로 한 단원만 고르면 그 단원을 바로 펼침 */
document.querySelectorAll('.ubtn').forEach(function(b){b.addEventListener('click',function(){if(b.dataset.u==='0')return;
 var pane=b.closest('.pane')||document;setTimeout(function(){pane.querySelectorAll('.ugrp[data-u="'+b.dataset.u+'"] .u-toggle[aria-expanded="false"]').forEach(function(t){t.click()})},0)})});})();
(function(){var WJ='⁠';var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.parentElement&&!n.parentElement.closest('script,style,svg,input,textarea')?1:2}}),a=[],n;while(n=w.nextNode())a.push(n);
a.forEach(function(n){var v=n.nodeValue;if(!/[·\-–\/()]/.test(v)||/^https?:|@/.test(v.trim()))return;var t=v.replace(/\S+/g,function(k){return k.length>7?k.replace(/(\S)([·‧])/g,'$1'+WJ+'$2'):k.replace(/(\S)([·‧–\/])(?=\S)/g,'$1'+WJ+'$2'+WJ)}).replace(/([가-힣A-Za-z0-9])-(?=[가-힣A-Za-z0-9])/g,'$1'+WJ+'-'+WJ).replace(/(\S)\((?=\S)/g,'$1'+WJ+'(').replace(/\)(?=[가-힣])/g,')'+WJ);if(t!==v)n.nodeValue=t})})();
(function(){/* 위 머리 막대: 펼침 메뉴(학년별 수업·교실 도구) · 좁은 화면 메뉴 · 내리면 그림자 */
var top=document.querySelector('.hj-top');if(!top)return;
/* 교사 메뉴(2026-12-02): 켜지 않은 기기에서는 교사용 항목을 지움(칸 수 계산이 맞게), 꼬리말 '선생님' 단추로 비밀번호를 넣어 켬 */
(function(){var H=document.documentElement,TK='hj-teacher',TH='0852a11a21216be74d8ce359a17cc20179f4bd9d1d72e31926a63ab76174a7cd',FIND='https://script.google.com/macros/s/AKfycbwbCR4HlnjGRCgiw-4QokCxKdwHycQK62KY-ElSnr3uksLg3pe4v4OwedJXejVUtGmG/exec'/* 비밀번호 찾기: 선생님 구글 Apps Script 웹 앱 주소(비면 단추 없음) */,isT=H.classList.contains('hj-t');
 if(!isT)[].forEach.call(document.querySelectorAll('.hj-tonly'),function(e){e.parentNode&&e.parentNode.removeChild(e)});
 var b=document.querySelector('.hj-tbtn');if(!b)return;b.textContent=isT?'교사 메뉴 끄기':'선생님';
 b.setAttribute('aria-label',isT?'이 기기에서 교사 메뉴 끄기':'교사 메뉴 켜기');
 function sha(t){return crypto.subtle.digest('SHA-256',new TextEncoder().encode('hj-teacher:'+t)).then(function(d){return [].map.call(new Uint8Array(d),function(x){return('0'+x.toString(16)).slice(-2)}).join('')})}
 b.addEventListener('click',function(){
  if(isT){if(confirm('이 기기에서 교사 메뉴를 끌까요?\n(다시 켜려면 비밀번호가 필요해요)')){try{localStorage.removeItem(TK)}catch(e){}location.reload()}return}
  var d=document.createElement('div');d.className='hj-tdlg';d.innerHTML='<form role="dialog" aria-modal="true" aria-labelledby="hj-tdh"><h2 id="hj-tdh">교사 메뉴 켜기</h2>'+
   '<p>비밀번호를 넣으면 <b>이 기기에서만</b> 업무·우리 반 교실 같은 선생님용 메뉴가 보여요. 학생과 같이 쓰는 컴퓨터에서는 다 쓴 뒤 꺼 주세요.</p>'+
   '<input type="password" autocomplete="current-password" aria-label="비밀번호"><p class="hj-terr" aria-live="polite"></p>'+
   (FIND&&/(^|[#&])pwfind\b/.test(location.hash)?'<p><button type="button" class="hj-tfind">비밀번호 찾기 (메일로 받기)</button></p>':'')+'<div class="hj-trow"><button type="button" class="hj-tx">닫기</button><button type="submit" class="pri">켜기</button></div></form>';
  document.body.appendChild(d);var f=d.querySelector('form'),inp=d.querySelector('input'),er=d.querySelector('.hj-terr');
  function close(){d.parentNode&&d.parentNode.removeChild(d);b.focus()}
  d.addEventListener('click',function(e){if(e.target===d)close()});d.querySelector('.hj-tx').onclick=close;
  var fb=d.querySelector('.hj-tfind');if(fb)fb.onclick=function(){fb.disabled=true;er.textContent='보내는 중…';
   fetch(FIND,{method:'GET',mode:'no-cors'}).then(function(){er.textContent='선생님 메일함으로 보냈어요. 메일이 안 오면 10분 뒤에 다시 눌러 주세요.'},function(){er.textContent='보내지 못했어요. 인터넷을 확인해 주세요.';fb.disabled=false})};
  d.addEventListener('keydown',function(e){if(e.key==='Escape'){e.stopPropagation();close()}});inp.focus();
  f.addEventListener('submit',function(e){e.preventDefault();var v=inp.value.trim();if(!v)return;
   if(!(window.crypto&&crypto.subtle)){er.textContent='이 화면에서는 켤 수 없어요(인터넷 주소로 열어 주세요).';return}
   sha(v).then(function(h){if(h===TH){try{localStorage.setItem(TK,'1')}catch(x){}location.reload()}else{er.textContent='비밀번호가 맞지 않아요.';inp.select()}})})})})();
var dds=[].slice.call(top.querySelectorAll('.hj-ddb')),mb=top.querySelector('.hj-mbtn');
function setDD(b,o){b.setAttribute('aria-expanded',o?'true':'false');document.getElementById(b.getAttribute('aria-controls')).hidden=!o}
function closeAll(ex){dds.forEach(function(b){if(b!==ex)setDD(b,false)})}
function setM(o){top.classList.toggle('open',o);if(mb){mb.setAttribute('aria-expanded',o?'true':'false');mb.setAttribute('aria-label',o?'메뉴 닫기':'메뉴 열기')}}
dds.forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();var o=b.getAttribute('aria-expanded')!=='true';closeAll(b);setDD(b,o)})});
if(mb)mb.addEventListener('click',function(e){e.stopPropagation();setM(!top.classList.contains('open'))});
document.addEventListener('click',function(e){if(!e.target.closest('.hj-dd'))closeAll();if(!e.target.closest('.hj-top'))setM(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAll();setM(false)}});
var on=null;function sc(){var v=(window.scrollY||0)>4;if(v!==on){on=v;top.classList.toggle('scrolled',v)}}
window.addEventListener('scroll',sc,{passive:true});sc();})();
/* 첫 화면 학년 단추(2026-10-27): 누르면 그 학년 길잡이, 이 기기에 기억(hj-grade). 스크립트가 없으면 단추는 학년 쪽 링크 */
(function(){var hub=document.querySelector('.hj-ghub');if(!hub)return;var K='hj-grade',tabs=[].slice.call(hub.querySelectorAll('.hd-tab'));
function pick(g,save){tabs.forEach(function(t){var on=t.dataset.g===g;t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1});
 [].forEach.call(hub.querySelectorAll('.hj-gdir'),function(p){p.classList.toggle('on',p.dataset.g===g)});if(save)try{localStorage.setItem(K,g)}catch(e){}}
var g0='3';try{g0=localStorage.getItem(K)||'3'}catch(e){}pick(g0,false);
tabs.forEach(function(t,i){t.addEventListener('click',function(e){e.preventDefault();pick(t.dataset.g,true)});
 t.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();var n=tabs[(i+d+tabs.length)%tabs.length];n.focus();pick(n.dataset.g,true)})})})();
