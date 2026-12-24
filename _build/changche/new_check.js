// 새 묶음 new/<id>.json의 글 짜임 점검(그림·놀이는 plus_check.js가 봄)
// 생명존중(g?-1-3)의 외국 '친구 돕기' 출처 두 곳은 학생 학습지(ws)의 근거에 넣지 않음(본문에 조심스러운 말이 있어 교사 화면에만)
const fs=require('fs');const STD=new Set(fs.readFileSync(__dirname+'/data/std2022.txt','utf8').split('\n').map(l=>(/^\[(.+?)\]/.exec(l)||[])[1]));
const OLD=new Map();JSON.parse(fs.readFileSync(__dirname+'/data/sets.json','utf8')).sets.forEach(s=>s.lessons.forEach(l=>OLD.set(l.t,s.grade+'학년 '+s.sub)));
const N={'인성교육':11,'학교폭력 예방교육':5,'장애인식 개선교육':2,'장애인권교육':2,'학생 인권 교육':2,'감염병 교육':4,'생명존중 및 자살예방':6,'통일교육':5,'독도 교육':2,'다문화 이해교육':2};
module.exports=(s,id)=>{let bad=0;const er=(w,m)=>{bad++;console.log(`${id} ${w}: ${m}`)};
 if(s.id!==id||+id[1]!==s.grade)er('id','파일 이름·학년과 다름');if(!s.area||!N[s.sub])er('sub',s.sub);if(s.lessons.length!==N[s.sub])er('lessons',`${s.lessons.length} ≠ ${N[s.sub]}`);
 if(!(s.std||[]).length)er('std','없음');(s.std||[]).forEach(k=>{if(!STD.has(k))er('std','없는 번호 '+k);if((k[0]==='2')!==(s.grade<3)||(k[0]==='6')!==(s.grade>4))er('std','학년군이 다름 '+k)});
 const S=s.src||{},used=new Set();if(!Object.keys(S).length)er('src','없음');for(const k in S)if(!S[k].t||!/^https:\/\//.test(S[k].u||''))er('src.'+k,'이름·https 주소');
 const max=[0,42,46,60,64,78,82][s.grade];
 s.lessons.forEach((L,i)=>{const W='L'+i;for(const k of['t','g','a'])if(!L[k])er(W,k+' 없음');if(L.t&&L.t.length>20)er(W,'제목이 20자를 넘음');if(OLD.has(L.t))er(W,'이미 있는 제목 '+OLD.get(L.t));if(!/수 있다\.$/.test(L.g||''))er(W,"목표는 '~할 수 있다.'");if(!/^① .+\n② .+/.test(L.a||''))er(W,"활동은 '① …\\n② …'");
  const src=(w,a)=>(Array.isArray(a)?a:[er(w,'src 배열 아님')&&0].filter(Boolean)).forEach(k=>{used.add(k);if(!S[k])er(w,'근거 '+k)});src(W,L.src);
  const ks=(L.ws||[]).map(w=>w.k);if(ks.length<5||ks.length>6)er(W,'학습지 문제 5~6개');if(new Set(ks).size!==ks.length)er(W,'학습지 종류 겹침');for(const k of['ox','blank','scene','lines'])if(!ks.includes(k))er(W,'학습지 '+k+' 없음');
  (L.ws||[]).forEach(w=>{const X=W+'.'+w.k;src(X,w.src);if(!w.q)er(X,'q');if(w.k==='ox'){if(w.items.length!==4)er(X,'4문장');if(new Set(w.items.map(a=>a[1])).size!==2||w.items.some(a=>!'○✕'.includes(a[1])))er(X,'○✕ 섞기')}else if(w.k==='blank'){if(!/\[[^\]]+\]/.test(w.text||''))er(X,'[답] 없음')}else if(w.k==='order'){if(w.items.map(a=>a[1]).sort().join()!==w.items.map((_,j)=>j+1).join())er(X,'차례 번호')}else if(w.k==='check'){if(!w.items||w.items.length<3||w.items.length>5)er(X,'3~5개')}else if(w.k==='scene'||w.k==='lines'){if(!(w.n>=2&&w.n<=4)||!(w.ans||[]).length)er(X,'n·ans')}else er(X,'모르는 종류')});
  const P=L.ppt||[];if(P.length<5||P.length>7||!P[0].cv)er(W,'ppt 5~7장, 첫 장 cv:1');let mt=0;P.forEach((p,j)=>{src(W+'.ppt'+j,p.src);const m=/\((\d+)분\)/.exec(p.n||'');if(!m)er(W+'.ppt'+j,'n에 (N분)');else mt+=+m[1];if(j&&(!p.t||!p.s||!(p.b||[]).length||p.b.length>4))er(W+'.ppt'+j,'s·t·b(1~4)');(p.b||[]).forEach(b=>{if(b.length>34)er(W+'.ppt'+j,'한 줄 34자 넘음: '+b)})});if(mt!==40)er(W,`시간 합 ${mt}분 ≠ 40`);
  const V=L.vid||[];if(V.length<12||V.length>18)er(W,`영상 ${V.length}장면(12~18)`);V.forEach((v,j)=>{const w=W+'.vid'+j;src(w,v.src);if(!v.s)return er(w,'s 없음');if(v.s.length>max+14)er(w,`${v.s.length}자(학년 어림 ${max})`);if(/[()\[\]→·\/%~…✕○]/.test(v.s))er(w,'읽을 수 없는 기호: '+v.s);if(!/[.!?]['’"”]?$/.test(v.s))er(w,'문장 끝')});
  if(V.length&&V.reduce((a,v)=>a+v.s.length,0)/V.length>max)er(W,'영상 문장이 평균보다 김');
  const y=L.play||{},same=(y.ox||[]).filter(a=>(L.ws.find(w=>w.k==='ox')||{items:[]}).items.some(b=>b[0]===a[0]));if(same.length)er(W,'놀이 ox가 학습지와 같음');(y.pledge||[]).forEach(a=>{if(!/게요\.$/.test(a))er(W,'약속은 ~할게요.')})});
 for(const k in S)if(!used.has(k))er('src.'+k,'쓰지 않은 출처');
 if(new Set(s.lessons.map(l=>(l.play||{}).sort?1:0)).size<2&&s.lessons.length>3)er('play','sort와 order를 섞기');return bad};
