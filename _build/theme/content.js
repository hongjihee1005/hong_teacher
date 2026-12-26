/* hj-cicons · 수업 자료의 이모지 단추 아이콘을 깔끔한 선 아이콘으로 바꿈 (앱이 글자를 바꿔도 다시 적용) */
(function(){
var I={stop:'<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>',play:'<path d="M7 4.8v14.4L19 12Z" fill="currentColor"/>',pause:'<rect x="6.5" y="5" width="3.6" height="14" rx="1" fill="currentColor"/><rect x="13.9" y="5" width="3.6" height="14" rx="1" fill="currentColor"/>',house:'<path d="M3.5 10.5 12 3.8l8.5 6.7"/><path d="M5.5 9.2V20h13V9.2"/><path d="M10 20v-5.5h4V20"/>',
guide:'<path d="M2.5 5h6a3.5 3.5 0 0 1 3.5 3.5V20a2.5 2.5 0 0 0-2.5-2.5h-7z"/><path d="M21.5 5h-6A3.5 3.5 0 0 0 12 8.5V20a2.5 2.5 0 0 1 2.5-2.5h7z"/>',
vol:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
vol1:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>',
mute:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/>',
full:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
speed:'<path d="M12 14l4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
list:'<path d="M9 6h12"/><path d="M9 12h12"/><path d="M9 18h12"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
clip:'<rect x="8" y="2.5" width="8" height="4" rx="1"/><path d="M16 4.5h2a2 2 0 0 1 2 2V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2h2"/>',
file:'<path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8z"/><path d="M14 2.5V8h5.5"/><path d="M8.5 13h7"/><path d="M8.5 17h7"/>',
layers:'<path d="m12 2.5 9.5 5-9.5 5-9.5-5z"/><path d="m2.5 12 9.5 5 9.5-5"/><path d="m2.5 16.5 9.5 5 9.5-5"/>',
msg:'<path d="M21 14.5a2 2 0 0 1-2 2H8l-5 4.5V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
dice:'<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
timer:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 10v3.5l2 2"/><path d="M9.5 2.5h5"/>',
bulb:'<path d="M9 18h6"/><path d="M10 21.5h4"/><path d="M12 2.5a6.5 6.5 0 0 0-4 11.6c.7.6 1 1.4 1 2.4h6c0-1 .3-1.8 1-2.4a6.5 6.5 0 0 0-4-11.6z"/>',
eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
eyeoff:'<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3 3.9"/><path d="M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/>',
print:'<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',
erase:'<path d="m7 21-4-4 11-11 7 7-8 8z"/><path d="M14 21h7"/>',
mic:'<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3.5"/>',
x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
rewind:'<path d="M19 20 9 12l10-8z"/><path d="M5 19V5"/>',
pencil:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
refresh:'<path d="M3 12a9 9 0 0 1 15.5-6.3L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.3L3 16"/><path d="M3 21v-5h5"/>',
left:'<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',right:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'};
var LEAD=[['👩‍🏫','guide'],['🧑‍🏫','guide'],['👨‍🏫','guide'],['🏠','house'],['🔊','vol'],['🔈','vol1'],['🔉','vol1'],['🔇','mute'],['⛶','full'],['🐢','speed'],['🐇','speed'],['🐰','speed'],
 ['📋','clip'],['📰','file'],['📜','layers'],['💬','msg'],['🎲','dice'],['⏱','timer'],['💡','bulb'],['👀','eye'],['🙈','eyeoff'],['🖨','print'],['🧽','erase'],['🎙','mic'],
 ['✖','x'],['✕','x'],['⏮','rewind'],['✏','pencil'],['📖','book'],['🔄','refresh'],['↻','refresh'],['←','left'],['◀','left'],['⏹','stop']];
var LBL={house:'수업 첫 화면',vol:'소리',vol1:'소리',mute:'소리 끔',full:'전체 화면',x:'닫기'};
function svg(n){var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','hj-i');s.setAttribute('aria-hidden','true');
 s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','2');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');s.innerHTML=I[n];return s}
function fix(el){if(!el||el.id==='hj-home'||el.closest('.hj-contact'))return;
 var tt=el.textContent.trim();if(el.childNodes.length===1&&el.firstChild.nodeType===3&&/^(▶️?|⏸️?)$/.test(tt)){var pn=tt[0]==='▶'?'play':'pause';el.textContent='';el.appendChild(svg(pn));el.classList.add('hj-ic','hj-ionly');if(!el.getAttribute('aria-label'))el.setAttribute('aria-label',pn==='play'?'재생':'멈춤');return}
 var t=el.firstChild;while(t&&t.nodeType===3&&!t.nodeValue.trim())t=t.nextSibling;
 if(t&&t.nodeType===3){var v=t.nodeValue.replace(/^\s+/,'');
  for(var i=0;i<LEAD.length;i++){var e=LEAD[i][0];if(v.indexOf(e)===0){var n=LEAD[i][1],rest=v.slice(e.length).replace(/^[️‍\s]+/,'');
   if(n==='house'&&/^목록/.test(rest))n='list';
   t.nodeValue=rest;el.insertBefore(svg(n),t);el.classList.add('hj-ic');
   var only=!rest.trim()&&!t.nextSibling;
   if(only){if(n==='house'&&el.closest('.tools,.topbar')){t.nodeValue='첫 화면';el.classList.add('hj-hometool');el.title=el.title||'이 수업의 첫 화면으로'}
    else{el.classList.add('hj-ionly');if(!el.getAttribute('aria-label')&&LBL[n])el.setAttribute('aria-label',LBL[n])}}
   break}}}
 var l=el.lastChild;while(l&&l.nodeType===3&&!l.nodeValue.trim())l=l.previousSibling;
 if(l&&l.nodeType===3&&/\s*(→|▶️?)\s*$/.test(l.nodeValue)){l.nodeValue=l.nodeValue.replace(/\s*(→|▶️?)\s*$/,'');el.appendChild(svg('right'));el.classList.add('hj-ic')}}
function scan(root){(root.querySelectorAll?root:document).querySelectorAll('button,a.tolist,a.tool,a.btn').forEach(fix);if(root.matches&&root.matches('button,a.tolist,a.tool,a.btn'))fix(root)}
scan(document);
var q=new Set(),raf=0;new MutationObserver(function(ms){ms.forEach(function(m){var n=m.target.nodeType===3?m.target.parentElement:m.target;if(!n)return;
 var c=n.closest&&n.closest('button,a.tolist,a.tool,a.btn');if(c)q.add(c);m.addedNodes&&m.addedNodes.forEach(function(a){if(a.nodeType===1)q.add(a)})});
 if(!raf)raf=requestAnimationFrame(function(){raf=0;var a=Array.from(q);q.clear();a.forEach(scan)})}).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
/* 수업 세트 첫 화면 정리: 자료 목록은 위로, 학습 문제·수업 흐름·활동 단위는 한 판에 */
(function(){var cv=document.querySelector('#cover .cvin, #cover .inner')||(document.querySelector('#cover>.qbox')&&document.getElementById('cover'));if(!cv||cv.dataset.hj)return;cv.dataset.hj='1';cv.classList.add('hj-cv');
 var tols=cv.querySelectorAll('.tolist');if(tols.length){var top=document.createElement('div');top.className='hj-cvtop';Array.prototype.slice.call(tols).reverse().forEach(function(t){top.appendChild(t)});cv.insertBefore(top,cv.firstChild)}
 var parts=Array.prototype.filter.call(cv.children,function(e){return e.matches('.qbox,.bq,.goalbox,.map,.stagebar,.plan')||(e.classList.contains('row')&&e.querySelector('.row-label'))});
 if(!parts.length)return;var panel=document.createElement('div');panel.className='hj-cvpanel';parts[0].parentNode.insertBefore(panel,parts[0]);
 parts.forEach(function(p){if(p.matches('.stagebar,.plan')){var f=document.createElement('div');f.className='hj-field';f.innerHTML='<span class="hj-flabel">수업 흐름</span>';panel.appendChild(f);f.appendChild(p)}
  else if(p.classList.contains('row')){p.classList.add('hj-field');var l=p.querySelector('.row-label');if(l)l.classList.add('hj-flabel');panel.appendChild(p)}
  else panel.appendChild(p)});
 var acts=Array.prototype.find.call(cv.children,function(e){return e.classList.contains('row')&&e.querySelector('.big-btn')});if(acts)acts.classList.add('hj-cvacts');
})();
/* 이모지를 단색 아이콘 글꼴(HJ Emoji)로: 컬러 입체 그림 대신 차분한 한 가지 모양 */
(function(){var RX=/\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*️?|[\u{1F1E6}-\u{1F1FF}]{2}/gu;
var SKIP='script,style,svg,textarea,select,option,title,canvas,.hj-em,.hj-contact,[contenteditable]';
function wrap(root){if(!root)return;if(root.nodeType===3){root=root.parentNode;if(!root)return}
 if(root.nodeType!==1||root.closest(SKIP))return;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode;if(!p||p.closest(SKIP))return 2;RX.lastIndex=0;return RX.test(n.nodeValue)?1:2}}),a=[],n;
 while(n=w.nextNode())a.push(n);
 a.forEach(function(t){var v=t.nodeValue,f=document.createDocumentFragment(),last=0;RX.lastIndex=0;
  v.replace(RX,function(e,i){if(i>last)f.appendChild(document.createTextNode(v.slice(last,i)));var s=document.createElement('span');s.className='hj-em';s.textContent=e.replace(/\uFE0F/g,'');f.appendChild(s);last=i+e.length;return e});
  if(last<v.length)f.appendChild(document.createTextNode(v.slice(last)));if(t.parentNode)t.parentNode.replaceChild(f,t)})}
wrap(document.body);
var q=new Set(),raf=0;new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData')q.add(m.target);else m.addedNodes.forEach(function(x){q.add(x)})});
 if(!raf)raf=requestAnimationFrame(function(){raf=0;var a=Array.from(q);q.clear();a.forEach(function(x){if(x.isConnected)wrap(x)})})}).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
/* hj-eicons · 수업 자료 속 '기능 이모지'(이름표·제목·안내·단추의 맨 앞)를 메뉴와 같은 선 아이콘(24×24, 선 1.8)으로.
   반드시 '이모지를 단색 아이콘 글꼴로' 묶음(.hj-em으로 감싸는 부분) 바로 뒤에 둡니다. 여러 번 돌아도 안전합니다. */
