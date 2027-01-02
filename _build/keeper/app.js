(function(){
var M={WORDS},$=function(i){return document.getElementById(i)},E=function(s){return String(s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})},KEY='hj-keeper-v1';
var S={m:'move',own:{},hid:{},now:'',L:[],vn:'',rt:.92,mute:0};try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}if(!M.some(function(x){return x[0]==S.m}))S.m='move';
/* 지난번에 하던 것: 한 시간 안의 것만 이어 감 */
if(!S.t||Date.now()-S.t>36e5)S.now='';S.L=S.L.filter(function(x){return x.at>Date.now()});
var save=function(){S.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},W=0,edit=0,tok=0,mt;
var cur=function(){return M.filter(function(x){return x[0]==S.m})[0]};
var msg=function(t,f){var m=$('msg');m.innerHTML='<span></span>';m.firstChild.textContent=t;if(f){var b=document.createElement('button');b.textContent='되돌리기';b.onclick=function(){m.hidden=true;f()};m.append(b)}m.hidden=false;clearTimeout(mt);mt=setTimeout(function(){m.hidden=true},f?8000:3500)};
/* 소리: 종·실로폰·박수(화면에서 만드는 소리) */
var ac,out,ctx=function(){if(!ac){ac=new(window.AudioContext||webkitAudioContext)();var c=ac.createDynamicsCompressor();out=ac.createGain();out.gain.value=.8;out.connect(c);c.connect(ac.destination)}if(ac.state!='running')ac.resume();return ac};
var tone=function(f,t,d,v,p){p.forEach(function(q){var o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*q[0];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*q[1],t+.006);g.gain.exponentialRampToValueAtTime(.0008,t+d*q[2]);o.connect(g);g.connect(out);o.start(t);o.stop(t+d*q[2]+.05)})};
var BELL=[[1,.5,1],[2.76,.22,.5],[5.4,.09,.25],[.5,.18,1.1]],XYL=[[1,.6,1],[3.93,.16,.35],[9.2,.05,.12]];
var SG={bell:['종',function(t){tone(659,t,2.2,.55,BELL);tone(523,t+.55,2.6,.55,BELL);return 1.5}],xyl:['실로폰',function(t){[523,659,784,1047].forEach(function(f,i){tone(f,t+i*.17,1,.6,XYL)});return 1.1}],clap:['박수',function(t){[0,.34,.68,.85,1.02].forEach(function(x){for(var k=0;k<3;k++){var n=ac.createBufferSource(),b=ac.createBuffer(1,ac.sampleRate*.09,ac.sampleRate),a=b.getChannelData(0);for(var i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/a.length,5);n.buffer=b;var f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=1250+k*420;f.Q.value=.9;var g=ac.createGain();g.gain.value=.75;n.connect(f);f.connect(g);g.connect(out);n.start(t+x+k*.011)}});return 1.3}]};
var ring=function(k){var c=ctx();return SG[k][1](c.currentTime+.04)};
/* 목소리: 설정에서 고른 것 하나로만 말함(S.vo — 녹음 셋 a·b·c, 컴퓨터 목소리 pc). 말마다 다른 목소리가 섞이지 않게, 녹음에 없는 직접 쓴 말은 종소리와 글자로 */
var VS={VOICE},VN={a:'맑은 목소리',b:'차분한 목소리',c:'낮은 목소리'},vb={},vf=function(k){return vf[k]||(vf[k]=fetch('keeper/voice-'+k+'.mp3').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).catch(function(e){vf[k]=null;throw e}))},src=[],keep,wt,told=0;if(S.vo!='pc'&&!VS[S.vo])S.vo='a';delete S.rec;if(VS[S.vo])vf(S.vo).catch(function(){});
var koA=function(){try{return speechSynthesis.getVoices().filter(function(v){return/^ko/i.test(v.lang)})}catch(e){return[]}},koV=function(){var a=koA(),v=a.filter(function(v){return v.voiceURI==S.vn})[0]||a[0];if(v&&!S.vn){S.vn=v.voiceURI;save()}return v};
var busy=0,hush=function(){tok++;clearTimeout(wt);src.forEach(function(n){try{n.stop()}catch(e){}});src=[];try{busy=speechSynthesis.speaking||speechSynthesis.pending;speechSynthesis.cancel()}catch(e){}};
/* 말을 녹음 조각으로 나눔(직접 쓴 말은 뺌) */
var cut=function(t){var V=VS[S.vo],a=[];t.split('. ').forEach(function(x){var m=/^(\d+분 뒤에) (.+)$/.exec(x);if(m&&!V[x]){if(V[m[2]])a.push(m[1],m[2])}else if(V[x])a.push(x)});return a};
/* 높이는 그대로 두고 빠르기만(조각을 비슷한 자리에 겹쳐 이음) */
var pace=function(x,k,R){if(Math.abs(k-1)<.02)return x;var N=R*.04|0,H=N>>1,D=R*.008|0,y=new Float32Array(Math.ceil(x.length/k)+N),o=0,p=0,i,d;for(i=0;i<H;i++)y[i]=x[i]||0;for(o=0;o+N<y.length;o+=H){var q=Math.round(o*k),b=q,m=-1e9;if(o)for(d=-D;d<=D;d+=3){if(q+d<0)continue;var c=0;for(i=0;i<H;i+=6)c+=(x[p+H+i]||0)*(x[q+d+i]||0);if(c>m){m=c;b=q+d}}for(i=0;i<H;i++){var w=o?i/H:1;y[o+i]=(x[p+H+i]||0)*(1-w)*(o?1:0)+(x[b+i]||0)*w;y[o+H+i]=x[b+H+i]||0}p=b}return y};
var play=function(a,my){var c=ctx(),k=S.vo;vf(k).then(function(d){return vb[k]||c.decodeAudioData(d.slice(0)).then(function(b){return vb[k]=b})}).then(function(vb){if(my!=tok)return;var at=c.currentTime+.05,R=vb.sampleRate;a.forEach(function(x){var q=VS[k][x],o=q[0]*R|0,y=pace(vb.getChannelData(0).slice(o,o+(q[1]*R|0)),S.rt/.92,R),b=c.createBuffer(1,y.length,R),n=c.createBufferSource();b.getChannelData(0).set(y);n.buffer=b;n.connect(out);n.start(at);src.push(n);at+=b.duration+(/분 뒤에$/.test(x)?.02:.28)})}).catch(function(){msg('목소리를 불러오지 못했어요. 인터넷 연결을 살펴보세요.')})};
/* rang: 종을 이미 쳤는지 */
var speak=function(t,rang,w){if(S.mute)return;var my=tok,n=0,a,bad=function(){if(my!=tok)return;try{speechSynthesis.cancel()}catch(e){}S.vo='a';save();if(!$('se').hidden)drawSe();msg('컴퓨터 목소리가 나오지 않아서 녹음한 목소리로 바꾸었어요.');told=1;speak(t,rang)};
 if(S.vo!='pc'){a=cut(t);if(a.length)return play(a,my);if(!rang)ring('bell');if(!told){told=1;msg('직접 쓴 말은 종소리와 글자로 알려요.'+(koA().length?' 읽어 주게 하려면 설정에서 컴퓨터 목소리를 고르세요.':''))}return}
 try{n=speechSynthesis.getVoices().length}catch(e){}if(!n&&(w||0)<12&&window.speechSynthesis){setTimeout(function(){if(my==tok)speak(t,rang,(w||0)+1)},50);return}
 if(!koA().length)return bad();
 var u=keep=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.rate=S.rt;u.voice=koV();u.onstart=function(){clearTimeout(wt)};u.onerror=function(e){clearTimeout(wt);if(!/interrupted|canceled/.test(e.error))bad()};wt=setTimeout(bad,2500);var go=function(){if(my==tok)speechSynthesis.speak(u)};busy?setTimeout(go,80):go();busy=0};
