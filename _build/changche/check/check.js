/* 배움 확인지 — 배운 내용을 확인하는 A4 한 장(문제지·답지), 함께 풀어 보기. 문제는 bell/<학년>.json에서 고름 */
(()=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='hj-cc-check',P={g:3,bw:0,h:0,m:0,sel:{}};try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v){for(const k of['bw','h','m'])P[k]=v[k]?1:0;if(v.g>=1&&v.g<=6)P.g=Math.floor(v.g);if(v.sel&&typeof v.sel==='object')for(const g in v.sel)if(Array.isArray(v.sel[g]))P.sel[g]=v.sel[g].map(String)}else{const a=+localStorage.getItem('hj-grade');if(a>=1&&a<=6)P.g=a}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
let D=null,U=[],cur=null,q='',ver=0,view='q',Q=[],drop=0;
let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2800)};
const N=s=>String(s).replace(/[^0-9A-Za-z가-힣]/g,'').toLowerCase(),id=u=>u.s.id+'/'+(u.i+1);
const sel=()=>(P.sel[P.g]||[]).map(k=>U.find(u=>id(u)===k)).filter(Boolean),less=()=>P.m?sel():[cur];
/* ---- 문제 고르기: 같은 말이 되풀이되거나 다른 문제에 답이 보이는 것은 피함 ---- */
const STOP=new Set(['해요','어요','아요','에요','예요','에서','으로','하고','해도','돼요','있어','않아','하면','까지','부터','니까','에게','때는','것은','해야','지않','을때','어떻','떻게','할까','까요']);
const gram=s=>{const o=new Set;for(const w of s.split(/\s+/)){const n=N(w);for(let i=0;i<n.length-1;i++)if(!STOP.has(n.slice(i,i+2)))o.add(n.slice(i,i+2))}return o};
const said=x=>x.k==='p'?x.ch.map(c=>c[0]):x.k==='s'?[x.q+' '+x.ch.find(c=>c[1])[0]]:[x.q.replace('□',x.a)];
const near=(a,b)=>{let m=0;for(const s of a.G)for(const t of b.G){let n=0;for(const x of s)if(t.has(x))n++;m=Math.max(m,n/Math.max(3,Math.min(s.size,t.size)))}for(const[w,o]of[[a,b],[b,a]])if(w.k==='w'&&said(o).some(t=>N(t).includes(N(w.a))))m=Math.max(m,.7);return m};
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const seed=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h|0};
const mix=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pool=L=>L.flatMap(u=>u.s.l[u.i][1].map(x=>{const o={...x,u};o.G=said(o).map(gram);return o}));
const PLAN=()=>P.h?{w:1,s:1,p:0,o:3}:P.m&&sel().length>1?{w:P.g<3?1:2,s:2,p:P.g<3?0:1,o:4}:{w:1,s:2,p:P.g<3?0:1,o:4};
function choose(){const L=less();drop=0;if(!L.length){Q=[];return}const r=rng(seed(L.map(id).join()+P.h)+ver*7919),A=pool(L),out=[],cnt=new Map;
 const take=(k,n)=>{let got=0,lim=k==='s'?.6:.38;while(got<n){let best=null,bs=9;for(const x of A){if(x.k!==k||out.some(y=>y===x||N(y.q)===N(x.q)&&k!=='p'))continue;const m=Math.max(0,...out.map(y=>near(x,y)));if(m>=lim)continue;let v=m*1.2+(cnt.get(x.u)||0)*.9+r()*.55;if(k==='o'){const O=out.filter(y=>y.k==='o'),c=O.filter(y=>y.a===x.a).length;v+=c>=Math.ceil(n/2)?1.6:0}if(v<bs){bs=v;best=x}}if(!best){if(lim>=.75)break;lim=lim<.6?.6:.75;continue}best=ready(best,r);out.push(best);cnt.set(best.u,(cnt.get(best.u)||0)+1);got++}return n-got};
 const p=PLAN();let miss=take('w',p.w);take('s',p.s);miss+=take('p',p.p);miss=take('o',p.o+miss);if(miss>0)take('p',Math.min(miss,1));
 Q=[...out.filter(x=>x.k==='s'),...out.filter(x=>x.k==='p'),...mix(out.filter(x=>x.k==='o'),r),...out.filter(x=>x.k==='w')]}
