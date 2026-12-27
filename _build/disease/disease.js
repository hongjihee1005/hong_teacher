(function(){
const $=s=>document.querySelector(s),q=$('#dq'),out=$('#dOut');
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dot=c=>c.length>3?c.slice(0,3)+'.'+c.slice(3):c;
const sq=t=>t.toLowerCase().replace(/[\s·,\-\[\]()*†]/g,'');
const KD=@KDCA@,KURL='@KURL@';   // 질병관리청 법정감염병 표(build.py kdca)
let R=null,M=null,I=null,limit=30;   // R: {c 코드, g 심평원 등급, e 심평원 또는 질병관리청 표의 등급, p 불완전, n 이름들, s 찾는 글} 코드 차례
async function load(){
  const b=Uint8Array.from(atob($('#dzData').textContent.trim()),c=>c.charCodeAt(0));
  const t=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  R=t.split('\n').map(l=>{const[c,g,p,n]=l.split('\t');const L=n.split('|');return{c,g:+g||0,e:+g||(KD.k[c]?+KD.d[KD.k[c][0]][0]:0),p:!!p,n:L,s:L.map(sq),w:L.map(x=>x.toLowerCase().split(/[\[\]]/).map(sq))}});
  M=new Map(R.map(r=>[r.c,r]));I=new Map(R.map((r,i)=>[r.c,i]));
}
/* 한글 자판인 채로 친 글자(ㅠ01 → B01), O·I·l을 숫자로 잘못 친 것 */
const JA={'ㅁ':'A','ㅠ':'B','ㅊ':'C','ㅇ':'D','ㄷ':'E','ㄹ':'F','ㅎ':'G','ㅗ':'H','ㅑ':'I','ㅓ':'J','ㅏ':'K','ㅣ':'L','ㅡ':'M','ㅜ':'N','ㅐ':'O','ㅔ':'P','ㅂ':'Q','ㅃ':'Q','ㄱ':'R','ㄴ':'S','ㅅ':'T','ㅕ':'U','ㅍ':'V','ㅈ':'W','ㅌ':'X','ㅛ':'Y','ㅋ':'Z'};
function codes(t){
  t=t.replace(/[\uFF01-\uFF5E]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).toUpperCase();   // 전각 글자
  t=t.replace(/[ㄱ-ㅣ](?=\s*[\dO])/g,c=>JA[c]||c);
  const fix=s=>s[0]+s.slice(1).replace(/[.\s]/g,'').replace(/O/g,'0').replace(/[IL]/g,'1');
  const one=t.replace(/[\s.]/g,'');
  if(/^[A-Z][\dOIL]{2,6}[*†+]?$/.test(one)&&/\d/.test(one))return[fix(one.replace(/[*†+]$/,''))];
  const m=t.match(/(?<![A-Z\d])[A-Z][\dOIL]{2}(?:\s?\.\s?[\dOIL]{1,4}|[\dOIL]{0,4})(?![A-Z\d])/g)||[];
  return[...new Set(m.filter(x=>/\d/.test(x)).map(fix))];
}
const kids=r=>{const a=[];for(let i=I.get(r.c)+1;i<R.length&&R[i].c.startsWith(r.c);i++)a.push(R[i]);return a};
const ups=r=>{const a=[];for(let k=3;k<r.c.length;k++){const x=M.get(r.c.slice(0,k));if(x)a.push(x)}return a};
const badge=g=>g?`<b class="dz-g g${g}">제${g}급</b>`:'<b class="dz-g g0">표시 없음</b>';
const li=(r,alt)=>`<li><button type="button" class="dz-li" data-c="${r.c}"><span class="c">${dot(r.c)}</span><span>${esc(r.n[0])}${alt&&alt!==r.n[0]?`<small>${esc(alt)}</small>`:''}</span>${badge(r.e)}</button></li>`;
const DAN=['','제1급','제2급','제3급','제4급'];
/* 질병관리청 표에서 이 코드가 어떻게 적혀 있는지 */
const link=(t,k)=>`<a class="dz-a${k||''}" href="${KURL}" target="_blank" rel="noopener">${t}</a>`;
const scope=z=>{const L=['환자','의사환자','병원체보유자'].filter((x,i)=>z.split('/')[i]==='O');return L.join(', ')};
const kd=(i,t)=>{const[g,n,,z]=KD.d[i];return`<li><b class="dz-g g${g}">제${g}급</b><span>${esc(n)}${t?`<small>${esc(t)}</small>`:''}<small>신고 범위: ${scope(z)}</small></span></li>`};
function kbox(c){
  const K=KD.k[c]||[],P=KD.p[c]||[],A=KD.a[c]||[];let h='';
  if(K.length)h+=`<ul class="dz-k">${K.map(i=>kd(i)).join('')}</ul>`;
  if(A.length)h+=`<p class="dz-p">같은 병이 다른 코드 ${dot(KD.u[c])}으로 적혀 있어요.</p><ul class="dz-k">${A.map(i=>kd(i)).join('')}</ul>`;
  if(P.length){const m=new Map();P.forEach(([i,t])=>m.set(i,[...(m.get(i)||[]),t]));
    h+=`<p class="dz-p">${K.length?'아래 병은 ':''}다른 코드와 함께 적혀 있을 때 해당해요.</p><ul class="dz-k">${[...m].map(([i,L])=>kd(i,[...new Set(L)].map(t=>t.includes('+')?t:`${t} (다른 진단 코드에 덧붙는 코드)`).join(', '))).join('')}</ul>`}
  if(!h)h='<p class="dz-p">이 코드 그대로는 적혀 있지 않아요.</p>';
  return`<div class="dz-kb"><h3 class="dz-h">질병관리청 표에는</h3>${h}<p class="dz-kl">${link('질병관리청 표에서 직접 확인하기')}</p></div>`;
}
function card(c){
  const r=M.get(c);
  if(!r&&KD.k[c]){const g=KD.d[KD.k[c][0]][0];return`<section class="lt-card dz-r g${g}"><p class="dz-v">법정감염병 ${DAN[g]}</p><p class="dz-n"><span class="c">${dot(c)}</span></p><p class="dz-p">심평원 자료에는 없고 질병관리청 표에만 있는 코드예요. 진단 내용과 신고 기준을 확인하세요.</p>${kbox(c)}</section>`}
  if(!r){
    let p=c;while(p.length>3&&!M.has(p))p=p.slice(0,-1);
    const near=M.get(p),L=near?[near,...kids(near).filter(x=>x.c.length===p.length+1)]:[];
    return`<section class="lt-card dz-r g0"><p class="dz-v">없는 코드예요</p><p class="dz-n"><span class="c">${esc(dot(c))}</span></p><p class="dz-p">심평원 자료에 없는 코드라 판별할 수 없어요. 진단서의 글자와 숫자를 다시 확인하세요.</p>${L.length?`<h3 class="dz-h">가까운 코드</h3><ul class="dz-ul">${L.map(x=>li(x)).join('')}</ul>`:''}</section>`;
  }
  const K=kids(r),U=ups(r),G=[...U,...K].filter(x=>x.e),full=K.filter(x=>!x.p);
  const only=!KD.k[c]&&KD.p[c];   // 다른 코드와 함께일 때만
  let cls,v,p;
  if(only){cls=r.g?'g'+r.g:'gq';v=r.g?`${DAN[r.g]}인지 확인이 필요해요`:'추가 확인이 필요해요';p='이 코드 하나만으로는 정해지지 않아요. 진단서에 아래 코드가 함께 적혀 있는지 확인하세요.'}
  else if(!r.g&&r.e){cls='g'+r.e;v=`법정감염병 ${DAN[r.e]}`;p='심평원 자료에는 등급 표시가 없지만, 질병관리청 표에는 들어 있는 코드예요. 진단 내용과 신고 기준을 확인하세요.'}
  else if(r.g){cls='g'+r.g;v=`법정감염병 ${DAN[r.g]}`;p='심평원 자료에 등급이 표시된 코드예요. 실제 신고 대상인지는 진단 내용과 신고 기준을 확인하세요.'}
  else if(G.length){cls='gq';v='추가 확인이 필요해요';
    const gs=[...new Set(full.map(x=>x.e))];
    p=full.length&&gs.length===1&&gs[0]?`이 코드에는 표시가 없지만, 더 자세한 코드 ${full.length}개는 모두 ${DAN[gs[0]]}이에요. 진단서에서 자세한 코드를 확인하세요.`
      :'이 코드에는 표시가 없고, 관련 코드 가운데 등급이 표시된 것이 있어요. 진단서에서 자세한 코드를 확인하세요.'}
  else{cls='g0';v='법정감염병 표시 없음';p='심평원 자료와 질병관리청 표에 모두 등급이 없어 해당하지 않는 것으로 볼 수 있어요. 다만 비해당으로 확정된 것은 아니에요.'}
  if(r.p&&!G.length)p+=' 이 코드는 뒤에 숫자가 더 붙는 묶음 코드예요.';
  const syn=r.n.slice(1);
  return`<section class="lt-card dz-r ${cls}"><p class="dz-v">${v}</p><p class="dz-n"><span class="c">${dot(r.c)}</span>${esc(r.n[0])}</p><p class="dz-p">${p}</p>${syn.length?`<p class="dz-syn">다른 이름: ${syn.slice(0,8).map(esc).join(', ')}${syn.length>8?` 외 ${syn.length-8}개`:''}</p>`:''}${kbox(r.c)}${G.length?`<h3 class="dz-h">등급이 있는 관련 코드 ${G.length}개</h3><ul class="dz-ul">${G.map(x=>li(x)).join('')}</ul>`:''}</section>`;
}
/* 학교에서 흔히 쓰는 이름 → 원본에 적힌 이름 */
const AL=[['유행성이하선염','볼거리'],['이하선염','볼거리'],['독감','인플루엔자'],['covid19','코로나19'],['코비드','코로나'],['각결막염','각막결막염'],['세균성이질','시겔라증'],['에이즈','사람면역결핍바이러스'],['마이코플라즈마','마이코플라스마'],['폐렴구균','폐렴알균'],['수막구균','수막알균'],['뎅기열','뎅기'],['원숭이두창','엠폭스'],['천연두','마마'],['aids','사람면역결핍바이러스']];
function names(t0){
  if(/^\s*[a-z]\.?\d?\.?\s*$/i.test(t0))return'<section class="lt-card"><p class="dz-p" style="margin:0">코드는 B01처럼 세 자리부터 찾아요.</p></section>';
  let t=t0,al=sq(t0);for(const[a,b]of AL)if(al.includes(a)&&!R.some(r=>r.s.some(x=>x.includes(al)))){const l=t.toLowerCase();t=l.includes(a)?l.replace(a,b):al.replace(a,b);al=sq(t)}
  const w=t.trim().split(/[\s,]+/).map(sq).filter(Boolean),k=w.join('');
  if(k.length<2)return'<section class="lt-card"><p class="dz-p" style="margin:0">두 글자 이상 넣어 주세요. 코드는 B01처럼 세 자리부터 찾아요.</p></section>';
  const F=[],flu=k.includes('인플루엔자')&&!k.includes('균');   // 인플루엔자균(세균)은 독감과 다른 병이라 섞지 않음
  for(const r of R){let best=9,alt='';
    r.s.forEach((s,i)=>{if(flu)s=s.replace(/인플루엔자균/g,'');const v=s===k||r.w[i].includes(k)?0:s.startsWith(k)?1:s.includes(k)?2:w.length>1&&w.every(x=>s.includes(x))?3:9;if(v<best){best=v;alt=r.n[i]}});
    if(best<9)F.push([best===0&&!/[STV-Z]/.test(r.c[0])?0:1,r.e?0:1,best,r,alt])}
  const kk=({'에이즈':'aids','볼거리':'유행성이하선염','원숭이두창':'엠폭스','천연두':'두창'})[sq(t0)]||sq(t0),rk=x=>{const s=sq(x[1]);return s===k?0:s.startsWith(k)?1:2},KF=KD.d.map((x,i)=>[x,i]).filter(([x])=>{const s=sq(x[1]);return(s.includes(kk)||s.includes(k))&&!(flu&&s.includes('헤모필루스'))}).sort((a,b)=>rk(a[0])-rk(b[0])||a[1]-b[1]);
  const kh=KF.length?`<section class="lt-card"><h2>질병관리청 표의 감염병 ${KF.length}개</h2><ul class="dz-k">${KF.slice(0,20).map(([x,i])=>kd(i,x[2]?'질병코드 '+x[2].replace(/&(?=[A-Z])/g,'& ').replace(/ +/g,' '):'질병코드가 적혀 있지 않아요')).join('')}</ul>${/&/.test(KF.map(([x])=>x[2]).join())?'<p class="dz-syn">&amp; 뒤의 코드는 다른 진단 코드와 함께 적는 코드예요.</p>':''}<p class="dz-kl">${link('질병관리청 표에서 직접 확인하기')}</p></section>`:'';
  if(!F.length)return kh||`<section class="lt-card"><p class="dz-p" style="margin:0">‘${esc(t0.trim())}’ 이름이 든 병명을 찾지 못했어요. 더 짧은 낱말이나 질병코드로 찾아보세요.</p></section>`;
  F.sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]||(a[3].c<b[3].c?-1:1));
  const g=F.filter(x=>x[3].e).length;
  return kh+`<section class="lt-card"><h2>찾은 병명 ${F.length.toLocaleString()}개</h2><p class="dz-syn" style="margin-top:0">${t!==t0?`심평원 자료의 ‘${esc(t.trim())}’ 이름으로 찾았어요. `:''}${g?`등급이 표시된 코드 ${g}개. `:''}진단서와 같은 코드를 누르세요.</p><ul class="dz-ul">${F.slice(0,limit).map(x=>li(x[3],x[4])).join('')}</ul>${F.length>limit?'<button type="button" class="dz-more" id="dMore">더 보기</button>':''}</section>`;
}
function run(){
  if(!R)return;
  const t=q.value;if(!t.trim()){out.innerHTML='';return}
  const C=codes(t);out.innerHTML=C.length?C.slice(0,50).map(card).join(''):names(t);
}
let tm;q.addEventListener('input',()=>{clearTimeout(tm);limit=30;tm=setTimeout(run,220)});
q.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){clearTimeout(tm);run()}});
$('#dGo').onclick=()=>{limit=30;run();if(!q.value.trim())q.focus()};
$('#dEx').onclick=e=>{const b=e.target.closest('button');if(b){q.value=b.textContent.trim();limit=30;run()}};
out.addEventListener('click',e=>{
  if(e.target.closest('#dMore')){limit+=100;run();return}
  const b=e.target.closest('[data-c]');if(b){q.value=dot(b.dataset.c);run();q.scrollIntoView({block:'center'})}});
{const p=new URLSearchParams(location.search).get('q');if(p)q.value=p}
load().then(run).catch(()=>{out.innerHTML='<section class="lt-card"><p class="dz-p" style="margin:0">이 브라우저에서는 자료를 열 수 없어요. 크롬, 엣지, 웨일의 최신 판으로 열어 주세요.</p></section>'});
})();