try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=function(){if(!$('se').hidden)drawSe()}}catch(e){}
/* 그림을 화면에 맞추고, 바닥이 시작하는 높이에 이따 할 일을 놓음(그림 1920×1080에서 벽 끝 575·바닥 645) */
var place=function(){var b=$('st'),w=b.clientWidth,h=b.clientHeight,y=document.body.style,g=$('bg').style;if(w/h<1.1){g.backgroundSize='';g.backgroundPosition='';y.removeProperty('--wall');y.removeProperty('--floor');return}var k=Math.max(w/1920,h/1080),o=(k*1080-h)*.52;g.backgroundSize=k*1920+'px '+k*1080+'px';g.backgroundPosition=(w-k*1920)+'px '+(-o)+'px';y.setProperty('--floor',k*650-o+'px');y.setProperty('--wall',k*565-o-parseFloat(getComputedStyle($('say')).top)+'px')};
/* 글자를 벽에 꽉 차게 */
var fit=function(){place();var b=$('say'),p=b.firstChild;if(!p)return;var lo=18,hi=Math.min(innerHeight*.3,b.clientWidth*.26);if(b.classList.contains('idle'))hi=Math.min(hi,b.clientWidth*.075);for(var i=0;i<14;i++){var m=(lo+hi)/2;p.style.fontSize=m+'px';p.scrollWidth<=b.clientWidth+1&&p.offsetHeight<=b.clientHeight?lo=m:hi=m}p.style.fontSize=lo+'px'};
var drawSay=function(){var b=$('say');b.classList.toggle('idle',!S.now);b.innerHTML='<p'+(S.now?' role="button" tabindex="0" title="누르면 다시 말해요"':'')+'>'+(S.now?E(S.now):'아래에서 할 말을 누르세요')+'</p>';fit()};
var left=function(x){var l=Math.max(0,Math.ceil((x.at-Date.now())/1000));return Math.floor(l/60)+':'+String(l%60).padStart(2,'0')};
var drawL=function(){$('lt').innerHTML=S.L.map(function(x,i){return'<div class="lt"><b>'+left(x)+'</b><span>뒤에 '+E(x.t)+'</span><button data-i="'+i+'" aria-label="'+E(x.t)+' 지우기">지우기</button></div>'}).join('')};
/* 맨 아래 줄: 말을 쓰고 빼고 지우는 것 */
var tools=function(){var h=S.hid[S.m]||[];$('to').innerHTML=edit?'<button data-a="ok" class="on">다 뺐어요</button>'+(h.length?'<button data-a="all">뺀 말 다시 넣기</button>':''):'<button data-a="new">하고 싶은 말 쓰기</button><button data-a="ed">안 쓰는 말 빼기</button><button data-a="vo">목소리 고르기</button>'+(S.now?'<button data-a="clr">벽 글자 지우기</button>':'')};
/* 할 말을 줄 맞춰: 두 줄부터 해 보고, 넘치면 한 줄씩 늘림 */
var cols=function(){var p=$('ph'),n=p.children.length;p.className='';for(var r=2;r<=n;r++){p.style.gridTemplateColumns='repeat('+Math.ceil(n/r)+',max-content)';if(p.scrollWidth<=p.clientWidth+1)return}p.className='one';p.style.gridTemplateColumns='minmax(0,1fr)'};
var draw=function(){var c=cur();document.body.style.setProperty('--c',c[2]);$('bg').style.backgroundImage='url(keeper/'+c[0]+'.webp)';
 $('mo').innerHTML=M.map(function(x){return'<button data-k="'+x[0]+'" class="'+(x[0]==S.m?'on':'')+'" aria-pressed="'+(x[0]==S.m)+'">'+x[1]+'</button>'}).join('');
 $('wn').innerHTML=[0,1,3,5,10].map(function(n){return'<button data-n="'+n+'" class="'+(n==W?'on':'')+'" aria-pressed="'+(n==W)+'">'+(n?n+'분 뒤':'지금')+'</button>'}).join('');
 var h=S.hid[S.m]||[],o=S.own[S.m]||[];$('ph').innerHTML=c[3].filter(function(t){return h.indexOf(t)<0}).concat(o).map(function(t){return'<button data-t="'+E(t)+'" class="'+(edit?'x':'')+'">'+E(t)+'</button>'}).join('');tools();
 $('sg').innerHTML='<span>집중 신호</span>'+Object.keys(SG).map(function(k){return'<button data-k="'+k+'">'+SG[k][0]+'</button>'}).join('');cols();fit()};
