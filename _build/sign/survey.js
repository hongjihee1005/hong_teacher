/* 서명 받기 › 설문 문항 (2026-12-28 선생님 요청: 회신서처럼 문항마다 고르고 서명하기)
   · 문항 = {q:물음, o:[보기], m:1(여러 개), t:1(글로 쓰기), i:[문항, 보기](그 보기를 골랐을 때만), n:1(안 답해도 됨)}
   · 이미 배포한 Code.gs를 바꾸지 않도록 문항은 안내 글(body) 끝에 보이지 않는 글자 + JSON으로 붙여 저장하고(pack), 받은 뒤 뗌(unpack)
   · 답은 '고른 것' 칸에 '1) 예 / 2) 일반 흰우유'로 저장 — 기록 시트에서도 그대로 읽힘
   · 양식(PDF·한글)에서 문항·보기·V표 자리·이름 자리를 찾음(detPdf·detHwpx) */
(function(){
const SEP='\u200b',NL='\u2028';
const nz=s=>(s||'').replace(/\s+/g,'');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* ── 저장 꼴 ── */
function pack(body,qs){const b=String(body||'').split(SEP).join('').replace(/\r?\n/g,NL);return qs&&qs.length?b+SEP+JSON.stringify(qs.map(strip)):b}
const strip=q=>{const x={q:q.q};if(q.t)x.t=1;else{x.o=q.o;if(q.m)x.m=1}if(q.i)x.i=q.i;if(q.n)x.n=1;return x};
function unpack(s){s=String(s||'');const k=s.indexOf(SEP);let qs=null;
 if(k>=0){try{const j=JSON.parse(s.slice(k+1));if(Array.isArray(j))qs=j.filter(x=>x&&typeof x.q==='string').map(x=>({q:x.q,o:Array.isArray(x.o)?x.o.map(String):[],m:x.m?1:0,t:x.t?1:0,i:Array.isArray(x.i)?x.i:null,n:x.n?1:0}))}catch(e){}s=s.slice(0,k)}
 return{body:s.split(NL).join('\n'),qs:qs&&qs.length?qs:null}}
/* ── 답 ── ans[i] = 고른 보기 글 배열(글로 쓰기는 [글]) */
const encA=ans=>ans.map((a,i)=>a&&a.length?(i+1)+') '+a.join(', '):'').filter(Boolean).join(' / ');
function decA(ch,qs){const out=qs.map(()=>[]);String(ch||'').split(/ \/ (?=\d{1,2}\) )/).forEach(p=>{const m=/^(\d{1,2})\) ([\s\S]*)$/.exec(p);if(!m)return;const q=qs[+m[1]-1];if(!q)return;
  out[+m[1]-1]=q.t?[m[2]]:q.m?m[2].split(', ').filter(Boolean):[m[2]]});return out}
const shown=(qs,i,ans,dep)=>{const c=qs[i].i;if(!c||!qs[c[0]]||(dep||0)>12)return true;return shown(qs,c[0],ans,(dep||0)+1)&&(ans[c[0]]||[]).includes(qs[c[0]].o[c[1]])};
/* 가장 길게 답했을 때의 글자 수(서버는 400자까지) */
const maxLen=qs=>qs.reduce((a,q)=>a+6+(q.t?60:q.m?q.o.join(', ').length:Math.max(0,...q.o.map(x=>x.length))),0);
function check(qs){if(!qs.length)return'문항을 하나 넘게 만들어 주세요.';if(qs.length>12)return'문항은 12개까지 만들 수 있어요.';
 for(let i=0;i<qs.length;i++){const q=qs[i];if(!q.q)return(i+1)+'번 문항의 물음을 적어 주세요.';if(!q.t){if(q.o.length<2)return(i+1)+'번 문항의 보기를 둘 넘게 적어 주세요.';if(new Set(q.o).size<q.o.length)return(i+1)+'번 문항에 같은 보기가 두 번 있어요.'}}
 if(maxLen(qs)>390)return'답을 모두 모으면 너무 길어요. 보기 글을 짧게 하거나 문항을 줄여 주세요.';return''}