(function(){
var P=/*HJ_ICONS*/{};                       // apply_content_theme.py가 icons.js의 P 중 아래 지도에 쓰인 것만 채움
if(!document.body||!Object.keys(P).length)return;
var EM={},RT={};function m(k,s,o){s.split(' ').forEach(function(c){(o||EM)[c]=k})}
/*HJ_EI_MAP*/
m('eye','👀');m('eyeoff','🙈');m('thought','💭 🤔');m('help','❓ ❔');m('search','🔍 🔎');m('check','✅ ☑ ✔');m('ocircle','⭕');m('xcircle','❌');
m('bulb','💡');m('msg','💬 🗨');m('talk','🗣');m('layers','📑');m('scroll','📜');m('link','🔗');m('sparkle','✨ 🌟');m('star','⭐');m('target','🎯');m('warn','⚠');
m('pin','📌 📍');m('clipboard','📋');m('file','📝 📄');m('book','📖');m('books','📚');m('pencil','✏ ✍ 🖊');m('printer','🖨');m('vol','🔊 🔈 🔉 📢');
m('mic','🎙 🎤');m('headphones','🎧');m('timer','⏱ ⏲');m('clock','⏰ 🕰');m('hourglass','⏳ ⌛');m('calendar','📅 📆 🗓');m('refresh','🔄 🔁');
m('key','🔑');m('lock','🔒 🔐');m('unlock','🔓');m('dice','🎲');m('house','🏠');m('school','🏫');m('person','🙋');m('pair','👫');m('group','👨‍👩‍👧');
m('users','👥 🧑‍🤝‍🧑 🤝');m('rows','🪑');m('listnum','🔢');m('chart','📊 📈');m('monitor','🖥');m('laptop','💻');m('video','🎬');m('tv','📺');m('camera','📷 📸');
m('image','🖼');m('folder','🗂');m('wrench','🛠');m('gear','⚙');m('save','💾');m('robot','🤖');m('thumb','👍');m('party','🎉');m('trophy','🏆');
m('medal','🏅');m('puzzle','🧩');m('flask','🔬 🧪');m('scale','⚖');m('orb','🔮');m('compass','🧭');m('map','🗺');m('globe','🌏 🌍 🌎');m('palette','🎨');
m('ruler','📏 📐');m('erase','🧽');m('backspace','⌫');m('rewind','⏮');m('basket','🧺 🛒');m('box','📦');m('teacher','🧑‍🏫 👩‍🏫 👨‍🏫');m('music','🎵 🎶');m('news','📰');
m('sprout','🌱',RT);m('summit','🧗',RT);m('hand','✋',RT);   /* 자연·몸짓 그림은 사고 루틴 칸 제목에서만 아이콘(다른 곳에선 내용일 수 있음) */
m('smile','🙂');m('grin','😀');m('neutral','😐');m('drop','💧');m('tree','🌳');m('grain','🌾');m('play','▶');m('hospital','🏥');m('sprout','🌱');m('fire','🔥');m('sun','☀');m('rainbow','🌈');m('crayon','🖍');m('house','🏡');m('leaf','🌿');m('rain','🌧');m('baby','👶');m('village','🏘');m('nope','🙅');m('phone','📱');m('landmark','🏛');m('snow','❄');m('building','🏢');m('hand','✋');m('knight','♞');
/*/HJ_EI_MAP*/
var ROUT='.sthead .routine,.col>h3,.mcol>h3,.pane h3,.hintt';
var TITLE='#cover h1.title,.cvin h1.title';
var SLOT=[ROUT,TITLE,
 '.bq>small,.qpick>b,.evbox>b,.expq>b,.ask2>b,.prev>b,.sumbox>b,.gb-ask>b,.hj-qlab,#cover .lead,.qbox,.after,#body>p.hd,#body>p.lead,.fillbox>.fl,#turnLine',
 '.tip,.warn,.safe,.notice,.zoomhint,figcaption,.hj-guide,.hj-task,p.goal,details>summary,[class$="-rules"]>li,.tl-how li,.tl-ideas li',
 '.fb,.feedback',
 'main h1,main h2,main h3,section>h2,section>h3,.fitbox>h3,.lg-box>h3,.tl-head .tl-ico,.mp-head .mp-ico',
 '.seg>button,.big-btn,.mid-btn,button.main,button.ghost,button.tool,a.tolist,.tl-btn,.mu-b,.rd-b,.cr-btn,.ar-b,.cs-btn,.lg-btn,.og-btn,.bd-tab,.nm-mode,.bk-mode,nav.mu-toc>a,[class*="tabs"]>button,.hj-wg button,.scores>.chip,.rd-stat>span,.rd-tag'
].join(',');
/* 내용(문제·보기·답·그림 카드·게임판)은 절대 건드리지 않음 */
var NO='.pick,.cards,.bin,.chips,.r4-chips,.k6-chips,.k6-cards,.ox,.b4-ox,.r4-ox,.face,.pic,.card1,.hj-mp,.book,.prob,.way,.mrow,.mz-q,.stks,.bs,.f,.ec,.slot,.e,.opt,.opts,.choices,.lf-q,.tt-palette,.es-pad,.b2-pad,table,[data-a],[data-s],[data-n],[data-v],[role=radio],[role=option],textarea,input,select,svg,[contenteditable],.hj-contact';
var SP=/^[\s ⁠​]*$/;
function blockish(e){var d=getComputedStyle(e).display;return d!=='inline'&&d!=='inline-block'&&d!=='inline-flex'&&d!=='contents'&&d!=='none'}
/* 1: 줄 맨 앞(칸 시작, <br>·블록 요소 바로 뒤)  2: 바로 앞이 이미 바꾼 아이콘(겹친 이모지)  0: 문장 가운데 */
function lead(sp,slot){for(var n=sp;n&&n!==slot;n=n.parentNode){for(var s=n.previousSibling;s;s=s.previousSibling){
  if(s.nodeType===3){if(SP.test(s.nodeValue))continue;return 0}
  if(s.nodeType!==1)continue;
  if(s.tagName==='BR')return 1;
  if(s.classList.contains('hj-em'))return s.dataset.ei==='1'?2:0;
  if(s.tagName.toLowerCase()==='svg')return 0;           /* 앞 묶음(LEAD)이 이미 아이콘을 넣은 단추 */
  if(blockish(s))return 1;
  if(!SP.test(s.textContent))return 0}}
 return 1}
function norm(t){return t.replace(/[️\u{1F3FB}-\u{1F3FF}]/gu,'')}
var ANY=new Set('♞ 🙂 😀 😐 ✏ 💭 ❌ ⭕ ⚠ 💧 🔎 🌳 ⏱ 💡 🌱 ▶ 🔍 🔥 ❓ 🖥 📚 🌾 ☀ 🏫 📺 🗣 ✅ 🏠 📰 🏥 🤝 ✔ 🎨 📝 📏 🖼 🌈 ✋ 🖍 📖 🏡 🌿 ⚖ 🌧 👍 👶 🎬 🏘 🛠 🙅 📱 📜 💬 📷 📍 🏛 ❄ 🎤 📄 📅 🏢'.split(' '));   /* 2026-10-28 다음 30가지(시안 2)도 */   /* 2026-10-28 선생님이 고른 30가지: 자리와 상관없이 선 아이콘 */
var HARD='textarea,input,select,svg,[contenteditable],.hj-contact,option';
function put(sp,k){sp.dataset.ei='1';sp.dataset.k=k;sp.classList.add('hj-ei');sp.setAttribute('aria-hidden','true');
 var t=document.createElement('span');t.className='hj-ei-t';t.textContent=sp.textContent;
 sp.innerHTML='<svg class="hj-eis" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+P[k]+'</svg>';sp.appendChild(t)}
function conv(sp){if(sp.dataset.ei)return;sp.dataset.ei='0';
 var e0=norm(sp.textContent);if(ANY.has(e0)&&EM[e0]&&P[EM[e0]]&&!sp.closest(HARD)){put(sp,EM[e0]);return}
 var slot=sp.closest(SLOT);if(!slot||sp.closest(NO))return;
 var L=lead(sp,slot);if(!L)return;
 var e=norm(sp.textContent),k=EM[e]||(slot.matches(ROUT)&&RT[e]);
 if(L===2){if(k)sp.classList.add('hj-ei-dup');return}      /* '📊 ⏳ 자료실'의 ⏳ */
 if(!k||!P[k]){if(slot.matches(TITLE))sp.classList.add('hj-ei-off');return}   /* 첫 화면 제목의 장식 이모지(🍂 🌕 …) */
 put(sp,k)}   /* 글자는 남겨 textContent가 그대로(앱 코드·복사 안전) */
function run(x){if(!x||x.nodeType!==1||!x.isConnected)return;if(x.closest('.hj-ei'))return;
 if(x.classList.contains('hj-em'))conv(x);else x.querySelectorAll('.hj-em:not([data-ei])').forEach(conv)}
run(document.body);
var q=new Set(),raf=0;
new MutationObserver(function(ms){ms.forEach(function(r){r.addedNodes.forEach(function(x){if(x.nodeType===1)q.add(x)})});
 if(q.size&&!raf)raf=requestAnimationFrame(function(){raf=0;var a=Array.from(q);q.clear();a.forEach(run)})}).observe(document.body,{childList:true,subtree:true});
})();

/* 교사 안내 창: 인쇄·PDF 저장 / 구글 문서로 복사 / 선생님께 이메일 */
(function(){var tn=document.getElementById('tn'),pn=tn&&tn.querySelector('.panel'),B=document.getElementById('tnB'),T=document.getElementById('tnT');if(!pn||!B||pn.querySelector('.hj-tbar'))return;
var I={print:'<path d="M7 8.5V3.8h10v4.7"/><rect x="3.8" y="8.5" width="16.4" height="7.5" rx="2"/><path d="M7 13.5h10v6.7H7Z"/>',
doc:'<path d="M14 3.8H7a1.8 1.8 0 0 0-1.8 1.8v12.8A1.8 1.8 0 0 0 7 20.2h10a1.8 1.8 0 0 0 1.8-1.8V8.6Z"/><path d="M14 3.8v4.8h4.8M9 13h6M9 16.4h4"/>',
mail:'<rect x="3.6" y="5.5" width="16.8" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>'};
function ic(k){return '<svg class="hj-i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+I[k]+'</svg>'}
var bar=document.createElement('div');bar.className='hj-tbar';
bar.innerHTML='<button type="button" data-a="print">'+ic('print')+'인쇄 · PDF 저장</button><button type="button" data-a="doc">'+ic('doc')+'구글 문서로</button><button type="button" data-a="mail" aria-expanded="false">'+ic('mail')+'이메일로 보내기</button>'+
 '<form class="hj-mail" hidden><label for="hjMailTo">받는 선생님 이메일 <small>여러 명은 쉼표(,)로 나눠요</small></label><input id="hjMailTo" type="email" multiple autocomplete="email" placeholder="teacher@school.kr, ..." required>'+
 '<div><button type="submit" data-s="gmail">Gmail로 쓰기</button><button type="submit" data-s="app">메일 앱으로 쓰기</button></div><p>보내기 전에 메일 쓰기 화면이 열려요. 적은 주소는 어디에도 저장하지 않아요.</p></form><p class="hj-toast" role="status" aria-live="polite"></p>';
var cl=pn.querySelector('#tnClose');(cl&&cl.closest('p')||pn.lastChild).before(bar);
var toast=bar.querySelector('.hj-toast');function say(t){toast.textContent=t;clearTimeout(say.t);say.t=setTimeout(function(){toast.textContent=''},6000)}
function title(){return (T&&T.textContent.trim()||'교사 안내')}
function lesson(){var t=document.querySelector('#cover .title');return t?t.textContent.trim():document.title}
function sub(){var l=document.querySelector('#cover .lead');return l?l.textContent.trim():''}
function url(){return /^https?:/.test(location.protocol)?location.href.split('#')[0]:''}
function html(){var c=B.cloneNode(true);c.querySelectorAll('svg,button,script').forEach(function(x){x.remove()});
 return '<h1>'+lesson()+'</h1><p>'+sub()+'</p><h2>'+title()+'</h2>'+c.innerHTML+(url()?'<p>자료 주소: <a href="'+url()+'">'+url()+'</a></p>':'')+'<p>만든 사람: 초등교사 홍지희</p>'}
function text(){return lesson()+'\n'+sub()+'\n\n['+title()+']\n\n'+B.innerText.replace(/\n{3,}/g,'\n\n').trim()+(url()?'\n\n자료 주소: '+url():'')+'\n\n만든 사람: 초등교사 홍지희'}
bar.addEventListener('click',function(e){var b=e.target.closest('button[data-a]');if(!b)return;var a=b.dataset.a;
 if(a==='print'){document.body.classList.add('hj-tprint');window.print();setTimeout(function(){document.body.classList.remove('hj-tprint')},500)}
 if(a==='doc'){var h=html(),t=text(),ok=function(){say('복사했어요. 새로 열린 구글 문서에서 Ctrl+V(맥은 ⌘+V)를 누르면 붙어요.')};
  try{if(window.ClipboardItem&&navigator.clipboard&&navigator.clipboard.write){navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([h],{type:'text/html'}),'text/plain':new Blob([t],{type:'text/plain'})})]).then(ok,fb)}else fb()}catch(_){fb()}
  function fb(){var d=document.createElement('div');d.innerHTML=h;d.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(d);var r=document.createRange();r.selectNodeContents(d);var s=getSelection();s.removeAllRanges();s.addRange(r);
   var c=false;try{c=document.execCommand('copy')}catch(_){}s.removeAllRanges();d.remove();c?ok():say('복사가 막혀 있어요. 내용을 끌어 선택해 복사해 주세요.')}
  window.open('https://docs.new','_blank','noopener')}
 if(a==='mail'){var f=bar.querySelector('.hj-mail'),o=f.hidden;f.hidden=!o;b.setAttribute('aria-expanded',o?'true':'false');if(o)f.querySelector('input').focus()}});
bar.querySelector('.hj-mail').addEventListener('submit',function(e){e.preventDefault();var inp=this.querySelector('input');
 var to=inp.value.split(/[,;\s]+/).filter(Boolean).join(',');if(!to||!inp.checkValidity()){inp.reportValidity();return}
 var su='[교사 안내] '+lesson()+' · '+title(),bo=text(),via=(e.submitter&&e.submitter.dataset.s)||'gmail';
 if(via==='gmail'){if(bo.length>6000)bo=bo.slice(0,6000)+'\n…(나머지는 자료 주소에서 보세요)';window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(to)+'&su='+encodeURIComponent(su)+'&body='+encodeURIComponent(bo),'_blank','noopener')}
 else{if(bo.length>1500)bo=bo.slice(0,1500)+'\n…(나머지는 자료 주소에서 보세요)';location.href='mailto:'+encodeURIComponent(to).replace(/%2C/g,',')+'?subject='+encodeURIComponent(su)+'&body='+encodeURIComponent(bo)}
 say('메일 쓰기 화면을 열었어요. 내용을 확인하고 보내기를 눌러 주세요.')});
})();
/* 수업을 끝까지 마치면: 다음 차시 / 자료 목록 / 처음 화면 중에서 고르기 */
(function(){var cv=document.getElementById('cover'),mt=document.querySelector('meta[name="hj-next"]');if(!mt)return;
/* 과학 앱(한 화면 보기): 마지막 단계에서 '다음'을 누르면 */
function last(){var p=document.getElementById('ovPos'),m=p&&p.textContent.match(/(\d+)\s*\/\s*(\d+)/);return m&&m[1]===m[2]}
document.addEventListener('click',function(e){if(e.target.closest('#ovNext')&&last())setTimeout(done,0)},true);
document.addEventListener('keydown',function(e){if(e.key==='ArrowRight'&&document.body.classList.contains('ov')&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&last())setTimeout(done,0)},true);
if(!cv){window.__hjDone=function(){done()}}
var act={t:0,next:false};
document.addEventListener('click',function(e){var b=e.target.closest('button,a');if(!b)return;var id=b.id||'',tx=b.textContent||'';
 act={t:Date.now(),next:/^(btnNext\d*|next)$/i.test(id)||(/다음/.test(tx)&&!b.closest('#cover'))}},true);
document.addEventListener('keydown',function(e){if(/^(ArrowRight|PageDown|Enter| )$/.test(e.key)&&!e.target.closest('input,textarea,select'))act={t:Date.now(),next:true}},true);
if(cv){var was=cv.classList.contains('on');
new MutationObserver(function(){var on=cv.classList.contains('on');if(on&&!was&&act.next&&Date.now()-act.t<800)done();was=on}).observe(cv,{attributes:true,attributeFilter:['class']});}
var A='<svg class="hj-i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
var IC={next:A+'<path d="M5 12h14M13 6l6 6-6 6"/></svg>',list:A+'<rect x="5.2" y="5" width="13.6" height="15.2" rx="2"/><path d="M9 3.8h6v2.6H9ZM8.8 11.2h6.4M8.8 14.8h4.4"/></svg>',
 back:A+'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v3.7h3.7"/></svg>',ok:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.7 2.7L16 9.6"/></svg>'};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function done(){var old=document.getElementById('hj-done');if(old)old.remove();
 var nx=mt.getAttribute('content'),tl=document.querySelector('#cover .title')||document.querySelector('header h1, main h1, h1'),lst=document.querySelector('a.tolist[href]');
 var d=document.createElement('div');d.id='hj-done';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','hjDoneT');
 d.innerHTML='<div class="hj-dp"><span class="hj-dok">'+IC.ok+'</span><h2 id="hjDoneT">수업을 마쳤어요</h2><p class="hj-dl">'+esc(tl?tl.textContent.trim():document.title)+'</p>'+
  (nx?'<a class="hj-dn" href="'+esc(nx)+'"><small>다음 차시'+(mt.dataset.tag?' · '+esc(mt.dataset.tag):'')+'</small><b>'+esc(mt.dataset.t||'다음 차시')+'</b>'+IC.next+'</a>':'<p class="hj-dlast">이 학기의 마지막 차시예요.</p>')+
  '<div class="hj-drow"><a class="hj-db" href="'+esc(lst?lst.getAttribute('href'):'index.html')+'">'+IC.list+'자료 목록으로</a><button type="button" class="hj-db" data-x>'+IC.back+(cv?'이 차시 처음 화면':'계속 보기')+'</button></div></div>';
 document.body.appendChild(d);d.querySelector('[data-x]').onclick=function(){d.remove()};
 d.addEventListener('click',function(e){if(e.target===d)d.remove()});
 document.addEventListener('keydown',function k(e){if(e.key==='Escape'){d.remove();document.removeEventListener('keydown',k)}});
 setTimeout(function(){(d.querySelector('.hj-dn')||d.querySelector('.hj-db')).focus()},50)}
})();
/* 교사 안내 인쇄 때 위에 차시 이름 */
(function(){var B=document.getElementById('tnB');if(!B)return;var p=document.createElement('p');p.className='hj-pl';var t=document.querySelector('#cover .title'),l=document.querySelector('#cover .lead');
 p.textContent=(t?t.textContent.trim():document.title)+(l?' · '+l.textContent.trim():'');var h=document.getElementById('tnT');(h||B).before(p)})();
