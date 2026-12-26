/* 도구 화면이 함께 쓰는 것 두 가지 — 틀은 도구마다 그대로 두고 덧붙이기만 함(build_play.logo_js가 넣음)
   ① '다른 자료' 펼침: 지금 보는 차시를 그대로 들고 다른 도구나 수업 화면으로 감
   ② 휴대폰: 차시 목록을 한 줄로 접어 만든 것이 먼저 보이게 */
(()=>{
const ME=location.pathname.split('/').pop()||'index.html',RX=/^#(g\d[^/]*)(?:\/(\d+))?/,at=()=>RX.exec(location.hash);
const $=(q,e=document)=>e.querySelector(q),L=CCTOOLS.flatMap(g=>g[1]);
let open=false;
const css=document.createElement('style');css.textContent=`
.ccn{position:relative;flex:none;margin-left:auto}.ccn+a{margin-left:0!important}
.ccn summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:7px;min-height:44px;padding:0 12px;border-radius:8px;white-space:nowrap}.ccn summary::-webkit-details-marker{display:none}
.ccn summary::after{content:"";width:8px;height:8px;border:solid;border-width:0 2px 2px 0;transform:translateY(-2px) rotate(45deg)}.ccn[open] summary::after{transform:translateY(2px) rotate(225deg)}
.ccn summary:hover{background:#8FB4D833}
.ccp{position:absolute;right:0;top:calc(100% + 4px);z-index:60;width:380px;max-width:calc(100vw - 24px);max-height:calc(100dvh - 90px);overflow:auto;background:#fff;color:#1B2436;border-radius:14px;box-shadow:0 14px 40px #14294A40;padding:14px 12px 12px;font-size:17px;text-align:start}
.ccp b{display:block;font-size:15px;color:#24508F;padding:4px 10px;line-height:1.4}.ccp div+b{margin-top:8px;border-top:1px solid #E1E7EF;padding-top:12px}
.ccp div{display:grid;grid-template-columns:1fr 1fr}.ccn .ccp div a{display:flex;align-items:center;min-height:44px;margin:0;padding:0 10px;border-radius:9px;text-decoration:none;color:inherit;font-weight:400}.ccn .ccp div a:hover{background:#EEF3FA}
.top .ccn,nav>.ccn{margin-right:10px}.top .ccn summary{color:#F6F1E8;font-size:15px;font-weight:600}
.ccs{display:none}
@media print{.ccn,.ccs{display:none!important}}
@media screen and (max-width:860px){
.ccs{display:flex;align-items:center;gap:12px;width:calc(100% - 28px);margin:6px 14px 10px;min-height:56px;padding:8px 16px;background:#fff;border-radius:14px;box-shadow:0 6px 18px #1F3A5C22;text-align:start;line-height:1.35}
.ccs span{flex:1;font-weight:700}.ccs small{display:block;font-weight:400;font-size:15px;color:#4A5568}.ccs i{font-style:normal;color:#24508F;white-space:nowrap}
.ccs+.side{display:none}.ccs[aria-expanded=true]+.side{display:grid;max-height:66vh}
.set .op{margin-left:0;width:100%}.set .op>:not(.go):not(select):first-child{margin-left:-8px}
.main .set+.ed{margin-top:10px}.ccn summary{padding:0 8px}.bar .ccn+a{padding:0 4px}}
@media screen and (max-width:480px){.bar .ccn+a{display:none}.ccp{position:fixed;left:12px;right:12px;top:60px;width:auto}}`;
document.head.append(css);

function panel(){const h=at(),go=([u,n,k])=>`<a href="${u}${h&&k?'#'+h[1]+(k>1?'/'+(h[2]||1):''):''}">${n}</a>`;
 const mk=L.filter(t=>t[2]&&t[0]!==ME),ot=L.filter(t=>!t[2]&&t[0]!==ME);
 return `<b>${h?(h[2]?'이 차시로 이어서':'이 주제로 이어서'):'만들기와 놀이'}</b><div>${h&&h[2]?`<a href="index.html#${h[1]}/${h[2]}">수업 화면</a>`:''}${mk.map(go).join('')}</div><b>그 밖의 자료</b><div>${ot.map(go).join('')}<a href="index.html">창체 자료실</a><a href="https://hongjihee1005.github.io/hong_teacher/copyright.html" target="_blank" rel="noopener">저작권 안내</a></div>`}
function nav(){if(ME==='guide.html'||$('.ccn'))return;
 const a=$('.bar>a[href="index.html"],header.top>a[href="index.html"],.set>nav>a[href="index.html"],.r>a[href="index.html"]');if(!a)return;
 const d=document.createElement('details');d.className='ccn';d.innerHTML='<summary>다른 자료</summary><div class="ccp"></div>';
 const p=a.parentNode;if(p.matches('.bar,.r'))a.before(d);else p.lastElementChild.before(d);
 d.addEventListener('toggle',()=>{if(d.open)$('.ccp',d).innerHTML=panel()})}

function side(){const s=$('.po>.side');if(!s||!$('.gr',s))return;let b=s.previousElementSibling;
 if(!b||!b.matches('.ccs')){b=document.createElement('button');b.type='button';b.className='ccs';s.before(b);b.onclick=()=>{open=!open;side()}}
 const c=$('.ls [aria-current]',s),g=$('.gr [aria-pressed=true]',s),t=c?(($('span',c)||c).firstChild||c).textContent:'여러 차시 묶기';
 const h=`<span><small>${g?g.textContent:''}</small></span><i>${open?'접기':'바꾸기'}</i>`;
 if(b.dataset.k!==t+h){b.dataset.k=t+h;b.innerHTML=h;$('span',b).append(t);b.setAttribute('aria-expanded',open)}}

const run=()=>{nav();side()};
document.addEventListener('DOMContentLoaded',run);
new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-current','aria-pressed']});
document.addEventListener('click',e=>{const d=$('.ccn[open]');if(d&&!d.contains(e.target))d.open=false;
 /* 차시를 고르면 접음. 묶음 안에서 차시를 더 고르는 도구(말판놀이·약속 책)는 열어 둠 */
 if(open&&e.target.closest('.side .ls button[data-u]')&&!$('.side .sub'))setTimeout(()=>{if($('.side .sub'))return;open=false;side();const b=$('.ccs');if(b&&b.offsetParent)b.focus()},0)});
document.addEventListener('keydown',e=>{const d=$('.ccn[open]');if(e.key==='Escape'&&d){d.open=false;$('summary',d).focus();e.stopPropagation()}},true);
})();
