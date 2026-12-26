/* 독서교육 추천도서 책장 — 책 칸은 build.py가 HTML로 그려 두고, 여기서는 고르기·찾기·자세히·읽었어요·독서 기록표 인쇄만 (자료 window.RB) */
(function(){
 var D=window.RB,doc=document,$=function(i){return doc.getElementById(i)},all=function(q,p){return [].slice.call((p||doc).querySelectorAll(q))};
 var B={},KEY='hj-reading-v1',read={read:{}};D.books.forEach(function(b){B[b.id]=b});
 try{read=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){read={}}if(!read.read)read.read={};
 function save(){try{localStorage.setItem(KEY,JSON.stringify(read))}catch(e){}}
 function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 var bare=function(s){return String(s).toLowerCase().replace(/\s+/g,'')};
 D.books.forEach(function(b){b.x=bare([b.t,b.a,b.p,b.d,b.l,b.k,b.w.join(' ')].join(' '))});
 /* 고른 것: g 학년 · s 교과 · k 갈래 · o 추천한 곳 · q 찾는 말 · v 내 책꽂이. 학년이나 교과 하나는 쪽 주소(g3.html, s-math.html)에, 나머지는 주소의 # 뒤에 적어 새로 고쳐도 남음 */
 var st;
 function here(){var f=location.pathname.split('/').pop(),m;if((m=/^g([1-6])\.html$/.exec(f)))return{g:+m[1],s:''};for(var k in D.file)if(D.file[k]===f)return{g:0,s:k};return f==='index.html'||f===''?{g:0,s:''}:{g:D.g,s:D.s}}
 function load(){var h=here(),p=new URLSearchParams(location.hash.slice(1));
  st={g:p.has('g')?+p.get('g')||0:h.g,s:p.has('s')?(p.get('s') in D.file?p.get('s'):''):h.s,k:p.get('k')||'',o:p.get('o')||'',q:p.get('q')||'',v:p.get('v')==='read'?'read':''}}
 function page(g,s){return g?'g'+g+'.html':s?D.file[s]:'index.html'}
 function link(g,s){return page(g,s)+(g&&s?'#s='+s:'')}
 function keep(){var p=new URLSearchParams();if(st.g&&st.s)p.set('s',st.s);['k','o','q'].forEach(function(x){if(st[x])p.set(x,st[x])});if(st.v)p.set('v',st.v);
  var h=p.toString();
  try{history.replaceState(null,'',page(st.g,st.s)+(h?'#'+h:''))}
  catch(e){var c=here();if(c.g!==st.g)p.set('g',st.g);if(c.s!==st.s)p.set('s',st.s);try{history.replaceState(null,'','#'+p)}catch(e2){}}}
 function ok(b,skip){return(skip==='g'||!st.g||b.g===st.g)&&(skip==='s'||!st.s||b.s.indexOf(st.s)>=0)&&(!st.k||b.k===st.k)&&(!st.o||b.r.some(function(r){return r[0]===st.o}))&&(!st.q||st.q.split(/\s+/).every(function(w){return b.x.indexOf(bare(w))>=0}))}
 var cards=all('.bk').map(function(e){return{e:e,b:B[e.getAttribute('data-i')]}}),EL={},seen=[];cards.forEach(function(c){EL[c.b.id]=c.e});
 var signs=all('.sign'),mineL=[];
 function draw(){
  seen=[];var gs={};
  cards.forEach(function(c){var y=ok(c.b);c.e.hidden=!y;c.e.classList.toggle('on',!!read.read[c.b.id]);if(y){seen.push(c.b);gs[c.b.g]=1}});
  var k=Object.keys(gs).length,flat=st.g||k<2||seen.length/k<5;
  signs.forEach(function(s){s.hidden=!!flat||!gs[s.getAttribute('data-g')]});
  all('.row a').forEach(function(a){var g=a.getAttribute('data-g'),s=a.getAttribute('data-s'),n,on;
   if(g!==null){on=st.g===+g;n=D.books.filter(function(b){return ok(b,'g')&&(+g===0||b.g===+g)}).length;a.href=link(+g,st.s)}
   else{on=st.s===s;n=D.books.filter(function(b){return ok(b,'s')&&b.s.indexOf(s)>=0}).length;a.href=link(st.g,on?'':s)}
   a.classList.toggle('z',!n&&!on);if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  $('rbK').value=st.k;$('rbO').value=st.o;if($('rbQ').value.trim()!==st.q)$('rbQ').value=st.q;
  $('rbK').classList.toggle('on',!!st.k);$('rbO').classList.toggle('on',!!st.o);
  $('rbN').textContent=(name()||'모두')+' '+seen.length+'권';
  $('rbX').hidden=!(st.g||st.s||st.k||st.o||st.q);$('rbE').hidden=!!seen.length;
  mine();var M=st.v==='read';$('rbMine').hidden=!M;$('rbCase').hidden=M;doc.querySelector('.top').hidden=M;
  [['rbT0',!M],['rbT1',M]].forEach(function(x){if(x[1])$(x[0]).setAttribute('aria-current','page');else $(x[0]).removeAttribute('aria-current')});
  doc.title=(M?'내 책꽂이':(name(1)?name(1)+' ':'독서교육 ')+'추천도서')+' · 교육 프로그램 · 초등교사 홍지희'}
 function name(short){var a=[];if(st.g)a.push(st.g+'학년');if(st.s)a.push(D.subj[st.s]);if(!short){if(st.k)a.push(st.k);if(st.o)a.push(st.o);if(st.q)a.push("'"+st.q+"'")}return a.join(' ')}
 /* 내 책꽂이: 읽은 책이 책등으로 꽂힘 */
 function mine(){mineL=D.books.filter(function(b){return read.read[b.id]});
  $('rbMn').textContent='내 책꽂이 '+mineL.length+'권';$('rbMe').hidden=!!mineL.length;$('rbP2').hidden=!mineL.length;
  $('rbMy').innerHTML=mineL.map(function(b,i){var c=EL[b.id].firstElementChild,n=b.t.length;
   return'<li><button type="button" class="'+c.className.split(' ')[1]+'" data-i="'+esc(b.id)+'" style="'+c.getAttribute('style')+';--w:'+(46+n*7%26)+'px;--t:'+(230+(n*13+i*17)%44)+'px"><b>'+esc(c.querySelector('b').textContent)+'</b></button></li>'}).join('')}
 $('rbMy').addEventListener('click',function(e){var t=e.target.closest('button');if(t)open(B[t.getAttribute('data-i')],mineL)});
 function go(){keep();draw()}
 all('.row a').forEach(function(a){a.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();
  if(a.hasAttribute('data-g'))st.g=+a.getAttribute('data-g');else{var s=a.getAttribute('data-s');st.s=st.s===s?'':s}go()})});
 $('rbQ').addEventListener('input',function(){st.q=this.value.trim();go()});
 $('rbQ').addEventListener('keydown',function(e){if(e.key==='Escape'&&this.value){e.preventDefault();this.value='';st.q='';go()}});
 $('rbK').addEventListener('change',function(){st.k=this.value;go()});
 $('rbO').addEventListener('change',function(){st.o=this.value;go()});
 $('rbX').addEventListener('click',function(){st={g:0,s:'',k:'',o:'',q:'',v:''};go()});
 $('rbT0').addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();st.v='';go();scrollTo(0,0)});
 $('rbT1').addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();st.v='read';go();scrollTo(0,0)});
 /* 책 펼치기: 왼쪽 표지, 오른쪽 소개 */
 var dg=$('rbDg'),cur=null,list=[];
 function show(b){cur=b;var i=list.indexOf(b),c=EL[b.id].firstElementChild,on=!!read.read[b.id];
  $('rbDi').innerHTML='<div class="lf" style="'+c.getAttribute('style')+'"><span class="'+c.className+'">'+c.innerHTML+'</span><small>실제 표지와 달라요</small></div>'+
   '<div class="rt" tabindex="-1"><p class="k">'+b.g+'학년 '+esc(b.k)+'</p><h2 id="rbDt">'+esc(b.t)+'</h2><p class="by">'+esc(b.a)+' · '+esc(b.p)+'</p>'+(b.d?'<p class="ds">'+esc(b.d)+'</p>':'')+
   (b.l?'<p class="lk"><b>이어지는 공부</b>'+esc(b.l)+'</p>':'')+(b.w.length?'<p class="lk"><b>받은 상</b>'+b.w.map(esc).join(', ')+'</p>':'')+
   '<details><summary>'+b.r.length+'곳에서 추천했어요</summary><ul>'+b.r.map(function(r){return'<li><a href="'+esc(r[2])+'" target="_blank" rel="noopener">'+esc(r[0])+'</a><span>'+esc(r[1])+'</span></li>'}).join('')+'</ul></details>'+
   '<button type="button" class="rd" aria-pressed="'+on+'">{i:check}<span>'+(on?'읽은 책이에요':'읽었어요')+'</span></button></div>';
  $('rbDp').disabled=i<=0;$('rbDn').disabled=i<0||i>=list.length-1;dg.scrollTop=0}
 function open(b,L){list=(L||seen).slice();show(b);if(dg.showModal)dg.showModal();else dg.setAttribute('open','');$('rbDi').querySelector('.rt').focus({preventScroll:true})}
 function close(){if(dg.close)dg.close();else dg.removeAttribute('open')}
 cards.forEach(function(c){c.e.firstElementChild.addEventListener('click',function(){open(c.b)})});
 $('rbDi').addEventListener('click',function(e){var t=e.target.closest('.rd');if(!t)return;var on=!read.read[cur.id];if(on)read.read[cur.id]=1;else delete read.read[cur.id];save();
  t.setAttribute('aria-pressed',on);t.querySelector('span').textContent=on?'읽은 책이에요':'읽었어요';draw()});
 function step(d){var b=list[list.indexOf(cur)+d];if(b)show(b)}
 $('rbDp').addEventListener('click',function(){step(-1)});
 $('rbDn').addEventListener('click',function(){step(1)});
 $('rbDc').addEventListener('click',close);
 dg.addEventListener('click',function(e){if(e.target===dg)close()});
 dg.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
 dg.addEventListener('close',function(){var c=EL[cur.id];if(st.v!=='read'&&!c.hidden)c.firstElementChild.focus()});
 /* 독서 기록표 */
 function sheet(){var n=0,M=st.v==='read',seen_=M?mineL:seen,nm=M?'내 책꽂이':name();
  $('rbOut').innerHTML='<h2>'+esc((M?'내 책꽂이':(name(1)||'독서교육')+' 추천도서'))+' 독서 기록표</h2><p class="meta">이름: ________________ &nbsp; '+(nm?'('+esc(nm)+' '+seen_.length+'권)':'(모두 '+seen_.length+'권)')+'</p>'+
   '<table><thead><tr><th>번호</th><th>책 제목 · 지은이 · 출판사</th><th>추천한 곳</th><th style="width:16%">읽은 날</th><th style="width:22%">한 줄 느낌</th></tr></thead><tbody>'+
   seen_.map(function(b){return'<tr><td class="c">'+(++n)+'</td><td><b>'+esc(b.t)+'</b>'+(st.g?'':' ('+b.g+'학년)')+'<br>'+esc(b.a)+' · '+esc(b.p)+'</td><td class="o">'+b.r.map(function(r){return esc(r[0])}).join(', ')+'</td><td></td><td></td></tr>'}).join('')+
   '</tbody></table><p class="src">추천한 곳은 각 기관의 추천·권장 도서 목록과 그 목록을 실은 도서관·교육청·서점 자료에서 확인했어요('+esc(D.asof)+' 기준). 만든 사람: 초등교사 홍지희</p>';
  window.print()}
 $('rbP').addEventListener('click',sheet);$('rbP2').addEventListener('click',sheet);
 addEventListener('hashchange',function(){load();draw()});
 addEventListener('storage',function(e){if(e.key!==KEY)return;try{read=JSON.parse(e.newValue||'{}')||{}}catch(x){read={}}if(!read.read)read.read={};draw()});
 load();draw();
})();
