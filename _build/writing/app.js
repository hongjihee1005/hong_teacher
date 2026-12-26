(function(){
'use strict';
var KEY='hj-writing-v1',$=function(q,r){return(r||document).querySelector(q)},M=$('#main'),P=window.PARTS,STEP=['쓸거리','생각 모으기','문장 쓰기','고쳐쓰기','완성'];
var DB={w:[]},W=null,cur=0,ed=null,old=0,tm=0;try{DB=JSON.parse(localStorage.getItem(KEY))||DB}catch(e){}
function esc(t){return String(t||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function save(){if(W){W.at=Date.now()}try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){toast('이 기기에 저장할 수 없어요. 다 쓴 뒤 꼭 인쇄해 주세요.')}}
function toast(t){var e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){e.classList.remove('on')},3200)}
function topic(){return window.TOPICS.filter(function(t){return t.id===W.t})[0]}
function name(w){return w.ti||(w.t==='own'?w.own||'내가 정한 쓸거리':window.TOPICS.filter(function(t){return t.id===w.t})[0].t)}
function part(k){return P.filter(function(p){return p.k===k})[0]}
function art(id){return'<svg viewBox="0 0 240 220" aria-hidden="true">'+window.ART[id]+'</svg>'}
function text(){return P.map(function(p){return(W.d[p.k]||'').trim()}).filter(Boolean).join(' ')}
function chosen(){return W.pick.filter(function(i){return(W.id[i]||'').trim()})}
var ko=null;function voices(){if(window.speechSynthesis)ko=speechSynthesis.getVoices().filter(function(v){return/^ko/i.test(v.lang)})[0]||null;var b=$('#bSay');if(b)b.hidden=!ko}
if(window.speechSynthesis)speechSynthesis.onvoiceschanged=voices;
function hush(){if(window.speechSynthesis)speechSynthesis.cancel()}

function show(h){$('#toast').classList.remove('on');$('#bHome').hidden=!W;M.innerHTML=h;voices();$('#steps').innerHTML=W?STEP.map(function(n,i){return'<li><button data-st="'+i+'"'+(i>W.m?' disabled':'')+(i===W.i?' aria-current="step"':'')+'>'+n+'</button></li>'}).join(''):'';}
function home(){hush();W=null;show('<h1>글쓰기 공방</h1><p class="lead">내 의견을 까닭과 함께 전하는 글을 써요. 마음이 가는 쓸거리를 하나 골라요.</p><ul class="tops">'+window.TOPICS.map(function(t){return'<li class="'+t.id+'"><button data-t="'+t.id+'">'+art(t.id)+'<b>'+t.t+'</b></button></li>'}).join('')+'</ul>'+(DB.w.length?'<section class="mine"><h2>내가 쓴 글</h2><ul>'+DB.w.map(function(w,i){return'<li><button class="o" data-w="'+i+'"><b>'+esc(name(w))+'</b><small>'+(w.done?'완성한 글':STEP[w.i]+'까지 했어요')+'</small></button><button class="tx" data-del="'+i+'" aria-label="'+esc(name(w))+' 지우기">지우기</button></li>'}).join('')+'</ul></section>':''))}
function make(t){W={t:t,own:'',rd:-1,op:'',id:['','','',''],pick:[],d:{},v1:null,ck:[],ti:'',nm:DB.nm||'',pt:0,i:0,m:0,done:0};go(0)}
function go(i){hush();if(i>0&&DB.w.indexOf(W)<0){DB.w.unshift(W);DB.w=DB.w.slice(0,20)}W.i=i;W.m=Math.max(W.m,i);ed=null;old=0;if(i===3&&!W.v1)W.v1=Object.assign({},W.d);if(i===4)W.done=1;if(i>0)save();[s0,s1,s2,s3,s4][i]();scrollTo(0,0);var h=$('h2',M);if(h){h.tabIndex=-1;h.style.outline='0';h.focus({preventScroll:true})}}

function s0(){var t=topic();
 show('<section class="pp"><div class="pick">'+art(t.id)+'<div><h2>'+t.t+'</h2>'+(t.id==='own'?'<p><label for="own">무엇에 대해 쓸지 적어요.</label></p><input class="big" id="own" maxlength="30" value="'+esc(W.own)+'" autocomplete="off">':'')+'<h3 style="margin-top:14px">누가 읽을 글인가요?</h3><div class="rds">'+window.READERS.map(function(r,i){return'<button data-rd="'+i+'" aria-pressed="'+(W.rd===i)+'">'+r[0]+'</button>'}).join('')+'</div><p class="tip">'+(W.rd<0?'읽는 사람을 떠올리면 어떤 까닭을 쓸지 정하기 쉬워요.':window.READERS[W.rd][1])+'</p><div class="row"><button class="tx dk" data-a="home">다른 쓸거리 고르기</button><button class="go" data-a="n0">생각 모으러 가기</button></div></div></div></section>')}

function s1(){var t=topic(),E=window.EXTHINK;
 show('<div class="two"><section class="mind"><div class="opin"><h2>'+t.op+'</h2><input class="big" id="op" maxlength="40" aria-label="내 의견을 짧게" placeholder="낱말로 짧게 써도 돼요" value="'+esc(W.op)+'" autocomplete="off"></div><div class="ideas">'+t.q.map(function(q,i){var n=W.pick.indexOf(i);return'<div class="idea'+(n>=0?' on'+(n+1):'')+'" data-ib="'+i+'"><label for="id'+i+'">'+q+'</label><input class="big" id="id'+i+'" data-id="'+i+'" maxlength="60" value="'+esc(W.id[i])+'" autocomplete="off"><button data-pk="'+i+'">'+(n>=0?'까닭 '+(n+1)+'로 골랐어요':'까닭으로 고르기')+'</button></div>'}).join('')+'</div></section><aside class="pp"><h2>생각 모으기</h2><p>물음에 떠오르는 대로 짧게 답해요. 그중 가장 힘 있는 두 가지를 까닭으로 골라요.</p><ul class="todo" id="todo"></ul><p class="ask">읽는 사람은 <b>'+window.READERS[W.rd][0]+'</b>이에요. 어떤 까닭에 고개를 끄덕일까요?</p><details><summary>본보기 보기</summary><div class="exb"><b>의견</b> '+E.op+'<br><b>떠오른 생각</b> '+E.ideas.join(', ')+'<br>이 가운데 ‘'+E.ideas[0]+'’와 ‘'+E.ideas[1]+'’를 골랐어요.</div></details><div class="row"><span></span><button class="go" data-a="n1">문장 쓰러 가기</button></div></aside></div>');todo()}
function todo(){var n=W.id.filter(function(x){return x.trim()}).length;$('#todo').innerHTML=[[W.op.trim(),'내 의견을 정해요'],[n>=3,'생각을 세 가지 넘게 떠올려요 (지금 '+n+'가지)'],[chosen().length===2,'까닭 두 가지를 골라요']].map(function(x){return'<li'+(x[0]?' class="ok"':'')+'>'+x[1]+'</li>'}).join('')}

function strip(p,on){var v=(W.d[p.k]||'').trim();return'<button class="sl k-'+p.k+(v?'':' no')+(on?' now':'')+'" data-k="'+p.k+'"><small>'+p.n+'</small><span>'+(v?esc(v):'아직 비어 있어요')+'</span></button>'}
function src(k){var c=chosen();return k==='op'||k==='end'?W.op:W.id[c[/1/.test(k)?0:1]]}
function s2(){var p=P[cur];
 show('<div class="two"><section class="pp k-'+p.k+'"><span class="lab">'+p.n+'</span><h2 style="margin-top:10px">'+p.job+'</h2>'+(src(p.k)?'<p class="from">모아 둔 생각: <b>'+esc(src(p.k))+'</b></p>':'')+'<textarea id="ta" maxlength="120" aria-label="'+p.n+' 쓰기">'+esc(W.d[p.k])+'</textarea><div class="ch"><span>눌러서 넣는 말</span>'+p.st.map(function(s){return'<button data-in="'+s+'" data-h="1">'+s.trim()+'</button>'}).join('')+p.en.map(function(s){return'<button data-in="'+s+'">~'+s+'</button>'}).join('')+'</div><p class="ask">'+p.ask+'</p><details><summary>본보기 보기</summary><p class="exb">'+p.ex+'</p></details><div class="row"><button class="tx dk" data-a="pv"'+(cur?'':' hidden')+'>앞 문장으로</button><span></span><button class="go" data-a="nx">'+(cur<5?'이어서 '+P[cur+1].n:'고쳐 쓰러 가기')+'</button></div></section><aside class="pp sheet"><p class="ti">문장을 이어 붙인 내 글</p><div id="sh"></div></aside></div>');sheet2()}
function sheet2(){$('#sh').innerHTML=P.map(function(p,i){return strip(p,i===cur)}).join('')}

function s3(){var H=window.CHECK(P,W.d),bad={};H.forEach(function(h){bad[h.k]=1});var ch=JSON.stringify(W.v1)!==JSON.stringify(W.d);
 show('<div class="two"><section class="pp sheet"><h2>고쳐쓰기</h2><div class="sw" role="group" aria-label="글 보기"><button data-old="0" aria-pressed="'+!old+'">지금 글</button><button data-old="1" aria-pressed="'+!!old+'">처음 쓴 글</button></div>'+P.map(function(p){var v=((old?W.v1:W.d)[p.k]||'').trim();
  if(old)return v?'<div class="sl k-'+p.k+'"><small>'+p.n+'</small>'+esc(v)+'</div>':'';
  if(ed===p.k)return'<div class="edit k-'+p.k+'"><label for="ta"><b>'+p.n+'</b></label><textarea id="ta" maxlength="120">'+esc(W.d[p.k])+'</textarea><div class="row"><span></span><button class="go" data-a="ok">다 고쳤어요</button></div></div>';
  return strip(p).replace('class="sl','class="'+(bad[p.k]?'warn ':'')+'sl')}).join('')+(old?'':'<div class="row"><button class="tx dk" id="bSay" data-a="say" hidden>소리로 들어 보기</button><span></span></div>')+'</section><aside class="pp"><h2>'+(H.length?'살펴볼 곳 '+H.length+'군데':'문장을 잘 다듬었어요')+'</h2>'+(H.length?'<p>누르면 그 문장을 고칠 수 있어요. 고치지 않아도 괜찮아요.</p><ul class="hit">'+H.map(function(h){return'<li><button data-k="'+h.k+'"><b>'+part(h.k).n+': '+h.t+'</b><small>'+h.w+'</small></button></li>'}).join('')+'</ul>':'<p class="fine">부호와 끝맺는 말이 고르게 맞아요.</p>')+'<fieldset class="self"><legend>내가 직접 읽고 살펴봐요</legend>'+window.SELF.map(function(t,i){return'<label><input type="checkbox" data-ck="'+i+'"'+(W.ck[i]?' checked':'')+'>'+t+'</label>'}).join('')+'</fieldset><p class="ask">맞춤법은 여기에서 살피지 못해요. <a href="../../common/speller/index.html" target="_blank" rel="noopener">맞춤법 검사기</a>에서 확인해요.'+(ch?' 처음 쓴 글과 견주어 보면 무엇이 나아졌는지 보여요.':'')+'</p><div class="row"><span></span><button class="go" data-a="n3">완성하러 가기</button></div></aside></div>');
 if(ed){var a=$('#ta');a.focus();a.setSelectionRange(a.value.length,a.value.length)}}

function body(){var t=text();if(!W.pt)return'<p class="lines">'+esc(t)+'</p>';return'<div class="won">'+rows(window.CELLS(t,20))+'</div>'}
function rows(R){return R.map(function(r){var h='';for(var i=0;i<20;i++)h+='<i'+(/^[.,]$/.test(r[i])?' class="d"':'')+'>'+esc(r[i])+'</i>';return'<div>'+h+'</div>'}).join('')}
function s4(){show('<div class="two"><section class="view" id="vw"></section><aside class="pp"><h2>글을 완성해요</h2><p><label for="ti"><b>제목</b><br>의견이 한눈에 드러나게 지어요.</label></p><input class="big" id="ti" maxlength="24" value="'+esc(W.ti)+'" autocomplete="off"><p><label for="nm"><b>쓴 사람</b></label></p><input class="big" id="nm" maxlength="12" value="'+esc(W.nm)+'" autocomplete="off"><p><b>종이</b></p><div class="sw" role="group" aria-label="종이 고르기"><button data-pt="0" aria-pressed="'+!W.pt+'">줄 종이</button><button data-pt="1" aria-pressed="'+!!W.pt+'">원고지</button></div><div class="row"><button class="tx dk" data-a="copy">글 복사하기</button><button class="go" data-a="print">인쇄하기</button></div><p class="ask">인쇄한 글을 '+window.READERS[W.rd][2]+' 보여 주고 한마디를 받아 봐요.</p><div class="row"><button class="tx dk" data-a="home">다른 글 쓰기</button></div></aside></div>');view()}
function view(){$('#vw').innerHTML='<div class="hd"><h2>'+(esc(W.ti)||'제목')+'</h2><span>'+esc(W.nm)+'</span></div>'+body()+'<p class="fr">읽은 사람의 한마디</p>'}
function print(){var logo='<div class="cr"><img src="'+$('.logo').src+'" alt="">만든 사람: 초등교사 홍지희</div>',hd='<div class="hd"><h1>'+(esc(W.ti)||'')+'</h1><span>쓴 사람: '+(esc(W.nm)||'______________')+'</span></div>',fr='<div class="fr">읽은 사람의 한마디</div>'+logo,h='';
 if(!W.pt)h='<div class="p">'+hd+body()+fr+'</div>';
 else{var R=window.CELLS(text(),20),n=17;while(R.length<n)R.push([]);for(var i=0;i<R.length;i+=n){var r=R.slice(i,i+n),last=i+n>=R.length;h+='<div class="p">'+(i?'':hd)+'<div class="won">'+rows(r)+'</div>'+(last?fr:'')+'</div>'}}
 $('#print').innerHTML=h;(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){window.print()})}

