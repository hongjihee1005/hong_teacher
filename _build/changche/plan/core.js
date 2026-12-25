/* 연간 계획표(plan.js)와 수업 기록장(log/log.js)이 함께 쓰는 부분 — 영역·차시·저절로 짜기. 두 파일의 {CORE} 자리에 들어감 */
const P=window.PLAN,A=P.area,NAMES=Object.keys(A),YM=[3,4,5,6,7,8,9,10,11,12,1,2],MAIN=[3,4,5,6,7,9,10,11,12],KEY='hj-cc-plan-v1';
const sem=m=>m>=3&&m<=8?1:2,ix=m=>YM.indexOf(m),$=q=>document.querySelector(q),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nm=x=>x==='생명존중 및 자살예방'?'생명존중교육':x;
const SH={'생활안전':'생활안전','교통안전':'교통안전','폭력예방 및 신변보호':'신변보호','약물 및 사이버 중독예방':'약물·사이버','재난안전':'재난안전','직업안전':'직업안전','응급처치':'응급처치','생명존중 및 자살예방':'생명존중','감염병 교육':'감염병','학교폭력 예방교육':'학교폭력','인성교육':'인성','장애인식 개선교육':'장애인식','장애인권교육':'장애인권','학생 인권 교육':'학생 인권','다문화 이해교육':'다문화','통일교육':'통일','독도 교육':'독도'};
const COL={'안전':'light-dark(#A3432B,#F0A58F)','건강':'light-dark(#1F6B4C,#8FD0B0)','인성':'light-dark(#7A5A0C,#E6C46E)','인권':'light-dark(#6B45A0,#C6AEEA)','다문화·통일·독도':'light-dark(#24579E,#9FC0F5)'};
const WAY=g=>['창체','국어','수학',...(g<3?['통합']:['도덕','사회','과학','영어','음악','미술','체육',...(g>4?['실과']:[])]),'학교 행사','보건','상담','영양'];
const now=new Date(),Y0=now.getMonth()>=10?now.getFullYear()+1:now.getMonth()<2?now.getFullYear():now.getFullYear();
let D={g:3,v:'m',std:{},p:{}};try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&o.p)D={...D,...o};else{const g=+localStorage.getItem('hj-grade');if(g>=1&&g<=6)D.g=g}}catch(e){}
const U=[];let open=-1,fresh=new Set();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D));localStorage.setItem('hj-grade',String(D.g))}catch(e){}};
const need=s=>D.std[s]??A[s].n;
/* ---- 자료 ---- */
const LES=P.les,SETS=P.sets;/* id → {g,sub,l:[[제목,목표]],o:[[차시,달]…]} */
const setOf=(sub,g)=>Object.keys(SETS).find(i=>SETS[i].sub===sub&&SETS[i].g===g);
const info=x=>x.k?(()=>{const [i,n]=x.k.split('|'),s=SETS[i],l=s.l[n-1];return {t:l[0],goal:l[1],sub:s.sub,g:s.g,id:i,n:+n}})():{t:x.t,goal:'',sub:x.sub};
const hr=l=>l.reduce((a,x)=>a+(x.h||1),0);
/* ---- 저절로 짜기: 달이 정해진 차시를 먼저, 나머지는 가볍고 그 영역이 뜸한 달에 ---- */
const load=(it,m)=>hr(it.filter(x=>x.m===m));
function bestMonth(it,sub){const of=it.filter(x=>info(x).sub===sub),c=s=>of.filter(x=>sem(x.m)===s).length;
 const sc=m=>load(it,m)+of.filter(x=>x.m===m).length*6+(c(sem(m))>c(3-sem(m))?3:0);return MAIN.reduce((b,m)=>sc(m)<sc(b)?m:b,MAIN[0])}
function order(sub,g){const id=setOf(sub,g);if(!id)return [];const s=SETS[id],o=s.o.map(([n,m])=>({k:id+'|'+n,m}));s.l.forEach((_,i)=>{if(!s.o.some(q=>q[0]===i+1))o.push({k:id+'|'+(i+1)})});return o}
function make(g){const it=[];NAMES.forEach(s=>order(s,g).slice(0,need(s)).forEach(x=>{if(x.m)it.push({k:x.k,m:x.m})}));
 NAMES.forEach(s=>order(s,g).slice(0,need(s)).forEach(x=>{if(!x.m)it.push({k:x.k,m:bestMonth(it,s)})}));return {y:Y0,it}}
const cur=()=>D.p[D.g]||(D.p[D.g]=make(D.g));
const sorted=()=>cur().it.map((x,i)=>({x,i,n:info(x)})).sort((a,b)=>ix(a.x.m)-ix(b.x.m)||NAMES.indexOf(a.n.sub)-NAMES.indexOf(b.n.sub)||a.i-b.i);
const got=s=>hr(cur().it.filter(x=>info(x).sub===s));
const lack=()=>NAMES.map(s=>[s,need(s)-got(s)]).filter(x=>x[1]>0);
const left=(s,g)=>{const u=new Set(cur().it.map(x=>x.k));return order(s,g).filter(x=>!u.has(x.k))};
