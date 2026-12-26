(function(){
'use strict';
var CS=window.CASES,KEY='hj-detective-v2',$=function(q,r){return (r||document).querySelector(q)};
var ORD=['첫째','둘째','셋째','넷째','다섯째'],BLOT='<span class="ib" role="img" aria-label="번져서 읽을 수 없는 이름"></span>';
var DB={};try{DB=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
var NUM=['','한','두','세','네','다섯','여섯'],GR=3,C=null,S=null,T=null,R=null,tries=0,msg=null,pick=null,gone=[],wait=false,shown=false;
/* 사건 하나의 기록: on 시작함, i 지금 단계, m 열린 단계, r 단계마다 푼 것, g 예상, f 쓴 글, op 고른 생각, fin 보고서까지 감 */
function fresh(){return{on:0,i:0,m:0,r:C.steps.map(function(){return[]}),g:'',f:[],op:'',nm:'',fin:0}}
function save(){if(C)DB[C.id]=S;try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function solved(){var k=pickI();return k>=0?S.r[k].length>0:S.r[0].length===size(C.steps[0])}
function pickI(){for(var i=0;i<C.steps.length;i++)if(C.steps[i].type==='pick')return i;return -1}
function stepOf(t){for(var i=0;i<C.steps.length;i++)if(C.steps[i].type===t)return i;return -1}
function nameIn(t){ /* ■■에 되찾은 이름을 넣고 받침에 맞는 조사로 */
  if(!/■■/.test(t))return esc(t);
  if(!solved())return esc(t).replace(/■■(는|를)?/g,function(m,j){return BLOT+(j||'')});
  return esc(t.replace(/■■/g,C.rev.t))}
function plain(t){return t.replace(/■■(는|를)?/g,function(m,j){return solved()?C.rev.t+(j||''):(C.un||'이것')+(j==='는'?'은':j==='를'?'을':'')})}
function sen(p,s){return C.paras[p].s[s]}
function size(s){return s.type==='key'||s.type==='order'?C.paras.length:s.type==='pick'?1:s.items.length}
function full(){return !T||R.length>=size(T)}

var koV=null;
function voices(){if(!window.speechSynthesis)return;koV=speechSynthesis.getVoices().filter(function(v){return /^ko/i.test(v.lang)})[0]||null;document.querySelectorAll('.say').forEach(function(b){b.hidden=!koV})}
if(window.speechSynthesis)speechSynthesis.onvoiceschanged=voices;
function speak(t){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.voice=koV;u.lang='ko-KR';u.rate=.95;speechSynthesis.speak(u)}
function hush(){if(window.speechSynthesis)speechSynthesis.cancel()}

window.SC=CS.map(function(c){var s=window.SCS[c.id],u=function(t){return'data:image/svg+xml,'+encodeURIComponent(t)};return{f:u(s),t:u(s.replace('viewBox="0 0 1280 760"','viewBox="510 70 760 690"'))}});
function home(){
  hush();C=S=T=R=null;delete document.body.dataset.c;delete document.body.dataset.pick;
  $('#steps').innerHTML='';$('#home').hidden=false;$('#start').hidden=$('#desk').hidden=true;$('#bList').hidden=true;
  document.body.removeAttribute('style');document.body.dataset.g=GR;
  document.querySelectorAll('#gr button').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.gr===GR)});
  var N=CS.filter(function(c){return c.g===GR}).length;$('#wall').className='wall n'+N;
  $('#wall').innerHTML=CS.map(function(c,i){if(c.g!==GR)return'';var d=DB[c.id]||{},st=d.fin?'해결':d.on?'이어서 하기':'';
    return'<li><button data-case="'+i+'"><picture><source media="(max-width:860px)" srcset="'+window.SC[i].t+'"><img src="'+window.SC[i].f+'" alt=""></picture><span class="cp"><b>'+c.name+'</b><small>'+c.kind+'</small></span>'+(st?'<i class="'+(d.fin?'fin':'')+'">'+st+'</i>':'')+'</button></li>'}).join('');
  history.replaceState(null,'','#g'+GR)}
function grade(g){GR=g;DB._g=g;save();home()}
function open(i){C=CS[i];S=Object.assign(fresh(),DB[C.id]||{});document.body.dataset.c=C.id;document.body.dataset.g=GR=C.g;if(C.col)['night','bar','um','edge','paper'].forEach(function(k,j){document.body.style.setProperty('--'+k,C.col[j])});$('#home').hidden=true;$('#bList').hidden=false;history.replaceState(null,'','#'+C.id);shown=false;
  if(S.on)go(S.i);else cover(i)}
function cover(i){
  $('#desk').hidden=true;$('#steps').innerHTML='';var s=$('#start');s.hidden=false;
  s.innerHTML='<img class="scene" src="'+window.SC[i].f+'" alt=""><div class="st-t"><p class="st-no">'+C.kind+'</p><h1>'+C.name+'</h1>'+C.lead.map(function(t){return'<p class="st-l">'+t+'</p>'}).join('')+'<fieldset class="guess"><legend>세 낱말만 먼저 보여요. 어떤 내용일까요?</legend><p class="frag">'+C.frag.map(function(t){return'<span>'+t+'</span>'}).join('')+'</p><label class="sr" for="g0">내 예상</label><input id="g0" maxlength="40" placeholder="내 예상을 써요" autocomplete="off" value="'+esc(S.g)+'"></fieldset><button class="go" id="bStart">사건 맡기</button></div>';
  window.scrollTo(0,0)}
function bar(){$('#steps').innerHTML=C.steps.map(function(s){return s.name}).concat('보고서').map(function(n,i){return'<li><button data-go="'+i+'"'+(i>S.m?' disabled':'')+(i===S.i?' aria-current="step"':'')+'>'+n+'</button></li>'}).join('')}

/* 지금 글에서 누를 수 있는 문장 */
function can(p){if(wait||!T||full())return false;if(T.type==='key')return p===R.length;return T.type==='hunt'||T.type==='inf'&&pick!==null}
function para(p,n){
  var P=C.paras[p],kt=T&&T.type==='key',cur=kt&&(wait?p===R.length-1:!full()&&p===R.length),ki=stepOf('key');
  var h='<p class="pa'+(cur?' on':'')+(kt&&!cur&&!(full()&&!wait)?' dim':'')+'"><span class="n" aria-label="'+(n+1)+(C.paper==='cards'?'번 카드':'문단')+'">'+(n+1)+'</span>';
  P.s.forEach(function(t,s){var c='s';
    if(ki>=0&&(kt||!T||T.type==='pick')&&S.r[ki].length>p&&P.k===s)c+=' key';
    if(T&&T.type==='sort')T.items.forEach(function(f,i){if(f.p===p&&f.s===s){if(f.t){if(wait&&i===R.length-1)c+=' look'}else if(i<R.length)c+=f.a?' o':' f';else if(i===R.length)c+=' look'}});
    if(T&&T.type==='word'&&!full()){var W=T.items[wait?R.length-1:R.length];if(W.p===p&&W.s===s)c+=' look'}
    if(T&&(T.type==='inf'||T.type==='hunt'))R.forEach(function(e,i){if(e[0]===p&&e[1]===s)c+=' ev'});
    if(T&&T.type==='pick'&&Array.isArray(T.list))T.list.forEach(function(e){if(e[0]===p&&e[1]===s)c+=' key'});
    h+='<span class="'+c+'" data-p="'+p+'" data-s="'+s+'"'+(can(p)?' role="button" tabindex="0"':'')+'>'+nameIn(t)+'</span> '});
  return h+'<button class="say" data-say="'+p+'" aria-label="'+(n+1)+'번 읽어 주기" title="읽어 주기"'+(koV?'':' hidden')+'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg></button></p>'}
function paper(){
  var E=$('#paper'),ok=solved(),anim=ok&&!shown,h='<div class="mast"><span>'+C.mast[0]+'</span><i></i>'+(C.mast[1]?'<span>'+C.mast[1]+'</span>':'')+'</div>',top=C.rev.at==='top';
  E.className='paper '+C.paper;
  if(top)h+='<div class="hl">'+(ok?'<h2'+(anim?' class="dry"':'')+'>'+esc(C.rev.t)+'</h2>':C.paper==='post'?'<p class="hole">'+(C.hole||'새 알림을 붙일 자리')+'</p>':'<div class="blot" role="img" aria-label="번져서 읽을 수 없는 글자">'+window.BLOT+'</div>')+'</div>';
  h+='<div class="cols">';
  if(T&&T.type==='order'&&!full()){
    h+=R.map(function(p,i){return para(p,i)}).join('')+C.mix.filter(function(p){return R.indexOf(p)<0}).map(function(p){return'<button class="pa card" data-card="'+p+'">'+C.paras[p].s.map(esc).join(' ')+'</button>'}).join('')}
  else C.paras.forEach(function(P,p){if(C.heads&&C.heads[p])h+=(p?'</div><div class="sheet">':'<div class="sheet memo">')+'<h3 class="ph">'+C.heads[p]+'</h3>';h+=para(p,p);if(C.pic&&p===C.pic)h+=window.PIC});
  if(C.heads)h+='</div>';
  if(!top)h+=ok?'<p class="tail'+(anim?' dry':'')+'">'+esc(C.rev.t)+'</p>':'<p class="torn"><span class="sr">'+(C.paper==='letter'?'이름이 찢어진 자리':'마지막 장이 찢어진 자리')+'</span></p>';
  E.innerHTML=h+'</div>';shown=ok;
  if(!wait&&T&&!full()&&(T.type==='key'||T.type==='order'||T.type==='hunt'||pick!==null))document.body.dataset.pick=1;else delete document.body.dataset.pick}
function prog(n,d){if(n<2)return'';var h='<ul class="prog" role="img" aria-label="'+n+'개 가운데 '+d+'개 해결">';for(var i=0;i<n;i++)h+='<li class="'+(i<d?'d':i===d?'c':'')+'"></li>';return h+'</ul>'}
function fb(){return msg?'<div class="fb '+msg[0]+'" role="status">'+(msg[2]?'<b>'+msg[2]+'</b>':'')+msg[1]+'</div>':''}
function goOn(t,a){return'<button class="go" data-a="'+(a||'on')+'">'+t+'</button>'}
function nextName(){return'이어서 '+(S.i+1<C.steps.length?C.steps[S.i+1].name:'보고서')}
function note(){
  if(!T)return report1();
  var n=R.length,N=size(T),fin=full()&&!wait,h='',x;
  if(T.type==='key')h=fin?'<h3>중심 문장을 모두 찾았어요</h3>'+prog(N,N):'<h3>'+ORD[wait?n-1:n]+' 문단의 중심 문장을 눌러요</h3>'+prog(N,n)+'<p class="how">중심 문장은 그 문단에서 가장 하고 싶은 말이에요. 다른 문장은 중심 문장을 도와줘요.</p>'+fb()+(wait?goOn(n<N?ORD[n]+' 문단으로':'모두 모아 보기'):'');
  else if(T.type==='order')h=fin?'<h3>차례를 모두 되찾았어요</h3>'+prog(N,N):'<h3>'+(n?ORD[n]+' 카드를 눌러요':'맨 앞에 올 카드를 눌러요')+'</h3>'+prog(N,n)+'<p class="how">‘먼저’, ‘그다음’처럼 차례를 알려 주는 말과 앞에서 한 일을 살펴봐요.</p>'+fb();
  else if(T.type==='sort'){
    if(fin)h='<h3>'+NUM[N]+' 문장을 모두 나눴어요</h3>'+prog(N,N)+(T.items[0].t?'':'<p><b class="bf">파란 문장</b>은 '+T.labels[0][0]+', <b class="bo">붉은 문장</b>은 '+T.labels[1][0]+'이에요.</p>');
    else{x=T.items[wait?n-1:n];h='<h3>'+T.q+'</h3>'+prog(N,n)+'<p class="quo">'+(x.t?esc(x.t):nameIn(sen(x.p,x.s)))+'</p>'+(wait?'':'<div class="two">'+T.labels.map(function(l,i){return'<button class="'+(i?'bo':'bf')+'" data-fo="'+i+'">'+l[0]+'<small>'+l[1]+'</small></button>'}).join('')+'</div>')+fb()+(wait?goOn(n<N?'이어서':'모두 모아 보기'):'')}}
  else if(T.type==='hunt'){
    if(fin)h='<h3>찾을 문장을 모두 찾았어요</h3>'+prog(N,N);
    else{x=T.items[wait?n-1:n];h='<h3>'+esc(x.q)+'</h3>'+prog(N,n)+(wait?'':'<p class="how">글에서 알맞은 문장을 눌러요.</p>')+fb()+(wait?goOn(n<N?'이어서':'모두 모아 보기'):'')}}
  else if(T.type==='word'){
    if(fin)h='<h3>말뜻을 모두 풀었어요</h3>'+prog(N,N);
    else{x=T.items[wait?n-1:n];h='<h3>'+esc(x.q)+'</h3>'+prog(N,n)+'<p class="quo">'+nameIn(sen(x.p,x.s))+'</p><div class="opt">'+x.o.map(function(t,i){var g=gone.indexOf(i)>=0;return'<button data-wo="'+i+'" class="'+(wait&&i===x.a?'r':g||wait?'x':'')+'"'+(wait||g?' disabled':'')+'>'+esc(t)+'</button>'}).join('')+'</div>'+fb()+(wait?goOn(n<N?'이어서':'모두 모아 보기'):'')}}
  else if(T.type==='inf'){
    if(fin)h='<h3>글에 바로 쓰여 있지 않은 뜻까지 알아냈어요</h3>'+prog(N,N)+'<p>짐작한 것에는 늘 단서가 있어야 해요. 초록 문장이 찾은 단서예요.</p>';
    else{x=T.items[wait?n-1:n];var ok=wait||pick!==null;h='<h3>'+esc(x.q)+'</h3>'+prog(N,n)+'<div class="opt">'+x.o.map(function(t,i){var g=gone.indexOf(i)>=0;return'<button data-in="'+i+'" class="'+(ok&&i===x.a?'r':g||ok?'x':'')+'"'+(ok||g?' disabled':'')+'>'+esc(t)+'</button>'}).join('')+'</div>'+(pick!==null&&!wait?'<p><b>어떤 문장을 보고 알았나요?</b> 글에서 단서 문장을 눌러요.</p>':'')+fb()+(wait?goOn(n<N?'이어서':'모두 모아 보기'):'')}}
  else{
    var L=T.list==='key'?C.paras.map(function(P,p){return[p,P.k]}):T.list;
    h='<h3>'+(n?T.okh:T.q)+'</h3><ul class="ks">'+L.map(function(e,i){return'<li><b>'+(i+1)+'</b>'+nameIn(sen(e[0],e[1]))+'</li>'}).join('')+'</ul>';
    if(!n)h+=fb()+'<div class="opt ti'+(T.opts[0].t.length>14||T.opts[0].d?' long':'')+'">'+T.opts.map(function(t,i){var g=gone.indexOf(i)>=0;return'<button data-ti="'+i+'"'+(g?' disabled class="x"':'')+'><strong>'+esc(t.t)+'</strong>'+(t.d?'<small>'+esc(t.d)+'</small>':'')+'</button>'}).join('')+'</div>'}
  if(fin)h+='<p>'+T.end+'</p>'+goOn(nextName(),'step');
  $('#note').innerHTML=h}
function report1(){
  var h='<h3>사건 보고서를 써요</h3>'+(S.g?'<p class="how">처음 예상: '+esc(S.g)+'</p>':'');
  C.fields.forEach(function(f,i){
    if(i===1&&C.op)h+='<div class="fld"><span>'+C.op[0]+'</span><div class="rad">'+C.op.slice(1).map(function(t){return'<label><input type="radio" name="op" value="'+t+'"'+(S.op===t?' checked':'')+'>'+t+'</label>'}).join('')+'</div></div>';
    if(f.draw)return h+='<div class="fld"><span>'+f.l+'<small>'+f.h+'</small></span></div>';h+='<label class="fld"><span>'+f.l+(f.h?'<small>'+f.h+'</small>':'')+'</span><textarea rows="4" maxlength="200" data-f="'+i+'"'+(f.ph?' placeholder="'+f.ph+'"':'')+'>'+esc(S.f[i]||'')+'</textarea></label>'});
  h+='<label class="fld"><span>탐정 이름</span><input class="nmi" maxlength="12" data-f="nm" value="'+esc(S.nm)+'" autocomplete="off"></label><div class="row">'+goOn('보고서 인쇄하기','print')+'<button class="tx" data-a="home">다른 사건 맡기</button></div>';
  $('#note').innerHTML=h}
function draw(foc){bar();paper();note();save();
  if(foc){var b=$('#note .go')||$('#note button');if(b)b.focus({preventScroll:true});if(innerWidth<=860)$('#note').scrollIntoView({block:'start'})}}
function go(i){hush();S.i=i;S.m=Math.max(S.m,i);T=C.steps[i]||null;R=S.r[i]||null;if(!T)S.fin=1;tries=0;msg=null;pick=null;gone=[];wait=false;$('#start').hidden=true;$('#desk').hidden=false;draw();window.scrollTo(0,0);var h=$('#note h3');h.tabIndex=-1;h.focus({preventScroll:true})}
function bad(t){tries++;msg=['b',t]}
function good(t,b){msg=['g',t,b];tries=0;gone=[];wait=true}

function sentence(el){var p=+el.dataset.p,s=+el.dataset.s;if(!can(p))return;
  if(T.type==='key'){var P=C.paras[p];
    if(s===P.k){R.push(s);good(P.ok,'찾았어요!');return draw(1)}
    bad(P.why[s]);if(tries===2)msg[1]+='<br>힌트: 중심 문장은 이 문단의 '+(P.k===0?'앞쪽':'뒤쪽')+'에 있어요.';
    if(tries>2){R.push(P.k);good(P.ok,'이 문단의 중심 문장은 노란 문장이에요.');return draw(1)}}
  else if(T.type==='hunt'){var y=T.items[R.length],on=y.hit.some(function(e){return e[0]===p&&e[1]===s});
    if(on||tries>=2){R.push(on?[p,s]:y.hit[0]);good(y.ok,on?'찾았어요!':'찾을 문장은 초록 문장이에요');return draw(1)}
    bad('물음에 맞는 문장이 아니에요.'+(tries>0?'<br>힌트: '+y.h:''))}
  else{var x=T.items[R.length],hit=x.ev.some(function(e){return e[0]===p&&e[1]===s});
    if(hit||tries>=2){var e=hit?[p,s]:x.ev[0];R.push(e);pick=null;good('‘'+esc(plain(sen(e[0],e[1])))+'’ 이 문장을 보면 알 수 있어요.',hit?'딱 맞는 단서예요':'단서는 초록 문장이에요');return draw(1)}
    bad('이 문장만으로는 알기 어려워요.'+(tries>0?'<br>힌트: '+x.h:''))}
  draw();var e2=$('.s[data-p="'+p+'"][data-s="'+s+'"]');if(e2){e2.classList.add('no');e2.focus({preventScroll:true})}}

document.addEventListener('click',function(ev){
  var b=ev.target.closest('button,.s');if(!b)return;var d=b.dataset,x;
  if(b.classList.contains('s'))return sentence(b);
  if(d.case)return open(+d.case);
  if(d.say){hush();return speak(plain(C.paras[+d.say].s.join(' ')))}
  if(d.go)return go(+d.go);
  if(d.a==='on'){wait=false;msg=null;draw();x=$('.s[role=button]')||$('#note button');if(x)x.focus({preventScroll:true});return}
  if(d.a==='step')return go(S.i+1);
  if(d.a==='home'){save();home();return window.scrollTo(0,0)}
  if(d.a==='print')return report();
  if(d.card){var p=+d.card;if(p===R.length){R.push(p);tries=0;msg=['g',C.paras[p].ok,'제자리를 찾았어요'];if(full()){wait=false;return draw(1)}}
    else bad(C.paras[p].wait+(tries>0?'<br>힌트: ‘'+esc(C.paras[R.length].s[0].split(' ').slice(0,3).join(' '))+'’로 시작하는 카드를 살펴봐요.':''));draw();x=$('[data-card]');if(x)x.focus({preventScroll:true});return}
  if(d.fo){x=T.items[R.length];var ok=+d.fo===x.a;R.push(ok?1:0);good(x.w,(ok?'맞아요. 답은 ‘':'다시 보면 답은 ‘')+T.labels[x.a][0]+'’');if(!ok)msg[0]='b';return draw(1)}
  if(d.in){x=T.items[R.length];if(+d.in===x.a){pick=x.a;tries=0;msg=null}else{gone.push(+d.in);bad('글 내용과 맞지 않아요. '+x.h)}return draw()}
  if(d.wo){x=T.items[R.length];if(+d.wo===x.a){R.push(x.a);good(x.w,'맞아요!');return draw(1)}gone.push(+d.wo);bad('알맞은 뜻이 아니에요. '+x.h);return draw()}
  if(d.gr)return grade(+d.gr);
  if(d.ti){x=T.opts[+d.ti];if(x.ok){R.push(+d.ti);msg=null;gone=[];draw(1);if(innerWidth<=860)($('.hl')||$('.tail')).scrollIntoView({block:'center'});else if(C.rev.at==='end')$('.tail').scrollIntoView({block:'nearest'});}else{gone.push(+d.ti);bad(x.w);draw()}return}
  if(b.id==='bStart'){S.g=$('#g0').value.trim();S.on=1;return go(0)}
  if(b.id==='bList'){save();home();return window.scrollTo(0,0)}
  if(b.id==='bGuide'){$('#guide').showModal();$('#gT').focus();$('#guide').scrollTop=0;return}
  if(b.id==='bGC')return $('#guide').close();
  if(b.id==='bReset'){if(b.dataset.sure){DB={_g:GR};C=null;save();delete b.dataset.sure;b.textContent='모든 기록 지우기';$('#guide').close();home()}else{b.dataset.sure=1;b.textContent='한 번 더 누르면 모두 지워져요'}}
});
document.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('s')){e.preventDefault();sentence(e.target)}});
document.addEventListener('input',function(e){var t=e.target,k=t.dataset.f;if(k==='nm'){S.nm=t.value;save()}else if(k!==undefined){S.f[+k]=t.value;save()}if(t.name==='op'){S.op=t.value;save()}});
function report(){
  var ki=stepOf('key'),oi=stepOf('order'),ii=stepOf('inf'),h='<header><h1>사건 보고서</h1><span class="nmx">탐정 이름: '+(esc(S.nm)||'__________________')+'</span></header><p class="cn">'+C.name+'</p><h2>'+C.rev.label+'</h2><p class="t">'+esc(C.rev.t)+'</p>';
  if(ki>=0||oi>=0)h+='<h2>'+(ki>=0?'찾아낸 중심 문장':'되찾은 차례')+'</h2><ol>'+C.paras.map(function(P){return'<li>'+nameIn(P.s[ki>=0?P.k:0])+'</li>'}).join('')+'</ol>';
  h+='<h2>알아낸 것과 단서</h2><ul>'+C.steps[ii].items.map(function(x,i){var e=S.r[ii][i]||x.ev[0];return'<li>'+esc(x.o[x.a])+'<br>단서: '+nameIn(sen(e[0],e[1]))+'</li>'}).join('')+'</ul>';
  C.fields.forEach(function(f,i){h+='<h2>'+f.l+(i===1&&C.op&&S.op?': '+S.op:'')+'</h2><div class="w'+(f.draw?' dr':'')+'">'+esc(S.f[i]||'')+'</div>'});
  $('#rep').innerHTML=h+'<footer><img src="'+$('.logo').src+'" alt="">만든 사람: 초등교사 홍지희</footer>';
  (document.fonts?document.fonts.ready:Promise.resolve()).then(function(){window.print()})}
$('#gTab').innerHTML=CS.slice().sort(function(a,b){return a.g-b.g}).map(function(c){return'<tr><td class="gg">'+c.g+'학년</td><th>'+c.name+'</th><td>'+c.kind+'. '+c.steps.map(function(s){return s.name}).join(', ')+'<br><small>'+c.std.map(function(k){return'['+(c.g<3?2:c.g<5?4:6)+'국'+k+'] '+window.STD[(c.g<3?2:c.g<5?4:6)+k]}).join('<br>')+'</small></td></tr>'}).join('');
if(!/github\.io$|^localhost$|^127\./.test(location.hostname)&&location.protocol!=='file:'){$('#hj-home').hidden=true;$('.tolist').hidden=true}
voices();
var at=CS.map(function(c){return'#'+c.id}).indexOf(location.hash);GR=+(/^#g([1-6])$/.exec(location.hash)||[])[1]||DB._g||3;if(at>=0)open(at);else home();
})();
