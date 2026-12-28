/* 서명 받기 › 양식 파일에 서명 넣기 (한글 HWPX · PDF) — 모두 이 기기 안에서만 처리, 파일은 어디로도 보내지 않음
   window.SGD.mount(상자, {f, by, extra, esc})
   · 명단형: 한 장에 반 전체(표) — 머리 글자(번호·이름·서명·고른 것)로 칸을 찾고, 틀리면 선생님이 눌러 바로잡음
   · 개별형: 학생마다 한 장 — {이름}{번호}{보호자}{고른것}{날짜}{서명} 자리, '(서명)'·'(인)' 자리, 표의 '서명' 옆 빈칸 */
(function(){
const CDN='https://cdnjs.cloudflare.com/ajax/libs/';
const LIB={zip:CDN+'jszip/3.10.1/jszip.min.js',pdf:CDN+'pdf.js/3.11.174/pdf.min.js',pdfw:CDN+'pdf.js/3.11.174/pdf.worker.min.js',pl:CDN+'pdf-lib/1.17.1/pdf-lib.min.js',xl:CDN+'exceljs/4.4.0/exceljs.min.js'};
function loadLib(src,ok){return ok()?Promise.resolve():new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=()=>ok()?res():rej(new Error('도구를 불러오지 못했어요.'));s.onerror=()=>rej(new Error('도구를 받지 못했어요(인터넷 연결을 확인해 주세요).'));document.head.appendChild(s)})}
const jo=(w,a,b)=>{const c=(w||'').charCodeAt((w||'').length-1);return w+((c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28)?a:b)};
const MM=283.465; /* 한글 단위(HWPUNIT) 1mm */
const PT=72/25.4;  /* PDF 1mm */
const ROLE={no:'번호',name:'이름',who:'보호자',sign:'서명',sx:'서명 반복',ch:'고른 것',pk:'고를 칸'};
const RC={no:'#2B6FB8',name:'#1F8060',who:'#7A4FB0',sign:'#C9463B',sx:'#C9463B',ch:'#B4610F',pk:'#0F7C86'};
const nz=s=>(s||'').replace(/\s+/g,'');
function role(t){t=nz(t);if(!t||t.length>14)return'';
 if(/서명|날인|사인|\(인\)|^인$|^확인$|^도장$/.test(t))return'sign';
 if(/보호자|학부모|부모/.test(t)&&/이름|성명|명$/.test(t))return'who';
 if(/번호|^번$|^no\.?$/i.test(t))return'no';
 if(/이름|성명|학생명|^학생$/.test(t))return'name';
 if(/동의|여부|참석|선택|희망|참가|응답/.test(t))return'ch';return''}
