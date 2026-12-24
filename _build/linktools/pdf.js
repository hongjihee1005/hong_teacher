/* PDF 자르기·합치기 (2026-12-24 선생님 요청) — 모든 일은 이 기기 브라우저 안에서만.
   pdf-lib 1.17.1(MIT)로 쪽을 옮기고, pdf.js 3.11.174(Apache-2.0)로 작은 그림을 그리고, JSZip 3.10.1(MIT)로 여러 파일을 묶음 — 모두 cdnjs, 쓸 때만 받음. */
(function(){
const CDN='https://cdnjs.cloudflare.com/ajax/libs/';
const LIB={lib:CDN+'pdf-lib/1.17.1/pdf-lib.min.js',pdfjs:CDN+'pdf.js/3.11.174/pdf.min.js',worker:CDN+'pdf.js/3.11.174/pdf.worker.min.js',zip:CDN+'jszip/3.10.1/jszip.min.js'};
const got={};
function need(k){if(got[k])return got[k];return got[k]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=LIB[k];s.onload=()=>{if(k==='pdfjs')pdfjsLib.GlobalWorkerOptions.workerSrc=LIB.worker;ok()};s.onerror=()=>{got[k]=null;no(new Error('도구를 받지 못했어요. 인터넷 연결을 확인해 주세요.'))};document.head.appendChild(s)})}
const msg=(el,t,c)=>{el.textContent=t||'';el.className='lt-msg'+(c?' '+c:'')};
/* 저장 이름은 영어·숫자만 — 한글 이름은 브라우저에 따라 'download'로 바뀜(도장 만들기와 같은 까닭) */
const base=n=>String(n||'').replace(/\.[^.]+$/,'').replace(/[^A-Za-z0-9_-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40)||'document';
const stamp=()=>{const d=new Date(),z=x=>String(x).padStart(2,'0');return `${d.getFullYear()}${z(d.getMonth()+1)}${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}`};
const isImg=f=>/^image\/(png|jpe?g)$/.test(f.type)||/\.(png|jpe?g)$/i.test(f.name);
const isPdf=f=>f.type==='application/pdf'||/\.pdf$/i.test(f.name);
const kb=n=>n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB';

/* '1-3, 5, 8-' 같은 글 → 쪽 번호 배열(1부터). 틀리면 오류 */
function parsePages(t,max){t=String(t||'').replace(/\s/g,'').replace(/[~∼〜]/g,'-').replace(/[，、]/g,',');if(!t)return null;const out=[];
 for(const p of t.split(',')){if(!p)continue;const m=p.match(/^(\d*)-(\d*)$/);let a,b;
  if(m){a=m[1]?+m[1]:1;b=m[2]?+m[2]:max}else if(/^\d+$/.test(p)){a=b=+p}else throw new Error(`'${p}'를 읽지 못했어요. 예: 1-3, 5, 8-10`);
  if(a<1||b>max||a>b)throw new Error(`'${p}' — 이 파일은 1~${max}쪽이에요.`);for(let i=a;i<=b;i++)out.push(i)}
 return out}
/* 나누기 글 '1-3, 4-6' → [[1,2,3],[4,5,6]] */
function parseGroups(t,max){return String(t||'').split(/[,，、;]/).map(x=>x.trim()).filter(Boolean).map(x=>parsePages(x,max))}

async function thumb(pdf,n,w){const pg=await pdf.getPage(n);const v=pg.getViewport({scale:1});const sc=w/v.width;const vp=pg.getViewport({scale:sc*(window.devicePixelRatio>1?2:1)});
 const c=document.createElement('canvas');c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;return c}
async function openPdfJs(buf){await need('pdfjs');return pdfjsLib.getDocument({data:buf.slice(0)}).promise}
async function loadLib(buf){await need('lib');try{return await PDFLib.PDFDocument.load(buf,{ignoreEncryption:true})}catch(e){throw new Error('이 PDF를 열지 못했어요. 비밀번호가 걸렸거나 손상된 파일일 수 있어요.')}}
async function finish(doc,name){const bytes=await doc.save();save(new Blob([bytes],{type:'application/pdf'}),name);return bytes.length}

/* ───── 탭 ───── */
document.querySelectorAll('.pd-tab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.pd-tab').forEach(x=>x.setAttribute('aria-selected',x===b));
 document.querySelectorAll('.pd-pane').forEach(p=>p.hidden=p.id!==b.dataset.p);try{localStorage.setItem('hj-pdftool-tab',b.dataset.p)}catch(e){}});
