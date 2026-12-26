(function(){
'use strict';
var KEY='hj-soundtown-v1',$=function(q,r){return(r||document).querySelector(q)},M=$('#main'),H=null,LN=null,HOUSES,STORY,WS,st=0,T={},tm=0,STEP=['소리 알기','합쳐 읽기','듣고 만들기','읽고 찾기'];
var DB={h:{}};try{DB=JSON.parse(localStorage.getItem(KEY))||DB}catch(e){}
function lane(id){LN=LANES.filter(function(l){return l.id===id})[0]||LANES[0];HOUSES=LN.houses;STORY=LN.story;WS=wl(HOUSES);DB.l=LN.id;document.body.dataset.l=LN.id;$('#gL').textContent='· '+LN.nm}
function wl(hs){return hs.reduce(function(a,h){return a.concat(h.on.map(function(o){return W(h,o)}))},[])}
/* 섞어 읽기 집(mx = 앞뒤 자음)은 on이 가운데 모음. 만들기는 두 바퀴 */
function W(h,o){return h.mx?h.mx[0]+o+h.mx[1]:o+h.id}
function qn(h){return h.mx?h.on.length*2:4}
function hv(w){return H&&H.mx?w[0]+'<i>'+w[1]+'</i>'+w[2]:'<i>'+w[0]+'</i>'+w.slice(1)}
function rec(id){return DB.h[id]=DB.h[id]||{r:[],m:0,f:0}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}}
function done(id){var r=rec(id),h=HOUSES.filter(function(h){return h.id===id})[0],n=h.on.length;return r.r.length>=n&&r.m>=qn(h)&&r.f>=n}
function all(){return HOUSES.every(function(h){return done(h.id)})}
function shuf(a){a=a.slice();for(var i=a.length;i--;){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function toast(t){var e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){e.classList.remove('on')},3000)}
function pic(w,c){return'<svg class="'+(c||'pic')+'" viewBox="0 0 100 100" aria-hidden="true">'+ART[w]+'</svg>'}

/* 소리: 차례 목록을 받아 이어서 냄. 문자열은 녹음, 숫자는 쉬는 시간(ms) */
var AC=null,B={},live=[],run=0;
function buf(k){return B[k]||(B[k]=new Promise(function(ok,no){var s=atob(VOICE[k]),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);AC.decodeAudioData(u.buffer,ok,no)}))}
function play(seq){hush();var me=++run;if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();AC.resume();
 return Promise.all(seq.filter(function(x){return typeof x==='string'}).map(buf)).then(function(bs){if(me!==run)return;var t=AC.currentTime+.05,t0=t,i=0,ends=0;seq.forEach(function(x){if(typeof x==='number'){t+=x/1000;return}var b=bs[i++],n=AC.createBufferSource();n.buffer=b;n.connect(AC.destination);n.start(t);live.push(n);
   var a=t;live.push(setTimeout(function(){mark(x,1)},(a-t0)*1000+50),setTimeout(function(){mark(x,0)},(a+b.duration-t0)*1000+40));t+=b.duration;ends=t});
  return new Promise(function(ok){live.push(setTimeout(ok,(ends-t0)*1000+60))})}).catch(function(){toast('이 기기에서 소리를 낼 수 없어요.')})}
function hush(){run++;live.forEach(function(x){if(typeof x==='object'&&x.stop){try{x.stop()}catch(e){}}else clearTimeout(x)});live=[];document.querySelectorAll('.snd').forEach(function(e){e.classList.remove('snd')})}
function mark(k,on){document.querySelectorAll('[data-s="'+k+'"]').forEach(function(e){e.classList.toggle('snd',!!on)})}

