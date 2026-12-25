/* 이름표·라벨 인쇄 — 원본 _build/label/label.js (label/index.html을 직접 고치지 말 것)
   라벨지 목록은 sheets.js(window.LBSHEETS), 한글(HWPX) 틀은 build.py가 window.LBHWPX로 넣음. */
(function(){
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEY='hj-label-v1';

/* 그림 묶음 — 한 가지 색 이모지 글꼴(HJ Emoji)로 SVG 안에 그림 */
const PICS={
 animal:['🐶','🐱','🐰','🐻','🐼','🦊','🐷','🐸','🐯','🦁','🐨','🐵','🐹','🐭','🐮','🐔','🐧','🐥','🦉','🐳','🐬','🐢','🦒','🐘','🦄','🐙','🦀','🐝'],
 fruit:['🍎','🍊','🍋','🍌','🍉','🍇','🍓','🍒','🍑','🍍','🥝','🍐','🥑','🥕','🌽','🍅','🥦','🍄'],
 nature:['🌸','🌻','🌷','🌼','🌹','🍀','🍁','🌵','🌴','⭐','🌙','⚡','🌊','🌈','⛄','🔥'],
 ride:['🚗','🚌','🚓','🚒','🚑','🚕','🚜','🚲','🚀','🚁','🛸','🚂','🚢','⛵','🛵','🚚']};
PICS.mix=[];{const L=['animal','fruit','nature','ride'],m=Math.max(...L.map(k=>PICS[k].length));for(let i=0;i<m;i++)L.forEach(k=>{if(PICS[k][i])PICS.mix.push(PICS[k][i])})}
const COLORS=['#D9473A','#E07A1C','#B88A00','#3E9A3A','#16867F','#2A6DB5','#6A4BB0','#C23F8A','#8A5A2B','#4F6378'];
const CNAMES=['빨강','주황','노랑','초록','청록','파랑','보라','분홍','갈색','회색'];
/* 옅은 바탕 색: 글자 색을 흰색에 섞음(색칠 바탕, 2026-12-13 선생님 요청 '모양, 색도 선택') */
const tint=(hex,a)=>{const n=parseInt(hex.slice(1),16),m=c=>Math.round(255-(255-c)*a);return '#'+[n>>16,(n>>8)&255,n&255].map(c=>m(c).toString(16).padStart(2,'0')).join('')};
const PICFONT="'HJ Emoji','Noto Emoji','Apple Color Emoji','Segoe UI Emoji',sans-serif";

/* 글꼴 — 구글 글꼴(SIL OFL)에서 쓰는 글자만 받아 넣음(text=). b 이름 굵기, r 작은 글 굵기 */
const FONTS=[
 {k:'noto',nm:'기본 고딕',g:'Noto Sans KR',w:'500;800',b:800,r:500},
 {k:'nanumg',nm:'나눔고딕',g:'Nanum Gothic',w:'400;800',b:800,r:400},
 {k:'jua',nm:'주아',g:'Jua',b:400,r:400},
 {k:'dohyeon',nm:'도현',g:'Do Hyeon',b:400,r:400},
 {k:'gowun',nm:'고운돋움',g:'Gowun Dodum',b:400,r:400},
 {k:'blackhan',nm:'검은고딕',g:'Black Han Sans',b:400,r:400},
 {k:'myeongjo',nm:'나눔명조',g:'Nanum Myeongjo',w:'400;800',b:800,r:400},
 {k:'pen',nm:'나눔손글씨 펜',g:'Nanum Pen Script',b:400,r:400},
 {k:'gaegu',nm:'개구',g:'Gaegu',w:'400;700',b:700,r:400},
 {k:'gamja',nm:'감자꽃',g:'Gamja Flower',b:400,r:400},
 {k:'himelody',nm:'하이멜로디',g:'Hi Melody',b:400,r:400},
 {k:'dongle',nm:'동글',g:'Dongle',w:'400;700',b:700,r:400},
 {k:'cute',nm:'귀여운 글씨',g:'Cute Font',b:400,r:400},
 {k:'bagel',nm:'베이글',g:'Bagel Fat One',b:400,r:400}];
const FK=Object.fromEntries(FONTS.map(f=>[f.k,f]));
const famOf=f=>`'hjl-${f.g}','Pretendard Variable',Pretendard,'Apple SD Gothic Neo','Malgun Gothic',sans-serif`;

/* 라벨지 */
const DB=(window.LBSHEETS||[]).map(s=>Object.assign({gx:0,gy:0},s));
const SHX=Object.fromEntries(DB.map(s=>[s.id,s]));
const BRANDS=[...new Set(DB.map(s=>s.brand))];
function geomOf(s){const g=Object.assign({},s);
 if(g.l==null||g.l==='')g.l=Math.max(0,(210-g.c*g.w-(g.c-1)*g.gx)/2);
 if(g.t==null||g.t==='')g.t=Math.max(0,(297-g.r*g.h-(g.r-1)*g.gy)/2);return g}
const r1=v=>Math.round(v*100)/100;
const shLabel=s=>`${s.code}, ${s.c*s.r}칸 (${s.c}×${s.r}), ${r1(s.w)}×${r1(s.h)} mm${s.shape==='circle'?', 동그라미':''}`;

const KINDS={
 desk:{nm:'책상 이름표',ico:'🪑',sub:'A4 종이를 반으로 접어 세워요'},
 locker:{nm:'사물함, 신발장 라벨',ico:'🗄️',sub:'라벨지에 인쇄해 붙여요'},
 book:{nm:'공책, 교과서 라벨',ico:'📒',sub:'과목을 적는 칸이 있어요'},
 sticker:{nm:'작은 이름 스티커',ico:'✏️',sub:'연필과 학용품에 붙여요'}};
const pickDef=(...ids)=>ids.find(id=>SHX[id])||(DB[0]&&DB[0].id)||'custom';

/* ── 상태 ── */
const DEF={kind:'locker',school:'',grade:'',ban:'',names:'',show:{school:1,grade:1,ban:1,no:0,code:0},lines:'2',nlines:'1',pic:'animal',color:'1',subj:'1',desk:'2',back:'1',frame:'1',shape:'round',fill:'0',font:'noto',
 per:{locker:{sheet:'',copies:1,full:false,newpg:false,paper:'label',pc:2,pr:8},book:{sheet:'',copies:3,full:false,newpg:false,paper:'label',pc:3,pr:7},sticker:{sheet:'',copies:13,full:true,newpg:true,paper:'label',pc:5,pr:13}},
 custom:{c:2,r:8,w:99.1,h:33.9,gx:2.5,gy:0,t:'',l:'',auto:true},quick:{w:'',h:''},start:1,off:{},pics:{}};
DEF.per.locker.sheet=pickDef(...((window.LBDEF||{}).locker||[]));
DEF.per.book.sheet=pickDef(...((window.LBDEF||{}).book||[]));
DEF.per.sticker.sheet=pickDef(...((window.LBDEF||{}).sticker||[]));
let S;try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){S=null}
S=Object.assign(JSON.parse(JSON.stringify(DEF)),S||{});
['locker','book','sticker'].forEach(k=>{S.per[k]=Object.assign({},DEF.per[k],S.per&&S.per[k]);if(S.per[k].sheet!=='custom'&&!SHX[S.per[k].sheet])S.per[k].sheet=DEF.per[k].sheet});
S.custom=Object.assign({},DEF.custom,S.custom);if(!FK[S.font])S.font='noto';
if(S.no!==undefined||S.cls!==undefined){S.show={school:S.cls!=='0'?1:0,grade:S.cls!=='0'?1:0,ban:S.cls!=='0'?1:0,no:S.no!=='0'?1:0,code:0};delete S.no;delete S.cls}   /* 옛 설정(번호·학년반 넣기/빼기) */
S.show=Object.assign({},DEF.show,S.show);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* ── 명단 읽기 ── */
function parseRoster(t){
 t=String(t||'').replace(/\r/g,'').trim();if(!t)return [];
 if(/^\d{1,2}$/.test(t)){const n=Math.min(60,+t);return Array.from({length:n},(_,i)=>({no:i+1,nm:''}))}
 const out=[];let last=0;
 t.split('\n').forEach(line=>{
  const s=line.replace(/ /g,' ').trim();if(!s)return;
  if(/^(번호|번)\s*[\t,]?\s*(이름|성명)?$/.test(s))return;           // 엑셀 머리 줄
  const m=/^(\d{1,3})\s*(?:번)?[\s\t,.)]*(.*)$/.exec(s);
  let no,nm;
  if(m){no=+m[1];nm=m[2].split('\t')[0].trim()}else{no=last+1;nm=s.split('\t')[0].trim()}
  last=no;if(out.length<200)out.push({no,nm});});
 return out}