const ready=(x,r)=>x.ch?{...x,ch:mix(x.ch,r)}:x;
/* 종이에서 누른 문제만 같은 종류의 다른 문제로 */
function swap(i){const x=Q[i];x.gone=x.gone||[];const g=[...x.gone,N(said(x).join())],A=pool(less()).filter(y=>y.k===x.k&&!g.includes(N(said(y).join()))&&!Q.some((z,j)=>j!==i&&(N(said(z).join())===N(said(y).join())||near(y,z)>=.75)));
 let y=A[Math.floor(Math.random()*A.length)];if(!y){const w=pool(less()).filter(z=>z.k===x.k&&g.slice(0,-1).includes(N(said(z).join())));y=w[0];if(!y){toast('이 종류의 다른 문제가 더 없어요');return}y.gone=[]}else y.gone=g;Q[i]=Object.assign(ready(y,Math.random),{gone:y.gone,G:y.G});draw()}
/* ---- 종이 ---- */
const ask=t=>/\?["”’]?$/.test(t)?t:t+' 어떻게 할까요?';
const pic=(a,u)=>{CCART.look=CCART.lookOf(u.s.id,u.i);return `<div class="pic">${CCART.svg(a,{})}</div>`};
const box=a=>`<span class="bx">${[...a].map(c=>c===' '?'<u></u>':'<s></s>').join('')}</span>`;
/* 빈칸과 뒤에 붙는 말(을·를 등)이 줄에서 갈라지지 않게 */
const blk=(q,h)=>esc(q).replace(/□(\S*)/,(_,t)=>`<span class="nb">${h}${t}</span>`);
const HILL='<svg viewBox="0 0 210 12" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6C36-1 72 0 108 5s70 6 102-3v10H0z" fill="#B4DA9E"/><path d="M0 9.500c50-5 100-4 210 0V12H0z" fill="#86C48A"/></svg>';
const FACE=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="1.500" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.500"/><path d="M8.500 9.500v.6M15.500 9.500v.6"/><path d="${['M7.500 14c2.500 3.200 6.500 3.200 9 0','M8.500 15.500h7','M8.500 16.200c2-2.200 5-2.200 7 0'][k]}"/></svg>`;
const name=()=>{const L=less(),S=[...new Set(L.map(u=>u.s.sub))];return L.length===1?L[0].t:S.length===1?S[0]:'배운 내용을 확인해요'};
const kid=()=>{const u=less()[0];CCART.look=CCART.lookOf(u.s.id,u.i);return `<svg class="kd" viewBox="0 0 176 128" aria-hidden="true"><g transform="translate(50 124) scale(.86)">${CCART.h.person('girl','think/smile')}</g><g transform="translate(128 124) scale(.86)">${CCART.h.person('boy','pointup/happy')}</g></svg>`};
const top=t=>{const n=name(),L=less();return `<header>${HILL}${kid()}<p class="k">${P.g}학년 ${L.length===1?esc(L[0].s.sub)+' ':''}${t}</p><h1${n.length>17?' class="l"':''}>${esc(n)}</h1></header>`};
const feet=()=>`<footer><span>${ver+1}번 문제지</span><span>${CCLOGO.tag('p')}만든 사람: 초등교사 홍지희</span></footer>`;
const kn=()=>/독도|통일|다문화/.test(less()[0].s.area);
function one(){let n=0;const no=()=>`<em>${++n}</em>`,B=Q.map((x,i)=>({x,i})).filter(o=>!(drop&&o.x.k==='p')),sp=B.filter(o=>o.x.ch),o=B.filter(o=>o.x.k==='o'),w=B.filter(o=>o.x.k==='w');
 const cs=x=>`<ol class="cs" style="list-style:none;margin:0;padding:0">${x.ch.map((c,i)=>`<li><i>${i+1}</i><span>${esc(c[0])}</span></li>`).join('')}</ol>`;
 return `<section class="sh">${top('배움 확인지')}<p class="nm"><span><i></i>반</span><span><i></i>번</span><span>이름<i class="n"></i></span><span>맞힌 문제<i style="margin:0 1.4mm 0 2mm"></i>개</span></p><div class="in">
${sp.length?`<section><h2>알맞은 번호에 ○표 해요</h2>${sp.map(({x,i})=>x.k==='s'?`<div class="qs" data-i="${i}">${pic(x.art,x.u)}<div><p class="qt">${no()}<span>${esc(ask(x.q))}</span></p>${cs(x)}</div></div>`:`<div class="qp" data-i="${i}"><p class="qt">${no()}<span>${esc(x.q)}</span></p>${cs(x)}</div>`).join('')}</section>`:''}
${o.length?`<section><h2>맞으면 ○표, 틀리면 ×표 해요</h2>${o.map(({x,i})=>`<div class="qo" data-i="${i}">${no()}<span>${esc(x.q)}</span><b></b></div>`).join('')}</section>`:''}
${w.length?`<section><h2>빈칸에 알맞은 말을 써요</h2>${w.map(({x,i})=>`<div class="qw" data-i="${i}">${no()}<span>${blk(x.q,box(x.a))}</span></div>`).join('')}</section>`:''}
<section class="th"><h2>${kn()?'새로 알게 된 것을 한 가지 써요':'앞으로 내가 할 일을 한 가지 써요'}</h2>${'<i></i>'.repeat(P.h?1:2)}</section>
<div class="sf"><b>나는 얼마나 알게 되었나요?</b><span>${FACE(0)}잘 알아요</span><span>${FACE(1)}조금 헷갈려요</span><span>${FACE(2)}더 배우고 싶어요</span></div></div>${feet()}</section>`}
const right=x=>x.k==='o'?(x.a?'○':'×'):x.k==='w'?x.a:x.ch.findIndex(c=>c[1])+1+'번';
const why=x=>x.k==='s'?x.ch.find(c=>c[1])[2]:x.w;
const same=x=>x.k==='w'&&N(x.q.replace('□',x.a)).includes(N(why(x)));
const note=x=>(same(x)?'':`<p>${esc(why(x))}</p>`)+(x.k==='s'?x.ch.map((c,i)=>c[1]?'':`<p class="no">${i+1}번: ${esc(c[2])}</p>`).join(''):'');
const full=x=>x.k==='w'?esc(x.q).replace('□',`<b>${esc(x.a)}</b>`):x.ch?`${esc(x.k==='s'?ask(x.q):x.q)}<br><b>${right(x)} ${esc(x.ch.find(c=>c[1])[0])}</b>`:`${esc(x.q)} <b>${right(x)}</b>`;
const list_=()=>Q.filter(x=>!(drop&&x.k==='p'));
function answer(){const L=less();return `<section class="sh an">${top('배움 확인지 답지')}<div class="in"><table><thead><tr><th scope="col">번호</th><th scope="col">답과 까닭</th><th scope="col">다시 볼 친구</th></tr></thead><tbody>${list_().map((x,i)=>`<tr><td>${i+1}</td><td>${full(x)}${note(x)}${L.length>1?`<small>${esc(x.u.s.sub)}, ${esc(x.u.t)}</small>`:''}</td><td></td></tr>`).join('')}</tbody></table>
<div class="gd"><ul><li>빈칸은 다른 말로 썼어도 뜻이 같으면 맞은 것으로 해 주세요.</li><li>많이 틀린 문제는 까닭을 함께 읽고, 그 차시의 그림이나 영상을 다시 보면 좋아요.</li><li>점수를 견주기보다 무엇을 더 배우면 좋을지 찾는 데 써 주세요.</li></ul></div></div>${feet()}</section>`}
const page=v=>v==='a'?`<article class="pg an g${P.g}${P.bw?' bw':''}">${answer()}</article>`:`<article class="pg g${P.g}${P.h?' half':''}${P.bw?' bw':''}">${one()}${P.h?one():''}</article>`;
/* 넘치면 글자를 조금씩 줄이고, 그래도 넘치면 '맞는 말 고르기' 한 문제를 뺌 */
const over=p=>$$('.in',p).some(e=>e.scrollHeight>e.clientHeight+1);
function fit(p){for(let k=1;;k=+(k-.02).toFixed(2)){p.style.setProperty('--k',k);if(!over(p))return k;if(k<=.86)return 0}}
/* 자리가 남으면 쓰는 줄을 더함 */
function more(p){const mm=p.offsetWidth/210;for(const e of $$('.in',p)){const t=$('.th',e);if(!t)continue;for(let n=t.querySelectorAll('i').length;n<5;n++){const c=[...e.children],free=e.clientHeight-5*mm-c.reduce((a,x)=>a+x.offsetHeight+3*mm,0);if(free<$('i',t).offsetHeight+3*mm)break;t.append(document.createElement('i'))}}}
function put(v){const f=$('.fit');f.innerHTML=page(v);let k=fit($('.pg'));if(!k&&v==='q'&&!drop&&Q.some(x=>x.k==='p')){drop=1;f.innerHTML=page(v);k=fit($('.pg'))}if(v==='q')more($('.pg'));/* 답지가 넘치면 고르지 않은 답의 까닭, 그다음 안내 글을 숨김 */else for(const c of['ln1','ln2'])if(!k){$('.pg').classList.add(c);k=fit($('.pg'))}return k}
/* ---- 화면 ---- */
$('#sky').innerHTML='<svg viewBox="0 0 1600 340" preserveAspectRatio="none"><path d="M0 170C260 60 520 70 800 150s560 90 800-10v200H0z" fill="#C2E3A6"/><path d="M0 250c300-90 620-60 900-10s480 40 700-30v130H0z" fill="#93CC86"/></svg>';
function list(){const L=U.filter(u=>!q||N(u.t+u.s.sub).includes(N(q))),S=P.sel[P.g]||[];let s='',a='';for(const u of L){if(u.s.sub!==a){a=u.s.sub;const G=L.filter(v=>v.s.sub===a),on=G.every(v=>S.includes(id(v)));s+=`${s?'</ul>':''}<h2>${esc(a)}${P.m?`<button type="button" data-all="${esc(a)}">${on?'모두 빼기':'모두 고르기'}</button>`:''}</h2><ul>`}
 s+=P.m?`<li><label><input type="checkbox" data-c="${id(u)}" ${S.includes(id(u))?'checked':''}><span>${esc(u.t)}</span></label></li>`:`<li><button type="button" data-u="${id(u)}" ${u===cur?'aria-current="true"':''}>${esc(u.t)}</button></li>`}return s?s+'</ul>':'<p>찾는 말이 든 차시가 없어요. 다른 말로 찾거나 학년을 바꿔 보세요.</p>'}
function shell(){$('#app').innerHTML=`<div class="po"><header class="bar">${CCLOGO.tag('lt')}<h1>배움 확인지</h1><p>수업을 마치고 배운 내용을 확인하는 한 장이에요.</p><a href="index.html">창체 자료실</a></header>
<section class="side" aria-label="차시 고르기"><div class="gr">${[1,2,3,4,5,6].map(n=>`<button type="button" data-g="${n}" aria-pressed="${n===P.g}">${n}학년</button>`).join('')}</div><div class="md"><button type="button" data-m="0" aria-pressed="${!P.m}">한 차시</button><button type="button" data-m="1" aria-pressed="${!!P.m}">여러 차시 묶기</button></div><div class="q"><input id="q" type="search" autocomplete="off" aria-label="차시 찾기" placeholder="${P.g}학년에서 찾기" value="${esc(q)}"></div><div class="ls">${list()}</div></section>
<section class="main"><div class="set"><div class="vt"><button type="button" data-v="q">문제지</button><button type="button" data-v="a">답지</button></div><div class="op"><button type="button" data-h>반 장으로</button><button type="button" data-bw>흑백</button><button type="button" data-new>다른 문제로</button><button type="button" data-hw>한글 파일</button><button type="button" data-tv>함께 풀어 보기</button><button type="button" class="go" data-pr></button></div><p class="hint"></p></div><div class="vw"><div class="fit"></div></div></section></div>`;draw();const c=$('.ls [aria-current]');if(c)$('.ls').scrollTop=Math.max(0,c.offsetTop-$('.ls').offsetTop-90)}
function draw(){const no=!Q.length;$$('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===view));$('[data-h]').setAttribute('aria-pressed',!!P.h);$('[data-bw]').setAttribute('aria-pressed',!!P.bw);$('[data-pr]').textContent=view==='a'?'답지 인쇄':'문제지 인쇄';$$('.op button').forEach(b=>b.disabled=no&&!('h'in b.dataset||'bw'in b.dataset));
 $('.hint').textContent=no?'':view==='a'?'문제지와 같은 번호의 답이에요. 틀린 친구의 번호를 적어 두면 다시 가르칠 내용이 보여요.':P.h?'종이 한 장에 두 명 것이 나와요. 점선을 따라 자르세요. 문제를 누르면 다른 문제로 바뀌어요.':'문제를 누르면 그 문제만 다른 문제로 바뀌어요.';
 if(no){$('.fit').removeAttribute('style');$('.fit').innerHTML='<p class="emp">왼쪽에서 확인할 차시를 골라 주세요.</p>';return}if(view==='q')drop=0;put(view);size()}
function size(){const v=$('.vw'),f=$('.fit'),p=$('.pg',f||document);if(!p||!v)return;const w=p.offsetWidth,h=p.offsetHeight,z=Math.min(1.25,(v.clientWidth-(innerWidth<861?0:14))/w,innerWidth<861?9:Math.max(.78,1.05*v.clientHeight/h));p.style.transform=`scale(${z})`;f.style.width=w*z+'px';f.style.height=h*z+'px'}
addEventListener('resize',size);
const addr=()=>history.replaceState(null,'',P.m?'#묶음':`#${id(cur)}${ver?'.'+(ver+1):''}`);
const fresh=v=>{ver=v||0;choose();addr();draw()};
function open(u,v){cur=u;$$('.ls [data-u]').forEach(b=>b.dataset.u===id(u)?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));fresh(v);$('.vw').scrollTop=0}
const relist=()=>{const y=$('.ls').scrollTop;$('.ls').innerHTML=list();$('.ls').scrollTop=y};
/* ---- 한글 파일 ---- */
const png=(a,u)=>new Promise(ok=>{CCART.look=CCART.lookOf(u.s.id,u.i);const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=960;c.height=540;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,960,540);x.drawImage(im,0,0,960,540);c.toBlob(async b=>ok(b?new Uint8Array(await b.arrayBuffer()):null),'image/png')};im.onerror=()=>ok(null);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(CCART.svg(a,{}).replace('<svg ','<svg width="960" height="540" '))});
async function hwp(){const X=list_(),imgs={};let h=`<h1>${esc(name())}</h1><p>${P.g}학년 배움 확인지${view==='a'?' 답지':''}</p>`,cols;
 if(view==='a'){cols=[12,130,30];h+=`<table><tr><th>번호</th><th>답과 까닭</th><th>다시 볼 친구</th></tr>${X.map((x,i)=>`<tr><td>${i+1}</td><td class="l">${full(x)}${same(x)?'':'<br>'+esc(why(x))}</td><td></td></tr>`).join('')}</table><p>빈칸은 다른 말로 썼어도 뜻이 같으면 맞은 것으로 해 주세요.</p>`}
 else{cols=[150,22];h+='<p>(     )반  (     )번  이름 ______________</p>';let n=0;const sp=X.filter(x=>x.ch),o=X.filter(x=>x.k==='o'),w=X.filter(x=>x.k==='w');if(sp.length){h+='<h2>알맞은 번호에 ○표 해요</h2>';for(const x of sp){n++;if(x.k==='s'){const b=await png(x.art,x.u);if(b){imgs['p'+n]=b;h+=`<img data-pic="p${n}">`}}h+=`<p><b>${n}. ${esc(x.k==='s'?ask(x.q):x.q)}</b></p>${x.ch.map((c,i)=>`<p>  (${i+1}) ${esc(c[0])}</p>`).join('')}`}}
  if(o.length)h+=`<h2>맞으면 ○표, 틀리면 ×표 해요</h2><table>${o.map(x=>`<tr><td class="l">${++n}. ${esc(x.q)}</td><td></td></tr>`).join('')}</table>`;if(w.length)h+=`<h2>빈칸에 알맞은 말을 써요</h2>${w.map(x=>`<p>${++n}. ${esc(x.q).replace('□','(               )')}</p>`).join('')}`;h+=`<h2>${kn()?'새로 알게 된 것을 한 가지 써요':'앞으로 내가 할 일을 한 가지 써요'}</h2><p>${'_'.repeat(64)}</p><p>나는 얼마나 알게 되었나요?  (   ) 잘 알아요   (   ) 조금 헷갈려요   (   ) 더 배우고 싶어요</p>`}
 h+='<div class="foot">만든 사람: 초등교사 홍지희</div>';const b=htmlToHwpx(h,{size:11,font:'맑은 고딕',creator:'초등교사 홍지희',footerImg:CCLOGO.png,imgs,cols}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`배움확인지_${P.g}학년_${name().replace(/[\\/:*?"<>|]/g,'')}${view==='a'?'_답지':''}.hwpx`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000);toast('한글 파일을 내려받았어요')}