/* 듣기 재생 막대: 읽어 주기·녹음 듣기 중에 일시정지 / 이어서 재생 / 정지 / 처음부터 */
(function(){var ss=window.speechSynthesis,bar,st,q=[],media=null,hideT=0,tick=0;
function svg(p){return '<svg class="hj-i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>'}
var IC={pause:svg('<path d="M9 5.5v13M15 5.5v13"/>'),play:svg('<path d="M7.5 5.2v13.6L18.5 12Z"/>'),stop:svg('<rect x="6.5" y="6.5" width="11" height="11" rx="2"/>'),again:svg('<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v3.7h3.7"/>'),vol:svg('<path d="M4.5 9.5h3l4.5-4v13l-4.5-4h-3Z"/><path d="M15.8 9a4.2 4.2 0 0 1 0 6"/>'),x:svg('<path d="M6 6l12 12M18 6 6 18"/>')};
function mk(){if(bar)return;bar=document.createElement('div');bar.id='hj-player';bar.setAttribute('role','region');bar.setAttribute('aria-label','듣기 조절');bar.hidden=true;
 bar.innerHTML='<span class="hj-pl-l">'+IC.vol+'<b>듣는 중</b></span><button type="button" data-k="pp"></button><button type="button" data-k="stop">'+IC.stop+'정지</button><button type="button" data-k="again">'+IC.again+'처음부터</button><button type="button" data-k="x" class="hj-pl-x" aria-label="닫기">'+IC.x+'</button>';
 document.body.appendChild(bar);
 bar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var k=b.dataset.k;
  if(k==='pp'){if(st==='play')pause();else resume()}
  else if(k==='stop')stop();else if(k==='again')again();else if(k==='x'){stop();bar.hidden=true}})}
function set(s){mk();st=s;clearTimeout(hideT);bar.hidden=false;bar.dataset.st=s;
 var pp=bar.querySelector('[data-k=pp]');pp.innerHTML=s==='play'?IC.pause+'일시정지':IC.play+(s==='pause'?'이어서 재생':'재생');pp.disabled=(s==='idle'&&!q.length&&!media);
 bar.querySelector('.hj-pl-l b').textContent=s==='play'?'듣는 중':s==='pause'?'잠깐 멈춤':'다 들었어요';
 bar.querySelector('[data-k=stop]').disabled=s==='idle';
 if(s==='idle')hideT=setTimeout(function(){if(st==='idle')bar.hidden=true},8000);
 if(s!=='idle'&&!tick)tick=setInterval(watch,400)}
function soon(){if(bar&&!bar.hidden){set('play');return}st='play';clearTimeout(soon.t);soon.t=setTimeout(function(){var sp=ss&&(ss.speaking||ss.pending)&&!ss.paused,mp=media&&!media.paused&&!media.ended;if(sp||mp)set('play');else st='idle'},700)}
function watch(){var sp=ss&&(ss.speaking||ss.pending),mp=media&&!media.paused&&!media.ended;
 if(st==='play'&&!sp&&!mp){set('idle');clearInterval(tick);tick=0}}
function pause(){if(media&&!media.paused){media.pause()}else if(ss&&ss.speaking){ss.pause()}set('pause')}
function resume(){if(st==='idle'){again();return}if(media&&media.paused&&!media.ended&&media.currentTime>0){media.play()}else if(ss&&ss.paused){ss.resume()}set('play')}
function stop(){if(media){try{media.pause();media.currentTime=0}catch(_){}}if(ss)ss.cancel();set('idle')}
function again(){if(media&&(!q.length||media._hjLast)){try{media.currentTime=0;media.play()}catch(_){}return}
 if(ss&&q.length){var list=q.slice();ss.cancel();q=[];list.forEach(function(u){var n=new SpeechSynthesisUtterance(u.text);['lang','rate','pitch','volume','voice','onstart','onend','onboundary','onerror'].forEach(function(k){try{if(u[k]!=null)n[k]=u[k]}catch(_){}});speak.call(ss,n)})}}
if(ss&&ss.speak){var speak=ss.speak,cancel=ss.cancel;
 ss.speak=function(u){if(!(ss.speaking||ss.pending))q=[];q.push(u);if(media)media._hjLast=false;var r=speak.apply(ss,arguments);soon();return r};
}
var play=HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play=function(){var el=this;if(el.tagName!=='VIDEO'&&!el.closest?.('.hj-noplayer')){media=el;el._hjLast=true;
 if(!el._hjL){el._hjL=1;el.addEventListener('ended',function(){if(media===el)set('idle')});el.addEventListener('pause',function(){if(media===el&&st==='play'&&!el.ended)set(el.currentTime>0?'pause':'idle')})}
 soon()}
 return play.apply(this,arguments)};
})();
/* 첫 화면: '수업 시작'만 가운데에 두고, 교사용 단추(교사 안내·자료 보기·질문 판)는 위쪽 오른편으로 */
(function(){var cv=document.getElementById('cover');if(!cv)return;var go=cv.querySelector('#btnGo,#go');if(!go)return;
 var row=go.parentElement;var others=[].filter.call(row.children,function(b){return b!==go&&b.matches('button,a')});if(!others.length)return;
 var top=cv.querySelector('.hj-cvtop');if(!top){top=document.createElement('div');top.className='hj-cvtop';var host=cv.querySelector('.hj-cv')||cv.querySelector('.cvin,.inner')||cv;host.insertBefore(top,host.firstChild)}
 var grp=document.createElement('div');grp.className='hj-cvtools';grp.setAttribute('aria-label','선생님 도구');others.forEach(function(b){b.classList.add('hj-tool2');grp.appendChild(b)});top.appendChild(grp);row.classList.add('hj-goRow')})();
/* 수업 흐름 단추를 '번호 · 이름 · 시간' 세 줄로 나눠 한 줄 막대에 맞춤 */
(function(){var host=document.querySelector('#cover #plan, #cover #cPlan');if(!host)return;
 function fmt(){[].forEach.call(host.querySelectorAll('.st'),function(b){if(b.dataset.hjf)return;var t=b.textContent.trim(),m=t.match(/^([①-⑳]|\d+\.)\s*(.*?)\s*(\d+\s*분)?$/);if(!m)return;b.dataset.hjf='1';b.title=t;
  b.innerHTML='<span class="hj-sn">'+m[1].replace('.','')+'</span><span class="hj-st"></span>'+(m[3]?'<small>'+m[3]+'</small>':'');b.querySelector('.hj-st').textContent=m[2]})}
 fmt();new MutationObserver(fmt).observe(host,{childList:true})})();
/* 과학 앱: 마지막 단계에서 '수업 마치기' 단추 */
(function(){var nx=document.getElementById('ovNext'),pos=document.getElementById('ovPos');if(!nx||!pos||!window.__hjDone)return;
 var b=document.createElement('button');b.id='hjEnd';b.type='button';b.innerHTML='<svg class="hj-i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="m8.4 12.2 2.4 2.4 4.8-4.9"/></svg>수업 마치기';
 nx.after(b);b.onclick=function(){window.__hjDone()};
 function upd(){var m=pos.textContent.match(/(\d+)\s*\/\s*(\d+)/);var l=!!(m&&m[1]===m[2]);b.classList.toggle('on',l);nx.style.display=l?'none':''}
 upd();new MutationObserver(upd).observe(pos,{childList:true,characterData:true,subtree:true})})();
/* 이동 단추 통일: 모든 자료 화면 왼쪽 위에 [홈 · 자료 목록] (메뉴 페이지의 위치 표시줄과 같은 자리) */
(function(){var fh=document.getElementById('hj-home');if(!fh||document.querySelector('.hj-nav'))return;
 var A='<svg class="hj-i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
 var inClass=/\/class\/(index\.html)?$/.test(location.pathname);var lst=[].filter.call(document.querySelectorAll('a.tolist[href]'),function(a){return /(^|\/)index\.html$/.test(a.getAttribute('href'))})[0];
 var nav=document.createElement('nav');nav.className='hj-nav';nav.setAttribute('aria-label','이동');
 nav.innerHTML='<a class="hj-nh" href="'+fh.getAttribute('href')+'">'+A+'<path d="M3.5 10.5 12 3.8l8.5 6.7M5.5 9.2V20h13V9.2M10 20v-5.5h4V20"/></svg><span>홈</span></a>'+
  (inClass?'':'<a class="hj-nl" href="'+(lst?lst.getAttribute('href'):'index.html')+'">'+A+'<rect x="5.2" y="5" width="13.6" height="15.2" rx="2"/><path d="M9 3.8h6v2.6H9ZM8.8 11.2h6.4M8.8 14.8h4.4"/></svg><span>자료 목록</span></a>');
 var w=document.createElement('div');w.className='hj-navbar';
 function place(){var top=document.querySelector('#cover .hj-cvtop'),hdr=document.querySelector('header.top'),sn=document.querySelector('body>nav .wrap');
  if(top){if(nav.parentNode!==top){var dup=top.querySelector('a.tolist[href$="index.html"]');if(dup)dup.remove();top.insertBefore(nav,top.firstChild)}}
  else if(document.querySelector('header#bar')){var hb=document.querySelector('header#bar');if(nav.parentNode!==hb)hb.insertBefore(nav,hb.firstChild);if(w.parentNode)w.remove()}
  else if(hdr){nav.classList.add('hj-dark');if(nav.parentNode!==hdr)hdr.insertBefore(nav,hdr.firstChild);if(w.parentNode)w.remove()}
  else if(sn){if(nav.parentNode!==sn)sn.insertBefore(nav,sn.firstChild)}
  else if(document.querySelector('section.screen.on .topbar')){var tb=document.querySelector('section.screen.on .topbar');if(nav.parentNode!==tb)tb.insertBefore(nav,tb.firstChild);if(w.parentNode)w.remove()}
  else if(nav.parentNode!==w||!w.isConnected){w.appendChild(nav);var m=document.querySelector('main')||document.body;m.insertBefore(w,m.firstChild)}}
 place();document.documentElement.classList.add('hj-hasnav');
 var raf=0;new MutationObserver(function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;place()})}).observe(document.body,{childList:true,subtree:true});})();
/* 수학 앱: 긴 문장 카드는 넓은 화면에서 두 줄로 채워 배치 */
(function(){
 function fit(){if(!document.querySelector('header.top'))return;document.querySelectorAll('.opts:not([data-hjw])').forEach(function(o){var bs=o.querySelectorAll(':scope>.opt');if(!bs.length)return;var long=[].some.call(bs,function(b){return b.textContent.trim().length>24});o.dataset.hjw=long?'1':'0';if(long)o.classList.add('hj-wide')})}
 fit();new MutationObserver(fit).observe(document.body,{childList:true,subtree:true})})();
