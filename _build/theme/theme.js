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
/* 주소 끝 #unit-3: 그 단원을 펼치고 그 자리로(첫 화면·학년 쪽의 단원 이름이 이 주소로 옴) */
function toU(){var m=/^#unit-(\d+)$/.exec(location.hash);if(!m)return;var h=hs.filter(function(x){return new RegExp('^[^0-9가-힣A-Za-z]*'+m[1]+'\\s*단원').test(x.textContent.trim())&&x.offsetParent})[0];if(!h)return;if(h.getAttribute('aria-expanded')==='false')h.click();var T=document.querySelector('.hj-top');window.scrollTo(0,Math.max(0,h.getBoundingClientRect().top+window.pageYOffset-(T?T.offsetHeight:0)-18))}
if(/^#unit-/.test(location.hash)){toU();window.addEventListener('load',toU)}window.addEventListener('hashchange',toU);
/* 지난번 단원: 이 기기에서 마지막으로 연 차시의 단원만 펼쳐 두고 '지난번' 표시(스크롤은 하지 않음, 주소에 #가 있으면 그쪽을 따름) */
if(hs.length&&!location.hash){var last=null;try{last=localStorage.getItem(LK)}catch(_){}
 var hd=last!==null&&document.querySelector('.u-toggle[data-ubh="ub'+last+'"]');
 if(hd){hd.click();var uc=hd.querySelector('.u-cnt');(uc||hd).insertAdjacentHTML(uc?'beforebegin':'beforeend','<span class="u-last">지난번</span>')}}
})();
(function(){/* 차시 목록(2026-12-25 선생님 요청 '메뉴 디자인 다시'): 이름표 '1단원 2차시'를 '2차시 | 수업 이름' 줄로, 단계 이름(S 개념 찾기)은 작은 글씨로 */
[].forEach.call(document.querySelectorAll('main .grid'),function(g){var c=[].filter.call(g.children,function(x){return x.matches('a.card:not(.room)')});if(!c.length||c.length!==g.children.length)return;
 var t=c.map(function(x){return x.querySelector('.tag')});if(!t.every(function(x){return x&&/차시/.test(x.textContent)}))return;
 g.classList.add('hj-les');t.forEach(function(x){var p=x.textContent.trim().split(/\s*·\s*/),i=p.findIndex(function(y){return /차시/.test(y)}),n=p.splice(i,1)[0].replace(/^\d+\s*단원\s*/,'').replace(/~/g,'\u2060~\u2060');
  x.textContent=n;x.removeAttribute('style');if(p.length){var k=document.createElement('span');k.className='le-k';k.textContent=p.join(' · ');x.after(k)}})})})();
(function(){/* 단원 단추로 한 단원만 고르면 그 단원을 바로 펼침 */
document.querySelectorAll('.ubtn').forEach(function(b){b.addEventListener('click',function(){if(b.dataset.u==='0')return;
 var pane=b.closest('.pane')||document;setTimeout(function(){pane.querySelectorAll('.ugrp[data-u="'+b.dataset.u+'"] .u-toggle[aria-expanded="false"]').forEach(function(t){t.click()})},0)})});})();