/* 문항별로 센 것: [{q, n:답한 사람, c:[보기별 수], t:[쓴 글]}] */
function tally(qs,rows){const A=rows.map(r=>decA(r.ch,qs));return qs.map((q,i)=>({q,n:A.filter(a=>a[i].length).length,c:q.o.map(o=>A.filter(a=>a[i].includes(o)).length),t:q.t?A.map(a=>a[i][0]).filter(Boolean):[]}))}
function tallyHtml(qs,rows){return `<div class="sq-tal">${tally(qs,rows).map((t,i)=>`<div><p><b>${i+1}.</b> ${esc(t.q.q)} <small>${t.n}명 답함</small></p>${t.q.t?`<p class="tx">${t.t.length?t.t.map(esc).join(' · '):'아직 없어요'}</p>`:`<ul>${t.q.o.map((o,k)=>`<li><span>${esc(o)}</span><i><u style="width:${rows.length?Math.round(t.c[k]/rows.length*100):0}%"></u></i><b>${t.c[k]}</b></li>`).join('')}</ul>`}</div>`).join('')}</div>`}
const chHtml=(ch,qs)=>decA(ch,qs).map((a,i)=>a.length?`${i+1}) ${esc(a.join(', '))}`:'').filter(Boolean).join('<br>');

/* ═════ 서명하는 화면 ═════ */
function signer(box,qs){const ans=qs.map(()=>[]);
 box.innerHTML=qs.map((q,i)=>`<fieldset class="sq-f" data-i="${i}"><legend><b>문항 ${i+1}.</b> ${esc(q.q)}${q.m?' <small>(여러 개 골라도 돼요)</small>':''}${q.n?' <small>(안 써도 돼요)</small>':''}</legend>${q.t?`<input class="lt-in" maxlength="60" autocomplete="off" aria-label="${esc(q.q)}">`:`<div class="sg-chs">${q.o.map((o,k)=>`<label><input type="${q.m?'checkbox':'radio'}" name="sq${i}" value="${k}"> ${esc(o)}</label>`).join('')}</div>`}<p class="sq-e" role="alert" hidden></p></fieldset>`).join('');
 const F=[...box.querySelectorAll('.sq-f')];
 const read=()=>{F.forEach((f,i)=>{const q=qs[i];if(q.t){const v=f.querySelector('input').value.replace(/\s+/g,' ').replace(/ \/ (?=\d)/g,'/').trim();ans[i]=v?[v]:[]}else ans[i]=[...f.querySelectorAll('input:checked')].map(x=>q.o[+x.value])});
  F.forEach((f,i)=>{const s=shown(qs,i,ans);f.hidden=!s;if(!s)ans[i]=[]})};
 box.oninput=e=>{read();const f=e.target.closest('.sq-f');if(f)f.querySelector('.sq-e').hidden=true};read();
 return{get(){read();return encA(ans)},
  bad(){read();for(let i=0;i<qs.length;i++)if(!F[i].hidden&&!qs[i].n&&!ans[i].length){const e=F[i].querySelector('.sq-e');e.textContent=qs[i].t?'답을 적어 주세요.':'해당하는 것을 골라 주세요.';e.hidden=false;F[i].scrollIntoView({behavior:'smooth',block:'center'});const x=F[i].querySelector('input');if(x)x.focus({preventScroll:true});return(i+1)+'번 물음에 답해 주세요.'}return''}}}

