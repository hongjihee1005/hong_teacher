/* 인쇄물: 만드는 방법 한 장 · 토성 고리 도안 · 작품 카드 — 모두 A4 1쪽 */
const PR=(function(){
 const box=()=>$('#ggPr'),made='<p class="pr-made">4학년 2학기 과학 · 태양계 행성 모형 만들기 · 초등교사 홍지희</p>';
 const lines=n=>'<div class="pr-ln">'+'<i></i>'.repeat(n)+'</div>';
 let quiet=0;function out(h,c){const b=box();b.className='pr '+c;b.innerHTML=h;if(quiet)return;document.documentElement.classList.add('gg-printing');const im=$$('img',b),go=()=>setTimeout(()=>print(),60);Promise.all(im.map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r}))).then(()=>document.fonts&&document.fonts.ready).then(go,go)}
 function how(id){const Q=PL[id],S=steps(id),cm=cmOf(id);const n=S.length;
  out('<header><div><small>만드는 방법</small><h1>'+Q.n+' 모형</h1></div><p><b>특징</b> '+Q.f+(Q.faint?' 희미한 고리도 있어요.':'')+'<br><b>재료</b> '+KIT[id].map(q=>q[1]).join(', ')+'</p></header><ol>'+S.map((t,i)=>{const s={k:t.k==='air'?'gap':t.k,id,i,cm,air:t.k==='air'?1:0,pr:1,done:1};return '<li><h2><i>'+(i+1)+'</i>'+t.t+(t.cm?' · '+cm+' cm':'')+'</h2><div class="pr-pic">'+FL.scene(s,{bare:1,t:t.t})+'</div><p>'+t.d+'</p><p class="pr-c"><b>조심해요</b> '+t.c+(t.csrc?' (이 자료)':'')+'</p></li>'}).join('')+'<li class="pr-memo"><h2>내가 나타낼 방법</h2>'+(P2(id).how?'<p>'+esc(P2(id).how)+'</p>':'')+lines(P2(id).how?3:4)+'</li>'+(n%2?'':'<li class="pr-memo"><h2>고칠 점</h2>'+lines(4)+'</li>')+'</ol><p class="pr-src">지름, 받침 만들기, 칠하는 요령은 이 자료에서 정한 것이에요. 다른 방법으로 만들어도 좋아요.</p>'+made,'pr-how pr-n'+Math.ceil((n+(n%2?1:2))/2))}
 const P2=id=>DB.P[id]||{};
 function ring(d){d=Math.max(8,Math.min(14,Math.round(d*2)/2));const L=[d+1,d,d-1],R=92;let s='';
  s+='<circle r="'+R+'" class="k"/>';[88,84.5,81,77].forEach((r,i)=>s+='<circle r="'+r+'" class="g"/>');
  L.forEach(x=>{const r=(x*10-5)/2;s+='<circle r="'+r+'" class="'+(x===d?'k':'q')+'"/><text y="'+(-r+3.5)+'" class="'+(x===d?'b':'')+'">지름 '+x+' cm 풍선</text>'});
  s+='<path d="M-4 0H4M0 -4V4" class="g"/><text y="10" class="n">가운데</text>';
  out('<header><div><small>실제 크기 도안</small><h1>토성 고리</h1></div><p>바깥 선을 오린 뒤, <b>내 풍선 지름에 맞는 안쪽 선 하나</b>를 골라 오려요. 굵은 선이 지름 '+d+'\u00a0cm\u00a0풍선용이에요.</p></header><svg class="pr-ring" viewBox="-93 -93 186 186" role="img" aria-label="토성 고리 도안">'+s+'</svg><div class="pr-rf"><div><svg class="pr-rule" viewBox="0 0 54 10"><path d="M2 8H52M2 8V3M52 8V3'+[1,2,3,4].map(i=>'M'+(2+i*10)+' 8V5').join('')+'" class="k"/><text x="27" y="4" class="b">5 cm</text></svg><p>자로 재어 5 cm가 맞는지 봐요. 인쇄 창의 배율을 <b>100 %(실제 크기)</b>로 해요.</p></div><ol><li>옅은 선을 따라 연한 갈색으로 띠를 칠해요.</li><li>구멍은 풍선보다 5 mm 작아요. 살살 내려 가운데에 걸어요.</li><li>헐거우면 안쪽을 조금 접어 풀로 붙여요. 가위를 조심해요.</li></ol></div><p class="pr-src">고리 크기와 끼우는 방법은 이 자료에서 정한 것이에요. 조금 두꺼운 종이에 인쇄하면 잘 휘지 않아요.</p>'+made,'pr-rg')}
 function card(){const id=DB.cur,Q=PL[id],p=P(),ph=p.photo||memPhoto[id];const f=(l,k,n)=>'<div class="pr-f"><b>'+l+'</b>'+((p[k]||'').trim()?'<p>'+esc(p[k])+'</p>'+(n>2?lines(n-2):''):lines(n))+'</div>';
  out('<header><div><small>태양계 행성 모형 작품 카드</small><h1>'+Q.n+'</h1></div><div class="pr-who"><b>만든 사람</b><u>'+esc(p.maker||'')+'</u></div></header><div class="pr-ph">'+(ph?'<img src="'+ph+'" alt="">':'<span>작품 사진을 붙이거나 그림으로 그려요.</span>')+'</div>'+f('쓴 재료','mats',1)+f('내가 나타낸 특징','feat',4)+f('친구가 찾은 잘된 점','praise',4)+made,'pr-card')}
 function ringAsk(){const d=$('#ggRing');d.hidden=false;const i=$('#ggRd');i.value=Math.min(14,cmOf('sa'));i.focus();i.select()}
 const val=()=>{const v=+$('#ggRd').value;return v>=8&&v<=14?v:0};
 $('#ggRd').addEventListener('input',()=>{const v=val();$('#ggRgo').disabled=!v;$('#ggRm').textContent=v?'구멍 크기가 다른 고리 세 가지('+[v-1,v,v+1].join(', ')+' cm용)가 한 장에 나와요.':'8 cm에서 14 cm까지 적을 수 있어요. 더 큰 고리는 A4 한 장에 들어가지 않아요.'});
 $('#ggRgo').addEventListener('click',()=>{const v=val();$('#ggRing').hidden=true;ring(v)});$('#ggRno').addEventListener('click',()=>$('#ggRing').hidden=true);
 $('#ggRing').addEventListener('keydown',e=>{if(e.key==='Escape')$('#ggRing').hidden=true;if(e.key==='Enter'&&e.target.id==='ggRd'&&val())$('#ggRgo').click()});
 addEventListener('beforeprint',()=>{if(!box().innerHTML&&DB.cur){quiet=1;try{DB.st==='card'?card():how(DB.cur)}finally{quiet=0}}});
 addEventListener('afterprint',()=>{document.documentElement.classList.remove('gg-printing');box().innerHTML=''});
 return{how,ring,card,ringAsk}})();