try{const t=localStorage.getItem('hj-pdftool-tab');if(t){const b=document.querySelector(`.pd-tab[data-p="${t}"]`);b&&b.click()}}catch(e){}

function drop(zone,input,on){zone.addEventListener('dragover',e=>{e.preventDefault();zone.classList.add('pd-over')});zone.addEventListener('dragleave',()=>zone.classList.remove('pd-over'));
 zone.addEventListener('drop',e=>{e.preventDefault();zone.classList.remove('pd-over');on([...e.dataTransfer.files])});input.onchange=()=>{on([...input.files]);input.value=''}}

/* ───── 합치기 ───── */
const M={list:[]};let mid=0;
const mList=$('#pmList'),mMsg=$('#pmMsg');
drop($('#pmDrop'),$('#pmFile'),addFiles);
async function addFiles(files){const bad=files.filter(f=>!isPdf(f)&&!isImg(f));if(bad.length)msg(mMsg,`PDF·JPG·PNG 파일만 넣을 수 있어요 (${bad.map(f=>f.name).join(', ')} 빼고 넣음).`,'bad');else msg(mMsg,'');
 for(const f of files.filter(f=>isPdf(f)||isImg(f))){const it={id:++mid,f,name:f.name,img:isImg(f),n:1,pick:'',buf:await f.arrayBuffer()};M.list.push(it);
  if(!it.img){try{const p=await openPdfJs(it.buf);it.n=p.numPages;it.pj=p}catch(e){it.err='이 PDF를 열지 못했어요(비밀번호·손상).'}}
  renderM()}}
function renderM(){mList.innerHTML='';$('#pmGo').disabled=!M.list.filter(x=>!x.err).length;$('#pmEmpty').hidden=!!M.list.length;
 M.list.forEach((it,i)=>{const li=document.createElement('li');li.className='pd-item'+(it.err?' pd-bad':'');li.draggable=true;li.dataset.i=i;
  li.innerHTML=`<span class="pd-no">${i+1}</span><span class="pd-th"></span><span class="pd-meta"><b title="${esc(it.name)}">${esc(it.name)}</b><small>${it.err?esc(it.err):it.img?'그림 → 한 쪽':it.n+'쪽'} · ${kb(it.f.size)}</small>
  ${it.img||it.err?'':`<label class="pd-pick">넣을 쪽 <input class="lt-in" value="${esc(it.pick)}" placeholder="모두 (예: 1-3, 5)" aria-label="${esc(it.name)}에서 넣을 쪽"></label>`}</span>
  <span class="pd-acts"><button type="button" class="pd-ib" data-a="up" aria-label="위로" ${i?'':'disabled'}>↑</button><button type="button" class="pd-ib" data-a="dn" aria-label="아래로" ${i<M.list.length-1?'':'disabled'}>↓</button><button type="button" class="pd-ib" data-a="rm" aria-label="빼기">✕</button></span>`;
  const th=li.querySelector('.pd-th');
  if(it.img){const im=new Image();im.src=URL.createObjectURL(it.f);im.alt='';th.appendChild(im)}else if(it.pj){(it.tc?Promise.resolve(it.tc):thumb(it.pj,1,64).then(c=>it.tc=c)).then(c=>{const k=document.createElement('img');k.src=c.toDataURL();k.alt='';th.appendChild(k)}).catch(()=>{})}
  const inp=li.querySelector('.pd-pick input');if(inp)inp.oninput=()=>it.pick=inp.value;
  li.querySelectorAll('.pd-ib').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='rm')M.list.splice(i,1);else{const j=a==='up'?i-1:i+1;[M.list[i],M.list[j]]=[M.list[j],M.list[i]]}renderM()});
  li.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',i);li.classList.add('pd-drag')});li.addEventListener('dragend',()=>li.classList.remove('pd-drag'));
  li.addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files'))return;e.preventDefault()});
  li.addEventListener('drop',e=>{const from=+e.dataTransfer.getData('text/plain');if(isNaN(from)||e.dataTransfer.files.length)return;e.preventDefault();e.stopPropagation();const [x]=M.list.splice(from,1);M.list.splice(i,0,x);renderM()});
  mList.appendChild(li)});
 const tot=M.list.filter(x=>!x.err).reduce((s,x)=>{try{return s+(x.img?1:(parsePages(x.pick,x.n)||Array(x.n)).length)}catch(e){return s}},0);$('#pmCount').textContent=M.list.length?`모두 ${tot}쪽`:''}