/* 집 그림: 창 넷, 읽어 낸 낱말의 창에 불이 켜짐 */
function house(h,big){var r=rec(h.id),lit=r.r,at=h.mx?[[83,92],[34,186],[132,186]]:[[34,92],[132,92],[34,186],[132,186]],s='<path fill="'+h.d+'" d="'+{a:'M4 82L120 6l116 76z',i:'M4 82Q22 6 120 6t116 76z',o:'M4 82L40 20h160l36 62z',e:'M4 82V62h40V42h40V22h72v20h40v20h40v20z',m:'M4 82L42 34 80 62 120 8 160 62 198 34 236 82z',u:'M4 82V16l116 38 116-38v66z'}[LN.id]+'"/><path fill="'+h.d+'" d="M172 '+(LN.id==='a'?14:0)+'h24v44h-24z"/><path fill="'+h.c+'" d="M18 82h204v258H18z"/><path fill="'+h.d+'" d="M18 82h204v7H18zM18 274h204v5H18z"/>';
 h.on.forEach(function(o,i){var w=W(h,o),on=lit.indexOf(o)>=0,X=at[i][0],Y=at[i][1];s+='<g class="wd'+(on?' lit':'')+'" data-win="'+w+'"><path fill="'+(on?'#FFE3A3':'#1B2142')+'" d="M'+X+' '+Y+'h74v76h-74z"/>'+(on?'<g transform="translate('+(X+6)+' '+(Y+8)+') scale(.62)">'+ART[w]+'</g>':'<path stroke="'+h.d+'" stroke-width="4" d="M'+(X+37)+' '+Y+'v76M'+X+' '+(Y+38)+'h74"/>')+'<path fill="none" stroke="#F4EEDF" stroke-width="5" d="M'+X+' '+Y+'h74v76h-74z"/></g>'});
 var ok=done(h.id);
 return'<svg class="hs" viewBox="0 0 240 344" aria-hidden="true">'+s+'<path fill="'+(ok?'#FFE3A3':h.d)+'" d="M94 344v-46q0-10 10-10h32q10 0 10 10v46z"/><circle cx="138" cy="320" r="3" fill="'+(ok?h.d:'#F4EEDF')+'"/><path fill="#F4EEDF" d="M28 292h56v34H28z"/><text x="56" y="317" text-anchor="middle" font-size="27" fill="#1D2230">'+h.id+'</text></svg>'}

function shell(h){hush();stopRec();$('#toast').classList.remove('on');M.innerHTML=h;scrollTo(0,0);$('#bTown').hidden=!H&&M.dataset.v!=='story'}
function town(){H=null;M.dataset.v='town';var n=HOUSES.reduce(function(a,h){return a+rec(h.id).r.length},0);
 shell('<section class="town"><div class="ttl"><h1>영어 소리 마을</h1><p>글자의 소리를 이어 낱말을 읽으면 창에 불이 켜져요. 어느 집부터 갈까요?</p><nav class="lanes" aria-label="골목 고르기">'+LANES.map(function(l){return'<button data-l="'+l.id+'"'+(l===LN?' aria-current="true"':'')+'>'+l.nm.replace(' 골목','<span class="gk"> 골목</span>')+'</button>'}).join('')+'</nav></div><ul class="row3">'+HOUSES.map(function(h){var r=rec(h.id);return'<li><button data-h="'+h.id+'" aria-label="'+h.id+' 집, 불 켜진 창 '+r.r.length+'개">'+house(h)+'</button></li>'}).join('')+'</ul><div class="road"><p><b>'+LN.nm+'</b><span>불 켜진 창 '+n+' / 12</span></p><button class="go'+(all()||DB.o?'':' off')+'" data-a="story">골목 이야기 읽기</button></div></section>')}
function open(id){H=HOUSES.filter(function(h){return h.id===id})[0];var r=rec(id),n=H.on.length;M.dataset.v='house';go(r.r.length>=n?r.m>=qn(H)?r.f>=n?0:3:2:0)}
function go(i){st=i;T={};var r=rec(H.id);
 shell('<section class="home" style="--c:'+H.c+';--d:'+H.d+'"><div class="front" id="front">'+house(H)+'</div><div class="desk"><ol class="steps">'+STEP.map(function(n,j){return'<li><button data-st="'+j+'"'+(j===i?' aria-current="step"':'')+'>'+n+'</button></li>'}).join('')+'</ol><div id="pn"></div></div></section>');[p0,p1,p2,p3][i]()}
function pn(h){$('#toast').classList.remove('on');$('#pn').innerHTML=h}
function front(){$('#front').innerHTML=house(H)}