/* ═════ 만들기 화면: 문항 고치기 ═════ r = 양식에서 찾은 문항 차례(V표 자리와 이어 줌) */
function editor(box,onChange){let Q=[];
 const set=qs=>{Q=(qs||[]).map((q,i)=>({q:q.q,o:(q.o||[]).slice(),m:q.m?1:0,t:q.t?1:0,n:q.n?1:0,i:q.i?q.i.slice():null,r:q.r===undefined?i:q.r,ro:(q.o||[]).map((_,k)=>k)}));draw()};
 const blank=()=>({q:'',o:['예','아니요'],m:0,t:0,n:0,i:null,r:null,ro:[null,null]});
 const fixIf=()=>Q.forEach((q,i)=>{if(q.i&&(q.i[0]>=i||!Q[q.i[0]]||Q[q.i[0]].t||!(q.i[1]<Q[q.i[0]].o.length)))q.i=null});
 function draw(){fixIf();
  box.innerHTML=Q.map((q,i)=>`<div class="sq-c" data-i="${i}"><div class="sq-h"><b>${i+1}번 문항</b><span></span>${i?`<button type="button" class="lt-btn" data-a="up" aria-label="${i+1}번 문항을 위로">위로</button>`:''}<button type="button" class="lt-btn" data-a="del" aria-label="${i+1}번 문항 지우기">지우기</button></div>
   <textarea class="lt-in" data-k="q" rows="2" maxlength="150" placeholder="물음을 적어요. 예: 유상 우유급식에 참여하시겠습니까?" aria-label="${i+1}번 물음">${esc(q.q)}</textarea>
   <div class="sq-t" role="radiogroup" aria-label="답하는 방법">${[['','하나만 고르기'],['m','여러 개 고르기'],['t','글로 쓰기']].map(([v,l])=>`<label><input type="radio" name="sqt${i}" value="${v}"${(q.t?'t':q.m?'m':'')===v?' checked':''}> ${l}</label>`).join('')}</div>
   ${q.t?'':`<div class="sq-o">${q.o.map((o,k)=>`<div><input class="lt-in" data-o="${k}" maxlength="40" value="${esc(o)}" placeholder="보기 ${k+1}" aria-label="${i+1}번 보기 ${k+1}"><button type="button" class="lt-btn" data-a="odel" data-k="${k}" aria-label="보기 ${k+1} 빼기">✕</button></div>`).join('')}<button type="button" class="lt-btn" data-a="oadd">＋ 보기 더하기</button></div>`}
   <div class="sq-x">${Q.slice(0,i).some(p=>!p.t)?`<label>언제 묻나요? <select class="lt-in" data-k="i"><option value="">언제나</option>${Q.slice(0,i).map((p,a)=>p.t?'':p.o.map((o,b)=>o?`<option value="${a},${b}"${q.i&&q.i[0]===a&&q.i[1]===b?' selected':''}>${a+1}번에서 '${esc(o)}'${/[가-힣]$/.test(o)&&(o.charCodeAt(o.length-1)-0xAC00)%28?'을':'를'} 골랐을 때만</option>`:'').join('')).join('')}</select></label>`:''}<label><input type="checkbox" data-k="n"${q.n?'':' checked'}> 꼭 답해야 해요</label></div></div>`).join('')+'<button type="button" class="lt-btn" data-a="add">＋ 문항 더하기</button>';onChange()}
 const at=e=>{const c=e.target.closest('.sq-c');return c?+c.dataset.i:-1};
 box.oninput=e=>{const i=at(e),t=e.target;if(i<0)return;const q=Q[i];if(t.dataset.k==='q')q.q=t.value;else if(t.dataset.o!=null)q.o[+t.dataset.o]=t.value;else return;onChange()};
 box.onchange=e=>{const i=at(e),t=e.target;if(i<0)return;const q=Q[i];if(t.dataset.k==='n'){q.n=t.checked?0:1;return onChange()}if(t.dataset.k==='i'){q.i=t.value?t.value.split(',').map(Number):null;return onChange()}
  if(t.dataset.o!=null)return draw();
  if(t.type==='radio'){q.t=t.value==='t'?1:0;q.m=t.value==='m'?1:0;if(!q.t&&!q.o.length){q.o=['',''];q.ro=[null,null]}draw();const x=box.querySelector(`[name=sqt${i}]:checked`);if(x)x.focus()}};
 box.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const i=at(e),a=b.dataset.a;let f='';
  if(a==='add'){Q.push(blank());f=`.sq-c[data-i="${Q.length-1}"] textarea`}
  else if(a==='del'){Q.splice(i,1);Q.forEach(q=>{if(q.i){if(q.i[0]===i)q.i=null;else if(q.i[0]>i)q.i[0]--}})}
  else if(a==='up'){[Q[i-1],Q[i]]=[Q[i],Q[i-1]];Q.forEach(q=>{if(q.i)q.i[0]=q.i[0]===i?i-1:q.i[0]===i-1?i:q.i[0]})}
  else if(a==='oadd'){Q[i].o.push('');Q[i].ro.push(null);f=`.sq-c[data-i="${i}"] [data-o="${Q[i].o.length-1}"]`}
  else if(a==='odel'){const k=+b.dataset.k;Q[i].o.splice(k,1);Q[i].ro.splice(k,1);Q.forEach(q=>{if(q.i&&q.i[0]===i){if(q.i[1]===k)q.i=null;else if(q.i[1]>k)q.i[1]--}})}
  draw();if(f){const x=box.querySelector(f);if(x)x.focus()}};
 /* 빈 보기는 빼고, 조건의 보기 번호도 맞춤. map[i] = {r:찾은 문항, ro:[찾은 보기]} */
 const get=()=>{const keep=Q.map(q=>q.t?[]:q.o.map((o,k)=>o.trim()?k:-1).filter(k=>k>=0));
  const qs=Q.map((q,i)=>{let c=null;if(q.i){const b=keep[q.i[0]].indexOf(q.i[1]);if(b>=0)c=[q.i[0],b]}return{q:q.q.replace(/\s+/g,' ').trim(),o:keep[i].map(k=>q.o[k].replace(/\s+/g,' ').replace(/,\s*/g,'·').trim()),m:q.m,t:q.t,n:q.n,i:c}});
  return{qs,map:Q.map((q,i)=>({r:q.r,ro:keep[i].map(k=>q.ro[k])}))}};
 return{set,get,empty:()=>!Q.length,start(){if(!Q.length){Q=[blank()];draw()}}}}
