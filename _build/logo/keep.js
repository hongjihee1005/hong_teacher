/* 만든 사람: 초등교사 홍지희 — 로고 지킴이. 화면에 나온 로고를 지우거나 숨기거나 다른 그림으로 바꾸면 되돌립니다(_build/logo/keep.js) */
(function(){
 var D=document,Q='{Q}',L=[],css=D.getElementById('hj-lgcss');
 function vis(e){var c=getComputedStyle(e),b=e.getBoundingClientRect();return b.width>7&&b.height>7&&c.visibility!=='hidden'&&+c.opacity>.25}
 function own(e){return /(^| )hj-(lg|lgt|mark)( |$)/.test(e.className)}
 function pic(e){return e.tagName==='IMG'?e.getAttribute('src'):getComputedStyle(e).backgroundImage}
 function key(e){return innerWidth+'|'+[].map.call(D.body.attributes,function(a){return a.name==='style'?'':a.name+a.value}).join()+'|'+D.documentElement.className+'|'+(e.parentNode&&e.parentNode.className)}
 function set(e,p,v){e.style.setProperty(p,v,'important')}
 function keep(){
  if(D.hidden||matchMedia('print').matches)return;
  if(css&&!css.isConnected)D.head.appendChild(css);
  [].forEach.call(D.querySelectorAll('.hj-top .hj-brand'),function(h){if(!h.querySelector('.hj-mark')){var m=D.createElement('span');m.className='hj-mark';m.setAttribute('aria-hidden','true');h.insertBefore(m,h.firstChild)}});
  L=L.filter(function(r){var e=r.e,p=r.p;
   if(!p.isConnected)return false;
   if(!e.isConnected||e.parentNode!==p){
    if(e.isConnected||p.querySelector(Q))return false;
    var a=r.a&&r.a.parentNode===p,b=r.b&&r.b.parentNode===p;
    if(!a&&!b&&(r.a||r.b||p.childNodes.length))return false; /* 화면이 통째로 바뀐 것 */
    if(b)p.insertBefore(e,r.b);else if(a)p.insertBefore(e,r.a.nextSibling);else p.appendChild(e)}
   if(!vis(p)&&!own(e))return true;
   if(e.tagName==='IMG'){if(e.getAttribute('src')!==r.s)e.setAttribute('src',r.s)}
   else if(r.s&&r.s!=='none'&&pic(e)!==r.s)set(e,'background',r.s+' center/cover no-repeat');
   if(vis(e))return true;
   if(p.offsetWidth<8||getComputedStyle(p).visibility==='hidden'||r.f>3)return true; /* 막대째 접힌 것은 그대로 */
   if(!own(e)&&r.k!==key(e))return true;
   r.f=(r.f||0)+1;e.hidden=false;
   if(getComputedStyle(e).display==='none')set(e,'display',e.tagName==='IMG'?'inline-block':'grid');
   set(e,'visibility','visible');set(e,'opacity','1');
   if(e.getBoundingClientRect().width<8){set(e,'width',r.w+'px');set(e,'height',r.h+'px');set(e,'transform','none')}
   return true});
  [].forEach.call(D.querySelectorAll(Q),function(e){for(var i=0;i<L.length;i++)if(L[i].e===e){var r=L[i];if(vis(e)){r.a=e.previousSibling;r.b=e.nextSibling;r.k=key(e);r.p=e.parentNode}return}
   var o=own(e)&&e.parentNode.offsetWidth>7,b=e.getBoundingClientRect();if(!vis(e)&&!o)return;
   L.push({e:e,p:e.parentNode,a:e.previousSibling,b:e.nextSibling,s:pic(e),w:Math.round(b.width)||26,h:Math.round(b.height)||26,k:key(e)})})}
 var t=0;function soon(){if(!t)t=setTimeout(function(){t=0;keep()},400)}
 setTimeout(function(){keep();new MutationObserver(soon).observe(D.body,{childList:true,subtree:true});setInterval(keep,2500)},1200);
})();
