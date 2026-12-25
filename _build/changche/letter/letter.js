/* 가정 알림장 — 차시 하나를 집에 알리는 A4 한 장. 종이 위의 글은 눌러서 바로 고침 */
(()=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='hj-cc-letter',P={g:3,bw:0};try{const v=localStorage.getItem(KEY);Object.assign(P,JSON.parse(v||'{}'));const a=+localStorage.getItem('hj-grade');if(!v&&a>=1&&a<=6)P.g=a}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
let D=null,cur=null,si=0,q='';
let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2800)};
/* 짙은·가운데·연한·하늘 — 교실 포스터와 같은 색 */
const C={'생활안전':['#5A3A22','#B4531F','#FBD091','#FFEBD0'],'교통안전':['#1B4630','#1A7A50','#B5DDA0','#DDF1F7'],'폭력예방 및 신변보호':['#2F2C6B','#5A55C8','#C5C3F2','#E6E8FC'],'약물 및 사이버 중독예방':['#0F3F4C','#0C7384','#A9DDE0','#DDF4F6'],'재난안전':['#6B1D17','#BF372B','#F8BFA9','#FDE8E0'],'직업안전':['#123A5E','#2C6FA9','#F3DC94','#E0EEF8'],'응급처치':['#7A1D30','#C5324A','#F9C3C8','#FDE9EA'],'감염병 교육':['#17503E','#23795A','#AEE3CB','#E2F6EE'],'인성교육':['#6B3550','#A94A75','#F8CBCF','#FDEDEE'],'학교폭력 예방교육':['#553318','#AF4627','#F1CE93','#FCF0D9'],'장애인식 개선교육':['#1F4675','#2A6DB6','#B6D8F7','#E3F0FD'],'장애인권교육':['#33415C','#4C67A6','#C6D3E8','#E9EEF6'],'학생 인권 교육':['#432668','#8049BE','#D8C0F4','#F1E7FC'],'다문화 이해교육':['#74301C','#B5482A','#F7D29A','#FDF1DC'],'통일교육':['#1D3F63','#2F6A90','#B4D5C0','#E0EDF5'],'독도 교육':['#0B3C5D','#1B6E9F','#9CD3EC','#DCF1FA'],'생명존중교육':['#33502B','#4A7A30','#C4E2A4','#EAF6E1']};
const e=(k,t)=>`<span data-f="${k}" contenteditable="true" spellcheck="false">${esc(t)}</span>`;
const DY='월화수목금토일';
const ask=t=>/[?]["”’]?$|까요\.?$/.test(t)?t:t+' 어떻게\u00a0하면\u00a0좋을까요?';
const wa=s=>{const c=s.charCodeAt(s.length-1)-0xAC00;return c>=0&&c<11172&&c%28?'을':'를'};
function sheet(){const u=cur,s=u.st[si],c=C[u.sub]||C['교통안전'];CCART.look=CCART.lookOf(u.id,u.i);
 return `<article class="pg${P.bw?' bw':''}" style="--D:${c[0]};--M:${c[1]};--S:${c[2]};--B:${c[3]}"><header><svg class="hl" viewBox="0 0 210 17" preserveAspectRatio="none" aria-hidden="true"><path d="M0 9C40-2 76-1 110 6s70 8 100-4v15H0z" fill="var(--S)"/></svg><p class="k">가정 알림장&nbsp;&nbsp;${u.id[1]}학년 ${esc(u.sub)}</p><h1>${e('t',u.t)}</h1><div class="pic">${CCART.svg(u.h,{}).replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ')}</div></header>
<div class="in"><p class="hi">${e('hi',`오늘 학교에서 ‘${u.t}’${wa(u.t.replace(/[^가-힣]+$/,''))} 배웠습니다. 집에서도 함께 이야기해 주세요.`)}</p>
<section><h2>이런 내용을 배웠어요</h2><ul>${u.ok.map((t,i)=>`<li>${e('ok'+i,t)}</li>`).join('')}</ul></section>
<section><h2>함께 이야기해요</h2><div class="qa"><div><b>이렇게 물어봐 주세요</b>${e('q',ask(s[0]))}</div><div><b>이렇게 답하면 좋아요</b>${e('a',s[1]+(/[.!?]["”’]?$/.test(s[1])?' ':'. ')+s[2])}</div></div></section>
<section><h2>집에서 함께 해 봐요</h2><p class="do">${e('do',u.do)}<span class="ck"><i></i>함께 했어요</span></p></section>
<section><h2>약속을 지켜요</h2><table><thead><tr><th scope="col">지킨 날에 동그라미를 그려요</th>${[...DY].map(d=>`<th scope="col">${d}</th>`).join('')}</tr></thead><tbody>${u.pl.map((t,i)=>`<tr><th scope="row">${e('p'+i,t)}</th>${'<td></td>'.repeat(7)}</tr>`).join('')}</tbody></table></section>
<section><h2>우리 가족 약속</h2><p class="wr"><span>아이가 쓰는 말</span><i></i></p><p class="wr"><span>가족이 쓰는 말</span><i></i></p></section>
<p class="sg"><span><i class="s"></i>번&nbsp;&nbsp;이름<i></i></span><span>보호자 서명<i></i></span></p></div>
<footer>${CCLOGO.tag('p')}만든 사람: 초등교사 홍지희</footer></article>`}
$('#sky').innerHTML='<svg viewBox="0 0 1600 340" preserveAspectRatio="none"><path d="M0 170C260 60 520 70 800 150s560 90 800-10v200H0z" fill="#C2E3A6"/><path d="M0 250c300-90 620-60 900-10s480 40 700-30v130H0z" fill="#93CC86"/></svg>';
const nrm=s=>s.replace(/[^0-9A-Za-z가-힣]/g,'').toLowerCase();
function list(){const L=D.filter(u=>!q||nrm(u.t+u.sub+u.g+u.do+u.pl.join('')).includes(nrm(q)));let s='',a='';for(const u of L){if(u.sub!==a)s+=`${a?'</ul>':''}<h2>${esc(a=u.sub)}</h2><ul>`;s+=`<li><button type="button" data-u="${D.indexOf(u)}" ${u===cur?'aria-current="true"':''}>${esc(u.t)}</button></li>`}return s?s+'</ul>':'<p>찾는 말이 든 차시가 없어요. 다른 말로 찾거나 학년을 바꿔 보세요.</p>'}
function shell(){$('#app').innerHTML=`<div class="po"><header class="bar">${CCLOGO.tag('lt')}<h1>가정 알림장</h1><p>배운 내용을 집에 알리는 A4 한 장이에요.</p><a href="index.html">창체 자료실</a></header>
<section class="side" aria-label="차시 고르기"><div class="gr">${[1,2,3,4,5,6].map(n=>`<button type="button" data-g="${n}" aria-pressed="${n===P.g}">${n}학년</button>`).join('')}</div><div class="q"><input id="q" type="search" autocomplete="off" aria-label="차시 찾기" placeholder="${P.g}학년에서 찾기" value="${esc(q)}"></div><div class="ls">${list()}</div></section>
<section class="main"><div class="set"><p>종이 위의 글을 누르면 고칠 수 있어요.</p><div class="op"><button type="button" data-q>다른 질문</button><button type="button" data-bw aria-pressed="${!!P.bw}">흑백</button><button type="button" data-cp>글로 복사</button><button type="button" data-hw>한글 파일</button><button type="button" class="go" data-pr>인쇄하기</button></div></div><div class="vw"><div class="fit"></div></div></section></div>`;draw();const c=$('.ls [aria-current]');if(c)$('.ls').scrollTop=Math.max(0,c.offsetTop-$('.ls').offsetTop-90)}
function draw(){$('.fit').innerHTML=sheet();$('[data-q]').hidden=cur.st.length<2;size()}
function size(){const v=$('.vw'),f=$('.fit'),p=$('.pg');if(!p)return;const w=p.offsetWidth,h=p.offsetHeight,z=Math.min(1.25,(v.clientWidth-(innerWidth<861?0:14))/w,innerWidth<861?9:Math.max(.72,1.05*(v.clientHeight)/h));p.style.transform=`scale(${z})`;f.style.width=w*z+'px';f.style.height=h*z+'px'}
addEventListener('resize',size);
const addr=()=>history.replaceState(null,'',`#${cur.id}/${cur.i+1}`);
function open(u){cur=u;si=0;addr();$$('.ls button').forEach(b=>{D[+b.dataset.u]===u?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')});draw();$('.vw').scrollTop=0}
const V=k=>{const x=$(`[data-f="${k}"]`);return x?x.innerText.replace(/\s+/g,' ').trim():''},okL=()=>cur.ok.map((_,i)=>V('ok'+i)).filter(Boolean),plL=()=>cur.pl.map((_,i)=>V('p'+i)).filter(Boolean);
/* 알림 앱에 붙이는 글 */
async function copy(){const t=`[가정 알림장] ${V('t')}\n\n${V('hi')}\n\n■ 이런 내용을 배웠어요\n${okL().map(s=>'· '+s).join('\n')}\n\n■ 함께 이야기해요\n질문: ${V('q')}\n답: ${V('a')}\n\n■ 집에서 함께 해 봐요\n${V('do')}\n\n■ 지킬 약속\n${plL().map((s,i)=>`${i+1}. ${s}`).join('\n')}`;
 try{await navigator.clipboard.writeText(t)}catch(x){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove()}toast('복사했어요. 알림 앱에 붙여 넣으세요')}
const png=()=>new Promise(ok=>{CCART.look=CCART.lookOf(cur.id,cur.i);const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=1280;c.height=720;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,1280,720);x.drawImage(im,0,0,1280,720);c.toBlob(async b=>ok(b?new Uint8Array(await b.arrayBuffer()):null),'image/png')};im.onerror=()=>ok(null);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(CCART.svg(cur.h,{}).replace('<svg ','<svg width="1280" height="720" '))});
async function hwp(){const p=await png(),h=`<h1>${esc(V('t'))}</h1>${p?'<img data-pic="hero">':''}<p>${esc(V('hi'))}</p><h2>이런 내용을 배웠어요</h2><ul>${okL().map(s=>`<li>${esc(s)}</li>`).join('')}</ul><h2>함께 이야기해요</h2><p>질문: ${esc(V('q'))}</p><p>답: ${esc(V('a'))}</p><h2>집에서 함께 해 봐요</h2><p>${esc(V('do'))} (   ) 함께 했어요</p><h2>약속을 지켜요</h2><table><tr><th>지킨 날에 동그라미를 그려요</th>${[...DY].map(d=>`<th>${d}</th>`).join('')}</tr>${plL().map(s=>`<tr><td class="l">${esc(s)}</td>${'<td></td>'.repeat(7)}</tr>`).join('')}</table><h2>우리 가족 약속</h2><p>아이가 쓰는 말: ______________________________________________</p><p>가족이 쓰는 말: ______________________________________________</p><div class="foot">(     )번  이름 ______________   보호자 서명 ______________</div><div class="foot">만든 사람: 초등교사 홍지희</div>`;
 const b=htmlToHwpx(h,{size:11,font:'맑은 고딕',creator:'초등교사 홍지희',footerImg:CCLOGO.png,imgs:p?{hero:p}:{},cols:[52,...Array(7).fill(7)]}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`가정알림장_${cur.id[1]}학년_${V('t').replace(/[\\/:*?"<>|]/g,'')}.hwpx`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000);toast('한글 파일을 내려받았어요')}
document.addEventListener('click',x=>{const b=x.target.closest('button');if(!b||!D)return;const d=b.dataset;
 if(d.g){P.g=+d.g;save();q='';load().then(()=>{const n=$(`[data-g="${d.g}"]`);n&&n.focus({preventScroll:true})})}else if(d.u){open(D[+d.u]);if(innerWidth<861)$('.main').scrollIntoView({behavior:'smooth'})}
 else if(d.q!==undefined){si=(si+1)%cur.st.length;const s=cur.st[si];$('[data-f=q]').textContent=ask(s[0]);$('[data-f=a]').textContent=s[1]+(/[.!?]["”’]?$/.test(s[1])?' ':'. ')+s[2]}
 else if(d.bw!==undefined){P.bw=P.bw?0:1;save();b.setAttribute('aria-pressed',!!P.bw);$('.pg').classList.toggle('bw',!!P.bw)}else if(d.cp!==undefined)copy();else if(d.hw!==undefined)hwp();else if(d.pr!==undefined)document.fonts.ready.then(()=>print())});
document.addEventListener('input',x=>{if(x.target.id==='q'){q=x.target.value;$('.ls').innerHTML=list()}else if(x.target.dataset.f){const i=$('.in');if(i.scrollHeight>i.clientHeight+2)toast('글이 길어 한 장을 넘어요. 조금 줄여 주세요')}});
document.addEventListener('keydown',x=>{if(x.key==='Enter'&&x.target.dataset&&x.target.dataset.f){x.preventDefault();x.target.blur()}});
document.addEventListener('paste',x=>{const t=x.target.closest&&x.target.closest('[data-f]');if(!t)return;x.preventDefault();document.execCommand('insertText',false,(x.clipboardData.getData('text/plain')||'').replace(/\s+/g,' '))});
async function load(){const h=/^#(g(\d)[^/]*)\/(\d+)/.exec(location.hash);if(h&&!D)P.g=+h[2];if(!D)$('#app').innerHTML='<p class="wait">알림장을 가져오고 있어요</p>';try{const r=await fetch(`letter/${P.g}.json`);if(!r.ok)throw 0;D=await r.json()}catch(x){$('#app').innerHTML='<div class="wait"><p>알림장을 받지 못했어요. 인터넷을 확인해 주세요.</p><p><button type="button" class="go" onclick="location.reload()">다시 열기</button></p></div>';return}
 const f=h&&D.find(u=>u.id===h[1]&&u.i===+h[3]-1);cur=f||h&&D.find(u=>u.id===h[1])||D[0];si=0;addr();shell();if(h&&!f)toast('이 차시는 가정 알림장이 없어요');document.fonts.ready.then(size)}
addEventListener('hashchange',()=>{const h=/^#(g\d[^/]*)\/(\d+)/.exec(location.hash);if(!h||!D)return;const u=D.find(u=>u.id===h[1]&&u.i===+h[2]-1);if(u){if(u!==cur)open(u)}else{D=null;load()}});
window.LTTEST={get D(){return D},open,set(u,i){cur=u;si=i;draw()}};
load();
})();