/* 1 소리 알기 */
function p0(){T.seen=T.seen||{};var ks=H.on.concat(H.mx||[H.id[0],H.id[1],H.id]).filter(function(k,i,a){return a.indexOf(k)===i}),n=ks.filter(function(k){return T.seen[k]}).length,k=T.k,vw=function(x){return H.mx?H.on.indexOf(x)>=0:x===H.id[0]},pr=H.mx?H.on[(H.on.indexOf(k)+1)%H.on.length]:PAIR[k];if(H.mx&&!vw(k))pr='';
 pn('<h2>글자를 눌러 소리를 들어 봐요</h2><div class="tiles">'+ks.map(function(x){return'<button class="tile '+(vw(x)?'v':x===H.id?'r':'')+(k===x?' now':'')+(T.seen[x]?' ok':'')+'" data-let="'+x+'" data-s="'+sk(x)+'">'+x+'</button>'}).join('')+'</div><div class="tip" aria-live="polite">'+(k?'<b class="en">'+k+'</b><div><p>'+TIP[k][0]+'</p><p class="sub">'+TIP[k][1]+'</p>'+(pr?'<button class="lt" data-pair="'+k+'">'+(H.mx?W(H,k)+', '+W(H,pr)+' 견주어':pr+', '+k+' 번갈아')+' 듣기</button>':'')+'</div>':H.mx?'<p>앞뒤 글자는 그대로이고 가운데 글자만 바뀌는 집이에요. 가운데 소리 셋을 먼저 견주어 들어요.</p>':'<p>이름이 아니라 소리를 들어요. '+[['y','와이'],['c','씨'],['w','더블유'],['s','에스'],['j','제이'],['m','엠'],['r','아르']].filter(function(x){return ks.indexOf(x[0])>=0}).map(function(x){return x[0]+'의 이름은 ‘'+x[1]+'’'})[0]+'이지만 낱말 속에서는 다른 소리가 나요.</p>')+'</div><div class="foot"><span>들어 본 소리 '+n+' / '+ks.length+'</span><button class="go" data-st="1">이어서 합쳐 읽기</button></div>')}
function sk(x){return x.length>1?x:'_'+x}

/* 2 합쳐 읽기 */
function p1(){var r=rec(H.id),o=T.o||(T.o=H.on.filter(function(x){return r.r.indexOf(x)<0})[0]||H.on[0]),w=W(H,o),f=H.mx?w[0]:o,e=H.mx?w.slice(1):H.id;T.v=T.ok?0:100;
 pn('<h2>'+(T.ok?'소리가 이어져 낱말이 되었어요':'손잡이를 끝까지 밀어 두 소리를 이어요')+'</h2><div class="tiles sm">'+H.on.map(function(x){return'<button class="tile'+(x===o?' now':'')+(r.r.indexOf(x)>=0?' ok':'')+'" data-on="'+x+'">'+x+'</button>'}).join('')+'</div><div class="rail'+(T.ok?' join':'')+'" id="rail"><span class="big" id="ot" data-s="_'+f+'">'+f+'</span><span class="big r" id="rt" data-s="'+e+'">'+(H.mx?'<i>'+e[0]+'</i>'+e[1]:e)+'</span></div>'+
 (T.ok?'<div class="got">'+pic(w)+'<div><b class="en">'+w+'</b><span>'+KO[w]+'</span></div><button class="lt" data-p="'+w+'">낱말 듣기</button></div><div class="mic" id="mic">'+mic()+'</div><div class="foot"><button class="lt" data-a="again">다시 이어 보기</button><button class="go" data-a="nx">'+(r.r.length>=H.on.length?'이어서 듣고 만들기':'다른 글자 고르기')+'</button></div>'
 :'<label class="sl"><span>글자 사이</span><input type="range" id="sl" min="0" max="100" value="100" aria-label="첫소리와 끝소리 사이, 왼쪽 끝이면 붙어요"></label><p class="sub">놓을 때마다 소리가 나요. 가까울수록 쉬는 틈이 짧아져요.</p><div class="foot"><button class="lt" data-a="auto">저절로 이어 보기</button><span></span></div>'));if(!T.ok)place(100)}