/* ---- 함께 풀어 보기(교실 TV) ---- */
let S=null;const O='<svg viewBox="0 0 100 100" class="{c}" role="img" aria-label="동그라미"><circle cx="50" cy="50" r="36" fill="none" stroke="#2F7FD0" stroke-width="15"/></svg>',XX='<svg viewBox="0 0 100 100" class="{c}" role="img" aria-label="가위표"><path d="M19 19l62 62M81 19 19 81" stroke="#D9503A" stroke-width="16" stroke-linecap="round"/></svg>';
function show(foc){const X=S.X,x=X[S.i],d=S.d,ch=()=>`<ol class="${d?'dn':''}">${x.ch.map((c,i)=>`<li class="${d&&c[1]?'y':''}"><i>${i+1}</i><span>${esc(c[0])}</span></li>`).join('')}</ol>`,ok=x.ch&&x.ch.find(c=>c[1]);
 const T=x.k==='w'?blk(x.q,`<span class="bl">${d?esc(x.a):'&nbsp;'}</span>`):esc(x.k==='s'?ask(x.q):x.q),W=d&&!(same(x)&&!x.art)?`<div class="wh">${x.k!=='s'&&x.art?pic(x.art,x.u):''}<p>${esc(why(x))}</p></div>`:'';
 $('#show').innerHTML=`<svg viewBox="0 0 1600 340" preserveAspectRatio="none" aria-hidden="true"><path d="M0 170C260 60 520 70 800 150s560 90 800-10v200H0z" fill="#C2E3A6"/><path d="M0 250c300-90 620-60 900-10s480 40 700-30v130H0z" fill="#93CC86"/></svg><div class="tp"><b>${CCLOGO.tag('n')}${S.i+1} / ${X.length}</b><span>${esc(name())}</span><button type="button" data-x>닫기</button></div>
<div class="bd"><h2 class="${x.q.length>44?'lg':''}">${T}</h2>${x.k==='s'?`<div class="two">${pic(d&&ok[3]||x.art,x.u)}${ch()}</div>`:x.k==='p'?`<div class="two no">${ch()}</div>`:x.k==='o'?`<div class="ox${d?' dn':''}">${O.replace('{c}',d&&!x.a?'n':'')}${XX.replace('{c}',d&&x.a?'n':'')}</div>`:''}${W}</div>
<div class="dk"><button type="button" data-b ${S.i||d?'':'disabled style="visibility:hidden"'}>이전</button><button type="button" class="go" data-n>${!d?'답 보기':S.i<X.length-1?'이어서':'마치기'}</button></div>`;if(foc!==0)$('#show .go').focus({preventScroll:true})}
const tv=()=>{S={X:list_(),i:0,d:0};$('#show').hidden=false;document.body.classList.add('sw');$('#app').inert=true;show()},off=()=>{S=null;$('#show').hidden=true;$('#show').innerHTML='';document.body.classList.remove('sw');$('#app').inert=false;$('[data-tv]').focus()};
const fwd=()=>{if(!S.d)S.d=1;else if(S.i<S.X.length-1){S.i++;S.d=0}else return off();show()},bak=()=>{if(S.d)S.d=0;else if(S.i){S.i--;S.d=1}show()};
document.addEventListener('keydown',e=>{if(S){if(e.key==='Escape')off();else if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();fwd()}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();bak()}}});
function pr(){$('#print').innerHTML=$('.fit').innerHTML;$('#print .pg').style.transform='';document.fonts.ready.then(()=>print())}
/* 브라우저 메뉴에서 바로 인쇄해도 나오게 */
addEventListener('beforeprint',()=>{const f=$('.fit .pg');if(f)$('#print').innerHTML=f.outerHTML});
document.addEventListener('click',e=>{if(!D)return;const b=e.target.closest('button');if(!b){const t=e.target.closest('.fit [data-i]');if(t)swap(+t.dataset.i);return}const d=b.dataset;
 if('x'in d)off();else if('n'in d)fwd();else if('b'in d)bak();
 else if(d.g){P.g=+d.g;save();q='';cur=null;load(1).then(()=>{const n=$(`[data-g="${d.g}"]`);n&&n.focus({preventScroll:true})})}
 else if(d.m){P.m=+d.m;if(P.m&&!sel().length)P.sel[P.g]=U.filter(u=>u.s===cur.s).map(id);save();ver=0;choose();addr();shell();$(`[data-m="${d.m}"]`).focus({preventScroll:true})}
 else if(d.all!==undefined){const G=U.filter(u=>u.s.sub===d.all&&(!q||N(u.t+u.s.sub).includes(N(q)))).map(id),s=new Set(P.sel[P.g]||[]),on=G.every(k=>s.has(k));G.forEach(k=>on?s.delete(k):s.add(k));P.sel[P.g]=U.map(id).filter(k=>s.has(k));save();relist();$(`[data-all="${CSS.escape(d.all)}"]`).focus({preventScroll:true});fresh()}
 else if(d.u){open(U.find(u=>id(u)===d.u));if(innerWidth<861)$('.main').scrollIntoView({behavior:'smooth'})}
 else if(d.v){view=d.v;draw()}else if('h'in d){P.h=P.h?0:1;save();if(view==='a')view='q';fresh()}else if('bw'in d){P.bw=P.bw?0:1;save();b.setAttribute('aria-pressed',!!P.bw);const p=$('.pg');p&&p.classList.toggle('bw',!!P.bw)}
 else if('new'in d)fresh(ver+1);else if('hw'in d)hwp();else if('tv'in d)tv();else if('pr'in d)pr()});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='q'){q=t.value;$('.ls').innerHTML=list()}else if(t.dataset.c){const s=new Set(P.sel[P.g]||[]);t.checked?s.add(t.dataset.c):s.delete(t.dataset.c);P.sel[P.g]=U.map(id).filter(k=>s.has(k));save();relist();$(`[data-c="${t.dataset.c}"]`).focus({preventScroll:true});fresh()}});
