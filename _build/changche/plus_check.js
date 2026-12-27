// node plus_check.js [g1-0-0 …]  — 그림 글·놀이 자료 점검.  --sheet 폴더 를 붙이면 그림 모아 보기 HTML도 만듦
const fs=require('fs'),path=require('path');for(const f of ['core','bg','props','props2','look'])require('./art/'+f+'.js');const C=globalThis.CCART;
const args=process.argv.slice(2);let sh=null;const k=args.indexOf('--sheet');if(k>=0){sh=args[k+1];args.splice(k,2)}
const sets=JSON.parse(fs.readFileSync(__dirname+'/data/sets.json','utf8')).sets;let bad=0,n=0;const ND=__dirname+'/new/',NEW={};
for(const f of fs.readdirSync(ND).filter(f=>/^g\d-\d-\d\.json$/.test(f))){const id=f.slice(0,-5);let x;try{x=JSON.parse(fs.readFileSync(ND+f,'utf8'))}catch(e){if(!args.length||args.includes(id)){console.log(id,'JSON 오류',e.message);bad++}continue}
 NEW[id]={id,lessons:x.lessons.map(L=>({fix:[],vid:(L.vid||[]).map(v=>v.art),ppt:(L.ppt||[]).map(v=>v.art),ws:((L.ws||[]).find(w=>w.k==='scene')||{}).art,play:L.play}))};sets.push(x);if(!args.length||args.includes(id))bad+=require('./new_check.js')(x,id)}