function place(v){T.v=v;var a=$('#ot');if(a)a.style.marginRight=(v*1.8/200*Math.min(innerWidth*.3,200)).toFixed(0)+'px'}
function blend(v){var o=T.o,w=W(H,o),f='_'+w[0],e=w.slice(1);if(v>5)return play([f,Math.round(v*8),e]);place(0);return play([f,e,350,w]).then(function(){if(T.o===o&&st===1)joined()})}
function joined(){var r=rec(H.id),n=r.r.indexOf(T.o)<0;if(n){r.r.push(T.o);save()}T.ok=1;p1();if(n){front();var g=$('[data-win="'+W(H,T.o)+'"]');if(g)g.classList.add('pop')}}
/* 내 목소리: 이 기기 안에서만 듣고 저장하지 않음 */
var MR=null,MS=null,MU='';
function mic(){return!(navigator.mediaDevices&&window.MediaRecorder)?'':MR?'<b>듣고 있어요. 낱말을 읽어 봐요.</b><button class="lt" data-a="stop">다 읽었어요</button>':'<button class="lt" data-a="rec">'+(MU?'다시 녹음하기':'내 목소리 녹음하기')+'</button>'+(MU?'<button class="lt" data-a="mine">내 목소리 듣기</button><span class="sub">낱말 듣기와 번갈아 들어 봐요.</span>':'<span class="sub">저장하지 않아요.</span>')}
function micUp(){var e=$('#mic');if(e)e.innerHTML=mic()}
function startRec(){hush();navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){if(!$('#mic')){s.getTracks().forEach(function(t){t.stop()});return}var c=[];MS=s;MR=new MediaRecorder(s);MR.ondataavailable=function(e){c.push(e.data)};MR.onstop=function(){s.getTracks().forEach(function(t){t.stop()});if(MU)URL.revokeObjectURL(MU);MU=c.length?URL.createObjectURL(new Blob(c,{type:c[0].type})):'';MR=null;micUp()};MR.start();micUp();setTimeout(function(){if(MR&&MS===s)stopRec()},4000)}).catch(function(){toast('마이크를 쓸 수 없어요. 옆 친구에게 읽어 줘도 좋아요.')})}
function stopRec(){if(MR&&MR.state!=='inactive')MR.stop()}

/* 3 듣고 만들기: 앞 두 문제는 첫소리만, 뒤 두 문제는 끝소리도 고름 */
function p2(){if(!T.q){T.q=shuf(H.on);if(H.mx){var q2=shuf(H.on);if(q2[0]===T.q[2])q2.reverse();T.q=T.q.concat(q2)}T.i=0;T.miss=0}if(T.i>=qn(H))return fin(2);if(H.mx)return p2m();var two=T.i>1,a=T.a||'',r=T.r||(two?'':H.id);
 pn('<h2>들은 낱말을 글자로 만들어요</h2><div class="ask"><button class="spk" data-a="hear"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9v6h4l6 5V4L8 9z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M17 8.500q3 3.500 0 7M19.500 6q5 6 0 12"/></svg>낱말 듣기</button><span>'+(T.i+1)+' / 4</span></div><div class="rail join"><span class="big slot'+(a?'':' em')+'">'+(a||'')+'</span><span class="big r slot'+(r?'':' em')+'">'+r+'</span></div><p class="say '+(T.s||'')+'" aria-live="polite">'+(T.msg||(two?'첫소리와 끝소리를 하나씩 골라요.':'끝소리 '+H.id+' 앞에 올 첫소리를 골라요.'))+'</p>'+(T.s==='good'?'':'<div class="tiles sm">'+H.on.map(function(x){return'<button class="tile'+(a===x?' now':'')+'" data-ma="'+x+'">'+x+'</button>'}).join('')+(two?'<i class="gap"></i>'+H.alt.map(function(x){return'<button class="tile r'+(T.r===x?' now':'')+'" data-mr="'+x+'">'+x+'</button>'}).join(''):'')+'</div>')+'<div class="foot">'+(T.s==='bad'?'<button class="lt" data-p="'+T.built+'">내가 만든 말 듣기</button>':'<span></span>')+(T.s==='good'?'<button class="go" data-a="nq">'+(T.i<3?'이어서 다음 낱말':'이어서 읽고 찾기')+'</button>':'<button class="go" data-a="chk">맞는지 보기</button>')+'</div>')}