/* 학습 문제: '학습 문제' 안내 글자는 작게, 문제 문구는 크게 */
(function(){var q=document.querySelector('#cover .qbox');if(q&&!q.querySelector('.hj-qlab')){var br=q.querySelector('br');if(br&&br.parentNode===q){var s=document.createElement('span');s.className='hj-qlab';
  while(q.firstChild&&q.firstChild!==br)s.appendChild(q.firstChild);q.insertBefore(s,br);br.remove();var r=document.createElement('span');r.className='hj-qtxt';while(s.nextSibling)r.appendChild(s.nextSibling);q.appendChild(r)}}
 var g=document.getElementById('cGoal');if(g&&!g.querySelector('.hj-qlab')){var t=g.textContent,m=t.match(/^\s*학습 문제\s*[:：]\s*/);if(m){g.innerHTML='<span class="hj-qlab">학습 문제</span><span class="hj-qtxt"></span>';g.querySelector('.hj-qtxt').textContent=t.slice(m[0].length)}}})();
/* 문제를 다 풀면: '다음'(주 단추)과 '다시 풀기'(보조 단추)를 함께 */
(function(){var st=document.querySelector('#stage,#lesson');if(!st)return;
 function nextBtn(){return document.querySelector('#btnNext,#btnNext2,#next')}
 function fix(){[].forEach.call(st.querySelectorAll('button'),function(b){if(b.dataset.hjr||!/^\s*(다시 풀기|다시 하기|처음부터 다시)\s*$/.test(b.textContent))return;if(b.closest('.foot,.topbar,#hj-player'))return;var n=nextBtn();if(!n)return;b.dataset.hjr='1';
  var g=document.createElement('button');g.type='button';g.className='hj-gonext';g.innerHTML='다음으로 <svg class="hj-i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  g.onclick=function(){var x=nextBtn();if(x)x.click()};b.classList.add('hj-retry');var w=document.createElement('div');w.className='hj-rrow';b.before(w);w.appendChild(b);w.appendChild(g)})}
 fix();var raf=0;new MutationObserver(function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;fix()})}).observe(st,{childList:true,subtree:true})})();
/* 뒤집기 카드: 글이 길면 칸이 글에 맞춰 늘어나도록(글자가 칸 밖으로 나오지 않게) */
(function(){if(!document.querySelector('style')||!/\.rc\s*\{/.test(document.head.innerHTML))return;
 function fit(){var rows=new Map();document.querySelectorAll('.rc').forEach(function(rc){if(!rc.offsetParent)return;rc.style.minHeight='';var need=0;
  rc.querySelectorAll('.f').forEach(function(f){var r=document.createRange();r.selectNodeContents(f);var cs=getComputedStyle(f);need=Math.max(need,r.getBoundingClientRect().height+parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom)+parseFloat(cs.borderTopWidth)*2+8)});
  if(need>rc.clientHeight+2){rc.style.minHeight=need+'px'}
  var p=rc.parentElement;rows.set(p,Math.max(rows.get(p)||0,parseFloat(rc.style.minHeight)||rc.clientHeight))});
  rows.forEach(function(h,p){[].forEach.call(p.querySelectorAll(':scope>.rc'),function(rc){rc.style.minHeight=h+'px'})})}
 var raf=0;function q(){if(!raf)raf=requestAnimationFrame(function(){raf=0;fit()})}
 new MutationObserver(q).observe(document.body,{childList:true,subtree:true});addEventListener('resize',q);if(document.fonts)document.fonts.ready.then(q)})();
/* 우리 반 교실: 메뉴 칸마다 메인 화면과 같은 파스텔 색을 돌려 가며 */
(function(){if(!document.querySelector('header#bar'))return;var PAL=['#E9B730','#98C54A','#4DB283','#55B2E0','#9F86E3','#E784AF','#F0985A','#5C8EE6'];
 function paint(){document.querySelectorAll('.icons').forEach(function(g){var i=0;[].forEach.call(g.querySelectorAll(':scope>.ic'),function(b){b.style.setProperty('--acc',PAL[i++%PAL.length])})})}
 paint();var raf=0;new MutationObserver(function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;paint()})}).observe(document.body,{childList:true,subtree:true})})();
/* 첫 화면 순서 통일(국어처럼): 학년·학기·단원·차시 안내 → 학습 주제(제목) */
(function(){var cv=document.getElementById('cover');if(!cv)return;var t=cv.querySelector('h1.title');if(!t)return;
 var sub=document.getElementById('cSub');if(sub&&sub.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_PRECEDING){t.before(sub);return}
 var n=t.nextElementSibling;if(n&&n.matches('p.lead')&&!n.id){t.before(n)}})();
/* 글쓰기 도구 막대: 듣기 · 점검 · 정리 세 묶음으로 */
(function(){function tidy(){document.querySelectorAll('.wbar:not([data-hjt])').forEach(function(w){w.dataset.hjt='1';
  function grp(ids){var g=document.createElement('div');g.className='hj-wg';ids.forEach(function(id){var b=document.getElementById(id);if(b)g.appendChild(b)});return g.children.length?g:null}
  var c=document.getElementById('wCount');var gs=[grp(['wSpeak','wStop']),grp(['wCheck','wModel']),grp(['wCopy','wClear'])].filter(Boolean);
  gs.forEach(function(g){w.insertBefore(g,c||null)});var st=document.getElementById('wStop');if(st&&!st.getAttribute('aria-label')){st.setAttribute('aria-label','듣기 멈추기');st.title='멈추기'}})}
 tidy();var raf=0;new MutationObserver(function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;tidy()})}).observe(document.body,{childList:true,subtree:true})})();
/* 과학 앱(한 화면 보기): 첫 화면에 학년·학기·단원·차시와 주제, 너무 크게 키우지 않기 */
(function(){if(!document.getElementById('ovBar'))return;var hd=document.querySelector('header .wrap h1'),hp=document.querySelector('header .wrap p');
 var CAP=1.0;function cap(b){var CAP=document.documentElement.classList.contains('hs-swide')?1.3:1.0;var m=/scale\(([\d.]+)\)/.exec(b.style.transform||'');if(m&&+m[1]>CAP+0.001){b.style.transform='scale('+CAP+')';b.style.width=(100/CAP)+'%';b.style.marginLeft=((1-1/CAP)*50)+'%'}var mm=/scale\(([\d.]+)\)/.exec(b.style.transform||''),k=mm?+mm[1]:1,mb=k>1.001?Math.round(b.offsetHeight*(k-1))+'px':'';if(b.style.marginBottom!==mb)b.style.marginBottom=mb}
 new MutationObserver(function(ms){ms.forEach(function(r){if(r.target.classList&&r.target.classList.contains('fitbox'))cap(r.target)})}).observe(document.body,{attributes:true,attributeFilter:['style'],subtree:true})})();
/* 아이콘만 있던 ⏹ 단추에 '멈추기' 이름 */
(function(){var SV='<svg class="hj-i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="6.5" width="11" height="11" rx="2"/></svg>';
 function fix(){document.querySelectorAll('button').forEach(function(b){if(b.dataset.hjs)return;var t=b.textContent.replace(/[️\s]/g,'');if(t==='⏹'||t==='■'||t==='◼'){b.dataset.hjs='1';b.innerHTML=SV+'멈추기';b.classList.add('hj-ic');b.setAttribute('aria-label','멈추기')}})}
 fix();var raf=0;new MutationObserver(function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;fix()})}).observe(document.body,{childList:true,subtree:true})})();
/* 과학 앱: 국어·사회처럼 첫 화면(학년·학기·단원·차시 → 주제 → 학습 목표 → 수업 흐름 → 수업 시작) */
(function(){var bar=document.getElementById('ovBar');if(!bar||document.getElementById('hj-scover'))return;
 var hd=document.querySelector('header .wrap h1'),hp=document.querySelector('header .wrap p'),goal=document.querySelector('main p.goal');
 var tabs=[].slice.call(document.querySelectorAll('body>nav .wrap>a[href^="#s"]'));
 var cv=document.createElement('div');cv.id='hj-scover';cv.setAttribute('aria-label','수업 첫 화면');
 var gt=goal?(function(){var d=document.createElement('div');d.innerHTML=goal.innerHTML.replace(/<br\s*\/?>/gi,' ');return d.textContent})().replace(/\s+/g,' ').replace(/^\s*🎯?\s*학습 목표\s*/,'').trim():'';
 cv.innerHTML='<div class="hj-sc-in"><p class="hj-sc-info"></p><h1 class="hj-sc-title"></h1><div class="hj-cvpanel"><div class="qbox hj-sc-goal"><span class="hj-qlab">학습 목표</span><span class="hj-qtxt"></span></div>'+
  '<div class="hj-field"><span class="hj-flabel">수업 흐름</span><div class="plan" id="hjScPlan"></div></div></div>'+
  '<div class="hj-goRow"><button type="button" class="big-btn hj-sc-go">수업 시작</button></div></div>';
 cv.querySelector('.hj-sc-info').textContent=hp?hp.textContent.replace(/\s*·\s*만든 사람.*$/,''):'';
 cv.querySelector('.hj-sc-title').textContent=hd?hd.textContent.replace(/^\s*\d+\.\s*/,''):document.title;
 cv.querySelector('.hj-qtxt').textContent=gt;if(!gt)cv.querySelector('.hj-sc-goal').remove();
 var pl=cv.querySelector('#hjScPlan');tabs.forEach(function(a,i){var b=document.createElement('button');b.type='button';b.className='st';b.innerHTML='<span class="hj-sn">'+(i+1)+'</span><span class="hj-st"></span>';b.querySelector('.hj-st').textContent=a.textContent.trim();b.onclick=function(){hide();a.click()};pl.appendChild(b)});
 document.body.appendChild(cv);document.documentElement.classList.add('hj-sc-on');
 function hide(){document.documentElement.classList.remove('hj-sc-on')}
 function showC(){document.documentElement.classList.add('hj-sc-on');window.scrollTo(0,0)}
 cv.querySelector('.hj-sc-go').onclick=function(){hide();var f=tabs[0];if(f)f.click()};
 var hb=document.createElement('button');hb.type='button';hb.id='hjScHome';hb.className='hj-ic';hb.innerHTML='<svg class="hj-i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10.5 12 3.8l8.5 6.7M5.5 9.2V20h13V9.2M10 20v-5.5h4V20"/></svg>첫 화면';hb.onclick=showC;bar.insertBefore(hb,bar.firstChild);
})();
(function(){var n=document.querySelector('body>nav');if(!n||!document.getElementById('ovBar'))return;function m(){document.documentElement.style.setProperty('--hj-navh',n.offsetHeight+'px')}m();addEventListener('resize',m)})();
/* 과학 앱: 실험 안쪽의 '이전 단계/다음 단계'를 아래 막대의 이전/다음으로 합치기 */
(function(){var ovN=document.getElementById('ovNext'),ovP=document.getElementById('ovPrev');if(!ovN||!ovP)return;
 var inN=document.querySelector('section #next'),inP=document.querySelector('section #prev');if(!inN||!inP)return;
 var row=inN.parentElement;if(row===inP.parentElement){row.classList.add('hj-innernav');document.documentElement.classList.add('hj-merge-steps')}else return;
 var sec=inN.closest('section');
 function vis(){return sec.classList.contains('cur')&&sec.getBoundingClientRect().height>0&&document.body.classList.contains('ov')&&[].some.call(sec.querySelectorAll('.lab'),function(l){return !l.hidden&&l.offsetParent})}
 function pos(){var sp=sec.querySelectorAll('.steps span'),i=-1;sp.forEach(function(s,k){if(s.classList.contains('now'))i=k});return {i:i,n:sp.length}}
 function hint(){var f=sec.querySelector('.lab:not([hidden]) .fb');var t='먼저 이 단계 활동을 해 봐요.';if(f){f.textContent=t;f.className='fb info'}else alert(t)}
 ovN.addEventListener('click',function(e){if(!vis())return;var p=pos();if(p.i<0||p.i>=p.n-1)return;e.stopImmediatePropagation();e.preventDefault();if(inN.disabled)hint();else inN.click()},true);
 ovP.addEventListener('click',function(e){if(!vis())return;var p=pos();if(p.i<=0)return;e.stopImmediatePropagation();e.preventDefault();inP.click()},true);
 /* 실험 단계 중에는 아래 '다음'이 잠긴 것처럼 보이지 않게 */
 new MutationObserver(function(){if(vis()){var p=pos();if(p.i>=0&&p.i<p.n-1)ovN.disabled=false}}).observe(document.getElementById('ovPos'),{childList:true,subtree:true,characterData:true});
})();
/* 헷갈리는 이름 정리: 같은 말이 다른 일을 하지 않게 */
(function(){var R=[['#btnLinks',/^\s*자료\s*$/,'자료 보기'],['#ovHome',/^\s*목록\s*$/,'단계 목록'],['#ovFull',/^\s*전체\s*$/,'전체 보기'],['#ovFull',/^\s*한 화면\s*$/,'한 화면 보기']];
 function fix(){R.forEach(function(r){var el=document.querySelector(r[0]);if(!el)return;[].forEach.call(el.childNodes,function(n){if(n.nodeType===3&&r[1].test(n.nodeValue))n.nodeValue=r[2]})})}
 fix();R.forEach(function(r){var el=document.querySelector(r[0]);if(el)new MutationObserver(fix).observe(el,{childList:true,characterData:true,subtree:true})})})();