mList.addEventListener('input',()=>{clearTimeout(renderM.t);renderM.t=setTimeout(()=>{const tot=M.list.filter(x=>!x.err).reduce((s,x)=>{try{return s+(x.img?1:(parsePages(x.pick,x.n)||Array(x.n)).length)}catch(e){return s}},0);$('#pmCount').textContent=`모두 ${tot}쪽`},300)});
$('#pmClear').onclick=()=>{M.list=[];renderM();msg(mMsg,'')};
$('#pmGo').onclick=async()=>{const go=$('#pmGo');go.disabled=true;msg(mMsg,'합치는 중이에요…');
 try{await need('lib');const out=await PDFLib.PDFDocument.create();
  for(const it of M.list){if(it.err)continue;
   if(it.img){const png=/png/i.test(it.f.type)||/\.png$/i.test(it.name);const im=png?await out.embedPng(it.buf):await out.embedJpg(it.buf);
    const land=im.width>im.height;const W=land?841.89:595.28,H=land?595.28:841.89;const s=Math.min(W/im.width,H/im.height);const w=im.width*s,h=im.height*s;
    out.addPage([W,H]).drawImage(im,{x:(W-w)/2,y:(H-h)/2,width:w,height:h});continue}
   let pages;try{pages=parsePages(it.pick,it.n)}catch(e){throw new Error(it.name+': '+e.message)}
   const src=await loadLib(it.buf);const idx=(pages||src.getPageIndices().map(x=>x+1)).map(x=>x-1);
   (await out.copyPages(src,idx)).forEach(p=>out.addPage(p))}
  const nm=`merged-${stamp()}.pdf`;
  const n=out.getPageCount(),sz=await finish(out,nm);msg(mMsg,`✔ ${n}쪽 PDF를 저장했어요 (${kb(sz)}) — ${nm}`,'ok')}
 catch(e){msg(mMsg,e.message||String(e),'bad')}go.disabled=false};

/* ───── 자르기 ───── */
const S={};const sMsg=$('#psMsg'),grid=$('#psGrid');
drop($('#psDrop'),$('#psFile'),async files=>{const f=files.find(isPdf);if(!f){msg(sMsg,'PDF 파일을 골라 주세요.','bad');return}await openSplit(f)});
async function openSplit(f){msg(sMsg,'여는 중이에요…');grid.innerHTML='';$('#psWork').hidden=true;
 try{const buf=await f.arrayBuffer();const pj=await openPdfJs(buf);Object.assign(S,{f,buf,pj,n:pj.numPages,sel:new Set(),rot:{}});
  $('#psName').textContent=`${f.name} · ${S.n}쪽 · ${kb(f.size)}`;$('#psWork').hidden=false;msg(sMsg,'');drawGrid()}
 catch(e){msg(sMsg,'이 PDF를 열지 못했어요. 비밀번호가 걸렸거나 손상된 파일일 수 있어요.','bad')}}
let io;
function drawGrid(){grid.innerHTML='';io&&io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const b=e.target;io.unobserve(b);
  thumb(S.pj,+b.dataset.n,150).then(c=>{c.className='pd-cv';b.querySelector('.pd-pg').appendChild(c);mark()}).catch(()=>{})}),{rootMargin:'300px'});
 for(let n=1;n<=S.n;n++){const b=document.createElement('button');b.type='button';b.className='pd-card';b.dataset.n=n;b.setAttribute('aria-pressed','false');
  b.innerHTML=`<span class="pd-pg"></span><span class="pd-cap"><span class="pd-ck" aria-hidden="true"></span>${n}쪽<span class="pd-rot"></span></span>`;
  b.onclick=e=>{if(e.shiftKey&&S.last){const [a,z]=[Math.min(S.last,n),Math.max(S.last,n)];for(let i=a;i<=z;i++)S.sel.add(i)}else S.sel.has(n)?S.sel.delete(n):S.sel.add(n);S.last=n;mark()};
  grid.appendChild(b);io.observe(b)}mark()}