const {PROP,WHO}=C;
for(const s of sets){const id=s.id.replace('-hjb1','');if(args.length&&!args.includes(id))continue;const fp=__dirname+'/plus/'+id+'.json';
 if(!NEW[id]&&!fs.existsSync(fp)){if(args.length){console.log(id,'파일 없음');bad++}continue}
 let P;try{P=NEW[id]||JSON.parse(fs.readFileSync(fp,'utf8'))}catch(e){console.log(id,'JSON 오류',e.message);bad++;continue}
 const er=(w,m)=>{bad++;console.log(`${id} ${w}: ${m}`)};const cells=[];
 const art=(w,x)=>{n++;if(typeof x!=='string'||!x){er(w,'그림 글 없음');return}const m=C.check(x);if(m)er(w,m+' ← '+x);else{cells.push([w,x]);const L=C.parse(x).slice(1).map(y=>C.item(y));if(!L.length)er(w,'항목이 없음');L.forEach(o=>{if(o.x<14||o.x>466)er(w,`화면 밖 x=${o.x}`)})}};
 const icon=(w,x)=>{const m=C.check('plain; '+x);if(m)er(w,m+' ← '+x)};
 if(!Array.isArray(P.lessons)||P.lessons.length!==s.lessons.length){er('lessons','차시 수가 다름');continue}
 s.lessons.forEach((L,i)=>{const Q=P.lessons[i],W=`L${i}`;if(!Q){er(W,'없음');return}
  (Q.fix||[]).forEach((f,j)=>{let o=L;const ks=String(f.p).split('.');for(const q of ks)o=o==null?o:o[q];{let z=L;for(const q of ks.slice(0,-1))z=z==null?z:z[q];if(typeof z==='string')er(`${W}.fix${j}`,'글자 속 경로 '+f.p)}if(o===undefined)er(`${W}.fix${j}`,'경로 없음 '+f.p);else if(typeof o!==typeof f.v&&!(typeof o==='string'))er(`${W}.fix${j}`,'종류가 다름');if(!f.why)er(`${W}.fix${j}`,'why 없음')});
  if((Q.vid||[]).length!==L.vid.length)er(W,`vid ${(Q.vid||[]).length} ≠ ${L.vid.length}`);(Q.vid||[]).forEach((x,j)=>art(`${W}.vid.${j}`,x));
  for(let j=1;j<(Q.vid||[]).length;j++)if(Q.vid[j]===Q.vid[j-1])er(`${W}.vid.${j}`,'앞 장면과 같은 그림');
  if((Q.ppt||[]).length!==L.ppt.length)er(W,`ppt ${(Q.ppt||[]).length} ≠ ${L.ppt.length}`);(Q.ppt||[]).forEach((x,j)=>art(`${W}.ppt.${j}`,x));
  const sc=L.ws.findIndex(q=>q.k==='scene');if(sc>=0)art(W+'.ws',Q.ws);
  const y=Q.play;if(!y){er(W,'play 없음');return}
  art(W+'.hero',y.hero);
  if(!y.find)er(W,'find 없음');else{art(W+'.find',y.find.art);if(!y.find.q)er(W,'find.q 없음');const c=C.parse(y.find.art||'').length-1;const sp=y.find.spots||[];if(sp.length<2||sp.length>4)er(W,'spots 2~4개');sp.forEach(a=>{if(!(a[0]>=1&&a[0]<=c))er(W+'.find',`항목 번호 ${a[0]} (1~${c})`);if(!a[1]||!a[2])er(W+'.find','이름·설명 없음')});if(new Set(sp.map(a=>a[0])).size!==sp.length)er(W+'.find','항목 번호 겹침')}
  if((y.story||[]).length<2)er(W,'story 2~3개');(y.story||[]).forEach((a,j)=>{art(`${W}.story${j}`,a.art);if(!a.q||!(a.ch&&a.ch.length>=2&&a.ch.length<=3))er(`${W}.story${j}`,'q·ch');else{if(a.ch.filter(c=>c[1]===1).length!==1)er(`${W}.story${j}`,'정답은 하나');a.ch.forEach((c,m)=>{if(!c[0]||!c[2])er(`${W}.story${j}.${m}`,'글·까닭');if(c[3])art(`${W}.story${j}.${m}`,c[3])})}});
  if(!!y.sort===!!y.order)er(W,'sort 또는 order 하나만');
  if(y.sort){if((y.sort.bins||[]).length<2||y.sort.bins.length>3)er(W,'bins');if(!y.sort.cards||y.sort.cards.length<4||y.sort.cards.length>8)er(W,'cards 4~8');(y.sort.cards||[]).forEach((c,m)=>{if(!(c[1]>=0&&c[1]<y.sort.bins.length))er(W+'.sort','칸 번호');icon(`${W}.sort${m}`,c[2]||'')});if(!y.sort.q)er(W,'sort.q')}
  if(y.order){if(!y.order.q||!y.order.steps||y.order.steps.length<3||y.order.steps.length>6)er(W,'order steps 3~6')}
  if(y.sim){const K=y.sim.k;if(!['cpr','aed','ext','wash','cross','call','evac','bag','plan','hold'].includes(K))er(W,'sim '+K);if(!y.sim.q)er(W,'sim.q');if(K==='bag'){if(!(y.sim.in||[]).length||!(y.sim.out||[]).length)er(W,'bag in/out');[...(y.sim.in||[]),...(y.sim.out||[])].forEach(a=>{icon(W+'.bag',a[0]);if(!a[1])er(W,'bag 이름')});y.sim.out.forEach(a=>{if(!a[2])er(W,'bag out 까닭')})}if(K==='hold'){art(W+'.hold',y.sim.art);if(!y.sim.btn||!y.sim.done||!y.sim.sec)er(W,'hold btn·sec·done')}if(K==='call'&&(!y.sim.no||!(y.sim.say||[]).length))er(W,'call no·say')}
  if((y.ox||[]).length<4)er(W,'ox 4개 이상');(y.ox||[]).forEach(a=>{if(!['○','✕'].includes(a[1])||!a[2])er(W+'.ox','답·까닭')});if(new Set((y.ox||[]).map(a=>a[1])).size<2)er(W+'.ox','○와 ✕가 모두 있어야 함');
  if((y.pledge||[]).length!==3)er(W,'pledge 3개');
 });
 if(sh){fs.mkdirSync(sh,{recursive:true});const e=C.h.esc;for(let i=0;i<s.lessons.length;i++){const cs=cells.filter(c=>c[0].startsWith('L'+i+'.'));const tx=w=>{const m=/vid\.(\d+)/.exec(w);return m?s.lessons[i].vid[m[1]].s:w.includes('.ppt.')?(s.lessons[i].ppt[+w.split('.')[2]].t||'표지'):''};fs.writeFileSync(`${sh}/${id}-L${i}.html`,`<meta charset=utf8><style>body{margin:6px;font:11px/1.25 sans-serif}h3{margin:2px}main{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}svg{width:100%;display:block}</style><h3>${id} L${i} ${e(s.lessons[i].t)}</h3><main>${cs.map(c=>`<div>${C.svg(c[1])}<b>${c[0].replace(/^L\d+\./,'')}</b> ${e(tx(c[0]))}</div>`).join('')}</main>`)}}
}
console.log(bad?`문제 ${bad}개`:`문제 없음 (그림 ${n}개)`);process.exit(bad?1:0);
