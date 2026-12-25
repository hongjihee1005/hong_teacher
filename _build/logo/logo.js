/* 선생님 로고(2026-12-25): 화면은 위 막대의 '홈' 앞에 작게, 인쇄는 종이 아래 여백에 6.5mm.
   _build/logo/logo.py가 {WEBP}·{MODE}를 채움. MODE: 'c' 덮개를 입힌 수업 자료, 's' 자체 디자인 쪽. 설명은 CLAUDE.md '선생님 로고' */
(function(){
 var D=document,H=D.documentElement,S='{WEBP}',MODE='{MODE}',P=location.pathname;
 if(D.getElementById('hj-lgcss'))return;
 var css='img.hj-lg{display:inline-block!important;width:26px!important;height:26px!important;min-width:0!important;max-width:none!important;flex:none!important;margin:0 7px 0 0!important;padding:0!important;border:0!important;border-radius:50%!important;box-shadow:none!important;background:none!important;vertical-align:middle!important;align-self:center!important;order:-9!important;pointer-events:none}'+
  'img.hj-lgt{display:inline-block!important;width:1.75em!important;height:1.75em!important;min-width:0!important;max-width:none!important;margin:-.5em .4em -.5em 0!important;padding:0!important;border:0!important;border-radius:50%!important;box-shadow:none!important;background:none!important;vertical-align:middle!important;pointer-events:none}'+
  'img.hj-lgp{display:none!important}'+
  '@media (max-width:480px){img.hj-lgt{width:1.45em!important;height:1.45em!important;margin-right:.25em!important}img.hj-lg{width:22px!important;height:22px!important;margin-right:4px!important}}'+
  '@media print{img.hj-lg{display:none!important}img.hj-lgp{display:block!important;position:absolute!important;right:14mm!important;bottom:3.5mm!important;left:auto!important;top:auto!important;width:6.5mm!important;height:6.5mm!important;min-width:0!important;max-width:none!important;margin:0!important;padding:0!important;border:0!important;border-radius:50%!important}.hj-lgw{position:relative!important}.cr-pg>img.hj-lgp{right:auto!important;left:136mm!important;bottom:4mm!important;width:6mm!important;height:6mm!important}}';
 /* 상장·라벨·서명·주소처럼 받는 사람 이름으로 나가는 인쇄물에는 넣지 않음 */
 var NOP=/\/(label|cert|sign|qr|shorturl|work)\//.test(P);
 if(!NOP)css+='@page{@bottom-right{content:url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="6.5mm" height="6.5mm" viewBox="0 0 96 96"><image width="96" height="96" href="'+S+'"/></svg>')+'");vertical-align:middle}}';
 var st=D.createElement('style');st.id='hj-lgcss';st.textContent=css;D.head.appendChild(st);
 function im(c){var i=D.createElement('img');i.className=c;i.src=S;i.alt='';i.setAttribute('aria-hidden','true');return i}
 function bar(){[].forEach.call(D.querySelectorAll('a.hj-nh,a.hj-homemini'),function(a){var p=a.parentNode,f=p.querySelector('img.hj-lg');if(!f)p.insertBefore(im('hj-lg'),p.firstChild);else if(p.firstChild!==f&&f.parentNode===p)p.insertBefore(f,p.firstChild)})}
 /* 종이 여백이 0인 활동지(@page 이름{margin:0} + 종이 안 여백)는 종이 여백 상자가 없어, 인쇄 직전에 그 종이마다 아래 여백 자리에 넣음 */
 function zero(){var Z={},Q=[];function walk(R){[].forEach.call(R,function(r){if(r.type===6){var m=r.style.marginBottom;if(r.selectorText&&m&&parseFloat(m)===0)Z[r.selectorText.trim()]=1}else if(r.style&&r.selectorText){var g=r.style.getPropertyValue('page');if(g)Q.push([r.selectorText,g.trim()])}if(r.cssRules&&r.type!==6)walk(r.cssRules)})}
  [].forEach.call(D.styleSheets,function(x){try{walk(x.cssRules)}catch(e){}});
  Q.forEach(function(q){if(!Z[q[1]])return;var L=[];try{L=D.querySelectorAll(q[0])}catch(e){}[].forEach.call(L,function(e){if(!e.querySelector('img.hj-lgp')){e.classList.add('hj-lgw');e.appendChild(im('hj-lgp'))}})})}
 if(!NOP)addEventListener('beforeprint',zero);
 var RE=/만든\s*사람\s*[:：]?\s*(초등교사\s*)?홍지희|초등교사\s*홍지희/;
 function line(cls,root,one){var w=D.createTreeWalker(root,4),t,L=[];while(t=w.nextNode()){if(!RE.test(t.nodeValue))continue;var e=t.parentElement;if(!e||e.closest('script,style,svg,button,select,textarea,nav,h1,h2,.hj-top,.hj-hero'))continue;var b=e.closest('p,div,footer,small,li,td')||e;if(b.querySelector('img.'+cls))continue;var q=e.getBoundingClientRect();if(q.width<20||q.right<0)continue;L.push(t);if(one)break}
  L.forEach(function(t){t.parentNode.insertBefore(im(cls),t)});return L.length}
 if(MODE==='c'){
  bar();var r=0;new MutationObserver(function(){if(!r)r=requestAnimationFrame(function(){r=0;bar()})}).observe(D.body,{childList:true,subtree:true});
 }else if(!line('hj-lgt',D.body,1)){var r2=0,mo=new MutationObserver(function(){if(!r2)r2=setTimeout(function(){r2=0;if(line('hj-lgt',D.body,1))mo.disconnect()},300)});mo.observe(D.body,{childList:true,subtree:true});
  /* '만든 사람' 줄이 없는 쪽: 목록으로 가는 단추 안에 */
  setTimeout(function(){if(D.querySelector('img.hj-lgt'))return;var A=[].filter.call(D.querySelectorAll('a[href$="index.html"]'),function(a){return a.offsetWidth>30})[0];if(A){A.insertBefore(im('hj-lgt'),A.firstChild);mo.disconnect()}},2500)}
})();