/* 과학 앱: 놀이·문제를 다 풀어 '다시 하기'가 나오면 옆에 '다음으로'도 함께 */
(function(){var ov=document.getElementById('ovNext');if(!ov)return;var RX=/^\s*(🔄\s*)?다시\s*(하기|풀기)\s*$/;
 function go(){var e=document.getElementById('hjEnd');if(e&&e.classList.contains('on'))e.click();else ov.click()}
 function fix(){document.querySelectorAll('main section button').forEach(function(b){if(b.classList.contains('hj-gonext'))return;var m=RX.test(b.textContent),n=b.nextElementSibling,has=n&&n.classList.contains('hj-gonext');
  if(m&&!has){var g=document.createElement('button');g.type='button';g.className='hj-gonext';g.innerHTML='다음으로 <svg class="hj-i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';g.onclick=go;var w=b.parentElement.classList.contains('hj-rrow')?b.parentElement:null;if(!w){w=document.createElement('span');w.className='hj-rrow';b.before(w);w.appendChild(b)}w.appendChild(g);b.classList.add('hj-retry')}
  else if(!m&&has){n.remove();b.classList.remove('hj-retry')}})}
 fix();var raf=0;new MutationObserver(function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;fix()})}).observe(document.querySelector('main')||document.body,{childList:true,subtree:true,characterData:true})})();
/* 국어·사회 진행 화면: 내용이 적으면 화면에 맞춰 알맞게 키우기(최대 1.35배), 많으면 그대로 */
(function(){var st=document.getElementById('stage'),bd=st&&st.querySelector('#body');if(!bd||!('zoom' in document.body.style))return;
 function fit(){if(!st.classList.contains('on'))return;bd.style.zoom='';bd.style.width='';if(document.documentElement.classList.contains('hs'))return;/* 새 껍데기(shell.js)는 무대 크기가 달라 키우지 않음 */
  var vw=window.innerWidth,target=Math.min(1120,vw*0.94),foot=st.querySelector('.foot'),top=bd.getBoundingClientRect().top;
  var availH=window.innerHeight-top-(foot?foot.offsetHeight:60)-28;var ks=[].filter.call(bd.children,function(c){return c.offsetParent});if(!ks.length)return;var h=ks[ks.length-1].getBoundingClientRect().bottom-ks[0].getBoundingClientRect().top+16;if(h<40||availH<200)return;
  var w=Math.max.apply(null,[].map.call(bd.children,function(c){return c.getBoundingClientRect().width}).concat([1]));
  var k=Math.min(1.2,availH/h,(target*0.98)/w);if(k<1.04)return;k=Math.floor(k*100)/100;
  bd.style.width=(target/k)+'px';bd.style.zoom=k;
  var h2=(ks[ks.length-1].getBoundingClientRect().bottom-ks[0].getBoundingClientRect().top+16);if(h2>availH+4){k=Math.max(1,Math.floor(k*availH/h2*100)/100);bd.style.width=(target/k)+'px';bd.style.zoom=k}}
 var raf=0;function q(){cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){setTimeout(fit,30)})}
 new MutationObserver(q).observe(bd,{childList:true});new MutationObserver(q).observe(st,{attributes:true,attributeFilter:['class']});addEventListener('resize',q);if(document.fonts)document.fonts.ready.then(q)})();
/* 과학 앱: 사진이 두 장 이상 이어지면 나란히(사진 위, 설명 아래) 놓아 한 화면에 들어오게 */
(function(){if(!document.getElementById('ovBar'))return;
 document.querySelectorAll('main section').forEach(function(sec){var kids=[].slice.call(sec.querySelectorAll('figure.photo'));var done=new Set();
  kids.forEach(function(f){if(done.has(f)||f.parentElement.classList.contains('gallery')||/(^|\s)gal\w*(\s|$)/.test(f.parentElement.className)||f.parentElement.classList.contains('hj-pgrid'))return;var run=[f],n=f.nextElementSibling;while(n&&n.matches('figure.photo')){run.push(n);n=n.nextElementSibling}
   if(run.length<2)return;var g=document.createElement('div');g.className='hj-pgrid';f.before(g);run.forEach(function(x){done.add(x);g.appendChild(x)})})})})();
/* 낱말이 줄 끝에서 끊기지 않게: '·', '-', '(', ')', '/'로 붙은 말 사이에 줄바꿈 금지 표시(보이지 않는 글자) */
/* hj-copy-clean · 줄 끊김 방지 글자(U+2060)는 화면에만: 복사·붙여 넣기 때는 빼서, 보이는 글과 똑같이 붙여 넣어지게 */
document.addEventListener('copy',function(e){try{var t=String(getSelection());if(!/[\u2060\u2063]/.test(t)||!e.clipboardData)return;e.clipboardData.setData('text/plain',t.replace(/[\u2060\u2063]/g,''));e.preventDefault()}catch(_){}});
(function(){var WJ='⁠',SKIP='script,style,textarea,input,select,option,svg,code,pre,[contenteditable],.hj-em';
 var RX=/([^\s⁠])([·‧\-–\/(])(?=[^\s⁠])|([^\s⁠(])([)])(?=[^\s⁠.,!?·])/g;
 function fix(n){var v0=n.nodeValue;if(!/[·‧\-–\/()]/.test(v0))return;if(/^https?:|www\.|@/.test(v0.trim()))return;var v=v0.replace(/\u2060/g,'');
  var t=v.replace(/\S+/g,function(k){return k.length>7?k.replace(/(\S)([·‧])/g,'$1'+WJ+'$2'):k.replace(/(\S)([·‧–\/])(?=\S)/g,'$1'+WJ+'$2'+WJ)}).replace(/([가-힣A-Za-z0-9])-(?=[가-힣A-Za-z0-9])/g,'$1'+WJ+'-'+WJ).replace(/(\S)\((?=\S)/g,'$1'+WJ+'(').replace(/\)(?=[가-힣])/g,')'+WJ);
  if(t!==v0)n.nodeValue=t}
 function run(root){if(!root)return;if(root.nodeType===3){var p=root.parentElement;if(p&&!p.closest(SKIP))fix(root);return}if(root.nodeType!==1||root.closest(SKIP))return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.parentElement&&!n.parentElement.closest(SKIP)?1:2}}),a=[],n;while(n=w.nextNode())a.push(n);a.forEach(fix)}
 run(document.body);var q=new Set(),raf=0;new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData'){q.add(m.target)}else m.addedNodes.forEach(function(x){q.add(x)})});if(!raf)raf=requestAnimationFrame(function(){raf=0;var a=Array.from(q);q.clear();a.forEach(function(x){if(x.isConnected)run(x)})})}).observe(document.body,{childList:true,subtree:true,characterData:true})})();
/* 수업 흐름·활동 단위 막대: 칸이 좁아져 낱말이 끊기면 두세 줄로 고르게 나누기 */
(function(){var SEL='#cover #plan,#cover #cPlan,#hjScPlan,#cover #segTeam>.seg';
 function lay(){document.querySelectorAll(SEL).forEach(function(g){if(!g.offsetParent)return;var n=g.children.length;if(!n)return;g.style.gridAutoFlow='row';
  var w=g.clientWidth,min=g.matches('.seg')?92:126,rows=1;while(rows<4&&w/Math.ceil(n/rows)<min)rows++;var c=Math.ceil(n/rows);
  g.style.gridTemplateColumns='repeat('+c+',minmax(0,1fr))';g.classList.toggle('hj-multi',rows>1)})}
 lay();addEventListener('resize',function(){clearTimeout(lay.t);lay.t=setTimeout(lay,80)});if(document.fonts)document.fonts.ready.then(lay);
 new MutationObserver(function(){clearTimeout(lay.t);lay.t=setTimeout(lay,30)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})})();
(function(){function chk(){document.querySelectorAll('.screen .topbar>.steps,.screen .topbar>.stagebar').forEach(function(s){s.classList.toggle('hj-ovf',s.scrollWidth>s.clientWidth+4&&s.scrollLeft+s.clientWidth<s.scrollWidth-4)})}
 chk();addEventListener('resize',chk);document.addEventListener('scroll',chk,true);new MutationObserver(function(){clearTimeout(chk.t);chk.t=setTimeout(chk,50)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})})();