/* 찾은 V표 자리 [[문항,보기,쪽,x,y]…]를 고친 문항 차례로 */
function remap(sv,map){const out=[];map.forEach((m,i)=>m.ro.forEach((ro,k)=>{const s=m.r!=null&&ro!=null&&(sv||[]).find(x=>x[0]===m.r&&x[1]===ro);if(s)out.push([i,k].concat(s.slice(2)))}));return out}

/* ═════ 양식에서 문항 찾기 ═════ */
const CIR='①-⑳⑴-⒇⓵-⓾❶-❿';
const ASK=/[?？]|하십니까|습니까|까요|나요/;
const STOP=/성\s*명|이\s*름|서\s*명|날\s*인|귀\s*하|^\s*20\d\d\s*[.년]/;
const NOTE=/^\s*[*※]/;
const clean=s=>s.replace(/\s+/g,' ').replace(/[(（]\s*[)）]\s*$/,'').replace(/^[\s:.,·-]+|[\s:,·]+$/g,'').trim();
/* 글 한 줄에서 보기: {label, k:'mark'|'par', a, b(표시 자리), e(보기 글 끝)} */
function optsIn(s,from){const t=s.slice(from),out=[];let m;const add=(label,k,a,b,e)=>{label=clean(label);if(label&&label.length<=40)out.push({label,k,a:from+a,b:from+b,e:from+e})};
 const f=t.search(/[□☐]/),lead=f>0&&nz(t.slice(0,f))&&!new RegExp('['+CIR+']').test(t);
 if(lead){const re=/([^□☐]+?)\s*([□☐])/g;while((m=re.exec(t)))add(m[1],'mark',m.index+m[0].length-1,m.index+m[0].length,m.index+m[0].length)}
 else{const re=new RegExp(`([${CIR}]|[□☐])([^${CIR}□☐]*)`,'g');while((m=re.exec(t)))add(m[2],'mark',m.index,m.index+1,m.index+1+m[2].replace(/\s+$/,'').length)}
 if(!out.length){const re=/([^()（）]+?)\s*([(（]\s*[)）])/g;while((m=re.exec(t)))if(!/^\s*(학년|반|번|월|일|명)/.test(t.slice(m.index+m[0].length)))add(m[1].replace(/^\s*\d{1,2}[).]\s*/,''),'par',m.index+m[0].length-m[2].length,m.index+m[0].length,m.index+m[0].length)}
 if(!out.length){const re=/(^|\s)(\d{1,2}[)）])\s*(\S.*?)(?=\s+\d{1,2}[)）]|\s*$)/g;while((m=re.exec(t)))add(m[3],'mark',m.index+m[1].length,m.index+m[1].length+m[2].length,m.index+m[0].length)}
 return out}