const HASH=()=>/^#(g(\d)[^/]*)\/(\d+)(?:\.(\d+))?/.exec(location.hash);
async function load(tab){const h=tab?null:HASH();if(h){P.g=+h[2];P.m=0}if(!D)$('#app').innerHTML='<p class="wait">확인지를 가져오고 있어요</p>';let J;const g=P.g;try{const r=await fetch(`bell/${g}.json`);if(!r.ok)throw 0;J=await r.json()}catch(x){$('#app').innerHTML='<div class="wait"><p>문제를 받지 못했어요. 인터넷을 확인해 주세요.</p><p><button type="button" class="go" onclick="location.reload()">다시 열기</button></p></div>';return}
 if(g!==P.g)return;D=J;U=D.flatMap(s=>s.l.map(([t,l],i)=>({s,i,t,n:l.length}))).filter(u=>u.n);const f=h&&U.find(u=>u.s.id===h[1]&&u.i===+h[3]-1);cur=f||h&&U.find(u=>u.s.id===h[1])||U[0];if(P.m&&!sel().length)P.sel[g]=U.filter(u=>u.s===cur.s).map(id);ver=f&&h[4]?Math.min(98,Math.max(0,h[4]-1)):0;view='q';choose();addr();shell();if(h&&!f)toast('이 차시는 배움 확인지가 없어요');document.fonts.ready.then(()=>Q.length&&draw())}
addEventListener('hashchange',()=>{const h=HASH();if(h&&D){if(S)off();load()}});
window.CKTEST={get U(){return U},get Q(){return Q},P,get drop(){return drop},go(u,o={}){Object.assign(P,o);if(u)cur=u;ver=o.v||0;view=o.view||'q';choose();draw();return{k:+$('.pg').style.getPropertyValue('--k'),over:over($('.pg')),n:list_().length}},near,said};
load();
})();