/* 홍지희 버전처럼 화면 전체를 키우는 자료: 키운 비율을 단추 크기 계산에 알려 주기 */
(function(){function z(){var v=parseFloat(document.documentElement.style.zoom||getComputedStyle(document.documentElement).zoom)||1;document.documentElement.style.setProperty('--hjz',v)}z();addEventListener('resize',function(){setTimeout(z,60)});new MutationObserver(z).observe(document.documentElement,{attributes:true,attributeFilter:['style']})})();
/* 「국어」 223쪽 3번 (2) 같은 쪽수 표시는 한 덩어리로(중간에서 줄이 바뀌지 않게) */
(function(){var RX=/\(?「[^」]{1,12}」(?:\s*\d+(?:\s*[~∼-]\s*\d+)?쪽)?(?:\s*\d+번)?(?:\s*\(\d+\))?\)?|(?:교과서|지도서|실험관찰)\s*\d+(?:\s*[~∼-]\s*\d+)?쪽(?:\s*\d+번)?/g,SKIP='script,style,textarea,input,option,svg';
 function fix(n){var v=n.nodeValue;if(v.indexOf('쪽')<0&&v.indexOf('「')<0)return;var t=v.replace(RX,function(m){return m.replace(/ /g,' ')});if(t!==v)n.nodeValue=t}
 function run(r){if(!r)return;if(r.nodeType===3){if(r.parentElement&&!r.parentElement.closest(SKIP))fix(r);return}if(r.nodeType!==1||r.closest(SKIP))return;var w=document.createTreeWalker(r,4),n,a=[];while(n=w.nextNode())if(!n.parentElement.closest(SKIP))a.push(n);a.forEach(fix)}
 run(document.body);new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData')run(m.target);else m.addedNodes.forEach(run)})}).observe(document.body,{childList:true,subtree:true,characterData:true})})();
/* 돋보기 단추: 누르면 펼쳐지고, 다시 누르면 닫히게 */
(function(){var b=document.getElementById('zoomBtn'),z=document.getElementById('zoom');if(!b||!z)return;
 b.addEventListener('click',function(e){if(!z.hidden&&b.dataset.open){e.stopImmediatePropagation();z.hidden=true;b.dataset.open='';b.lastChild.nodeValue=' 돋보기로 보기';return}setTimeout(function(){if(!z.hidden){b.dataset.open='1';b.lastChild.nodeType===3&&(b.lastChild.nodeValue=' 돋보기 닫기');z.scrollIntoView({block:'nearest',behavior:'smooth'})}},0)},true)})();
/* 그림(SVG) 속 글자 지키기: ① 말풍선·이름표보다 글이 길면 글자를 줄여 칸 안에 ② 다른 도형에 가려지면 글자를 맨 위로 */
(function(){var NS='http://www.w3.org/2000/svg';
 function paints(e){var s=getComputedStyle(e);if(s.visibility==='hidden'||+s.opacity===0)return false;var f=s.fill,st=s.stroke;var fo=+s.fillOpacity;var noFill=(!f||f==='none'||/rgba\(.*,\s*0\)$/.test(f)||f==='transparent'||fo===0);var noStroke=(!st||st==='none'||+s.strokeOpacity===0||parseFloat(s.strokeWidth)===0);return !(noFill&&noStroke)}
 function fitBubble(t){if(t.dataset.hjFit)return;t.dataset.hjFit='1';var p=t.previousElementSibling,box=null;for(var i=0;i<3&&p;i++,p=p.previousElementSibling){if(p.tagName==='rect'){box=p;break}}if(!box)return;
  try{var b=t.getBBox(),rx=+box.getAttribute('x')||0,rw=+box.getAttribute('width')||0,ry=+box.getAttribute('y')||0,rh=+box.getAttribute('height')||0;if(!rw||!rh)return;
   var cy=b.y+b.height/2;if(cy<ry||cy>ry+rh||b.x<rx-4||b.x>rx+rw)return;var anchor=t.getAttribute('text-anchor')||'start';var room=anchor==='middle'?rw-12:(rx+rw-6)-b.x;if(b.width<=room+1)return;
   var fs=parseFloat(getComputedStyle(t).fontSize)||16;var k=Math.max(.68,room/b.width);t.setAttribute('font-size',(fs*k).toFixed(1));t.style.fontSize=(fs*k).toFixed(1)+'px';
   b=t.getBBox();if(b.width>room+1){box.setAttribute('width',(rw+(b.width-room)+8).toFixed(0))}}catch(e){}}
 function run(){document.querySelectorAll('svg text').forEach(function(t){if(!t.getBoundingClientRect().width)return;fitBubble(t)});
}
 var tm=0;function q(){clearTimeout(tm);tm=setTimeout(run,250)}
 if(document.fonts)document.fonts.ready.then(q);addEventListener('load',q);addEventListener('resize',q);addEventListener('scroll',q,true);
 new MutationObserver(function(ms){if(ms.some(function(m){return !(m.target.closest&&m.target.closest('#hj-player'))}))q()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','class']});})();
(function(){var bar=document.getElementById('ovBar');if(!bar)return;function m(){var r=bar.getBoundingClientRect();document.documentElement.style.setProperty('--hjbar',Math.round(window.innerHeight-r.top+8)+'px')}m();addEventListener('resize',m);new MutationObserver(m).observe(bar,{childList:true,subtree:true,attributes:true})})();
/* 제목·질문 줄바꿈: 쉼표·마침표로 나뉜 말 덩어리는 한 줄에 두고, 덩어리 사이에서 줄을 바꾼다
   (예: "…살펴보고, / 공부할 차례를 정해 봐요.")  U+2063(보이지 않는 구분 기호)을 넣으면 그 자리도 덩어리 경계가 된다 */
(function(){var SEL='h1,h2,h3,h4,.hd,.ask,.title,.lead,.big,.sit,.qtext,.hj-sc-title,.hj-sc-goal,p.jua,.goal,.q,.clue,#clue,.qbox,.bq,.goalbox',RX=/[^,.!?⁣]+(?:[,.!?]+|⁣|$)/g;
 function bad(el){return el.closest('svg,button,a,textarea,[contenteditable],.hj-contact,nav,.hj-cl')}
 function splitText(t){var v=t.nodeValue;if(v.length>200||!/([,.!?]\s+\S|⁣)/.test(v.trim()))return;var parts=v.match(RX);if(!parts||parts.length<2)return;
  var lead=(parts[0].match(/^[\s,.!?·)」』”’]+/)||[''])[0];
  var mg=[];parts.forEach(function(p){var tr=p.replace(/\u2063/g,'').trim();if(!mg.length){mg.push(p);return}
   var prev=mg[mg.length-1],ptr=prev.replace(/\u2063/g,'').trim();
   if(/^\([^()]{0,12}\)[.!?]?$/.test(tr)&&!/\u2063$/.test(prev)){mg[mg.length-1]=prev+p;return}
   if(ptr.length<7&&!/\u2063/.test(prev)){mg[mg.length-1]=prev+p;return}
   mg.push(p)});parts=mg;if(parts.length<2)return;
  var f=document.createDocumentFragment();parts.forEach(function(p,k){var mk=/⁣/.test(p);p=p.replace(/⁣/g,'');var m=p.match(/^(\s*)([\s\S]*?)(\s*)$/);if(m[1])f.appendChild(document.createTextNode(m[1]));
   if(m[2]){if(k===0&&lead&&m[2].indexOf(lead.trim())===0&&lead.trim()){f.appendChild(document.createTextNode(lead.trim()));m[2]=m[2].slice(lead.trim().length).replace(/^\s+/,' ')}var s=document.createElement('span');s.className='hj-cl'+(m[2].length>24?' lg':'');s.textContent=m[2];f.appendChild(s)}if(m[3])f.appendChild(document.createTextNode(m[3]));else if(mk&&k<parts.length-1)f.appendChild(document.createTextNode(' '))});
  t.parentNode.replaceChild(f,t)}
 function fix(el){if(bad(el)||el.querySelector('br'))return;var c=[].slice.call(el.childNodes);c.forEach(function(n){if(n.nodeType===3)splitText(n)})}
 function run(r){if(!r||r.nodeType!==1)return;if(r.matches(SEL))fix(r);r.querySelectorAll(SEL).forEach(fix)}
 var st=document.createElement('style');st.textContent='.hj-cl{display:inline-block;max-width:100%}.hj-cl.lg{display:inline}';document.head.appendChild(st);
 run(document.body);var q=new Set(),raf=0;new MutationObserver(function(ms){ms.forEach(function(m){var t=m.target.nodeType===3?m.target.parentElement:m.target;if(t)q.add(t.matches&&t.matches(SEL)?t:(t.closest?t.closest(SEL)||t:t))});
  if(!raf)raf=requestAnimationFrame(function(){raf=0;var a=Array.from(q);q.clear();a.forEach(function(x){if(x.isConnected)run(x)})})}).observe(document.body,{childList:true,subtree:true,characterData:true})})();
/* 과목 색: 주소에서 과목을 읽어 html에 표시 */
(function(){var m=location.pathname.match(/\/(korean|math|social|science)\//);if(m)document.documentElement.setAttribute('data-hjsubj',m[1])})();
/* 수학게임 방은 강조색 하나로(2026-10-29 디자인팀: 방마다 색이 달라 한 제품처럼 안 보임) */
/* 기초 학습 방 표시(2026-10-29 기초 학습관 다시 손보기) */
(function(){var m=location.pathname.match(/\/common\/(hanja|music|arith|dictation|words)\/(?!index\.html)[^\/]+\.html$/)||location.pathname.match(/\/project\/(global)\/(?!index\.html)[^\/]+\.html$/);if(m){document.documentElement.classList.add('hj-basic');document.documentElement.setAttribute('data-hjbasic',m[1])}})();
/* 탐구 실험관 주소 끝 #e3(실험 id)이면 그 실험을 바로 엶 — 홍지희 버전 실험 단계의 '탐구 실험관에서 해 보기' 단추(_build/explore/hong_links.py) */
(function(){if(!/\/science\/explore\//.test(location.pathname))return;var m,n,back;
function start(){m=/^#([a-z][\w-]*)$/.exec(location.hash);if(!m)return;n=0;back=0;setTimeout(go,0)}window.addEventListener('hashchange',start);
function go(){var b=document.querySelector('[data-pick="'+m[1]+'"]');if(b){b.click();try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}return}
var c=document.getElementById('lbChoose');if(c&&!back){back=1;c.click()}if(++n<30)setTimeout(go,120)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()})();
(function(){if(/\/project\/(creative|mathgame|thinking|mathpeople|mathtools|classgraph|magic|mathdict|mathplay|escape|mathart|estimate|lifemath|quizshow|coding|daily|mathboard)\/|\/break\/board\//.test(location.pathname))document.documentElement.classList.add('hj-mroom')})();
/* 과학 한 화면 보기: 글의 위계 정리
   - '활동 이름표 + 큰 제목'을 한 줄로
   - 안내 글(상황 설명)은 작게, 마지막 '~골라요/~써 봐요' 같은 할 일 문장은 크게 따로 */
(function(){if(!document.body.classList.contains('ov')&&!document.getElementById('ovBar'))return;
 var VERB=/(골라요|골라 봐요|고르세요|써요|써 봐요|써 보세요|적어요|적어 봐요|눌러요|눌러 봐요|눌러 보세요|찾아요|찾아 봐요|찾아보세요|세어 봐요|옮겨요|옮겨 봐요|답해요|넣어요|넣어 봐요|표시해요|말해 봐요|맞혀요|맞혀 봐요|이어요|이어 봐요|정해요|그려요|그려 봐요|만들어 봐요|비교해 봐요|분류해 봐요|나누어 봐요|살펴봐요|살펴보세요|관찰해요|관찰해 봐요|확인해요|확인해 봐요|예상해 봐요|생각해 봐요|정리해 봐요)[.!]?$/;
 function copyState(from,to){for(var k in from.dataset)to.dataset[k]=from.dataset[k];if(from.classList.contains('ovhide'))to.classList.add('ovhide')}
 function run(){document.querySelectorAll('main section').forEach(function(sec){var b=sec.querySelector(':scope > .fitbox')||sec;
  var st=b.querySelector(':scope > .stage'),h2=b.querySelector(':scope > h2');
  if(st&&h2&&st.nextElementSibling===h2&&!st.closest('.hj-head')){var hd=document.createElement('div');hd.className='hj-head';hd.dataset.always='1';st.before(hd);hd.appendChild(st);hd.appendChild(h2)}
  b.querySelectorAll(':scope > p').forEach(function(p){if(p.dataset.hjp||p.matches('.fb,.tip,.jua,.goal,.hj-src')||p.id)return;p.dataset.hjp='1';
   var h=p.innerHTML.trim(),txt=p.textContent.trim();if(txt.length<8)return;
   var cut=-1,re=/[.!?]\s+(?=[^<>]*(?:<|$))/g,m;while(m=re.exec(h))cut=m.index+1;
   if(cut>0){var last=h.slice(cut).trim(),tmp=document.createElement('div');tmp.innerHTML=last;
    if(VERB.test(tmp.textContent.trim())){var g=document.createElement('p');g.className='hj-guide';g.innerHTML=h.slice(0,cut);copyState(p,g);g.dataset.hjp='1';p.before(g);p.innerHTML=last;p.classList.add('hj-task');return}
    p.classList.add('hj-guide');return}
   if(VERB.test(txt))p.classList.add('hj-task');else p.classList.add('hj-guide')})})}
 run();setTimeout(run,400);if(document.fonts)document.fonts.ready.then(function(){setTimeout(run,100)})})();
/* 홍지희 버전 진행 화면: 활동 이름표(.sthead)와 질문 제목(#hd)을 과학처럼 한 줄로 */
(function(){var L=document.getElementById('lesson');if(!L)return;function w(){var st=L.querySelector('.sthead'),hd=L.querySelector('#hd');
 if(!st||!hd||st.parentElement.classList.contains('hj-head2'))return;if(st.nextElementSibling!==hd)return;var d=document.createElement('div');d.className='hj-head2';st.before(d);d.appendChild(st);d.appendChild(hd)}
 w();new MutationObserver(w).observe(L,{childList:true})})();
/* 홍지희 버전 첫 화면: 여러 차시에 걸친 '주제 프로젝트 지도'와 '오늘 수업'을 구분해서 보여 주기 */
(function(){var m=document.getElementById('cMap');if(!m||m.dataset.hjlab)return;m.dataset.hjlab='1';
 var ns=[].map.call(m.querySelectorAll('a,.cur'),function(e){var x=e.textContent.match(/(\d+)(?:~(\d+))?차시/);return x?[+x[1],+(x[2]||x[1])]:null}).filter(Boolean);
 var cur=m.querySelector('.cur'),ct=cur?(cur.textContent.match(/^\s*([\d~]+차시)/)||[])[1]:'';
 if(ns.length){var a=Math.min.apply(0,ns.map(function(n){return n[0]})),b=Math.max.apply(0,ns.map(function(n){return n[1]}));
  var h=document.createElement('div');h.className='hj-maplab';h.innerHTML='<b>주제 프로젝트 지도</b><span>'+a+'~'+b+'차시 동안 여러 날에 걸쳐 함께 해요'+(ct?' · 오늘은 <em>'+ct+'</em>':'')+'</span>';m.before(h)}
 if(cur&&!cur.querySelector('.hj-today')){var t=document.createElement('i');t.className='hj-today';t.textContent='오늘';cur.prepend(t)}
 document.querySelectorAll('#cover .hj-flabel').forEach(function(l){if(l.textContent.trim()==='수업 흐름')l.textContent='오늘 수업 흐름'})})();
/* 문제 보기 통일: 앞의 '1. 2.' 글자는 지우고(①②③④는 CSS가 붙임), 모두 왼쪽 정렬 */
(function(){var SEL='.opts2,.qz .opts,body.ov section #quiz .pick,body.ov section #perf .pick,body.ov section .qz .pick';
 function lab(g){var bs=[].filter.call(g.children,function(c){return c.tagName==='BUTTON'});if(bs.length<2)return;
  bs.forEach(function(b){var t=b.firstChild;while(t&&t.nodeType===3&&!t.nodeValue.trim())t=t.nextSibling;if(t&&t.nodeType===3&&/^\s*\d+\.\s/.test(t.nodeValue))t.nodeValue=t.nodeValue.replace(/^\s*\d+\.\s*/,'')});
  var lens=bs.map(function(b){return b.textContent.replace(/\s+/g,' ').trim().length}),long=lens.some(function(n){return n>10});g.classList.toggle('hj-xlong',lens.some(function(n){return n>16}));
  long=true;/* 2026-10-02 선생님 요청: 보기는 길이와 상관없이 모두 왼쪽 정렬 */
  g.classList.add('hj-optg');g.classList.toggle('hj-long',long);g.classList.toggle('hj-short',!long)}
 function run(){document.querySelectorAll(SEL).forEach(lab)}
 run();var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,30)}).observe(document.body,{childList:true,subtree:true})})();
/* 과학 앱 메뉴 위치를 국어·사회와 같게: 위 오른쪽 = 도구(첫 화면·단계 목록·전체 보기), 아래 가운데 = 몇 번째, 아래 오른쪽 = 이전·다음 */
(function(){var bar=document.getElementById('ovBar'),nav=document.querySelector('body>nav');if(!bar||!nav)return;
 function lay(){var w=nav.querySelector('.wrap')||nav;var t=w.querySelector('.hj-sctools');if(!t){t=document.createElement('div');t.className='hj-sctools';w.appendChild(t)}
  ['hjScHome','ovHome','ovFull'].forEach(function(id){var b=document.getElementById(id);if(b&&b.parentElement!==t)t.appendChild(b)});
  var pn=bar.querySelector('.hj-pn');if(!pn){pn=document.createElement('div');pn.className='hj-pn';bar.appendChild(pn)}
  ['ovPrev','ovNext','hjEnd'].forEach(function(id){var b=document.getElementById(id);if(b&&b.parentElement!==pn)pn.appendChild(b)});
  document.documentElement.classList.add('hj-scmenu')}
 lay();setTimeout(lay,300);setTimeout(lay,1200)})();
/* 모르는 낱말 사전: 글자를 끌어 고르거나 두 번 누르면 '사전' 단추가 뜨고, 누르면 네이버 국어사전이 작은 창으로 열린다 */
(function(){if(window.__hjDict)return;window.__hjDict=1;
 var b=document.createElement('button');b.type='button';b.id='hj-dict';b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><circle cx="11" cy="10" r="3"/><path d="m13.2 12.2 2.3 2.3"/></svg><span>사전</span>';
 b.setAttribute('aria-label','고른 낱말을 사전에서 찾기');b.hidden=true;document.body.appendChild(b);
 var st=document.createElement('style');st.textContent='#hj-dict{position:fixed;z-index:9999;display:inline-flex;align-items:center;gap:5px;padding:7px 13px;border-radius:999px;border:0;background:var(--hjs,#2A221C);color:#fff;font:700 15px/1 Pretendard,sans-serif;box-shadow:0 6px 18px -6px rgba(0,0,0,.45);cursor:pointer}#hj-dict[hidden]{display:none!important}#hj-dict::after{content:"";position:absolute;left:50%;bottom:-6px;margin-left:-6px;border:6px solid transparent;border-bottom:0;border-top-color:var(--hjs,#2A221C)}';document.head.appendChild(st);
 var word='';
 function clean(t){t=(t||'').replace(/[⁠⁣]/g,'').trim().replace(/^[^\w가-힣]+|[^\w가-힣]+$/g,'');return t}
 function show(){var s=getSelection();if(!s||s.isCollapsed||!s.rangeCount){b.hidden=true;return}
  var n=s.anchorNode&&(s.anchorNode.nodeType===3?s.anchorNode.parentElement:s.anchorNode);if(n&&n.closest('input,textarea,[contenteditable],#hj-dict')){b.hidden=true;return}
  var t=clean(s.toString());if(!t||t.length>20||/\n/.test(t)||!/[가-힣A-Za-z]/.test(t)){b.hidden=true;return}
  word=t;var r=s.getRangeAt(0).getBoundingClientRect();if(!r.width&&!r.height){b.hidden=true;return}
  b.hidden=false;var w=b.offsetWidth,x=Math.min(innerWidth-w-8,Math.max(8,r.left+r.width/2-w/2)),y=r.top-b.offsetHeight-10;if(y<8)y=r.bottom+10;b.style.left=x+'px';b.style.top=y+'px'}
 var t=0;document.addEventListener('selectionchange',function(){clearTimeout(t);t=setTimeout(show,250)});
 addEventListener('scroll',function(){b.hidden=true},true);
 b.addEventListener('mousedown',function(e){e.preventDefault()});
 b.addEventListener('click',function(){if(!word)return;var u='https://ko.dict.naver.com/#/search?query='+encodeURIComponent(word);
  var w=Math.min(520,screen.availWidth-40),h=Math.min(760,screen.availHeight-60);var win=window.open(u,'hjdict','width='+w+',height='+h+',left='+(screen.availWidth-w-20)+',top=40');if(!win)location.href=u;b.hidden=true})})();
/* ①②③ 번호가 붙은 줄: 두 줄이 되면 번호 아래는 비우고 글 첫머리에 맞춰 정렬, 끝의 (괄호 설명)은 다음 줄로 */
(function(){var RX=/^\s*([①-⑳])\s*/;
 function fix(el){if(el.dataset.hjhang||el.closest('svg,textarea,[contenteditable],.hj-optg'))return;var n=el.firstChild;
  while(n&&((n.nodeType===3&&!n.nodeValue.trim())||(n.nodeType===1&&n.tagName==='INPUT')))n=n.nextSibling;
  if(!n||n.nodeType!==3||!RX.test(n.nodeValue))return;el.dataset.hjhang='1';
  var m=n.nodeValue.match(RX);n.nodeValue=n.nodeValue.slice(m[0].length);
  var num=document.createElement('span');num.className='hj-cn';num.textContent=m[1];
  var tx=document.createElement('span');tx.className='hj-ct';var c=n;while(c){var nx=c.nextSibling;tx.appendChild(c);c=nx}
  var last=tx.lastChild;if(last&&last.nodeType===3){var pm=last.nodeValue.match(/^([\s\S]*[.!?。])\s+(\([^()]+\))\s*$/);if(pm){last.nodeValue=pm[1];var ps=document.createElement('span');ps.className='hj-paren';ps.textContent=pm[2];tx.appendChild(ps)}}
  el.appendChild(num);el.appendChild(tx);el.classList.add('hj-hang')}
 function run(){document.querySelectorAll('label,li,p').forEach(fix)}
 run();var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,40)}).observe(document.body,{childList:true,subtree:true})})();
/* '(알맞은 것을 모두 고르세요)'는 통째로 다음 줄로, 질문에 이미 같은 말이 있으면 빼기 */
(function(){function run(){document.querySelectorAll('.hd>small').forEach(function(s){if(!/모두 고르세요/.test(s.textContent))return;var p=s.parentElement,pre=p.textContent.replace(s.textContent,'');
  if(/모두 고르세요/.test(pre)){s.remove();return}s.classList.add('hj-sub2')})}
 run();var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,30)}).observe(document.body,{childList:true,subtree:true})})();
/* '첫 화면'(이 차시의 처음) 단추는 '차시 처음'으로 이름과 모양을 바꿔, 사이트 '홈'과 헷갈리지 않게 */
(function(){var IC='<svg class="hj-i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5v14"/><path d="M19 6 9 12l10 6z"/></svg>';
 function run(){document.querySelectorAll('button,a').forEach(function(b){if(b.dataset.hjfirst||b.closest('.hj-nav'))return;var t=b.textContent.replace(/\s+/g,'').trim();
  if(t==='첫화면'){b.dataset.hjfirst='1';b.innerHTML=IC+'<span>차시 처음</span>';b.classList.add('hj-ic');b.title='이 차시의 첫 화면(학습 문제·수업 흐름)으로 돌아가요';b.setAttribute('aria-label','이 차시의 첫 화면으로')}})}
 run();setTimeout(run,500);var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,60)}).observe(document.body,{childList:true,subtree:true})})();
/* 검정 교과서 과목(수학·사회·과학)은 학교마다 교과서가 달라서 교과서 쪽수를 보이지 않게 (국어는 국정이라 그대로) */
(function(){var sj=document.documentElement.getAttribute('data-hjsubj');if(!sj||sj==='korean')return;
 var B='(?:교과서|「(?:과학|사회|수학|실험관찰|수학 익힘|사회과 부도)」)',P='[\\s\\u2060]*\\d+(?:[\\s\\u2060]*[~∼\\-–][\\s\\u2060]*\\d+)?쪽(?:[\\s\\u2060]*\\d+번)?(?:[\\s\\u2060]*\\(\\d+\\))?',S='[\\s\\u2060]*[·•][\\s\\u2060]*';
 var R=[[new RegExp('\\s*\\('+B+P+'(?:[^()]{0,24})\\)','g'),''],
        [new RegExp(S+B+P+'(?:[\\s\\u2060]*\\([^()]{0,24}\\))?','g'),''],
        [new RegExp(B+P+'(?:[\\s\\u2060]*\\([^()]{0,24}\\))?'+S,'g'),''],
        [new RegExp('「(실험관찰|수학 익힘)」'+P+'(에|의|을|를)','g'),'$1$2'],
        [new RegExp(B+P+'(?:의|에서|에)?[\\s\\u2060]*','g'),'']];
 var SKIP='script,style,textarea,input,svg';
 function fix(n){var v=n.nodeValue;if(!/쪽/.test(v)||!/교과서|」/.test(v))return;var t=v;R.forEach(function(r){t=t.replace(r[0],r[1])});t=t.replace(/^[\s⁠]*[·•][\s⁠]*/,'').replace(/[\s⁠]*[·•][\s⁠]*$/,'');if(t!==v)n.nodeValue=t}
 function run(r){if(!r)return;if(r.nodeType===3){if(r.parentElement&&!r.parentElement.closest(SKIP))fix(r);return}if(r.nodeType!==1||r.closest(SKIP))return;var w=document.createTreeWalker(r,4),n,a=[];while(n=w.nextNode())if(!n.parentElement.closest(SKIP))a.push(n);a.forEach(fix);
  r.querySelectorAll&&r.querySelectorAll('.tip,.stage,.src,small,span').forEach(function(e){if(!e.textContent.trim()&&!e.children.length&&e.className!=='hj-cl')e.style.display='none'})}
 run(document.body);new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData')run(m.target);else m.addedNodes.forEach(run)})}).observe(document.body,{childList:true,subtree:true,characterData:true})})();
/* '차시 처음' 옆에 사이트 '홈' 단추도 바로 두기 (두 번 거치지 않게) — 과학 앱은 위 왼쪽에 홈이 늘 보여서 제외 */
(function(){var H='<svg class="hj-i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10.5 12 3.8l8.5 6.7" /><path d="M5.5 9.2V20h13V9.2" fill="currentColor" fill-opacity=".25"/><path d="M10 20v-5.5h4V20"/></svg>';
 function href(){var a=document.getElementById('hj-home')||document.querySelector('.hj-nav a.hj-nh');return a?a.getAttribute('href'):null}
 function run(){if(document.documentElement.classList.contains('hj-scmenu'))return;var h=href();if(!h)return;
  document.querySelectorAll('[data-hjfirst]').forEach(function(b){var n=b.nextElementSibling;if(n&&n.classList.contains('hj-homemini'))return;
   var a=document.createElement('a');a.className='hj-homemini hj-ic '+(b.className||'').replace(/hj-hometool|hj-ic/g,'');a.href=h;a.innerHTML=H+'<span>홈</span>';a.title='사이트 홈(첫 화면)으로 가요';b.after(a)})}
 run();setTimeout(run,700);var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,80)}).observe(document.body,{childList:true,subtree:true})})();