/* 지금 할 일 / 이따 할 일 */
var doNow=function(t){hush();S.now=t;save();drawSay();tools();speak(t)};
var doLater=function(t,n){hush();S.L=S.L.filter(function(x){return x.t!=t});S.L.push({t:t,at:Date.now()+n*6e4,n:n});S.L.sort(function(a,b){return a.at-b.at});if(S.L.length>3){S.L.pop();msg('이따 할 일은 세 가지까지예요.')}save();drawL();speak(n+'분 뒤에 '+t)};
var put=function(t){ctx();if(W){doLater(t,W);W=0;draw()}else doNow(t)};
$('mo').onclick=function(e){var k=e.target.dataset.k;if(k){S.m=k;edit=0;save();draw()}};
$('wn').onclick=function(e){var n=e.target.dataset.n;if(n!=null){W=+n;ctx();draw()}};
$('ph').onclick=function(e){var b=e.target.closest('button');if(!b)return;var t=b.dataset.t;if(edit){var o=S.own[S.m]||[],i=o.indexOf(t),m=S.m;if(i>=0){o.splice(i,1);msg('뺐어요: '+t,function(){o.splice(i,0,t);save();draw()})}else{(S.hid[m]=S.hid[m]||[]).push(t);msg('뺐어요: '+t,function(){S.hid[m]=S.hid[m].filter(function(x){return x!=t});save();draw()})}save()}
 else return put(t);draw()};