function insert(b){var a=$('#ta'),s=b.dataset.in,v=a.value;if(b.dataset.h){if(v.trim().indexOf(s.trim())===0){a.focus();return}a.value=s+v.replace(/^\s+/,'')}else{v=v.replace(/[.\s]+$/,'');a.value=v+(/^적이|^수 /.test(s)?' ':'')+s}
 W.d[P[cur].k]=a.value;save();a.focus();var e=b.dataset.h?a.value.length:v.length;a.setSelectionRange(e,e);sheet2()}
document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var d=b.dataset,i;
 if(d.t)return make(d.t);
 if(d.w){W=DB.w[+d.w];cur=0;return go(W.i)}
 if(d.del){if(b.dataset.sure){DB.w.splice(+d.del,1);save();return home()}b.dataset.sure=1;b.textContent='정말 지우기';return}
 if(d.st)return go(+d.st);
 if(d.rd){W.rd=+d.rd;s0();return $('[data-rd="'+W.rd+'"]').focus()}
 if(d.pk){i=+d.pk;var n=W.pick.indexOf(i);if(n>=0)W.pick.splice(n,1);else{if(!W.id[i].trim()){$('#id'+i).focus();return toast('먼저 생각을 적어요.')}W.pick=chosen();if(W.pick.length>1)return toast('까닭은 두 가지예요. 하나를 다시 눌러 빼고 골라요.');W.pick.push(i)}save();s1();return $('[data-pk="'+i+'"]').focus()}
 if(d.in)return insert(b);
 if(d.k){if(W.i===2){cur=P.indexOf(part(d.k));s2();return $('#ta').focus()}ed=d.k;old=0;s3();return $('#ta').scrollIntoView({block:'center'})}
 if(d.old){old=+d.old;ed=null;return s3()}
 if(d.pt){W.pt=+d.pt;save();document.querySelectorAll('[data-pt]').forEach(function(x){x.setAttribute('aria-pressed',+x.dataset.pt===W.pt)});return view()}
 switch(d.a){
 case'home':save();return home(),scrollTo(0,0);
 case'n0':if(W.t==='own'&&!W.own.trim())return $('#own').focus(),toast('무엇에 대해 쓸지 먼저 적어요.');if(W.rd<0)return toast('누가 읽을 글인지 골라요.');return go(1);
 case'n1':if(!W.op.trim())return $('#op').focus(),toast('내 의견을 먼저 적어요.');W.pick=chosen();if(W.pick.length<2)return toast('까닭 두 가지를 골라요.');cur=0;return go(2);
 case'pv':cur--;s2();return $('#ta').focus();
 case'nx':if(cur<5){cur++;s2();scrollTo(0,0);return $('#ta').focus()}
  for(i=0;i<P.length;i++)if(/op|r1|r2/.test(P[i].k)&&!(W.d[P[i].k]||'').trim()){cur=i;s2();$('#ta').focus();return toast('의견과 까닭 두 가지는 꼭 있어야 해요.')}return go(3);
 case'ok':ed=null;return s3();
 case'n3':return go(4);
 case'say':hush();var u=new SpeechSynthesisUtterance(text());u.voice=ko;u.lang='ko-KR';u.rate=.9;return speechSynthesis.speak(u);
 case'print':return print();
 case'copy':var t=(W.ti?W.ti+'\n\n':'')+text();if(navigator.clipboard)return navigator.clipboard.writeText(t).then(function(){toast('글을 복사했어요.')},function(){toast('이 브라우저에서는 복사할 수 없어요.')});return toast('이 브라우저에서는 복사할 수 없어요.')}
 if(b.id==='bHome'){if(W&&W.i>0)save();return home()}
 if(b.id==='bGuide'){$('#guide').showModal();$('#gT').focus();return $('#guide').scrollTop=0}
 if(b.id==='bGC')return $('#guide').close();
 if(b.id==='bReset'){if(d.sure){DB={w:[]};W=null;save();delete d.sure;b.textContent='모든 글 지우기';$('#guide').close();home()}else{d.sure=1;b.textContent='한 번 더 누르면 모두 지워져요'}}});
document.addEventListener('input',function(e){var t=e.target,i=t.id;if(!W)return;if(i==='own')W.own=t.value;else if(i==='op'){W.op=t.value;todo()}else if(t.dataset.id){W.id[+t.dataset.id]=t.value;todo()}else if(i==='ta'){W.d[W.i===2?P[cur].k:ed]=t.value;if(W.i===2)sheet2()}else if(t.dataset.ck)W.ck[+t.dataset.ck]=t.checked;else if(i==='ti'){W.ti=t.value;view()}else if(i==='nm'){DB.nm=W.nm=t.value;view()}if(W.i>0)save()});
if(!/github\.io$|^localhost$|^127\./.test(location.hostname)&&location.protocol!=='file:'){$('#hj-home').hidden=true;$('.tolist').hidden=true}
home();
})();