const NEG=/아니|않|불|미희망|안\s*함|반대|없/;
/* L = [{s, …}] 차례. cellsAt(j) = 그 줄이 '보기 이름 줄 + 아래 빈칸' 표면 [{label,…}] */
function parse(L,cellsAt){const qs=[];
 for(let j=0;j<L.length;j++){let s=L[j].s;if(!ASK.test(s)||NOTE.test(s))continue;
  const m=/[?？]\s*(?:[(（][^)）]*[)）])?/.exec(s),end=m?m.index+m[0].length:s.length;
  let head=s.slice(0,end),k=j-1;/* 물음이 두 줄이면 앞줄까지 */
  if(!/^\s*([□■◇◆○●▶❍◦*]|\d{1,2}\s*[.)]|[가-하][.)])/.test(s)&&k>=0&&/^\s*([□■◇◆○●▶❍◦]|\d{1,2}\s*[.)])/.test(L[k].s)&&!ASK.test(L[k].s)&&!STOP.test(L[k].s))head=L[k].s+' '+head;
  const all=head;head=head.replace(/^\s*([□■◇◆○●▶❍◦]|\d{1,2}\s*[.)]|[가-하][.)])\s*/,'').replace(/[(（][^()（）]*(표|해당|선택|표시|체크)[^()（）]*[)）]/g,'').replace(/\s+/g,' ').trim();
  let O=optsIn(s,end).map(o=>Object.assign(o,{j})),cell=false;
  for(let n=j+1;n<L.length&&n<=j+12;n++){const t=L[n].s;if(ASK.test(t)||STOP.test(t))break;if(NOTE.test(t))continue;
   const o=optsIn(t,0);if(o.length){O=O.concat(o.map(x=>Object.assign(x,{j:n})));continue}
   if(!O.length){const c=cellsAt(n);if(c){O=c;cell=true;break}}else if(nz(t))break}
  const seen=new Set();O=O.filter(o=>!seen.has(o.label)&&seen.add(o.label));
  if(O.length<2||O.length>12)continue;
  qs.push({q:head.slice(0,150),o:O.map(o=>o.label.replace(/,\s*/g,'·')),m:/모두|복수|중복|여러\s*개/.test(all)?1:0,t:0,n:0,i:null,O,cell})}
 qs.forEach((q,i)=>{if(!/만약|만일|다면|분만|경우에만|응답하신|선택하신|고르신/.test(q.q))return;
  for(let p=i-1;p>=0;p--)if(!qs[p].m&&qs[p].o.length<=3&&qs[p].o.some(o=>NEG.test(o))){const b=qs[p].o.findIndex(o=>!NEG.test(o));if(b>=0)q.i=[p,b];break}});
 return qs}