(function(){var WJ='⁠';var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.parentElement&&!n.parentElement.closest('script,style,svg,input,textarea')?1:2}}),a=[],n;while(n=w.nextNode())a.push(n);
a.forEach(function(n){var v=n.nodeValue;if(!/[·\-–\/()]/.test(v)||/^https?:|@/.test(v.trim()))return;var t=v.replace(/\S+/g,function(k){return k.length>7?k.replace(/(\S)([·‧])/g,'$1'+WJ+'$2'):k.replace(/(\S)([·‧–\/])(?=\S)/g,'$1'+WJ+'$2'+WJ)}).replace(/([가-힣A-Za-z0-9])-(?=[가-힣A-Za-z0-9])/g,'$1'+WJ+'-').replace(/(\S)\((?=\S)/g,'$1'+WJ+'(').replace(/\)(?=[가-힣])/g,')'+WJ);if(t!==v)n.nodeValue=t})})();
(function(){/* 위 머리 막대: 펼침 메뉴(학년별 수업·교실 도구) · 좁은 화면 메뉴 · 내리면 그림자 */
var top=document.querySelector('.hj-top');if(!top)return;
/* 교사 메뉴(2026-12-02): 켜지 않은 기기에서는 교사용 항목을 지움(칸 수 계산이 맞게), 꼬리말 '선생님' 단추로 비밀번호를 넣어 켬 */
(function(){var H=document.documentElement,TK='hj-teacher',TH='0852a11a21216be74d8ce359a17cc20179f4bd9d1d72e31926a63ab76174a7cd',FIND='https://script.google.com/macros/s/AKfycbwbCR4HlnjGRCgiw-4QokCxKdwHycQK62KY-ElSnr3uksLg3pe4v4OwedJXejVUtGmG/exec'/* 비밀번호 찾기: 선생님 구글 Apps Script 웹 앱 주소(비면 단추 없음) */,isT=H.classList.contains('hj-t');
 /* 선생님 도구 안내(2026-12-13 선생님: '교실 도구에 없는데?' → 숨긴 자리에 '선생님 모드에서 보여요' 한 줄) */
 var lost=[];if(!isT)[].forEach.call(document.querySelectorAll('.hj-tonly'),function(e){var p=e.parentNode;if(!p)return;
  if(e.tagName==='A'&&p.matches&&p.matches('.hj-ddm,.hj-ddg,main .grid')){var P=p.matches('.hj-ddg')?p.parentNode:p.closest&&p.closest('.bn-g')?p.closest('.bn'):p;var k=lost.filter(function(x){return x.p===P})[0];if(k)k.n++;else lost.push({p:P,n:1})}
  p.removeChild(e)});
 /* 교실 도구 펼침 묶음: 링크가 다 빠진 묶음은 제목째 뺌(2026-12-24) */
 [].forEach.call(document.querySelectorAll('.hj-ddg'),function(g){if(!g.querySelector('a'))g.parentNode.removeChild(g)});
 [].forEach.call(document.querySelectorAll('.hj-bento .bn-g'),function(g){var d=g.querySelector('.grid');if(d&&!d.children.length)g.parentNode.removeChild(g)});
 var b=document.querySelector('.hj-tbtn');
 lost.forEach(function(x){if(!document.contains(x.p)||!x.p.children.length)return;var m=x.p.classList.contains('hj-ddm');
  var h=document.createElement(b?'button':'p');if(b)h.type='button';h.className='hj-thint'+(m?' in':'');
  h.innerHTML='<span class="hj-thl" aria-hidden="true"></span><span class="hj-tht"><b>선생님 도구 '+x.n+'개</b> <span>선생님 모드에서 보여요</span></span>'+(b?'<span class="hj-tgo">켜기</span>':'');
  if(b)h.addEventListener('click',function(e){e.stopPropagation();b.scrollIntoView({block:'center'});b.click()});
  if(m||x.p.classList.contains('bn'))x.p.appendChild(h);else x.p.parentNode.insertBefore(h,x.p.nextSibling)});
 if(!b)return;b.textContent=isT?'교사 메뉴 끄기':'선생님';
 b.setAttribute('aria-label',isT?'이 기기에서 교사 메뉴 끄기':'교사 메뉴 켜기');
 function sha(t){return crypto.subtle.digest('SHA-256',new TextEncoder().encode('hj-teacher:'+t)).then(function(d){return [].map.call(new Uint8Array(d),function(x){return('0'+x.toString(16)).slice(-2)}).join('')})}
 b.addEventListener('click',function(){
  if(isT){if(confirm('이 기기에서 교사 메뉴를 끌까요?\n(다시 켜려면 비밀번호가 필요해요)')){try{localStorage.removeItem(TK)}catch(e){}location.reload()}return}
  var d=document.createElement('div');d.className='hj-tdlg';d.innerHTML='<form role="dialog" aria-modal="true" aria-labelledby="hj-tdh"><h2 id="hj-tdh">교사 메뉴 켜기</h2>'+
   '<p>비밀번호를 넣으면 <b>이 기기에서만</b> 우리 반 교실·업무 메뉴와 선생님 도구가 보여요. 같이 쓰는 컴퓨터에서는 쓴 뒤 꺼 주세요.</p>'+
   '<input type="password" autocomplete="current-password" aria-label="비밀번호">'+
   '<p class="hj-tmail">※ 교사 메뉴 비밀번호가 궁금하신 분들은<br><a href="mailto:hongjihee1005@gmail.com?subject=%EC%B4%88%EB%93%B1%EA%B5%90%EC%82%AC%20%ED%99%8D%EC%A7%80%ED%9D%AC%20%EC%84%A0%EC%83%9D%EB%8B%98%20%EB%AA%A8%EB%93%9C%20%EB%B9%84%EB%B0%80%EB%B2%88%ED%98%B8%20%EB%AC%B8%EC%9D%98">hongjihee1005@gmail.com</a>으로 문의해 주세요.</p>'+
   '<p class="hj-terr" aria-live="polite"></p>'+
   '<div class="hj-trow"><button type="button" class="hj-tx">닫기</button><button type="submit" class="pri">켜기</button></div>'+
   (FIND&&/(^|[#&])pwfind\b/.test(location.hash)?'<p class="hj-tfp"><button type="button" class="hj-tfind">비밀번호 찾기 (만든 사람 전용)</button></p>':'')+'</form>';
  document.body.appendChild(d);var f=d.querySelector('form'),inp=d.querySelector('input'),er=d.querySelector('.hj-terr');
  function close(){d.parentNode&&d.parentNode.removeChild(d);b.focus()}
  d.addEventListener('click',function(e){if(e.target===d)close()});d.querySelector('.hj-tx').onclick=close;
  var fb=d.querySelector('.hj-tfind');if(fb)fb.onclick=function(){fb.disabled=true;er.textContent='보내는 중…';
   fetch(FIND,{method:'GET',mode:'no-cors'}).then(function(){er.textContent='선생님 메일함으로 보냈어요. 메일이 안 오면 10분 뒤에 다시 눌러 주세요.'},function(){er.textContent='보내지 못했어요. 인터넷을 확인해 주세요.';fb.disabled=false})};
  d.addEventListener('keydown',function(e){if(e.key==='Escape'){e.stopPropagation();close()}});inp.focus();
  f.addEventListener('submit',function(e){e.preventDefault();var v=inp.value.trim();if(!v)return;
   if(!(window.crypto&&crypto.subtle)){er.textContent='이 화면에서는 켤 수 없어요(인터넷 주소로 열어 주세요).';return}
   sha(v).then(function(h){if(h===TH){try{localStorage.setItem(TK,'1')}catch(x){}location.reload()}else{er.textContent='비밀번호가 맞지 않아요.';inp.select()}})})});
 /* 주소 끝 #pwfind(개인 업무방 링크)면 창을 저절로 엶 — 비밀번호 찾기 단추는 이때만 보임 */
 if(!isT&&FIND&&/(^|[#&])pwfind\b/.test(location.hash))setTimeout(function(){b.click()},300)})();
var dds=[].slice.call(top.querySelectorAll('.hj-ddb')),mb=top.querySelector('.hj-mbtn');
/* 펼친 메뉴가 화면 밖으로 나가면 안으로 당김(2026-12-17 선생님: '업무 하위 메뉴가 창 밖으로 나온다') */
function setDD(b,o){b.setAttribute('aria-expanded',o?'true':'false');var m=document.getElementById(b.getAttribute('aria-controls'));m.hidden=!o;m.style.translate='';
 if(o&&!top.classList.contains('open')){var r=m.getBoundingClientRect(),W=document.documentElement.clientWidth,d=r.right>W-12?W-12-r.right:r.left<12?12-r.left:0;if(d)m.style.translate=Math.round(d)+'px 0'}}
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

/* 외톨이 낱말 막기(2026-12-12 선생님: '외톨이 단어나 중간에 끊어진 문장 없도록'):
   글이 두 줄 넘게 꺾였는데 마지막 줄에 한두 글자(낱말 하나)만 남으면 바로 앞 빈칸을 붙는 빈칸(U+00A0)으로 바꿔
   앞 낱말과 함께 다음 줄로 넘김. 넘쳐서 밖으로 삐져나오면 되돌림. 단추·입력 칸·이름표(label) 안 글은 앱이 글자를 읽을 수 있어 건드리지 않음. */
(function(){if(window.__hjOrph)return;window.__hjOrph=1;
var SEL='h1,h2,h3,h4,p,li,dd,dt,small,figcaption,blockquote,td,th,.nm,.sub,.desc,.hj-mt';
var NO='button,label,option,select,textarea,input,a[role=button],[contenteditable],svg,code,pre,script,style,.hj-ei-t,.hj-nob';
function lastWord(e){var tw=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),n,list=[];while(n=tw.nextNode())if(n.data.trim())list.push(n);
 for(var i=list.length-1;i>=0;i--){var d=list[i].data.replace(/\s+$/,''),k=d.lastIndexOf(' ');if(k>=0)return {n:list[i],k:k,w:d.slice(k+1)};if(d.trim().length>4)return null}return null}
function fix(e){if(e.closest(NO))return;var t=e.textContent;if(t.length<8||t.length>1200||e.__hjT===t)return;e.__hjT=t;
 var cs=getComputedStyle(e);if(cs.whiteSpace.indexOf('nowrap')===0||cs.display==='none')return;
 var lw=lastWord(e);if(!lw)return;var core=lw.w.replace(/[\s.,!?·…)\]’”"'~:;]/g,'');if(!core||core.length>2)return;
 var r=document.createRange();r.setStart(lw.n,lw.k+1);r.setEnd(lw.n,lw.n.data.replace(/\s+$/,'').length);var a=r.getClientRects();if(!a.length)return;
 var r0=document.createRange();r0.selectNodeContents(e);var all=r0.getClientRects();if(all.length<2)return;
 var top0=all[0].top,lt=a[a.length-1].top,h=a[0].height||10;if(Math.abs(lt-top0)<h*.5)return;           // 한 줄이면 그대로
 var bf=document.createRange();bf.setStart(lw.n,lw.k);bf.setEnd(lw.n,lw.k+1);var b=bf.getClientRects()[0];
 if(b&&Math.abs(b.top-lt)<h*.5)return;                                                                     // 앞 낱말도 같은 줄이면 외톨이 아님
 var sw=e.scrollWidth,d=lw.n.data;lw.n.data=d.slice(0,lw.k)+' '+d.slice(lw.k+1);e.__hjT=e.textContent;
 if(e.scrollWidth>Math.max(sw,e.clientWidth)+1){lw.n.data=d;e.__hjT=e.textContent}}
function run(){var L=document.querySelectorAll(SEL),n=0;for(var i=0;i<L.length&&n<2500;i++){var e=L[i];if(!e.offsetParent)continue;n++;try{fix(e)}catch(x){}}}
var tm=0;function later(ms){clearTimeout(tm);tm=setTimeout(run,ms||250)}
function go(){run();(document.fonts&&document.fonts.ready||Promise.resolve()).then(function(){later(60)});
 addEventListener('resize',function(){document.querySelectorAll(SEL).forEach(function(e){e.__hjT=0});later(300)});
 try{new MutationObserver(function(){later(400)}).observe(document.body,{childList:true,subtree:true,characterData:true})}catch(x){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();

/* 항목이 적은 묶음을 두 개씩 나란히(2026-12-12): main 바로 아래 [h2 (+p.gsub) + .grid] 짝을 찾아, 항목 4개 이하인 짝이 둘 이상 이어지면 .hj-grps로 묶음 */
(function(){var m=document.querySelector('main');if(!m||document.querySelector('.hj-grps'))return;
 var kids=[].slice.call(m.children),pairs=[],i;
 for(i=0;i<kids.length;i++){var h=kids[i];if(!/^H2$/.test(h.tagName)||h.classList.contains('u-toggle'))continue;var j=i+1,g=kids[j];if(g&&g.matches&&g.matches('p.gsub')){j++;g=kids[j]}
  if(g&&g.classList&&g.classList.contains('grid')&&!g.classList.contains('hj-gold')&&getComputedStyle(g).display!=='none')pairs.push({i:i,end:j,h:h,g:g,n:g.children.length})}
 var runs=[],cur=[];pairs.forEach(function(p,k){var prev=cur[cur.length-1],adj=prev&&kids.indexOf(p.h)===prev.end+1;
  if(p.n<=4&&(!prev||adj))cur.push(p);else{if(cur.length>1)runs.push(cur);cur=p.n<=4?[p]:[]}});if(cur.length>1)runs.push(cur);
 runs.forEach(function(run){var box=document.createElement('div');box.className='hj-grps';run[0].h.parentNode.insertBefore(box,run[0].h);
  run.forEach(function(p){var s=document.createElement('section');s.className='hj-grp';for(var k=p.i;k<=p.end;k++)s.appendChild(kids[k]);box.appendChild(s)})})})();
/* 선생님 칸이 빠져 빈 묶음이 되면 그 제목도 숨김 */
(function(){function go(){document.querySelectorAll('main h2').forEach(function(h){var g=h.nextElementSibling;if(g&&/\bgrid\b/.test(g.className)&&!g.children.length)h.style.display='none'})}
if(document.readyState!=='loading')go();else document.addEventListener('DOMContentLoaded',go);setTimeout(go,0)})();
/* 학년만 늘어선 메뉴(2026-12-12 선생님: 큰 숫자 옆 '학년'만 어색) → 학년 카드 판 */
(function(){function go(){document.querySelectorAll('main .grid:not(.six):not(.hj-gold):not(.hm1):not(.hm2):not(.hm5):not(.hj-grades)').forEach(function(g){
 var cs=[].filter.call(g.children,function(c){return c.matches('a.card,div.card')&&!c.classList.contains('hj-tonly')});if(cs.length<3)return;
 if(!cs.every(function(c){var n=c.querySelector('.nm'),t=n?n.textContent.trim():'';return /^\d학년$/.test(t)||(t==='학년'&&c.querySelector('.hj-gn'))}))return;
 g.classList.add('hj-grades');cs.forEach(function(c){var n=c.querySelector('.nm'),gn=c.querySelector('.hj-gn');if(n&&n.textContent.trim()==='학년'&&gn)n.textContent=gn.textContent+'학년';var m=c.querySelector('small');if(m&&!c.querySelector('.hj-mt')){var t=document.createElement('span');t.className='hj-mt';t.textContent=m.textContent.replace(/ · /g,'\u00a0· ');n.after(t)}})})}
if(document.readyState!=='loading')go();else document.addEventListener('DOMContentLoaded',go);setTimeout(go,0);addEventListener('load',go)})();
/* 묶음 설명을 제목 옆으로(2026-12-12 선생님): h2 바로 뒤 p.gsub를 h2 안 오른쪽 글로 — 자리가 모자라면 h2가 줄을 바꿔 아래로 */
(function(){document.querySelectorAll('main h2').forEach(function(h){var p=h.nextElementSibling;if(!p||!p.matches('p.gsub')||h.querySelector('.hj-hd'))return;
 var s=document.createElement('span');s.className='hj-hd';s.innerHTML=p.innerHTML;h.appendChild(s);p.remove()})})();
/* 설명 글은 문장 사이에서만 줄바꿈(2026-12-12 선생님: 중간에 끊어지지 않게) — 문장마다 span.hj-sen(inline-block), 한 줄보다 긴 문장만 안에서 줄을 바꿈 */
(function(){var END=/([가-힣)」』"”'’]\.|[!?])(\s+)/g;
function go(el){if(el.dataset.sen||el.querySelector('input,button,select,textarea,.card,.hj-sen'))return;el.dataset.sen='1';
 var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT),n,cuts=[];
 while(n=w.nextNode()){if(n.nodeType===1){if(n.tagName==='BR')cuts.push({br:n});continue}var m;END.lastIndex=0;while(m=END.exec(n.nodeValue))cuts.push({node:n,end:m.index+m[1].length,off:m.index+m[0].length})}
 if(!cuts.length)return;var pts=[{start:true}].concat(cuts);
 for(var i=pts.length-1;i>=0;i--){var r=document.createRange();
  if(i===0)r.setStart(el,0);else if(pts[i].br)r.setStartAfter(pts[i].br);else r.setStart(pts[i].node,pts[i].off);
  if(i===pts.length-1)r.setEnd(el,el.childNodes.length);else if(pts[i+1].br)r.setEndBefore(pts[i+1].br);else r.setEnd(pts[i+1].node,pts[i+1].end);
  if(!r.toString().trim())continue;var s=document.createElement('span');s.className='hj-sen';s.appendChild(r.extractContents());r.insertNode(s)}}
function run(){document.querySelectorAll('main .hj-hero .sub,main .hj-hd,main p:not(.hjfoot p)').forEach(function(e){if(e.closest('.card,.room,.hjfoot,.hj-gold,.today-strip'))return;go(e)})}
if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run)})();
/* 꼬리말 '만든 사람' 줄 숨김 표시 */
(function(){document.querySelectorAll('main>.hjfoot>p').forEach(function(p){if(/^\s*만든 사람/.test(p.textContent))p.classList.add('hj-made')})})();
/* 묶음 제목 옆 '사용법 영상' 단추: 누르면 영상 목록 → 고르면 이 화면에서 재생 (2026-12-14) */
(function(){var bs=document.querySelectorAll('button.hj-vid');if(!bs.length)return;
var pop=null,dlg=null,last=null;
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function close(){if(pop){pop.remove();pop=null;if(last)last.setAttribute('aria-expanded','false')}}
function play(v){close();if(dlg)dlg.remove();dlg=document.createElement('div');dlg.className='hj-vdlg';dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');dlg.setAttribute('aria-label',v[1]);
 dlg.innerHTML='<div class="hj-vbox"><div class="hj-vhd"><b>'+esc(v[1])+'</b><button type="button" class="hj-vx" aria-label="닫기">✕</button></div><div class="hj-vfr"><iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(v[0])+'?autoplay=1&rel=0" title="'+esc(v[1])+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><div class="hj-vft"><a href="https://www.youtube.com/watch?v='+encodeURIComponent(v[0])+'" target="_blank" rel="noopener">유튜브에서 보기</a></div></div>';
 document.body.appendChild(dlg);var x=dlg.querySelector('.hj-vx');x.focus();
 function shut(){dlg.remove();dlg=null;document.removeEventListener('keydown',k);if(last)last.focus()}
 function k(e){if(e.key==='Escape')shut()}
 x.onclick=shut;dlg.addEventListener('click',function(e){if(e.target===dlg)shut()});document.addEventListener('keydown',k)}
bs.forEach(function(b){b.setAttribute('aria-expanded','false');b.addEventListener('click',function(e){e.stopPropagation();var was=pop&&last===b;close();if(was)return;last=b;
 var L;try{L=JSON.parse(b.dataset.v)}catch(_){return}
 pop=document.createElement('div');pop.className='hj-vpop';pop.setAttribute('role','menu');
 pop.innerHTML='<p class="hj-vph">'+esc(b.dataset.n)+' 사용법 영상</p>'+L.map(function(v,i){return '<button type="button" role="menuitem" data-i="'+i+'"><span class="hj-vpt">'+esc(v[1])+'</span>'+(v[2]?'<span class="hj-vpl">'+esc(v[2])+'</span>':'')+'</button>'}).join('');
 document.body.appendChild(pop);b.setAttribute('aria-expanded','true');
 var r=b.getBoundingClientRect(),w=Math.min(400,window.innerWidth-24);pop.style.width=w+'px';
 var left=Math.max(12,Math.min(r.left,window.innerWidth-12-w));pop.style.left=(left+window.scrollX)+'px';pop.style.top=(r.bottom+window.scrollY+6)+'px';
 pop.addEventListener('click',function(ev){var t=ev.target.closest('button[data-i]');if(t)play(L[+t.dataset.i]);ev.stopPropagation()});
 var f=pop.querySelector('button');if(f&&e.detail===0)f.focus()})});
document.addEventListener('click',close);document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pop){close();if(last)last.focus()}})})();

/* 첫 화면 '오늘의 업무'(2026-12-16 선생님: 오늘의 교실 산책과 학년별 수업 사이에) — 우리 반 교실·업무 쪽이 이 기기에 남긴 기록(localStorage hj-class-v1)을 읽어 보여 줌.
   시트·캘린더는 여기서 새로 받지 않음(업무 쪽·우리 반 교실을 열면 새로 읽음). 연결한 것도 적은 할 일도 없으면 보이지 않음. 선생님 모드에서만(hj-tonly). */
/* ✕(2026-12-16 선생님 요청: 구글 캘린더는 개인 일정이 있을 수 있어) — 캘린더 일정은 cal.hide, 시트·PDF 일정은 work.hideS에 넣어 이 사이트에서만 숨기고(원본은 그대로),
   내가 적은 할 일(work.my)은 지움. 바로 앞 하나는 '되돌리기'. 우리 반 교실·업무 쪽(app.js)과 같은 열쇠 — 드라이브 저장은 업무 쪽을 열 때 올라감. */
(function(){var el=document.getElementById('hjTwork');if(!el)return;var ED={},NB=0;
 /* 인증키가 없으면 나이스가 한 번에 5개만 줘서 5개가 넘는 기간은 반으로 나눠 다시 읽음(app.js neisGet과 같음) */
 function nload(NS,src){function P2(n){return(n<10?'0':'')+n}function F(d){return d.getFullYear()+P2(d.getMonth()+1)+P2(d.getDate())}
  function raw(a,b){var q='Type=json&pIndex=1&pSize='+(NS.key?1000:5)+(NS.key?'&KEY='+encodeURIComponent(NS.key):'')+'&ATPT_OFCDC_SC_CODE='+encodeURIComponent(NS.office)+'&SD_SCHUL_CODE='+encodeURIComponent(NS.school)+'&AA_FROM_YMD='+F(a)+'&AA_TO_YMD='+F(b);
   return fetch('https://open.neis.go.kr/hub/SchoolSchedule?'+q).then(function(r){return r.json()}).then(function(j){if(j.RESULT){if(/INFO-200/.test(j.RESULT.CODE||''))return{n:0,rows:[]};throw 0}
    var S=j.SchoolSchedule||[];return{n:+(((S[0]||{}).head||[{}])[0].list_total_count)||0,rows:(S[1]&&S[1].row)||[]}})}
  function get(a,b){return raw(a,b).then(function(r){var days=Math.round((b-a)/864e5);if(r.n<=r.rows.length||days<1)return r.rows;var m=new Date(a);m.setDate(m.getDate()+Math.floor(days/2));var m2=new Date(m);m2.setDate(m2.getDate()+1);
   return Promise.all([get(a,m),get(m2,b)]).then(function(x){return x[0].concat(x[1])})})}
  var a=new Date();a.setDate(a.getDate()-14);var b=new Date();b.setDate(b.getDate()+75);
  get(a,b).then(function(rows){var L=rows.filter(function(r){return r.EVENT_NM&&r.AA_YMD&&!/토요휴업일/.test(r.EVENT_NM)}).map(function(r){var w=String(r.AA_YMD);return{d:w.slice(0,4)+'-'+w.slice(4,6)+'-'+w.slice(6,8),t:String(r.EVENT_NM).trim()}}).sort(function(x,y){return x.d<y.d?-1:x.d>y.d?1:0});
   var out=[],last={};L.forEach(function(x){var p=last[x.t];if(p&&(p.e||p.d)===x.d)return;if(p&&(new Date(x.d+'T00:00')-new Date((p.e||p.d)+'T00:00'))/864e5<=3)p.e=x.d;else{var o={d:x.d,t:x.t};out.push(o);last[x.t]=o}});
   var D2=JSON.parse(localStorage.getItem('hj-class-v1')||'null');if(!D2||!D2.work)return;var n2=D2.neis||{};if(n2.office+'/'+n2.school!==src)return;
   if(!D2.work.neis||typeof D2.work.neis!=='object')D2.work.neis={};D2.work.neis.cache={at:Date.now(),src:src,items:out};localStorage.setItem('hj-class-v1',JSON.stringify(D2));run()}).catch(function(){})}
 function run(){var D;try{D=JSON.parse(localStorage.getItem('hj-class-v1')||'null')}catch(e){}
 var W=D&&D.work,WK='work/ind'+'ex.html';if(!W){el.hidden=true;return}
 function SV(){try{localStorage.setItem('hj-class-v1',JSON.stringify(D))}catch(e){}}
 var HS=W.hideS&&typeof W.hideS==='object'?W.hideS:{};function SK(x){return(x.src==='pdf'?'p':x.src==='neis'?'n':'s')+'|'+x.d+'|'+x.t}
 function E(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function P(n){return(n<10?'0':'')+n}function K(d){return d.getFullYear()+'-'+P(d.getMonth()+1)+'-'+P(d.getDate())}
 var sh=(W.sheets||[]).slice();if(W.url&&W.cache)sh.unshift({url:W.url,on:true,cache:W.cache,name:'학교 일정'});
 var many=sh.length>1,all=[],at=0;
 sh.forEach(function(x){var c=x.cache;if(x.on===false||!c||c.src!==x.url||!c.items)return;at=Math.max(at,c.at||0);c.items.forEach(function(y){var o=Object.assign({},y);if(many)o.sn=x.name||'시트';o.hk='s:'+SK(o);if(!HS[SK(o)])all.push(o)})});
 (W.pdf||[]).forEach(function(x){var o=Object.assign({src:'pdf'},x);o.hk='s:'+SK(o);if(!HS[SK(o)])all.push(o)});
 /* 나이스 학사 일정(2026-12-17) — 업무 쪽(app.js loadNeis)과 같은 자료, 여기서도 6시간 지났으면 새로 읽음 */
 var NS=D.neis||{},nsrc=NS.office&&NS.school?NS.office+'/'+NS.school:'',N=W.neis||{},nOn=!!nsrc&&!N.off;
 if(nOn&&N.cache&&N.cache.src===nsrc){at=Math.max(at,N.cache.at||0);(N.cache.items||[]).forEach(function(x){var o=Object.assign({src:'neis'},x);o.hk='s:'+SK(o);if(!HS[SK(o)])all.push(o)})}
 if(nOn&&!NB&&!(N.cache&&N.cache.src===nsrc&&Date.now()-(N.cache.at||0)<6*36e5)){NB=1;nload(NS,nsrc)}
 var C=W.cal,cal=C&&C.on&&C.cache&&C.cache.items;
 if(cal){var nm={},pr={},ow={},hide=C.hide||{},ed=C.edit||{};(C.list||[]).forEach(function(x){if(x.on){nm[x.id]=x.primary?'내 캘린더':x.task?(x.name&&!/^(내 할 일 목록|My Tasks)$/.test(x.name)?'할 일 · '+x.name:'할 일'):x.name}pr[x.id]=x.primary||!!x.task;ow[x.id]=!!(x.own||x.primary||x.task)});at=Math.max(at,C.cache.at||0);
  cal.forEach(function(x){var k=x.cid+'|'+(x.eid||x.d+'|'+x.t);if(!(x.cid in nm)||hide[k])return;var o=Object.assign({},x,{cn:nm[x.cid],pri:!!pr[x.cid],own:!!(ow[x.cid]&&x.eid),hk:(ow[x.cid]&&x.eid?'g:':'c:')+k}),e=ed[k];
   if(e){if(e.t)o.t=e.t;if(e.tm!==undefined)o.tm=e.tm}all.push(o)})}
 var my=W.my||[],linked=sh.length||(W.pdf||[]).length||(C&&C.on)||nOn;if(!linked&&!my.length){el.hidden=true;return}
 var kw=String(W.kw||'').split(/[,\n]/).map(function(x){return x.trim()}).filter(Boolean);
 function mine(x){if(x.src==='cal'&&x.pri)return true;return kw.length&&kw.some(function(k){return String(x.t||'').indexOf(k)>=0})}
 function on(day){return all.filter(function(x){return x.d===day||(x.e&&x.d<=day&&day<=x.e)}).sort(function(a,b){var p=a.tm||'99',q=b.tm||'99';return p<q?-1:p>q?1:0})}
 var now=new Date(),today=K(now),L=on(today),M=L.filter(mine),S=L.filter(function(x){return!mine(x)}),myT=my.filter(function(x){return x.d===today});
 var DAYS='일월화수목금토';
 function XB(k,lab){return '<button class="tw-del" type="button" data-tx="'+E(k)+'" aria-label="'+E(lab)+'" title="'+E(lab)+'">✕</button>'}
 function HB(x){return XB(x.hk,x.own?'구글 '+(x.task?'할 일':'캘린더')+'에서 지우기':x.src==='cal'?'이 사이트에서만 숨기기 (구글 '+(x.task?'할 일':'캘린더')+'은 그대로)':'이 사이트에서만 숨기기 (시트는 그대로)')}
 function li(x){var tag=x.src==='cal'?'<span class="tw-tg cal'+(x.task?' tk':'')+'">'+E(x.cn||'캘린더')+'</span>':x.sn?'<span class="tw-tg">'+E(x.sn)+'</span>':x.src==='pdf'?'<span class="tw-tg">PDF</span>':x.src==='neis'?'<span class="tw-tg nis">나이스</span>':'';
  var tm=x.tm?x.tm:x.e?'~'+(+x.e.slice(5,7))+'/'+(+x.e.slice(8)):'';return '<li'+(x.ok?' class="tw-ok"':'')+'><span class="tw-t">'+E(tm)+'</span><span class="tw-x">'+E(x.t)+'</span>'+tag+HB(x)+'</li>'}
 function ul(a,empty,n){n=n||4;if(!a.length)return '<p class="tw-e">'+empty+'</p>';return '<ul>'+a.slice(0,n).join('')+'</ul>'+(a.length>n?'<a class="tw-more" href="'+WK+'">'+(a.length-n)+'개 더 보기</a>':'')}
 var mineL=myT.map(function(z){return '<li class="'+(z.ok?'tw-ok':'')+'"><span class="tw-k" aria-label="'+(z.ok?'한 일':'할 일')+'">'+(z.ok?'✓':'')+'</span><span class="tw-x">'+E(z.t)+'</span>'+XB('m:'+my.indexOf(z),'할 일 지우기')+'</li>'}).concat(M.map(li));
 var up=[],upO=[];for(var i=1;i<=7;i++){var y=new Date(now);y.setDate(y.getDate()+i);var k=K(y),md=(y.getMonth()+1)+'/'+y.getDate();
  /* 내 일정(캘린더·할 일·내 낱말)을 먼저, 학교 일정은 그 뒤(2026-12-16: 시트 일정에 묻혀 할 일이 안 보임) */
  on(k).forEach(function(x){if(x.e&&x.d!==k)return;if(x.src==='cal'&&x.ok)return;var tg=x.src==='cal'?'<span class="tw-tg cal'+(x.task?' tk':'')+'">'+E(x.cn||'캘린더')+'</span>':'';
   (mine(x)?up:upO).push('<li><span class="tw-t">'+md+'</span><span class="tw-x">'+E(x.t)+'</span>'+tg+HB(x)+'</li>')});
  my.forEach(function(z,j){if(z.d===k&&!z.ok)up.push('<li><span class="tw-t">'+md+'</span><span class="tw-x">'+E(z.t)+'</span><span class="tw-tg me">할 일</span>'+XB('m:'+j,'할 일 지우기')+'</li>')})}
 up=up.concat(upO);
 var st='';if(linked&&at){var d=new Date(at),old=Date.now()-at>36e5*12;st=(d.toDateString()===now.toDateString()?'':(d.getMonth()+1)+'/'+d.getDate()+' ')+d.getHours()+':'+P(d.getMinutes())+'에 불러온 일정'+(old?' · 업무 쪽을 열면 새로 불러와요':'')}
 else if(linked)st='업무 쪽을 열면 일정을 불러와요';
 if(C&&C.on&&!(C.cache&&C.cache.at))st=(at?st+' · ':'')+'구글 캘린더 일정은 업무 쪽에서 ⟳ 새로 읽기를 누르면 보여요';
 function EB(c){return '<button class="tw-edit" type="button" data-ed="'+c+'" aria-pressed="'+(ED[c]?'true':'false')+'">'+(ED[c]?'완료':'편집')+'</button>'}
 el.innerHTML='<div class="tw-h"><h2 class="tw-ttl">오늘의 업무</h2><span class="tw-d">'+(now.getMonth()+1)+'월 '+now.getDate()+'일 '+DAYS[now.getDay()]+'요일</span>'+(st?'<span class="tw-st">'+E(st)+'</span>':'')+'<a class="tw-all" href="'+WK+'">업무 쪽 열기 ›</a></div>'
  +'<div class="tw-g"><div class="tw-c'+(ED.me?' tw-ed':'')+'"><h3>내 업무 <small>'+mineL.length+'</small>'+EB('me')+'</h3>'+ul(mineL,'오늘 적은 할 일이 없어요')+'</div>'
  +'<div class="tw-c'+(ED.sc?' tw-ed':'')+'"><h3>학교 업무 <small>'+S.length+'</small>'+EB('sc')+'</h3>'+ul(S.map(li),linked?'오늘은 학교 일정이 없어요':'시트·캘린더를 아직 연결하지 않았어요')+'</div>'
  +'<div class="tw-c'+(ED.up?' tw-ed':'')+'"><h3>다가오는 일 <small>'+'7일'+'</small>'+EB('up')+'</h3>'+ul(up,'7일 안에 적힌 일이 없어요')+'</div></div>';
 el.hidden=false;
 el.querySelectorAll('[data-tx]').forEach(function(b){b.onclick=function(){var v=b.getAttribute('data-tx'),t=v.charAt(0),k=v.slice(2),nm=(b.parentNode.querySelector('.tw-x')||{}).textContent||'';
  if(t==='m'){var i=+k;if(!W.my||!W.my[i])return;W.my.splice(i,1)}
  else if(t==='g'){gdel(k,nm);return}
  else if(t==='c'){if(!C.hide||typeof C.hide!=='object')C.hide={};C.hide[k]=1}
  else{if(!W.hideS||typeof W.hideS!=='object')W.hideS={};W.hideS[k]=1}
  SV();run();var nb=el.querySelector('.tw-ed .tw-edit');if(nb)nb.focus()}});
 /* 내 캘린더·할 일 지우기(2026-12-17 선생님 요청): 이 탭에 구글 허락이 살아 있으면 확인 뒤 바로 지우고, 아니면 업무 쪽(#cdel=)에서 지움 — 구글 로그인 창은 업무 쪽에 있음 */
 function gdel(k,nm){var it=null;(C.cache.items||[]).forEach(function(x){if(x.cid+'|'+(x.eid||x.d+'|'+x.t)===k)it=x});if(!it)return;var g=it.task?'구글 할 일':'구글 캘린더',tk=null;
  try{tk=JSON.parse(sessionStorage.getItem('hj-class-ctok')||'null')}catch(e){}
  if(!tk||!(tk.exp>Date.now())||!(it.task?tk.tw:tk.cw)){if(confirm(g+'에서 지우려면 업무 쪽에서 구글 로그인을 해야 해요.\n업무 쪽을 열어 지울까요?'))location.href=WK+'#cdel='+encodeURIComponent(k);return}
  var lc=nm.charCodeAt(nm.length-1)-44032,jo=lc>=0&&lc<11172&&lc%28?'을':'를';if(!confirm("'"+nm+"'"+jo+' '+g+'에서 지울까요?\n휴대폰·다른 컴퓨터에서도 사라지고 되돌릴 수 없어요.'))return;
  var u=it.task?'https://tasks.googleapis.com/tasks/v1/lists/'+encodeURIComponent(it.cid.slice(3))+'/tasks/'+encodeURIComponent(it.eid):'https://www.googleapis.com/calendar/v3/calendars/'+encodeURIComponent(it.cid)+'/events/'+encodeURIComponent(it.eid);
  fetch(u,{method:'DELETE',headers:{Authorization:'Bearer '+tk.tok}}).then(function(r){if(!(r.ok||r.status===404||r.status===410))throw r.status;
   var D2=JSON.parse(localStorage.getItem('hj-class-v1')||'null'),Q=D2&&D2.work&&D2.work.cal;if(Q&&Q.cache){Q.cache.items=(Q.cache.items||[]).filter(function(x){return x.cid+'|'+(x.eid||x.d+'|'+x.t)!==k});localStorage.setItem('hj-class-v1',JSON.stringify(D2))}run()})
  .catch(function(s){alert('지우지 못했어요'+(s?' ('+s+')':'')+'. 업무 쪽에서 다시 해 주세요.')})}
 el.querySelectorAll('[data-ed]').forEach(function(b){b.onclick=function(){var c=b.getAttribute('data-ed');ED[c]=!ED[c];run();var nb=el.querySelector('[data-ed="'+c+'"]');if(nb)nb.focus()}})}
 run();
 /* 업무 쪽·우리 반 교실(다른 탭)에서 바꾸면 이 쪽도 맞춤 */
 window.addEventListener('storage',function(e){if(e.key==='hj-class-v1')run()})})();

/* hj-watch · 교실 화면 모니터 연결(2026-12-17 선생님 요청). 주소에 ?room=이 있거나 이 기기에서 수업에 참여한 적이 있을 때만 작은 연결 단추가 보임.
   선생님 모드(localStorage hj-teacher)인 기기에는 왼쪽 아래 '이 페이지로 학생 부르기' 단추: 지금 페이지 주소에 ?room=방코드를 붙인 학생용 주소·QR·교사 화면
   (2026-12-17 선생님: '학생 부르기 단추가 꼬리말 선생님 메뉴를 가린다' → 꼬리말이 화면에 들어오면 그 위로, 과학 수업의 왼쪽 아래 도구 단추가 있으면 그 위로 올라감) */
(function(){if(window.__hjWatch)return;window.__hjWatch=1;
var MON='https://class-screen-monitor.onrender.com';
var s=document.createElement('script');s.src=MON+'/watch.js';s.async=true;(document.body||document.documentElement).appendChild(s);
var tm=false;try{tm=localStorage.getItem('hj-teacher')==='1'}catch(e){}
if(!tm||window.top!==window.self)return;
function go(){if(document.getElementById('hj-call'))return;
 var host=document.createElement('div');host.id='hj-call';host.style.cssText='position:fixed;right:12px;bottom:12px;z-index:2147483646;transition:bottom .18s ease-out';
 var R=host.attachShadow({mode:'open'});
 R.innerHTML='<style>*{box-sizing:border-box;font-family:Pretendard,"Malgun Gothic","Apple SD Gothic Neo",sans-serif}'+
 '.b{display:flex;align-items:center;gap:6px;height:40px;padding:0 14px 0 11px;border:0;border-radius:10px;background:#0F1C33;color:#fff;font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 4px 14px rgba(15,28,51,.28);opacity:.88}'+
 '.b:hover{opacity:1}.b svg{width:18px;height:18px}'+
 '.p{position:absolute;left:0;bottom:50px;width:340px;max-width:calc(100vw - 24px);background:#fff;color:#141A26;border:1px solid #E3E0D8;border-radius:12px;padding:14px;box-shadow:0 12px 32px rgba(15,28,51,.22);display:none;font-size:14px;line-height:1.5}'+
 '.p.on{display:block}.h{display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:15px;margin-bottom:8px}'+
 '.x{border:0;background:none;font-size:20px;line-height:1;cursor:pointer;color:#4B5465;padding:2px 6px}'+
 'label{display:block;font-size:13px;color:#4B5465;margin:8px 0 4px}'+
 'input{width:100%;height:38px;border:1px solid #D5D1C7;border-radius:8px;padding:0 10px;font-size:14px;color:#141A26;background:#fff}'+
 '.r{display:flex;gap:6px}.r input{flex:1;min-width:0}'+
 '.c{height:38px;padding:0 12px;border:0;border-radius:8px;background:#0F1C33;color:#fff;font-weight:700;cursor:pointer;white-space:nowrap}'+
 '.l{display:flex;gap:14px;flex-wrap:wrap;margin-top:10px}.l a{color:#24609F;font-weight:700;text-decoration:none}.l a:hover{text-decoration:underline}'+
 '.n{font-size:12.5px;color:#4B5465;margin-top:8px}@media print{:host{display:none}}'+
 '@media (prefers-color-scheme:dark){.b{background:#22314F;box-shadow:0 0 0 1px rgba(255,255,255,.16),0 4px 14px rgba(0,0,0,.4)}}'+
 '@media (max-width:600px){.b{width:40px;padding:0;justify-content:center}.b .t{display:none}}'+
 '@media (prefers-reduced-motion:reduce){:host{transition:none!important}}</style>'+
 '<div class="p" role="dialog" aria-label="이 페이지로 학생 부르기"><div class="h">이 페이지로 학생 부르기<button class="x" aria-label="닫기">×</button></div>'+
 '<label for="rc">방 코드 (교사 화면에서 연 방)</label><input id="rc" autocomplete="off" placeholder="예: hong32">'+
 '<label for="lk">학생용 주소</label><div class="r"><input id="lk" readonly><button class="c" id="cp">복사</button></div>'+
 '<div class="l"><a id="qr" target="_blank" rel="noopener">QR 크게 보기</a><a id="tc" href="'+MON+'/teacher" target="_blank" rel="noopener">교사 화면 열기</a></div>'+
 '<p class="n">이 단추는 선생님 모드인 기기에서만 보여요. 학생은 이 주소로 들어오면 메인 화면을 거치지 않고 이 페이지에서 바로 참여해요.</p></div>'+
 '<button class="b" title="이 페이지로 학생 부르기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg><span class="t">학생 부르기</span></button>';
 var P=R.querySelector('.p'),rc=R.getElementById('rc'),lk=R.getElementById('lk'),qr=R.getElementById('qr');
 var i=location.pathname.indexOf('/hong_teacher/'),root=location.origin+(i>=0?location.pathname.slice(0,i+13):'')+'/';
 try{rc.value=localStorage.getItem('hj-watch-room')||''}catch(e){}
 function upd(){var c=rc.value.trim();try{localStorage.setItem('hj-watch-room',c)}catch(e){}
  if(!c){lk.value='방 코드를 먼저 적어 주세요';qr.removeAttribute('href');return}
  var u=new URL(location.href);u.searchParams.set('room',c);lk.value=u.toString();qr.href=root+'qr/index.html?u='+encodeURIComponent(u.toString())}
 rc.addEventListener('input',upd);upd();
 R.querySelector('.b').onclick=function(){P.classList.toggle('on');if(P.classList.contains('on')){upd();(rc.value?lk:rc).focus()}};
 R.querySelector('.x').onclick=function(){P.classList.remove('on')};
 R.getElementById('cp').onclick=function(){if(!rc.value.trim())return rc.focus();var b=this;function ok(){b.textContent='복사됨';setTimeout(function(){b.textContent='복사'},1500)}
  if(navigator.clipboard)navigator.clipboard.writeText(lk.value).then(ok,function(){lk.select();document.execCommand('copy');ok()});else{lk.select();document.execCommand('copy');ok()}};
 document.addEventListener('keydown',function(e){if(e.key==='Escape')P.classList.remove('on')});
 document.body.appendChild(host);
 /* 언제나 화면 맨 아래, 오른쪽 먼저(2026-12-26 선생님 요청) — 거기에 누를 단추가 있으면 왼쪽 아래, 그다음 그 단추 바로 위 */
 function lift(){lift.q=0;var h=innerHeight,y=12,yl=12;
  if(window.__hjFt)window.__hjFt();   /* 꼬리말 위로 올라가지 않고 언제나 맨 아래 — 겹치면 꼬리말이 자리를 비움(foot.js, 2026-12-25) */
  document.querySelectorAll('.hj-sctools').forEach(function(t){var c=getComputedStyle(t);if(c.position!=='fixed'||c.display==='none')return;var r=t.getBoundingClientRect();if(r.height&&r.left<150&&r.bottom>h-120)yl=Math.max(yl,h-r.top+10)});
  /* 2026-12-25: 그 자리 밑에 누를 단추·링크가 있으면 비켜 감(휴대폰 수학 '들어가기' 등) — 왼쪽 아래(과학 수업 도구 위), 그 단추 바로 위 차례로 빈 곳을 찾고, 없으면 그대로 */
  yl=Math.min(yl,h-120);var hw=host.offsetWidth||40,hh=host.offsetHeight||40,W=document.documentElement.clientWidth;
  function hitAt(x0,yb){var top=h-yb-hh,hit=null;[[x0-4,top-4],[x0+hw/2,top-4],[x0+hw+4,top-4],[x0-4,top+hh/2],[x0+hw/2,top+hh/2],[x0+hw+4,top+hh/2],[x0-4,top+hh+2],[x0+hw/2,top+hh+2],[x0+hw+4,top+hh+2]].forEach(function(p){if(hit||p[1]<0||p[0]<0||p[0]>W)return;(document.elementsFromPoint(p[0],p[1])||[]).some(function(el){if(el===host||el===document.body||el===document.documentElement)return false;if(el.closest&&el.closest('.hjfoot'))return false;var t=el.closest&&el.closest('button,a[href],input,select,textarea,[role=button],label,.tw-ttl');if(t){hit=t;return true}return false})});return hit}
  var rx=W-12-hw,hit=hitAt(rx,y),side='r';
  if(hit){if(!hitAt(12,yl)){side='l';y=yl}else{var y2=h-hit.getBoundingClientRect().top+8;if(y2<h-120&&!hitAt(rx,y2))y=y2}}
  if(host.dataset.side!==side){host.dataset.side=side;P.style.left=side==='l'?'0':'auto';P.style.right=side==='r'?'0':'auto';if(window.__hjFt)window.__hjFt()}
  host.style.left=side==='l'?'12px':'auto';host.style.right=side==='r'?'12px':'auto';
  host.style.bottom=Math.round(Math.max(12,y))+'px'}
 function q(){if(!lift.q){lift.q=1;requestAnimationFrame(lift)}}
 addEventListener('scroll',q,{passive:true,capture:true});addEventListener('resize',q);if(window.ResizeObserver)new ResizeObserver(q).observe(document.body);setInterval(q,1000);lift()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
/* 학년 쪽 '이 학년 자료 찾기'(2026-12-24 선생님 요청) — 목록은 apply_theme.py gfind()가 .hj-gidx에 넣음 */
(function(){function go(){var w=document.querySelector('.hj-gfind');if(!w)return;var d;try{d=JSON.parse(w.querySelector('.hj-gidx').textContent)}catch(e){return}
 var inp=w.querySelector('input'),r=w.querySelector('.hj-gfr'),dir=w.parentNode.querySelector('.hj-gdir');
 function esc(t){return t.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function run(){var q=inp.value.trim().replace(/\s+/g,' ');if(!q){r.hidden=true;r.innerHTML='';if(dir)dir.hidden=false;return}
  var ws=q.toLowerCase().split(' '),hit=d.filter(function(x){var t=(x[0]+' '+x[2]).toLowerCase();return ws.every(function(k){return t.indexOf(k)>=0})});
  r.innerHTML=hit.length?hit.slice(0,60).map(function(x){return '<a href="'+esc(x[1])+'"><b>'+esc(x[0])+'</b>'+(x[2]?'<small>'+esc(x[2])+'</small>':'')+'</a>'}).join('')+(hit.length>60?'<p class="hj-gfn">'+hit.length+'개 가운데 60개만 보여요. 낱말을 더 적어 보세요.</p>':''):'<p class="hj-gfn">맞는 자료가 없어요. 다른 말로 찾아 보세요.</p>';
  r.hidden=false;if(dir)dir.hidden=true}
 inp.addEventListener('input',run);inp.addEventListener('keydown',function(e){if(e.key==='Escape'){inp.value='';run()}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