function p2m(){var a=T.a||'',f='<span class="big">',g=T.s==='good';
 pn('<h2>듣고 가운데 소리를 찾아요</h2><div class="ask"><button class="spk" data-a="hear"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9v6h4l6 5V4L8 9z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M17 8.500q3 3.500 0 7M19.500 6q5 6 0 12"/></svg>낱말 듣기</button><span>'+(T.i+1)+' / '+qn(H)+'</span></div><div class="rail mid">'+f+H.mx[0]+'</span><span class="big slot'+(a?'':' em')+'"><i>'+a+'</i></span>'+f+H.mx[1]+'</span></div><p class="say '+(T.s||'')+'" aria-live="polite">'+(T.msg||'가운데 빈칸에 들어갈 글자를 골라요.')+'</p>'+(g?'':'<div class="tiles sm">'+H.on.map(function(x){return'<button class="tile v'+(a===x?' now':'')+'" data-ma="'+x+'">'+x+'</button>'}).join('')+'</div>')+'<div class="foot">'+(T.s==='bad'?'<button class="lt" data-p="'+T.built+'">내가 만든 말 듣기</button>':'<span></span>')+(g?'<button class="go" data-a="nq">'+(T.i<qn(H)-1?'이어서 다음 낱말':'이어서 읽고 찾기')+'</button>':'<button class="go" data-a="chk">맞는지 보기</button>')+'</div>')}
function check(){var r=T.r||(T.i>1&&!H.mx?'':H.id),w=W(H,T.q[T.i]);if(!T.a||!r)return toast('빈칸에 글자를 넣어요.');T.built=H.mx?W(H,T.a):T.a+r;if(T.built===w){T.s='good';T.msg='맞아요. <b class="en">'+w+'</b>, 뜻은 ‘'+KO[w]+'’'+(bat(KO[w])?'이에요.':'예요.');var c=rec(H.id);if(!T.miss)c.m=Math.max(c.m,T.i+1);c.m=Math.max(c.m,T.i+1);save();play([w])}else{T.s='bad';T.msg='지금 만든 말은 <b class="en">'+T.built+'</b>이에요. '+(H.mx?'가운데 소리를':T.a!==w[0]?r!==H.id?'첫소리와 끝소리를':'첫소리를':r[0]!==H.id[0]?'가운데 소리를':'끝소리를')+' 다시 견주어 들어 봐요.';T.miss++;play([T.built,500,w])}p2()}
function bat(w){return(w.charCodeAt(w.length-1)-44032)%28>0}

/* 4 읽고 찾기: 소리 없이 읽고 그림 고르기. 첫소리만 다른 것, 끝소리만 다른 것을 섞음 */
function p3(){if(!T.q){T.q=shuf(H.on);T.i=0}var n=T.q.length;if(T.i>=n)return fin(3);var w=W(H,T.q[T.i]);
 if(!T.c){var ok=function(x){return x!==w&&!CLASH.some(function(c){c=c.split(' ');return c.indexOf(x)>=0&&c.indexOf(w)>=0})},a=shuf(WS.filter(function(x){return ok(x)&&x.slice(1)===w.slice(1)})).slice(0,2),al=LANES.slice(0,LANES.indexOf(LN)+1).reduce(function(a,l){return a.concat(wl(l.houses))},[])/* 둘째 골목부터는 앞 골목 낱말도 섞음 */,b=shuf(al.filter(function(x){return ok(x)&&x[0]===w[0]&&x[2]===w[2]&&x[1]!==w[1]}));if(H.mx){a=wl([H]).filter(function(x){return x!==w});b=shuf(al.filter(function(x){return ok(x)&&a.indexOf(x)<0&&x[0]!==w[0]&&x.slice(1)===w.slice(1)}))}/* 섞어 읽기: 그 집 낱말 셋 + 첫소리만 다른 낱말 */if(!b.length)b=shuf(al.filter(function(x){return ok(x)&&x[0]===w[0]&&(!H.mx||x[2]!==w[2])}));if(!b.length)b=shuf(WS.filter(function(x){return ok(x)&&x.slice(1)!==w.slice(1)}));T.c=shuf([w,b[0]].concat(a))}
 pn('<h2>소리 내어 읽고 알맞은 그림을 찾아요</h2><div class="rail join one"><span class="big">'+w[0]+'</span><span class="big r">'+(H.mx?'<i>'+w[1]+'</i>'+w[2]:H.id)+'</span></div><div class="cards">'+T.c.map(function(x){var o=T.out&&T.out.indexOf(x)>=0;return'<button data-pick="'+x+'"'+(o||T.s==='good'?' disabled':'')+' class="'+(o?'no':T.s==='good'&&x===w?'yes':'')+'" aria-label="'+KO[x]+'">'+pic(x)+'<span>'+KO[x]+'</span></button>'}).join('')+'</div><p class="say '+(T.s||'')+'" aria-live="polite">'+(T.msg||'먼저 스스로 읽어 봐요. 소리는 고른 뒤에 나와요.')+'</p><div class="foot"><span>'+(T.i+1)+' / '+n+'</span>'+(T.s==='good'?'<button class="go" data-a="nq">'+(T.i<n-1?'이어서 다음 낱말':'이어서 마치기')+'</button>':'')+'</div>')}
