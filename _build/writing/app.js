(function(){
'use strict';
var KEY='hj-writing-v1',$=function(q,r){return(r||document).querySelector(q)},M=$('#main'),P,K,KS=window.KINDS,STEP=['쓸거리','생각 모으기','문장 쓰기','고쳐쓰기','완성'];
var DB={w:[]},W=null,cur=0,ed=null,old=0,tm=0,lf=-1;try{DB=JSON.parse(localStorage.getItem(KEY))||DB}catch(e){}
function esc(t){return String(t||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function save(){if(W){W.at=Date.now()}try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){toast('이 기기에 저장할 수 없어요. 다 쓴 뒤 꼭 인쇄해 주세요.')}}
function toast(t){var e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){e.classList.remove('on')},3200)}
function use(w){K=KS[w.k||'op'];P=K.parts;document.body.dataset.k=w.k||'op'}
function topic(){return K.topics.filter(function(t){return t.id===W.t})[0]}
function name(w){if(w.k==='heart')return(w.to?w.to+' ':'')+KS.heart.topics.filter(function(t){return t.id===w.t})[0].t;var k=KS[w.k||'op'];return w.ti||(w.t==='own'&&w.own)||k.topics.filter(function(t){return t.id===w.t})[0].t}
function part(k){return P.filter(function(p){return p.k===k})[0]}
function art(id){return'<svg viewBox="0 0 240 220" aria-hidden="true">'+window.ART[id]+'</svg>'}
function paras(){return K.para.map(function(g){return g.map(function(k){return(W.d[k]||'').trim()}).filter(Boolean).join(' ')}).filter(Boolean)}
function text(){return paras().join('\n')}
function filled(){return W.id.filter(function(x){return x.trim()}).length}
function chosen(){return W.pick.filter(function(i){return(W.id[i]||'').trim()})}
var ko=null;function voices(){if(window.speechSynthesis)ko=speechSynthesis.getVoices().filter(function(v){return/^ko/i.test(v.lang)})[0]||null;var b=$('#bSay');if(b)b.hidden=!ko}
if(window.speechSynthesis)speechSynthesis.onvoiceschanged=voices;
function hush(){if(window.speechSynthesis)speechSynthesis.cancel()}

function show(h){$('#toast').classList.remove('on');$('#bHome').hidden=!W;M.innerHTML=h;voices();$('#steps').innerHTML=W?STEP.map(function(n,i){return'<li><button data-st="'+i+'"'+(i>W.m?' disabled':'')+(i===W.i?' aria-current="step"':'')+'>'+n+'</button></li>'}).join(''):'';}
function home(){hush();W=null;var k=DB.k||'op';use({k:k});history.replaceState(null,'',location.pathname+location.search+'#'+k);show('<h1>글쓰기 공방</h1><div class="kinds" role="group" aria-label="글 종류 고르기">'+Object.keys(KS).map(function(x){return'<button data-kd="'+x+'" aria-pressed="'+(x===k)+'">'+KS[x].n+'</button>'}).join('')+'</div><p class="lead">'+K.lead+'</p><ul class="tops">'+K.topics.map(function(t){return'<li class="'+t.id+'"><button data-t="'+t.id+'">'+art(t.id)+'<b>'+t.t+'</b></button></li>'}).join('')+'</ul>'+(DB.w.length?'<section class="mine"><h2>내가 쓴 글</h2><ul>'+DB.w.map(function(w,i){return'<li><button class="o" data-w="'+i+'"><b>'+esc(name(w))+'</b><small>'+KS[w.k||'op'].n+', '+(w.done?'완성했어요':STEP[w.i]+'까지 했어요')+'</small></button><button class="tx" data-del="'+i+'" aria-label="'+esc(name(w))+' 지우기">지우기</button></li>'}).join('')+'</ul></section>':''))}
function make(t){W={k:DB.k||'op',t:t,own:'',rd:-1,to:'',op:'',id:['','','',''],pick:[],d:{},v1:null,ck:[],ti:'',nm:DB.nm||'',pt:0,i:0,m:0,done:0};go(0)}
function go(i){hush();use(W);if(i>0&&DB.w.indexOf(W)<0){DB.w.unshift(W);DB.w=DB.w.slice(0,20)}W.i=i;W.m=Math.max(W.m,i);ed=null;old=0;if(i===3&&!W.v1)W.v1=Object.assign({},W.d);if(i===4)W.done=1;if(i>0)save();[s0,s1,s2,s3,s4][i]();scrollTo(0,0);var h=$('h2',M);if(h){h.tabIndex=-1;h.style.outline='0';h.focus({preventScroll:true})}}

function s0(){var t=topic();
 show('<section class="pp"><div class="pick">'+art(t.id)+'<div><h2>'+t.t+'</h2>'+(t.id==='own'&&!K.letter?'<p><label for="own">무엇에 대해 쓸지 적어요.</label></p><input class="big" id="own" maxlength="30" value="'+esc(W.own)+'" autocomplete="off">':'')+(K.letter?'<h3 style="margin-top:14px"><label for="to">누구에게 쓰는 편지인가요?</label></h3><input class="big" id="to" maxlength="16" placeholder="지우에게, 할머니께처럼 써요" value="'+esc(W.to)+'" autocomplete="off"><p class="tip">어른께는 ‘께’, 친구나 동생에게는 ‘에게’를 붙여요.</p>':'<h3 style="margin-top:14px">누가 읽을 글인가요?</h3><div class="rds">'+K.readers.map(function(r,i){return'<button data-rd="'+i+'" aria-pressed="'+(W.rd===i)+'">'+r[0]+'</button>'}).join('')+'</div><p class="tip">'+(W.rd<0?'읽는 사람을 떠올리면 무엇을 쓸지 정하기 쉬워요.':K.readers[W.rd][1])+'</p>')+(t.note?'<p class="care">'+t.note+'</p>':'')+'<div class="row"><button class="tx dk" data-a="home">다른 쓸거리 고르기</button><button class="go" data-a="n0">생각 모으러 가기</button></div></div></div></section>')}

function s1(){var t=topic(),pal=t.pal||K.pal,PK=['r1','d1','r2','d2'];
 show('<div class="two"><section class="mind"><div class="opin"><h2><label for="op">'+t.op+'</label></h2><input class="big" id="op" maxlength="40" placeholder="낱말로 짧게 써도 돼요" value="'+esc(W.op)+'" autocomplete="off"></div><div class="ideas">'+t.q.map(function(q,i){var n=W.pick.indexOf(i);return'<div class="idea'+(K.pick?n>=0?' on'+(n+1):'':' fx k-'+PK[i])+'"><label for="id'+i+'">'+q+'</label><input class="big" id="id'+i+'" data-id="'+i+'" maxlength="60" value="'+esc(W.id[i])+'" autocomplete="off">'+(K.pick?'<button data-pk="'+i+'">'+(n>=0?'까닭 '+(n+1)+'로 골랐어요':'까닭으로 고르기')+'</button>':'')+'</div>'}).join('')+'</div>'+(pal?'<div class="pal"><b>'+K.paln+'</b><span>'+K.palt+'</span><div class="ch">'+pal.map(function(w){return'<button data-pal="'+w+'">'+w.trim()+'</button>'}).join('')+'</div></div>':'')+'</section><aside class="pp"><h2>생각 모으기</h2><p>'+K.how+'</p><ul class="todo" id="todo"></ul><p class="ask">'+(K.letter?'<b>'+esc(W.to).trim().replace(/(에게|께)$/,'')+'</b>도 기억할 만한 일인가요?':'읽는 사람은 <b>'+K.readers[W.rd][0]+'</b>이에요. '+(K.pick?'어떤 까닭에 고개를 끄덕일까요?':'직접 보지 못한 사람도 알 수 있을까요?'))+'</p><details><summary>본보기 보기</summary><div class="exb">'+K.ex+'</div></details><div class="row"><span></span><button class="go" data-a="n1">문장 쓰러 가기</button></div></aside></div>');todo()}
function todo(){var n=filled(),L=[[W.op.trim(),K.did]];if(K.pick)L.push([n>=3,'생각을 세 가지 넘게 떠올려요 (지금 '+n+'가지)'],[chosen().length===2,'까닭 두 가지를 골라요']);else L.push([n===4,'물음 네 개에 답해요 (지금 '+n+'개)']);$('#todo').innerHTML=L.map(function(x){return'<li'+(x[0]?' class="ok"':'')+'>'+x[1]+'</li>'}).join('')}

function strip(p,on){var v=(W.d[p.k]||'').trim();return'<button class="sl k-'+p.k+(v?'':' no')+(on?' now':'')+'" data-k="'+p.k+'"><small>'+p.n+'</small><span>'+(v?esc(v):'아직 비어 있어요')+'</span></button>'}
function src(k){var x=K.src[k];return x==='op'?W.op:x==='p0'?W.id[chosen()[0]]:x==='p1'?W.id[chosen()[1]]:W.id[x]}
function s2(){var p=P[cur];
 show('<div class="two"><section class="pp k-'+p.k+'"><span class="lab">'+p.n+'</span><h2 style="margin-top:10px">'+p.job+'</h2>'+(src(p.k)?'<p class="from">모아 둔 생각: <b>'+esc(src(p.k))+'</b></p>':'')+'<textarea id="ta" maxlength="120" aria-label="'+p.n+' 쓰기">'+esc(W.d[p.k])+'</textarea><div class="ch"><span>눌러서 넣는 말</span>'+p.st.map(function(s){return'<button data-in="'+s+'" data-h="1">'+s.trim()+'</button>'}).join('')+p.en.map(function(s){return'<button data-in="'+s+'">~'+s+'</button>'}).join('')+'</div><p class="ask">'+p.ask+'</p><details><summary>본보기 보기</summary><p class="exb">'+p.ex+'</p></details><div class="row"><button class="tx dk" data-a="pv"'+(cur?'':' hidden')+'>앞 문장으로</button><span></span><button class="go" data-a="nx">'+(cur<5?'이어서 '+P[cur+1].n:'고쳐 쓰러 가기')+'</button></div></section><aside class="pp sheet"><p class="ti">문장을 이어 붙인 내 글</p><div id="sh"></div></aside></div>');sheet2()}
function sheet2(){$('#sh').innerHTML=P.map(function(p,i){return strip(p,i===cur)}).join('')}

function s3(){var H=window.CHECK(P,W.d,W.k||'op'),bad={};H.forEach(function(h){bad[h.k]=1});var ch=JSON.stringify(W.v1)!==JSON.stringify(W.d);
 show('<div class="two"><section class="pp sheet"><h2>고쳐쓰기</h2><div class="sw" role="group" aria-label="글 보기"><button data-old="0" aria-pressed="'+!old+'">지금 글</button><button data-old="1" aria-pressed="'+!!old+'">처음 쓴 글</button></div>'+P.map(function(p){var v=((old?W.v1:W.d)[p.k]||'').trim();
  if(old)return v?'<div class="sl k-'+p.k+'"><small>'+p.n+'</small>'+esc(v)+'</div>':'';
  if(ed===p.k)return'<div class="edit k-'+p.k+'"><label for="ta"><b>'+p.n+'</b></label><textarea id="ta" maxlength="120">'+esc(W.d[p.k])+'</textarea><div class="row"><span></span><button class="go" data-a="ok">다 고쳤어요</button></div></div>';
  return strip(p).replace('class="sl','class="'+(bad[p.k]?'warn ':'')+'sl')}).join('')+(old?'':'<div class="row"><button class="tx dk" id="bSay" data-a="say" hidden>소리로 들어 보기</button><span></span></div>')+'</section><aside class="pp"><h2>'+(H.length?'살펴볼 곳 '+H.length+'군데':'문장을 잘 다듬었어요')+'</h2>'+(H.length?'<p>누르면 그 문장을 고칠 수 있어요. 고치지 않아도 괜찮아요.</p><ul class="hit">'+H.map(function(h){return'<li><button data-k="'+h.k+'"><b>'+part(h.k).n+': '+h.t+'</b><small>'+h.w+'</small></button></li>'}).join('')+'</ul>':'<p class="fine">'+K.fine+'</p>')+'<fieldset class="self"><legend>내가 직접 읽고 살펴봐요</legend>'+K.self.map(function(t,i){return'<label><input type="checkbox" data-ck="'+i+'"'+(W.ck[i]?' checked':'')+'>'+t+'</label>'}).join('')+'</fieldset><p class="ask">맞춤법은 여기에서 살피지 못해요. <a href="../../common/speller/index.html" target="_blank" rel="noopener">맞춤법 검사기</a>에서 확인해요.'+(ch?' 처음 쓴 글과 견주어 보면 무엇이 나아졌는지 보여요.':'')+'</p><div class="row"><span></span><button class="go" data-a="n3">완성하러 가기</button></div></aside></div>');
 if(ed){var a=$('#ta');a.focus();a.setSelectionRange(a.value.length,a.value.length)}}

function day(){var d=new Date(W.at||Date.now());return d.getFullYear()+'년 '+(d.getMonth()+1)+'월 '+d.getDate()+'일'}
function body(){return'<div class="lines">'+paras().map(function(t){return'<p>'+esc(t)+'</p>'}).join('')+(K.letter?'<p class="sg">'+day()+'</p><p class="sg">'+esc(W.nm)+'</p>':'')+'</div>'}
function cells(){var R=[];paras().forEach(function(t){R=R.concat(window.CELLS(t,20))});if(K.letter)[day(),W.nm].forEach(function(t){if(!t)return;var r=window.CELLS(t,20)[0].slice(1),a=[];while(a.length+r.length<19)a.push('');R.push(a.concat(r))});return R}
function rows(R){return'<div class="won">'+R.map(function(r){var h='';for(var i=0;i<20;i++)h+='<i'+(/^[.,]$/.test(r[i])?' class="d"':'')+'>'+esc(r[i])+'</i>';return'<div>'+h+'</div>'}).join('')+'</div>'}
function s4(){show('<div class="two"><section class="view" id="vw"></section><aside class="pp"><h2>글을 완성해요</h2>'+(K.letter?'<p><label for="to"><b>받는 사람</b></label></p><input class="big" id="to" maxlength="16" value="'+esc(W.to)+'" autocomplete="off"><p><label for="nm"><b>쓴 사람</b><br>친구에게는 ‘하늘이가’, 어른께는 ‘김하늘 올림’처럼 써요.</label></p>':'<p><label for="ti"><b>제목</b><br>'+K.tit+'</label></p><input class="big" id="ti" maxlength="24" value="'+esc(W.ti)+'" autocomplete="off"><p><label for="nm"><b>쓴 사람</b></label></p>')+'<input class="big" id="nm" maxlength="12" value="'+esc(W.nm)+'" autocomplete="off"><p><b>종이</b></p><div class="sw" role="group" aria-label="종이 고르기"><button data-pt="0" aria-pressed="'+!W.pt+'">'+(K.letter?'편지지':K.draw?'그림 칸이 있는 종이':'줄 종이')+'</button><button data-pt="1" aria-pressed="'+!!W.pt+'">원고지</button></div><div class="row"><button class="tx dk" data-a="copy">글 복사하기</button><button class="go" data-a="print">인쇄하기</button></div><p class="ask">'+(K.letter?'인쇄한 편지를 접어 직접 전해 봐요.':'인쇄한 글을 '+K.readers[W.rd][2]+' 보여 주고 한마디를 받아 봐요.')+'</p><div class="row"><button class="tx dk" data-a="home">다른 글 쓰기</button></div></aside></div>');view()}
function head(){return K.letter?esc(W.to):esc(W.ti)}
function view(){$('#vw').innerHTML='<div class="hd"><h2>'+(head()||(K.letter?'받는 사람':'제목'))+'</h2>'+(K.letter?'':'<span>'+esc(W.nm)+'</span>')+'</div>'+(K.draw&&!W.pt?'<div class="dr">'+K.draw+' (인쇄한 뒤 그려요)</div>':'')+(W.pt?rows(cells()):body())+(K.letter?'':'<p class="fr">읽은 사람의 한마디</p>')}
function print(){var logo='<div class="cr"><img src="'+$('.logo').src+'" alt="">만든 사람: 초등교사 홍지희</div>',hd='<div class="hd"><h1>'+head()+'</h1>'+(K.letter?'':'<span>쓴 사람: '+(esc(W.nm)||'______________')+'</span>')+'</div>',fr=(K.letter?'':'<div class="fr">읽은 사람의 한마디</div>')+logo,h='';
 if(!W.pt)h='<div class="p">'+hd+(K.draw?'<div class="dr">'+K.draw+'</div>':'')+body()+fr+'</div>';
 else{var R=cells(),n=17;while(R.length<n)R.push([]);for(var i=0;i<R.length;i+=n)h+='<div class="p">'+(i?'':hd)+rows(R.slice(i,i+n))+(i+n>=R.length?fr:'')+'</div>'}
 $('#print').innerHTML=h;(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){window.print()})}