const numOf=t=>{const m=nz(t).match(/^(\d{1,3})(번)?$/);return m?+m[1]:null};
function b64u8(d){const s=atob(d.split(',')[1]);const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u}
function u8b64(u){let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}
function pngWH(u){const v=new DataView(u.buffer,u.byteOffset);return{w:v.getUint32(16),h:v.getUint32(20)}}
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)}
const fnSafe=s=>(s||'').replace(/[\\/:*?"<>|\s]+/g,'_').slice(0,40);
const pad2=n=>String(n).padStart(2,'0');
const dateOf=ms=>{const d=new Date(ms||Date.now());return d.getFullYear()+'. '+(d.getMonth()+1)+'. '+d.getDate()+'.'};

/* ───────── 학생(서명) 목록 ───────── */
function people(by,extra){const L=Object.keys(by).map(Number).sort((a,b)=>a-b).map(n=>by[n]);return L.concat(extra||[]).filter(r=>r.img)}

/* ═════════ 한글 HWPX ═════════ */
const kids=(el,ln)=>[...el.childNodes].filter(n=>n.nodeType===1&&n.localName===ln);
const kid=(el,ln)=>kids(el,ln)[0]||null;
const all=(el,ln)=>[...el.getElementsByTagNameNS('*',ln)];
function upTbl(n){n=n.parentNode;while(n&&n.localName!=='tbl')n=n.parentNode;return n}
function cellParas(tc){const sl=kid(tc,'subList');return sl?kids(sl,'p'):[]}
function cellText(tc){return cellParas(tc).map(p=>pText(p).s).join(' ')}
/* 문단 안의 글자(텍스트 노드) — 표 안의 문단은 따로 */
function pText(p){const nodes=[];let s='';kids(p,'run').forEach(r=>kids(r,'t').forEach(t=>t.childNodes.forEach(n=>{if(n.nodeType===3){nodes.push({n,a:s.length});s+=n.data}})));return{s,nodes}}
function noLine(p){kids(p,'linesegarray').forEach(x=>x.remove())}
/* 문단의 [s,e) 글자를 지우고 그 자리에 글(text) 또는 그림 run(node)을 넣음 */
function spliceP(p,s,e,text,node){const {nodes}=pText(p);if(!nodes.length)return;
 const ins=nodes.find(o=>o.a<=s&&s<o.a+o.n.data.length)||nodes.filter(o=>o.a+o.n.data.length===s).pop()||nodes[nodes.length-1];
 let off=s-ins.a;
 nodes.forEach(o=>{const a=o.a,b=a+o.n.data.length,x=Math.max(s,a),y=Math.min(e,b);if(x<y)o.n.data=o.n.data.slice(0,x-a)+o.n.data.slice(y-a)});
 off=Math.min(Math.max(0,off),ins.n.data.length);
 if(text!=null)ins.n.data=ins.n.data.slice(0,off)+text+ins.n.data.slice(off);
 if(node)splitInsert(ins.n,off,node);
 noLine(p)}
function splitInsert(tn,off,node){const t=tn.parentNode,run=t.parentNode;const rest=tn.splitText(off);
 const t2=t.cloneNode(false);let n=rest;while(n){const nx=n.nextSibling;t2.appendChild(n);n=nx}
 const run2=run.cloneNode(false);run2.appendChild(t2);let m=t.nextSibling;while(m){const nx=m.nextSibling;run2.appendChild(m);m=nx}
 run.parentNode.insertBefore(node,run.nextSibling);run.parentNode.insertBefore(run2,node.nextSibling)}
function appendRun(p,node){const runs=kids(p,'run');const last=runs[runs.length-1];if(last)p.insertBefore(node,last.nextSibling);else{const ls=kid(p,'linesegarray');p.insertBefore(node,ls)}noLine(p)}
function setCellText(tc,txt){const p=cellParas(tc)[0];if(!p)return;const D=p.ownerDocument,ns=p.namespaceURI,pf=p.prefix?p.prefix+':':'';
 let run=kid(p,'run');if(!run){run=D.createElementNS(ns,pf+'run');run.setAttribute('charPrIDRef','0');appendRun(p,run)}
 let t=kid(run,'t');if(!t){t=D.createElementNS(ns,pf+'t');run.appendChild(t)}t.appendChild(D.createTextNode(txt));noLine(p)}

/* ───────── 표(칸 모형) 공통: {cells:[{r,c,rs,cs,text}],rows,cols} — 한글·엑셀·구글 시트가 같이 씀 ───────── */
function tAt(T,r,c){return T.cells.find(x=>x.r===r&&x.c<=c&&c<x.c+x.cs)||null}
/* 머리 줄 찾기: '서명'과 '번호' 또는 '이름'이 함께 있는 줄 */
function tDetect(tables){for(let i=0;i<tables.length;i++){const T=tables[i];for(let r=0;r<T.rows;r++){const row=T.cells.filter(x=>x.r===r).sort((a,b)=>a.c-b.c);
   const rl=row.map(x=>role(x.text));if(rl.includes('sign')&&(rl.includes('no')||rl.includes('name'))){const groups=[];let g={};
    row.forEach((x,k)=>{const q=rl[k];if(!q)return;if(q==='sign'&&g.sign!=null){(g.sx=g.sx||[]).push(x.c);return}if(g[q]!=null){groups.push(g);g={}}g[q]=x.c});groups.push(g);
    return{ti:i,hr:r+Math.max(...row.map(x=>x.rs))-1,head:r,groups:groups.filter(g=>g.sign!=null)}}}}return tCols(tables)||tPick(tables)}
/* 칸 고르기 양식: '서명' 칸 없이 이름 줄 × 고를 칸(날짜 등) — 서명하는 분이 고른 칸에 서명 */
const isMark=t=>/^[(（]?(인|서명|날인|사인|싸인|도장)[)）]?$/.test(nz(t));
const nameLike=t=>/^[가-힣]{2,5}$/.test(nz(t))||/^[A-Za-z][A-Za-z .'-]{1,24}$/.test((t||'').trim());
function pkLab(T,set,c){const out=[];for(let r=set.head;r<=set.hr;r++){const x=tAt(T,r,c);if(x&&x.text.trim()&&!out.includes(x.text.trim()))out.push(x.text.trim())}return out.join(' ')}
function tPick(tables){for(let i=0;i<tables.length;i++){const T=tables[i];for(let r=0;r<Math.min(T.rows-2,6);r++){const row=T.cells.filter(x=>x.r===r).sort((a,b)=>a.c-b.c);if(row.length<3||row.some(x=>isMark(x.text)))continue;
   let hr=r+Math.max(...row.map(x=>x.rs))-1;
   /* 두 줄 머리(10월 → 1일·2일) */
   if(row.some(x=>x.cs>1&&x.text.trim())&&hr+1<T.rows-1){const sub=T.cells.filter(x=>x.r===hr+1);if(sub.length&&sub.every(x=>!nameLike(x.text)&&numOf(x.text)==null))hr++}
   const body=[];for(let k=hr+1;k<T.rows;k++)body.push(k);if(body.length<2)continue;
   const col=c=>body.map(k=>tAt(T,k,c)).filter(x=>x&&x.c===c&&x.r>hr);
   let nameC=null,noC=null;const pk=[];
   for(let c=0;c<T.cols;c++){const h=tAt(T,hr,c);if(!h||h.c!==c)continue;const ro=role(pkLab(T,{head:r,hr},c)),v=col(c),full=v.filter(x=>nz(x.text)&&!isMark(x.text));
    if(nameC==null&&(ro==='name'||(!ro||ro==='no')&&full.filter(x=>nameLike(x.text)).length>=2&&full.filter(x=>nameLike(x.text)).length>=full.length*.6&&ro!=='no')){nameC=c;continue}
    if(noC==null&&(ro==='no'||full.length>=2&&full.every(x=>numOf(x.text)!=null))){noC=c;continue}
    if(ro)continue;const lab=pkLab(T,{head:r,hr},c);if(!lab||lab.length>16||/비고|합계|^계$|메모|특이|참고/.test(nz(lab)))continue;if(full.length>Math.max(1,v.length*.3))continue;pk.push(c)}
   if(pk.length>=2&&(nameC!=null||noC!=null)){const g={pk};if(nameC!=null)g.name=nameC;if(noC!=null)g.no=noC;return{ti:i,hr,head:r,groups:[g],pick:true}}}}return null}
/* 자리 이름 아래 빈칸 양식(회의록 '참석자 | 위원장 | 교원위원…' 아래 서명 칸): 칸 하나 = 한 사람 (2026-12-23) */
const isCol=g=>!!(g&&g.pk&&g.pk.length&&g.sign==null&&g.name==null&&g.no==null);
/* 머리 칸 하나가 걸친 세로줄들 — 바로 아래에서 칸이 새로 시작하는 줄만(합쳐진 칸이 두 번 세어지지 않게) */
function pkCols(T,cell){const out=[];for(let v=cell.c;v<cell.c+cell.cs;v++){const u=tAt(T,cell.r+cell.rs,v);if(v===cell.c||(u&&u.c===v&&u.r===cell.r+cell.rs))out.push(v)}return out}
function tCols(tables){for(let i=0;i<tables.length;i++){const T=tables[i];for(let r=0;r+1<T.rows;r++){
   const hd=T.cells.find(x=>x.r===r&&x.rs>=2&&/참석|서명|날인/.test(nz(x.text))&&nz(x.text).length<=8);if(!hd||T.cells.some(x=>x.r===r&&x.c<hd.c))continue;
   const labs=T.cells.filter(x=>x.r===r&&x.c>hd.c&&x.rs===1&&nz(x.text)&&!isMark(x.text)&&nz(x.text).length<=20).filter(x=>{const u=tAt(T,r+1,x.c);return u&&u.r===r+1&&u.c===x.c&&u.cs===x.cs&&(!nz(u.text)||isMark(u.text))}).sort((a,b)=>a.c-b.c);
   if(labs.length>=2)return{ti:i,hr:r,head:r,groups:[{pk:labs.map(x=>x.c)}],pick:true}}}return null}
/* 서명 넣을 자리 */
function tSlots(T,set,ppl){if(!T)return{list:[],seq:false};const list=[];ppl=ppl||[];
  for(let r=set.hr+1;r<T.rows;r++)set.groups.forEach((g,gi)=>{if(isCol(g)){if(r===set.hr+1)g.pk.forEach(c=>{const x=tAt(T,r,c);if(x&&x.r===r&&x.c===c)list.push({r,gi,sign:x,signs:[x],lab:pkLab(T,set,c),no:null,name:null,who:null,ch:null,nv:null,nm:''})});return}const cell=q=>g[q]!=null?tAt(T,r,g[q]):null;const nc=cell('no'),na=cell('name');
   if(g.sign==null){if(!(g.pk&&g.pk.length))return;
    const pk=g.pk.map(c=>({c,cell:tAt(T,r,c),lab:pkLab(T,set,c)})).filter(o=>o.cell&&o.cell.r===r&&o.cell.c===o.c);if(!pk.length)return;
    if(!(nc&&nc.r===r&&(nz(nc.text)||!na))&&!(na&&na.r===r))return;
    list.push({r,gi,sign:pk[0].cell,signs:[],pk,no:nc,name:na,who:cell('who'),ch:null,nv:nc?numOf(nc.text):null,nm:na?nz(na.text):''});return}
   const sc=tAt(T,r,g.sign);if(!sc||sc.r!==r)return;
   const signs=[sc].concat((g.sx||[]).map(c=>tAt(T,r,c)).filter(x=>x&&x.r===r&&x!==sc));
   list.push({r,gi,sign:sc,signs,no:nc,name:na,who:cell('who'),ch:cell('ch'),nv:nc?numOf(nc.text):null,nm:na?nz(na.text):''})});
  const seq=list.length>0&&!list.some(s=>s.lab!=null)&&list.every(s=>s.nv==null&&!s.nm)&&list.every(s=>!nz(s.sign.text)||role(s.sign.text)==='sign'||/^\(?(인|서명)\)?$/.test(nz(s.sign.text)));
  const used=new Set();
  if(seq){list.sort((a,b)=>a.gi-b.gi||a.r-b.r);let k=0;const P=ppl.filter(p=>p.no!=='');list.forEach(s=>{s.p=P[k++]||null;s.fill=true})}
  else list.forEach(s=>{let p=null;if(s.nv!=null)p=ppl.find(x=>+x.no===s.nv&&!used.has(x));if(!p&&s.nm)p=ppl.find(x=>nz(x.name)===s.nm&&!used.has(x));if(p)used.add(p);s.p=p});
  /* 자리 이름 양식: 그 자리를 고른 서명(같은 이름의 자리가 여럿이면 차례로, 자리보다 많이 냈으면 나중 것) */
  {const m={};list.forEach(s=>{if(s.lab!=null)(m[nz(s.lab)]=m[nz(s.lab)]||[]).push(s)});for(const L in m){const w=ppl.filter(p=>((p.ch||'').split(/\s*,\s*/).map(nz)).includes(L)).sort((a,b)=>(a.at||0)-(b.at||0)).slice(-m[L].length);m[L].forEach((s,i)=>{s.p=w[i]||null})}}
  /* 칸 고르기: 고른 칸 이름과 머리 칸 이름이 같은 칸에만 서명 */
  /* 같은 사람이 날을 달리해 여러 번 낸 서명(1차·2차 등)은 칸마다 그 칸을 고른 서명을 넣음(cp) */
  const chs=p=>((p&&p.ch)||'').split(/\s*,\s*/).map(nz).filter(Boolean);
  list.forEach(s=>{if(!s.pk||!s.p)return;const same=ppl.filter(x=>x===s.p||(!used.has(x)&&(s.nv!=null?(x.no!==''&&+x.no===s.nv):(x.no===''||s.nv==null)&&nz(x.name)===nz(s.p.name))));
   s.cp=new Map();s.pk.forEach(o=>{const L=nz(o.lab);let w=null;same.forEach(x=>{if(chs(x).includes(L)&&(!w||(x.at||0)>=(w.at||0)))w=x});if(w){s.cp.set(o.cell,w);used.add(w)}});
   s.signs=s.pk.filter(o=>s.cp.has(o.cell)).map(o=>o.cell)});
  return{list,seq}}
/* 고르는 칸 보기 찾기: '동의 □ 동의하지 않음 □', '□ 참석 □ 불참' */
function choicesIn(txt){const out=[];const add=w=>{w=(w||'').trim();if(w&&w.length<=10&&!/서명|이름|번호|날짜|보호자|학생|확인/.test(w)&&!/^(학년|반|번|월|일|시|분|명|호|교시|세|살|년|층|동|개|회|차)$/.test(w)&&!/\d/.test(w)&&!out.includes(w))out.push(w)};let m;
  const a=/([가-힣][가-힣 ]{0,9}?)\s*(?:\(\s*\)|[□☐])/g;while((m=a.exec(txt)))add(m[1]);
  if(out.length<2){out.length=0;const b=/[□☐]\s*([가-힣][가-힣]{0,9})/g;while((m=b.exec(txt)))add(m[1])}
  return out.length>=2?out.slice(0,6):[]}

class Hwpx{
 static async open(buf){await loadLib(LIB.zip,()=>!!window.JSZip);const h=new Hwpx();h.zip=await JSZip.loadAsync(buf);
  h.secs=Object.keys(h.zip.files).filter(k=>/^Contents\/section\d+\.xml$/i.test(k)).sort((a,b)=>(+a.match(/(\d+)\.xml/i)[1])-(+b.match(/(\d+)\.xml/i)[1]));
  if(!h.secs.length)throw new Error('한글(HWPX) 문서의 본문을 찾지 못했어요.');
  h.src={};for(const s of h.secs)h.src[s]=await h.zip.file(s).async('string');
  h.head=h.zip.file('Contents/header.xml')?await h.zip.file('Contents/header.xml').async('string'):'';
  h.hpf=h.zip.file('Contents/content.hpf')?await h.zip.file('Contents/content.hpf').async('string'):'';
  h.load();return h}
 load(){this.docs={};const P=new DOMParser();for(const s of this.secs){const d=P.parseFromString(this.src[s],'application/xml');if(d.getElementsByTagName('parsererror').length)throw new Error('한글 문서를 읽지 못했어요(본문 XML 오류).');this.docs[s]=d}
  this.tables=[];for(const s of this.secs)all(this.docs[s],'tbl').forEach(el=>this.tables.push(this.model(el,s)));
  let mx=0;for(const s of this.secs){const re=/\bid="(\d+)"/g;let m;while((m=re.exec(this.src[s])))mx=Math.max(mx,+m[1])}
  this.nid=mx+1<2e9?mx+1:1500000000+Math.floor(Math.random()*4e8);this.bins=[]}
 model(el,sec){const cells=[];all(el,'tc').forEach(tc=>{if(upTbl(tc)!==el)return;const a=kid(tc,'cellAddr'),sp=kid(tc,'cellSpan'),sz=kid(tc,'cellSz');
   cells.push({el:tc,r:+(a&&a.getAttribute('rowAddr')||0),c:+(a&&a.getAttribute('colAddr')||0),rs:+(sp&&sp.getAttribute('rowSpan')||1),cs:+(sp&&sp.getAttribute('colSpan')||1),w:+(sz&&sz.getAttribute('width')||0),h:+(sz&&sz.getAttribute('height')||0),text:cellText(tc).trim()})});
  const rows=Math.max(0,...cells.map(c=>c.r+c.rs)),cols=Math.max(0,...cells.map(c=>c.c+c.cs));return{el,sec,cells,rows,cols}}
 at(T,r,c){return tAt(T,r,c)}
 detect(){return tDetect(this.tables)}
 slots(set,ppl){return tSlots(this.tables[set.ti],set,ppl)}
 nextId(){return this.nid++}
 bin(u8){const id='hjsign'+String(this.bins.length+1+(this.binBase||0)).padStart(3,'0');this.bins.push({id,u8});return id}
 picRun(p0,u8,W,H){const D=p0.ownerDocument,ns=p0.namespaceURI,hc=D.documentElement.lookupNamespaceURI('hc')||'http://www.hancom.co.kr/hwpml/2011/core';
  const id=this.nextId(),bin=this.bin(u8),w=Math.round(W),h=Math.round(H),cr=(kid(p0,'run')||{getAttribute:()=>'0'}).getAttribute('charPrIDRef')||'0';
  const x=`<hp:run charPrIDRef="${cr}"><hp:pic textWrap="SQUARE" textFlow="BOTH_SIDES" reverse="0" id="${id}" zOrder="0" numberingType="PICTURE" lock="0" dropcapstyle="None" href="" groupLevel="0" instid="${id}"><hp:offset x="0" y="0"/><hp:orgSz width="${w}" height="${h}"/><hp:curSz width="${w}" height="${h}"/><hp:flip horizontal="0" vertical="0"/><hp:rotationInfo angle="0" centerX="${w>>1}" centerY="${h>>1}" rotateimage="1"/><hp:renderingInfo><hc:transMatrix e1="1" e2="0" e3="0" e4="0" e5="1" e6="0"/><hc:scaMatrix e1="1" e2="0" e3="0" e4="0" e5="1" e6="0"/><hc:rotMatrix e1="1" e2="0" e3="0" e4="0" e5="1" e6="0"/></hp:renderingInfo><hp:imgRect><hc:pt0 x="0" y="0"/><hc:pt1 x="${w}" y="0"/><hc:pt2 x="${w}" y="${h}"/><hc:pt3 x="0" y="${h}"/></hp:imgRect><hp:imgClip left="0" right="${w}" top="0" bottom="${h}"/><hp:inMargin left="0" right="0" top="0" bottom="0"/><hp:imgDim dimwidth="${w}" dimheight="${h}"/><hc:img binaryItemIDRef="${bin}" bright="0" contrast="0" effect="REAL_PIC" alpha="0"/><hp:effects/><hp:sz width="${w}" height="${h}" widthRelTo="ABSOLUTE" heightRelTo="ABSOLUTE" protect="0"/><hp:pos treatAsChar="1" affectLSpacing="0" flowWithText="1" allowOverlap="0" holdAnchorAndSO="0" vertRelTo="PARA" horzRelTo="COLUMN" vertAlign="TOP" horzAlign="LEFT" vertOffset="0" horzOffset="0"/><hp:outMargin left="0" right="0" top="0" bottom="0"/><hp:shapeComment/></hp:pic></hp:run>`;
  const w0=new DOMParser().parseFromString(`<w xmlns:hp="${ns}" xmlns:hc="${hc}">${x}</w>`,'application/xml');return D.importNode(w0.documentElement.firstElementChild,true)}
 fitCell(cell,u8){const {w,h}=pngWH(u8),asp=w/h||3,tc=cell.el,tbl=upTbl(tc);
  const mg=(tc.getAttribute('hasMargin')==='1'?kid(tc,'cellMargin'):kid(tbl,'inMargin'))||{getAttribute:k=>k==='left'||k==='right'?'510':'141'};
  const bw=cell.w-(+mg.getAttribute('left'))-(+mg.getAttribute('right')),bh=cell.h-(+mg.getAttribute('top'))-(+mg.getAttribute('bottom'));
  let H=bh>5*MM?Math.min(bh*.82,15*MM):6*MM,W=H*asp;const mw=(bw>8*MM?bw:30*MM)*.94;if(W>mw){W=mw;H=W/asp}return[W,H]}
 /* 칸 하나에 서명 넣기: '(서명)'·'(인)'이 있으면 그 자리에, 없으면 끝에 */
 signCell(cell,u8){const [W,H]=this.fitCell(cell,u8);const ps=cellParas(cell.el);if(!ps.length)return;
  for(const p of ps){const {s}=pText(p);const m=s.match(/\(\s*(서명|인)\s*\)|\{서명\}/);if(m){spliceP(p,m.index,m.index+m[0].length,null,this.picRun(p,u8,W,H));return}}
  const p=ps[0];appendRun(p,this.picRun(p,u8,W,H))}
 chooseCell(cell,ch){if(!ch)return;const ps=cellParas(cell.el);const e=ch.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  for(const p of ps){const {s}=pText(p);let m=s.match(new RegExp('(?<![가-힣])'+e+'(\\s*)[□☐]'));if(m){const at=m.index+m[0].length-1;spliceP(p,at,at+1,'☑');return}
   m=s.match(new RegExp('[□☐](\\s*)'+e+'(?![가-힣])'));if(m){spliceP(p,m.index,m.index+1,'☑');return}}
  if(!nz(cell.text))setCellText(cell.el,ch);else{const p=ps[ps.length-1];const {s}=pText(p);if(s.length||pText(p).nodes.length)spliceP(p,s.length,s.length,'  ✔ '+ch);else setCellText(cell.el,'✔ '+ch)}}
 /* 개별형: 자리 글자 바꾸기 */
 fillOne(p0,sv){const r=p0,u8=b64u8(r.img);if(sv)window.SGQ.fillHwpx(this,sv.ans,sv.sr,sv.vals);const map={'이름':r.name,'번호':r.no===''?'':String(r.no),'보호자':r.who,'고른것':r.ch,'선택':r.ch,'날짜':dateOf(r.at)};const did={sign:0,text:0};
  const paras=[];for(const s of this.secs)all(this.docs[s],'p').forEach(p=>paras.push(p));
  const hasPh=this.secs.some(s=>/\{\s*서\s*명\s*\}/.test(this.plain(s)));
  const marker=hasPh?/\{\s*서명\s*\}/g:(this.secs.some(s=>/\(\s*서명\s*\)/.test(this.plain(s)))?/\(\s*서명\s*\)/g:/\(\s*인\s*\)/g);
  paras.forEach(p=>{let {s}=pText(p);if(!s)return;
   const hits=[];let m;const re=/\{\s*(이\s*름|번\s*호|보\s*호\s*자|고\s*른\s*것|선\s*택|날\s*짜)\s*\}/g;while((m=re.exec(s)))hits.push({a:m.index,b:m.index+m[0].length,t:map[nz(m[1])]||''});
   marker.lastIndex=0;while((m=marker.exec(s)))hits.push({a:m.index,b:m.index+m[0].length,pic:1});
   hits.sort((x,y)=>y.a-x.a).forEach(h=>{if(h.pic){const cell=this.cellOfP(p);const [W,H]=cell?this.fitCell(cell,u8):this.fitFree(u8);spliceP(p,h.a,h.b,null,this.picRun(p,u8,W,H));did.sign++}else{spliceP(p,h.a,h.b,h.t);did.text++}})});
  /* 표의 이름표 옆 빈칸 */
  this.tables.forEach(T=>T.cells.forEach(c=>{const q=role(c.text);if(!q)return;const nx=this.at(T,c.r,c.c+c.cs);if(!nx||nx.r!==c.r||nz(nx.text))return;
   if(q==='sign'){this.signCell(nx,u8);did.lab=(did.lab||0)+1;nx.text='·'}
   else if(q!=='sign'&&!did.text&&q!=='ch'){const v=q==='no'?String(r.no||''):q==='name'?r.name:r.who;if(v){setCellText(nx.el,v);nx.text=v;did.tbl=(did.tbl||0)+1}}}));
  did.sign+=did.lab||0;return did}
 plain(s){return this.src[s].replace(/<[^>]+>/g,'')}
 cellOfP(p){const sl=p.parentNode;if(sl&&sl.localName==='subList'&&sl.parentNode&&sl.parentNode.localName==='tc'){const tc=sl.parentNode;for(const T of this.tables){const c=T.cells.find(x=>x.el===tc);if(c)return c}}return null}
 fitFree(u8){const {w,h}=pngWH(u8),asp=w/h||3;let H=12*MM,W=H*asp;if(W>45*MM){W=45*MM;H=W/asp}return[W,H]}
 /* 명단형 채우기 */
 fillRoster(set,ppl){const {list,seq}=this.slots(set,ppl);let n=0;
  list.forEach(s=>{const p=s.p;if(!p)return;const u8=b64u8(p.img);
   if(seq){if(s.no&&!nz(s.no.text)&&p.no!=='')setCellText(s.no.el,String(p.no));if(s.name&&!nz(s.name.text))setCellText(s.name.el,p.name)}
   if(s.who&&!nz(s.who.text)&&p.who)setCellText(s.who.el,p.who);
   if(s.ch&&p.ch)this.chooseCell(s.ch,p.ch);
   s.signs.forEach(c=>{const q=s.cp&&s.cp.get(c);this.signCell(c,q&&q!==p?b64u8(q.img):u8);n++})});return n}
 /* 저장: mimetype 먼저(압축 없음) */
 async build(){const ser=new XMLSerializer(),out=new JSZip();out.file('mimetype',this.zip.file('mimetype')?await this.zip.file('mimetype').async('string'):'application/hwp+zip',{compression:'STORE'});
  let head=this.head,hpf=this.hpf;
  if(this.bins.length){
   const items=this.bins.map(b=>`<opf:item id="${b.id}" href="BinData/${b.id}.png" media-type="image/png" isEmbeded="1"/>`).join('');
   hpf=hpf.includes('</opf:manifest>')?hpf.replace('</opf:manifest>',items+'</opf:manifest>'):hpf;
   if(/<hh:binDataList\b/.test(head)){const ids=[...head.matchAll(/<hh:binItem\b[^>]*\bid="(\d+)"/g)].map(m=>+m[1]);let k=ids.length?Math.max(...ids)+1:0;
    const add=this.bins.map(b=>`<hh:binItem id="${k++}" Type="Embedding" BinData="${b.id}.png" Format="png"/>`).join('');
    head=/<hh:binDataList\b[^>]*\/>/.test(head)?head.replace(/<hh:binDataList\b[^>]*\/>/,`<hh:binDataList itemCnt="0">${add}</hh:binDataList>`):head.replace('</hh:binDataList>',add+'</hh:binDataList>');
    const cnt=(head.match(/<hh:binItem\b/g)||[]).length;head=head.replace(/(<hh:binDataList\b[^>]*\bitemCnt=")\d+(")/,'$1'+cnt+'$2')}}
  const names=[];this.zip.forEach(n=>{if(n!=='mimetype'&&!this.zip.files[n].dir)names.push(n)});
  for(const n of names){let data;
   if(this.docs[n]){data=ser.serializeToString(this.docs[n]);if(!/^<\?xml/.test(data)){const m=this.src[n].match(/^<\?xml[^>]*\?>/);if(m)data=m[0]+data}}
   else if(n==='Contents/header.xml')data=head;else if(n==='Contents/content.hpf')data=hpf;else data=await this.zip.file(n).async('uint8array');
   out.file(n,data,{compression:'DEFLATE',createFolders:false})}
  this.bins.forEach(b=>out.file('BinData/'+b.id+'.png',b.u8,{compression:'DEFLATE',createFolders:false}));
  return out.generateAsync({type:'blob',mimeType:'application/hwp+zip'})}
 fresh(){const h=Object.create(Hwpx.prototype);Object.assign(h,{zip:this.zip,secs:this.secs,src:this.src,head:this.head,hpf:this.hpf});
  const used=(this.hpf.match(/id="hjsign(\d+)"/g)||[]).map(x=>+x.match(/\d+/)[0]);h.binBase=used.length?Math.max(...used):0;h.load();return h}
}

/* ═════════ 엑셀 XLSX (ExcelJS) ═════════ */
const colPx=ws=>c=>{const w=ws.getColumn(c+1).width;return Math.round((w||8.43)*7+5)};
const rowPx=ws=>r=>{const h=ws.getRow(r+1).height;return Math.round((h||15)*4/3)};
function xlTable(ws){const mg={};Object.values(ws._merges||{}).forEach(m=>{const o=m.model||m;mg[(o.top-1)+','+(o.left-1)]={rs:o.bottom-o.top+1,cs:o.right-o.left+1};
  for(let r=o.top;r<=o.bottom;r++)for(let c=o.left;c<=o.right;c++)if(r!==o.top||c!==o.left)mg[(r-1)+','+(c-1)]='x'});
 const R=Math.min(ws.rowCount||0,400),C=Math.min(ws.columnCount||0,40),cells=[];let last=-1,lastC=-1;
 for(let r=0;r<R;r++)for(let c=0;c<C;c++){const k=mg[r+','+c];if(k==='x')continue;const cell=ws.getRow(r+1).getCell(c+1);const t=String(cell.text==null?'':cell.text).trim();
  const b=cell.border||{},boxed=!!(b.top||b.bottom||b.left||b.right);if(t||boxed){last=Math.max(last,r+(k?k.rs-1:0));lastC=Math.max(lastC,c+(k?k.cs-1:0))}
  cells.push({r,c,rs:k?k.rs:1,cs:k?k.cs:1,text:t})}
 const rows=last+1,cols=lastC+1;return{name:ws.name,cells:cells.filter(x=>x.r<rows&&x.c<cols),rows,cols}}
class Xlsx{
 static async open(buf){await loadLib(LIB.xl,()=>!!window.ExcelJS);const x=new Xlsx();x.buf=buf;x.wb=new ExcelJS.Workbook();await x.wb.xlsx.load(buf.slice(0));x.ext='xlsx';x.load();return x}
 load(){this.tables=[];this.wb.worksheets.forEach(ws=>{if(ws.state&&ws.state!=='visible')return;const T=xlTable(ws);T.ws=ws;if(T.rows)this.tables.push(T)})}
 detect(){return tDetect(this.tables)}
 slots(set,ppl){return tSlots(this.tables[set.ti],set,ppl)}
 at(T,r,c){return tAt(T,r,c)}
 async fresh(){return Xlsx.open(this.buf)}
 put(cell,v){const T=this.cur;T.ws.getRow(cell.r+1).getCell(cell.c+1).value=v;cell.text=String(v)}
 signCell(cell,u8){const ws=this.cur.ws,cw=colPx(ws),rh=rowPx(ws);let w=0,h=0;for(let k=0;k<cell.cs;k++)w+=cw(cell.c+k);
  if(cell.rs===1&&rh(cell.r)<26){ws.getRow(cell.r+1).height=22}for(let k=0;k<cell.rs;k++)h+=rh(cell.r+k);
  const {w:iw,h:ih}=pngWH(u8),asp=iw/ih||3;let H=Math.min(h*.84,60),W=H*asp;if(W>w*.92){W=w*.92;H=W/asp}
  const id=this.wb.addImage({base64:u8b64(u8),extension:'png'});
  const fc=cw(cell.c),fr=rh(cell.r);ws.addImage(id,{tl:{col:cell.c+Math.max(0,Math.min(.95,(w-W)/2/fc)),row:cell.r+Math.max(0,Math.min(.95,(h-H)/2/fr))},ext:{width:W,height:H},editAs:'oneCell'})}
 chooseCell(cell,ch){if(!ch)return;const t=cell.text||'';const e=ch.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  let m=t.match(new RegExp('(?<![가-힣])'+e+'(\\s*)[□☐]'));if(m){const at=m.index+m[0].length-1;return this.put(cell,t.slice(0,at)+'☑'+t.slice(at+1))}
  m=t.match(new RegExp('[□☐](\\s*)'+e+'(?![가-힣])'));if(m)return this.put(cell,t.slice(0,m.index)+'☑'+t.slice(m.index+1));
  this.put(cell,nz(t)?t+'  ✔ '+ch:ch)}
 fillRoster(set,ppl){this.cur=this.tables[set.ti];const {list,seq}=this.slots(set,ppl);let n=0;
  list.forEach(s=>{const p=s.p;if(!p)return;const u8=b64u8(p.img);
   if(seq){if(s.no&&!nz(s.no.text)&&p.no!=='')this.put(s.no,Number(p.no));if(s.name&&!nz(s.name.text))this.put(s.name,p.name)}
   if(s.who&&!nz(s.who.text)&&p.who)this.put(s.who,p.who);
   if(s.ch&&p.ch)this.chooseCell(s.ch,p.ch);
   s.signs.forEach(c=>{const q=s.cp&&s.cp.get(c);this.signCell(c,q&&q!==p?b64u8(q.img):u8);n++})});return n}
 async build(){return new Blob([await this.wb.xlsx.writeBuffer()],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
}
/* 설문: 문항마다 한 칸, 둘째 시트에 문항별로 센 것 */
async function xlSurvey(f,by,extra,roster,wb,ws){const Q=f.qs,SQ=window.SGQ,H0=['번호','학생 이름',f.who||'서명한 분'].concat(Q.map((q,i)=>(i+1)+'. '+q.q),['서명','받은 시각']),sc=3+Q.length;
 ws.columns=H0.map((h,i)=>({header:h,width:i===0?7:i<3?13:i===sc?24:i>sc?18:Math.min(34,Math.max(16,...(Q[i-3].o||[]).map(o=>o.length*2+2)))}));
 const n=Math.max(f.n||0,...Object.keys(by).map(Number),...Object.keys(roster||{}).map(Number),0),L=[];for(let i=1;i<=n;i++)L.push(by[i]||{no:i,name:(roster||{})[i]||'',miss:1});(extra||[]).forEach(r=>L.push(r));
 const D2=d=>String(d).padStart(2,'0');L.forEach((r,k)=>{const row=ws.getRow(k+2),d=new Date(r.at||0);row.values=[r.no===''?'':r.no,r.name,r.miss?'':r.who].concat(r.miss?Q.map(()=>''):SQ.decA(r.ch,Q).map(a=>a.join(', ')),[r.miss?'미제출':'',r.miss||!r.at?'':d.getFullYear()+'-'+D2(d.getMonth()+1)+'-'+D2(d.getDate())+' '+D2(d.getHours())+':'+D2(d.getMinutes())]);row.height=36;
  if(r.img){const u8=b64u8(r.img),{w,h}=pngWH(u8);let H=40,W=H*w/h;if(W>165){W=165;H=W*h/w}ws.addImage(wb.addImage({base64:r.img.split(',')[1],extension:'png'}),{tl:{col:sc+.03,row:k+1.08},ext:{width:W,height:H},editAs:'oneCell'})}});
 const line=(s,R,C)=>{for(let r=1;r<=R;r++)for(let c=1;c<=C;c++){const x=s.getRow(r).getCell(c);x.border={top:{style:'thin'},left:{style:'thin'},bottom:{style:'thin'},right:{style:'thin'}};x.alignment={vertical:'middle',horizontal:'center',wrapText:true};if(r===1)x.font={bold:true}}};
 line(ws,L.length+1,H0.length);ws.getRow(1).height=48;ws.views=[{state:'frozen',ySplit:1,xSplit:2}];
 const w2=wb.addWorksheet('문항별 집계');w2.columns=[{header:'문항',width:50},{header:'보기',width:32},{header:'사람 수',width:11}];const got=L.filter(r=>!r.miss);
 SQ.tally(Q,got).forEach((t,i)=>{if(t.q.t)t.t.forEach((x,k)=>w2.addRow([k?'':(i+1)+'. '+t.q.q,x,'']));else t.q.o.forEach((o,k)=>w2.addRow([k?'':(i+1)+'. '+t.q.q,o,t.c[k]]))});line(w2,w2.rowCount,3);
 return new Blob([await wb.xlsx.writeBuffer()],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
/* 양식 없이: 받은 서명을 새 엑셀 표로(번호 차례, 안 낸 번호도 한 줄) */
async function xlNew(f,by,extra,roster){await loadLib(LIB.xl,()=>!!window.ExcelJS);const wb=new ExcelJS.Workbook(),ws=wb.addWorksheet('서명');
 if(f.qs)return xlSurvey(f,by,extra,roster,wb,ws);
 ws.columns=[{header:'번호',width:7},{header:'학생 이름',width:12},{header:f.who||'서명한 분',width:14},{header:'고른 것',width:14},{header:'서명',width:26},{header:'받은 시각',width:18}];
 const hr=ws.getRow(1);hr.font={bold:true};hr.alignment={vertical:'middle',horizontal:'center'};hr.height=22;
 const n=Math.max(f.n||0,...Object.keys(by).map(Number),...Object.keys(roster||{}).map(Number),0);const L=[];
 for(let i=1;i<=n;i++)L.push(by[i]||{no:i,name:(roster||{})[i]||'',miss:1});Object.keys(by).map(Number).filter(k=>k>n).forEach(k=>L.push(by[k]));(extra||[]).forEach(r=>L.push(r));
 const pad=d=>String(d).padStart(2,'0'),ft=ms=>{const d=new Date(ms);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+' '+pad(d.getHours())+':'+pad(d.getMinutes())};
 L.forEach((r,k)=>{const row=ws.getRow(k+2);row.values=[r.no===''?'':r.no,r.name,r.miss?'':r.who,r.miss?'':r.ch,r.miss?'미제출':'',r.miss||!r.at?'':ft(r.at)];row.height=36;row.alignment={vertical:'middle',horizontal:'center'};
  if(r.img){const u8=b64u8(r.img),{w,h}=pngWH(u8),asp=w/h||3;let H=40,W=H*asp;if(W>180){W=180;H=W/asp}
   const id=wb.addImage({base64:r.img.split(',')[1],extension:'png'});ws.addImage(id,{tl:{col:4+Math.max(0,(187-W)/2/187),row:k+1+Math.max(0,(48-H)/2/48)},ext:{width:W,height:H},editAs:'oneCell'})}});
 for(let r=1;r<=L.length+1;r++)for(let c=1;c<=6;c++)ws.getRow(r).getCell(c).border={top:{style:'thin'},left:{style:'thin'},bottom:{style:'thin'},right:{style:'thin'}};
 ws.views=[{state:'frozen',ySplit:1}];
 return new Blob([await wb.xlsx.writeBuffer()],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}

/* ═════════ 구글 시트(Apps Script peek 결과) ═════════ */
function gsTable(g){const mg={};(g.merges||[]).forEach(([r0,c0,nr,nc])=>{mg[r0+','+c0]={rs:nr,cs:nc};for(let r=r0;r<r0+nr;r++)for(let c=c0;c<c0+nc;c++)if(r!==r0||c!==c0)mg[r+','+c]='x'});
 const V=g.vals||[];let last=-1,lastC=-1;V.forEach((row,r)=>row.forEach((v,c)=>{if(String(v).trim()){last=Math.max(last,r);lastC=Math.max(lastC,c)}}));const cells=[];
 for(let r=0;r<=last;r++)for(let c=0;c<=lastC;c++){const k=mg[r+','+c];if(k==='x')continue;cells.push({r,c,rs:k?k.rs:1,cs:k?k.cs:1,text:String((V[r]||[])[c]==null?'':V[r][c]).trim()})}
 const T={name:g.tab,cells,rows:last+1,cols:lastC+1};return{tables:[T],ext:'gsheet',detect(){return tDetect(this.tables)},slots(set,ppl){return tSlots(this.tables[set.ti],set,ppl)},at:tAt}}

/* ═════════ PDF ═════════ */
class Pdf{
 static async open(buf){await loadLib(LIB.pdf,()=>!!window.pdfjsLib);pdfjsLib.GlobalWorkerOptions.workerSrc=LIB.pdfw;
  const p=new Pdf();p.buf=buf;p.doc=await pdfjsLib.getDocument({data:buf.slice(0),isEvalSupported:false}).promise;p.pages=[];
  for(let i=1;i<=p.doc.numPages;i++){const pg=await p.doc.getPage(i),vp=pg.getViewport({scale:1}),tc=await pg.getTextContent();
   const items=tc.items.filter(t=>t.str&&t.str.trim()).map(t=>({s:t.str,x:t.transform[4],y:t.transform[5],w:t.width,h:Math.abs(t.transform[3])||t.height||8}));
   p.pages.push({pg,vp,items,i})}
  return p}
 /* 낱자가 따로 찍힌 PDF를 위해 같은 줄 가까운 글자를 이어 붙임 */
 words(pi){const it=this.pages[pi].items.slice().sort((a,b)=>Math.abs(b.y-a.y)>2?b.y-a.y:a.x-b.x);const W=[];
  it.forEach(t=>{const L=W[W.length-1];if(L&&Math.abs(L.y-t.y)<=2&&t.x-(L.x+L.w)<Math.max(2,t.h*.35)){L.s+=t.s;L.w=t.x+t.w-L.x;L.h=Math.max(L.h,t.h)}else W.push(Object.assign({},t))});
  return W.map(w=>Object.assign(w,{s:w.s.trim()})).filter(w=>w.s)}
 /* 명단형 자동 찾기: '번호' 머리 아래 숫자 줄마다 같은 높이의 '서명' 머리 가운데 */
 detect(){const S=[];for(let pi=0;pi<this.pages.length;pi++){const W=this.words(pi);
   const heads=W.filter(w=>role(w.s));const signs=heads.filter(w=>role(w.s)==='sign'),nos=heads.filter(w=>role(w.s)==='no');
   nos.forEach(nh=>{signs.filter(s=>Math.abs(s.y-nh.y)<nh.h*1.6&&s.x>nh.x).sort((a,b)=>a.x-b.x).forEach(sh=>{
    const cx=nh.x+nh.w/2;const nums=W.filter(w=>w.y<nh.y-1&&numOf(w.s)!=null&&Math.abs(w.x+w.w/2-cx)<Math.max(nh.w,w.w)*1.2).sort((a,b)=>b.y-a.y);
    if(!nums.length)return;const gaps=[];for(let k=1;k<nums.length;k++)gaps.push(nums[k-1].y-nums[k].y);gaps.sort((a,b)=>a-b);
    const gap=gaps.length?gaps[gaps.length>>1]:nums[0].h*2.2;const nxt=heads.filter(h=>h.x>sh.x+sh.w&&Math.abs(h.y-sh.y)<sh.h*1.6).sort((a,b)=>a.x-b.x)[0];
    const sw=Math.min(nxt?nxt.x-sh.x-4:60*PT,(sh.w)*4+30*PT);
    nums.forEach(w=>S.push({pi,no:numOf(w.s),x:sh.x+sh.w/2,y:w.y+w.h*.35,h:Math.max(6*PT,Math.min(gap*.78,14*PT)),w:Math.max(20*PT,sw)}))})})}
  return S}
 markers(){const S=[];for(let pi=0;pi<this.pages.length;pi++){const W=this.words(pi);const pick=re=>W.filter(w=>re.test(nz(w.s)));
   let m=pick(/\{서명\}/);if(!m.length)m=pick(/\(서명\)/);if(!m.length)m=pick(/\(인\)/);
   m.forEach(w=>{const t=nz(w.s),k=t.search(/\{서명\}|\(서명\)|\(인\)/),fr=t.length?k/t.length:0;const x=w.x+w.w*fr+w.w*(t.match(/\{서명\}|\(서명\)|\(인\)/)[0].length/t.length)/2;
    S.push({pi,x,y:w.y+w.h*.35,h:13*PT,w:45*PT})})}
  return S}
 async render(pi,cv,width){const P=this.pages[pi],sc=width/P.vp.width,vp=P.pg.getViewport({scale:sc*(window.devicePixelRatio||1)});cv.width=vp.width;cv.height=vp.height;cv.style.width=width+'px';cv.style.height=(P.vp.height*sc)+'px';
  await P.pg.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise;return sc}
 /* 서명 찍기: spots=[{pi,x,y,w,h,img,label}] → PDFDocument */
 async stamp(spots,doc){const {PDFDocument}=PDFLib;doc=doc||await PDFDocument.load(this.buf.slice(0));const cache={};const pages=doc.getPages();
  for(const s of spots){const key=s.img;let im=cache[key];if(!im){im=cache[key]=await doc.embedPng(b64u8(s.img))}
   const asp=im.width/im.height;let H=s.h,W=H*asp;if(W>s.w){W=s.w;H=W/asp}const pg=pages[s.pi];if(!pg)continue;
   pg.drawImage(im,{x:s.x-W/2,y:s.y-H/2,width:W,height:H});
   if(s.label){const lb=await labelPng(s.label);const li=await doc.embedPng(lb.u8);const lh=Math.min(3.2*PT,H*.3),lw=lh*lb.w/lb.h;pg.drawImage(li,{x:s.x-lw/2,y:s.y-H/2-lh-1,width:lw,height:lh})}}
  return doc}
 /* 설문 V표(선 두 개)와 이름·학년·반 글(그림) */
 async marks(doc,V,X){const pages=doc.getPages();const {rgb,LineCapStyle}=PDFLib,c=rgb(.08,.2,.62);
  V.forEach(v=>{const pg=pages[v.pi];if(!pg)return;[[-3.6,.8,-1,-3.2],[-1,-3.2,5,5.6]].forEach(l=>pg.drawLine({start:{x:v.x+l[0],y:v.y+l[1]},end:{x:v.x+l[2],y:v.y+l[3]},thickness:1.7,color:c,lineCap:LineCapStyle.Round}))});
  for(const t of X){const pg=pages[t.pi];if(!pg||!t.s)continue;const lb=await labelPng(t.s),im=await doc.embedPng(lb.u8);let h=t.h*1.25,w=h*lb.w/lb.h;if(w>t.w){w=t.w;h=w*lb.h/lb.w}pg.drawImage(im,{x:t.par?t.x-w/2:t.x,y:t.y-h/2,width:w,height:h})}
  return doc}
}
/* PDF에 한글 글꼴을 넣지 않으려고 '3번 김하늘' 같은 글을 그림으로 */
function labelPng(t){const c=document.createElement('canvas'),x=c.getContext('2d');const f='600 48px "Pretendard Variable",Pretendard,"Malgun Gothic","Apple SD Gothic Neo",sans-serif';x.font=f;const w=Math.ceil(x.measureText(t).width)+8;c.width=w;c.height=60;x.font=f;x.fillStyle='#222';x.textBaseline='middle';x.fillText(t,4,31);
 return{u8:b64u8(c.toDataURL('image/png')),w:c.width,h:c.height}}

/* ═════════ 화면 ═════════ */
function mount(box,ctx){const {f,esc}=ctx;const ppl=people(ctx.by||{},ctx.extra);const SET=!!ctx.setup;
 box.innerHTML=`<div class="sg-df${SET?' sg-dfsetup':''}">
  <div class="sg-dffc" hidden><span class="sg-dffci" aria-hidden="true">📄</span><div><small>연결한 양식</small><b class="sg-dffcn"></b><span class="sg-dffct">만들 때 확인한 자리대로 서명을 넣어요.</span></div><button type="button" class="lt-btn sg-dfchg">다른 양식 쓰기</button></div>
  <div class="sg-dfpick">
  <p class="sg-dfh">받은 서명을 <b>한글(HWPX)</b>·<b>PDF</b>·<b>엑셀(XLSX)</b> 양식에 넣어 새 파일로 저장해요. 파일은 이 기기 안에서만 다뤄요.</p>
  <div class="sg-dfm" role="radiogroup" aria-label="양식 종류">
   <label><input type="radio" name="dfm-${f.id}" value="roster" checked><span><b>명단형</b><small>한 장에 반 전체 표</small></span></label>
   <label><input type="radio" name="dfm-${f.id}" value="each"><span><b>개별형</b><small>학생마다 한 장(회신서 등)</small></span></label>
   <label${SET?' hidden':''}><input type="radio" name="dfm-${f.id}" value="free"><span><b>직접 놓기</b><small>서명을 골라 끌어서 네모로 자리 정하기</small></span></label></div>
  <div class="lt-row"><label class="lt-btn go sg-dffile">📂 양식 파일 고르기<input type="file" accept=".hwpx,.pdf,.xlsx,.hwp,.xls" hidden></label><span class="lt-msg sg-dfname" style="margin:0"></span></div>
  <details class="sg-dfhelp"><summary>양식은 이렇게 준비하면 잘 들어가요</summary><ul>
   <li><b>명단형</b>: 표 맨 윗줄에 '번호'(또는 '이름')와 '서명' 칸 이름이 있으면 저절로 찾아요. '보호자 이름', '동의 여부' 같은 칸도 찾아 채워요. 한 줄에 학생이 둘 이상인 표도 돼요.</li>
   <li>번호·이름 칸이 비어 있는 빈 명단이면 번호 차례대로 번호·이름·서명을 채워요(한글은 왼쪽 묶음을 위에서 아래로 다 채우고 다음 묶음으로).</li>
   <li><b>개별형</b>: 양식에 <code>{이름}</code> <code>{번호}</code> <code>{보호자}</code> <code>{고른것}</code> <code>{날짜}</code> <code>{서명}</code>을 써 두면 그 자리에 들어가요. <code>{서명}</code>이 없으면 '(서명)' 또는 '(인)' 자리에 서명을 넣어요. 표에서 '서명'·'이름' 칸 오른쪽이 비어 있으면 거기에 넣어요.</li>
   <li><b>칸 고르기</b>: '서명' 칸 없이 이름 줄 × 날짜 같은 칸만 있는 표(한글·엑셀·구글 시트)는 서명하는 분이 고른 칸에만 서명을 넣어요. PDF는 아직 안 돼요. '참석자' 줄처럼 위원장·교원위원 같은 자리 이름 아래가 빈칸인 표는, 고른 자리 아래 칸에 서명을 넣어요.</li>
   <li><b>엑셀</b>은 명단형만 돼요. 첫 줄 근처에 '번호'·'이름'·'서명' 칸 이름이 있으면 서명 칸에 그림을 넣어요(줄 높이가 너무 낮으면 조금 높여요). 옛 <b>.xls</b>는 엑셀에서 .xlsx로 저장해 주세요.</li>
   <li>한글 <b>.hwp</b> 파일은 읽을 수 없어요. 한글에서 [다른 이름으로 저장 → 파일 형식 HWPX]로 저장해 주세요.</li>
   <li>스캔한 PDF는 글자를 읽을 수 없어서, 미리 보기에서 서명 자리를 직접 눌러 정해요.</li></ul></details>
  </div>
  <p class="lt-msg sg-dfmsg" aria-live="polite"></p><div class="sg-dfbody"></div>
  <p class="sg-dfx">양식이 없나요? <button type="button" class="sg-dfxl">서명 그림이 든 엑셀 표로 저장</button></p></div>`;
 const $=s=>box.querySelector(s),msg=(t,bad)=>{const m=$('.sg-dfmsg');m.textContent=t||'';m.classList.toggle('bad',!!bad)};
 let fixOpen=false,gen=0,file=null,kind='',H=null,PD=null,set=null,act='sign',gi=0,spots=[],man=null;
 const mode=()=>box.querySelector('.sg-dfm input:checked').value;
 box.querySelectorAll('.sg-dfm input').forEach(r=>r.onchange=()=>{if(file)show()});
 /* 이미 연결한 양식이 있으면 고르기 칸을 접고 파일 카드만 */
 const fc=$('.sg-dffc');
 if((ctx.file||ctx.gsheet)&&!SET){fc.hidden=false;box.firstElementChild.classList.add('sg-dfhas');$('.sg-dffcn').textContent=ctx.gsheet?(ctx.gsheet.title||'구글 시트')+(ctx.gsheet.tab?' · '+ctx.gsheet.tab:''):ctx.file.name;
  if(ctx.gsheet){$('.sg-dffci').textContent='📊';$('.sg-dffct').textContent='만들 때 확인한 칸에 서명 그림을 넣어요.'}
  $('.sg-dfchg').onclick=()=>{box.firstElementChild.classList.remove('sg-dfhas');fc.hidden=true}}
 if(ctx.tpNote&&!SET){fc.hidden=true;$('.sg-dfpick').insertAdjacentHTML('afterbegin',`<p class="sg-dftp bad">${esc(ctx.tpNote)}</p>`)}
 $('.sg-dffile input').onchange=async e=>{gen++;const fl=e.target.files[0];e.target.value='';if(!fl)return;$('.sg-dfname').textContent=fl.name;$('.sg-dfbody').innerHTML='';H=PD=null;
  await openFile(fl)};
 async function openFile(fl){$('.sg-dfname').textContent=fl.name;$('.sg-dfbody').innerHTML='';H=PD=null;
  try{const nm=fl.name.toLowerCase();const buf=fl.buf||await fl.arrayBuffer();const u=new Uint8Array(buf.slice(0,8));
   if(/\.xls$/.test(nm)&&u[0]===0xD0)throw new Error('옛 엑셀 .xls 파일은 읽을 수 없어요. 엑셀에서 [다른 이름으로 저장 → Excel 통합 문서(.xlsx)]로 저장해 다시 골라 주세요.');
   if(/\.hwp$/.test(nm)||(u[0]===0xD0&&u[1]===0xCF))throw new Error('한글 .hwp 파일은 읽을 수 없어요. 한글에서 [다른 이름으로 저장 → 파일 형식: HWPX]로 저장해 다시 골라 주세요.');
   if(u[0]===0x25&&u[1]===0x50){msg('PDF를 읽는 중…');kind='pdf';PD=await Pdf.open(buf)}
   else if(u[0]===0x50&&u[1]===0x4B&&/\.xlsx$/.test(nm)){msg('엑셀 파일을 읽는 중…');kind='xlsx';H=await Xlsx.open(buf)}
   else if(u[0]===0x50&&u[1]===0x4B){msg('한글 파일을 읽는 중…');kind='hwpx';H=await Hwpx.open(buf)}
   else throw new Error('한글(HWPX)·PDF·엑셀(XLSX) 파일을 골라 주세요.');
   file=fl;msg('');set=ctx.set&&kind===ctx.kind?ctx.set:null;spots=[];man=null;show()}catch(err){file=null;msg(err.message,1)}}
 $('.sg-dfxl').onclick=async e=>{const b=e.target;b.disabled=true;const o=b.textContent;b.textContent='만드는 중…';
  try{save(await xlNew(f,ctx.by,ctx.extra,ctx.roster),fnSafe(f.t)+'_서명.xlsx');msg('엑셀 파일로 저장했어요. 서명 그림은 \'서명\' 칸 위에 놓여 있어요.')}catch(err){msg('만들지 못했어요: '+err.message,1)}finally{b.disabled=false;b.textContent=o}};
 if(ctx.gsheet){kind='gsheet';H=gsTable(ctx.gsheet);file={name:ctx.gsheet.title||'구글 시트'};$('.sg-dfname').textContent=file.name+(ctx.gsheet.tab?' · '+ctx.gsheet.tab:'');set=ctx.set&&ctx.kind==='gsheet'?ctx.set:null;box.querySelectorAll('.sg-dfm label')[1].hidden=true;setTimeout(show,0)}
 if(ctx.file){if(ctx.mode){const r=box.querySelector('.sg-dfm input[value="'+ctx.mode+'"]');if(r)r.checked=true}setTimeout(()=>openFile(ctx.file),0)}
 function show(){gen++;if(!ppl.length&&!SET&&kind!=='gsheet'){msg('아직 받은 서명이 없어요.',1);return}
  if(mode()==='free')return freePlace();
  if(kind==='gsheet')return hwRoster();
  if(kind==='xlsx'){if(mode()!=='roster'){body().innerHTML='<p class="lt-msg bad">엑셀 양식은 명단형만 넣을 수 있어요. 위에서 \'명단형\'을 골라 주세요.</p>';return}return hwRoster()}
  if(kind==='hwpx')return mode()==='roster'?hwRoster():hwEach();return mode()==='roster'?pdRoster():pdEach()}
 const body=()=>$('.sg-dfbody');
 const thumb=p=>p?`<img alt="" src="${p.img}">`:'';
 const outName=(sfx,ext)=>fnSafe(file.name.replace(/\.[^.]+$/,''))+'_'+sfx+'.'+ext;
 /* ── 한글 명단형 ── */
 function hwRoster(){if(!H.tables.length){body().innerHTML='<p class="lt-msg bad">이 문서에는 표가 없어요. 학생마다 한 장인 양식이면 위에서 \'개별형\'을 골라 주세요.</p>';return}
  if(!set){set=H.detect()||{ti:0,hr:0,head:0,groups:[{}]};set.auto=!!H.detect()}
  const T=H.tables[set.ti],{list,seq}=H.slots(set,ppl);if(ctx.onSet)ctx.onSet({kind,mode:'roster',set:JSON.parse(JSON.stringify(set)),list,seq,T});
  const nSign=list.reduce((a,s)=>a+(s.p?s.signs.length:0),0),rep=list.some(s=>s.signs.length>1);const placed=new Set(list.filter(s=>s.p).flatMap(s=>[s.p].concat(s.cp?[...s.cp.values()]:[]))),left=ppl.filter(p=>!placed.has(p)),empty=list.filter(s=>!s.p&&(s.nv!=null||s.nm||s.lab)),COL=set.groups.some(isCol),pkL=[...new Set((set.groups[0].pk||[]).map(c=>pkLab(T,set,c)))].join(', ');
  const inC=(v,c)=>v>=c.c&&v<c.c+c.cs;const roleAt=c=>{if(c.r<set.head||c.r>set.hr)return null;for(let k=0;k<set.groups.length;k++)for(const q in set.groups[k]){const v=set.groups[k][q];if(Array.isArray(v)?v.some(x=>inC(x,c)):inC(v,c))return{q,k}}return null};
  const slotOf=c=>list.find(s=>s.signs.includes(c));
  let rows='';for(let r=0;r<T.rows;r++){rows+='<tr>';T.cells.filter(c=>c.r===r).sort((a,b)=>a.c-b.c).forEach(c=>{const ro=roleAt(c),sl=slotOf(c);
    rows+=`<td rowspan="${c.rs}" colspan="${c.cs}" data-r="${c.r}" data-c="${c.c}" class="${ro?'h':''}${sl?' s':''}" ${ro?`style="--rc:${RC[ro.q]}"`:''}>${ro?`<i>${ROLE[ro.q]}${set.groups.length>1?' '+(ro.k+1):''}</i>`:''}${sl&&sl.p?thumb((sl.cp&&sl.cp.get(c))||sl.p)+(seq?`<em>${esc(sl.p.no+'번 '+sl.p.name)}</em>`:''):`<span>${esc(c.text.slice(0,24))}</span>${SET&&sl?'<em class="sg-dfs">✍ 서명</em>':''}`}</td>`});rows+='</tr>'}
  const tsel=H.tables.length>1?`<label class="lt-lab">표 고르기</label><select class="lt-in sg-dft">${H.tables.map((t,i)=>`<option value="${i}"${i===set.ti?' selected':''}>${t.name?esc(t.name):'표 '+(i+1)} (${t.rows}줄 × ${t.cols}칸) ${esc(t.cells.slice(0,3).map(c=>c.text).join(' · ').slice(0,30))}</option>`).join('')}</select>`:'';
  body().innerHTML=`${tsel}<p class="sg-dfst">${COL?`<b>${esc(pkL)}</b> 칸을 찾았어요. 서명하는 분이 <b>자기 자리를 고르면 그 아래 빈칸에</b> 서명이 들어가요.`:set.groups.some(g=>g.pk&&g.pk.length&&g.sign==null)?`이름 줄마다 <b>${esc(pkL)}</b> 칸을 찾았어요. 서명하는 분이 <b>고른 칸에만</b> 서명이 들어가요.`:set.groups.some(g=>g.sign!=null)?(set.auto?'칸 이름으로 서명 자리를 찾았어요.':'직접 정한 칸으로 넣어요.'):'<span class="bad">서명 칸을 찾지 못했어요. 아래 \'직접 바로잡기\'에서 칸 이름을 눌러 정해 주세요.</span>'}</p>

   <p class="sg-dfpv">미리 보기 <small>${SET?'✍ 표시한 칸에 서명이 들어가요':'저장하면 이 모양으로 들어가요'}</small></p>
   <div class="sg-dftw"><table class="sg-dftab">${rows}</table></div>
   ${list.length?`<div class="sg-dfstat"><span class="ok"><b>${nSign}</b>개 서명을 넣어요${list.some(s=>s.pk)?'':rep?' (한 줄의 여러 칸에 같은 서명)':''}</span><span><b>${list.length}</b>${COL?'칸':'줄'} 찾음</span>${empty.length?`<details><summary><b>${empty.length}</b>${COL?'칸':'줄'}은 비워 둬요</summary><p>아직 서명이 없어요: ${empty.map(s=>esc(s.nv!=null?s.nv+'번'+(s.nm?' '+s.nm:''):s.nm||s.lab||(s.name?s.name.text:''))).join(', ')}</p></details>`:''}${seq?'<span>빈 명단이라 번호 차례로 채워요</span>':''}</div>`:'<p class="sg-dfsum">서명 넣을 자리가 아직 없어요.</p>'}
   ${left.length&&list.length?`<p class="sg-dfsum bad">표에 자리가 없어 빠지는 서명: ${left.map(p=>esc((p.no!==''?p.no+'번 ':'')+p.name)).join(', ')}</p>`:''}
   <div class="lt-row"${SET?' hidden':''}><button type="button" class="lt-btn go sg-dfgo sg-dfbig"${list.some(s=>s.p)||kind==='gsheet'?'':' disabled'}>${kind==='gsheet'?'📊 이 구글 시트에 서명 넣기':`💾 서명 넣은 ${kind==='xlsx'?'엑셀':'한글'} 파일 저장`}</button></div>
   <details class="sg-dffix"${fixOpen||!list.length?' open':''}><summary>${SET?'✏️ 자리가 틀렸나요? 눌러서 고치기':'자리가 틀렸나요? 직접 바로잡기'}</summary><div class="sg-dfroles"><span>단추를 고른 뒤 표의 <b>칸 이름</b>(맨 윗줄)을 누르세요. 같은 사람의 서명을 다른 칸에도 넣으려면 '서명 반복 칸', 날짜처럼 서명하는 분이 골라서 서명하는 칸이면 '고를 칸'.</span>${Object.keys(ROLE).map(q=>`<button type="button" class="lt-btn${act===q?' on':''}" data-q="${q}" style="--rc:${RC[q]}">${ROLE[q]}${/칸$/.test(ROLE[q])?'':' 칸'}</button>`).join('')}<button type="button" class="lt-btn${act==='x'?' on':''}" data-q="x">칸 빼기</button>
    ${set.groups.length>1?set.groups.map((g,k)=>`<button type="button" class="lt-btn sg-dfg${k===gi?' on':''}" data-g="${k}">묶음 ${k+1}</button>`).join(''):''}<button type="button" class="lt-btn" data-add="1">＋ 묶음 더하기 (한 줄에 학생 여럿)</button></div></details>`;
  const ts=$('.sg-dft');if(ts)ts.onchange=()=>{set={ti:+ts.value,hr:0,head:0,groups:[{}]};gi=0;hwRoster()};
  box.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{act=b.dataset.q;fixOpen=true;hwRoster()});
  {const d=$('.sg-dffix');if(d)d.ontoggle=()=>{fixOpen=d.open}}
  box.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{gi=+b.dataset.g;hwRoster()});
  $('[data-add]').onclick=()=>{set.groups.push({});gi=set.groups.length-1;act='no';hwRoster()};
  $('.sg-dftab').onclick=e=>{const td=e.target.closest('td');if(!td)return;if(!fixOpen&&list.length){if(SET)$('.sg-dffix').open=true;return}let r=+td.dataset.r,c=+td.dataset.c,cell=T.cells.find(x=>x.r===r&&x.c===c);
   /* '고를 칸'으로 빈칸·(인) 칸을 누르면 그 위의 칸 이름(날짜)을 누른 것으로 */
   if(act==='pk'&&(!nz(cell.text)||isMark(cell.text))){for(let k=r-1;k>=0;k--){const up=tAt(T,k,c);if(up&&nz(up.text)&&!isMark(up.text)&&!nameLike(up.text)){r=up.r;c=up.c;cell=up;break}}}
   /* 이름 칸으로 사람 이름을 누르면 그 칸이 든 세로줄 전체(맨 윗줄 위치 유지) */
   if(act==='name'&&nameLike(cell.text)&&r>set.head){const top=tAt(T,set.head,c);if(top&&top.c===c){r=top.r;cell=top}}
   const inc=v=>v>=c&&v<c+cell.cs,drop=o=>{for(const q in o){if(Array.isArray(o[q])){o[q]=o[q].filter(v=>!inc(v));if(!o[q].length)delete o[q]}else if(inc(o[q]))delete o[q]}};
   if(act==='x'){set.groups.forEach(g=>drop(g))}
   else{if(r<set.head||r>set.hr){set.head=r;set.hr=r+cell.rs-1;set.groups=[{}];gi=0}const g=set.groups[gi]||(set.groups[gi]={});set.groups.forEach(drop);
    if(act==='sx'){g.sx=g.sx||[];if(!g.sx.includes(c)&&g.sign!==c)g.sx.push(c)}
    else if(act==='pk'){g.pk=g.pk||[];pkCols(T,cell).forEach(v=>{if(!g.pk.includes(v))g.pk.push(v)});g.pk.sort((a,b)=>a-b)}else g[act]=c;
    if(act==='sign'||act==='sx'||act==='pk'||act==='no'||act==='name'){/* 머리 줄이 여러 줄로 합쳐진 칸이면 그 아래부터 */set.hr=Math.max(set.hr,r+cell.rs-1)}}
   set.auto=false;hwRoster()};
  $('.sg-dfgo').onclick=async e=>{const b=e.target;b.disabled=true;const o=b.textContent;b.textContent='만드는 중…';
   if(kind==='gsheet'){try{const r=COL?await ctx.place(list.filter(s=>s.p).map(s=>({r:s.sign.r,c:s.sign.c,png:s.p.img}))):await ctx.toSheet(set,seq);msg('');$('.sg-dfst').innerHTML=`구글 시트에 서명 <b>${r.n}개</b>를 넣었어요. <a href="${esc(r.url)}" target="_blank" rel="noopener">시트 열어 보기</a>`}catch(err){msg(err.message,1)}finally{b.disabled=false;b.textContent=o}return}
   try{const h=await H.fresh();const n=h.fillRoster(set,ppl);save(await h.build(),outName('서명',kind));msg(`서명 ${n}개를 넣어 저장했어요. ${kind==='xlsx'?'엑셀':'한글'}에서 열어 자리와 크기를 꼭 확인해 주세요.`)}catch(err){msg('만들지 못했어요: '+err.message,1)}finally{b.disabled=false;b.textContent=o}}}
 /* ── 한글 개별형 ── */
 /* 설문: 받은 문항(f.qs)과 이 양식에서 찾은 문항을 이음. 학년·반은 이 기기에 기억 */
 const QS=f.qs||null,GBK='hj-sign-gb';let gb={};try{gb=JSON.parse(localStorage.getItem(GBK)||'null')||(n=>n&&n.grade?{gr:String(n.grade),cl:String(n.cls||'')}:{})((JSON.parse(localStorage.getItem('hj-class-v1')||'{}')||{}).neis)}catch(e){}
 const valsOf=p=>Object.assign({name:p.name,who:p.who,no:p.no===''?'':String(p.no)},{gr:gb.gr||'',cl:gb.cl||''},window.SGQ.gbOf(p.ch,QS));
 const gbUI=has=>!SET&&has?`<div class="sq-gb"><span>양식의 (　)학년 (　)반에 넣을 것</span><input class="lt-in" data-gb="gr" inputmode="numeric" maxlength="2" value="${esc(gb.gr||'')}" aria-label="학년"> 학년 <input class="lt-in" data-gb="cl" maxlength="4" value="${esc(gb.cl||'')}" aria-label="반"> 반</div>`:'';
 const gbOn=fn=>box.querySelectorAll('[data-gb]').forEach(x=>x.oninput=()=>{gb[x.dataset.gb]=x.value.trim();try{localStorage.setItem(GBK,JSON.stringify(gb))}catch(e){}fn&&fn()});
 function hwEach(){const DQ=window.SGQ.detHwpx(H);const sr=QS?(ctx.set&&ctx.set.sr&&kind===ctx.kind&&file===ctx.file?ctx.set.sr:window.SGQ.matchMap(QS,DQ.qs).map(m=>[m.r,m.ro])):null;const noSpot=QS?QS.reduce((a,q,i)=>a+(q.t?0:q.o.filter((o,k)=>!sr[i]||sr[i][0]==null||sr[i][1][k]==null).length),0):0;
  const txt=H.secs.map(s=>H.plain(s)).join(' ');const has=k=>new RegExp('\\{\\s*'+k.split('').join('\\s*')+'\\s*\\}').test(txt);
  const ph=['이름','번호','보호자','고른것','날짜','서명'].filter(has);const mk=/\(\s*서명\s*\)/.test(txt)?'(서명)':/\(\s*인\s*\)/.test(txt)?'(인)':'';
  const lab=H.tables.some(T=>T.cells.some(c=>role(c.text)==='sign'&&(n=>n&&n.r===c.r&&!nz(n.text))(H.at(T,c.r,c.c+c.cs))));
  const where=[ph.includes('서명')?'{서명} 자리':mk?`'${mk}' 자리`:'',lab?'표의 \'서명\' 칸 오른쪽 빈칸':''].filter(Boolean).join('와 ');
  const cnt=(ph.includes('서명')?(txt.match(/\{\s*서\s*명\s*\}/g)||[]).length:mk==='(서명)'?(txt.match(/\(\s*서명\s*\)/g)||[]).length:mk?(txt.match(/\(\s*인\s*\)/g)||[]).length:0)
   +H.tables.reduce((a,T)=>a+T.cells.filter(c=>role(c.text)==='sign'&&(n=>n&&n.r===c.r&&!nz(n.text))(H.at(T,c.r,c.c+c.cs))).length,0);
  if(ctx.onSet)ctx.onSet({kind,mode:'each',k:cnt,ph,where,qs:DQ.qs.map(q=>({q:q.q,o:q.o,m:q.m,t:0,n:0,i:q.i}))});
  body().innerHTML=`<p class="sg-dfst">${where?`서명은 <b>${esc(where)}</b>에 들어가요(자리가 여러 곳이면 모두 같은 서명).`:'<span class="bad">서명 넣을 자리를 찾지 못했어요. 양식에 {서명} 또는 (서명)을 써 넣고 다시 골라 주세요.</span>'}
   ${ph.filter(x=>x!=='서명').length?`<br>바꿔 넣을 글: ${ph.filter(x=>x!=='서명').map(x=>'{'+x+'}').join(' ')}`:''}${QS?`<br>고른 보기에는 <b>V표</b>를 넣고, 학생·보호자 성명 칸도 채워요.${noSpot?` <span class="bad">이 양식에서 자리를 찾지 못한 보기가 ${noSpot}개 있어요. 그 보기의 답은 파일에 표시되지 않아요.</span>`:''}`:''}</p>${gbUI(QS&&/[(（]\s*[)）]\s*학\s*년/.test(txt))}
   ${SET?'':`<div class="sg-dfstat"><span class="ok"><b>${ppl.length}</b>명의 한글 파일을 만들어요</span><span>서명 자리 <b>${cnt}</b>곳</span><span>파일 이름: 번호_이름</span></div>`}
   <div class="lt-row"${SET?' hidden':''}><button type="button" class="lt-btn go sg-dfgo"${where?'':' disabled'}>💾 한 사람씩 한글 파일 저장 (zip으로 묶음)</button></div>`;
  gbOn();$('.sg-dfgo').onclick=async e=>{const b=e.target;b.disabled=true;const o=b.textContent;
   try{const z=new JSZip();let k=0;for(const p of ppl){b.textContent=`만드는 중… ${++k}/${ppl.length}`;const h=H.fresh();h.fillOne(p,QS?{ans:window.SGQ.picks(p.ch,QS),sr,vals:valsOf(p)}:null);z.file(`${p.no!==''?pad2(p.no)+'번_':''}${fnSafe(p.name)||'이름없음'}.hwpx`,await h.build())}
    save(await z.generateAsync({type:'blob'}),outName('학생별','zip'));msg(`${ppl.length}명의 파일을 만들었어요. 한글에서 한두 개 열어 자리와 크기를 확인해 주세요.`)}catch(err){msg('만들지 못했어요: '+err.message,1)}finally{b.disabled=false;b.textContent=o}}}
 /* ── PDF 공통 미리 보기 ── */
 async function pdView(spotsFn,onClick){const me=gen;const W=Math.min(760,body().clientWidth-4||700);const wrap=$('.sg-dfpages');wrap.innerHTML='';
  for(let i=0;i<PD.pages.length;i++){if(gen!==me)return;const d=document.createElement('div');d.className='sg-dfpg';d.innerHTML=`<canvas></canvas><div class="ov"></div><span class="pn">${i+1}쪽</span>`;wrap.appendChild(d);d.dataset.i=i;
   const sc=await PD.render(i,d.querySelector('canvas'),W);if(gen!==me)return;d.dataset.sc=sc;
   d.querySelector('.ov').onclick=e=>{if(!onClick)return;const r=e.currentTarget.getBoundingClientRect();const x=(e.clientX-r.left)/sc,y=PD.pages[i].vp.height-(e.clientY-r.top)/sc;
    const vb=PD.pages[i].pg.view;onClick({pi:i,x:x+vb[0],y:y+vb[1]})}}
  drawSpots(spotsFn())}
 let deco=()=>'';
 function drawSpots(S){if(!PD)return;box.querySelectorAll('.sg-dfpg').forEach(d=>{if(!d.dataset.sc)return;const i=+d.dataset.i,sc=+d.dataset.sc,P=PD.pages[i],vb=P.pg.view;const ov=d.querySelector('.ov');
  ov.innerHTML=S.filter(s=>s.pi===i).map((s,k)=>{const W=s.w*sc,Hh=s.h*sc,L=(s.x-vb[0])*sc-W/2,T=(P.vp.height-(s.y-vb[1]))*sc-Hh/2;
   if(SET)return `<div class="sp set" style="left:${L}px;top:${T}px;width:${W}px;height:${Hh}px" data-k="${S.indexOf(s)}"><b>✍</b><i>${s.no!=null?s.no+'번':''}</i></div>`;
   return `<div class="sp${s.p?'':' no'}" style="left:${L}px;top:${T}px;width:${W}px;height:${Hh}px" data-k="${S.indexOf(s)}">${s.p?`<img alt="" src="${s.p.img}">`:'<b>×</b>'}<i>${s.p?esc((s.p.no!==''?s.p.no+'번 ':'')+s.p.name):(s.no!=null?s.no+'번 없음':'')}</i></div>`}).join('')+deco(i,sc,P,vb)})}
 /* ── 직접 놓기: 서명 하나를 골라 끌어서 네모(표는 칸 묶음)를 만들면 그 자리에, 여러 번 ── */
 function freePlace(){const my=gen;if(!ppl.length){body().innerHTML='<p class="lt-msg bad">아직 받은 서명이 없어요.</p>';return}
  let sel=0,ti=0;const places=[];if(!PD){const d=set||H.detect();if(d&&H.tables[d.ti])ti=d.ti}const lab=p=>(p.no!==''?p.no+'번 ':'')+p.name;
  const tbl=!PD;
  body().innerHTML=`<p class="sg-dfst">① 아래에서 넣을 서명을 고르고 ② ${tbl?'표에서 칸을 누르거나 여러 칸을 끌어 고르면':'미리 보기에서 끌어서 네모를 그리면'} 그 자리에 서명이 들어가요. 서명을 바꿔 가며 몇 번이든 놓을 수 있고, 놓은 서명을 다시 누르면 빠져요.</p>
   <div class="sg-fpal" role="listbox" aria-label="넣을 서명">${ppl.map((p,i)=>`<button type="button" class="sg-fp${i?'':' on'}" data-i="${i}" role="option"><img alt="" src="${p.img}"><span>${esc(lab(p))}</span></button>`).join('')}</div>
   ${tbl&&H.tables.length>1?`<label class="lt-lab">표 고르기</label><select class="lt-in sg-dft">${H.tables.map((t,i)=>`<option value="${i}"${i===ti?' selected':''}>${t.name?esc(t.name):'표 '+(i+1)} (${t.rows}줄 × ${t.cols}칸) ${esc(t.cells.slice(0,3).map(c=>c.text).join(' · ').slice(0,30))}</option>`).join('')}</select>`:''}
   <p class="sg-dfsum"></p>
   <div class="lt-row"><button type="button" class="lt-btn go sg-dfgo" disabled>${kind==='gsheet'?'📊 이 구글 시트에 서명 넣기':`💾 서명 넣은 ${{pdf:'PDF',xlsx:'엑셀',hwpx:'한글'}[kind]} 파일 저장`}</button><button type="button" class="lt-btn sg-fclr">놓은 서명 모두 지우기</button></div>
   ${tbl?'<div class="sg-dftw sg-ftw"><table class="sg-dftab"></table></div>':'<div class="sg-dfpages sg-fpages"></div>'}`;
  box.querySelectorAll('.sg-fp').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;box.querySelectorAll('.sg-fp').forEach(x=>x.classList.toggle('on',x===b))});
  const sum=()=>{$('.sg-dfsum').innerHTML=places.length?`놓은 서명 <b>${places.length}개</b> (${[...new Set(places.map(x=>lab(x.p)))].map(esc).join(', ')})`:'아직 놓은 서명이 없어요.';$('.sg-dfgo').disabled=!places.length};
  $('.sg-fclr').onclick=()=>{places.length=0;redraw()};
  let redraw;
  if(tbl){const ts=$('.sg-dft');if(ts)ts.onchange=()=>{ti=+ts.value;redraw()};
   redraw=()=>{const T=H.tables[ti];let rows='';for(let r=0;r<T.rows;r++){rows+='<tr>';T.cells.filter(c=>c.r===r).sort((a,b)=>a.c-b.c).forEach(c=>{const pl=places.find(x=>x.ti===ti&&x.r===c.r&&x.c===c.c);
     rows+=`<td rowspan="${c.rs}" colspan="${c.cs}" data-r="${c.r}" data-c="${c.c}" class="${pl?'s':''}">${pl?thumb(pl.p)+`<em>${esc(lab(pl.p))}</em>`:`<span>${esc(c.text.slice(0,24))}</span>`}</td>`});rows+='</tr>'}
    $('.sg-dftab').innerHTML=rows;sum()};
   const tb=$('.sg-dftab');let st=null;const tdAt=e=>{const el=document.elementFromPoint(e.clientX,e.clientY);return el&&el.closest?el.closest('.sg-ftw td'):null};
   const mark=(a,b)=>{const r0=Math.min(+a.dataset.r,+b.dataset.r),r1=Math.max(+a.dataset.r,+b.dataset.r),c0=Math.min(+a.dataset.c,+b.dataset.c),c1=Math.max(+a.dataset.c,+b.dataset.c);
    tb.querySelectorAll('td').forEach(td=>{const r=+td.dataset.r,c=+td.dataset.c;td.classList.toggle('drag',r>=r0&&r<=r1&&c>=c0&&c<=c1)});return{r0,r1,c0,c1}};
   tb.onpointerdown=e=>{const td=e.target.closest('td');if(!td)return;e.preventDefault();st={a:td,b:td};mark(td,td)};
   tb.onpointermove=e=>{if(!st)return;const td=tdAt(e);if(td){st.b=td;mark(st.a,td)}};
   const up=e=>{if(!st)return;const {a,b}=st;st=null;const R=mark(a,b);tb.querySelectorAll('td.drag').forEach(x=>x.classList.remove('drag'));
    if(a===b){const r=+a.dataset.r,c=+a.dataset.c,k=places.findIndex(x=>x.ti===ti&&x.r===r&&x.c===c);if(k>=0){places.splice(k,1);return redraw()}}
    H.tables[ti].cells.forEach(c=>{if(c.r<R.r0||c.r>R.r1||c.c<R.c0||c.c>R.c1)return;const k=places.findIndex(x=>x.ti===ti&&x.r===c.r&&x.c===c.c);if(k>=0)places.splice(k,1);places.push({ti,r:c.r,c:c.c,p:ppl[sel]})});redraw()};
   tb.onpointerup=up;tb.onpointerleave=e=>{if(st&&e.buttons===0)up(e)};redraw()}
  else{redraw=()=>{drawSpots(places);sum()};
   pdView(()=>places,null).then(()=>{if(my!==gen)return;box.querySelectorAll('.sg-dfpg').forEach(d=>{const i=+d.dataset.i,sc=+d.dataset.sc,ov=d.querySelector('.ov'),P=PD.pages[i],vb=P.pg.view;let a=null,rb=null;
     const pt=e=>{const r=ov.getBoundingClientRect();return{px:e.clientX-r.left,py:e.clientY-r.top}};
     ov.onpointerdown=e=>{const sp=e.target.closest('.sp');if(sp){e.preventDefault();places.splice(+sp.dataset.k,1);redraw();return}
      e.preventDefault();ov.setPointerCapture(e.pointerId);a=pt(e);rb=document.createElement('div');rb.className='sg-frb';ov.appendChild(rb)};
     ov.onpointermove=e=>{if(!a)return;const b=pt(e);Object.assign(rb.style,{left:Math.min(a.px,b.px)+'px',top:Math.min(a.py,b.py)+'px',width:Math.abs(b.px-a.px)+'px',height:Math.abs(b.py-a.py)+'px'})};
     ov.onpointerup=e=>{if(!a)return;const b=pt(e);rb.remove();let w=Math.abs(b.px-a.px)/sc,h=Math.abs(b.py-a.py)/sc;const cx=(a.px+b.px)/2/sc,cy=(a.py+b.py)/2/sc;a=null;
      if(w<8||h<5){w=40*PT;h=13*PT}
      places.push({pi:i,x:cx+vb[0],y:P.vp.height-cy+vb[1],w,h,p:ppl[sel]});redraw()}});redraw()});sum()}
  $('.sg-dfgo').onclick=async e=>{const b=e.target;b.disabled=true;const o=b.textContent;b.textContent='만드는 중…';
   try{if(kind==='gsheet'){const r=await ctx.place(places.map(x=>({r:x.r,c:x.c,png:x.p.img})));$('.sg-dfst').innerHTML=`구글 시트에 서명 <b>${r.n}개</b>를 넣었어요. <a href="${esc(r.url)}" target="_blank" rel="noopener">시트 열어 보기</a>`;return}
    if(kind==='pdf'){await loadLib(LIB.pl,()=>!!window.PDFLib);const d=await PD.stamp(places.map(x=>Object.assign({},x,{img:x.p.img})));save(new Blob([await d.save()],{type:'application/pdf'}),outName('서명','pdf'))}
    else{const h=await H.fresh();places.forEach(x=>{const T=h.tables[x.ti];h.cur=T;const c=tAt(T,x.r,x.c);if(c)h.signCell(c,b64u8(x.p.img))});save(await h.build(),outName('서명',kind))}
    msg(`서명 ${places.length}개를 넣어 저장했어요. 파일을 열어 자리와 크기를 꼭 확인해 주세요.`)}catch(err){msg('만들지 못했어요: '+err.message,1)}finally{b.disabled=false;b.textContent=o}}}
 /* ── PDF 명단형 ── */
 function pdRoster(){const my=gen,auto=PD.detect();
  body().innerHTML=`<p class="sg-dfst"></p>
   <div class="sg-dfroles"><span>찾지 못하거나 틀리면 직접 정해요:</span><button type="button" class="lt-btn" data-m="col">＋ 서명 줄 직접 정하기</button><button type="button" class="lt-btn" data-m="clear">직접 정한 줄 지우기</button>
    <label class="sg-dfsz">서명 크기 <input type="range" min="60" max="160" value="100" class="sg-dfr"></label></div>
   <div class="sg-dfman" hidden></div><p class="sg-dfsum"></p>
   <div class="lt-row"${SET?' hidden':''}><button type="button" class="lt-btn go sg-dfgo">💾 서명 넣은 PDF 저장</button></div><div class="sg-dfpages"></div>`;
  const cols=kind==='pdf'&&ctx.set&&ctx.set.cols?JSON.parse(JSON.stringify(ctx.set.cols)):[];let pick=null;
  const all_=()=>{const S=[];const k=+$('.sg-dfr').value/100;const src=cols.length?[]:auto.map(s=>Object.assign({},s));
   cols.forEach(c=>{if(!c.b)return;const n=Math.max(1,c.n);for(let j=0;j<n;j++){const t=n>1?j/(n-1):0;S.push({pi:c.a.pi,no:c.start+j,x:c.a.x+(c.b.x-c.a.x)*t,y:c.a.y+(c.b.y-c.a.y)*t,h:c.h,w:c.w})}});
   const L=src.concat(S);L.forEach(s=>{s.h*=k;s.w*=k;s.p=ppl.find(p=>p.no!==''&&+p.no===s.no)||null});return L};
  const refresh=()=>{if(my!==gen)return;spots=all_();const used=new Set(spots.filter(s=>s.p).map(s=>s.p)),left=ppl.filter(p=>!used.has(p));
   $('.sg-dfst').innerHTML=cols.length?'직접 정한 서명 줄로 넣어요.':auto.length?`'번호'와 '서명' 칸 이름으로 자리 <b>${auto.length}곳</b>을 찾았어요. 아래 미리 보기를 확인해 주세요.`:'<span class="bad">서명 자리를 찾지 못했어요. \'서명 줄 직접 정하기\'로 정해 주세요.</span>';
   $('.sg-dfsum').innerHTML=`넣을 서명 <b>${spots.filter(s=>s.p).length}개</b>${left.length&&spots.length?` · <span class="bad">자리가 없어 빠지는 서명: ${left.map(p=>esc((p.no!==''?p.no+'번 ':'')+p.name)).join(', ')}</span>`:''}`;
   $('.sg-dfgo').disabled=!spots.some(s=>s.p);drawSpots(spots);if(ctx.onSet)ctx.onSet({kind,mode:'roster',spots,set:{cols:cols.filter(c=>c.b).map(c=>({a:c.a,b:c.b,start:c.start,n:c.n,h:c.h,w:c.w}))}})};
  const manUI=()=>{const m=$('.sg-dfman');if(!pick){m.hidden=true;return}m.hidden=false;
   m.innerHTML=`<b>${pick.a?'2. 같은 줄의 마지막 학생 서명 자리를 누르세요':'1. 미리 보기에서 첫 학생의 서명 자리 가운데를 누르세요'}</b>
    <label>첫 번호 <input class="lt-in" type="number" min="1" max="99" value="${pick.start}" data-k="start"></label><small>같은 학생의 서명을 다른 칸에도 넣으려면 첫 번호를 앞 줄과 같게 하세요.</small><label>이 줄 학생 수 <input class="lt-in" type="number" min="1" max="60" value="${pick.n}" data-k="n"></label><button type="button" class="lt-btn" data-m="cancel">그만두기</button>`;
   m.querySelectorAll('input').forEach(i=>i.oninput=()=>{pick[i.dataset.k]=Math.max(1,+i.value||1);if(pick.b)refresh()});m.querySelector('[data-m=cancel]').onclick=()=>{if(pick&&!pick.b)cols.pop();pick=null;manUI();refresh()}};
  box.querySelector('[data-m=col]').onclick=()=>{const last=cols[cols.length-1];pick={start:last&&last.b?last.start+last.n:1,n:ppl.filter(p=>p.no!=='').length||1,h:9*PT,w:40*PT};cols.push(pick);manUI();msg('미리 보기에서 첫 학생의 서명 자리를 눌러 주세요.')};
  box.querySelector('[data-m=clear]').onclick=()=>{cols.length=0;pick=null;manUI();refresh()};
  $('.sg-dfr').oninput=refresh;
  pdView(()=>spots,pt=>{if(!pick)return;if(!pick.a){pick.a=pt;manUI();msg('이번에는 같은 줄 마지막 학생의 서명 자리를 눌러 주세요(한 명뿐이면 같은 곳을 한 번 더).')}else{pick.b=pt.pi===pick.a.pi?pt:{pi:pick.a.pi,x:pt.x,y:pt.y};
    const gap=pick.n>1?Math.abs(pick.a.y-pick.b.y)/(pick.n-1):12*PT;pick.h=Math.max(5*PT,Math.min(gap*.8,14*PT));pick=null;manUI();msg('');refresh()}}).then(refresh);
  refresh();
  $('.sg-dfgo').onclick=async e=>{const b=e.target;b.disabled=true;const o=b.textContent;b.textContent='만드는 중…';
   try{await loadLib(LIB.pl,()=>!!window.PDFLib);const d=await PD.stamp(spots.filter(s=>s.p).map(s=>Object.assign({},s,{img:s.p.img})));save(new Blob([await d.save()],{type:'application/pdf'}),outName('서명','pdf'));msg('저장했어요. PDF를 열어 자리와 크기를 확인해 주세요.')}catch(err){msg('만들지 못했어요: '+err.message,1)}finally{b.disabled=false;b.textContent=o}}}
 /* ── PDF 개별형 ── */
 function pdEach(){const my=gen,auto=PD.markers(),SQ=window.SGQ,same=kind==='pdf'&&ctx.set&&ctx.set.marks&&(SET||file===ctx.file),det=SET||(QS&&!same)?SQ.detPdf(PD):null;
  /* 보호자 이름이 서명과 겹치지 않게 서명 너비를 줄임 */
  if(det)auto.forEach(s=>{const w=det.tx.find(t=>t[0]==='who'&&t[1]===s.pi&&Math.abs(t[3]-s.y)<6&&t[2]<s.x);if(w)s.w=Math.max(16*PT,Math.min(s.w,2*(s.x-w[2]-w[5]*3.4)))});
  let marks=(same?ctx.set.marks:auto).map(s=>Object.assign({},s));
  const qs=QS||(SET?det.qs:[]);let sv=same&&ctx.set.sv?ctx.set.sv.map(x=>x.slice()):det?(QS?SQ.remap(det.sv,SQ.matchMap(QS,det.qs)):det.sv):[],tx=(same&&ctx.set.tx?ctx.set.tx:det?det.tx:[]).map(x=>x.slice()),tool='sign';
  const TN={name:'학생 이름',who:'보호자 이름',no:'번호',gr:'학년',cl:'반'},hasQ=qs.length>0;
  const tools=()=>hasQ?[['sign','✍ 서명',marks.length]].concat(qs.flatMap((q,i)=>q.t?[]:q.o.map((o,k)=>['o'+i+'_'+k,(i+1)+'번 '+o,sv.some(x=>x[0]===i&&x[1]===k)?1:0])),Object.keys(TN).map(k=>['t'+k,TN[k],tx.some(x=>x[0]===k)?1:0])):[];
  const palUI=()=>{const d=$('.sq-pal');if(!d)return;d.innerHTML=tools().map(([k,l,n])=>`<button type="button" class="lt-btn${tool===k?' on':''}${n?'':' none'}" data-tool="${k}" aria-pressed="${tool===k}">${esc(l)}${n?'':' <small>자리 없음</small>'}</button>`).join('');d.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{tool=b.dataset.tool;palUI()})};
  body().innerHTML=`<p class="sg-dfst"></p>
   <div class="sg-dfroles">${hasQ?'':'<span>미리 보기를 누르면 서명 자리가 더해지고, 자리를 다시 누르면 빠져요.</span>'}<button type="button" class="lt-btn" data-m="clear">${hasQ?'서명':''} 자리 모두 지우기</button>
    <label class="sg-dfsz">서명 크기 <input type="range" min="60" max="160" value="100" class="sg-dfr"></label><label class="lt-opts" style="margin:0"><input type="checkbox" class="sg-dflb"> 서명 아래에 '번호 이름' 작게 쓰기</label></div>${hasQ?`<details class="sg-dffix sq-fix"${SET?'':''}><summary>✏️ 자리가 틀렸나요? 눌러서 고치기</summary><p>① 넣을 것을 고르고 ② 미리 보기에서 넣을 곳을 누르세요. 놓인 표시를 누르면 빠져요.</p><div class="sq-pal"></div></details>`:''}${gbUI(hasQ&&tx.some(t=>t[0]==='gr'||t[0]==='cl'))}
   <p class="sg-dfsum"${SET?' hidden':''}>서명한 <b>${ppl.length}명</b>마다 양식을 한 부씩 만들어요.</p>
   <div class="lt-row"${SET?' hidden':''}><button type="button" class="lt-btn go sg-dfgo">💾 한 파일로 저장 (PDF)</button><button type="button" class="lt-btn sg-dfzip">학생별 파일로 저장 (zip)</button></div><div class="sg-dfpages"></div>`;
  const ex=ppl[0]||null;const cur=()=>{const k=+$('.sg-dfr').value/100;return marks.map(s=>Object.assign({},s,{h:s.h*k,w:s.w*k,p:ex}))};
  const vtOf=p=>{const pk=SQ.picks(p.ch,qs),v=valsOf(p);return[sv.filter(x=>pk[x[0]]&&pk[x[0]].some(a=>a.k===x[1])).map(x=>({pi:x[2],x:x[3],y:x[4]})),tx.map(t=>({pi:t[1],x:t[2],y:t[3],w:t[4],h:t[5],par:t[6],s:v[t[0]]||''}))]};
  deco=(i,sc,P,vb)=>{if(!hasQ||my!==gen||mode()!=='each')return'';const L=x=>(x-vb[0])*sc,T=y=>(P.vp.height-(y-vb[1]))*sc;
   if(SET||$('.sq-fix')&&$('.sq-fix').open)return sv.map((x,k)=>x[2]===i?`<button type="button" class="sqv" data-s="${k}" style="left:${L(x[3])}px;top:${T(x[4])}px" title="${esc((x[0]+1)+'번 '+((qs[x[0]]||{o:[]}).o[x[1]]||''))}">V</button>`:'').join('')+tx.map((t,k)=>t[1]===i?`<button type="button" class="sqt${t[6]?' c':''}" data-x="${k}" style="left:${L(t[2])}px;top:${T(t[3])}px">${TN[t[0]]}</button>`:'').join('');
   if(!ex)return'';const [V,X]=vtOf(ex);return V.filter(v=>v.pi===i).map(v=>`<b class="sqk" style="left:${L(v.x)}px;top:${T(v.y)}px"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4 10l4 6 8-13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></b>`).join('')+X.filter(t=>t.pi===i&&t.s).map(t=>`<span class="sqs${t.par?' c':''}" style="left:${L(t.x)}px;top:${T(t.y)}px;font-size:${t.h*sc}px">${esc(t.s)}</span>`).join('')};
  const refresh=()=>{if(my!==gen)return;spots=cur();palUI();$('.sg-dfst').innerHTML=marks.length?`서명 자리 <b>${marks.length}곳</b>${auto.length&&marks.length===auto.length?'(양식의 (서명)·(인) 자리)':''}${ex?`. 미리 보기는 ${esc((ex.no!==''?ex.no+'번 ':'')+ex.name)}의 서명이에요.`:hasQ?`, 고른 보기에 V표를 넣을 자리 <b>${sv.length}곳</b>을 찾았어요. 아래 미리 보기의 파란 표시를 확인해 주세요.`:'. 미리 보기를 누르면 자리가 더해지고, 자리를 다시 누르면 빠져요.'}`:'<span class="bad">서명 자리를 찾지 못했어요. 미리 보기에서 서명 넣을 곳을 눌러 주세요.</span>';
   box.querySelectorAll('.sg-dfgo,.sg-dfzip').forEach(b=>b.disabled=!marks.length);drawSpots(spots);if(ctx.onSet)ctx.onSet({kind,mode:'each',k:marks.length,qs:SET?qs:undefined,set:Object.assign({marks:marks.map(m=>({pi:m.pi,x:Math.round(m.x*10)/10,y:Math.round(m.y*10)/10,h:Math.round(m.h*10)/10,w:Math.round(m.w*10)/10}))},hasQ?{sv,tx}:{})})};
  box.querySelector('[data-m=clear]').onclick=()=>{marks=[];refresh()};gbOn(refresh);{const d=$('.sq-fix');if(d)d.ontoggle=()=>{tool='sign';refresh()}}$('.sg-dfr').oninput=refresh;
  const r1=v=>Math.round(v*10)/10;
  pdView(()=>spots,pt=>{if(hasQ&&!$('.sq-fix').open){if(SET)$('.sq-fix').open=true;return}
   if(tool[0]==='o'){const [i,k]=tool.slice(1).split('_').map(Number);sv=sv.filter(x=>!(x[0]===i&&x[1]===k));sv.push([i,k,pt.pi,r1(pt.x),r1(pt.y)])}
   else if(tool[0]==='t'){const k=tool.slice(1),o=tx.find(x=>x[0]===k);tx=tx.filter(x=>x[0]!==k);const c=k==='gr'||k==='cl'||k==='no'?1:0;tx.push([k,pt.pi,r1(pt.x),r1(pt.y),o?o[4]:c?30:90,o?o[5]:11,c])}
   else marks.push({pi:pt.pi,x:pt.x,y:pt.y,h:13*PT,w:45*PT});refresh()}).then(()=>{if(my!==gen)return;refresh();$('.sg-dfpages').addEventListener('click',e=>{const q=e.target.closest('.sqv,.sqt');if(q){e.stopPropagation();if(!$('.sq-fix').open)$('.sq-fix').open=true;else{q.dataset.s!=null?sv.splice(+q.dataset.s,1):tx.splice(+q.dataset.x,1);refresh()}return}
   const sp=e.target.closest('.sp');if(!sp)return;e.stopPropagation();if(hasQ&&!$('.sq-fix').open){$('.sq-fix').open=true;return}marks.splice(+sp.dataset.k,1);refresh()},true)});
  refresh();
  const one=async(p,doc)=>{const lb=$('.sg-dflb').checked;const d=await PD.stamp(cur().map(s=>Object.assign({},s,{img:p.img,label:lb?(p.no!==''?p.no+'번 ':'')+p.name:''})),doc);return hasQ?PD.marks(d,...vtOf(p)):d};
  $('.sg-dfgo').onclick=async e=>{const b=e.target;b.disabled=true;const o=b.textContent;
   try{await loadLib(LIB.pl,()=>!!window.PDFLib);const {PDFDocument}=PDFLib;const out=await PDFDocument.create();let k=0;
    for(const p of ppl){b.textContent=`만드는 중… ${++k}/${ppl.length}`;const d=await one(p);const pg=await out.copyPages(d,d.getPageIndices());pg.forEach(x=>out.addPage(x))}
    save(new Blob([await out.save()],{type:'application/pdf'}),outName('학생별_모음','pdf'));msg(`${ppl.length}명 × ${PD.pages.length}쪽을 한 파일로 저장했어요.`)}catch(err){msg('만들지 못했어요: '+err.message,1)}finally{b.disabled=false;b.textContent=o}};
  $('.sg-dfzip').onclick=async e=>{const b=e.target;b.disabled=true;const o=b.textContent;
   try{await loadLib(LIB.pl,()=>!!window.PDFLib);await loadLib(LIB.zip,()=>!!window.JSZip);const z=new JSZip();let k=0;
    for(const p of ppl){b.textContent=`만드는 중… ${++k}/${ppl.length}`;const d=await one(p);z.file(`${p.no!==''?pad2(p.no)+'번_':''}${fnSafe(p.name)||'이름없음'}.pdf`,await d.save())}
    save(await z.generateAsync({type:'blob'}),outName('학생별','zip'));msg(`${ppl.length}명의 파일을 만들었어요.`)}catch(err){msg('만들지 못했어요: '+err.message,1)}finally{b.disabled=false;b.textContent=o}}}
}
window.SGD={mount,_t:{pText,spliceP,setCellText,gsT:gsTable,Hwpx,Pdf,Xlsx,role,people,tDetect,tSlots,tAt,pkLab,isCol,choicesIn,numOf,nz,loadLib,LIB,xlNew,save,fnSafe}};
})();