$('to').onclick=function(e){var a=e.target.dataset.a;if(!a)return;if(a=='new'){$('fm').hidden=false;fit();$('tx').focus();return}if(a=='vo'){drawSe();$('se').hidden=false;$('seb').setAttribute('aria-expanded',true);return}if(a=='ed')edit=1;else if(a=='ok')edit=0;else if(a=='all')S.hid[S.m]=[];else{S.now='';hush();drawSay()}save();draw()};
$('fm').onsubmit=function(e){e.preventDefault();var t=$('tx').value.trim();if(t)put(t);$('tx').focus()};$('fx').onclick=function(){$('fm').hidden=true;fit()};
$('ins').onclick=function(){var t=$('tx').value.trim();if(!t)return $('tx').focus();var o=S.own[S.m]=S.own[S.m]||[];if(o.indexOf(t)>=0||cur()[3].indexOf(t)>=0)return msg('이미 있는 말이에요.');o.push(t);$('tx').value='';save();draw();msg(cur()[1]+'에 넣었어요.')};
$('sg').onclick=function(e){var k=e.target.dataset.k;if(k){hush();ring(k)}};
$('lt').onclick=function(e){var i=e.target.dataset.i;if(i==null)return;var x=S.L.splice(i,1)[0];hush();save();drawL();msg('지웠어요: '+x.t,function(){if(x.at>Date.now()){S.L.push(x);S.L.sort(function(a,b){return a.at-b.at});save();drawL()}})};
$('say').onclick=function(){if(S.now){ctx();hush();speak(S.now)}};
/* 시간이 되면: 종 → 말 → 큰 글자로 */
var tick=function(){var n=Date.now(),d=S.L.filter(function(x){return x.at<=n});if(d.length){S.L=S.L.filter(function(x){return x.at>n});hush();var x=d[d.length-1];S.now=x.t;save();drawSay();tools();var my=tok,s=ac?ring('bell'):0;setTimeout(function(){if(my==tok)speak(d.map(function(y){return y.t}).join('. '),s)},s*1000+100)}
 else S.L.forEach(function(x){if(x.n>=3&&!x.w&&x.at-n<=6e4){x.w=1;save();hush();speak('1분 뒤에 '+x.t)}});if(S.L.length||$('lt').firstChild)drawL()};