function insert(b){var a=$('#ta'),s=b.dataset.in,v=a.value;if(b.dataset.h){if(v.trim().indexOf(s.trim())===0){a.focus();return}a.value=s+v.replace(/^\s+/,'')}else{v=v.replace(/[.\s]+$/,'');a.value=v+(/^적이|^수 |^것|^보고|^궁금/.test(s)?' ':'')+s}
 W.d[P[cur].k]=a.value;save();a.focus();var e=b.dataset.h?a.value.length:v.length;a.setSelectionRange(e,e);sheet2()}
document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var d=b.dataset,i;
 if(d.kd){DB.k=d.kd;save();home();return $('[data-kd="'+d.kd+'"]').focus()}
 if(d.pal){i=lf===K.palq||lf===K.palq2?lf:K.palq;var x=$('#id'+i),v=x.value.trim();x.value=(v&&W.id[i].trim()?v+', ':'')+d.pal;W.id[i]=x.value;save();todo();x.focus();return x.setSelectionRange(99,99)}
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
 case'n0':if(K.letter){if(!W.to.trim())return $('#to').focus(),toast('받는 사람을 먼저 적어요.');return go(1)}if(W.t==='own'&&!W.own.trim())return $('#own').focus(),toast('무엇에 대해 쓸지 먼저 적어요.');if(W.rd<0)return toast('누가 읽을 글인지 골라요.');return go(1);
 case'n1':if(!W.op.trim())return $('#op').focus(),toast('맨 위 물음에 먼저 답해요.');if(!K.pick){if(filled()<3){for(i=0;i<4;i++)if(!W.id[i].trim()){$('#id'+i).focus();break}return toast('물음 세 개에는 답해야 문장을 쓸 수 있어요.')}cur=0;return go(2)}W.pick=chosen();if(W.pick.length<2)return toast('까닭 두 가지를 골라요.');cur=0;return go(2);
 case'pv':cur--;s2();return $('#ta').focus();
 case'nx':if(cur<5){cur++;s2();scrollTo(0,0);return $('#ta').focus()}
  for(i=0;i<P.length;i++)if(K.need.indexOf(P[i].k)>=0&&!(W.d[P[i].k]||'').trim()){cur=i;s2();$('#ta').focus();return toast(K.needt)}return go(3);
 case'ok':ed=null;return s3();
 case'n3':return go(4);
 case'say':hush();var u=new SpeechSynthesisUtterance(paras().join(' '));u.voice=ko;u.lang='ko-KR';u.rate=.9;return speechSynthesis.speak(u);
 case'print':return print();
 case'copy':var t=(head()?(K.letter?W.to:W.ti)+'\n\n':'')+text()+(K.letter?'\n\n'+day()+'\n'+W.nm:'');if(navigator.clipboard)return navigator.clipboard.writeText(t).then(function(){toast('글을 복사했어요.')},function(){toast('이 브라우저에서는 복사할 수 없어요.')});return toast('이 브라우저에서는 복사할 수 없어요.')}
 if(b.id==='bHome'){if(W&&W.i>0)save();return home()}
 if(b.id==='bGuide'){$('#guide').showModal();$('#gT').focus();return $('#guide').scrollTop=0}
 if(b.id==='bGC')return $('#guide').close();
 if(b.id==='bReset'){if(d.sure){DB={w:[],k:DB.k};W=null;save();delete d.sure;b.textContent='모든 글 지우기';$('#guide').close();home()}else{d.sure=1;b.textContent='한 번 더 누르면 모두 지워져요'}}});
document.addEventListener('focusin',function(e){if(e.target.dataset.id)lf=+e.target.dataset.id});
document.addEventListener('input',function(e){var t=e.target,i=t.id;if(!W)return;if(i==='own')W.own=t.value;else if(i==='to'){W.to=t.value;if(W.i===4)view()}else if(i==='op'){W.op=t.value;todo()}else if(t.dataset.id){W.id[+t.dataset.id]=t.value;todo()}else if(i==='ta'){W.d[W.i===2?P[cur].k:ed]=t.value;if(W.i===2)sheet2()}else if(t.dataset.ck)W.ck[+t.dataset.ck]=t.checked;else if(i==='ti'){W.ti=t.value;view()}else if(i==='nm'){DB.nm=W.nm=t.value;view()}if(W.i>0)save()});
if(!/github\.io$|^localhost$|^127\./.test(location.hostname)&&location.protocol!=='file:'){$('#hj-home').hidden=true;$('.tolist').hidden=true}
if(KS[location.hash.slice(1)])DB.k=location.hash.slice(1);
home();
})();
