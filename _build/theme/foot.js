/* 꼬리말은 언제나 화면 맨 아래(2026-12-25 선생님: '화면이 어떻든 설명하는 부분과 만든 사람, 학생 부르기는 언제나 하단에').
   내용이 짧은 쪽에서는 남는 높이만큼 꼬리말 위를 띄우고, '학생 부르기' 단추가 꼬리말 글과 겹치면 꼬리말 아래에 단추 자리를 비움.
   값은 화면에서만(@media screen) — 인쇄 그대로. 자료·메뉴·자체 디자인 쪽이 함께 씀 */
(function(){
 if(window.__hjFt)return;var D=document,H=D.documentElement,busy=0,st;
 function vis(e){return e.offsetParent&&e.getBoundingClientRect().height>4}
 function free(e){for(var p=e.parentElement;p&&p!==D.body&&p!==H;p=p.parentElement){var c=getComputedStyle(p);if(/fixed|absolute/.test(c.position)||/auto|scroll/.test(c.overflowY)||c.overflowY==='hidden'&&p.scrollHeight>p.clientHeight+1)return false}return getComputedStyle(e).position!=='fixed'}
 function css(){if(st)return;st=D.createElement('style');st.textContent='@media screen{html:not(#f1):not(#f2):not(#f3):not(#f4):not(#f5):not(#f6) body .hj-ftm{margin-top:var(--hj-ftm)!important}html:not(#f1):not(#f2):not(#f3):not(#f4):not(#f5):not(#f6) body .hj-ftp{padding-bottom:var(--hj-ftp)!important}body .hj-ftt{translate:0 var(--hj-ftt)}}';D.head.appendChild(st)}
 /* 화면을 꽉 채운 시작 화면(가운데 맞춤) 안의 꼬리말: 짜임은 그대로 두고 보이는 자리만 아래로 */
 function slide(F){if(getComputedStyle(F).position==='fixed')return;var S=null;for(var p=F.parentElement;p&&p!==D.body;p=p.parentElement){var c=getComputedStyle(p);if(/fixed|absolute/.test(c.position)||/auto|scroll|hidden/.test(c.overflowY)){S=p;break}}
  if(!S)return;var t0=F._t||0,r=F.getBoundingClientRect(),s=S.getBoundingClientRect(),g=Math.floor(s.bottom-(r.bottom-t0)-24);
  if(S.scrollHeight>S.clientHeight+1&&!t0||s.bottom<innerHeight-40||s.bottom>innerHeight+2||r.top<s.top)g=0;if(g<16)g=0;
  if(Math.abs(g-t0)>1){css();F._t=g;F.classList.toggle('hj-ftt',g>0);F.style.setProperty('--hj-ftt',g+'px')}}
 function run(){busy=0;if(window.matchMedia&&matchMedia('print').matches)return;
  var F=[].slice.call(D.querySelectorAll('.hjfoot,body>footer,main>footer,.wrap>footer')).filter(vis).pop();
  if(!F)return;if(!free(F))return slide(F);if(getComputedStyle(D.body).overflowY==='hidden')return;
  css();
  var m0=F._m||0,p0=F._p||0,h=innerHeight,cs=getComputedStyle(F),bm=(parseFloat(cs.marginTop)||0)-m0,bp=(parseFloat(cs.paddingBottom)||0)-p0,top=H.scrollTop||D.body.scrollTop||0;
  function setP(v){F._p=v;F.classList.toggle('hj-ftp',v>0);if(v)F.style.setProperty('--hj-ftp',(bp+v)+'px')}
  function setM(v){F._m=v;F.classList.toggle('hj-ftm',v>0);if(v)F.style.setProperty('--hj-ftm',(bm+v)+'px')}
  /* ① 학생 부르기 단추 자리 */
  var w=D.getElementById('hj-call'),p=0;
  if(w&&w.offsetWidth){var x=12+w.offsetWidth+8,low=0,g=D.createRange(),R=w.dataset.side!=='l',X=H.clientWidth-x;
   /* 오른쪽이면: 자리가 있으면 이메일·유튜브가 왼쪽으로 비키고, 모자라면 유튜브 아이콘은 가려도 됨(2026-12-26 선생님) */
   var C=F.querySelector('.hj-contact'),ml=C&&C.querySelector('a[href^="mailto:"]');
   if(C&&ml){var t0=C._t||0,t=0;if(R){var o=ml.getBoundingClientRect().right+t0-X,o2=C.lastElementChild.getBoundingClientRect().right+t0-X;if(o2>0){var cb=C.getBoundingClientRect(),lim=0;[].forEach.call(F.children,function(e){var r=e.getBoundingClientRect();if(e!==C&&r.width&&r.bottom>cb.top+2&&r.top<cb.bottom-2)[].forEach.call(e.querySelectorAll('a,button,span'),function(k){lim=Math.max(lim,k.getBoundingClientRect().right)})});
     if(cb.left+t0-o2>lim+12)t=Math.ceil(o2);else if(o>0&&cb.left+t0-o>lim+12)t=Math.ceil(o)}}
    if(t!==t0){C._t=t;C.style.translate=t?-t+'px 0':''}}
   F.querySelectorAll('p,a,button,span').forEach(function(e){if(!e.offsetParent||R&&(e.classList.contains('hj-contact')||e.closest('a[href*="youtube"]')))return;g.selectNodeContents(e);[].forEach.call(g.getClientRects(),function(r){if(r.width>1&&(R?r.right>X:r.left<x))low=Math.max(low,r.bottom)})});
   if(low){var d=F.getBoundingClientRect().bottom-p0-low;p=Math.max(0,Math.ceil(12+w.offsetHeight+8-d))}}
  if(Math.abs(p-p0)>1)setP(p);
  /* ② 남는 높이만큼 아래로 */
  var end=F.getBoundingClientRect().bottom;for(var n=F.nextElementSibling;n;n=n.nextElementSibling)if(vis(n)&&!/fixed|absolute/.test(getComputedStyle(n).position))end=Math.max(end,n.getBoundingClientRect().bottom);
  var gap=Math.floor(h-(end+top-m0)-16),m=gap>16?gap:0;
  if(!m){if(m0)setM(0);return}
  var b0=F.getBoundingClientRect().bottom;setM(m);
  var o=H.scrollHeight-h;if(o>0)setM(Math.max(0,m-o));   /* 꼬리말 아래 여백 때문에 스크롤이 생기면 그만큼 줄임 */
  if(!m0&&F._m&&F.getBoundingClientRect().bottom<=b0)setM(0)}   /* 띄워도 안 내려가는 짜임이면 그대로 */
 function q(){if(!busy){busy=1;requestAnimationFrame(run)}}
 window.__hjFt=q;
 function go(){run();if(window.ResizeObserver)new ResizeObserver(q).observe(D.body);addEventListener('resize',q);addEventListener('load',q);if(D.fonts&&D.fonts.ready)D.fonts.ready.then(q)}
 if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',go);else go()})();