function mark(){grid.querySelectorAll('.pd-card').forEach(b=>{const n=+b.dataset.n,on=S.sel.has(n);b.setAttribute('aria-pressed',on);b.classList.toggle('pd-on',on);
  const r=S.rot[n]||0;const cv=b.querySelector('.pd-cv');if(cv)cv.style.transform=r?`rotate(${r}deg)`+(r%180?' scale(.75)':''):'';b.dataset.r=r;b.querySelector('.pd-rot').textContent=r?` ${r}° 돌림`:''});
 const k=S.sel.size;$('#psSel').textContent=k?`${k}쪽 골랐어요 (${[...S.sel].sort((a,b)=>a-b).join(', ').slice(0,60)}${k>12?'…':''})`:'쪽을 눌러 고르세요. Shift를 누른 채 누르면 사이를 한꺼번에 골라요.';
 document.querySelectorAll('.psneed').forEach(x=>x.disabled=!k)}
$('#psAll').onclick=()=>{for(let i=1;i<=S.n;i++)S.sel.add(i);mark()};$('#psNone').onclick=()=>{S.sel.clear();mark()};
$('#psOdd').onclick=()=>{S.sel.clear();for(let i=1;i<=S.n;i+=2)S.sel.add(i);mark()};$('#psEven').onclick=()=>{S.sel.clear();for(let i=2;i<=S.n;i+=2)S.sel.add(i);mark()};
$('#psRange').onchange=$('#psRangeGo').onclick=()=>{try{const p=parsePages($('#psRange').value,S.n);if(!p)return;S.sel=new Set(p);mark();msg(sMsg,'')}catch(e){msg(sMsg,e.message,'bad')}};
$('#psRot').onclick=()=>{S.sel.forEach(n=>S.rot[n]=((S.rot[n]||0)+90)%360);mark()};
async function build(pages){const src=await loadLib(S.buf);const out=await PDFLib.PDFDocument.create();const cp=await out.copyPages(src,pages.map(x=>x-1));
 cp.forEach((p,i)=>{const r=S.rot[pages[i]]||0;if(r)p.setRotation(PDFLib.degrees((p.getRotation().angle+r)%360));out.addPage(p)});return out}
async function run(btn,fn){btn.disabled=true;msg(sMsg,'만드는 중이에요…');try{await need('lib');await fn()}catch(e){msg(sMsg,e.message||String(e),'bad')}btn.disabled=false;mark()}
const sorted=()=>[...S.sel].sort((a,b)=>a-b);
$('#psKeep').onclick=e=>run(e.currentTarget,async()=>{const p=sorted();const sz=await finish(await build(p),`${base(S.f.name)}-pages.pdf`);msg(sMsg,`✔ 고른 ${p.length}쪽을 새 PDF로 저장했어요 (${kb(sz)}).`,'ok')});
$('#psDrop2').onclick=e=>run(e.currentTarget,async()=>{const p=[];for(let i=1;i<=S.n;i++)if(!S.sel.has(i))p.push(i);if(!p.length)throw new Error('모든 쪽을 빼면 남는 쪽이 없어요.');
 const sz=await finish(await build(p),`${base(S.f.name)}-removed.pdf`);msg(sMsg,`✔ 고른 ${S.sel.size}쪽을 빼고 ${p.length}쪽으로 저장했어요 (${kb(sz)}).`,'ok')});