const roster=()=>parseRoster(S.names);

function picFor(st,i){if(!S.pic)return '';const o=S.pics[st.no];if(o)return o;const L=PICS[S.pic]||PICS.animal;return L[i%L.length]}
const colFor=i=>S.color==='1'?COLORS[i%COLORS.length]:S.color==='0'?'#222':(/^#[0-9A-F]{6}$/i.test(S.color)?S.color:'#222');
const picSvg=(ch,col,cls)=>ch?`<svg class="${cls||'lb-pic'}" viewBox="0 0 100 100" aria-hidden="true"><text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-size="82" fill="${col}" style="font-family:${PICFONT}">${ch}</text></svg>`:'';
/* 넣을 것: 학교·학년·반은 윗줄, 번호는 동그라미, 학번(예: 3201)은 번호가 없으면 동그라미 자리에, 있으면 윗줄 끝에 */
const codeOf=st=>{const g=String(S.grade).trim(),b=String(S.ban).trim();return g&&b?`${g}${b}${String(st.no).padStart(2,'0')}`:''};
function infoParts(st){const W=S.show,g=String(S.grade).trim(),b=String(S.ban).trim(),a=[];
 if(W.school&&S.school.trim())a.push(S.school.trim());
 const gb=(W.grade&&g?g+'학년':'')+(W.grade&&g&&W.ban&&b?' ':'')+(W.ban&&b?b+'반':'');if(gb)a.push(gb);
 return {a,code:W.code&&W.no&&codeOf(st)?codeOf(st):''}}
/* 글 줄 수(S.lines): 1줄 = 이름 앞에 작게 한 줄로, 2줄 = 윗줄 하나 + 이름, 3줄 = 윗줄 둘(학교 / 학년 반·번호) + 이름 */
function infoRows(st){const {a,code}=infoParts(st),L=+S.lines||2;
 if(L===1)return {inline:[...a,code].filter(Boolean).join(' '),rows:[]};
 if(L===2){const x=[...a,code].filter(Boolean).join(' ');return {inline:'',rows:x?[x]:[]}}
 const all=[...a];if(code)all.push(code);
 return {inline:'',rows:all.length<=1?all:[all[0],all.slice(1).join(' ')]}}
const inl=t=>t?`<span class="lb-inf">${esc(t)}</span>`:'';
/* 이름 줄 수(S.nlines, 선생님 요청 2026-12-13): '초등교사 홍지희' → 1줄 그대로, 2줄 '초등교사 / 홍지희'.
   띄어쓰기에서 나누되 줄 길이가 고르게(가장 긴 줄이 가장 짧게). 이름에 '/'를 쓰면 그 자리에서 나눔. */
function splitName(s,n){s=String(s||'').trim();if(!s)return [];
 if(s.includes('/'))return s.split('/').map(x=>x.trim()).filter(Boolean);
 const w=s.split(/\s+/);if(n<=1||w.length<2)return [s];n=Math.min(n,w.length);
 let best=null;const len=a=>a.join(' ').length;
 const go=(i,k,acc)=>{if(k===1){const L=[...acc,w.slice(i)];const m=Math.max(...L.map(len));if(!best||m<best.m||(m===best.m&&len(L[0])>len(best.L[0])))best={m,L};return}
  for(let j=i+1;j<=w.length-k+1;j++)go(j,k-1,[...acc,w.slice(i,j)])};
 go(0,n,[]);return best.L.map(a=>a.join(' '))}
function nameHtml(st,info){const L=splitName(st.nm,+S.nlines||1);
 if(!L.length)return inl(info.inline)+'<span class="lb-blank">　</span>';
 if(L.length===1)return inl(info.inline)+esc(L[0]);
 return inl(info.inline)+`<span class="lb-nmw">${L.map(x=>`<span>${esc(x)}</span>`).join('')}</span>`}
const nmK=st=>Math.max(1,splitName(st.nm,+S.nlines||1).length);
function badge(st,col){const W=S.show,v=W.no?String(st.no):W.code?codeOf(st):'';if(!v)return '';
 return `<b class="lb-no${v.length>2?' wide':''}" style="${S.color!=='0'?`background:${col};color:#fff`:''}">${v}</b>`}

/* ── 칸 그리기 ── */
const mm=v=>(+v).toFixed(2)+'mm';
function labelCell(st,i,g){
 const w=g.w,h=g.h,circ=g.shape==='circle',pad=Math.max(1.2,Math.min(w,h)*(circ?.17:.08)),ih=h-2*pad,iw=w-2*pad;
 const ch=picFor(st,i),col=colFor(i),info=infoRows(st),book=S.kind==='book';
 const ps=ch?Math.min(ih*(book?.58:.82),iw*(book||S.kind==='sticker'?.26:.32)):0;
 const no=badge(st,col);
 const nm=nameHtml(st,info),k=nmK(st);
 let tx='';
 if(book){
  const sub=S.subj==='1',n=info.rows.length;
  const tot=n*1+(sub?1.25:0)+1.7,u=ih/tot;
  tx=info.rows.map(r=>`<div class="lb-top" data-fit="${(u*.72).toFixed(2)}" style="height:${mm(u)}">${esc(r)}</div>`).join('')
   +(sub?`<div class="lb-subj" style="height:${mm(u*1.25)};font-size:${mm(Math.min(u*.62,5))}"><span>과목</span><i></i></div>`:'')
   +`<div class="lb-nm" data-fit="${(u*1.7*.74/(k>1?k*.8:1)).toFixed(2)}" style="height:${mm(u*1.7)}">${no}${nm}</div>`;
 }else{
  const n=info.rows.length,tH=n?Math.min(ih*(n>1?.2:.28),n>1?5:6):0;
  tx=info.rows.map(r=>`<div class="lb-top" data-fit="${(tH*.78).toFixed(2)}" style="height:${mm(tH)}">${esc(r)}</div>`).join('')
   +`<div class="lb-nm" data-fit="${((ih-n*tH)*.66/(k>1?k*.8:1)).toFixed(2)}" style="height:${mm(ih-n*tH)}">${no}${nm}</div>`;
 }
 const sh=circ?'circle':S.shape||'round',m=Math.min(w,h);
 const rad=circ?'50%':sh==='square'?'0':sh==='pill'?mm(m/2):mm(m*.16);
 const bw=sh==='double'?Math.max(.9,m*.05):Math.max(.35,m*.022),bc=S.color!=='0'?col:'#444';
 const fr=S.frame==='1',fl=S.fill==='1',bg=fl?(S.color!=='0'?tint(col,.13):'#EEF0F2'):'';
 const sty=(fr?`border-color:${bc};border-width:${mm(bw)};border-style:${sh==='double'?'double':sh==='dash'?'dashed':'solid'};`:'')+(fr||fl?`border-radius:${rad};`:'')+(bg?`background:${bg};`:'');
 const px=sh==='pill'&&!circ?Math.max(pad,h*.32):pad;
 return `<div class="lb-in${fr?' fr':fl?' fl':''}"${sty?` style="${sty}"`:''}><div class="lb-inner${circ?' circ':''}" style="padding:${mm(pad*.7)} ${mm(px)};gap:${mm(pad*.8)}">`
  +(ch?`<div class="lb-pw" style="width:${mm(ps)};height:${mm(ps)}">${picSvg(ch,col)}</div>`:'')
  +`<div class="lb-tx">${tx}</div></div></div>`}

function deskHalf(st,i,W,H){
 const ch=picFor(st,i),col=colFor(i),info=infoRows(st),pad=Math.min(9,H*.1),ih=H-2*pad;
 const ps=ch?Math.min(ih*.92,W*.3):0;
 const no=badge(st,col),n=info.rows.length,tH=n?ih*(n>1?.16:.2):0;
 return `<div class="lb-inner" style="padding:${mm(pad)} ${mm(pad*1.6)};gap:${mm(pad*1.2)}">`
  +(ch?`<div class="lb-pw" style="width:${mm(ps)};height:${mm(ps)}">${picSvg(ch,col)}</div>`:'')
  +`<div class="lb-tx">${info.rows.map(r=>`<div class="lb-top" data-fit="${(tH*.8).toFixed(2)}" style="height:${mm(tH)}">${esc(r)}</div>`).join('')}`
  +`<div class="lb-nm big" data-fit="${((ih-n*tH)*.62/(nmK(st)>1?nmK(st)*.8:1)).toFixed(2)}" style="height:${mm(ih-n*tH)}">${no}${nameHtml(st,info)}</div></div></div>`}

function curSheet(){const p=S.per[S.kind];if(!p)return null;
 if(p.paper==='plain'){const c=Math.max(1,Math.min(10,+p.pc||2)),r=Math.max(1,Math.min(30,+p.pr||8)),M=8;   /* 보통 A4: 여백 8mm 안을 칸으로 똑같이 나눔 */
  return {c,r,w:(210-2*M)/c,h:(297-2*M)/r,gx:0,gy:0,t:M,l:M,code:'보통 A4 종이',brand:'보통 A4 종이',note:'칸 사이 선을 따라 잘라 써요.'}}
 if(p.sheet==='custom'){const c=S.custom,g={c:+c.c,r:+c.r,w:+c.w,h:+c.h,gx:+c.gx||0,gy:+c.gy||0,shape:'',code:'직접 입력',brand:'직접 입력'};
  if(!c.auto){g.t=c.t===''?null:+c.t;g.l=c.l===''?null:+c.l}return g}
 return SHX[p.sheet]||null}
function geom(){const s=curSheet();return s?geomOf(s):null}

/* 쪽 만들기: [{cells:[{x,y,w,h,html}], deco:html}] */
function pages(test){
 const all=roster(),R=all.filter(st=>!S.off[st.no]),idx=st=>all.indexOf(st);
 const out=[];
 if(S.kind==='desk'&&!test){
  const two=S.desk==='2',H=two?148.5:297;
  R.forEach((st,ri)=>{const i=idx(st);
   if(!two||ri%2===0)out.push({cells:[],deco:''});
   const pg=out[out.length-1],y0=two&&ri%2?148.5:0,hh=H/2;
   const front=deskHalf(st,i,210,hh),back=S.back==='1'?deskHalf(st,i,210,hh):'<div class="lb-backtx">뒷면</div>';
   pg.cells.push({x:0,y:y0,w:210,h:hh,html:`<div class="lb-rot">${back}</div>`});
   pg.cells.push({x:0,y:y0+hh,w:210,h:hh,html:front});
   pg.deco+=`<div class="lb-fold" style="top:${mm(y0+hh)}"><span>접는 선</span></div>`+(two&&ri%2?`<div class="lb-cutline" style="top:${mm(148.5)}"><span>자르는 선</span></div>`:'');});
  return out}
 const g=geom();if(!g||!(g.c>0&&g.r>0&&g.w>0&&g.h>0)||g.c*g.r>400)return out;
 const n=g.c*g.r,p=S.per[S.kind]||{},pos=i=>{const c=i%g.c,r=Math.floor(i/g.c);return {x:g.l+c*(g.w+g.gx),y:g.t+r*(g.h+g.gy),w:g.w,h:g.h}};
 if(test){out.push({cells:Array.from({length:n},(_,i)=>Object.assign(pos(i),{html:`<div class="lb-tst">${i+1}</div>`})),deco:'',test:1,circ:g.shape==='circle'});return out}
 let slot=Math.max(0,Math.min(n-1,(+S.start||1)-1)),pg=null;
 const copies=p.full?n:Math.max(1,Math.min(400,+p.copies||1));
 R.forEach(st=>{const i=idx(st);
  if(out.length>300)return;
  if(p.newpg&&pg&&slot>0){slot=0;pg=null}
  for(let k=0;k<copies;k++){
   if(!pg||slot>=n){if(pg)slot=0;pg={cells:[],deco:'',circ:g.shape==='circle'};out.push(pg)}
   pg.cells.push(Object.assign(pos(slot),{html:labelCell(st,i,g)}));slot++;}});
 return out}

function pageHtml(P){
 const f=FK[S.font]||FONTS[0];
 const cut=S.kind!=='desk'&&(P.test||(S.per[S.kind]||{}).paper==='plain');
 return `<div class="lb-pg${P.test?' test':''}" style="--lbf:${famOf(f).replace(/"/g,'&quot;')};--lbw:${f.b};--lbr:${f.r}">`+P.cells.map(c=>`<div class="lb-cell${cut?' cut':''}${P.circ?' circ':''}" style="left:${mm(c.x)};top:${mm(c.y)};width:${mm(c.w)};height:${mm(c.h)}">${c.html}</div>`).join('')+(P.deco||'')+'</div>'}

/* 글자를 칸에 맞추기 */
function fit(root){root.querySelectorAll('[data-fit]').forEach(el=>{let f=+el.dataset.fit,min=Math.max(1.6,f*.28);el.style.fontSize=f+'mm';
 for(let k=0;k<40&&f>min&&(el.scrollWidth>el.clientWidth+.5||el.scrollHeight>el.clientHeight+.5);k++){f*=.93;el.style.fontSize=f+'mm'}})}

/* ── 글꼴 받기 ── */
const FCACHE={};let fontKey='';
function usedText(){const s=new Set('0123456789·학년반과목뒷면접는선자르는'.split(''));
 [S.school,S.grade,S.ban].forEach(t=>[...String(t)].forEach(c=>s.add(c)));
 roster().forEach(st=>[...String(st.nm)].forEach(c=>s.add(c)));
 return [...s].filter(c=>!/\s/.test(c)).sort().join('')}
async function toData(url){if(FCACHE[url])return FCACHE[url];const r=await fetch(url);if(!r.ok)throw new Error('글꼴');const b=await r.blob();
 const d=await new Promise((ok,no)=>{const fr=new FileReader();fr.onload=()=>ok(fr.result);fr.onerror=no;fr.readAsDataURL(b)});return FCACHE[url]=d}
async function loadFont(){
 const f=FK[S.font]||FONTS[0],txt=usedText(),k=f.k+'|'+txt;if(k===fontKey)return true;
 const url=`https://fonts.googleapis.com/css2?family=${encodeURIComponent(f.g).replace(/%20/g,'+')}${f.w?':wght@'+f.w:''}&text=${encodeURIComponent(txt)}&display=block`;
 try{let css=FCACHE[url];if(!css){const r=await fetch(url);if(!r.ok)throw new Error('css');css=await r.text();FCACHE[url]=css}
  const urls=[...new Set([...css.matchAll(/url\(([^)]+)\)/g)].map(m=>m[1].replace(/['"]/g,'')))];
  let out=css.replace(/font-family:\s*'([^']+)'/g,(m,n)=>`font-family:'hjl-${n}'`);
  for(const u of urls)out=out.split(u).join(await toData(u));
  if(k!==((FK[S.font]||FONTS[0]).k+'|'+usedText()))return false;   // 그사이 바뀜
  fontKey=k;let st=$('#lbFontCss');if(!st){st=document.createElement('style');st.id='lbFontCss';document.head.appendChild(st)}st.textContent=out;
  try{await document.fonts.load(`${f.b} 20px 'hjl-${f.g}'`,txt.slice(0,40))}catch(e){}
  $('#lbFontMsg').textContent='';return true}
 catch(e){$('#lbFontMsg').textContent='글꼴을 받지 못해 컴퓨터에 있는 글꼴로 보여요(인터넷 연결이나 학교 망을 확인해 주세요).';return false}}
let fontT=0;function refreshFont(){clearTimeout(fontT);fontT=setTimeout(async()=>{if(await loadFont())draw()},250)}

/* ── 화면 ── */
let PG=[],cur=0,busy=false;
function render(){
 save();
 document.body.dataset.kind=S.kind;
 $$('#lbKinds button').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.k===S.kind)));
 [['segPic','pic'],['segColor','color'],['segSubj','subj'],['segDesk','desk'],['segBack','back'],['segFrame','frame'],['segShape','shape'],['segFill','fill']].forEach(([id,k])=>$$('#'+id+' button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===S[k]))));
 $$('#lbFonts button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.f===S.font)));
 $$('#segNL button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===S.nlines)));
 $$('#segLines button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===S.lines)));
 $$('#segShow button').forEach(b=>b.setAttribute('aria-pressed',String(!!S.show[b.dataset.v])));
 {const W=S.show,g=String(S.grade).trim(),b=String(S.ban).trim(),need=[];
  if(W.code&&(!g||!b))need.push('학번을 넣으려면 종류·명단 단계에 학년과 반을 적어 주세요.');
  else{if(W.grade&&!g)need.push('학년 칸이 비어 있어요.');if(W.ban&&!b)need.push('반 칸이 비어 있어요.')}
  const h=$('#lbShowHint');h.textContent=need.length?need.join(' '):'여러 개 고를 수 있어요. 학번: 3학년 2반 1번 → 3201';h.classList.toggle('bad',!!need.length)}
 const p=S.per[S.kind];
 if(p){
  $$('#segPaper button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===p.paper)));
  [['lbPc','pc'],['lbPr','pr']].forEach(([id,k])=>{if(document.activeElement!==$('#'+id))$('#'+id).value=p[k]});
  $$('#lbPgQuick button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===p.pc+'x'+p.pr)));
  document.body.dataset.paper=p.paper;
  const s=p.sheet==='custom'?null:SHX[p.sheet],brand=p.sheet==='custom'?'_custom':(s?s.brand:BRANDS[0]);
  $('#lbBrand').value=brand;if(brand!=='_custom')fillProducts(brand);if(s)$('#lbSheet').value=s.id;
  $('#lbCustom').hidden=p.sheet!=='custom';$('#lbSheetRow').hidden=p.sheet==='custom';
  $('#lbCopies').value=p.copies;$('#lbCopies').disabled=p.full;{const v=p.full?'full':p.newpg?'page':'flow';$$('#segLay button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===v)))}
  $$('#lbCustom [data-k]').forEach(x=>{if(document.activeElement!==x)x.value=S.custom[x.dataset.k]});
  $('#lbAuto').checked=!!S.custom.auto;$$('#lbCustom [data-k=t],#lbCustom [data-k=l]').forEach(x=>x.disabled=!!S.custom.auto);
  const g=geom();$('#lbStart').max=g?g.c*g.r:1;
  $('#lbSheetSum').innerHTML=g?sheetSum(g):'';}
 const R=roster();
 $('#lbRosterMsg').textContent=R.length?`${R.length}명`:'';
 $('#lbListCnt').textContent=R.length?`(${R.filter(x=>!S.off[x.no]).length}/${R.length}명)`:'';
 $('#lbTbl').innerHTML=R.map((st,i)=>{const ch=picFor(st,i);return `<div class="lb-tr${S.off[st.no]?' off':''}"><label><input type="checkbox" data-no="${st.no}"${S.off[st.no]?'':' checked'}> <b>${st.no}</b> ${esc(st.nm||'')}</label>`
  +(S.pic?`<button type="button" class="lb-pbtn" data-no="${st.no}" aria-label="${st.no}번 그림 바꾸기">${picSvg(ch,colFor(i))}</button>`:'')+'</div>'}).join('')||'<p class="lt-msg">명단을 먼저 넣어 주세요.</p>';
 draw();refreshFont()}
function quickSum(w,h){const el=$('#lbQsum');if(!el)return;
 const p=S.per[S.kind],R=roster().filter(x=>!S.off[x.no]);
 if($('#lbQw').value===''&&$('#lbQh').value===''){el.innerHTML='<span class="lb-sen">라벨지 포장에 적힌 <b>한 칸의 가로와 세로</b>를 넣으면</span> <span class="lb-sen">A4 한 장에 몇 칸 들어가는지 계산해</span> <span class="lb-sen">오른쪽에 바로 만들어요.</span>';return}
 if(!(w>=10&&w<=204&&h>=8&&h<=289)){el.innerHTML='<span class="bad">가로는 10~204 mm, 세로는 8~289 mm 사이로 넣어 주세요.</span>';return}
 const g=geom();if(!p||p.sheet!=='custom'||!g){el.textContent='';return}
 el.innerHTML=`<span class="lb-sen">칸 ${r1(g.w)} × ${r1(g.h)} mm이면 A4 한 장에</span> <span class="lb-sen"><b>가로 ${g.c}칸 × 세로 ${g.r}줄 = ${g.c*g.r}칸</b>이 들어가요.</span> <span class="lb-sen">여백은 가운데로 자동으로 맞춰요.</span>`
  +(R.length?`<br>학생 ${R.length}명이면 <b>A4 ${PG.length}장</b>이에요.`:'<br>명단을 넣어 주세요.')+`<br><small><span class="lb-sen">오른쪽 미리 보기에서 인쇄하거나 PDF, 한글 파일로 저장해요.</span> <span class="lb-sen">꾸미기와 라벨 종류는 아래에서 바꿀 수 있어요.</span></small>`}
function sheetSum(g){const s=curSheet();
 return `<b>${esc(s.brand==='직접 입력'||s.brand==='보통 A4 종이'?s.brand:s.brand+' '+s.code)}</b> ${g.c*g.r}칸 (가로 ${g.c}칸 × 세로 ${g.r}줄)<br><span class="lb-sen">칸 ${r1(g.w)} × ${r1(g.h)} mm,</span> <span class="lb-sen">여백 위 ${r1(g.t)} mm, 왼쪽 ${r1(g.l)} mm,</span> <span class="lb-sen">칸 사이 가로 ${r1(g.gx)} mm, 세로 ${r1(g.gy)} mm</span>`
  +(s.note?`<br><small>${esc(s.note)}</small>`:'')}
function warnText(){
 const g=geom();if(S.kind!=='desk'&&g){if(g.c*g.r>400)return '칸이 너무 많아요(400칸까지).';if(g.l+g.c*g.w+(g.c-1)*g.gx>210.6||g.t+g.r*g.h+(g.r-1)*g.gy>297.6)return '칸이 A4 종이 밖으로 나가요. 칸 크기와 여백을 확인해 주세요.'}
 if(!roster().length)return '';if(!PG.length)return '인쇄할 학생이 없어요. 학생별 체크를 확인해 주세요.';return ''}
function draw(){
 PG=pages(false);if(cur>=PG.length)cur=Math.max(0,PG.length-1);
 const st=$('#lbStage');
 if(!PG.length){st.innerHTML=`<div class="lb-empty">${roster().length?'인쇄할 학생이 없어요':'빠르게나 종류·명단 단계에 명단을 넣으면 여기에 미리 보기가 나와요'}</div>`;st.style.height=''}
 else{st.innerHTML=`<div class="lb-scale">${pageHtml(PG[cur])}</div>`;fit(st);scale()}
 $('#lbPgNo').textContent=(PG.length?cur+1:0)+' / '+PG.length;
 $('#lbPrev').disabled=cur<=0;$('#lbNext').disabled=cur>=PG.length-1;
 const R=roster().filter(x=>!S.off[x.no]);
 $('#lbInfo').textContent=PG.length?`${R.length}명, A4 ${PG.length}장`:'';
 $$('#lbPrint,#lbPdf,#lbHwpx').forEach(b=>b.disabled=!PG.length||busy);
 $('#lbWarn').textContent=warnText();quickSum(parseFloat($('#lbQw').value),parseFloat($('#lbQh').value))}
function scale(){const st=$('#lbStage'),sc=st.querySelector('.lb-scale');if(!sc)return;const pg=sc.firstElementChild,W=pg.offsetWidth,H=pg.offsetHeight;
 const k=Math.min(1,(st.clientWidth-2)/W,Math.max(.4,(innerHeight-(innerWidth>=1080?190:120))/H));sc.style.transform=`scale(${k})`;sc.style.width=W+'px';
 sc.style.marginLeft=Math.max(0,(st.clientWidth-W*k)/2)+'px';st.style.height=(H*k+2)+'px'}
addEventListener('resize',()=>{clearTimeout(scale.t);scale.t=setTimeout(scale,80)});

/* ── 인쇄용 쪽 준비(맞추기까지) ── */
async function readyPages(test){
 const host=$('#lbPrintHost'),L=test?pages(true):PG;if(!L.length)return null;
 await loadFont();
 try{if(document.fonts){const all=Object.values(PICS).flat().join('');await Promise.race([Promise.all([document.fonts.load("20px 'HJ Emoji'",all),document.fonts.ready]),new Promise(r=>setTimeout(r,2500))])}}catch(e){}
 host.innerHTML=L.map(pageHtml).join('');host.classList.add('lb-measure');fit(host);host.classList.remove('lb-measure');
 return host}
async function doPrint(test){
 const host=await readyPages(test);if(!host)return;
 document.documentElement.classList.add('lb-printing');
 const done=()=>{document.documentElement.classList.remove('lb-printing');host.innerHTML='';removeEventListener('afterprint',done)};
 addEventListener('afterprint',done);setTimeout(()=>print(),60)}

/* ── 그림 파일로 바꾸기(쪽마다): foreignObject → canvas ── */
function pageCss(){let out='*,*::before,*::after{box-sizing:border-box}';
 for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}if(!rs)continue;
  for(const r of rs){const t=r.cssText;
   if(r.type===5){if(/HJ Emoji|hjl-/.test(t)&&/url\("?data:/.test(t)&&!/https?:/.test(t))out+=t}   // @font-face(파일 안에 든 글꼴만)
   else if(r.type===1&&/\.lb-(pg|cell|in|inner|pw|pic|tx|top|nm|no|blank|subj|rot|backtx|fold|cutline|tst)\b/.test(r.selectorText)&&!/lb-printing|lb-scale|lb-stage|lb-pick|lb-pbtn|lb-tbl|lb-tr/.test(r.selectorText))out+=t}}
 return out}
const loadImg=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('그림을 만들지 못했어요'));i.src=src});
async function rasterize(host,dpi,onStep){
 const css=pageCss(),pxmm=96/25.4,k=dpi/96,W=Math.round(210*pxmm*k),H=Math.round(297*pxmm*k),ser=new XMLSerializer(),out=[];
 const pgs=[...host.querySelectorAll('.lb-pg')];
 for(let i=0;i<pgs.length;i++){
  const x=ser.serializeToString(pgs[i]);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><foreignObject x="0" y="0" width="${W}" height="${H}"><div xmlns="http://www.w3.org/1999/xhtml" style="width:210mm;height:297mm;transform:scale(${k});transform-origin:0 0"><style>${css.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</style>${x}</div></foreignObject></svg>`;
  const img=await loadImg('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg));
  try{await img.decode()}catch(e){}
  const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,H);g.drawImage(img,0,0,W,H);
  out.push(c);if(onStep)onStep(i+1,pgs.length);await new Promise(r=>setTimeout(r,0))}
 return out}
const loadScript=(u)=>new Promise((ok,no)=>{if(document.querySelector(`script[src="${u}"]`))return ok();const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('도구를 받지 못했어요'));document.head.appendChild(s)});
const toBlob=(c,type,q)=>new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(new Error('그림을 만들지 못했어요')),type,q));
function saveBlob(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
const fname=ext=>`label-${S.kind}-${new Date().toISOString().slice(0,10)}.${ext}`;
async function exportAs(kind){
 if(busy)return;busy=true;draw();const msg=$('#lbExpMsg');msg.className='lt-msg';
 const host=$('#lbPrintHost');
 try{
  msg.textContent='쪽을 준비하고 있어요…';
  await readyPages(false);
  host.classList.add('lb-measure');
  const cv=await rasterize(host,kind==='pdf'?200:180,(i,n)=>msg.textContent=`그림으로 바꾸는 중… ${i} / ${n}쪽`);
  host.classList.remove('lb-measure');host.innerHTML='';
  if(kind==='pdf'){
   msg.textContent='PDF를 만들고 있어요…';
   await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
   const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:'portrait',compress:true});
   cv.forEach((c,i)=>{if(i)doc.addPage('a4','portrait');doc.addImage(c.toDataURL('image/jpeg',.93),'JPEG',0,0,210,297,undefined,'FAST')});
   doc.setProperties({title:'이름표·라벨',creator:'초등교사 홍지희'});
   saveBlob(doc.output('blob'),fname('pdf'));
  }else{
   msg.textContent='한글 파일을 만들고 있어요…';
   await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
   const pngs=[];for(const c of cv)pngs.push(await toBlob(c,'image/png'));
   const sm=document.createElement('canvas');sm.width=Math.round(cv[0].width/6);sm.height=Math.round(cv[0].height/6);sm.getContext('2d').drawImage(cv[0],0,0,sm.width,sm.height);
   saveBlob(await makeHwpx(pngs,await toBlob(sm,'image/png')),fname('hwpx'));
  }
  msg.className='lt-msg ok';msg.textContent=`✔ ${cv.length}쪽짜리 ${kind==='pdf'?'PDF':'한글(HWPX)'} 파일을 저장했어요. 내려받기 폴더를 확인해 주세요.`;
 }catch(e){msg.className='lt-msg bad';msg.textContent='파일을 만들지 못했어요: '+(e&&e.message||e)+' (인터넷 연결을 확인하거나, 인쇄하기 → 인쇄 창의 PDF로 저장을 써 보세요)';host.classList.remove('lb-measure');host.innerHTML=''}
 busy=false;draw()}

/* 한글(HWPX): 쪽마다 A4 크기 그림 한 장(종이 기준 0,0에 떠 있는 그림). 틀은 수학 활동지 한글 틀(build.py가 window.LBHWPX로 넣음) */
async function makeHwpx(pngs,prv){
 const B=window.LBHWPX,W=59528,H=84189,zip0=new window.JSZip(),zip={file:(n,d,o)=>zip0.file(n,d,Object.assign({createFolders:false},o||{})),generateAsync:o=>zip0.generateAsync(o)};   /* 폴더 항목 없이 */
 const bins=pngs.map((b,i)=>'BIN'+String(i+1).padStart(4,'0'));
 const pic=(i)=>{const id=1000+i;return `<hp:pic textWrap="IN_FRONT_OF_TEXT" textFlow="BOTH_SIDES" reverse="0" id="${id}" zOrder="${i}" numberingType="PICTURE" lock="0" dropcapstyle="None" href="" groupLevel="0" instid="${id}"><hp:offset x="0" y="0"/><hp:orgSz width="${W}" height="${H}"/><hp:curSz width="${W}" height="${H}"/><hp:flip horizontal="0" vertical="0"/><hp:rotationInfo angle="0" centerX="${W>>1}" centerY="${H>>1}" rotateimage="1"/><hp:renderingInfo><hc:transMatrix e1="1" e2="0" e3="0" e4="0" e5="1" e6="0"/><hc:scaMatrix e1="1" e2="0" e3="0" e4="0" e5="1" e6="0"/><hc:rotMatrix e1="1" e2="0" e3="0" e4="0" e5="1" e6="0"/></hp:renderingInfo><hp:imgRect><hc:pt0 x="0" y="0"/><hc:pt1 x="${W}" y="0"/><hc:pt2 x="${W}" y="${H}"/><hc:pt3 x="0" y="${H}"/></hp:imgRect><hp:imgClip left="0" right="${W}" top="0" bottom="${H}"/><hp:inMargin left="0" right="0" top="0" bottom="0"/><hp:imgDim dimwidth="${W}" dimheight="${H}"/><hc:img binaryItemIDRef="${bins[i]}" bright="0" contrast="0" effect="REAL_PIC" alpha="0"/><hp:effects/><hp:sz width="${W}" height="${H}" widthRelTo="ABSOLUTE" heightRelTo="ABSOLUTE" protect="0"/><hp:pos treatAsChar="0" affectLSpacing="0" flowWithText="0" allowOverlap="1" holdAnchorAndSO="0" vertRelTo="PAPER" horzRelTo="PAPER" vertAlign="TOP" horzAlign="LEFT" vertOffset="0" horzOffset="0"/><hp:outMargin left="0" right="0" top="0" bottom="0"/><hp:shapeComment>이름표·라벨 ${i+1}쪽</hp:shapeComment></hp:pic>`};
 let sec=B.section.replace(/<hp:margin header="\d+" footer="\d+" gutter="\d+" left="\d+" right="\d+" top="\d+" bottom="\d+"\/>/,'<hp:margin header="0" footer="0" gutter="0" left="1417" right="1417" top="1417" bottom="1417"/>');
 const first=/<hp:run charPrIDRef="0"><hp:t\/><\/hp:run><hp:linesegarray>.*?<\/hp:linesegarray><\/hp:p>/;
 if(!first.test(sec))throw new Error('한글 틀이 달라요');
 sec=sec.replace(first,`<hp:run charPrIDRef="0">${pic(0)}</hp:run><hp:run charPrIDRef="0"><hp:t/></hp:run></hp:p>`);
 let more='';for(let i=1;i<pngs.length;i++)more+=`<hp:p id="${i}" paraPrIDRef="0" styleIDRef="0" pageBreak="1" columnBreak="0" merged="0"><hp:run charPrIDRef="0">${pic(i)}</hp:run><hp:run charPrIDRef="0"><hp:t/></hp:run></hp:p>`;
 sec=sec.replace('</hs:sec>',more+'</hs:sec>');
 const head=B.header.replace(/<hh:binDataList .*?<\/hh:binDataList>/s,`<hh:binDataList itemCnt="${bins.length}">`+bins.map((b,i)=>`<hh:binItem id="${i}" Type="Embedding" BinData="${b}.png" Format="png"/>`).join('')+'</hh:binDataList>');
 const iso=new Date().toISOString().replace(/\.\d+Z$/,'Z');
 let hpf=B.hpf.replace(/<opf:title>.*?<\/opf:title>/,'<opf:title>이름표·라벨</opf:title>')
  .replace(/(<opf:meta name="(?:CreatedDate|ModifiedDate)" content="text">).*?(<\/opf:meta>)/g,`$1${iso}$2`)
  .replace(/<opf:item id="BIN\d+"[^>]*\/>/g,'');
 hpf=hpf.replace('<opf:item id="settings"',bins.map(b=>`<opf:item id="${b}" href="BinData/${b}.png" media-type="image/png" isEmbeded="1"/>`).join('')+'<opf:item id="settings"');
 zip.file('mimetype',B.mimetype,{compression:'STORE'});
 zip.file('settings.xml',B.settings);zip.file('version.xml',B.version);
 pngs.forEach((b,i)=>zip.file(`BinData/${bins[i]}.png`,b));
 zip.file('Contents/content.hpf',hpf);zip.file('Contents/header.xml',head);zip.file('Contents/section0.xml',sec);
 for(const m of ['container.rdf','container.xml','manifest.xml'])zip.file('META-INF/'+m,B.meta[m]);
 zip.file('Preview/PrvImage.png',prv);zip.file('Preview/PrvText.txt','이름표·라벨 '+roster().filter(x=>!S.off[x.no]).map(x=>x.no+' '+x.nm).join(' ').slice(0,900));
 return zip.generateAsync({type:'blob',compression:'DEFLATE',mimeType:'application/hwp+zip'})}

/* ── 그림 고르기 ── */
function openPick(no,btn){const pk=$('#lbPick');
 const G=[['동물','animal'],['과일과 채소','fruit'],['꽃과 자연','nature'],['탈것','ride']];
 const i=roster().findIndex(x=>x.no===no);
 pk.innerHTML=`<div class="lb-pkh"><b>${no}번 그림 고르기</b><button type="button" class="lt-btn sm" data-x>닫기</button></div>`
  +G.map(([n,k])=>`<div class="lb-pkg"><span>${n}</span><div>${PICS[k].map(ch=>`<button type="button" data-ch="${ch}" aria-label="${n} 그림">${picSvg(ch,colFor(i))}</button>`).join('')}</div></div>`).join('');
 pk.hidden=false;const r=btn.getBoundingClientRect();
 pk.style.top=Math.min(innerHeight-pk.offsetHeight-10,Math.max(10,r.bottom+6))+'px';pk.style.left=Math.max(10,Math.min(innerWidth-pk.offsetWidth-10,r.left-20))+'px';
 pk.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.ch){S.pics[no]=b.dataset.ch;render()}pk.hidden=true};}
document.addEventListener('pointerdown',e=>{const pk=$('#lbPick');if(!pk.hidden&&!pk.contains(e.target)&&!e.target.closest('.lb-pbtn'))pk.hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#lbPick').hidden=true});

/* ── 우리 반 교실에서 가져오기 ── */
function classData(){let D;try{D=JSON.parse(localStorage.getItem('hj-class-v1')||'null')}catch(e){D=null}if(!D)return null;
 const L=(D.classes&&D.classes.length?D.classes:[{id:D.cur||'_',name:'우리 반',data:null}]).map(c=>({name:c.name||'우리 반',d:c.id===D.cur||!c.data?D:c.data}));
 return {D,L}}
function rosterOf(d){const n=Math.max(0,Math.min(60,+d.count||0)),names=String(d.names||'').split('\n'),nums=[];
 String(d.nums||'').split(/[,\s]+/).forEach(t=>{const m=/^(\d+)(?:[-~](\d+))?$/.exec(t);if(!m)return;for(let k=+m[1];k<=(m[2]?+m[2]:+m[1])&&nums.length<60;k++)nums.push(k)});
 const out=[];for(let i=0;i<n;i++){const s=(names[i]||'').trim(),m=/^(\d+)\s*번\s*(.*)$/.exec(s);out.push(m?(m[1]+' '+m[2].trim()).trim():((nums[i]||i+1)+(s?' '+s:'')))}return out.join('\n')}
function useClass(c){
 const t=rosterOf(c.d);if(!t){$('#lbRosterMsg').textContent='그 반에는 아직 명단이 없어요.';return}
 if(S.names.trim()&&S.names.trim()!==t&&!confirm('지금 적힌 명단을 우리 반 교실 명단으로 바꿀까요?'))return;
 S.names=t;$('#lbNames').value=t;$('#lbQnames').value=t;S.off={};S.pics={};
 const m=/(\d)\s*학년\s*(\d+)\s*반/.exec((c.d.title||'')+' '+c.name)||/(\d)\s*-\s*(\d+)/.exec(c.name);
 if(m){S.grade=m[1];S.ban=m[2];$('#lbGrade').value=m[1];$('#lbBan').value=m[2]}
 render();$('#lbRosterMsg').textContent=`${roster().length}명을 가져왔어요.`}
$('#lbFromClass').onclick=()=>{const C=classData();if(!C){$('#lbRosterMsg').textContent='이 기기에는 우리 반 교실 명단이 없어요. 우리 반 교실 → 선생님 설정에서 먼저 넣어 주세요.';return}
 const sel=$('#lbClassSel');if(C.L.length<2){sel.hidden=true;useClass(C.L[0]);return}
 sel.innerHTML='<option value="">반 고르기…</option>'+C.L.map((c,i)=>`<option value="${i}">${esc(c.name)}</option>`).join('');sel.hidden=false;sel.focus();
 sel.onchange=()=>{if(sel.value!=='')useClass(C.L[+sel.value])}};

/* ── 라벨지 고르기·찾기 ── */
function fillProducts(brand){const sel=$('#lbSheet');if(sel.dataset.b===brand)return;sel.dataset.b=brand;
 sel.innerHTML=DB.filter(s=>s.brand===brand).map(s=>`<option value="${s.id}">${esc(shLabel(s))}</option>`).join('')}
function setSheet(id){S.per[S.kind].sheet=id;S.start=1;$('#lbStart').value=1;cur=0;render()}
function useSize(w,h){/* 칸 크기만 알 때: A4에 들어가는 칸 수를 세고 여백은 가운데로 */
 const c=Math.max(1,Math.floor((210-6+2.5)/(w+2.5))),r=Math.max(1,Math.floor((297-8)/h));
 const sp=(n,size,tot,base)=>{if(n<2)return 0;const left=tot-n*size;return left/(n+1)>6?Math.round(left/(n+1)*100)/100:base};   /* make_sheets.py의 gap()과 같은 규칙 */
 S.custom=Object.assign(S.custom,{c,r,w,h,gx:sp(c,w,210,2.5),gy:sp(r,h,297,0),auto:true,t:'',l:''});setSheet('custom')}
function find(q){q=String(q||'').trim().toLowerCase().replace(/\s+/g,'');const box=$('#lbFound');if(!q){box.innerHTML='';return}
 const sz=/(\d+(?:\.\d+)?)(?:mm)?[x×*]((?:\d+(?:\.\d+)?))/.exec(q),cnt=/(\d+)칸/.exec(q);
 const L=DB.filter(s=>{const code=s.code.toLowerCase().replace(/[\s-]/g,'');
  if(sz){const w=+sz[1],h=+sz[2];return (Math.abs(s.w-w)<=.6&&Math.abs(s.h-h)<=.6)||(Math.abs(s.w-h)<=.6&&Math.abs(s.h-w)<=.6)}
  if(cnt)return s.c*s.r===+cnt[1];
  const qq=q.replace(/-/g,'');return code.includes(qq)||(s.brand.toLowerCase().replace(/\s/g,'')+code).includes(qq)||(s.alias||'').toLowerCase().replace(/[\s-]/g,'').includes(qq)});
 let h=L.slice(0,12).map(s=>`<button type="button" class="lb-fd" data-id="${s.id}"><b>${esc(s.brand)} ${esc(s.code)}</b><small>${s.c*s.r}칸, ${r1(s.w)}×${r1(s.h)} mm</small></button>`).join('');
 if(L.length>12)h+=`<span class="lt-msg">… ${L.length-12}개 더 있어요. 더 자세히 적어 보세요.</span>`;
 if(sz){const w=+sz[1],hh=+sz[2];if(w>5&&hh>5&&w<=210&&hh<=297)h+=`<button type="button" class="lb-fd use" data-w="${w}" data-h="${hh}"><b>이 크기로 직접 맞추기</b><small>칸 ${w}×${hh} mm, 칸 수와 여백을 자동으로 계산</small></button>`}
 if(!h)h='<span class="lt-msg">찾는 라벨지가 없어요. 칸 크기를 "가로x세로"(예: 99.1x33.9)로 적으면 자동으로 맞춰 드려요.</span>';
 box.innerHTML=h}

/* ── 연결 ── */
$('#segColor .lb-bw').insertAdjacentHTML('beforebegin',COLORS.map((c,i)=>`<button type="button" class="lb-sw" data-v="${c}" title="${CNAMES[i]}" aria-label="${CNAMES[i]}" style="--sw:${c}"></button>`).join(''));
$('#lbKinds').innerHTML=Object.entries(KINDS).map(([k,v])=>`<button type="button" role="radio" data-k="${k}"><span class="i">${v.ico}</span><b>${v.nm}</b><small>${v.sub}</small></button>`).join('');
$('#lbKinds').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.kind=b.dataset.k;S.start=1;$('#lbStart').value=1;cur=0;render()};
$('#lbFonts').innerHTML=FONTS.map(f=>`<button type="button" data-f="${f.k}" style="font-family:${famOf(f).replace(/"/g,'&quot;')};font-weight:${f.b}">${f.nm}</button>`).join('');
$('#lbFonts').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.font=b.dataset.f;render()};
/* 글꼴 단추 이름은 그 글꼴로(이름 글자만 받음) */
(async()=>{try{let all='';
 for(const f of FONTS){const u=`https://fonts.googleapis.com/css2?family=${encodeURIComponent(f.g).replace(/%20/g,'+')}${f.w?':wght@'+f.w:''}&text=${encodeURIComponent(f.nm)}&display=swap`;
  const r=await fetch(u);if(r.ok)all+=(await r.text()).replace(/font-family:\s*'([^']+)'/g,(m,n)=>`font-family:'hjl-${n}'`)}
 const st=document.createElement('style');st.id='lbFontBtnCss';st.textContent=all;document.head.insertBefore(st,document.head.firstChild)}catch(e){}})();
$('#lbBrand').innerHTML=BRANDS.map(b=>`<option value="${esc(b)}">${esc(b)}</option>`).join('')+'<option value="_custom">직접 입력 (칸 수와 크기를 직접 적기)</option>';
$('#lbBrand').onchange=()=>{const b=$('#lbBrand').value;if(b==='_custom'){setSheet('custom');return}fillProducts(b);setSheet($('#lbSheet').value)};
$('#lbSheet').onchange=()=>setSheet($('#lbSheet').value);
$('#lbFind').oninput=()=>find($('#lbFind').value);
$('#lbFound').onclick=e=>{const b=e.target.closest('.lb-fd');if(!b)return;if(b.dataset.id)setSheet(b.dataset.id);else useSize(+b.dataset.w,+b.dataset.h);$('#lbFound').innerHTML='';$('#lbFind').value=''};
[['segPic','pic'],['segColor','color'],['segSubj','subj'],['segDesk','desk'],['segBack','back'],['segFrame','frame'],['segShape','shape'],['segFill','fill']].forEach(([id,k])=>{$('#'+id).onclick=e=>{const b=e.target.closest('button');if(!b)return;S[k]=b.dataset.v;cur=0;render()}});
$('#segNL').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.nlines=b.dataset.v;render()};
$('#segLines').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.lines=b.dataset.v;render()};
[['lbPc','pc',10],['lbPr','pr',30]].forEach(([id,k,mx])=>{$('#'+id).oninput=()=>{const v=parseInt($('#'+id).value);if(v>0&&S.per[S.kind]){S.per[S.kind][k]=Math.min(mx,v);S.start=1;reNames()}}});
$('#lbPgQuick').onclick=e=>{const b=e.target.closest('button');if(!b||!S.per[S.kind])return;const [c,r]=b.dataset.v.split('x').map(Number);Object.assign(S.per[S.kind],{pc:c,pr:r});S.start=1;$('#lbStart').value=1;render()};
$('#segShow').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.show[b.dataset.v]=S.show[b.dataset.v]?0:1;render()};
$('#segPaper').onclick=e=>{const b=e.target.closest('button');if(!b||!S.per[S.kind])return;S.per[S.kind].paper=b.dataset.v;render()};
const deb=(f,ms)=>{let t;return()=>{clearTimeout(t);t=setTimeout(f,ms)}};
$('#lbNames').value=S.names;$('#lbSchool').value=S.school;$('#lbGrade').value=S.grade;$('#lbBan').value=S.ban;$('#lbStart').value=S.start;
const reNames=deb(render,300);
$('#lbNames').oninput=()=>{S.names=$('#lbNames').value;$('#lbQnames').value=S.names;reNames()};
/* 빠르게 만들기(2026-12-13 선생님 요청): 한 칸의 가로·세로 + 명단 → 칸 수·여백을 계산해 바로 미리 보기 */
$('#lbQnames').value=S.names;$('#lbQw').value=S.quick.w;$('#lbQh').value=S.quick.h;
$('#lbQnames').oninput=()=>{S.names=$('#lbQnames').value;$('#lbNames').value=S.names;reNames()};
const quickGo=deb(()=>{const w=parseFloat($('#lbQw').value),h=parseFloat($('#lbQh').value);S.quick={w:$('#lbQw').value,h:$('#lbQh').value};
 if(!(w>=10&&w<=204&&h>=8&&h<=289)){save();quickSum(w,h);return}
 if(S.kind==='desk')S.kind='locker';S.per[S.kind].paper='label';useSize(w,h)},400);
['lbQw','lbQh'].forEach(id=>$('#'+id).oninput=quickGo);
[['lbSchool','school'],['lbGrade','grade'],['lbBan','ban']].forEach(([id,k])=>{$('#'+id).oninput=()=>{S[k]=$('#'+id).value;reNames()}});
$$('#lbCustom [data-k]').forEach(x=>x.oninput=()=>{const k=x.dataset.k,v=parseFloat(x.value);
 if(k==='t'||k==='l'){S.custom[k]=isNaN(v)?'':Math.max(0,v);reNames();return}
 if(!isNaN(v)){S.custom[k]=k==='c'||k==='r'?Math.max(1,Math.round(v)):Math.max(0,v);reNames()}});
$('#lbAuto').onchange=()=>{S.custom.auto=$('#lbAuto').checked;if(!S.custom.auto){const g=geom();S.custom.t=r1(g.t);S.custom.l=r1(g.l)}render()};
$('#lbCopies').oninput=()=>{const v=parseInt($('#lbCopies').value);if(v>0){S.per[S.kind].copies=v;reNames()}};
$('#lbStart').oninput=()=>{const v=parseInt($('#lbStart').value);if(v>0){S.start=v;reNames()}};
/* 종이에 놓는 방법(2026-12-13 선생님: 체크 칸 두 개가 무슨 뜻인지 모르겠다 → 그림 있는 세 가지 고르기) */
$('#segLay').onclick=e=>{const b=e.target.closest('button');if(!b)return;const p=S.per[S.kind];p.full=b.dataset.v==='full';p.newpg=b.dataset.v!=='flow';cur=0;render()};
$('#lbTbl').onclick=e=>{const b=e.target.closest('.lb-pbtn');if(b)openPick(+b.dataset.no,b)};
$('#lbTbl').onchange=e=>{const c=e.target.closest('input[type=checkbox]');if(!c)return;if(c.checked)delete S.off[c.dataset.no];else S.off[c.dataset.no]=1;render()};
$('#lbAllOn').onclick=()=>{S.off={};render()};
$('#lbAllOff').onclick=()=>{roster().forEach(x=>S.off[x.no]=1);render()};
$('#lbPicReset').onclick=()=>{S.pics={};render()};
$('#lbPrev').onclick=()=>{if(cur>0){cur--;draw()}};$('#lbNext').onclick=()=>{if(cur<PG.length-1){cur++;draw()}};
$('#lbPrint').onclick=()=>doPrint(false);$('#lbTest').onclick=()=>doPrint(true);
$('#lbPdf').onclick=()=>exportAs('pdf');$('#lbHwpx').onclick=()=>exportAs('hwpx');
$('#lbClear').onclick=()=>{if(!confirm('이 기기에 저장한 명단과 설정을 지울까요?'))return;try{localStorage.removeItem(KEY)}catch(e){}S=JSON.parse(JSON.stringify(DEF));
 ['lbNames','lbQnames','lbQw','lbQh','lbSchool','lbGrade','lbBan'].forEach(id=>$('#'+id).value='');render()};
window.LBAPP={pages:()=>PG,state:()=>S};
render();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>draw());
})();