/* 자료 목록 펼침 메뉴: '자료 목록 ⌄'을 누르면 같은 학기 자료가 그 자리에서 펼쳐짐 ('차시 처음' 단추 대신) */
(function(){var mt=document.querySelector('meta[name="hj-list"]');if(!mt)return;var L;try{L=JSON.parse(mt.content)}catch(e){return}if(!L||!L.length)return;
 var me=location.pathname.split('/').pop()||'index.html';
 var IC='<svg class="hj-i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5.2" y="5" width="13.6" height="15.2" rx="2"/><path d="M9 3.8h6v2.6H9ZM8.6 11h6.8M8.6 14.6h6.8"/></svg>',CH='<svg class="hj-i hj-chev" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
 var esc=function(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
 var pan=document.createElement('div');pan.id='hj-lpan';pan.hidden=true;pan.setAttribute('role','menu');
 pan.innerHTML='<div class="hj-lph">같은 학기 자료</div><div class="hj-lpl">'+L.map(function(o){var cur=o[0]===me;return '<a role="menuitem" href="'+esc(o[0])+'" class="'+(cur?'cur':'')+'">'+(o[2]?'<small>'+esc(o[2])+'</small>':'')+'<span>'+esc(o[1])+'</span>'+(cur?'<em>지금</em>':'')+'</a>'}).join('')+'</div><a class="hj-lpall" href="'+esc((document.querySelector('a.tolist[href]')||{getAttribute:function(){return 'index.html'}}).getAttribute('href'))+'">자료 목록 전체 보기 →</a>';
 document.body.appendChild(pan);
 var st=document.createElement('style');st.textContent='#hj-lpan{position:fixed;z-index:9998;width:min(420px,92vw);max-height:min(70vh,560px);display:flex;flex-direction:column;background:var(--paper,#fff);border:1px solid var(--line,#EFE3D6);border-radius:18px;box-shadow:0 24px 48px -20px rgba(40,25,10,.45);overflow:hidden;font-family:Pretendard,sans-serif}#hj-lpan[hidden]{display:none!important}.hj-lph{padding:12px 16px 6px;font:700 14px/1.3 Pretendard,sans-serif;color:var(--soft,#5C5047)}.hj-lpl{overflow:auto;padding:0 8px 6px}.hj-lpl a{display:flex;align-items:baseline;gap:8px;padding:9px 10px;border-radius:12px;text-decoration:none;color:var(--ink,#2A221C);font-size:15.5px;line-height:1.35}.hj-lpl a:hover{background:var(--bg,#FFFCF8)}.hj-lpl a small{flex:none;font-size:12.5px;color:var(--soft,#5C5047);min-width:4.2em}.hj-lpl a span{flex:1}.hj-lpl a.cur{background:var(--hjs-soft,#F3EEE6);font-weight:700}.hj-lpl a em{flex:none;font-style:normal;font-size:12px;font-weight:800;color:#fff;background:var(--hjs,#555);border-radius:999px;padding:1px 8px}.hj-lpall{display:block;padding:11px 16px;border-top:1px solid var(--line,#EFE3D6);text-decoration:none;font:700 14.5px/1 Pretendard,sans-serif;color:var(--hjs,var(--ink))}.hj-lbtn .hj-chev{width:14px;height:14px;margin-left:2px;transition:transform .15s}.hj-lbtn[aria-expanded="true"] .hj-chev{transform:rotate(180deg)}';document.head.appendChild(st);
 var cur=null;function close(){pan.hidden=true;if(cur)cur.setAttribute('aria-expanded','false');cur=null}
 function open(b){if(cur===b){close();return}close();cur=b;b.setAttribute('aria-expanded','true');pan.hidden=false;var r=b.getBoundingClientRect(),w=pan.offsetWidth,h=pan.offsetHeight;
  var x=Math.min(innerWidth-w-10,Math.max(10,r.right-w));if(r.left<innerWidth/2)x=Math.max(10,Math.min(innerWidth-w-10,r.left));var y=r.bottom+8;if(y+h>innerHeight-10)y=Math.max(10,r.top-h-8);pan.style.left=x+'px';pan.style.top=y+'px';var c=pan.querySelector('a.cur');if(c)c.scrollIntoView({block:'nearest'})}
 document.addEventListener('click',function(e){if(!cur)return;if(pan.contains(e.target)||cur.contains(e.target))return;close()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});addEventListener('resize',close);
 function hook(el){if(el.dataset.hjlist)return;var nb=el.cloneNode(false);nb.dataset.hjlist='1';nb.classList.add('hj-lbtn','hj-ic');nb.innerHTML=IC+'<span>자료 목록</span>'+CH;nb.setAttribute('aria-haspopup','menu');nb.setAttribute('aria-expanded','false');nb.removeAttribute('onclick');nb.title='같은 학기 자료를 펼쳐 봐요';nb.setAttribute('aria-label','자료 목록 펼치기');
  if(nb.tagName==='A')nb.removeAttribute('href');nb.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();open(nb)});el.replaceWith(nb)}
 function run(){document.querySelectorAll('.hj-nav a.hj-nl,[data-hjfirst]').forEach(function(el){if(el.dataset.hjlist)return;
  var nav=el.closest('.hj-nav');if(!nav&&document.querySelector('.hj-nav a.hj-nl:not([data-hjlist]),.hj-nav [data-hjlist]')&&el.closest('.hj-sctools')){el.style.display='none';el.dataset.hjlist='x';return}hook(el)})}
 run();setTimeout(run,600);setTimeout(run,1500);var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,80)}).observe(document.body,{childList:true,subtree:true})})();
