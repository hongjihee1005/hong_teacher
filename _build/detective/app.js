(function(){
'use strict';
var C=window.CASE,$=function(q,r){return (r||document).querySelector(q)},KEY='hj-detective-'+C.id;
var NAMES=['중심 문장','사실과 의견','숨은 뜻','제목 찾기','보고서'],ORD=['첫째','둘째','셋째','넷째'];
var fresh=function(){return{on:0,step:0,max:0,key:[],fo:[],inf:[],title:0,g:'',sum:'',op:'',why:'',nm:'',miss:0}};
var S=fresh();try{S=Object.assign(fresh(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
var tries=0,msg=null,pick=null,gone=[],wait=false;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function sen(p,s){return C.paras[p].s[s]}
var koV=null;
function voices(){if(!window.speechSynthesis)return;koV=speechSynthesis.getVoices().filter(function(v){return /^ko/i.test(v.lang)})[0]||null;document.querySelectorAll('.say').forEach(function(b){b.hidden=!koV})}
if(window.speechSynthesis){speechSynthesis.onvoiceschanged=voices}
function speak(t){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.voice=koV;u.lang='ko-KR';u.rate=.95;speechSynthesis.speak(u)}

function done(i){return[S.key.length===C.paras.length,S.fo.length===C.fo.length,S.inf.length===C.inf.length,!!S.title,false][i]}
function bar(){$('#steps').innerHTML=S.on?NAMES.map(function(n,i){return'<li><button data-go="'+i+'"'+(i>S.max?' disabled':'')+(i===S.step?' aria-current="step"':'')+'>'+n+'</button></li>'}).join(''):''}

/* 지금 글에서 누를 수 있는 문장 */
function can(p){if(wait)return false;if(S.step===0)return !done(0)&&p===S.key.length;if(S.step===2)return pick!==null;return false}
function paper(){
  var h='';
  C.paras.forEach(function(P,p){
    var cur=S.step===0&&!done(0)&&(wait?p===S.key.length-1:p===S.key.length);
    h+='<p class="pa'+(cur?' on':'')+(S.step===0&&!done(0)&&!cur?' dim':'')+'"><span class="n" aria-label="'+(p+1)+'문단">'+(p+1)+'</span>';
    P.s.forEach(function(t,s){
      var c='s';
      if(S.step===0||S.step===3||S.step===4){if(S.key.length>p&&P.k===s)c+=' key'}
      if(S.step===1){C.fo.forEach(function(f,i){if(f.p===p&&f.s===s){if(i<S.fo.length)c+=' '+f.a;else if(i===S.fo.length)c+=' look'}})}
      if(S.step===2){S.inf.forEach(function(e){if(e[0]===p&&e[1]===s)c+=' ev'})}
      h+='<span class="'+c+'" data-p="'+p+'" data-s="'+s+'"'+(can(p)?' role="button" tabindex="0"':'')+'>'+esc(t)+'</span> '});
    h+='<button class="say" data-say="'+p+'" aria-label="'+(p+1)+'문단 읽어 주기" title="읽어 주기"'+(koV?'':' hidden')+'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg></button></p>';
    if(p===1)h+=window.PIC});
  $('#cols').innerHTML=h;
  var T=$('#hlT'),was=T.hidden;$('#blot').hidden=!!S.title;T.hidden=!S.title;if(S.title&&was)T.textContent=C.title;
  if(!wait&&(pick!==null||S.step===0&&!done(0)))document.body.dataset.pick=1;else delete document.body.dataset.pick;
}
function prog(n,d){var h='<ul class="prog" aria-label="'+n+'개 가운데 '+d+'개 해결">';for(var i=0;i<n;i++)h+='<li class="'+(i<d?'d':i===d?'c':'')+'"></li>';return h+'</ul>'}
function fb(){return msg?'<div class="fb '+msg[0]+'" role="status">'+(msg[2]?'<b>'+msg[2]+'</b>':'')+msg[1]+'</div>':''}
function goOn(t,a){return'<button class="go" data-a="'+(a||'on')+'">'+t+'</button>'}
function note(){
  var h='',n;
  if(S.step===0){n=S.key.length;
    if(done(0)&&!wait)h='<h3>중심 문장 네 개를 모두 찾았어요</h3>'+prog(4,4)+'<p>노란 문장만 이어 읽어도 글의 큰 줄기가 보여요.</p>'+goOn('이어서 사실과 의견','step');
    else{var q=wait?n-1:n;h='<h3>'+ORD[q]+' 문단의 중심 문장을 눌러요</h3>'+prog(4,wait?n-0:n)+'<p class="how">중심 문장은 그 문단에서 가장 하고 싶은 말이에요. 다른 문장은 중심 문장을 도와줘요.</p>'+fb()+(wait?goOn(n<4?ORD[n]+' 문단으로':'모두 모아 보기'):'')}}
  else if(S.step===1){n=S.fo.length;
    if(done(1)&&!wait)h='<h3>증거를 모두 나눴어요</h3>'+prog(6,6)+'<p><b class="bf">파란 문장</b>은 사실, <b class="bo">붉은 문장</b>은 의견이에요. 글쓴이는 사실을 들어 의견을 뒷받침해요.</p>'+goOn('이어서 숨은 뜻','step');
    else{var f=C.fo[wait?n-1:n];h='<h3>이 문장은 사실일까요, 의견일까요?</h3>'+prog(6,n)+'<p class="quo">'+esc(sen(f.p,f.s))+'</p>'+(wait?'':'<div class="two"><button class="bf" data-fo="f">사실<small>확인할 수 있어요</small></button><button class="bo" data-fo="o">의견<small>글쓴이의 생각이에요</small></button></div>')+fb()+(wait?goOn(n<6?'이어서':'모두 모아 보기'):'')}}
  else if(S.step===2){n=S.inf.length;
    if(done(2)&&!wait)h='<h3>글에 바로 쓰여 있지 않은 뜻까지 알아냈어요</h3>'+prog(3,3)+'<p>짐작한 것에는 늘 단서가 있어야 해요. 초록 문장이 찾은 단서예요.</p>'+goOn('이어서 제목 찾기','step');
    else{var x=C.inf[wait?n-1:n],ok=wait||pick!==null;h='<h3>'+esc(x.q)+'</h3>'+prog(3,n)+'<div class="opt">'+x.o.map(function(t,i){return'<button data-in="'+i+'" class="'+(ok&&i===x.a?'r':gone.indexOf(i)>=0||ok?'x':'')+'"'+(ok||gone.indexOf(i)>=0?' disabled':'')+'>'+esc(t)+'</button>'}).join('')+'</div>'+(pick!==null&&!wait?'<p><b>어떤 문장을 보고 알았나요?</b> 신문에서 단서 문장을 눌러요.</p>':'')+fb()+(wait?goOn(n<3?'이어서':'모두 모아 보기'):'')}}
  else if(S.step===3){
    h='<h3>'+(S.title?'제목을 되찾았어요':'중심 문장을 모두 담는 제목은 무엇일까요?')+'</h3><ul class="ks">'+C.paras.map(function(P,p){return'<li><b>'+(p+1)+'</b>'+esc(P.s[P.k])+'</li>'}).join('')+'</ul>';
    if(S.title)h+='<p>네 문장이 모두 이 제목으로 모여요. 좋은 제목은 글 전체의 중심 생각을 담아요.</p>'+goOn('이어서 보고서 쓰기','step');
    else h+=fb()+'<div class="opt ti">'+C.titles.map(function(t,i){return'<button data-ti="'+i+'"'+(gone.indexOf(i)>=0?' disabled class="x"':'')+'>'+esc(t.t)+'</button>'}).join('')+'</div>'}
  else{
    h='<h3>사건 보고서를 써요</h3>'+(S.g?'<p class="how">처음 예상: '+esc(S.g)+'</p>':'')+
    '<label class="fld"><span>글을 두세 문장으로 간추려요<small>노란 문장에서 꼭 필요한 말만 골라 내 말로 이어요.</small></span><textarea id="fS" rows="4" maxlength="220" data-f="sum">'+esc(S.sum)+'</textarea></label>'+
    '<div class="fld"><span>글쓴이의 의견에 대한 내 생각은요?</span><div class="rad">'+['생각이 같아요','생각이 조금 달라요'].map(function(t){return'<label><input type="radio" name="op" value="'+t+'"'+(S.op===t?' checked':'')+'>'+t+'</label>'}).join('')+'</div><label class="sr" for="fW">그렇게 생각한 까닭</label><textarea id="fW" rows="3" maxlength="160" data-f="why" placeholder="왜냐하면">'+esc(S.why)+'</textarea></div>'+
    '<label class="fld"><span>탐정 이름</span><input id="fN" class="nmi" maxlength="12" data-f="nm" value="'+esc(S.nm)+'" style="width:100%;height:46px;border:1.5px solid #8FA6A8;border-radius:8px;padding:0 12px;background:#fff" autocomplete="off"></label>'+goOn('보고서 인쇄하기','print')}
  $('#note').innerHTML=h}
function draw(foc){bar();$('#start').hidden=!!S.on;$('#desk').hidden=!S.on;document.body.dataset.step=S.on?S.step:'start';if(S.on){paper();note();if(foc){var b=$('#note .go')||$('#note button');if(b)b.focus({preventScroll:true});if(innerWidth<=860)$('#note').scrollIntoView({block:'start'})}}save()}
function go(i){S.step=i;S.max=Math.max(S.max,i);tries=0;msg=null;pick=null;gone=[];wait=false;draw();window.scrollTo(0,0);var h=$('#note h3');h.tabIndex=-1;h.focus({preventScroll:true})}
function bad(t){tries++;S.miss++;msg=['b',t]}
function good(t,b){msg=['g',t,b];tries=0;gone=[];wait=true}

function sentence(el){var p=+el.dataset.p,s=+el.dataset.s;if(!can(p))return;
  if(S.step===0){var P=C.paras[p];
    if(s===P.k){S.key.push(s);good(P.ok,'찾았어요!');draw(1)}
    else{bad(P.why[s]);if(tries===2)msg[1]+='<br>힌트: 중심 문장은 이 문단의 '+(P.k===0?'앞쪽':'뒤쪽')+'에 있어요.';
      if(tries>2){S.key.push(P.k);good(P.ok,'이 문단의 중심 문장은 노란 문장이에요.');draw(1)}else{draw();flash(p,s)}}}
  else{var x=C.inf[S.inf.length],hit=x.ev.some(function(e){return e[0]===p&&e[1]===s});
    if(hit||tries>=2){var e=hit?[p,s]:x.ev[x.ev.length-1];S.inf.push(e);var w=hit?'딱 맞는 단서예요':'단서는 초록 문장이에요';pick=null;good('‘'+esc(sen(e[0],e[1]))+'’ 이 문장이 그 까닭을 알려 줘요.',w);draw(1)}
    else{bad('이 문장만으로는 까닭을 알기 어려워요.'+(tries>0?'<br>힌트: '+x.h:''));draw();flash(p,s)}}}
function flash(p,s){var e=$('.s[data-p="'+p+'"][data-s="'+s+'"]');if(e){e.classList.add('no');e.focus({preventScroll:true})}}

document.addEventListener('click',function(ev){
  var b=ev.target.closest('button,.s');if(!b)return;var d=b.dataset;
  if(b.classList.contains('s'))return sentence(b);
  if(d.say)return speak(C.paras[+d.say].s.join(' '));
  if(d.go)return go(+d.go);
  if(d.a==='on'){wait=false;msg=null;draw();var nx=$('.s[role=button]');if(nx)nx.focus({preventScroll:true});return}
  if(d.a==='step')return go(S.step+1);
  if(d.a==='print')return report();
  if(d.fo){var f=C.fo[S.fo.length],w=f.a==='f'?'사실':'의견';if(d.fo===f.a){S.fo.push(1);good(f.t,'맞아요, '+w+'이에요.')}else{S.fo.push(0);S.miss++;good(f.t,'다시 보면 '+w+'이에요.');msg[0]='b'}return draw(1)}
  if(d.in){var x=C.inf[S.inf.length];if(+d.in===x.a){pick=x.a;tries=0;msg=null;draw();return}gone.push(+d.in);bad('글 내용과 맞지 않아요. '+x.h);return draw()}
  if(d.ti){var t=C.titles[+d.ti];if(t.ok){S.title=1;msg=null;gone=[];draw(1);$('#paper').scrollIntoView({block:'nearest'})}else{gone.push(+d.ti);bad(t.w);draw()}return}
  if(b.id==='bStart'){S.g=$('#g0').value.trim();S.on=1;return go(S.step)}
  if(b.id==='bGuide')return $('#guide').showModal();
  if(b.id==='bGC')return $('#guide').close();
  if(b.id==='bReset'){if(b.dataset.sure){S=fresh();$('#g0').value='';delete b.dataset.sure;b.textContent='처음부터 다시';$('#guide').close();wait=false;msg=null;pick=null;gone=[];tries=0;draw()}else{b.dataset.sure=1;b.textContent='한 번 더 누르면 모두 지워져요'}}
});
document.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('s')){e.preventDefault();sentence(e.target)}});
document.addEventListener('input',function(e){var t=e.target;if(t.dataset.f){S[t.dataset.f]=t.value;save()}if(t.name==='op'){S.op=t.value;save()}});
function report(){
  var r='<header><h1>사건 보고서</h1><span class="nmx">탐정 이름: '+(esc(S.nm)||'__________________')+'</span></header><h2>되찾은 제목</h2><p class="t">'+C.title+'</p><h2>찾아낸 중심 문장</h2><ol>'+C.paras.map(function(P){return'<li>'+esc(P.s[P.k])+'</li>'}).join('')+'</ol><h2>숨은 뜻과 단서</h2><ul>'+C.inf.map(function(x,i){var e=S.inf[i]||x.ev[0];return'<li>'+esc(x.o[x.a])+'<br>단서: '+esc(sen(e[0],e[1]))+'</li>'}).join('')+'</ul><h2>간추린 글</h2><div class="w">'+esc(S.sum)+'</div><h2>글쓴이의 의견에 대한 내 생각'+(S.op?': '+S.op:'')+'</h2><div class="w">'+esc(S.why)+'</div><footer><img src="'+$('.logo').src+'" alt="">만든 사람: 초등교사 홍지희</footer>';
  $('#rep').innerHTML=r;(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){window.print()})}
if(!/github\.io$|^localhost$|^127\./.test(location.hostname)&&location.protocol!=='file:'){$('#hj-home').hidden=true;$('.tolist').hidden=true}
voices();draw();
})();
