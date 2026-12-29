/* 학생 화면. 자료는 이 쪽 안의 틀(iframe)에서 열고, 고르지 않은 메뉴·다른 학년·선생님 도구로 가는 길은 막음.
   잠금이 아니라 길 정리임(주소를 따로 알면 열림). 자료 쪽들은 하나도 고치지 않아도 됨 — 같은 주소(github.io)라 안을 다룰 수 있음 */
(function(){var $=function(i){return document.getElementById(i)},L=location,Q=new URLSearchParams(L.search),g=+Q.get('g'),base=L.pathname.replace(/s\/(index\.html)?$/,''),host=/^\/hong_teacher\/$/.test(base);
function txt(k,n){try{var b=(Q.get(k)||'').replace(/-/g,'+').replace(/_/g,'/');return new TextDecoder().decode(Uint8Array.from(atob(b),function(c){return c.charCodeAt(0)})).slice(0,n)}catch(e){return''}}
function el(t,s,p){var e=document.createElement(t);if(s!=null)e.textContent=s;if(p)p.append(e);return e}
var M=new Set((Q.get('m')||'').match(/.{4}/g)||[]),P={},n=0,ti=txt('t',20)||(C[g]?g+'학년 배움 메뉴':'배움 메뉴'),wo=txt('w',50);
$('ti').textContent=ti;document.title=ti+' · 초등교사 홍지희';if(wo){$('wo').textContent=wo;$('wo').hidden=false}if(INK[g])document.documentElement.style.setProperty('--ink',INK[g]);
/* 저장소 안 경로 → 그 자료가 게시된 주소(폴더에 따라 사이트가 셋으로 나뉨) */
function addr(u){if(/^http/.test(u))return u;if(host)for(var d in SITE)if(u.indexOf(d+'/')===0)return'/'+SITE[d]+'/'+u;return base+u}
/* 주소 → 저장소 안 경로. 이 자료실이 아니면 null */
function rel(U){if(U.origin!==L.origin)return null;var p=decodeURI(U.pathname),m=p.match(/^\/hong_teacher[23]?\//),b=host?(m&&m[0]):(p.indexOf(base)===0&&base);if(!b)return null;p=p.slice(b.length);return p===''||/\/$/.test(p)?p+'index.html':p}
(C[g]||[]).forEach(function(q){var I=[];q[2].forEach(function(x){/* 교과서·홍지희 선생님 버전(x[3])은 늘 보임, 고른 단원이 있으면 그 단원만 */if(M.has(x[0])||x[3]&&!(x[4]||[]).some(function(u){return M.has(u[0])}))I.push([x[0],x[1],x[2]]);else(x[4]||[]).forEach(function(u){if(M.has(u[0]))I.push([u[0],u[1]+'단원 '+u[2],x[2]+'#unit-'+u[1],x[1],u[1]])})});if(!I.length)return;
 var s=el('section',null,$('gs')),im=el('img',null,s);im.src='../'+q[1];im.alt='';el('h2',q[0],s);var ul=el('ul',null,s);I.forEach(function(x){n++;P[x[0]]=x;var a=el('a',null,el('li',null,ul)),t=el('span',null,a);if(x[3])el('small',x[3],t);t.append(x[1]);if(/^http/.test(x[2])){a.href=x[2];a.target='_blank';a.rel='noopener'}else a.href='#'+x[0]})});
if(!n)el('p','주소가 잘렸거나 메뉴가 바뀌었어요. 선생님께 주소를 다시 받아 주세요.',$('gs')).className='no';
/* 열어도 되는 곳 */
var DIR=[],ONE={},UN={};Object.keys(P).forEach(function(k){var x=P[k],r=x[2].split('#')[0];if(/^http/.test(r))return;ONE[r]=1;if(/index\.html$/.test(r))DIR.push(r.replace(/index\.html$/,''));(X[r]||[]).forEach(function(d){DIR.push(d)});if(x[4])(UN[r]=UN[r]||[]).push(x[4])});
Object.keys(P).forEach(function(k){if(!P[k][4])delete UN[P[k][2].split('#')[0]]});
var MS=new Set(MENU);
function ok(r){if(TOOL.test(r))return false;if(ONE[r])return true;var q=r.match(/^(.*\/)u(\d+)-[^\/]*$/),z=q&&UN[q[1]+'index.html'];if(z&&z.indexOf(+q[2])<0)return false;var m=r.match(/(?:^|\/)g([1-6])\.html$/);if(m&&+m[1]!==g)return false;if(!MS.has(r))return true;return DIR.some(function(d){return r.indexOf(d)===0})}
/* 자료 열기·닫기 */
var F=null,seen=null,cur='',tm;
function say(t){$('say').textContent=t;$('say').hidden=false;clearTimeout(tm);tm=setTimeout(function(){$('say').hidden=true},2600)}
function show(){var k=L.hash.slice(1),x=P[k];if(F){F.remove();F=null;seen=null}cur=x?k:'';$('room').hidden=!x;$('menu').hidden=!!x;if(!x)return;$('nm').textContent=(x[3]?x[3]+' ':'')+x[1];
 F=el('iframe');F.title=x[1];F.allow='fullscreen; autoplay; microphone; camera; clipboard-write; clipboard-read; encrypted-media; picture-in-picture; accelerometer; gyroscope';F.setAttribute('allowfullscreen','');F.src=addr(x[2]);$('room').append(F)}
function home(){if(cur)L.hash='';else show()}
function stop(r){home();if(!/index\.html$/.test(r)&&!TOOL.test(r))say('선생님이 고른 메뉴만 열 수 있어요')}
$('back').onclick=home;addEventListener('hashchange',function(){show();if(!cur)scrollTo(0,0)});
function look(){if(!F)return;var d,w;try{w=F.contentWindow;d=w.document}catch(e){return}if(!d||d===seen||!d.body||d.readyState==='loading'||w.location.href==='about:blank')return;seen=d;var r=rel(w.location);if(r===null)return;if(!ok(r)){stop(r);return}tidy(w,d,r)}
setInterval(look,120);
function to(w,a){var h=a.getAttribute('href')||a.getAttribute('xlink:href');if(!h||/^(#|mailto:|tel:|javascript:|blob:|data:)/i.test(h)||a.hasAttribute('download'))return null;try{return new URL(h,w.document.baseURI)}catch(e){return null}}
function tidy(w,d,r){var me=w.location;
 d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var U=to(w,a);if(!U)return;var t=rel(U);if(t===null){if(U.origin!==L.origin)a.target='_blank';return}
  if(!/\.html$/.test(t))return;if(U.pathname===me.pathname&&U.search===me.search&&a.target!=='_blank')return;
  if(!ok(t)){e.preventDefault();e.stopPropagation();stop(t);return}if(a.target&&a.target!=='_self'){e.preventDefault();e.stopPropagation();w.location.href=U.href}},true);
 var op=w.open;w.open=function(u){var U;try{U=u&&new URL(u,d.baseURI)}catch(e){}var t=U&&rel(U);if(t&&/\.html$/.test(t)){ok(t)?w.location.href=U.href:stop(t);return null}return op.apply(w,arguments)};
 var st=d.createElement('style');var hi='html';for(var i=0;i<12;i++)hi+=':not(#q'+i+')';st.textContent=hi+' :is(.hj-top,.hj-tonly,#hj-call,[data-hjs]'+(MS.has(r)?',.hjfoot,.hj-gfind,.hj-bento':'')+'){display:none!important}';d.head.append(st);
 /* 자료 안의 '자료 목록' 펼침·다음 차시 고르기는 나중에 생김 → 고르지 않은 것은 그때그때 숨김(index.html로 가는 홈은 메뉴로 돌아오는 단추라 둠) */
 if(!MS.has(r)){var wait=0,trim=function(){wait=0;if(seen!==d)return;try{d.querySelectorAll('a[href]:not([data-hjs])').forEach(function(a){var U=to(w,a),t=U&&rel(U);if(t&&/\.html$/.test(t)&&!/index\.html$/.test(t)&&t!==r&&!ok(t))a.setAttribute('data-hjs','')})}catch(e){}};
  trim();new w.MutationObserver(function(){if(!wait)wait=setTimeout(trim,60)}).observe(d.body,{childList:true,subtree:true});return}
 var hide=function(e){e.setAttribute('data-hjs','')},file=/\.(hwpx?|zip|md|gs|docx?|xlsx?)$/i;
 function sweep(){d.querySelectorAll('a[href]:not([data-hjs])').forEach(function(a){var U=to(w,a);if(!U)return;var t=rel(U);if(t===null)return;if(file.test(t)||/\.html$/.test(t)&&t!==r&&!ok(t))hide(a)});
  /* 고른 단원만 */
  var un=UN[r];if(un){d.querySelectorAll('.tabs,.subtabs').forEach(hide);var H=[].slice.call(d.querySelectorAll('.u-toggle')),no=function(h){var m=h.textContent.match(/(\d+)\s*단원/);return m&&un.indexOf(+m[1])>=0},on=null;
   H.forEach(function(h){if(no(h)){on=on||h;return}hide(h);var id=h.dataset.ubh;if(h._s)hide(h._s);if(id)d.querySelectorAll('[data-ub="'+id+'"]').forEach(hide)});
   if(on&&!H.some(function(h){return no(h)&&h.getAttribute('aria-expanded')==='true'}))on.click()}
  /* 빈 묶음은 제목까지 */
  d.querySelectorAll('main .grid').forEach(function(q){if(q.hasAttribute('data-hjs')||!q.querySelector('a')||q.querySelector('a:not([data-hjs])'))return;hide(q);for(var e=q.previousElementSibling;e&&/^(H[2-4]|P)$/.test(e.tagName)&&!e.matches('.u-toggle');e=e.previousElementSibling){hide(e);if(e.tagName!=='P')break}})
  d.querySelectorAll('main .hj-grp').forEach(function(q){if(q.querySelector('a')&&!q.querySelector('a:not([data-hjs])'))hide(q)});
  d.querySelectorAll('main p').forEach(function(q){if(/활동지.*나와요/.test(q.textContent)&&!q.querySelector('a,button'))hide(q)})}
 sweep();[200,700,1600].forEach(function(t){setTimeout(function(){if(seen===d)try{sweep()}catch(e){}},t)})}
show()})();