/* 겹낫표 「 」는 홑낫표 「 」로 (기호가 두 번 겹쳐 보이지 않게) */
(function(){var SKIP='script,style,textarea,input';function fix(n){var v=n.nodeValue;if(v.indexOf('\u300E')<0&&v.indexOf('\u300F')<0)return;n.nodeValue=v.replace(/\u300E/g,'\u300C').replace(/\u300F/g,'\u300D')}
 function run(r){if(!r)return;if(r.nodeType===3){if(r.parentElement&&!r.parentElement.closest(SKIP))fix(r);return}if(r.nodeType!==1||r.closest(SKIP))return;var w=document.createTreeWalker(r,4),n,a=[];while(n=w.nextNode())if(!n.parentElement.closest(SKIP))a.push(n);a.forEach(fix)}
 run(document.body);new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData')run(m.target);else m.addedNodes.forEach(run)})}).observe(document.body,{childList:true,subtree:true,characterData:true})})();
/* 뒤집기 카드 뒷면: "할머니: … / 강토: …"처럼 사람이 바뀌는 곳에서 줄 바꾸기 */
(function(){var RX=/\s+\/\s+(?=[가-힣A-Za-z]{1,8}\s*:)/;
 function fix(el){if(el.dataset.hjsp)return;var w=document.createTreeWalker(el,4),n,a=[];while(n=w.nextNode())a.push(n);
  a.forEach(function(t){var v=t.nodeValue;if(!RX.test(v))return;var parts=v.split(/\s+\/\s+(?=[가-힣A-Za-z]{1,8}\s*:)/);var f=document.createDocumentFragment();
   parts.forEach(function(p,i){if(i){f.appendChild(document.createTextNode(' /'));f.appendChild(document.createElement('br'))}f.appendChild(document.createTextNode(p))});t.parentNode.replaceChild(f,t)});el.dataset.hjsp='1';
  if(getComputedStyle(el).display.indexOf('flex')>=0&&el.childNodes.length>1){var w2=document.createElement('span');w2.className='hj-bk';while(el.firstChild)w2.appendChild(el.firstChild);el.appendChild(w2)}}
 function run(){document.querySelectorAll('.back2,.f.back,.rc .back,.flip .back').forEach(fix)}
 run();var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,50)}).observe(document.body,{childList:true,subtree:true})})();
/* 학생 화면의 '(지도서 ○쪽)' 표시는 빼기(교사 안내 창 안은 그대로) */
(function(){var SKIP='script,style,textarea,input,svg,#tn,#tnB,.tnote-body,[id^="tn"],.overlay .note';
 var RX=/\s*\(지도서[^()]*(?:\([^()]*\)[^()]*)*\)/g;
 function fix(n){var v=n.nodeValue;if(v.indexOf('지도서')<0)return;var t=v.replace(RX,'');if(t!==v)n.nodeValue=t}
 function run(r){if(!r)return;if(r.nodeType===3){if(r.parentElement&&!r.parentElement.closest(SKIP))fix(r);return}if(r.nodeType!==1||r.closest(SKIP))return;var w=document.createTreeWalker(r,4),n,a=[];while(n=w.nextNode())if(!n.parentElement.closest(SKIP))a.push(n);a.forEach(fix)}
 run(document.body);new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData')run(m.target);else m.addedNodes.forEach(run)})}).observe(document.body,{childList:true,subtree:true,characterData:true})})();
/* 홍지희 버전 자료 카드(.mini .m): 위 제목 칸(자료 번호+제목, 한 줄) → 가운데 큰 사진 → 설명 → 출처(작게) */
(function(){function fix(){document.querySelectorAll('.mini .m:not(.mb):not([data-hjv])').forEach(function(m){
  var media=m.querySelector(':scope>img,:scope>.e'),box=m.querySelector(':scope>div');if(!box)return;
  var num=box.querySelector('.num'),b=box.querySelector('b'),d=box.querySelector('.d'),sm=box.querySelector('small');if(!b)return;
  m.dataset.hjv='1';m.classList.add('hj-v');
  var h=document.createElement('div');h.className='hj-mh';if(num)h.appendChild(num);h.appendChild(document.createTextNode(' '));h.appendChild(b);
  var p=document.createElement('div');p.className='hj-mp';if(media)p.appendChild(media);
  m.innerHTML='';m.appendChild(h);m.appendChild(p);if(d)m.appendChild(d);if(sm){sm.classList.add('hj-msrc');m.appendChild(sm)}})}
 fix();var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(fix,20)}).observe(document.body,{childList:true,subtree:true})})();
/* 수학 개념 계단: '다음 계단'은 '확인하기'와 같은 줄 오른쪽, 그 앞에 '이전 계단' 단추 */
(function(){if(!/\/math\//.test(location.pathname))return;
 function fix(){var acts=document.querySelectorAll('main .actions');acts.forEach(function(a){var nx=[].find.call(a.querySelectorAll('button'),function(b){return /다음 계단/.test(b.textContent)});if(!nx)return;if(!nx.classList.contains('hj-nextst'))nx.classList.add('hj-nextst');
   var st=[].slice.call(document.querySelectorAll('nav.stairs .stair')),ci=st.findIndex(function(s){return s.classList.contains('cur')});
   var pv=a.querySelector('.hj-prevst');if(!pv){pv=document.createElement('button');pv.type='button';pv.className='big hj-prevst';pv.textContent='이전 계단';[['background','#fff'],['color','#3A2E25'],['border','2px solid #e8dccb'],['box-shadow','none']].forEach(function(k){pv.style.setProperty(k[0],k[1],'important')});pv.onclick=function(){var s=[].slice.call(document.querySelectorAll('nav.stairs .stair')),i=s.findIndex(function(x){return x.classList.contains('cur')});if(i>0)s[i-1].click()};a.insertBefore(pv,nx)}
   var vv=ci>0?'':'hidden';if(pv.style.visibility!==vv)pv.style.visibility=vv})}
 fix();var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(fix,30)}).observe(document.body,{childList:true,subtree:true})})();
/* 단계 표시 통일: 동그라미 번호 + 지금 단계만 이름 (국어 방식) — 사회·과학·홍지희 버전 위 단계 줄 */
(function(){var C='①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳';
 function put(el,n,name){el.dataset.hjst='1';if(name)el.title=name;el.innerHTML='<span class="hj-stn">'+n+'</span>'+(name?'<span class="hj-stt">'+name.replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})+'</span>':'')}
 function fix(){document.querySelectorAll('.screen:not(#cover) .topbar :is(.steps,.stagebar)>.st:not([data-hjst])').forEach(function(b){if(b.children.length>1)return;var t=b.textContent.trim(),m=t.match(/^(\d+)\.\s*(.+)$/);if(m){put(b,C[+m[1]-1]||m[1],m[2]);return}m=t.match(/^([①-⑳])\s*(.+)$/);if(m)put(b,m[1],m[2])});
  var navs=document.querySelectorAll('nav>.wrap');navs.forEach(function(w){var as=[].filter.call(w.children,function(a){return a.tagName==='A'&&/^#/.test(a.getAttribute('href')||'')});if(as.length<3)return;if(!w.classList.contains('hj-sttabs'))w.classList.add('hj-sttabs');
   as.forEach(function(a,i){if(!a.dataset.hjst)put(a,C[i]||String(i+1),a.textContent.trim());var cur=/outline/.test(a.getAttribute('style')||'')||a.classList.contains('on')||a.getAttribute('aria-current')==='true'||a.classList.contains('hj-cur')&&!/outline/.test(a.getAttribute('style')||'')&&false;if(a.classList.contains('hj-cur')!==cur)a.classList.toggle('hj-cur',cur);[['background',cur?'var(--hjs,#1F8060)':''],['color',cur?'#fff':''],['border-color',cur?'transparent':'']].forEach(function(k){var v=a.style.getPropertyValue(k[0]);if(k[1]){if(v!==k[1])a.style.setProperty(k[0],k[1],'important')}else if(v)a.style.removeProperty(k[0])})})})}
 fix();var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(fix,25)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class']})})();

/* 뜻 만들기 빈칸(.frameline input): 글이 길어지면 칸이 늘어나고, 줄이 모자라면 뒤 말이 다음 줄로 */
(function(){var cv=document.createElement('canvas').getContext('2d');
 function size(i){var cs=getComputedStyle(i);cv.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;var t=i.value||i.placeholder||'';var w=Math.ceil(cv.measureText(t).width)+parseFloat(cs.fontSize)*1.2;var max=i.parentElement.clientWidth-8;i.style.setProperty('width',Math.max(parseFloat(cs.fontSize)*7,Math.min(w,max))+'px','important')}
 function wire(){document.querySelectorAll('.frameline input:not([data-hjsz])').forEach(function(i){i.dataset.hjsz='1';i.addEventListener('input',function(){size(i)});size(i)})}
 document.addEventListener('click',function(e){if(e.target.closest('.chips,.chip,button'))setTimeout(function(){document.querySelectorAll('.frameline input').forEach(size)},30)},true);
 wire();var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(wire,30)}).observe(document.body,{childList:true,subtree:true});addEventListener('resize',function(){document.querySelectorAll('.frameline input').forEach(size)})})();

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
  function hitAt(x0,yb){var top=h-yb-hh,hit=null;[[x0-4,top-4],[x0+hw/2,top-4],[x0+hw+4,top-4],[x0-4,top+hh/2],[x0+hw/2,top+hh/2],[x0+hw+4,top+hh/2],[x0-4,top+hh+2],[x0+hw/2,top+hh+2],[x0+hw+4,top+hh+2]].forEach(function(p){if(hit||p[1]<0||p[0]<0||p[0]>W)return;(document.elementsFromPoint(p[0],p[1])||[]).some(function(el){if(el===host||el===document.body||el===document.documentElement)return false;if(el.closest&&el.closest('.hjfoot'))return false;var t=el.closest&&el.closest('button,a[href],input,select,textarea,[role=button],label');if(t){hit=t;return true}return false})});return hit}
  var rx=W-12-hw,hit=hitAt(rx,y),side='r';
  if(hit){if(!hitAt(12,yl)){side='l';y=yl}else{var y2=h-hit.getBoundingClientRect().top+8;if(y2<h-120&&!hitAt(rx,y2))y=y2}}
  if(host.dataset.side!==side){host.dataset.side=side;P.style.left=side==='l'?'0':'auto';P.style.right=side==='r'?'0':'auto';if(window.__hjFt)window.__hjFt()}
  host.style.left=side==='l'?'12px':'auto';host.style.right=side==='r'?'12px':'auto';
  host.style.bottom=Math.round(Math.max(12,y))+'px'}
 function q(){if(!lift.q){lift.q=1;requestAnimationFrame(lift)}}
 addEventListener('scroll',q,{passive:true,capture:true});addEventListener('resize',q);if(window.ResizeObserver)new ResizeObserver(q).observe(document.body);setInterval(q,1000);lift()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
/* 알약 단추 정리(2026-12-25 선생님: 하위 쪽까지 통일) — 자료 앱 안의 알약 모양(모서리가 높이의 절반) 단추·꼬리표·고르기 칸을
   둥근 네모로. 크기·여백은 그대로, 모서리만 바꿈(과학 한 화면 쪽 나눔 그대로). 스위치·진행 막대·점·동그라미는 건드리지 않음 */
(function(){if(window.HJ_NOPILL)return;
 var SEL='button,a,select,input[type=search],input[type=text],input[type=number],label,span,b,em,i,small';
 var NO=/(^|[\s_-])(sw|switch|toggle|knob|track|dot|dots|bar|prog|progress|meter|thumb|slider|ring|ball|bead|hj-ei|hj-i)([\s_-]|$)/i;
 function fix(root){var list=(root||document).querySelectorAll(SEL),i,e,r,c,br,h;
  for(i=0;i<list.length;i++){e=list[i];if(e.__hjpill)continue;
   if(e.closest('svg,canvas,.hjfoot,.hj-top,#hj-watch,.hj-watch'))continue;
   var cn=(typeof e.className==='string'?e.className:'')+' '+(e.id||'');if(NO.test(cn)||e.getAttribute('role')==='switch')continue;
   r=e.getBoundingClientRect();h=r.height;if(!h)continue;e.__hjpill=1;if(h<14||h>96||r.width<h*1.6)continue;
   c=getComputedStyle(e);br=parseFloat(c.borderTopLeftRadius)||0;if(br<h/2-1)continue;
   var tag=e.tagName;if(!/^(BUTTON|A|SELECT|INPUT|LABEL)$/.test(tag)){
     /* 글자 칸(꼬리표)은 바탕이나 테두리가 있을 때만 */
     var bg=c.backgroundColor,bw=parseFloat(c.borderTopWidth)||0;if((!bg||bg==='transparent'||/rgba\(.*, 0\)$/.test(bg))&&!bw)continue;
     if(!(e.textContent||'').trim()||e.children.length>4)continue}
   e.style.setProperty('border-radius',(h<28?6:h<40?8:h<60?10:14)+'px','important')}}
 var t=0;function q(){if(!t)t=setTimeout(function(){t=0;fix()},120)}
 function go(){fix();if(window.MutationObserver)new MutationObserver(q).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden']});
  addEventListener('resize',q);setTimeout(fix,800);setTimeout(fix,2500)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