$('#psRotSave').onclick=e=>run(e.currentTarget,async()=>{const p=[];for(let i=1;i<=S.n;i++)p.push(i);const sz=await finish(await build(p),`${base(S.f.name)}-rotated.pdf`);msg(sMsg,`✔ 돌린 쪽을 넣어 전체 ${S.n}쪽을 저장했어요 (${kb(sz)}).`,'ok')});
async function many(groups,tag){if(!groups.length)throw new Error('나눌 쪽을 적어 주세요. 예: 1-3, 4-6');if(groups.length>300)throw new Error('파일이 너무 많아요(300개까지).');
 await need('zip');const z=new JSZip();const b=base(S.f.name);const w=String(groups.length).length;
 for(let i=0;i<groups.length;i++){const g=groups[i];const d=await build(g);const nm=`${String(i+1).padStart(w,'0')}_${b}_p${g.length>1?g[0]+'-'+g[g.length-1]:g[0]}.pdf`;z.file(nm,await d.save())}
 const blob=await z.generateAsync({type:'blob'});save(blob,`${b}-${tag}.zip`);return blob.size}
$('#psEach').onclick=e=>run(e.currentTarget,async()=>{const g=[];for(let i=1;i<=S.n;i++)g.push([i]);const sz=await many(g,'each');msg(sMsg,`✔ ${S.n}개 PDF를 ZIP 하나로 저장했어요 (${kb(sz)}).`,'ok')});
$('#psEvery').onclick=e=>run(e.currentTarget,async()=>{const k=Math.max(1,parseInt($('#psK').value)||0);const g=[];for(let i=1;i<=S.n;i+=k){const a=[];for(let j=i;j<i+k&&j<=S.n;j++)a.push(j);g.push(a)}
 const sz=await many(g,'every'+k);msg(sMsg,`✔ ${k}쪽씩 ${g.length}개 PDF로 나눠 ZIP으로 저장했어요 (${kb(sz)}).`,'ok')});
$('#psSplit').onclick=e=>run(e.currentTarget,async()=>{const g=parseGroups($('#psGroups').value,S.n);const sz=await many(g,'split');msg(sMsg,`✔ ${g.length}개 PDF로 나눠 ZIP으로 저장했어요 (${kb(sz)}).`,'ok')});
/* 용량으로 나누기(2026-12-24 선생님 요청): 앞에서부터, 정한 크기를 넘지 않는 가장 긴 쪽 묶음을 실제로 저장해 재어 찾음(두 배씩 늘린 뒤 반씩 좁힘) */
$('#psSize').onclick=e=>run(e.currentTarget,async()=>{const mb=parseFloat($('#psMB').value);if(!(mb>0))throw new Error('몇 MB 이하로 나눌지 적어 주세요.');const lim=mb*1048576;
 const memo={};const size=async(a,z)=>{const k=a+'-'+z;if(memo[k]==null){const p=[];for(let i=a;i<=z;i++)p.push(i);memo[k]=(await (await build(p)).save()).length}return memo[k]};
 const groups=[],big=[];let a=1;
 while(a<=S.n){msg(sMsg,`크기를 재는 중이에요… ${a}/${S.n}쪽`);
  if(await size(a,a)>lim){groups.push([a]);big.push(a);a++;continue}
  let ok=a,step=1;while(ok+step<=S.n&&await size(a,ok+step)<=lim){ok+=step;step*=2}
  let lo=ok,hi=Math.min(S.n,ok+step);if(hi>lo&&await size(a,hi)<=lim)lo=hi;
  while(hi-lo>1){const m=(lo+hi)>>1;if(await size(a,m)<=lim)lo=m;else hi=m}
  const g=[];for(let i=a;i<=lo;i++)g.push(i);groups.push(g);a=lo+1}
 if(groups.length===1){msg(sMsg,`이 파일은 이미 ${mb} MB 이하예요 (${kb(await size(1,S.n))}). 나눌 필요가 없어요.`,'ok');return}
 const sz=await many(groups,mb+'MB');
 msg(sMsg,`✔ ${mb} MB 이하씩 ${groups.length}개 PDF로 나눠 ZIP으로 저장했어요 (${kb(sz)}).`+(big.length?` ${big.join(', ')}쪽은 한 쪽만으로도 ${mb} MB를 넘어 따로 한 파일이 됐어요.`:''),big.length?'bad':'ok')});
$('#psClose').onclick=()=>{$('#psWork').hidden=true;grid.innerHTML='';msg(sMsg,'')};
})();