function pick(x){var w=W(H,T.q[T.i]);if(x===w){T.s='good';T.msg='맞아요. '+KO[w]+', <b class="en">'+w+'</b>';var c=rec(H.id);c.f=Math.max(c.f,T.i+1);save();play([w])}else{T.s='bad';(T.out=T.out||[]).push(x);T.msg='그 그림은 <b class="en">'+x+'</b>이에요. '+['첫','가운데','끝'].filter(function(n,i){return x[i]!==w[i]}).map(function(n){return n+' 글자'}).join('와 ')+'를'+' 다시 봐요.';play([x])}p3()}
function fin(k){if(k===2)return go(3);front();var ok=done(H.id),nx=HOUSES.filter(function(h){return!done(h.id)})[0];pn('<h2>'+(ok?H.id+' 집에 불이 모두 켜졌어요':'잘 읽었어요')+'</h2><p>창 안의 낱말을 처음부터 끝까지 소리 내어 읽어 봐요. 누르면 소리를 들을 수 있어요.</p><ul class="wl">'+H.on.map(function(o){var w=W(H,o);return'<li><button data-p="'+w+'" data-s="'+w+'">'+pic(w)+'<b class="en">'+hv(w)+'</b></button></li>'}).join('')+'</ul>'+(ok?'':'<p class="say">'+(rec(H.id).r.length<H.on.length?'‘합쳐 읽기’에서 남은 창의 불을 켜요.':'‘듣고 만들기’를 마치면 문에도 불이 켜져요.')+'</p>')+'<div class="foot"><button class="lt" data-st="0">처음부터 다시</button>'+(ok?nx?'<button class="go" data-h="'+nx.id+'">'+nx.id+' 집으로 가기</button>':'<button class="go" data-a="story">골목 이야기 읽기</button>':'<button class="go" data-st="'+(rec(H.id).r.length<H.on.length?1:2)+'">남은 것 하러 가기</button>')+'</div>')}

/* 골목 이야기 */
var si=0;function scene(k){return'<svg class="sc" viewBox="0 0 300 180" aria-hidden="true"><path fill="#F6E7C8" d="M-100-90h500v270h-500z"/><path fill="#E7CF9F" d="M-100 146h500v124h-500z"/>'+SCENE[k]+'</svg>'}
function word(w){var x=w.toLowerCase().replace(/\W/g,''),k=KO[x]?x:'w_'+x;return'<button class="wv'+(KO[x]?'':' sw')+'" data-p="'+k+'" data-s="'+k+'">'+w+'</button>'}
function story(){H=null;M.dataset.v='story';var s=STORY[si];shell('<section class="book"><div class="pg">'+scene(s.k)+'<div class="tx"><p class="ln">'+s.t.split(' ').map(word).join(' ')+'</p><p class="sub">먼저 스스로 읽고, 막히는 낱말만 눌러 들어요. 옅은 글자는 통째로 익히는 낱말이에요.</p><div class="acts"><button class="lt" data-p="'+s.k+'">문장 듣기</button><button class="lt" data-a="ko">뜻 보기</button><span id="ko"></span></div></div></div><div class="foot"><button class="lt" data-a="sp"'+(si?'':' hidden')+'>앞 장</button><span>'+(si+1)+' / '+STORY.length+'</span><button class="go" data-a="sn">'+(si<STORY.length-1?'이어서 다음 장':LANES[LANES.indexOf(LN)+1]?LANES[LANES.indexOf(LN)+1].nm+'으로 가기':'마을로 돌아가기')+'</button></div></section>')}

function print(k){var cr='<div class="cr"><img src="'+$('.logo').src+'" alt="">만든 사람: 초등교사 홍지희</div>';
 $('#print').innerHTML=k==='card'?'<div class="p"><div class="pc">'+WS.map(function(w){return'<div>'+pic(w)+'<b class="en">'+(HOUSES[0].mx?w[0]+'<i>'+w[1]+'</i>'+w[2]:'<i>'+w[0]+'</i>'+w.slice(1))+'</b></div>'}).join('')+'</div>'+cr+'</div>':'<div class="p"><h1>'+LN.nm+' 이야기</h1><div class="hd"><span>이름 ____________</span><span>읽은 횟수 ☐ ☐ ☐ ☐ ☐</span></div><div class="ps">'+STORY.map(function(s){return'<div>'+scene(s.k)+'<p class="en">'+s.t+'</p></div>'}).join('')+'</div>'+cr+'</div>';
 $('#guide').close();document.fonts.ready.then(function(){window.print()})}

