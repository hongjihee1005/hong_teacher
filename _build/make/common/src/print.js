/* 인쇄물: 만드는 방법 한 장 · 작품 카드 — 모두 A4 1쪽. 만들기마다 더할 것은 WORK.print에서 PR.out(글, 'pr-이름') */
const PR=(function(){
 const box=()=>$('#ggPr'),made='<p class="pr-made">'+WORK.made+'</p>';
 const lines=n=>'<div class="pr-ln">'+'<i></i>'.repeat(n)+'</div>';
 let quiet=0;function out(h,c){const b=box();b.className='pr '+c;b.innerHTML=h;if(quiet)return;document.documentElement.classList.add('gg-printing');const im=$$('img',b),go=()=>setTimeout(()=>print(),60);Promise.all(im.map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r}))).then(()=>document.fonts&&document.fonts.ready).then(go,go)}
 function how(id){const Q=WORK.how(id,PO(id)),S=WORK.steps(id),n=S.length,odd=n%2,m=Q.memo,mt=(m[1]||'').trim();
  out('<header><div><small>만드는 방법</small><h1>'+esc(Q.h)+'</h1></div><p>'+Q.p+'</p></header><ol>'+S.map((t,i)=>'<li><h2><i>'+(i+1)+'</i>'+t.t+(t.hx||'')+'</h2>'+(!t.np?'<div class="pr-pic">'+FL.scene(Object.assign({k:t.k,id,i,pr:1,done:1},t.s),{bare:1,t:t.t})+'</div>':'')+(t.pd!=null?(t.pd?'<p>'+t.pd+'</p>':lines(2))+'<div class="pr-draw"></div>':'<p>'+t.d+'</p>')+(t.c?'<p class="pr-c"><b>조심해요</b> '+t.c+(t.csrc?' (이 자료)':'')+'</p>':'')+'</li>').join('')+'<li class="pr-memo"><h2>'+m[0]+'</h2>'+(mt?'<p>'+esc(mt)+'</p>':'')+lines(mt?3:4)+'</li>'+(odd?'':'<li class="pr-memo"><h2>고칠 점</h2>'+lines(4)+'</li>')+'</ol><p class="pr-src">'+Q.src+'</p>'+made,'pr-how pr-n'+Math.ceil((n+(odd?1:2))/2))}
 function card(){const id=DB.cur,Q=WORK.card(id,P()),p=P(),ph=p.photo||memPhoto[id];const f=q=>{const n=q[4];return '<div class="pr-f"><b>'+q[1]+'</b>'+((p[q[0]]||'').trim()?'<p>'+esc(p[q[0]])+'</p>'+(n>2?lines(n-2):''):lines(n))+'</div>'},w=Q.f[0];
  out('<header><div><small>'+Q.small+' 작품 카드</small><h1>'+esc(Q.h)+'</h1></div><div class="pr-who"><b>'+w[1]+'</b><u>'+esc(p[w[0]]||'')+'</u></div></header><div class="pr-ph">'+(ph?'<img src="'+ph+'" alt="">':'<span>작품 사진을 붙이거나 그림으로 그려요.</span>')+'</div>'+Q.f.slice(1).map(f).join('')+made,'pr-card')}
 addEventListener('beforeprint',()=>{if(!box().innerHTML&&DB.cur){quiet=1;try{DB.st==='card'?card():how(DB.cur)}finally{quiet=0}}});
 addEventListener('afterprint',()=>{document.documentElement.classList.remove('gg-printing');box().innerHTML=''});
 return{how,card,out,lines}})();