/* 이름 칸: '학생 성명:   ', '보호자 성명:   ', '(  )학년 (  )반 (  )번' → {key,a,b} */
function blanks(s){const out=[];let m;const re=/((?:학\s*생|보\s*호\s*자|학\s*부\s*모)?)\s*(성\s*명|이\s*름)\s*[:：]?/g;
 while((m=re.exec(s))){const a=m.index+m[0].length,r=/^\s*/.exec(s.slice(a))[0].length,rest=s.slice(a+r);if(!/[:：]$/.test(m[0])&&!r)continue;if(rest&&r<3&&!/^[(（]/.test(rest))continue;
  out.push({key:/보|부/.test(m[1])?'who':'name',a,b:a+r})}
 const r2=/[(（](\s*)[)）]\s*(학\s*년|반|번)/g;while((m=r2.exec(s)))out.push({key:{학:'gr',반:'cl',번:'no'}[m[2][0]],a:m.index+1,b:m.index+1+m[1].length,par:1});
 return out}

/* PDF: 글자마다 x를 어림해 한 줄로 */
function pdfLines(PD,pi){const it=PD.pages[pi].items.slice().sort((a,b)=>Math.abs(b.y-a.y)>2?b.y-a.y:a.x-b.x);const L=[];
 it.forEach(t=>{let l=L[L.length-1];if(!l||Math.abs(l.y-t.y)>2){l={pi,y:t.y,h:t.h,s:'',xs:[],end:0};L.push(l)}
  if(l.s){const g=t.x-l.end;const n=g>t.h*1.2?3:g>t.h*.2?1:0;for(let k=0;k<n;k++){l.s+=' ';l.xs.push(l.end+g*k/n)}}
  const w=t.w/t.s.length;for(let k=0;k<t.s.length;k++){l.s+=t.s[k];l.xs.push(t.x+w*k)}l.end=t.x+t.w;l.h=Math.max(l.h,t.h)});
 return L}
const r1=v=>Math.round(v*10)/10;
function detPdf(PD){const qs=[],sv=[],tx=[];
 let L=[];for(let pi=0;pi<PD.pages.length;pi++)L=L.concat(pdfLines(PD,pi));
 const X=(l,k)=>k<l.xs.length?l.xs[k]:l.end;
 const got=parse(L,n=>{const l=L[n],nx=L[n+1];if(nx&&nx.pi===l.pi&&l.y-nx.y<l.h*1.9)return null;const out=[];const re=/\S+(?: \S+)*/g;let m;while((m=re.exec(l.s)))out.push({label:clean(m[0]),k:'cell',j:n,a:m.index,b:m.index+m[0].length});
  return out.length>=2&&out.every(o=>o.label&&o.label.length<=25&&!/[.다요]$/.test(o.label))?out:null});
 got.forEach((q,i)=>{qs.push({q:q.q,o:q.o,m:q.m,t:0,n:0,i:q.i});q.O.forEach((o,k)=>{const l=L[o.j],x=(X(l,o.a)+X(l,o.b))/2;sv.push([i,k,l.pi,r1(x),r1(o.k==='cell'?l.y-l.h*.85:l.y+l.h*.35)])})});
 /* 이름·학년·반은 '(서명)'이 있는 줄과 그 앞 두 줄에서만 */
 L.forEach((l,j)=>{if(!L.slice(j,j+3).some(x=>x.pi===l.pi&&/\(\s*(서명|인)\s*\)/.test(x.s))||ASK.test(l.s))return;
  blanks(l.s).forEach(b=>{const x0=X(l,b.a),x1=b.b<l.xs.length?X(l,b.b):x0+l.h*8;if(!tx.some(t=>t[0]===b.key))tx.push([b.key,l.pi,r1(b.par?(x0+x1)/2:x0+l.h*.4),r1(l.y+l.h*.35),r1(Math.max(l.h,x1-x0)),r1(l.h),b.par?1:0])})});
 return{qs,sv,tx}}

/* 한글: 문단 차례대로(표 안 문단 포함) */
function hwLines(h){const out=[];h.secs.forEach(sec=>[...h.docs[sec].getElementsByTagNameNS('*','p')].forEach(p=>{const s=window.SGD._t.pText(p).s;if(!nz(s))return;
  let T=null,c=null;for(const t of h.tables){c=t.cells.find(x=>x.el===(p.parentNode&&p.parentNode.parentNode));if(c){T=t;break}}out.push({s,p,T,c})}));return out}
function detHwpx(h){const L=hwLines(h);
 const qs=parse(L,n=>{const {T,c}=L[n];if(!T)return null;const row=T.cells.filter(x=>x.r===c.r).sort((a,b)=>a.c-b.c),low=row.map(x=>T.cells.find(y=>y.r===x.r+x.rs&&y.c===x.c)),
   ok=row.map((x,k)=>nz(x.text)&&nz(x.text).length<=25&&low[k]&&!nz(low[k].text));if(ok.filter(Boolean).length<2)return null;
   return row.map((x,k)=>ok[k]?{label:clean(x.text),k:'cell',to:low[k]}:null).filter(Boolean)});
 return{L,qs}}
/* 한글 개별형: 고른 보기에 V, 이름·학년·반 채우기. info={ans, vals, map}. 돌려주는 값 = 넣은 V 수 */
function fillHwpx(h,ans,sr,vals){const T=window.SGD._t,D=detHwpx(h);let n=0;const ops=new Map();const put=(p,o)=>{if(!ops.has(p))ops.set(p,[]);ops.get(p).push(o)};
 ans.forEach((a,i)=>{const m=sr&&sr[i];const q=m?(m[0]!=null?D.qs[m[0]]:null):D.qs[i];if(!q)return;a.forEach(({k,t})=>{let o=m?(m[1][k]!=null?q.O[m[1][k]]:null):q.O[q.o.indexOf(t)];if(!o)return;n++;
   if(o.k==='cell')T.setCellText(o.to.el,'V');else{const p=D.L[o.j].p,ch=D.L[o.j].s.slice(o.a,o.b);put(p,o.k==='par'?{a:o.a,b:o.b,t:'(V)'}:/[□☐]/.test(ch)?{a:o.a,b:o.b,t:'☑'}:{a:o.e,b:o.e,t:' (V)'})}})});
 D.L.forEach((l,j)=>{if(ASK.test(l.s)||!D.L.slice(j,j+3).some(x=>/\(\s*(서명|인)\s*\)/.test(x.s)))return;blanks(l.s).forEach(b=>{const v=vals[b.key];if(v)put(l.p,{a:b.a,b:b.b,t:' '+v+(b.par?' ':'  ')})})});
 ops.forEach((L,p)=>L.sort((x,y)=>y.a-x.a).forEach(o=>T.spliceP(p,o.a,o.b,o.t)));return n}
/* 문항마다 고른 보기 번호: [[{k,t}]…] */
const picks=(ch,qs)=>decA(ch,qs).map((a,i)=>qs[i].t?[]:a.map(t=>({k:qs[i].o.indexOf(t),t})).filter(x=>x.k>=0));
/* 학년·반: '학년'·'반'을 글로 묻는 문항이 있으면 그 답 */
function gbOf(ch,qs){const o={};if(qs)decA(ch,qs).forEach((a,i)=>{const t=nz(qs[i].q).replace(/[은는?]+$/,''),v=(a[0]||'').replace(/(학년|반)$/,'');if(t==='학년')o.gr=v;if(t==='반')o.cl=v});return o}
/* 다른 양식을 골랐을 때: 받은 문항 ↔ 찾은 문항(물음이 같거나, 보기가 같거나) */
function matchMap(qs,det){const used=new Set();return qs.map(q=>{let r=det.findIndex((d,j)=>!used.has(j)&&nz(d.q)===nz(q.q));if(r<0)r=det.findIndex((d,j)=>!used.has(j)&&d.o.map(nz).join()===q.o.map(nz).join());if(r<0)return{r:null,ro:q.o.map(()=>null)};used.add(r);
  return{r,ro:q.o.map(o=>{const k=det[r].o.findIndex(x=>nz(x)===nz(o));return k<0?null:k})}})}
window.SGQ={pack,unpack,encA,decA,shown,check,tally,tallyHtml,chHtml,signer,editor,remap,detPdf,detHwpx,fillHwpx,picks,gbOf,matchMap,pdfLines};
})();