document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var d=b.dataset;
 if(d.let){T.k=d.let;T.seen[d.let]=1;play([sk(d.let)]);p0();return $('[data-let="'+d.let+'"]').focus()}
 if(d.p)return void play([d.p]);
 if(d.l){lane(d.l);save();town();return $('[data-l="'+d.l+'"]').focus()}
 if(d.pair&&H.mx){var q=H.on[(H.on.indexOf(d.pair)+1)%H.on.length];return void play(['_'+d.pair,300,W(H,d.pair),650,'_'+q,300,W(H,q)])}
 if(d.pair)return void play(['_'+PAIR[d.pair],450,'_'+d.pair,700,'_'+PAIR[d.pair],450,'_'+d.pair]);
 if(d.h)return open(d.h);
 if(d.st)return go(+d.st);
 if(d.on){hush();stopRec();MU='';T.o=d.on;T.ok=0;p1();return $('#sl').focus()}
 if(d.ma||d.mr){if(d.ma)T.a=d.ma;else T.r=d.mr;T.s='';T.msg='';play([d.ma?'_'+d.ma:d.mr]);p2();return $(d.ma?'[data-ma="'+d.ma+'"]':'[data-mr="'+d.mr+'"]').focus()}
 if(d.pick)return pick(d.pick);
 if(d.pr)return print(d.pr);
 switch(d.a){
 case'auto':var o=T.o,step=[100,45,0],go1=function(i){if(T.o!==o||st!==1||T.ok||!$('#sl'))return;$('#sl').value=step[i];place(step[i]);blend(step[i]).then(function(){if(i<2)setTimeout(function(){go1(i+1)},350)})};return go1(0);
 case'again':T.ok=0;p1();return;
 case'nx':MU='';var r=rec(H.id);if(r.r.length>=H.on.length)return go(2);T.o='';T.ok=0;return p1();
 case'rec':return startRec();case'stop':return stopRec();case'mine':hush();return void new Audio(MU).play();
 case'hear':return void play([W(H,T.q[T.i])]);
 case'chk':return check();
 case'nq':T.i++;T.a=T.r=T.s=T.msg='';T.c=T.out=null;if(st===2){p2();if(st===2&&T.i<qn(H))play([W(H,T.q[T.i])])}else p3();return;
 case'story':if(!(all()||DB.o))return toast('집마다 불을 모두 켜면 이야기를 읽을 수 있어요.');si=0;return story();
 case'sp':si--;return story();case'sn':if(si<STORY.length-1){si++;return story()}if(LANES[LANES.indexOf(LN)+1])lane(LANES[LANES.indexOf(LN)+1].id);save();return town();
 case'ko':$('#ko').textContent=STORY[si].ko;return}
 if(b.id==='bTown')return town();
 if(b.id==='bGuide'){$('#guide').showModal();$('#gT').focus();return $('#guide').scrollTop=0}
 if(b.id==='bGC')return $('#guide').close();
 if(b.id==='bOpen'){DB.o=1;save();$('#guide').close();if(M.dataset.v==='town')town();return toast('골목 이야기를 바로 읽을 수 있어요.')}
 if(b.id==='bReset'){if(d.sure){DB={h:{},l:LN.id};save();delete d.sure;b.textContent='기록 지우기';$('#guide').close();town()}else{d.sure=1;b.textContent='한 번 더 누르면 지워져요'}}});
document.addEventListener('input',function(e){if(e.target.id==='sl')place(+e.target.value)});
document.addEventListener('change',function(e){if(e.target.id==='sl')blend(+e.target.value)});
if(!/github\.io$|^localhost$|^127\./.test(location.hostname)&&location.protocol!=='file:'){$('#hj-home').hidden=true;$('.tolist').hidden=true}
lane((location.hash.match(/^#([a-z])$/)||[])[1]||DB.l);town();
addEventListener('hashchange',function(){var m=location.hash.match(/^#([a-z])$/);if(m){lane(m[1]);town()}});
})();