var beat=0;try{var w=new Worker(URL.createObjectURL(new Blob(['setInterval(function(){postMessage(0)},500)'])));w.onmessage=function(){beat=1;tick()};w.onerror=function(){}}catch(e){}
/* 워커가 막힌 곳에서는 보통 시계로 */
setTimeout(function(){if(!beat)setInterval(tick,500)},1500)
/* 크게 보기 */
var big=function(v){document.body.classList.toggle('big',v);$('bigb').textContent=v?'메뉴 보이기':'크게 보기';$('bigb').setAttribute('aria-pressed',v);$('se').hidden=true;requestAnimationFrame(fit)};
var full=function(v){big(v);try{var d=document,q=v?d.documentElement.requestFullscreen&&d.documentElement.requestFullscreen():d.fullscreenElement&&d.exitFullscreen();if(q)q.catch(function(){})}catch(e){}};document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement)big(false)});
$('bigb').onclick=function(){full(!document.body.classList.contains('big'))};
var drawSe=function(){var a=koA(),pc=S.vo=='pc',v=koV(),B=function(k,x,on,t){return'<button data-'+k+'="'+x+'" class="'+(on?'on':'')+'" aria-pressed="'+!!on+'">'+t+'</button>'};$('se').innerHTML='<h3>목소리</h3><div class="vo">'+Object.keys(VN).map(function(k){return B('c',k,!S.mute&&S.vo==k,VN[k])}).join('')+(v?B('c','pc',!S.mute&&pc,'컴퓨터 목소리'):'')+B('m',1,S.mute,'말 없이 글자만')+'</div>'+(pc&&!S.mute&&a.length>1?'<div><button data-v="1">다른 컴퓨터 목소리 듣기</button></div>':'')+'<h3>빠르기</h3><div>'+[[.8,'천천히'],[.92,'보통'],[1.08,'빠르게']].map(function(q){return B('r',q[0],S.rt==q[0],q[1])}).join('')+'</div><p>'+(S.mute?'종소리와 글자로만 알려요.':pc?'모든 말을 이 목소리로 읽어요: '+E(v?v.name:''):'모든 말을 고른 목소리 하나로 읽어요. 직접 쓴 말은 종소리와 글자로 알려요.')+'</p>'+(pc?'':'<p>녹음한 목소리는 AI로 만들었어요.</p>')};
$('seb').onclick=function(){var h=$('se').hidden;if(h)drawSe();$('se').hidden=!h;this.setAttribute('aria-expanded',h)};
$('se').onclick=function(e){var d=e.target.dataset,t='화장실 다녀오세요';if(d.m==null&&d.c==null&&!d.r&&!d.v)return;ctx();hush();if(d.m!=null)S.mute=1;else{if(d.c!=null){S.vo=d.c;S.mute=0}else if(d.r)S.rt=+d.r;else{var a=koA(),i=a.map(function(x){return x.voiceURI}).indexOf((koV()||{}).voiceURI);S.vn=a[(i+1)%a.length].voiceURI}}save();drawSe();speak(t)};
/* 새로 연 쪽은 한 번 눌러야 소리가 남(브라우저 규칙) */
if(S.L.length)msg('화면을 한 번 누르면 소리가 켜져요.');document.addEventListener('pointerdown',function(e){ctx();if(!$('se').hidden&&!e.target.closest('#se,#seb'))$('se').hidden=true});
document.addEventListener('keydown',function(e){if(/INPUT/.test(e.target.tagName)){if(e.key=='Escape')$('fx').click();return}if(e.key=='Escape'){hush();if(document.body.classList.contains('big'))full(false)}else if(e.target.tagName!='BUTTON'&&(e.key==' '||e.key=='Enter')&&S.now){e.preventDefault();ctx();hush();speak(S.now)}else if(e.key=='f'||e.key=='F'||e.key=='ㄹ')full(!document.body.classList.contains('big'))});
addEventListener('resize',function(){cols();fit()});M.forEach(function(x){new Image().src='keeper/'+x[0]+'.webp'});draw();drawSay();drawL();if(document.fonts)document.fonts.ready.then(function(){cols();fit()});
})();
