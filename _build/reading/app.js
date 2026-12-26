/* 독서교육 추천도서 책장 — 책 칸은 build.py가 HTML로 그려 두고, 여기서는 고르기·찾기·자세히·읽었어요·독서 기록표 인쇄만 (자료 window.RB) */
(function(){
 var D=window.RB,doc=document,$=function(i){return doc.getElementById(i)},all=function(q,p){return [].slice.call((p||doc).querySelectorAll(q))};
 var B={},KEY='hj-reading-v1',read={read:{}};D.books.forEach(function(b){B[b.id]=b});
 try{read=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){read={}}if(!read.read)read.read={};
 function save(){try{localStorage.setItem(KEY,JSON.stringify(read))}catch(e){}}
 function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 var bare=function(s){return String(s).toLowerCase().replace(/\s+/g,'')};
 D.books.forEach(function(b){b.x=bare([b.t,b.a,b.p,b.d,b.l,b.k,b.w.join(' ')].join(' '))});
 /* 고른 것: g 학년 · s 교과 · k 갈래 · o 추천한 곳 · q 찾는 말 · u 안 읽은 책만. 학년이나 교과 하나는 쪽 주소(g3.html, s-math.html)에, 나머지는 주소의 # 뒤에 적어 새로 고쳐도 남음 */
 var st;
 function here(){var f=location.pathname.split('/').pop(),m;if((m=/^g([1-6])\.html$/.exec(f)))return{g:+m[1],s:''};for(var k in D.file)if(D.file[k]===f)return{g:0,s:k};return f==='index.html'||f===''?{g:0,s:''}:{g:D.g,s:D.s}}
 function load(){var h=here(),p=new URLSearchParams(location.hash.slice(1));
  st={g:p.has('g')?+p.get('g')||0:h.g,s:p.has('s')?(p.get('s') in D.file?p.get('s'):''):h.s,k:p.get('k')||'',o:p.get('o')||'',q:p.get('q')||'',u:p.get('u')==='1'}}
 function page(g,s){return g?'g'+g+'.html':s?D.file[s]:'index.html'}
 function link(g,s){return page(g,s)+(g&&s?'#s='+s:'')}
 function keep(){var p=new URLSearchParams();if(st.g&&st.s)p.set('s',st.s);['k','o','q'].forEach(function(x){if(st[x])p.set(x,st[x])});if(st.u)p.set('u','1');
  var h=p.toString();
  try{history.replaceState(null,'',page(st.g,st.s)+(h?'#'+h:''))}
  catch(e){var c=here();if(c.g!==st.g)p.set('g',st.g);if(c.s!==st.s)p.set('s',st.s);try{history.replaceState(null,'','#'+p)}catch(e2){}}}
 function ok(b,skip){return(skip==='g'||!st.g||b.g===st.g)&&(skip==='s'||!st.s||b.s.indexOf(st.s)>=0)&&(!st.k||b.k===st.k)&&(!st.o||b.r.some(function(r){return r[0]===st.o}))&&(!st.u||!read.read[b.id])&&(!st.q||st.q.split(/\s+/).every(function(w){return b.x.indexOf(bare(w))>=0}))}
 var cards=all('.rb-c').map(function(e){return{e:e,b:B[e.getAttribute('data-i')]}}),seen=[];
 function mark(e,b){var on=!!read.read[b.id];e.classList.toggle('on',on);e.querySelector('input').checked=on}
 function draw(){
  seen=[];var secs=0;
  all('.rb-s').forEach(function(s){var n=0;cards.forEach(function(c){if(c.e.parentNode.parentNode!==s)return;var y=ok(c.b);c.e.hidden=!y;mark(c.e,c.b);if(y){n++;seen.push(c.b)}});s.hidden=!n;if(n)secs++;s.querySelector('i').textContent=n+'권'});
  $('rbW').className='rb-w'+(secs<2||seen.length/secs<4?' flat':'')+(st.g?' one':'');
  all('.rb-r a').forEach(function(a){var g=a.getAttribute('data-g'),s=a.getAttribute('data-s'),n,on;
   if(g!==null){n=D.books.filter(function(b){return ok(b,'g')&&(+g===0||b.g===+g)}).length;on=st.g===+g;a.href=link(+g,st.s)}
   else{n=D.books.filter(function(b){return ok(b,'s')&&(!s||b.s.indexOf(s)>=0)}).length;on=st.s===s;a.href=link(st.g,s)}
   a.querySelector('i').textContent=n;a.classList.toggle('z',!n&&!on);if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  $('rbK').value=st.k;$('rbO').value=st.o;$('rbU').checked=st.u;if($('rbQ').value.trim()!==st.q)$('rbQ').value=st.q;
  $('rbN').innerHTML='<b>'+esc(name()||'모두')+' '+seen.length+'권</b>';
  $('rbD').textContent='읽은 책 '+D.books.filter(function(b){return read.read[b.id]}).length+'권';
  $('rbX').hidden=!(st.g||st.s||st.k||st.o||st.q||st.u);$('rbE').hidden=!!seen.length;$('rbP').disabled=!seen.length;
  doc.title=(name(1)||'독서교육')+' 추천도서 · 교육 프로그램 · 초등교사 홍지희'}
 function name(short){var a=[];if(st.g)a.push(st.g+'학년');if(st.s)a.push(D.subj[st.s]);if(!short){if(st.k)a.push(st.k);if(st.o)a.push(st.o);if(st.q)a.push("'"+st.q+"'");if(st.u)a.push('안 읽은 책')}return a.join(short?' ':', ')}
 function go(){keep();draw()}
 all('.rb-r a').forEach(function(a){a.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();
  if(a.hasAttribute('data-g'))st.g=+a.getAttribute('data-g');else st.s=a.getAttribute('data-s');go()})});
 $('rbQ').addEventListener('input',function(){st.q=this.value.trim();go()});
 $('rbQ').addEventListener('keydown',function(e){if(e.key==='Escape'&&this.value){e.preventDefault();this.value='';st.q='';go()}});
 $('rbK').addEventListener('change',function(){st.k=this.value;go()});
 $('rbO').addEventListener('change',function(){st.o=this.value;go()});
 $('rbU').addEventListener('change',function(){st.u=this.checked;go()});
 $('rbX').addEventListener('click',function(){st={g:0,s:'',k:'',o:'',q:'',u:false};go();$('rbQ').focus({preventScroll:true})});
 function tick(id,on){if(on)read.read[id]=1;else delete read.read[id];save()}
 /* 책 자세히 */
 var dg=$('rbDg'),cur=null,list=[];
 function show(b){cur=b;var i=list.indexOf(b),c=doc.querySelector('.rb-c[data-i="'+b.id+'"] .rb-cv');
  $('rbDi').innerHTML='<div class="rb-dv">'+(c?c.innerHTML:'')+'<small>실제 책 표지와 달라요</small></div><div><h2 id="rbDt">'+esc(b.t)+'</h2><p class="by">'+esc(b.a)+' 지음 · '+esc(b.p)+'</p><p class="by">'+b.g+'학년 · '+esc(b.k)+(b.s.length?' · '+b.s.map(function(s){return esc(D.subj[s])}).join(', '):'')+'</p></div>'+
   '<div class="full" style="grid-column:1/-1">'+(b.d?'<p class="ds">'+esc(b.d)+'</p>':'<p class="ds by">소개 글을 아직 쓰지 못한 책이에요.</p>')+
   '<dl>'+(b.l?'<dt>이어지는 공부</dt><dd>'+esc(b.l)+'</dd>':'')+(b.w.length?'<dt>받은 상</dt><dd>'+b.w.map(esc).join(', ')+'</dd>':'')+
   '<dt>추천한 곳 '+b.r.length+'곳</dt><dd><ul>'+b.r.map(function(r){return'<li><a href="'+esc(r[2])+'" target="_blank" rel="noopener">'+esc(r[0])+'</a><span>'+esc(r[1])+'</span></li>'}).join('')+'</ul></dd></dl></div>';
  $('rbDr').checked=!!read.read[b.id];$('rbDp').disabled=i<=0;$('rbDn').disabled=i<0||i>=list.length-1;dg.scrollTop=0}
 function open(b){list=seen.slice();show(b);if(dg.showModal)dg.showModal();else dg.setAttribute('open','')}
 function close(){if(dg.close)dg.close();else dg.removeAttribute('open')}
 all('.rb-t').forEach(function(t){t.addEventListener('click',function(){open(B[t.closest('.rb-c').getAttribute('data-i')])})});
 cards.forEach(function(c){c.e.querySelector('input').addEventListener('change',function(){tick(c.b.id,this.checked);draw()})});
 $('rbDr').addEventListener('change',function(){tick(cur.id,this.checked);draw()});
 $('rbDp').addEventListener('click',function(){show(list[list.indexOf(cur)-1])});
 $('rbDn').addEventListener('click',function(){show(list[list.indexOf(cur)+1])});
 $('rbDc').addEventListener('click',close);
 dg.addEventListener('click',function(e){if(e.target===dg)close()});
 dg.addEventListener('keydown',function(e){if(e.target.type==='checkbox')return;if(e.key==='ArrowLeft'&&!$('rbDp').disabled)$('rbDp').click();if(e.key==='ArrowRight'&&!$('rbDn').disabled)$('rbDn').click()});
 dg.addEventListener('close',function(){var t=doc.querySelector('.rb-c[data-i="'+cur.id+'"]:not([hidden]) .rb-t');if(t)t.focus({preventScroll:false})});
 /* 독서 기록표 */
 $('rbP').addEventListener('click',function(){var n=0,nm=name();
  $('rbOut').innerHTML='<h2>'+esc((name(1)||'독서교육')+' 추천도서')+' 독서 기록표</h2><p class="meta">이름: ________________ &nbsp; '+(nm?'('+esc(nm)+' '+seen.length+'권)':'(모두 '+seen.length+'권)')+'</p>'+
   '<table><thead><tr><th>번호</th><th>책 제목 · 지은이 · 출판사</th><th>추천한 곳</th><th style="width:16%">읽은 날</th><th style="width:22%">한 줄 느낌</th></tr></thead><tbody>'+
   seen.map(function(b){return'<tr><td class="c">'+(++n)+'</td><td><b>'+esc(b.t)+'</b>'+(st.g?'':' ('+b.g+'학년)')+'<br>'+esc(b.a)+' · '+esc(b.p)+'</td><td class="o">'+b.r.map(function(r){return esc(r[0])}).join(', ')+'</td><td></td><td></td></tr>'}).join('')+
   '</tbody></table><p class="src">추천한 곳은 각 기관의 추천·권장 도서 목록과 그 목록을 실은 도서관·교육청·서점 자료에서 확인했어요('+esc(D.asof)+' 기준). 만든 사람: 초등교사 홍지희</p>';
  window.print()});
 addEventListener('hashchange',function(){load();draw()});
 addEventListener('storage',function(e){if(e.key!==KEY)return;try{read=JSON.parse(e.newValue||'{}')||{}}catch(x){read={}}if(!read.read)read.read={};draw()});
 load();draw();
})();
