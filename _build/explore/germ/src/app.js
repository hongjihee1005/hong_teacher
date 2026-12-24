
(function(){
'use strict';
/* ───────── 공통 도구 ───────── */
const IC={"next":"<path d=\"M9 6l6 6-6 6\"/>","mute":"<path d=\"M11 5 6 9H3v6h3l5 4z\"/><path d=\"M16 9.5l5 5M21 9.5l-5 5\"/>","lock":"<rect x=\"5\" y=\"11\" width=\"14\" height=\"9\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/>","eye": "<path d=\"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "flask": "<path d=\"M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3\"/><path d=\"M7.3 15h9.4\"/>", "flag": "<path d=\"M5 21V4\"/><path d=\"M5 4h11l-2 4 2 4H5\"/>", "speaker": "<path d=\"M11 5 6 9H3v6h3l5 4z\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7\"/><path d=\"M18.5 5.5a9 9 0 0 1 0 13\"/>", "medal": "<circle cx=\"12\" cy=\"14.5\" r=\"6\"/><path d=\"M8.6 9.6 6 3h4l2 4.2L14 3h4l-2.6 6.6\"/><path d=\"M12 12v5\"/>", "prev": "<path d=\"M15 6l-6 6 6 6\"/>", "play": "<path d=\"M8 5.5v13l10.5-6.5z\" fill=\"currentColor\"/>", "pause": "<rect x=\"6.5\" y=\"5\" width=\"3.8\" height=\"14\" rx=\"1.2\" fill=\"currentColor\"/><rect x=\"13.7\" y=\"5\" width=\"3.8\" height=\"14\" rx=\"1.2\" fill=\"currentColor\"/>", "loop": "<path d=\"M4 12a7 7 0 0 1 12.2-4.7L18 9\"/><path d=\"M18 4v5h-5\"/><path d=\"M20 12a7 7 0 0 1-12.2 4.7L6 15\"/><path d=\"M6 20v-5h5\"/>", "speed": "<path d=\"M12 14l4-4\"/><path d=\"M3.5 18a9.5 9.5 0 1 1 17 0\"/>", "follow": "<circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M16 16l4.5 4.5\"/><circle cx=\"11\" cy=\"11\" r=\"2\" fill=\"currentColor\"/>", "shield": "<path d=\"M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>", "quiz": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.6v.6\"/><circle cx=\"12\" cy=\"17\" r=\".6\" fill=\"currentColor\"/>", "germ": "<circle cx=\"12\" cy=\"12\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1\"/>", "home": "<path d=\"M3.5 11 12 4l8.5 7\"/><path d=\"M5.5 10v10h13V10\"/><path d=\"M10 20v-5h4v5\"/>", "chart": "<path d=\"M4 20V4\"/><path d=\"M4 20h16\"/><rect x=\"7\" y=\"12\" width=\"3\" height=\"6\" rx=\".5\"/><rect x=\"12\" y=\"8\" width=\"3\" height=\"10\" rx=\".5\"/><rect x=\"17\" y=\"5\" width=\"3\" height=\"13\" rx=\".5\"/>", "ffwd": "<path d=\"M4 6v12l7.5-6zM12.5 6v12l7.5-6z\" fill=\"currentColor\"/>", "reset": "<path d=\"M4 12a8 8 0 1 0 2.4-5.7\"/><path d=\"M4 4v4.5h4.5\"/>", "shuffle": "<path d=\"M3 7h3c4 0 6 10 10 10h4\"/><path d=\"M17 14l3 3-3 3\"/><path d=\"M3 17h3c1.5 0 2.7-1.4 3.7-3\"/><path d=\"M14 8.5c1-1 1.8-1.5 3-1.5h3\"/><path d=\"M17 4l3 3-3 3\"/>", "cards": "<rect x=\"3\" y=\"6\" width=\"12\" height=\"15\" rx=\"2\"/><path d=\"M8 3h11a2 2 0 0 1 2 2v13\"/>", "bulb": "<path d=\"M9 18h6M10 21h4\"/><path d=\"M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M16 16l4.5 4.5\"/>", "guide": "<path d=\"M2.5 5h6a3.5 3.5 0 0 1 3.5 3.5V20a2.5 2.5 0 0 0-2.5-2.5h-7z\"/><path d=\"M21.5 5h-6A3.5 3.5 0 0 0 12 8.5V20a2.5 2.5 0 0 1 2.5-2.5h7z\"/>", "mask": "<path d=\"M4 8.5c3-1.2 13-1.2 16 0V12c0 4-4 6.5-8 6.5S4 16 4 12z\"/><path d=\"M4 10H2.5M20 10h1.5\"/><path d=\"M8 11.5h8M8.5 14.5h7\"/>", "arm": "<circle cx=\"8\" cy=\"8\" r=\"4.5\"/><rect x=\"6\" y=\"11.5\" width=\"15\" height=\"5\" rx=\"2.5\"/><path d=\"M4 20c1-1.5 2-2.5 3.5-3\"/>", "soap": "<rect x=\"4\" y=\"11\" width=\"16\" height=\"9\" rx=\"3\"/><circle cx=\"9\" cy=\"6.5\" r=\"2.2\"/><circle cx=\"14.5\" cy=\"4.5\" r=\"1.5\"/><circle cx=\"17\" cy=\"8\" r=\"1.2\"/>", "pot": "<path d=\"M4 11h16v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z\"/><path d=\"M2.5 11h19\"/><path d=\"M9 7.5c0-1.5 1.5-1.5 1.5-3.5M13.5 7.5c0-1.5 1.5-1.5 1.5-3.5\"/>", "net": "<path d=\"M3 20v-8a9 8 0 0 1 18 0v8\"/><path d=\"M3 15h18M7.5 6.5V20M12 4v16M16.5 6.5V20\"/>", "shirt": "<path d=\"M8 3 3 6l2 5 3-1v11h8V10l3 1 2-5-5-3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z\"/>", "nohand": "<path d=\"M8 13V7a1.5 1.5 0 0 1 3 0v4V5a1.5 1.5 0 0 1 3 0v6V7a1.5 1.5 0 0 1 3 0v7a6 6 0 0 1-6 6h-.5a5 5 0 0 1-4-2l-2.6-3.6A1.5 1.5 0 0 1 6.2 12.5L8 14\"/><path d=\"M3.5 3.5l17 17\"/>", "window": "<rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"2\"/><path d=\"M12 3.5v17M3.5 12H12\"/><path d=\"M14.5 9c1.5-1 3 1 4.5 0M14.5 13.5c1.5-1 3 1 4.5 0\"/>", "vax": "<path d=\"M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6z\"/><path d=\"M12 9v6M9 12h6\"/>", "check": "<path d=\"M5 12.5l4.5 4.5L19 7.5\"/>", "x": "<path d=\"M6 6l12 12M18 6 6 18\"/>", "heart": "<path d=\"M12 20s-7.5-4.5-7.5-10A4.5 4.5 0 0 1 12 7.5 4.5 4.5 0 0 1 19.5 10c0 5.5-7.5 10-7.5 10z\"/>", "plate": "<circle cx=\"13\" cy=\"13\" r=\"7\"/><circle cx=\"13\" cy=\"13\" r=\"3.5\"/><path d=\"M3 4v5M5 4v5M3 9h2M4 9v11\"/>", "bed": "<path d=\"M3 19V7M3 15h18v4M21 19v-4a3 3 0 0 0-3-3h-7v3\"/><circle cx=\"7\" cy=\"12\" r=\"2\"/>", "cup": "<path d=\"M6 5h12l-1.5 14a2 2 0 0 1-2 1.8h-5a2 2 0 0 1-2-1.8z\"/><path d=\"M6.5 10h11\"/>", "hand": "<path d=\"M8 13V7a1.5 1.5 0 0 1 3 0v4V5a1.5 1.5 0 0 1 3 0v6V7a1.5 1.5 0 0 1 3 0v7a6 6 0 0 1-6 6h-.5a5 5 0 0 1-4-2l-2.6-3.6A1.5 1.5 0 0 1 6.2 12.5L8 14\"/>", "ban": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M5.6 5.6l12.8 12.8\"/>", "moon": "<path d=\"M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z\"/>", "food": "<path d=\"M12 7c-3-2-8 0-7 5 .7 4 3.5 8 7 8s6.3-4 7-8c1-5-4-7-7-5z\"/><path d=\"M12 7c0-2 1-3.5 3-4\"/>", "paper": "<path d=\"M14 3H6.5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8.5z\"/><path d=\"M14 3v5.5h5.5\"/><path d=\"M8 13h8M8 17h5\"/>"};
const $=(q,r)=>(r||document).querySelector(q), $$=(q,r)=>Array.from((r||document).querySelectorAll(q));
const NS='http://www.w3.org/2000/svg';
function el(tag,attrs,parent){const e=document.createElementNS(NS,tag);if(attrs)for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e}
function ic(n,cls){return '<svg class="gx-ic'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(IC[n]||'')+'</svg>'}
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const KEY='hj-germ-v1';
let ST={};try{ST=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){ST={}}
if(typeof ST!=='object'||!ST)ST={};
ST.q=ST.q||{};ST.p=ST.p||{};ST.h=ST.h||{};ST.c=ST.c||{};ST.b=ST.b||{};ST.rec=Array.isArray(ST.rec)?ST.rec:[];
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(x,a,b)=>Math.max(a===undefined?0:a,Math.min(b===undefined?1:b,x));
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2, eout=t=>1-Math.pow(1-t,3);
const seg=(u,a,b)=>clamp((u-a)/(b-a));
const L2=(A,B,t)=>[lerp(A[0],B[0],t),lerp(A[1],B[1],t)];
function track(u,K){if(u<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++){if(u<=K[i][0]){const a=K[i-1],b=K[i];const t=ease((u-a[0])/((b[0]-a[0])||1));return L2(a[1],b[1],t)}}return K[K.length-1][1]}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* 읽어 주기 */
/* 읽어 주기: 자연스러운 한국어 목소리 우선, 문장마다 쉬며 읽고 읽는 문장을 표시 */
const TTS={on:ST.tts===undefined?true:!!ST.tts,pos:0,warned:0,pend:false,gaveUp:false,T0:performance.now(),ok:'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined',voices:[],gen:0,busy:false,
 RATES:{slow:.8,mid:.92,fast:1.04},
 GOOD:/natural|neural|online|google|yuna|sunhi|sun-hi|injoon|in-joon|heami|seoyeon|jimin|hyunsu/i,
 load(){if(!this.ok)return;try{const G=this.GOOD;this.voices=(speechSynthesis.getVoices()||[]).filter(v=>/^ko([-_]|$)/i.test(v.lang||'')||/korean|한국/i.test(v.name||'')).sort((a,b)=>(G.test(b.name)?1:0)-(G.test(a.name)?1:0))}catch(e){this.voices=[]}if(this.voices.length&&this.gaveUp){this.gaveUp=false;try{ttsUI();if(EX.state==='ready'||EX.state==='ended')renderOv()}catch(e){}}try{onVoices()}catch(e){}},
 can(){return this.ok&&!this.gaveUp},
 voice(){const id=ST.voice;return (id&&this.voices.find(v=>v.voiceURI===id||v.name===id))||this.voices[0]||null},
 clean(x){return String(x).replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}✓✔★☆▶◀]/gu,'').replace(/\s*\([^)]*\)/g,'').replace(/\s*·\s*/g,', ').replace(/\s*\/\s*/g,', ').replace(/\s*→\s*/g,', 그다음 ').replace(/[‘’“”"']/g,'').replace(/\s+/g,' ').trim()},
 split(x){return (String(x).match(/[^.!?]+[.!?]*\s*/g)||[]).filter(p=>p.trim())},
 say(segs,force,onDone,from){if(!this.ok||(!this.on&&!force))return;if(typeof segs==='string')segs=[{t:segs}];this.stop();if(!this.voices.length)this.load();
  const v=this.voice();if(!v){if(force)gxNote('이 기기는 읽어 주기를 쓸 수 없어요. 그림과 글로 봐요.');return}
  const items=[];segs.forEach(sg=>{if(!sg||!sg.t)return;const ss=this.split(sg.t);let sp=null;if(sg.el){sg.el.textContent='';sp=ss.map(x=>{const e=document.createElement('span');e.textContent=x;sg.el.appendChild(e);return e})}ss.forEach((x,i)=>{const c=this.clean(x);if(c)items.push({c,sp:sp&&sp[i]})})});
  if(!items.length)return;if((from||0)>=items.length){if(onDone)try{onDone()}catch(_){}return}const g=++this.gen;let i=Math.max(0,Math.min(from||0,items.length-1));this.mark(true);
  const clear=()=>$$('.gx-rd').forEach(e=>e.classList.remove('gx-rd'));
  const next=()=>{if(g!==this.gen)return;clear();if(i>=items.length){this.mark(false);if(onDone)try{onDone()}catch(_){}return}this.pos=i;const it=items[i++];if(it.sp)it.sp.classList.add('gx-rd');
   let fin=false,tm=0;const go=()=>{if(fin)return;fin=true;clearTimeout(tm);if(g===this.gen)this.pos=i;setTimeout(next,300)};
   try{const u=new SpeechSynthesisUtterance(it.c);u.lang=v.lang||'ko-KR';try{u.voice=v}catch(_){}const r=this.RATES[ST.rate]||this.RATES.mid;u.rate=r;u.pitch=1;
    u.onend=go;u.onerror=e=>{if(e&&(e.error==='interrupted'||e.error==='canceled')){if(g===this.gen){clear();this.mark(false)}fin=true;clearTimeout(tm);return}go()};
    let tries=0;const arm=()=>{tm=setTimeout(()=>{let sp=false;try{sp=speechSynthesis.speaking}catch(_){}if(sp&&g===this.gen&&tries++<1){arm();return}go()},Math.max(3500,it.c.length*260/r))};arm();speechSynthesis.speak(u)}catch(e){this.mark(false)}};
  next()},
 mark(b){this.busy=b;document.documentElement.classList.toggle('gx-speaking',b)},
 stop(){this.gen++;this.pend=false;try{if(this.ok)speechSynthesis.cancel()}catch(e){}$$('.gx-rd').forEach(e=>e.classList.remove('gx-rd'));this.mark(false)},
 toggle(segs){if(this.busy){this.stop();return}this.say(segs,true)}};
let gxNoteT=0;
function gxNote(m){const t=$('#gxToast');t.innerHTML='<span>'+esc(m)+'</span>';t.hidden=false;clearTimeout(gxNoteT);gxNoteT=setTimeout(()=>t.hidden=true,3200)}
function onVoices(){if($('#gxVoice'))fillVoices()}
function fillVoices(){const sel=$('#gxVoice');if(!sel)return;const V=TTS.voices,cur=TTS.voice();
 if(!V.length){sel.innerHTML='<option>이 기기에는 한국어 목소리가 없어요</option>';sel.disabled=true;$('#gxVoiceNote').textContent=TTS.ok?'기기 설정에서 한국어 음성을 내려받으면 쓸 수 있어요. 다른 활동은 그대로 할 수 있어요.':'이 브라우저는 읽어 주기를 지원하지 않아요.';return}
 sel.disabled=false;sel.innerHTML=V.map(v=>'<option value="'+esc(v.voiceURI||v.name)+'"'+(cur&&v===cur?' selected':'')+'>'+esc(v.name)+(TTS.GOOD.test(v.name)?' (자연스러운 목소리)':'')+'</option>').join('');
 $('#gxVoiceNote').textContent='이 기기에서 쓸 수 있는 한국어 목소리 '+V.length+'개예요. 기기마다 목록이 달라요.'}
if(TTS.ok){TTS.load();try{speechSynthesis.addEventListener('voiceschanged',()=>TTS.load())}catch(e){try{speechSynthesis.onvoiceschanged=()=>TTS.load()}catch(_){}}
 setTimeout(()=>{TTS.load();if(!TTS.voices.length&&!TTS.pend){TTS.gaveUp=true;try{ttsUI();if(EX.state==='ready')renderOv()}catch(e){}}},3400)}


/* ───────── 병원체·침방울 모양 ───────── */
const LEG={germ:'병원체',drop:'침방울(비말)',block:'막힌 병원체',wash:'씻겨 나가는 병원체',weak:'힘을 잃은 병원체',mosq:'모기(곤충)'};

/* ───────── v4 그림: 관찰소 아트 ───────── */
const COL={germ:'#A436D6',block:'#97A0B0',wash:'#2F8BDA',weak:'#C6B6DD'};
function germDef(){let sp='';for(let k=0;k<9;k++){const a=k*2*Math.PI/9+.25,c=Math.cos(a),d=Math.sin(a);sp+='<path d="M'+(3.2*c).toFixed(2)+' '+(3.2*d).toFixed(2)+'L'+(5.4*c).toFixed(2)+' '+(5.4*d).toFixed(2)+'" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><circle cx="'+(5.9*c).toFixed(2)+'" cy="'+(5.9*d).toFixed(2)+'" r="1" fill="currentColor"/><circle cx="'+(5.7*c).toFixed(2)+'" cy="'+(5.7*d).toFixed(2)+'" r=".42" fill="#fff" opacity=".7"/>'}
 return '<g id="gx-germ"><circle r="10" fill="currentColor" opacity=".1"/><circle r="7.2" fill="currentColor" opacity=".16"/>'+sp+'<circle r="4" fill="currentColor"/><circle r="4" fill="url(#gxGermRim)"/><circle r="4" fill="url(#gxGermHi)"/><circle cx="1.4" cy="1.1" r=".75" fill="#fff" opacity=".35"/><circle cx="-.3" cy="1.9" r=".5" fill="#fff" opacity=".3"/><circle cx="-1.6" cy=".6" r=".4" fill="#fff" opacity=".25"/></g>'}
function mkP(layer,drop,sc){const g=el('g',{},layer);if(drop){el('circle',{r:drop,fill:'url(#gxDropG)',stroke:'rgba(110,185,235,.75)','stroke-width':.7},g);el('ellipse',{cx:(-drop*.36).toFixed(2),cy:(-drop*.4).toFixed(2),rx:(drop*.32).toFixed(2),ry:(drop*.19).toFixed(2),fill:'#fff',opacity:.85,transform:'rotate(-30 '+(-drop*.36).toFixed(2)+' '+(-drop*.4).toFixed(2)+')'},g)}el('use',{href:'#gx-germ',transform:'scale('+sc+')'},g);g._ph=Math.random()*6.28;return g}
function setP(p,x,y,o,c){p.x=x;p.y=y;p.o=o;const g=p.el;const ps=RM?1:1+.07*Math.sin(performance.now()*.005+g._ph);g.setAttribute('transform','translate('+x.toFixed(1)+','+y.toFixed(1)+') scale('+ps.toFixed(3)+')');g.setAttribute('opacity',Math.max(0,Math.min(1,o)).toFixed(2));if(g._c!==c){g._c=c;g.style.color=COL[c];const d=g.firstChild;if(d&&d.tagName==='circle'){d.setAttribute('fill',c==='block'?'url(#gxDropB)':'url(#gxDropG)');d.setAttribute('stroke',c==='block'?'rgba(150,160,175,.8)':'rgba(110,185,235,.75)')}}}
function legendIcon(k){
 if(k==='germ')return '<svg viewBox="-9 -9 18 18"><use href="#gx-germ" style="color:'+COL.germ+'" transform="scale(1.05)"/></svg>';
 if(k==='drop')return '<svg viewBox="-9 -9 18 18"><circle r="7.6" fill="url(#gxDropG)" stroke="rgba(110,185,235,.8)" stroke-width=".7"/><ellipse cx="-2.7" cy="-3" rx="2.4" ry="1.4" fill="#fff" opacity=".85" transform="rotate(-30 -2.7 -3)"/><use href="#gx-germ" style="color:'+COL.germ+'" transform="scale(.62)"/></svg>';
 if(k==='mosq')return '<svg viewBox="-14 -12 34 26">'+MOSQ+'</svg>';
 return '<svg viewBox="-9 -9 18 18"><use href="#gx-germ" style="color:'+COL[k]+'" transform="scale(1.05)"/></svg>'}
function gxGrainURL(){try{const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d'),im=x.createImageData(160,160),R=mulberry(77);for(let i=0;i<im.data.length;i+=4){const v=R()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}x.putImageData(im,0,0);return c.toDataURL('image/png')}catch(e){return ''}}
function DEFS4(){const gu=gxGrainURL();return '<radialGradient id="gxVigG" cx="50%" cy="46%" r="72%"><stop offset=".58" stop-color="#3A2410" stop-opacity="0"/><stop offset="1" stop-color="#3A2410" stop-opacity=".2"/></radialGradient>'+
 '<linearGradient id="gxTopLight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8EA" stop-opacity=".22"/><stop offset=".42" stop-color="#FFF8EA" stop-opacity="0"/></linearGradient>'+
 '<linearGradient id="gxBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4D2" stop-opacity=".65"/><stop offset="1" stop-color="#FFF4D2" stop-opacity="0"/></linearGradient>'+
 '<filter id="gxBlur" x="-40%" y="-200%" width="180%" height="500%"><feGaussianBlur stdDeviation="2.8"/></filter><filter id="gxGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.6"/></filter>'+
 '<radialGradient id="gxGermHi" cx="34%" cy="30%" r="62%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".45" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gxGermRim" cx="50%" cy="50%" r="50%"><stop offset=".5" stop-color="#26093A" stop-opacity="0"/><stop offset="1" stop-color="#26093A" stop-opacity=".5"/></radialGradient>'+
 '<radialGradient id="gxDropG" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".28" stop-color="#E6F7FF" stop-opacity=".75"/><stop offset=".78" stop-color="#A6DCF6" stop-opacity=".5"/><stop offset="1" stop-color="#5FB2E4" stop-opacity=".9"/></radialGradient>'+
 '<radialGradient id="gxDropB" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#E6E9EE" stop-opacity=".7"/><stop offset="1" stop-color="#9EA6B3" stop-opacity=".9"/></radialGradient>'+
 '<linearGradient id="gxIri" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF9AD5"/><stop offset=".33" stop-color="#FFE58A"/><stop offset=".66" stop-color="#8FE9FF"/><stop offset="1" stop-color="#B79CFF"/></linearGradient>'+
 '<radialGradient id="gxBubF" cx="34%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".3" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#DDF4FF" stop-opacity=".3"/></radialGradient>'+
 '<radialGradient id="gxVigN" cx="50%" cy="48%" r="74%"><stop offset=".56" stop-color="#0A1428" stop-opacity="0"/><stop offset="1" stop-color="#0A1428" stop-opacity=".5"/></radialGradient>'+
 '<linearGradient id="gxFloorFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A1030" stop-opacity="0"/><stop offset="1" stop-color="#1A1030" stop-opacity=".22"/></linearGradient>'+
 '<linearGradient id="gxAO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A1A10" stop-opacity="0"/><stop offset=".3" stop-color="#2A1A10" stop-opacity=".2"/><stop offset="1" stop-color="#2A1A10" stop-opacity="0"/></linearGradient>'+
 '<radialGradient id="gxMoteG"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".4" stop-color="#E9FFF7" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'+
 (gu?'<pattern id="gxGrain" width="160" height="160" patternUnits="userSpaceOnUse"><image href="'+gu+'" width="160" height="160"/></pattern>':'')}
function atmosSVG(a,mode){const L=a.l,v=a.v===undefined?1:a.v;let s='<defs><radialGradient id="gxLt'+a.k+'" gradientUnits="userSpaceOnUse" cx="'+L[0]+'" cy="'+L[1]+'" r="'+L[2]+'"><stop offset="0" stop-color="'+L[3]+'" stop-opacity="'+(a.n?.4:.55)+'"/><stop offset=".55" stop-color="'+L[3]+'" stop-opacity="'+(a.n?.12:.18)+'"/><stop offset="1" stop-color="'+L[3]+'" stop-opacity="0"/></radialGradient></defs>';
 if(mode==='under'){s+='<rect width="800" height="480" fill="url(#gxLt'+a.k+')" opacity="'+(a.lo||.75)+'" style="mix-blend-mode:screen"/>';s+='<rect y="'+a.h+'" width="800" height="'+(480-a.h)+'" fill="url(#gxFloorFade)"/>';s+='<rect width="800" height="480" fill="url(#gxGrain)" opacity=".12" style="mix-blend-mode:soft-light"/>';return s}
 s='<rect width="800" height="480" fill="url(#gxVigN)" opacity="'+(.8*v)+'"/>';
 if(a.m!==0){const R=mulberry(a.k.charCodeAt(0)*97+(a.k.charCodeAt(1)||3));for(let i=0;i<10;i++)s+='<circle class="gx-mote" cx="'+(40+R()*720).toFixed(0)+'" cy="'+(30+R()*300).toFixed(0)+'" r="'+(1.6+R()*3.4).toFixed(1)+'" fill="url(#gxMoteG)" style="animation-delay:-'+(R()*9).toFixed(1)+'s;animation-duration:'+(7+R()*7).toFixed(1)+'s"/>'}
 return s}
function aoSVG(h){return '<rect x="0" y="'+(h-6)+'" width="800" height="32" fill="url(#gxAO)"/>'}
const SPARK='<g fill="#FFF7D1" stroke="#FFCF5A" stroke-width=".7" stroke-linejoin="round"><path d="M0 -15 l2.4 6.4 6.4 2.4 -6.4 2.4 -2.4 6.4 -2.4 -6.4 -6.4 -2.4 6.4 -2.4z"/><path transform="translate(13 -9) scale(.55)" d="M0 -15 l2.4 6.4 6.4 2.4 -6.4 2.4 -2.4 6.4 -2.4 -6.4 -6.4 -2.4 6.4 -2.4z"/><path transform="translate(-9 11) scale(.45)" d="M0 -15 l2.4 6.4 6.4 2.4 -6.4 2.4 -2.4 6.4 -2.4 -6.4 -6.4 -2.4 6.4 -2.4z"/><path transform="translate(11 12) scale(.38)" d="M0 -15 l2.4 6.4 6.4 2.4 -6.4 2.4 -2.4 6.4 -2.4 -6.4 -6.4 -2.4 6.4 -2.4z"/></g><circle r="9" fill="#FFF7D1" opacity=".35"/>';
function bubbles(g,cx,cy,n,t,sp){let s='';for(let i=0;i<n;i++){const a=i*2.39996,r=(4+((i*37)%11))*sp,x=cx+Math.cos(a+t*.6)*r*1.6,y=cy+Math.sin(a*1.3+t)*r*.7-((t*20+i*7)%14),rr=(2.8+(i%4)*1.5);s+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+rr.toFixed(1)+'" fill="url(#gxBubF)" stroke="url(#gxIri)" stroke-width="1.2"/><circle cx="'+(x-rr*.35).toFixed(1)+'" cy="'+(y-rr*.4).toFixed(1)+'" r="'+(rr*.22).toFixed(1)+'" fill="#fff" opacity=".9"/>'}g.innerHTML=s}
function kidSVG(o){
 const sk=o.skin||'#F6D2B5',hr=o.hair||'#3B2A20',sh=o.shirt||'#7FB7E6',pa=o.pants||'#56627A',dy=o.kneel?34:0;
 const SH='rgba(38,22,66,.2)',HI='rgba(255,255,255,.38)',SKS='rgba(170,80,50,.17)';
 let s=o.sit?'':'<ellipse cx="2" cy="1" rx="'+(o.kneel?46:38)+'" ry="7.5" fill="rgba(25,18,40,.3)" filter="url(#gxBlur)"/>';
 if(o.kneel)s+='<path d="M-20 -40 L-20 -9 Q-20 -1 -11 -1 L24 -1 Q31 -1 31 -9 L31 -18 Q31 -28 21 -30 L6 -36 L6 -40 Z" fill="'+pa+'"/><path d="M-20 -40 L-20 -9 Q-20 -1 -11 -1 L-2 -1 L-2 -40Z" fill="'+SH+'"/><path d="M24 -26 Q29 -22 29 -12" stroke="'+HI+'" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-27 -1 q0 -8 9 -8 l6 0 l0 8 z" fill="#4A3628"/><path d="M24 -1 q0 -7 7 -9 q8 0 9 9 z" fill="#5B4636"/>';
 else if(!o.sit)s+='<rect x="-17" y="-76" width="15" height="72" rx="7" fill="'+pa+'"/><rect x="-17" y="-76" width="15" height="72" rx="7" fill="'+SH+'"/><rect x="2" y="-76" width="15" height="72" rx="7" fill="'+pa+'"/><path d="M13 -70 v58" stroke="'+HI+'" stroke-width="2.4" stroke-linecap="round"/><path d="M-22 -1 q0 -9 12 -9 q8 0 9 9 z" fill="#43312A"/><path d="M0 -1 q0 -9 12 -9 q10 0 11 9 z" fill="#5B4636"/><path d="M5 -7 q6 -2.4 12 0" stroke="rgba(255,255,255,.35)" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M-22 -1.2 H23" stroke="rgba(255,255,255,.45)" stroke-width="1.4"/>';
 s+='<g transform="translate(0,'+dy+')">';
 if(!o.noBack)s+='<path d="M-15 -126 Q-27 -104 -24 -85" stroke="'+sh+'" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M-15 -126 Q-27 -104 -24 -85" stroke="rgba(38,22,66,.24)" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="-24" cy="-80" r="7.5" fill="'+sk+'"/><circle cx="-24" cy="-80" r="7.5" fill="'+SKS+'"/>';
 if(o.style==='pony')s+='<circle cx="-31" cy="-198" r="12" fill="'+hr+'"/><path d="M-37 -192 Q-49 -172 -38 -158" stroke="'+hr+'" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M-36 -204 q4 -5 10 -4" stroke="rgba(255,255,255,.3)" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="-27" cy="-203" r="4" fill="'+(o.tie||'#F2788C')+'"/><circle cx="-28" cy="-204.4" r="1.3" fill="#fff" opacity=".6"/>';
 if(o.style==='bob')s+='<path d="M-34 -186 Q-40 -152 -16 -150 L-14 -182 Z" fill="'+hr+'"/><path d="M-34 -186 Q-40 -152 -16 -150 L-14 -182 Z" fill="rgba(0,0,0,.15)"/>';
 s+='<path d="M-29 -78 L-29 -118 Q-29 -140 -10 -141 L10 -141 Q29 -140 29 -118 L29 -78 Q29 -70 21 -70 L-21 -70 Q-29 -70 -29 -78Z" fill="'+sh+'"/>';
 if(o.stripe)s+='<path d="M-29 -112 h58 v7 h-58z M-29 -96 h58 v7 h-58z" fill="rgba(255,255,255,.38)"/>';
 if(o.pocket)s+='<rect x="6" y="-110" width="13" height="11" rx="2" fill="rgba(0,0,0,.08)"/><path d="M6 -107 h13" stroke="rgba(255,255,255,.3)" stroke-width="1.2"/>';
 s+='<path d="M-29 -78 L-29 -118 Q-29 -140 -10 -141 L-5 -141 Q-17 -122 -13 -70 L-21 -70 Q-29 -70 -29 -78Z" fill="'+SH+'"/>';
 s+='<path d="M26.5 -130 Q29.5 -112 27.5 -78" stroke="'+HI+'" stroke-width="3" fill="none" stroke-linecap="round"/>';
 s+='<path d="M7 -118 q5 12 1 27 M-3 -104 q3 8 0 17" stroke="rgba(30,20,50,.13)" stroke-width="2" fill="none" stroke-linecap="round"/>';
 s+='<path d="M-29 -79 Q-29 -70 -21 -70 L21 -70 Q29 -70 29 -79 Z" fill="rgba(30,20,50,.16)"/>';
 s+='<path d="M-10 -141 Q0 -129 10 -141" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="3.4" stroke-linecap="round"/>';
 s+='<rect x="-6" y="-153" width="13" height="15" rx="4" fill="'+sk+'"/><rect x="-6" y="-153" width="13" height="8" rx="3" fill="'+SKS+'"/>';
 s+='<circle cx="3" cy="-182" r="33" fill="'+sk+'"/><path d="M-30 -178 A33 33 0 0 0 20 -153.5 A38 38 0 0 1 -30 -178Z" fill="'+SKS+'"/><path d="M33 -197 A33 33 0 0 1 35.5 -171" stroke="rgba(255,255,255,.6)" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
 s+='<ellipse cx="-24" cy="-180" rx="6" ry="8" fill="'+sk+'"/><ellipse cx="-24" cy="-180" rx="6" ry="8" fill="'+SKS+'"/><path d="M-26 -183 q2.5 4 -1 6.5" stroke="rgba(0,0,0,.16)" stroke-width="1.6" fill="none"/>';
 if(o.style==='bob')s+='<path d="M-32 -180 Q-38 -220 4 -219 Q39 -218 38 -186 Q30 -201 16 -203 Q-2 -207 -16 -199 Q-24 -194 -26 -176 Z" fill="'+hr+'"/>';
 else s+='<path d="M-31 -184 Q-36 -219 2 -219 Q38 -219 37 -186 Q30 -201 14 -203 Q18 -195 12 -193 Q-2 -205 -14 -197 Q-22 -195 -31 -184Z" fill="'+hr+'"/>';
 s+='<path d="M-13 -211 Q7 -219 25 -207" stroke="rgba(255,255,255,.32)" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-3 -206 Q10 -211 20 -203" stroke="rgba(255,255,255,.18)" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-28 -186 Q-20 -196 -10 -198" stroke="rgba(0,0,0,.18)" stroke-width="2" fill="none" stroke-linecap="round"/>';
 if(o.cap)s+='<path d="M-30 -196 Q-28 -224 4 -224 Q34 -224 36 -197 Z" fill="'+o.cap+'"/><path d="M-30 -196 Q-28 -224 4 -224 Q-10 -214 -14 -196 Z" fill="rgba(0,0,0,.14)"/><path d="M30 -199 Q48 -199 54 -193 Q40 -191 28 -192Z" fill="'+o.cap+'"/><path d="M6 -222 Q24 -220 31 -205" stroke="rgba(255,255,255,.35)" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
 s+=faceSVG(o.face||'smile',o.mask);
 return s+'</g>'}

/* ───────── 사람 그림 ───────── */
const INK='#3A2E28';
function faceSVG(t,mask){
 const eo='<ellipse cx="5" cy="-184" rx="2.9" ry="3.9" fill="'+INK+'"/><ellipse cx="21" cy="-184" rx="2.9" ry="3.9" fill="'+INK+'"/><circle cx="6.1" cy="-185.6" r="1.05" fill="#fff"/><circle cx="22.1" cy="-185.6" r="1.05" fill="#fff"/>';
 const st=' stroke="'+INK+'" stroke-width="2.4" fill="none" stroke-linecap="round"';
 const closed='<path d="M1 -184 q4 3.6 8 0 M17 -184 q4 3.6 8 0"'+st+'/>';
 const happy='<path d="M1 -182 q4 -5 8 0 M17 -182 q4 -5 8 0"'+st+'/>';
 const ck=(o)=>'<ellipse cx="-1" cy="-171" rx="6" ry="3.8" fill="#F39A93" opacity="'+o+'"/><ellipse cx="28.5" cy="-172" rx="4.8" ry="3.5" fill="#F39A93" opacity="'+o+'"/>';
 const brow='<path d="M0 -193 q4.5 -2.5 9 -.5 M16 -193.5 q4.5 -2 9 .5" stroke="'+INK+'" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".7"/>';
 const nose='<path d="M31.5 -179 q3 3 .2 5.2" stroke="#D49276" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
 let s='';
 switch(t){
  case 'ah':s='<path d="M1 -184 h8 M17 -184 h8"'+st+'/>'+ck(.5)+'<ellipse cx="19" cy="-165" rx="3.4" ry="4.6" fill="#8E3B3B"/>';break;
  case 'sneeze':s=closed+'<path d="M0 -192 l8 2.5 M26 -192 l-8 2.5" stroke="'+INK+'" stroke-width="1.8" stroke-linecap="round"/>'+ck(.7)+'<ellipse cx="20" cy="-164" rx="5.6" ry="6.6" fill="#8E3B3B"/>';break;
  case 'cough':s=closed+ck(.65)+'<ellipse cx="20" cy="-164.5" rx="4.2" ry="4.6" fill="#8E3B3B"/>';break;
  case 'sick':s='<path d="M1 -183 q4 2.6 8 0 M17 -183 q4 2.6 8 0"'+st+'/>'+ck(.85)+'<path d="M12.5 -166 q5 -1.8 10 0"'+st+'/>';break;
  case 'oops':s=eo+brow+ck(.5)+'<circle cx="18" cy="-165" r="3.2" fill="#8E3B3B"/>';break;
  case 'eat':s=happy+ck(.6)+'<path d="M11.5 -168 q6.5 8 13 0 z" fill="#8E3B3B"/>';break;
  case 'itch':s='<ellipse cx="5" cy="-184" rx="2.9" ry="3.9" fill="'+INK+'"/><circle cx="6.1" cy="-185.6" r="1.05" fill="#fff"/><path d="M16.5 -184 q4.5 3.6 9 0"'+st+'/>'+ck(.55)+'<path d="M11.5 -166 q3 -2.2 6 0 q3 2.2 6 0"'+st+'/>';break;
  case 'happy':s=happy+ck(.6)+'<path d="M10.5 -168 q7 8 14 0"'+st+'/>';break;
  default:s=eo+ck(.5)+'<path d="M11 -167.5 q6.5 6.5 13 0"'+st+'/>';
 }
 s+=nose;
 if(mask)s+='<path d="M-4 -177 Q18 -182 37 -176 Q40 -160 27 -151 Q9 -146 -4 -157 Z" fill="#F5F8FB" stroke="#A9BBCB" stroke-width="1.6"/><path d="M2 -169 Q19 -172 35 -168 M3 -161 Q18 -163 33 -160" stroke="#C7D3DE" stroke-width="1.4" fill="none"/><path d="M-4 -170 L-21 -181" stroke="#A9BBCB" stroke-width="1.6"/>';
 return s}
/* 앞팔·손은 따로(움직임) */
function mkKid(layer,o){
 const g=el('g',{},layer),arm=el('path',{fill:'none','stroke-linecap':'round'},layer),hand=el('circle',{},layer),prop=el('g',{},layer);
 const k={o:Object.assign({x:0,y:0,s:1,f:1},o),g,arm,hand,prop,key:'',
  dy(){return this.o.kneel?34:0},
  L(lx,ly,body){return [this.o.x+this.o.f*this.o.s*lx,this.o.y+this.o.s*(ly+(body===false?0:this.dy()))]},
  render(){const key=JSON.stringify([this.o.face,this.o.mask,this.o.f,this.o.kneel,this.o.shirt]);if(key!==this.key){this.key=key;g.innerHTML=kidSVG(this.o)}g.setAttribute('transform','translate('+this.o.x.toFixed(1)+','+this.o.y.toFixed(1)+') scale('+(this.o.f*this.o.s)+','+this.o.s+')')},
  set(p){Object.assign(this.o,p);this.render();return this},
  rest(){return this.L(25,-82)},
  setArm(H,E,w,col){const s=this.o.s,S=this.L(16,-128);H=H||this.rest();const mx=(S[0]+H[0])/2,my=(S[1]+H[1])/2,dx=H[0]-S[0],dy=H[1]-S[1],Ln=Math.hypot(dx,dy)||1;const half=39*s;const b=Math.sqrt(Math.max(0,half*half-(Ln/2)*(Ln/2)))*1.9;const f=this.o.f;let C=[mx+(-dy*f)/Ln*b,my+(dx*f)/Ln*b];
   if(E){const C2=[2*E[0]-mx,2*E[1]-my];C=L2(C,C2,w===undefined?1:w)}
   arm.setAttribute('d','M'+S[0].toFixed(1)+' '+S[1].toFixed(1)+' Q'+C[0].toFixed(1)+' '+C[1].toFixed(1)+' '+H[0].toFixed(1)+' '+H[1].toFixed(1));arm.setAttribute('stroke',col||this.o.shirt||'#7FB7E6');arm.style.stroke='color-mix(in srgb,'+(col||this.o.shirt||'#7FB7E6')+' 86%,#1B1430)';arm.setAttribute('stroke-width',13*s);hand.setAttribute('cx',H[0].toFixed(1));hand.setAttribute('cy',H[1].toFixed(1));hand.setAttribute('r',7.6*s);hand.setAttribute('fill',this.o.skin||'#F6D2B5');this.H=H;this.E=[(S[0]+2*C[0]+H[0])/4,(S[1]+2*C[1]+H[1])/4];return H},
  propAt(svg,x,y,r,sc){if(prop._s!==svg){prop._s=svg;prop.innerHTML=svg}prop.setAttribute('transform','translate('+x.toFixed(1)+','+y.toFixed(1)+') rotate('+(r||0)+') scale('+(sc||1)+')')},
  hide(v){[g,arm,hand,prop].forEach(e=>e.style.display=v?'none':'')}};
 k.render();k.setArm();return k}
const BREAD='<path d="M-11 4 Q-13 -9 0 -10 Q13 -9 11 4 Z" fill="#E7AE63" stroke="#B9783A" stroke-width="1.4"/><path d="M-6 -4 q3 -2 6 0 M1 -5 q3 -2 6 0" stroke="#C88B4A" stroke-width="1.2" fill="none"/>';
const CUP=w=>'<path d="M-9 -12 L9 -12 L7.2 9 Q7 11.5 4.5 11.5 L-4.5 11.5 Q-7 11.5 -7.2 9Z" fill="#EEF7FC" stroke="#86B4CF" stroke-width="1.6"/>'+(w?'<path d="M-8.4 -4 L8.4 -4 L7.2 9 Q7 10.5 4.5 10.5 L-4.5 10.5 Q-7 10.5 -7.2 9Z" fill="#9FD3EE" opacity=".85"/>':'');
const SHIELD='<circle r="22" fill="#fff" opacity=".92"/><path d="M0 -15 -12 -10v8c0 7.5 5 13 12 15.5C7 11 12 5.5 12 -2v-8z" fill="#1F8060"/><path d="M-5.5 0l4 4 7.5-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
function bubbleSVG(t,w){w=w||86;return '<path d="M0 0 h'+w+' a12 12 0 0 1 12 12 v18 a12 12 0 0 1 -12 12 h-'+(w-30)+' l-14 12 l2 -12 h-6 a12 12 0 0 1 -12 -12 v-18 a12 12 0 0 1 12 -12z" transform="translate(12,0)" fill="#fff" stroke="#5A4A3E" stroke-width="2"/><text x="'+(12+w/2)+'" y="29" text-anchor="middle" font-size="21" font-family="Jua, sans-serif" fill="#3A2E28">'+t+'</text>'}
const MOSQ='<g><ellipse cx="-9" cy="2" rx="11" ry="4.3" fill="#5D4B66"/><path d="M-15 -1.5v7M-10 -2.3v8.5M-5 -1.5v7" stroke="#9C89A6" stroke-width="1.4"/><ellipse cx="4" cy="0" rx="5.6" ry="4.6" fill="#4E3E57"/><circle cx="11" cy="-1" r="3.5" fill="#4E3E57"/><circle cx="12.3" cy="-2.1" r="1.15" fill="#fff"/><path d="M14 0.5 L22 3.5" stroke="#4E3E57" stroke-width="1.4" stroke-linecap="round"/><path d="M1 4 L-5 13 M4 4.5 L3 14 M7 3.5 L12 13" stroke="#4E3E57" stroke-width="1.1" fill="none" stroke-linecap="round"/><g class="gx-wing"><ellipse cx="-1" cy="-9" rx="10.5" ry="4.4" fill="#E9F2FB" fill-opacity=".85" stroke="#A9BCCF" stroke-width=".9" transform="rotate(-18)"/></g></g>';

/* ───────── 배경 그림 ───────── */
const BG={
 room(){let s='<defs><linearGradient id="gxWall1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6E8"/><stop offset="1" stop-color="#F8E9D2"/></linearGradient></defs><rect width="800" height="480" fill="url(#gxWall1)"/>';
  s+='<rect y="322" width="800" height="158" fill="#E5C79C"/>';
  for(let y=350;y<480;y+=34)s+='<path d="M0 '+y+' H800" stroke="#D3B07F" stroke-width="2"/>';
  for(let i=0;i<9;i++){const y=322+((i%4))*34;s+='<path d="M'+(60+i*95)+' '+y+' v34" stroke="#D3B07F" stroke-width="2"/>'}
  s+='<rect y="310" width="800" height="14" fill="#D7B68A"/>';
  s+='<rect x="64" y="46" width="340" height="178" rx="12" fill="#B98858"/><rect x="77" y="59" width="314" height="152" rx="7" fill="#3F6B58"/><rect x="70" y="222" width="328" height="9" rx="4" fill="#A97A4C"/><rect x="300" y="215" width="22" height="7" rx="2" fill="#F3F0E6"/><rect x="330" y="216" width="16" height="6" rx="2" fill="#F5C26B"/>';
  s+='<g stroke="#E9F3EC" stroke-width="4" stroke-linecap="round" fill="none" opacity=".75"><circle cx="128" cy="104" r="20"/><path d="M128 76v-8M128 140v-8M100 104h-8M164 104h-8"/><path d="M182 96h110M182 124h80M182 152h150"/></g>';
  s+='<rect x="500" y="44" width="230" height="182" rx="10" fill="#fff" stroke="#E2D2BC" stroke-width="3"/><rect x="511" y="55" width="208" height="160" rx="5" fill="#CFE7F6"/><ellipse cx="575" cy="110" rx="32" ry="13" fill="#fff"/><ellipse cx="600" cy="100" rx="24" ry="14" fill="#fff"/><ellipse cx="672" cy="160" rx="26" ry="10" fill="#fff" opacity=".9"/><path d="M615 55v160M511 135h208" stroke="#fff" stroke-width="6"/>';
  s+='<path d="M511 215 L719 215 L700 480 L390 480Z" fill="url(#gxBeam)" opacity=".55"/><path d="M492 40 q-14 90 4 194 l24 0 q-14 -100 0 -194z" fill="#F4B9A3"/><path d="M738 40 q14 90 -4 194 l-24 0 q14 -100 0 -194z" fill="#F4B9A3"/>';
  s+='<circle cx="446" cy="88" r="24" fill="#fff" stroke="#D9C6AC" stroke-width="4"/><path d="M446 88v-13M446 88l9 6" stroke="#5A4A3E" stroke-width="3" stroke-linecap="round"/>';
  s+='<path d="M742 318 l8 -36 h36 l8 36z" fill="#D98A5C"/><path d="M768 284 q-30 -30 -18 -62 q20 20 18 62z M768 284 q4 -46 28 -64 q4 34 -28 64z M768 284 q-10 -36 4 -72 q16 30 -4 72z" fill="#7BB57D"/>';
  return s},
 hall(){let s='<rect width="800" height="480" fill="#F6ECDD"/><rect y="0" width="800" height="70" fill="#EFE1CB"/>';
  s+='<rect y="330" width="800" height="150" fill="#EADFD0"/>';
  for(let x=0;x<800;x+=80)for(let y=330;y<480;y+=50)if(((x/80)+(y-330)/50)%2===0)s+='<rect x="'+x+'" y="'+y+'" width="80" height="50" fill="#E1D3C1"/>';
  s+='<rect y="318" width="800" height="14" fill="#D7C2A5"/>';
  s+='<rect x="40" y="110" width="150" height="120" rx="8" fill="#D9A86C"/><rect x="48" y="118" width="134" height="104" rx="4" fill="#E9C38F"/><rect x="60" y="128" width="50" height="40" fill="#fff" transform="rotate(-4 85 148)"/><rect x="118" y="132" width="52" height="34" fill="#FCE3A5" transform="rotate(3 144 149)"/><rect x="72" y="176" width="88" height="34" fill="#D6ECF7"/><circle cx="85" cy="130" r="3.5" fill="#E46A5D"/><circle cx="144" cy="134" r="3.5" fill="#4A8DD4"/>';
  s+='<rect x="248" y="96" width="160" height="236" rx="4" fill="#C08F5E"/><rect x="258" y="106" width="140" height="226" fill="#E4C397"/><rect x="274" y="122" width="108" height="78" rx="4" fill="#D5ECF7" stroke="#B9895A" stroke-width="4"/><path d="M290 132 l20 0 M290 142 l34 0" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="274" y="214" width="108" height="100" rx="4" fill="none" stroke="#CFA673" stroke-width="3"/>';
  s+='<rect x="380" y="276" width="10" height="50" rx="5" fill="#8B96A1"/><rect x="382" y="279" width="3" height="42" rx="1.5" fill="#D6DCE2"/>';
  s+='<rect x="282" y="66" width="92" height="26" rx="6" fill="#fff" stroke="#C9B08E" stroke-width="2"/><text x="328" y="85" text-anchor="middle" font-size="17" font-family="Jua, sans-serif" fill="#5A4A3E">3학년 2반</text>';
  s+='<rect x="628" y="112" width="124" height="118" rx="10" fill="#E7F3FA" stroke="#C9DDE9" stroke-width="4"/><path d="M650 130 l28 -0 M650 140 l16 0" stroke="#fff" stroke-width="5" stroke-linecap="round"/>';
  return s},
 hallFront(){return '<rect x="600" y="322" width="190" height="18" rx="5" fill="#C7D5E1"/><rect x="608" y="338" width="174" height="96" rx="6" fill="#E9EFF4"/><path d="M695 338 v96" stroke="#D5DEE6" stroke-width="2"/><circle cx="682" cy="388" r="3" fill="#AFBCC8"/><circle cx="708" cy="388" r="3" fill="#AFBCC8"/><ellipse cx="690" cy="330" rx="52" ry="8" fill="#AFC3D3"/><ellipse cx="690" cy="331" rx="6" ry="2.4" fill="#7E93A4"/><path d="M676 322 V284 Q676 270 690 270 L704 270 Q714 270 714 282 V292" stroke="#9AA8B5" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="668" y="314" width="16" height="8" rx="3" fill="#8D9BA8"/><rect x="738" y="292" width="24" height="32" rx="7" fill="#F4A7B9"/><rect x="745" y="282" width="10" height="12" rx="2" fill="#E07A93"/><text x="750" y="314" text-anchor="middle" font-size="9" font-family="Jua, sans-serif" fill="#fff">비누</text>'},
 camp(){let s='<defs><linearGradient id="gxSky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE2F6"/><stop offset="1" stop-color="#EAF6FB"/></linearGradient><linearGradient id="gxWater" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9ED4EE"/><stop offset="1" stop-color="#6FB9E0"/></linearGradient></defs>';
  s+='<rect width="800" height="480" fill="url(#gxSky3)"/><circle cx="700" cy="70" r="34" fill="#FFE39B"/><circle cx="700" cy="70" r="46" fill="#FFE39B" opacity=".3"/>';
  s+='<ellipse cx="150" cy="70" rx="44" ry="15" fill="#fff"/><ellipse cx="185" cy="62" rx="30" ry="15" fill="#fff"/><ellipse cx="470" cy="96" rx="36" ry="12" fill="#fff" opacity=".9"/>';
  s+='<path d="M0 250 Q140 170 300 230 Q450 160 620 220 Q720 190 800 215 V340 H0Z" fill="#BEDDAE"/><path d="M0 290 Q200 240 380 285 Q560 240 800 270 V360 H0Z" fill="#A9D296"/>';
  s+='<g><rect x="96" y="226" width="10" height="44" fill="#9A6B43"/><circle cx="101" cy="214" r="26" fill="#7DB878"/><circle cx="86" cy="226" r="17" fill="#8CC585"/><rect x="520" y="214" width="10" height="50" fill="#9A6B43"/><circle cx="525" cy="200" r="30" fill="#73AE70"/><circle cx="548" cy="214" r="18" fill="#86C080"/></g>';
  s+='<rect y="318" width="800" height="162" fill="#CBE3A3"/>';
  s+='<path d="M640 330 L700 238 L760 330Z" fill="#F2A65A"/><path d="M700 238 L700 330 L676 330Z" fill="#E08D41"/><path d="M700 262 L716 330 L684 330Z" fill="#7B4B2A"/><path d="M700 238 L700 226" stroke="#8B5A37" stroke-width="3"/>';
  s+='<path d="M0 318 C130 326 225 352 300 392 C342 414 372 446 386 480 L0 480Z" fill="url(#gxWater)"/><path d="M0 318 C130 326 225 352 300 392 C342 414 372 446 386 480" stroke="#E6F5FC" stroke-width="5" fill="none" opacity=".8"/>';
  s+='<g stroke="#E6F5FC" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"><path d="M30 352 q14 -6 28 0 t28 0"/><path d="M130 382 q14 -6 28 0 t28 0"/><path d="M60 430 q14 -6 28 0 t28 0"/><path d="M220 448 q14 -6 28 0 t28 0"/><path d="M200 408 q12 -5 24 0"/></g>';
  s+='<ellipse cx="350" cy="378" rx="22" ry="11" fill="#B9B4A8"/><ellipse cx="318" cy="466" rx="26" ry="12" fill="#ACA79B"/><ellipse cx="402" cy="404" rx="16" ry="8" fill="#C4BFB3"/>';
  s+='<g fill="#9DCB7F"><path d="M440 470 l6 -18 l4 18z M470 466 l5 -14 l4 14z M760 470 l5 -16 l4 16z"/></g>';
  s+='<rect x="590" y="348" width="140" height="12" rx="4" fill="#B9845A"/><path d="M600 360 l-6 70 M720 360 l6 70 M606 360 l20 70 M714 360 l-20 70" stroke="#A47249" stroke-width="5" stroke-linecap="round"/>';
  s+='<rect x="636" y="338" width="50" height="10" rx="3" fill="#6F7780"/><circle cx="650" cy="343" r="2.5" fill="#A8B0B8"/>';
  return s},
 campFront(){return '<path d="M630 302 h60 v26 a10 10 0 0 1 -10 10 h-40 a10 10 0 0 1 -10 -10z" fill="#9AA5B1"/><rect x="624" y="296" width="72" height="9" rx="4" fill="#7F8B97"/><path d="M618 312 h-8 M702 312 h8" stroke="#6F7780" stroke-width="5" stroke-linecap="round"/>'},
 night(){let s='<defs><linearGradient id="gxNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E4777"/><stop offset="1" stop-color="#4E5788"/></linearGradient><pattern id="gxMesh" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 0 L9 9 M9 0 L0 9" stroke="#E7EEF8" stroke-width=".9" opacity=".55"/></pattern></defs>';
  s+='<rect width="800" height="480" fill="url(#gxNight)"/><rect y="380" width="800" height="100" fill="#7A6352"/><path d="M0 380 H800" stroke="#5E4B3E" stroke-width="5"/>';
  s+='<rect x="44" y="60" width="210" height="190" rx="8" fill="#6D5A4C"/><rect x="56" y="72" width="186" height="166" fill="#1E2752"/><circle cx="120" cy="120" r="26" fill="#FFF1B8"/><circle cx="132" cy="112" r="24" fill="#1E2752"/>';
  s+='<g fill="#FFF7D6"><circle cx="190" cy="98" r="2.4"/><circle cx="214" cy="150" r="1.8"/><circle cx="90" cy="190" r="2"/><circle cx="170" cy="206" r="1.6"/><circle cx="222" cy="90" r="1.4"/></g>';
  s+='<path d="M149 72 V238" stroke="#6D5A4C" stroke-width="7"/><path d="M149 72 L216 92 L216 254 L149 238Z" fill="#9FB7D8" opacity=".35" stroke="#8C7563" stroke-width="5"/>';
  s+='<path d="M34 52 q20 100 0 210 h26 q-12 -110 0 -210z" fill="#C8A9D8"/><path d="M264 52 q-20 100 0 210 h-26 q12 -110 0 -210z" fill="#C8A9D8"/>';
  s+='<g fill="#FFF5C4" opacity=".55"><circle cx="420" cy="80" r="2"/><circle cx="560" cy="110" r="1.6"/><circle cx="700" cy="70" r="2"/></g>';
  s+='<rect x="760" y="220" width="22" height="170" rx="6" fill="#B07E52"/><rect x="330" y="318" width="450" height="66" rx="10" fill="#B98858"/><rect x="340" y="296" width="430" height="34" rx="12" fill="#F5EFE6"/>';
  s+='<ellipse cx="694" cy="292" rx="52" ry="20" fill="#FFFFFF" stroke="#E4DDD2" stroke-width="2"/>';
  s+='<rect x="300" y="350" width="26" height="40" rx="5" fill="#9C7049"/><path d="M296 352 h34" stroke="#8A6040" stroke-width="5"/><circle cx="313" cy="336" r="10" fill="#FFE7A3" opacity=".9"/>';
  return s},
 nightKid(long){const sk='#F6D2B5';return '<circle cx="690" cy="262" r="27" fill="'+sk+'"/><path d="M664 256 Q662 226 692 228 Q722 230 717 262 Q708 244 690 244 Q674 244 664 256Z" fill="#3B2A20"/><path d="M679 266 q4 3 8 0 M695 266 q4 3 8 0" stroke="'+INK+'" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M686 276 q5 3.5 10 0" stroke="'+INK+'" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="676" cy="274" rx="5" ry="3" fill="#F39A93" opacity=".5"/><ellipse cx="706" cy="274" rx="5" ry="3" fill="#F39A93" opacity=".5"/>'+
   '<path d="M360 288 Q356 262 400 264 L652 268 Q666 272 660 290 L662 336 L360 336Z" fill="#F2B5A0"/><g fill="#FFF3C9" opacity=".9"><circle cx="420" cy="296" r="5"/><circle cx="500" cy="312" r="5"/><circle cx="580" cy="292" r="5"/><circle cx="460" cy="324" r="4"/><circle cx="620" cy="320" r="4"/></g><path d="M640 268 Q666 266 664 292" stroke="#E79E89" stroke-width="7" fill="none"/>'},
 park(){let s='<defs><linearGradient id="gxSky5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C6E6F7"/><stop offset="1" stop-color="#F1F9FC"/></linearGradient></defs><rect width="800" height="480" fill="url(#gxSky5)"/>';
  s+='<ellipse cx="560" cy="64" rx="40" ry="14" fill="#fff"/><ellipse cx="592" cy="56" rx="28" ry="14" fill="#fff"/><ellipse cx="330" cy="92" rx="34" ry="11" fill="#fff" opacity=".9"/>';
  s+='<path d="M0 260 Q200 210 400 250 Q600 200 800 240 V330 H0Z" fill="#B7DCA4"/><g><circle cx="380" cy="232" r="30" fill="#86C080"/><circle cx="410" cy="242" r="22" fill="#7BB878"/><rect x="386" y="250" width="9" height="40" fill="#9A6B43"/><circle cx="760" cy="226" r="26" fill="#86C080"/><rect x="756" y="240" width="8" height="40" fill="#9A6B43"/></g>';
  s+='<rect y="318" width="800" height="162" fill="#EBD8B0"/><path d="M0 318 H800" stroke="#D8C094" stroke-width="3"/>';
  s+='<g fill="#9DCB7F"><path d="M30 334 l5 -12 l4 12z M420 336 l5 -12 l4 12z M590 340 l5 -14 l4 14z"/></g>';
  s+='<g stroke="#8E9AA6" stroke-width="7" stroke-linecap="round" fill="none"><path d="M470 330 L520 170 L570 330"/><path d="M610 330 L660 170 L710 330"/><path d="M515 172 H665"/></g><g stroke="#B8A58A" stroke-width="2.5"><path d="M555 176 V266 M595 176 V266"/><path d="M625 176 V256 M645 176 V256"/></g><rect x="548" y="264" width="54" height="9" rx="3" fill="#E7744F"/><rect x="618" y="254" width="34" height="9" rx="3" fill="#5DA9D8"/>';
  s+='<rect x="168" y="196" width="104" height="16" rx="4" fill="#F2A65A"/><path d="M178 212 L52 404 L92 404 L206 212Z" fill="#6FB9DE"/><path d="M186 212 L64 398" stroke="#9DD2EC" stroke-width="5"/>';
  s+='<path d="M250 212 V330 M290 212 V330" stroke="#E2734F" stroke-width="7" stroke-linecap="round"/><g stroke="#E8A36F" stroke-width="5"><path d="M250 236 H290 M250 262 H290 M250 288 H290 M250 314 H290"/></g><path d="M250 196 V150 Q250 136 264 136 Q278 136 278 150 V196" stroke="#E2734F" stroke-width="6" fill="none"/>';
  return s},
 parkTap(){return '<rect x="698" y="296" width="14" height="140" rx="4" fill="#9AA8B5"/><path d="M705 300 h-18 q-6 0 -6 6 v8" stroke="#8D9BA8" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="676" y="314" width="12" height="7" rx="2" fill="#7E8C99"/><rect x="636" y="396" width="110" height="16" rx="5" fill="#B8C5D1"/><rect x="644" y="410" width="94" height="30" rx="4" fill="#D3DCE4"/><rect x="726" y="380" width="18" height="16" rx="5" fill="#F4A7B9"/>'}
};
/* ───────── 살펴보기 장면 ───────── */
function avgOf(P,f){let x=0,y=0,n=0;for(const p of P){if(f(p)&&p.o>.15&&p.x!==undefined){x+=p.x;y+=p.y;n++}}return n?[x/n,y/n]:null}

const SCENES=[];
/* 1. 기침·재채기 */
SCENES.push({id:'cough',name:'기침·재채기',sub:'침방울(비말)',
 th:'<circle cx="17" cy="20" r="10" fill="#F6D2B5"/><path d="M8 16 Q8 8 17 8 Q27 8 26 16 Q20 12 8 16Z" fill="#4A3426"/><ellipse cx="24" cy="23" rx="2.6" ry="3" fill="#8E3B3B"/><g fill="#CDEBFA" stroke="#86C3E6"><circle cx="31" cy="18" r="2.6"/><circle cx="34" cy="25" r="2"/><circle cx="31" cy="30" r="1.8"/></g><circle cx="31" cy="18" r="1" fill="#8A3FC4"/>',
 prot:[{k:'mask',label:'마스크 쓰기',ic:'mask'},{k:'arm',label:'팔로 가리기',ic:'arm'}],
 steps:[['병원체가 나와요','아픈 친구가 입을 가리지 않고 재채기를 해요. 침방울(비말)에 병원체가 섞여 나와요.'],
  ['옮겨 가요','침방울이 앞으로 튀어 가까이 있는 친구에게 날아가요. 아주 작은 침방울은 공기 중에 잠시 떠 있기도 해요.'],
  ['눈·코·입으로 들어가요','병원체가 든 침방울이 친구의 눈·코·입에 닿으면 병원체가 몸속으로 들어올 수 있어요.']],
 pt:{mask:['마스크를 쓰고 재채기를 해요. 침방울이 마스크에 막혀요.','마스크가 침방울을 막아서 앞으로 거의 튀어 나가지 않아요.','친구에게 침방울이 닿지 않았어요. 마스크가 친구를 지켜 줘요.'],
     arm:['재채기가 나오려고 할 때 팔(옷소매)로 입과 코를 가려요.','침방울이 옷소매에 막혀서 앞으로 튀어 나가지 않아요.','친구에게 침방울이 닿지 않았어요. 기침 예절이 친구를 지켜 줘요.']},
 ph:[null,'막혔어요','막았어요!'],
 legend:P=>['germ','drop'].concat(P.mask||P.arm?['block']:[]),
 q:{q:'재채기가 나올 때, 친구에게 병원체를 옮기지 않으려면 어떻게 할까요?',o:['팔(옷소매)로 입과 코를 가려요','친구 쪽을 보고 크게 해요','손바닥으로 가리고 바로 친구와 손을 잡아요'],a:0,why:'팔로 가리면 침방울이 앞으로 튀지 않아요. 마스크를 쓰는 것도 도움이 돼요.'},
 build(W){W.bg.innerHTML=BG.room();
  this.A=mkKid(W.act,{x:225,y:442,s:1.12,f:1,shirt:'#F3A85C',hair:'#4A3426',pants:'#5B6884',stripe:1});
  this.B=mkKid(W.act,{x:595,y:442,s:1.12,f:-1,shirt:'#8EC3EA',hair:'#2E2420',style:'pony',pants:'#7A6A8E'});
  this.say=el('g',{opacity:0},W.fx);this.say.innerHTML=bubbleSVG('에취!',70);this.spark=el('g',{opacity:0},W.fx);this.spark.innerHTML=SPARK;
  this.ring=el('circle',{r:44,fill:'#8A3FC4','fill-opacity':.08,stroke:'#8A3FC4','stroke-width':3,'stroke-dasharray':'7 6',opacity:0},W.fx);
  this.shield=el('g',{opacity:0},W.fx);this.shield.innerHTML=SHIELD;
  const R=mulberry(11);this.P=[];
  for(let i=0;i<44;i++){const type=i<16?'reach':i<31?'fall':'air';const sz=type==='air'?2.4+R()*1.4:3.4+R()*3.6;const p={type,a:-.5+R()*.82,d:16+R()*42,r1:R(),r2:R(),r3:R(),r4:R(),ph:R()*6.28};p.el=mkP(W.pt,sz,(sz/8.5).toFixed(2));this.P.push(p)}},
 tgt(p){const B=this.B;if(p.type==='reach')return B.L(42+p.r1*16,-194+p.r2*38);if(p.type==='fall')return [300+p.r3*250,440+p.r4*28];return [330+p.r3*215,170+p.r4*100]},
 update(s,u,P,T){const A=this.A,B=this.B,prot=P.mask||P.arm;
  A.set({face:s===0?(u<.5?'ah':'sneeze'):(s===1&&u<.22?'sneeze':'sick'),mask:!!P.mask});
  let cover=0;if(P.arm)cover=s===0?seg(u,.18,.45):s===1?1-seg(u,.6,.9):0;
  if(cover>0){const R0=A.rest(),H=A.L(8,-152),E=A.L(46,-160);A.setArm(L2(R0,H,ease(cover)),E,ease(cover))}else A.setArm();
  B.set({face:s===2&&!prot&&u>.3?'oops':'smile'});B.setArm();
  const M=A.L(21,-164),bar=P.mask?A.L(38,-164):A.L(47,-160);
  const ents=[B.L(32,-175),B.L(20,-164),B.L(21,-184)];
  const sayOn=(s===0&&u>.5)||(s===1&&u<.2);this.say.setAttribute('opacity',sayOn?1:0);this.say.setAttribute('transform','translate('+(M[0]+4)+','+(M[1]-96)+')');
  for(let i=0;i<this.P.length;i++){const p=this.P[i];let x,y,o=1,c='germ';const dx=Math.cos(p.a),dy=Math.sin(p.a);const P0=[M[0]+dx*p.d,M[1]+dy*p.d];
   if(prot){const Q=[bar[0]+(p.r1-.5)*(P.mask?6:9),bar[1]+(p.r2-.5)*14];
    if(s===0){if(u<.5){o=0;x=M[0];y=M[1]}else{const k=eout(seg(u,.5,.75));x=lerp(M[0],Q[0],k);y=lerp(M[1],Q[1],k);c=k>.85?'block':'germ';if(u>.72){const bb=Math.sin(seg(u,.72,1)*Math.PI);x-=(2+p.r1*8)*bb;y+=(p.r2*9-4.5)*bb+seg(u,.72,1)*5*p.r3}}}
    else{x=Q[0];y=Q[1];c='block';if(P.arm&&!P.mask){const E=A.E||Q;x=E[0]+(p.r1-.5)*10;y=E[1]+(p.r2-.5)*10;o=s===1?1-seg(u,.55,.85)*.6:.4}}
   }else{
    if(s===0){if(u<.5){o=0;x=M[0];y=M[1]}else{const k=eout(seg(u,.5,1));x=M[0]+dx*p.d*k;y=M[1]+dy*p.d*k}}
    else{const T1=this.tgt(p),k=s===1?u:1;
     if(p.type==='reach'){const e=ease(k);x=lerp(P0[0],T1[0],e);y=lerp(P0[1],T1[1],e)-Math.sin(Math.PI*k)*16}
     else if(p.type==='fall'){x=lerp(P0[0],T1[0],eout(k));y=lerp(P0[1],T1[1],k*k)}
     else{const e=eout(k);x=lerp(P0[0],T1[0],e)+Math.sin(T*1.3+p.ph)*5*e;y=lerp(P0[1],T1[1],e)+Math.cos(T*1.1+p.ph)*4*e}
     if(s===2&&p.type==='reach'){const E=ents[i%3],kk=ease(seg(u,0,.6));x=lerp(x,E[0],kk);y=lerp(y,E[1],kk);o=1-seg(u,.55,.92)}}
   }
   setP(p,x,y,o,c)}
  const bl=s===0&&prot?Math.sin(seg(u,.6,.95)*Math.PI):0;this.spark.setAttribute('opacity',bl.toFixed(2));this.spark.setAttribute('transform','translate('+bar[0].toFixed(1)+','+bar[1].toFixed(1)+') scale('+(.8+bl*.5).toFixed(2)+')');
  const F=B.L(16,-180);this.ring.setAttribute('cx',F[0]);this.ring.setAttribute('cy',F[1]);this.ring.setAttribute('opacity',s===2&&!prot?seg(u,.3,.5):0);
  const SH=B.L(-36,-236);this.shield.setAttribute('transform','translate('+SH[0]+','+SH[1]+')');this.shield.setAttribute('opacity',s===2&&prot?seg(u,.15,.45):0)},
 focus(s,u,P,fol){const prot=P.mask||P.arm,A=this.A,B=this.B;if(s===0)return prot?A.L(40,-164):A.L(36,-164);if(s===1){if(prot)return A.L(44,-162);return (fol&&avgOf(this.P,p=>p.type==='reach'))||[410,220]}return B.L(24,-176)}
});

/* 2. 손과 물건(문손잡이) */
SCENES.push({id:'touch',name:'손과 물건',sub:'접촉 · 문손잡이',
 th:'<rect x="6" y="5" width="20" height="30" rx="2" fill="#E4C397" stroke="#C08F5E" stroke-width="2"/><rect x="21" y="16" width="3.5" height="11" rx="1.7" fill="#8B96A1"/><circle cx="29" cy="24" r="6" fill="#F6D2B5"/><g fill="#8A3FC4"><circle cx="22.7" cy="18" r="1.4"/><circle cx="28" cy="22" r="1.3"/><circle cx="31" cy="26" r="1.2"/></g>',
 prot:[{k:'armcough',label:'팔로 가리고 기침',ic:'arm'},{k:'wash',label:'먹기 전 손 씻기',ic:'soap'}],
 steps:[['병원체가 손에 묻어요','아픈 친구가 손으로 입을 가리고 기침했어요. 병원체가 손에 묻고, 그 손으로 문손잡이를 잡아요.'],
  ['옮겨 가요','병원체가 문손잡이에 남아 있어요. 다른 친구가 손잡이를 잡자 병원체가 그 친구의 손으로 옮겨 가요.'],
  ['입으로 들어가요','손을 씻지 않고 빵을 먹으면 손에 묻은 병원체가 입으로 들어올 수 있어요.']],
 pt:{armcough:['기침이 나올 때 손이 아니라 팔(옷소매)로 가려요. 손은 깨끗해요.','손이 깨끗해서 문손잡이에도 병원체가 옮지 않았어요.','친구 손에도 병원체가 없어요. 기침 예절이 여러 사람을 지켜요.'],
     wash:[null,null,'먹기 전에 비누로 손을 씻어요. 거품과 물에 병원체가 씻겨 나가요.']},
 ph:[null,null,'막았어요!'],
 legend:P=>['germ'].concat(P.armcough?['block']:[],P.wash?['wash']:[]),
 q:{q:'여러 사람이 만진 문손잡이를 잡은 뒤 간식을 먹으려고 해요. 먼저 할 일은?',o:['옷에 손을 쓱쓱 문질러요','비누로 손을 씻어요','그냥 먹어요'],a:1,why:'비누로 손을 씻으면 손에 묻은 병원체가 씻겨 나가요. 밥 먹기 전, 밖에서 돌아왔을 때 꼭 씻어요.'},
 build(W){W.bg.innerHTML=BG.hall();W.front.innerHTML=BG.hallFront();
  this.A=mkKid(W.act,{x:150,y:442,s:1.1,f:1,shirt:'#9CCB86',hair:'#3B2A20',pants:'#5B6884',pocket:1});
  this.B=mkKid(W.act,{x:880,y:442,s:1.1,f:-1,shirt:'#E99AB5',hair:'#5A3A2A',style:'bob',pants:'#4F6A8A'});
  this.water=el('path',{d:'M682 321 Q683 336 684 346',stroke:'#8CCBEE','stroke-width':6,'stroke-linecap':'round',fill:'none',opacity:0},W.fx);
  this.bub=el('g',{},W.fx);this.shield=el('g',{opacity:0},W.fx);this.shield.innerHTML=SHIELD;
  this.H0=[385,300];const R=mulberry(23);this.P=[];
  for(let i=0;i<22;i++){const p={ox:(R()-.5)*11,oy:(R()-.5)*11,hx:385+(R()-.5)*9,hy:280+R()*40,dx:R(),r1:R()};p.el=mkP(W.pt,0,.82);this.P.push(p)}},
 update(s,u,P,T){const A=this.A,B=this.B,ac=P.armcough,wash=P.wash,H0=this.H0;
  /* 아픈 친구 */
  let ax=150,af=1,af2='sick',AH=null,AE=null,aw=0;
  if(s===0){ax=lerp(150,292,ease(seg(u,.4,.6)));
   const c=seg(u,.05,.16)*(1-seg(u,.3,.4));af2=(u>.1&&u<.32)?'cough':'sick';
  }else if(s===1){ax=lerp(292,-100,ease(seg(u,.08,.62)));af=u<.08?1:-1}else ax=-200;
  A.set({x:ax,f:af,face:af2});
  if(s===0){const c=seg(u,.05,.16)*(1-seg(u,.3,.4)),r=seg(u,.6,.8);
   if(c>0){if(ac)A.setArm(L2(A.rest(),A.L(8,-152),ease(c)),A.L(46,-160),ease(c));else A.setArm(L2(A.rest(),A.L(28,-162),ease(c)))}
   else if(r>0)A.setArm(L2(A.rest(),H0,ease(r)));else A.setArm()}
  else if(s===1&&u<.08)A.setArm(H0);else A.setArm();
  A.hide(ax<-150);
  /* 다른 친구 */
  let bx=880,bf=-1,bface='smile';
  if(s===1)bx=lerp(880,482,ease(seg(u,0,.5)));
  if(s===2){if(wash){bf=1;bx=lerp(482,600,ease(seg(u,0,.22)))}else bx=482}
  if(s===2&&((!wash&&u>.45)||(wash&&u>.84)))bface='eat';
  B.set({x:bx,f:bf,face:bface});B.hide(bx>840);
  const hold=B.L(34,-114);let BH=null,bread=0;
  if(s===1){const r=seg(u,.5,.68),bk=seg(u,.8,.95);BH=bk>0?L2(H0,hold,ease(bk)):r>0?L2(B.rest(),H0,ease(r)):null}
  if(s===2){if(!wash){const m=B.L(27,-161),k=seg(u,.08,.45);BH=L2(hold,m,ease(k));if(u>.45)BH=[BH[0]+Math.sin(u*60)*1.5,BH[1]+Math.sin(u*45)];bread=1}
   else{const bas=[676,328];if(u<.22)BH=null;else if(u<.32)BH=L2(B.rest(),bas,ease(seg(u,.22,.32)));else if(u<.66)BH=[bas[0]+Math.sin(T*14)*5,bas[1]+Math.cos(T*11)*2];else if(u<.74)BH=L2(bas,hold,ease(seg(u,.66,.74)));else BH=L2(hold,B.L(27,-161),ease(seg(u,.76,.92)));bread=u>.72?1:0}}
  BH=B.setArm(BH);
  if(bread)B.propAt(BREAD,BH[0]+(bf===1?3:-3),BH[1]-7,0,1.05);else B.propAt('',0,0);
  /* 물·거품 */
  const scrub=s===2&&wash&&u>.3&&u<.7;this.water.setAttribute('opacity',scrub?.9:0);
  if(scrub)bubbles(this.bub,676,326,9,T,1);else this.bub.innerHTML='';
  /* 병원체 */
  const Ah=A.H||A.rest(),Bh=B.H||B.rest();
  for(let i=0;i<this.P.length;i++){const p=this.P[i];let x=0,y=0,o=0,c='germ';const onH=(h)=>[h[0]+p.ox,h[1]+p.oy],hdl=[p.hx,p.hy];
   if(ac){if(s===0&&u>.14){const E=A.E||Ah;x=E[0]+p.ox;y=E[1]+p.oy;c='block';o=1-seg(u,.38,.5)}}
   else if(s===0){if(u>.14){[x,y]=onH(Ah);o=seg(u,.14,.2);if(i<15&&u>.82){[x,y]=L2(onH(Ah),hdl,ease(seg(u,.82,.95)))}}}
   else if(s===1){if(i<15){[x,y]=hdl;o=1;if(i<11&&u>.68){[x,y]=L2(hdl,onH(Bh),ease(seg(u,.68,.78)))}}else{[x,y]=onH(Ah);o=1-seg(u,0,.4)}}
   else{if(i<11){[x,y]=onH(Bh);o=1;
     if(!wash&&u>.48){const m=B.L(22,-164);[x,y]=L2(onH(Bh),m,ease(seg(u,.48,.72)));o=1-seg(u,.62,.85)}
     if(wash&&u>.36){c='wash';const dr=[690,331];[x,y]=L2(onH(Bh),[dr[0]+(p.dx-.5)*10,dr[1]+4],ease(seg(u,.36,.62)));o=1-seg(u,.56,.66)}}
    else if(i<15){[x,y]=hdl;o=.95}}
   setP(p,x,y,o,c)}
  const sh=B.L(-36,-234);this.shield.setAttribute('transform','translate('+sh[0]+','+sh[1]+')');this.shield.setAttribute('opacity',s===2?(ac?seg(u,.4,.6):wash?seg(u,.7,.85):0):0)},
 focus(s,u,P,fol){const A=this.A,B=this.B,H0=this.H0;
  if(s===0){if(P.armcough)return u<.5?(A.E||A.L(40,-150)):H0;return fol&&u<.82?(A.H||H0):H0}
  if(s===1)return fol&&u>.72&&!P.armcough?(B.H||H0):H0;
  if(P.wash)return u<.7?[680,328]:B.L(26,-160);return fol&&u<.45?(B.H||B.L(26,-160)):B.L(24,-162)}
});

/* 3. 물과 음식 */
SCENES.push({id:'water',name:'물과 음식',sub:'오염된 물 · 음식',
 th:'<path d="M2 26 q6 -4 12 0 t12 0 t12 0 V38 H2Z" fill="#8FCBEA"/><path d="M13 8 h14 l-2 18 h-10z" fill="#EEF7FC" stroke="#86B4CF" stroke-width="1.8"/><path d="M13.8 15 h12.4 l-1.3 11 h-9.8z" fill="#9FD3EE"/><g fill="#8A3FC4"><circle cx="18" cy="20" r="1.4"/><circle cx="22" cy="23" r="1.2"/><circle cx="9" cy="31" r="1.3"/><circle cx="30" cy="32" r="1.3"/></g>',
 prot:[{k:'boil',label:'끓여 마시기·익혀 먹기',ic:'pot'}],
 steps:[['병원체가 물속에 있어요','냇물은 맑아 보여도 눈에 보이지 않는 병원체가 들어 있을 수 있어요.'],
  ['컵에 담겨요','냇물을 컵으로 뜨면 물속의 병원체도 함께 컵에 담겨요.'],
  ['입으로 들어가요','끓이지 않은 물을 마시면 병원체가 몸속으로 들어올 수 있어요. 오염된 음식을 먹을 때도 마찬가지예요.']],
 pt:{boil:[null,'컵에 담긴 물을 그냥 마시지 않고 냄비에 부어 끓일 거예요.','물을 끓이면 병원체가 힘을 잃어요. 식혀서 마셔요. 음식도 잘 익혀 먹어요.']},
 ph:[null,null,'막았어요!'],
 legend:P=>['germ'].concat(P.boil?['weak']:[]),
 q:{q:'캠핑장의 냇물이 아주 맑아 보여요. 어떻게 마시면 좋을까요?',o:['맑으니까 그냥 마셔요','손으로 떠서 마셔요','끓인 물을 마셔요'],a:2,why:'맑아 보여도 병원체가 있을 수 있어요. 물은 끓여서 마시고, 음식은 익혀 먹어요.'},
 build(W){W.bg.innerHTML=BG.camp();W.front.innerHTML=BG.campFront();
  this.fire=el('g',{opacity:0},W.back);this.fire.innerHTML='<path d="M646 338 q4 -14 10 -18 q-2 10 6 14 q2 -10 8 -14 q2 10 -2 18z" fill="#F7A23B"/><path d="M652 338 q3 -8 6 -10 q0 6 4 8 q2 -6 4 -8 q1 6 -2 10z" fill="#FFE07A"/>';
  this.kid=mkKid(W.act,{x:390,y:440,s:1.08,f:-1,shirt:'#F6CF6A',hair:'#2E2420',pants:'#6A7FA8',cap:'#E46A5D'});
  this.steam=el('g',{opacity:0},W.fx);this.steam.innerHTML='<path d="M644 288 q-8 -14 0 -26 q8 -12 0 -26" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/><path d="M664 290 q-8 -14 0 -26 q8 -12 0 -26" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/><path d="M682 288 q-8 -14 0 -26 q8 -12 0 -26" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>';
  this.say=el('text',{opacity:0,x:752,y:300,'text-anchor':'middle','font-size':21,'font-family':'Jua, sans-serif',fill:'#3A2E28',stroke:'#fff','stroke-width':5,'paint-order':'stroke'},W.fx);this.say.textContent='보글보글';
  this.pb=el('g',{},W.fx);this.shield=el('g',{opacity:0},W.fx);this.shield.innerHTML=SHIELD;
  const R=mulberry(37);this.P=[];
  for(let i=0;i<24;i++){let x,y;if(i<7){x=300+R()*24;y=402+R()*14}else{x=24+R()*256;y=lerp(348+x*.15,468,R())}const p={bx:x,by:y,ph:R()*6.28,ox:(R()-.5)*10,oy:-3+R()*9,px:640+R()*40,py:316+R()*14};p.el=mkP(W.pt,0,.8);this.P.push(p)}},
 update(s,u,P,T){const K=this.kid,boil=P.boil;
  let kx=390,kf=-1,kn=false,face='smile';
  if(s===1)kn=u>.1&&u<.82;
  if(s===2){if(boil){kf=1;kx=lerp(390,560,ease(seg(u,0,.2)));if(u>.84)face='eat'}else if(u>.38)face='eat'}
  K.set({x:kx,f:kf,kneel:kn,face});
  const hold=K.L(34,-112),dip=[324,406],mouth=K.L(28,-160);let H=null,tilt=0,full=false;
  if(s===0)H=null;
  if(s===1){if(u<.12)H=null;else if(u<.36)H=L2(K.rest(),dip,ease(seg(u,.12,.36)));else if(u<.56)H=[dip[0]+Math.sin(u*40)*2,dip[1]];else if(u<.82)H=L2(dip,K.L(38,-100),ease(seg(u,.56,.82)));else H=L2(K.L(38,-100,false),hold,ease(seg(u,.82,1)));full=u>.42}
  if(s===2){full=true;if(!boil){H=L2(hold,mouth,ease(seg(u,0,.38)));tilt=-55*ease(seg(u,.3,.5));if(u>.6)full=false}
   else{const rim=[640,300];if(u<.2)H=null;else if(u<.3){H=L2(K.rest(),rim,ease(seg(u,.2,.3)));tilt=70*seg(u,.22,.3)}else if(u<.38){H=rim;tilt=70;full=false}else if(u<.8){H=L2(rim,hold,ease(seg(u,.38,.48)));tilt=70*(1-seg(u,.38,.46));full=false}else{H=L2(hold,mouth,ease(seg(u,.8,.95)));tilt=-55*seg(u,.9,1);full=true}}}
  H=K.setArm(H);const cup=[H[0]+(kf===1?6:-6),H[1]-8];K.propAt(CUP(full),cup[0],cup[1],tilt*(kf===1?1:-1),1.05);
  const boiling=s===2&&boil&&u>.34&&u<.82;this.fire.setAttribute('opacity',boiling?1:0);this.steam.setAttribute('opacity',boiling?.4+.4*Math.abs(Math.sin(T*3)):0);this.steam.setAttribute('transform','translate(0,'+(-((T*14)%10))+')');
  this.say.setAttribute('opacity',boiling&&u<.75?1:0);
  if(boiling)bubbles(this.pb,660,318,6,T,.7);else this.pb.innerHTML='';
  for(let i=0;i<this.P.length;i++){const p=this.P[i];let x=p.bx+Math.sin(T*.8+p.ph)*6,y=p.by+Math.cos(T*1.1+p.ph)*3,o=1,c='germ';
   const inCup=[cup[0]+p.ox*.8,cup[1]+p.oy];
   if(i<7){if(s===1&&u>.36){[x,y]=L2([x,y],inCup,ease(seg(u,.36,.5)))}
    if(s===2){if(!boil){[x,y]=inCup;if(u>.4){[x,y]=L2(inCup,K.L(22,-163),ease(seg(u,.4,.62)));o=1-seg(u,.55,.8)}}
     else{if(u<.24)[x,y]=inCup;else{const pot=[p.px+Math.sin(T*3+p.ph)*2,p.py+Math.cos(T*4+p.ph)*2];[x,y]=u<.34?L2(inCup,pot,ease(seg(u,.24,.34))):pot;if(u>.42){c='weak';o=1-seg(u,.5,.78)}}}}}
   setP(p,x,y,o,c)}
  const sh=K.L(-36,-236);this.shield.setAttribute('transform','translate('+sh[0]+','+sh[1]+')');this.shield.setAttribute('opacity',s===2&&boil?seg(u,.84,.95):0)},
 focus(s,u,P,fol){const K=this.kid;if(s===0)return fol?[this.P[9].x||150,this.P[9].y||400]:[200,410];if(s===1)return fol&&u>.3?(K.H||[324,406]):[320,404];if(P.boil)return u<.82?[660,318]:K.L(26,-160);return K.L(24,-160)}
});

/* 4. 곤충(모기) */
SCENES.push({id:'insect',name:'곤충(모기)',sub:'모기를 통한 감염',
 th:'<g transform="translate(19 21) scale(1.25)">'+MOSQ+'</g>',
 prot:[{k:'net',label:'모기장 치기',ic:'net'},{k:'long',label:'긴 옷 입기',ic:'shirt'}],
 steps:[['모기가 날아와요','어떤 모기는 몸속에 병원체를 지니고 있어요. 밤에 모기가 방 안으로 날아 들어와요.'],
  ['옮겨 가요','모기가 잠든 친구에게 날아가요. 병원체도 모기 몸에 실려 함께 옮겨 가요.'],
  ['피부로 들어가요','모기가 피부를 물면 모기 몸속의 병원체가 우리 몸속으로 들어올 수 있어요.']],
 pt:{net:[null,'모기장이 모기를 막아요. 모기가 친구 곁으로 들어가지 못해요.','모기가 친구를 물지 못하고 날아가요. 병원체가 들어오지 않았어요.'],
     long:[null,'긴 옷을 입고 자요. 팔과 다리의 피부가 옷으로 가려져 있어요.','모기가 옷 위에 앉았지만 피부를 물기 어려워요. 그냥 날아가요.']},
 ph:[null,null,'막았어요!'],
 legend:()=>['germ','mosq'],
 q:{q:'모기 같은 곤충을 통해 병원체가 옮는 것을 막는 방법은?',o:['모기장을 치거나 긴 옷을 입어요','손을 자주 씻으면 모기에 물리지 않아요','모기는 병원체를 옮기지 않으니 괜찮아요'],a:0,why:'모기장과 긴 옷은 모기가 피부를 물지 못하게 막아 줘요.'},
 build(W){W.bg.innerHTML=BG.night();
  this.kidLayer=el('g',{},W.act);this.arm=el('path',{fill:'none','stroke-linecap':'round','stroke-linejoin':'round','stroke-width':13},W.act);this.sleeve=el('path',{fill:'none','stroke-linecap':'round','stroke-width':14,stroke:'#9FC6E8'},W.act);this.hand=el('circle',{cx:578,cy:303,r:7.6,fill:'#F6D2B5'},W.act);
  this.bite=el('circle',{cx:600,cy:300,r:3.4,fill:'#F07A7A',opacity:0},W.act);
  this.net=el('g',{opacity:0},W.front);this.net.innerHTML='<path d="M330 386 L330 208 Q330 132 470 122 L640 122 Q776 132 778 208 L778 386" fill="url(#gxMesh)" stroke="#E7EEF8" stroke-width="3"/><path d="M330 386 L330 208 Q330 132 470 122 L640 122 Q776 132 778 208 L778 386" fill="#E7EEF8" fill-opacity=".12"/><circle cx="554" cy="120" r="6" fill="#E7EEF8"/>';
  this.mq=el('g',{},W.fx);this.mq.innerHTML='<circle r="26" fill="#FFF7D6" opacity=".22"/><circle r="16" fill="#FFF7D6" opacity=".22"/><g transform="scale(1.75)">'+MOSQ+'</g>';this.wing=this.mq.querySelector('.gx-wing');this.spark=el('g',{opacity:0},W.fx);this.spark.innerHTML=SPARK;
  this.shield=el('g',{opacity:0},W.fx);this.shield.innerHTML=SHIELD;
  const R=mulberry(41);this.P=[];for(let i=0;i<7;i++){const p={ox:-24+R()*16,oy:-2+R()*7};p.el=mkP(W.pt,0,.5);this.P.push(p)}
  this.lastLong=null},
 mpos(s,u,P){const st=[150,150];const hov=k=>[150+Math.sin(k*6.2)*28,150+Math.sin(k*12.4)*12];
  if(s===0)return hov(u);const s0=hov(1),land=[602,286];
  if(s===1){const end=P.net?[352,214]:land;const k=P.net?ease(seg(u,0,.75)):ease(u);const c=[380,70];const a=L2(L2(s0,c,k),L2(c,end,k),k);const w=Math.sin(k*18)*8*(1-k);let p=[a[0],a[1]+w];if(P.net&&u>.75)p=[end[0]-Math.abs(Math.sin(u*30))*8,end[1]+Math.sin(u*20)*5];return p}
  if(P.net){if(u<.55)return [352+u*60-Math.abs(Math.sin(u*28))*6,214-u*90+Math.sin(u*22)*4];return L2([385,165],[140,110],ease(seg(u,.55,1)))}
  if(u<.22)return L2([602,286],land,1);if(u<.78)return land;return L2(land,[160,110],ease(seg(u,.78,1)))},
 update(s,u,P,T){const long=!!P.long;
  if(this.lastLong!==long){this.lastLong=long;this.kidLayer.innerHTML=BG.nightKid(long)}
  this.arm.setAttribute('d','M650 284 Q624 300 584 302');this.arm.setAttribute('stroke',long?'#9FC6E8':'#F6D2B5');this.sleeve.setAttribute('d',long?'M650 284 Q624 300 588 302':'M650 284 Q640 290 632 292');
  this.net.setAttribute('opacity',P.net?1:0);
  const m=this.mpos(s,u,P);const nx=this.mpos(s,Math.min(1,u+.02),P);const dir=(nx[0]-m[0])<-.3?-1:1;const fl=.35+.65*Math.abs(Math.sin(T*38));
  if(this.wing)this.wing.setAttribute('transform','translate(0,'+(-9*(1-fl))+') scale(1,'+fl.toFixed(2)+')');
  const tilt=(s===2&&!P.net&&u>.22&&u<.78)?18:0;this.mq.setAttribute('transform','translate('+m[0].toFixed(1)+','+m[1].toFixed(1)+') scale('+dir+',1) rotate('+tilt+')');const nb=P.net&&((s===1&&u>.72)||(s===2&&u<.55))?.55+.45*Math.abs(Math.sin(T*8)):0;this.spark.setAttribute('opacity',nb.toFixed(2));this.spark.setAttribute('transform','translate('+(m[0]-6).toFixed(1)+','+(m[1]+4).toFixed(1)+') scale(.75)');
  const bitten=s===2&&!P.net&&!long;this.bite.setAttribute('opacity',bitten?seg(u,.55,.65):0);
  for(let i=0;i<this.P.length;i++){const p=this.P[i];let x=m[0]+p.ox*1.75*dir*.5,y=m[1]+p.oy*1.75*.6,o=1,c='germ';
   if(bitten&&u>.3){const sk=[600,300];[x,y]=L2([x,y],sk,ease(seg(u,.3,.55)));o=1-seg(u,.5,.68)}
   setP(p,x,y,o,c)}
  this.shield.setAttribute('transform','translate(560,190)');this.shield.setAttribute('opacity',s===2&&(P.net||long)?seg(u,.6,.8):0)},
 focus(s,u,P,fol){const m=this.mpos(s,u,P);if(s===2&&!P.net)return fol&&(u<.22||u>.78)?m:[602,292];return fol?m:(s===0?[150,150]:[420,190])}
});

/* 5. 눈·코·입 만지기 */
SCENES.push({id:'face',name:'눈·코·입 만지기',sub:'씻지 않은 손',
 th:'<circle cx="18" cy="20" r="11" fill="#F6D2B5"/><path d="M7 17 Q7 8 18 8 Q29 8 29 17 Q22 12 7 17Z" fill="#2E2420"/><circle cx="15" cy="20" r="1.4" fill="#3A2E28"/><circle cx="27" cy="22" r="5.4" fill="#F6D2B5" stroke="#E4B896"/><g fill="#8A3FC4"><circle cx="26" cy="21" r="1.3"/><circle cx="29" cy="24" r="1.1"/></g>',
 prot:[{k:'wash',label:'놀고 나서 손 씻기',ic:'soap'},{k:'notouch',label:'얼굴 만지지 않기',ic:'nohand'}],
 steps:[['병원체가 손에 묻어요','여러 사람이 만진 놀이 기구에는 병원체가 묻어 있을 수 있어요. 손잡이를 잡은 손에 병원체가 묻어요.'],
  ['손을 얼굴로 가져가요','손을 씻지 않은 채로 눈이 가려워 손을 얼굴로 가져가요.'],
  ['눈·코·입으로 들어가요','씻지 않은 손으로 눈을 비비면 병원체가 눈으로 들어올 수 있어요. 코나 입을 만질 때도 마찬가지예요.']],
 pt:{wash:[null,'놀고 나서 비누로 손을 씻어요. 거품과 물에 병원체가 씻겨 나가요.','깨끗한 손이라 병원체가 몸속으로 들어오지 않았어요.'],
     notouch:[null,'가려워도 씻지 않은 손은 얼굴에 대지 않고 참아요.','손에는 아직 병원체가 있지만 몸속으로 들어오지 않았어요. 이제 손을 씻으러 가요!']},
 ph:[null,null,'막았어요!'],
 legend:P=>['germ'].concat(P.wash?['wash']:[]),
 q:{q:'놀이터에서 놀고 난 뒤 눈이 가려워요. 어떻게 할까요?',o:['손으로 눈을 세게 비벼요','먼저 비누로 손을 씻어요','친구 손으로 비벼 달라고 해요'],a:1,why:'씻지 않은 손으로 눈·코·입을 만지면 병원체가 들어올 수 있어요. 손을 먼저 씻어요.'},
 build(W){W.bg.innerHTML=BG.park();W.front.innerHTML=BG.parkTap();
  this.kid=mkKid(W.act,{x:362,y:445,s:1.1,f:-1,shirt:'#7FC8B4',hair:'#2E2420',pants:'#E28A6C',style:'pony',tie:'#F5C040'});
  this.water=el('path',{d:'M682 321 Q683 336 684 350',stroke:'#8CCBEE','stroke-width':6,'stroke-linecap':'round',fill:'none',opacity:0},W.fx);
  this.bub=el('g',{},W.fx);this.say=el('g',{opacity:0},W.fx);this.say.innerHTML=bubbleSVG('참아요!',80);
  this.shield=el('g',{opacity:0},W.fx);this.shield.innerHTML=SHIELD;
  const R=mulberry(53);this.P=[];for(let i=0;i<18;i++){const p={rx:250+(R()-.5)*5,ry:226+R()*104,ox:(R()-.5)*11,oy:(R()-.5)*11,dx:R()};p.el=mkP(W.pt,0,.82);this.P.push(p)}},
 update(s,u,P,T){const K=this.kid,wash=P.wash,nt=P.notouch&&!wash;
  let kx=362,kf=-1,face='smile';
  if(s===1){if(wash){kf=u<.04?-1:1;kx=lerp(362,612,ease(seg(u,.04,.36)))}else{kx=lerp(362,430,ease(seg(u,0,.4)));if(u>.5)face='itch'}}
  if(s===2){if(wash){kx=612;kf=1;face='happy'}else if(nt){kf=1;kx=lerp(430,560,ease(seg(u,.3,1)));face='smile'}else{kx=430;face='itch'}}
  K.set({x:kx,f:kf,face});
  const rail=[256,300],eye=K.L(22,-182);let H=null;
  if(s===0){if(u<.1)H=null;else if(u<.45)H=L2(K.rest(),rail,ease(seg(u,.1,.45)));else if(u<.75)H=rail;else H=L2(rail,K.rest(),ease(seg(u,.75,1)))}
  if(s===1){if(wash){const bas=[684,346];if(u<.36)H=null;else if(u<.44)H=L2(K.rest(),bas,ease(seg(u,.36,.44)));else if(u<.8)H=[bas[0]+Math.sin(T*14)*5,bas[1]+Math.cos(T*11)*2];else H=L2(bas,K.rest(),ease(seg(u,.8,.95)))}
   else if(nt){H=u>.5&&u<.8?L2(K.rest(),K.L(30,-118),Math.sin(seg(u,.5,.8)*Math.PI)*.6):null}
   else H=L2(K.rest(),K.L(30,-150),ease(seg(u,.4,1)))}
  if(s===2){if(!wash&&!nt){const k=ease(seg(u,0,.25));H=L2(K.L(30,-150),eye,k);if(u>.25)H=[eye[0]+Math.sin(T*12)*3,eye[1]+Math.cos(T*12)*2]}}
  H=K.setArm(H);
  const scrub=s===1&&wash&&u>.42&&u<.82;this.water.setAttribute('opacity',scrub?.9:0);if(scrub)bubbles(this.bub,684,346,9,T,1);else this.bub.innerHTML='';
  const sy=nt&&((s===1&&u>.45)||(s===2&&u<.3));this.say.setAttribute('opacity',sy?1:0);const sp=K.L(10,-262);this.say.setAttribute('transform','translate('+(sp[0]-40)+','+sp[1]+')');
  for(let i=0;i<this.P.length;i++){const p=this.P[i];let x=p.rx,y=p.ry,o=1,c='germ';const onH=[H[0]+p.ox,H[1]+p.oy];
   if(i<11){if(s===0&&u>.5)[x,y]=L2([p.rx,p.ry],onH,ease(seg(u,.5,.7)));
    if(s>=1){[x,y]=onH;if(s===1&&wash&&u>.44){c='wash';[x,y]=L2(onH,[690+(p.dx-.5)*30,402],ease(seg(u,.44,.74)));o=1-seg(u,.66,.78)}
     if(s===2&&wash){o=0}
     if(s===2&&!wash&&!nt&&u>.25){const tg=i%3===0?K.L(30,-176):eye;[x,y]=L2(onH,tg,ease(seg(u,.25,.55)));o=1-seg(u,.48,.75)}}}
   setP(p,x,y,o,c)}
  const sh=K.L(-36,-236);this.shield.setAttribute('transform','translate('+sh[0]+','+sh[1]+')');this.shield.setAttribute('opacity',s===2&&(wash||nt)?seg(u,.1,.35):0)},
 focus(s,u,P,fol){const K=this.kid;if(s===0)return fol&&u>.55?(K.H||[256,300]):[256,290];if(s===1){if(P.wash)return fol?(K.H||[684,346]):[684,346];return fol?(K.H||K.rest()):K.L(30,-140)}if(P.wash)return K.L(20,-180);if(P.notouch)return fol?(K.H||K.rest()):K.L(24,-110);return K.L(22,-180)}
});
/* ───────── 살펴보기 화면 ───────── */
SCENES[0].atmos={k:'s1',h:322,l:[615,140,440,'#FFF0C4']};SCENES[1].atmos={k:'s2',h:330,l:[330,150,400,'#FFF3D6']};SCENES[2].atmos={k:'s3',h:318,l:[700,70,560,'#FFE6A3']};SCENES[3].atmos={k:'s4',h:380,l:[140,140,380,'#C9DCFF'],n:1};SCENES[4].atmos={k:'s5',h:318,l:[560,40,600,'#FFF0C0']};
const W={bg:$('#gxBg'),back:$('#gxBack'),act:$('#gxAct'),front:$('#gxFront'),fx:$('#gxFx'),pt:$('#gxPt')};
$('#gxDefs').innerHTML=germDef()+DEFS4();
const EX={sc:0,step:0,u:0,state:'ready',play:false,ended:false,speed:1,follow:true,prot:{},lens:[400,240],hold:0,vis:true,readEnd:0,readDone:'',stepT:0,budget:20000,resume:null,waiting:null,ovNote:''};
const SPEEDS=[[.6,'느리게'],[1,'보통'],[1.6,'빠르게']];let spI=1;
const DUR=4600;
const NM=['기침·재채기','손과 물건','물과 음식','모기','눈·코·입'];
function protOf(){return EX.prot[SCENES[EX.sc].id]||{}}
function stepMode(){return ST.mode==='step'}
function buildScenes(){const box=$('#gxScenes');box.innerHTML=SCENES.map((s,i)=>'<li><button class="gx-stop" type="button" data-i="'+i+'" title="'+s.name+' · '+s.sub+'"><span class="gx-thw"><svg class="gx-th" viewBox="0 0 40 40" aria-hidden="true">'+s.th+'</svg><em class="gx-sn">'+(i+1)+'</em></span><span>'+(NM[i]||s.name)+'</span></button></li>').join('');
 $$('.gx-stop',box).forEach(b=>b.addEventListener('click',()=>{if(+b.dataset.i===EX.sc&&EX.state==='ready')return;loadScene(+b.dataset.i)}));markScenes()}
function markScenes(){$$('#gxScenes .gx-stop').forEach((b,i)=>{const ok=!!ST.q[SCENES[i].id];b.classList.toggle('gx-ok',ok);b.querySelector('.gx-sn').innerHTML=ok?ic('check'):(i+1);b.setAttribute('aria-label',(i+1)+'번 장면 '+SCENES[i].name+(ok?', 확인 질문 끝':''));if(i===EX.sc)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});const rf=$('#gxRouteFill');if(rf)rf.style.strokeDashoffset=String(100-EX.sc*25)}
/* 장면 불러오기: 언제나 소리 없이 '시작 전' 화면으로 */
function loadScene(i,note){TTS.stop();const sv=$('#gxStage');sv.classList.remove('gx-fade');sv.getBoundingClientRect();if(!RM)sv.classList.add('gx-fade');EX.sc=i;EX.step=0;EX.u=0;EX.hold=0;EX.resume=null;EX.readDone='';EX.ovNote=note||'';
 for(const k in W)W[k].innerHTML='';const S=SCENES[i];S.build(W);W.bg.insertAdjacentHTML('beforeend',atmosSVG(S.atmos,'under')+aoSVG(S.atmos.h));$('#gxStage .gx-light').innerHTML=atmosSVG(S.atmos,'over');
 buildProt();$('#gxProtNote').textContent='';
 const S0=S.focus(0,0,protOf(),EX.follow);EX.lens=S0.slice();
 markScenes();setState('ready');setText();draw(performance.now()/1000)}
function buildProt(){const S=SCENES[EX.sc],pb=$('#gxProt'),P=protOf();pb.innerHTML=S.prot.map(p=>'<button class="gx-btn" type="button" data-k="'+p.k+'" aria-pressed="'+(!!P[p.k])+'">'+ic(p.ic)+'<span>'+p.label+'</span></button>').join('');
 $$('button',pb).forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.k,pr=EX.prot[S.id]=EX.prot[S.id]||{};pr[k]=!pr[k];b.setAttribute('aria-pressed',pr[k]?'true':'false');
  const lb=S.prot.find(p=>p.k===k).label;
  if(EX.state==='playing'){$('#gxProtNote').textContent='‘'+lb+'’을 '+(pr[k]?'켰어요':'껐어요')+'. 처음부터 다시 보여 줄게요.';startPlay(0)}
  else{TTS.stop();EX.step=0;EX.u=0;EX.hold=0;EX.resume=null;EX.readDone='';EX.ovNote='‘'+lb+'’을 '+(pr[k]?'켰어요':'껐어요')+'. ‘관찰 시작’을 눌러 비교해 봐요.';$('#gxProtNote').textContent='';setState('ready');setText();draw(performance.now()/1000)}}))}
function curText(){const S=SCENES[EX.sc],P=protOf(),s=EX.step;let h=S.steps[s][0],d=S.steps[s][1],safe=false;
 for(const p of S.prot){if(P[p.k]&&S.pt[p.k]&&S.pt[p.k][s]){d=S.pt[p.k][s];if(S.ph[s]){h=S.ph[s];safe=true}break}}
 return {h,d,safe}}
function stepKey(){return EX.sc+'-'+EX.step+'-'+JSON.stringify(protOf())}
/* 읽기: 사용자가 누른 뒤의 흐름에서만 부름 */
function speakStep(from,force){const t=curText(),k=stepKey();EX.readEnd=0;TTS.say([{t:t.h+'.'},{t:t.d,el:$('#gxObsD')}],force,()=>{EX.readEnd=performance.now();EX.readDone=k},from||0)}
function speakNow(from){const t=curText();EX.stepT=performance.now();EX.budget=DUR/EX.speed+(t.h.length+t.d.length)*200/((TTS.RATES[ST.rate]||.92))+6000;EX.readEnd=0;
 if(!TTS.on||!TTS.can()){TTS.stop();return}
 if(!TTS.voices.length)TTS.load();
 if(!TTS.voices.length){TTS.stop();const k=stepKey(),until=Math.max(performance.now()+2000,TTS.T0+3200);TTS.pend=true;
  const tryIt=()=>{if(!TTS.pend)return;TTS.load();if(TTS.voices.length){TTS.pend=false;if(EX.state==='playing'&&stepKey()===k){EX.stepT=performance.now();speakStep(from)}return}
   if(performance.now()>until){TTS.pend=false;noVoice();return}setTimeout(tryIt,200)};setTimeout(tryIt,200);return}
 speakStep(from)}
/* 목소리가 정말 없을 때: 읽기 단추·시작 화면 문구를 바꾸고 그림과 글로만 보여 줌 */
function noVoice(){TTS.gaveUp=true;ttsUI();if(EX.state==='ready'||EX.state==='ended')renderOv();if(!TTS.warned){TTS.warned=1;gxNote('이 기기는 읽어 주기를 쓸 수 없어요. 그림과 글로 봐요.')}}
/* 읽어 주기가 없을 때 한 단계를 보여 주는 최소 시간: 1초에 4.5글자, 최소 7초(움직임 빠르기 반영) */
function readMin(){const t=curText();return Math.max(7000,(t.h.length+t.d.length)/4.5*1000)/EX.speed}
function reading(){return TTS.on&&TTS.can()}
function readHold(now){if(TTS.busy||TTS.pend)return true;if(!!EX.readEnd&&now-EX.readEnd<600)return true;if(!TTS.busy&&!EX.readEnd&&(!reading()||TTS.gaveUp)&&now-EX.stepT<readMin())return true;return false}
function setText(){const t=curText(),S=SCENES[EX.sc];$('#gxStepNo').textContent=(EX.step+1)+'단계 / 3';{const bn=$('#gxBigNum');if(bn)bn.textContent='0'+(EX.step+1)}const H=$('#gxObsH');H.innerHTML=(t.safe?ic('shield'):'')+esc(t.h);H.classList.toggle('gx-safe',t.safe);if($('#gxObsD').textContent!==t.d||$('#gxObsD').children.length)$('#gxObsD').textContent=t.d;
 const lg=S.legend(protOf());$('#gxLegend').innerHTML=lg.map(k=>'<li>'+legendIcon(k)+LEG[k]+'</li>').join('');
 const st=$('#gxSteps');st.innerHTML=S.steps.map((x,i)=>'<button class="gx-stp'+(i===EX.step?' gx-now':i<EX.step?' gx-past':'')+'" type="button" data-i="'+i+'" aria-label="'+(i+1)+'단계 '+esc(x[0])+' 보기"'+(i===EX.step?' aria-current="step"':'')+'><i><b style="width:'+(i<EX.step?100:i===EX.step?EX.u*100:0)+'%"></b></i><span><em>'+(i<EX.step?ic('check'):(i+1))+'</em>'+esc(i===2&&t.safe&&i===EX.step?S.ph[2]:x[0])+'</span></button>').join('');
 $$('.gx-stp',st).forEach(b=>b.addEventListener('click',()=>goStep(+b.dataset.i)));fitSteps();
 {const c=$('#gxCap');if(c)c.innerHTML='<b>'+(EX.step+1)+'단계 · '+esc(t.h)+'</b><span>'+esc(t.d)+'</span>'}}
function fitSteps(){requestAnimationFrame(()=>$$('#gxSteps .gx-stp span').forEach(sp=>{sp.style.fontSize='';let f=parseFloat(getComputedStyle(sp).fontSize);sp.style.whiteSpace='nowrap';while(sp.scrollWidth>sp.clientWidth+1&&f>14){f-=1;sp.style.fontSize=f+'px'}if(sp.scrollWidth>sp.clientWidth+1)sp.style.whiteSpace='normal'}))}
function updBar(){const b=$$('#gxSteps .gx-stp b');b.forEach((x,i)=>x.style.width=(i<EX.step?100:i===EX.step?EX.u*100:0)+'%')}
/* 상태: ready(시작 전) · playing(관찰 중) · paused(멈춤) · stepwait(단계 기다림) · ended(장면 끝) */
function setState(s){const was=EX.state;EX.state=s;EX.play=s==='playing';EX.ended=s==='ended';const sg=$('.gx-stage');sg.dataset.state=s;
 renderOv();updCtrl();stateUI(true);if(was!==s)live()}
function live(){const L=$('#gxLive');if(!L)return;const S=SCENES[EX.sc];L.textContent={ready:(EX.sc+1)+'번 장면 '+S.name+'. 관찰 시작 단추를 눌러요.',playing:(EX.step+1)+'단계를 보여 줘요.',paused:'멈췄어요.',stepwait:(EX.step+1)+'단계를 다 봤어요. 이어서 단추를 눌러요.',ended:'장면이 끝났어요. 다시 보기, 확인 질문 풀기, 다른 장면으로 이어서 중에서 골라요.'}[EX.state]||''}
function stateUI(force){const p=$('#gxState');if(!p)return;const s=EX.state;let k=s,tx;
 if(s==='playing'&&EX.waiting){k='wait';tx=(TTS.busy||TTS.pend)?'읽는 중 · 끝나면 넘어가요':'글을 읽을 시간 · 곧 넘어가요'}
 else tx={ready:'시작 전',playing:'관찰 중 · '+(EX.step+1)+'단계',paused:'멈춤 · '+(EX.step+1)+'단계',stepwait:(EX.step+1)+'단계 끝 · 기다려요',ended:'장면 끝'}[s];
 const key=k+tx+(TTS.busy?1:0);if(!force&&p._k===key)return;p._k=key;p.dataset.k=k;
 p.innerHTML='<i class="gx-sdot" aria-hidden="true"></i><span>'+tx+'</span>'+(TTS.busy?ic('speaker','gx-sspk'):'')}
function nextLabel(){const n=(EX.sc+1)%SCENES.length;return {n,t:(n+1)+'. '+NM[n]}}
function renderOv(){const ov=$('#gxOv');if(!ov)return;const s=EX.state,S=SCENES[EX.sc],P=protOf();ov.dataset.s=s;
 const on=S.prot.filter(p=>P[p.k]).map(p=>p.label);
 const readTx=!TTS.can()?ic('mute')+'<span>이 기기는 읽어 주기를 쓸 수 없어요 · 그림과 글로 봐요</span>':TTS.on?ic('speaker')+'<span>읽어 주기 켬 · 그림과 함께 설명을 읽어 줘요</span>':ic('mute')+'<span>읽어 주기 끔 · 그림과 글로 봐요</span>';
 if(s==='ready'){ov.hidden=false;ov.className='gx-ov gx-ov-full';
  ov.innerHTML='<div class="gx-ovcard" role="group" aria-label="'+(EX.sc+1)+'번 장면 시작 화면"><p class="gx-ovkick">장면 '+(EX.sc+1)+' / '+SCENES.length+' · 병원체의 여행</p><h3 class="gx-ovh">'+esc(S.name)+'</h3><p class="gx-ovsub">'+esc(S.sub)+'</p>'+
  (on.length?'<p class="gx-ovprot">'+ic('shield')+'<span>막아 보기 켬: '+esc(on.join(', '))+'</span></p>':'')+(EX.ovNote?'<p class="gx-ovnote">'+esc(EX.ovNote)+'</p>':'')+
  '<button class="gx-btn gx-ovgo" type="button" data-ov="start">'+ic('play')+'<span>관찰 시작</span></button><p class="gx-ovread">'+readTx+'</p></div>'}
 else if(s==='ended'){ov.hidden=false;ov.className='gx-ov gx-ov-full';const qd=!!ST.q[S.id],nx=nextLabel();
  ov.innerHTML='<div class="gx-ovcard gx-ovend" role="group" aria-label="장면 끝"><p class="gx-ovkick">'+ic('check')+'장면 '+(EX.sc+1)+' 관찰 끝</p><h3 class="gx-ovh">'+esc(S.name)+', 다 봤어요!</h3><p class="gx-ovsub">무엇을 할까요?</p><div class="gx-ovbtns">'+
  '<button class="gx-btn gx-ovb" type="button" data-ov="replay">'+ic('loop')+'<span>다시 보기</span></button>'+
  '<button class="gx-btn gx-ovb'+(qd?' gx-done':' gx-ovq')+'" type="button" data-ov="quiz">'+ic(qd?'check':'quiz')+'<span>'+(qd?'확인 질문 다시 풀기':'확인 질문 풀기')+'</span></button>'+
  '<button class="gx-btn gx-ovb gx-ovgo2" type="button" data-ov="nextscene" aria-label="장면 바꾸기: '+esc(nx.t)+' 바로 보기"><span><small>장면 바꾸기 · 바로 보기</small><b><i class="gx-phon">장면 · </i>'+esc(nx.t)+'</b></span>'+ic('next')+'</button></div></div>'}
 else if(s==='paused'){ov.hidden=false;ov.className='gx-ov gx-ov-mini';ov.innerHTML='<button class="gx-btn gx-ovchip" type="button" data-ov="resume">'+ic('play')+'<span>멈춤 · 눌러서 계속 보기</span></button>'}
 else if(s==='stepwait'){ov.hidden=false;ov.className='gx-ov gx-ov-mini';ov.innerHTML='<p class="gx-ovbanner" role="status">'+ic('check')+'<span>'+(EX.step+1)+'단계를 다 봤어요 · 아래 ‘단계 이어서’를 눌러요</span></p>'}
 else{ov.hidden=true;ov.innerHTML=''}
 $$('[data-ov]',ov).forEach(b=>b.addEventListener('click',()=>{const a=b.dataset.ov;
  if(a==='start'||a==='replay')startPlay(0);else if(a==='resume')resume();else if(a==='step')goStep(EX.step+1);
  else if(a==='quiz'){openQuiz();return}
  else if(a==='nextscene'){loadScene(nextLabel().n);startPlay(0)}
  focusPlay()}))}
function focusPlay(){const a=document.activeElement;if(!a||a===document.body||!a.isConnected||a.closest('#gxOv')||a.offsetParent===null)$('#gxPlay').focus({preventScroll:true})}
function updCtrl(){const pl=$('#gxPlay'),s=EX.state;const L={ready:['play','관찰 시작'],playing:['pause','멈춤'],paused:['play','계속 보기'],stepwait:['next','단계 이어서'],ended:['loop','다시 보기']}[s];
 pl.innerHTML=ic(L[0])+'<span>'+L[1]+'</span>';pl.setAttribute('aria-label',L[1]);pl.setAttribute('aria-pressed',s==='playing'?'true':'false');
 const qn=s==='ended'&&!ST.q[SCENES[EX.sc].id];$('#gxQBtn').classList.toggle('gx-pulse',qn);pl.classList.toggle('gx-pri',s!=='ended');
 prevUI();
 const nx=$('#gxNext');nx.title=s==='ended'?'장면 바꾸기':'단계 건너뛰기';nx.setAttribute('aria-label',s==='ended'?'장면 바꾸기':(EX.step<2?(EX.step+2)+'단계로 건너뛰기':'장면 끝으로 건너뛰기'));
 $('.gx-player').dataset.state=s}
/* 이전 단추: 어디로 가는지 이름에 적음 */
function prevWhere(){const s=EX.state;if(s==='ended')return [2,'3단계 다시'];if(s==='stepwait')return [EX.step,'이 단계 다시'];if(s!=='stepwait'&&(EX.u>.2||EX.step===0))return [EX.step,'이 단계 처음'];return [EX.step-1,(EX.step)+'단계로']}
function prevUI(){const pv=$('#gxPrev'),s=EX.state;pv.disabled=s==='ready';const w=s==='ready'?null:prevWhere();const lb=w?w[1]:'앞 단계';if(pv._l!==lb){pv._l=lb;pv.querySelector('span').textContent=lb;pv.setAttribute('aria-label',lb+(w?' ('+(w[0]+1)+'단계부터 다시 보기)':''));pv.title=s==='ready'?'먼저 관찰을 시작해요':lb}}
function draw(T){const S=SCENES[EX.sc],P=protOf();S.update(EX.step,EX.u,P,T);
 const f=S.focus(EX.step,EX.u,P,EX.follow)||[400,240];const k=RM?1:.12;EX.lens=[lerp(EX.lens[0],f[0],k),lerp(EX.lens[1],f[1],k)];
 const z=30,lx=clamp(EX.lens[0],z,800-z),ly=clamp(EX.lens[1],z,480-z);
 $('#gxFocus').setAttribute('transform','translate('+lx.toFixed(1)+','+ly.toFixed(1)+')');
 $('#gxLensIn').setAttribute('transform','translate(12,12) scale('+(76/(2*z)).toFixed(3)+') translate('+(-(lx-z)).toFixed(1)+','+(-(ly-z)).toFixed(1)+')')}
/* 흐름 동작 (모두 사용자가 누른 뒤에만) */
function startPlay(i){EX.ovNote='';goStep(i||0)}
function goStep(i){if(i>2){endScene();return}i=Math.max(0,i);TTS.stop();EX.step=i;EX.u=0;EX.hold=0;EX.resume=null;EX.readDone='';setState('playing');setText();speakNow(0)}
function pause(){if(EX.state!=='playing')return;const k=stepKey();EX.resume={k,idx:TTS.busy?TTS.pos:(EX.readDone===k?-1:0)};TTS.stop();setState('paused')}
function resume(){if(EX.state!=='paused')return;const r=EX.resume;EX.resume=null;setState('playing');
 if(r&&r.k===stepKey()&&r.idx<0){EX.stepT=performance.now();EX.readEnd=0;return}speakNow(r&&r.k===stepKey()?r.idx:0)}
function endScene(watched){TTS.stop();EX.step=2;EX.u=1;EX.resume=null;setText();
 if(watched){const S=SCENES[EX.sc],P=protOf();if(S.prot.some(p=>P[p.k])&&!ST.p[S.id]){ST.p[S.id]=1;save();checkBadges()}}
 setState('ended')}
function stepDone(){if(EX.step>=2){endScene(true);return}if(stepMode()){TTS.stop();setState('stepwait');return}EX.step++;EX.u=0;EX.hold=0;EX.readDone='';setText();speakNow(0);stateUI(true);live()}
let lastT=0;
function loop(now){const dt=Math.min(80,now-(lastT||now));lastT=now;
 if(EX.vis){
  let wait=false;
  if(EX.state==='playing'){
   let hold=readHold(now),done;
   if(RM){EX.u=1;EX.hold+=dt;done=EX.hold>2800}else{EX.u=Math.min(1,EX.u+dt*EX.speed/DUR);done=EX.u>=1}
   if(done&&hold&&now-EX.stepT>EX.budget){TTS.stop();hold=false}
   if(done&&!hold)stepDone();else wait=done&&hold;
   updBar()}
  if(wait!==EX.waiting){EX.waiting=wait;$$('#gxSteps .gx-stp').forEach((x,i)=>x.classList.toggle('gx-hold',wait&&i===EX.step))}
  stateUI();if(EX.state==='playing')prevUI();draw(now/1000)}
 requestAnimationFrame(loop)}
function primary(){const s=EX.state;if(s==='ready')startPlay(0);else if(s==='playing')pause();else if(s==='paused')resume();else if(s==='stepwait')goStep(EX.step+1);else startPlay(0)}
$('#gxPlay').addEventListener('click',primary);
$('#gxPrev').addEventListener('click',()=>{if(EX.state==='ready')return;goStep(prevWhere()[0])});
$('#gxNext').addEventListener('click',()=>{const s=EX.state;if(s==='ready'){startPlay(0);return}if(s==='ended'){loadScene(nextLabel().n);startPlay(0);return}if(EX.step<2)goStep(EX.step+1);else endScene()});
$('#gxSpeed').addEventListener('click',e=>{spI=(spI+1)%3;EX.speed=SPEEDS[spI][0];e.currentTarget.querySelector('span').textContent=SPEEDS[spI][1];e.currentTarget.setAttribute('aria-label','움직임 빠르기: '+SPEEDS[spI][1])});
$('#gxFollow').addEventListener('click',e=>{EX.follow=!EX.follow;e.currentTarget.setAttribute('aria-pressed',EX.follow?'true':'false')});
$('#gxSayObs').addEventListener('click',()=>{if(TTS.busy){TTS.stop();return}const t=curText();TTS.say([{t:t.h+'.'},{t:t.d,el:$('#gxObsD')}],true)});
/* 무대에서 키보드: 스페이스·엔터 = 큰 단추, ←·→ = 단계 */
$('.gx-stage').addEventListener('keydown',e=>{if(e.target.closest('button'))return;if(e.key===' '||e.key==='Enter'){e.preventDefault();primary()}else if(e.key==='ArrowRight'){e.preventDefault();$('#gxNext').click()}else if(e.key==='ArrowLeft'){e.preventDefault();if(!$('#gxPrev').disabled)$('#gxPrev').click()}});

/* 확인 질문 */
let mOpener=null;
function modal(html){const m=$('#gxModal');if(m.hidden)mOpener=document.activeElement;$('#gxMBox').innerHTML=html;m.hidden=false;const f=$('#gxMBox .gx-opt, #gxMBox button, #gxMBox select');if(f)f.focus()}
function closeModal(){if($('#gxModal').hidden)return;$('#gxModal').hidden=true;TTS.stop();const o=mOpener;mOpener=null;if(o&&o.isConnected&&o.offsetParent!==null)o.focus();else if(!$('#gxT1').hidden)focusPlay()}
$('#gxModal').addEventListener('click',e=>{if(e.target.id==='gxModal'||e.target.closest('[data-close]'))closeModal()});
document.addEventListener('keydown',e=>{const m=$('#gxModal');if(m.hidden)return;if(e.key==='Escape'){e.preventDefault();closeModal();return}
 if(e.key==='Tab'){const f=$$('button:not([disabled]),select:not([disabled]),[href]',m).filter(x=>x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];if(!m.contains(document.activeElement)){e.preventDefault();a.focus()}else if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
function openQuiz(){const S=SCENES[EX.sc],q=S.q;if(EX.state==='playing')pause();
 modal('<span class="gx-mtag">확인 질문 · '+esc(S.name)+'</span><h3 id="gxMT">'+esc(q.q)+' <button class="gx-say" type="button" data-say aria-label="질문 읽어 주기">'+ic('speaker')+'</button></h3><div class="gx-opts">'+q.o.map((o,i)=>'<button class="gx-opt" type="button" data-i="'+i+'"><b class="gx-num">'+(i+1)+'</b><span>'+esc(o)+'</span></button>').join('')+'</div><div id="gxQFb"></div><div class="gx-mfoot"><button class="gx-btn" type="button" data-close>닫기</button></div>');
 TTS.say(q.q);$('#gxMBox [data-say]').addEventListener('click',()=>TTS.toggle(q.q+' '+q.o.map((o,i)=>(i+1)+'번, '+o+'.').join(' ')));
 $$('#gxMBox .gx-opt').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.i,ok=i===q.a,fb=$('#gxQFb');
  if(ok){$$('#gxMBox .gx-opt').forEach(x=>x.disabled=true);b.classList.add('gx-right');b.querySelector('.gx-num').innerHTML=ic('check');fb.innerHTML='<div class="gx-cfb ok">'+ic('check')+'<span><b>맞아요!</b> '+esc(q.why)+'</span></div>';TTS.say('맞아요! '+q.why);ST.q[S.id]=1;save();markScenes();updCtrl();if(EX.state==='ended')renderOv();checkBadges()}
  else{b.classList.add('gx-wrong');b.disabled=true;fb.innerHTML='<div class="gx-cfb no">'+ic('bulb')+'<span>다시 생각해 봐요. 장면에서 병원체가 어디로 갔는지 떠올려 봐요.</span></div>';TTS.say('다시 생각해 봐요.')}}))}
$('#gxQBtn').addEventListener('click',openQuiz);
/*MODEL*/
function gxHash(){let h=2166136261>>>0;for(let i=0;i<arguments.length;i++){h^=(arguments[i]*2654435761)>>>0;h=Math.imul(h^(h>>>13),16777619)>>>0;h=(h+0x9e3779b9)>>>0}h^=h>>>15;h=Math.imul(h,2246822507)>>>0;h^=h>>>13;h=Math.imul(h,3266489909)>>>0;h^=h>>>16;return (h>>>0)/4294967296}
const GX_PH=[{n:'1교시',t:'seat'},{n:'쉬는 시간',t:'play'},{n:'2교시',t:'seat'},{n:'점심시간',t:'lunch'},{n:'3교시',t:'seat'},{n:'쉬는 시간',t:'play'}];
const GX_V={seatO:.03,seatD:.018,playD:.035,playT:.06,lunchD:.04,lunchT:.05,mask:.25,wash:.2,vent:.35,vax:.15};
/* 반마다 처음 아픈 친구 자리(씨앗): 어느 반이든 조건 하나만 켜도 분명히 줄고, 아무것도 안 켜면 절반~3/4쯤 옮도록 고른 값(simcheck.js로 점검) */
const GX_SEEDS=[2,17,24,30,16,10,25,32,19];
function gxModel(seed,cond){
  const N=24,M={seed,cond,day:0,ph:0,kids:[],events:[],groups:null};
  const zero=Math.floor(gxHash(seed,1)*N);
  const order=[...Array(N).keys()].filter(i=>i!==zero).sort((a,b)=>gxHash(seed,2,a)-gxHash(seed,2,b));
  const vx=new Set(order.slice(0,14));
  for(let i=0;i<N;i++)M.kids.push({id:i,c:i%6,r:Math.floor(i/6),inf:i===zero?-1:null,zero:i===zero,vax:vx.has(i)});
  M.present=(k,d)=>!(cond.home&&k.inf!==null&&d>=k.inf+2);
  M.infectious=(k,d)=>k.inf!==null&&d>=k.inf+1&&M.present(k,d);
  M.sick=(k,d)=>k.inf!==null&&d>=k.inf+2;
  M.count=()=>M.kids.filter(k=>k.inf!==null&&!k.zero).length;
  M.makeGroups=(d,p)=>{const ks=M.kids.filter(k=>M.present(k,d)).sort((a,b)=>gxHash(seed,3,d,p,a.id)-gxHash(seed,3,d,p,b.id));const g={};ks.forEach((k,i)=>g[k.id]=Math.floor(i/4));return g};
  M.step=()=>{ // one phase; returns events
    const d=M.day,p=M.ph,t=GX_PH[p].t,V=GX_V,ev=[];
    const g=t==='seat'?null:M.makeGroups(d,p);M.groups=g;
    const inf=M.kids.filter(k=>M.infectious(k,d));
    for(const j of M.kids){
      if(j.inf!==null||!M.present(j,d))continue;
      for(const i of inf){
        let pd=0,pt=0;
        if(t==='seat'){const dc=Math.abs(i.c-j.c),dr=Math.abs(i.r-j.r);if(dc>1||dr>1)continue;pd=(dc&&dr)?V.seatD:V.seatO}
        else{if(g[i.id]!==g[j.id])continue;pd=t==='play'?V.playD:V.lunchD;pt=t==='play'?V.playT:V.lunchT}
        const base=1-(1-pd)*(1-pt);
        let md=pd,mt=pt;if(cond.mask)md*=V.mask;if(cond.vent)md*=V.vent;if(cond.wash)mt*=V.wash;
        let mp=1-(1-md)*(1-mt);if(cond.vax&&j.vax)mp*=V.vax;
        const r=gxHash(seed,9,d,p,i.id,j.id);
        if(r<mp){j.inf=d;ev.push({a:i.id,b:j.id,ok:1});break}
        else if(r<base)ev.push({a:i.id,b:j.id,ok:0});
      }
    }
    M.events=ev;M.ph++;if(M.ph>=GX_PH.length){M.ph=0;M.day++}
    return ev;
  };
  return M;
}
/*/MODEL*/
/* ───────── 실험실: 우리 반 시뮬레이션 ───────── */
const CONDS=[{k:'wash',n:'손 씻기',o:'손 씻기를',sub:'비누로 30초, 놀고 나서·먹기 전',ic:'soap'},{k:'mask',n:'기침 예절·마스크',o:'기침 예절·마스크를',sub:'팔로 가리고 기침, 마스크 쓰기',ic:'mask'},{k:'vent',n:'환기',o:'환기를',sub:'창문을 자주 열어요',ic:'window'},{k:'home',n:'아프면 쉬기',o:'아프면 쉬기를',sub:'아픈 친구는 집에서 쉬어요',ic:'home'},{k:'vax',n:'예방 접종',o:'예방 접종을',sub:'예방 접종을 한 친구가 많아요',ic:'vax'}];
const DAYN=['월','화','수','목','금'];
const SIM={cls:ST.cls||1,cond:Object.assign({},ST.cond||{}),M:null,started:false,run:0,anim:null,daily:[],newSet:new Set(),vis:false,look:{}};
const cv=$('#gxCanvas'),cx=cv.getContext('2d');
const HAIRS=['#3B2A20','#5A3A2A','#2E2420','#6B4A2E','#1F1A17','#7A5230'],SKINS=['#F6D2B5','#EEC19E','#E3B48D','#F3CBA8'],SHIRTS=['#F3A85C','#8EC3EA','#9CCB86','#E99AB5','#F6CF6A','#B9A3E3','#7FC8B4','#F08F7A'];
function simNew(){SIM.M=gxModel(GX_SEEDS[(SIM.cls-1)%GX_SEEDS.length],SIM.cond);SIM.started=false;SIM.run=0;SIM.anim=null;SIM.daily=[];SIM.newSet=new Set();
 SIM.look={};for(const k of SIM.M.kids){const h=n=>gxHash(SIM.cls,50+n,k.id);SIM.look[k.id]={hair:HAIRS[Math.floor(h(1)*HAIRS.length)],skin:SKINS[Math.floor(h(2)*SKINS.length)],shirt:SHIRTS[Math.floor(h(3)*SHIRTS.length)],pony:h(4)<.45}}
 SIM.pos=posFor(0,-1);SIM.anim=null;simUI();simDraw(0)}
function seatXY(k){return [80+k.c*100,148+k.r*96]}
const PLAY=[[112,516],[300,520],[488,516],[614,330],[614,170],[42,330]],LUNCH=[[130,196],[330,196],[530,196],[130,388],[330,388],[530,388]];
function posFor(d,p){const M=SIM.M,pos={};let absent=[];
 const t=p<0?'seat':GX_PH[p].t,g=t==='seat'?null:M.makeGroups(d,p),cnt={};
 for(const k of M.kids){if(!M.present(k,d)){absent.push(k);continue}
  if(t==='seat'){pos[k.id]=seatXY(k);continue}
  const gi=g[k.id],sp=(t==='play'?PLAY:LUNCH)[gi%6];const j=cnt[gi]=(cnt[gi]||0)+1;const a=(j-1)/4*Math.PI*2+(t==='play'?gxHash(M.seed,d,p,gi)*3:.78);pos[k.id]=[sp[0]+Math.cos(a)*(t==='play'?24:30),sp[1]+Math.sin(a)*(t==='play'?20:24)]}
 absent.forEach((k,i)=>{pos[k.id]=[712+(i%3)*50,170+Math.floor(i/3)*54]});return pos}
function simPhase(){const M=SIM.M;if(M.day>=5)return false;const d=M.day,p=M.ph;const to=posFor(d,p);const before=new Set(M.kids.filter(k=>k.inf!==null).map(k=>k.id));const ev=M.step();
 const nw=new Set(M.kids.filter(k=>k.inf!==null&&!before.has(k.id)).map(k=>k.id));nw.forEach(i=>SIM.newSet.add(i));
 SIM.anim={from:Object.assign({},SIM.pos),to,ev,t:0,dur:(SIM.fast?520:1050),d,p,nw};SIM.pos=to;return true}
function simTick(dt){const A=SIM.anim;if(!A)return;A.t+=dt/A.dur*(RM?6:1);if(A.t>=1&&A.final){SIM.anim=null;simUI();return}if(A.t>=1){A.t=1;SIM.anim=null;A.nw.forEach(i=>SIM.newSet.delete(i));
  const M=SIM.M;if(M.ph===0){SIM.daily.push(M.count());if(M.day>=5){simFinish();simUI();return}if(SIM.run===1){SIM.run=0;simUI();return}}
  if(SIM.run){simPhase()}simUI()}}
function simFinish(){SIM.run=0;{const to=posFor(4,-1);SIM.anim={from:Object.assign({},SIM.pos),to,ev:[],t:0,dur:900,d:4,p:-1,nw:new Set(),final:true};SIM.pos=to}const rec={cls:SIM.cls,c:Object.assign({},SIM.cond),d:SIM.daily.slice(),n:SIM.M.count(),t:Date.now()};ST.rec.push(rec);if(ST.rec.length>3)ST.rec.shift();save();renderRecs();checkBadges();
 $('#gxLabLive').textContent='금요일까지 끝났어요. 병원체가 옮은 친구는 '+rec.n+'명이에요. 실험 기록에 적었어요.'}
function curPos(id){const A=SIM.anim;if(!A)return SIM.pos[id];const a=A.from[id]||A.to[id],b=A.to[id]||a;const k=ease(seg(A.t,0,.5));return [lerp(a[0],b[0],k),lerp(a[1],b[1],k)]}
function rr(x,y,w,h,r){cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath()}
function germC(x,y,r,col){cx.save();cx.translate(x,y);cx.fillStyle=col;cx.strokeStyle=col;cx.lineWidth=r*.28;for(let i=0;i<8;i++){const a=i*Math.PI/4;cx.beginPath();cx.moveTo(Math.cos(a)*r*.8,Math.sin(a)*r*.8);cx.lineTo(Math.cos(a)*r*1.45,Math.sin(a)*r*1.45);cx.stroke()}cx.beginPath();cx.arc(0,0,r,0,7);cx.fill();cx.fillStyle='rgba(255,255,255,.5)';cx.beginPath();cx.arc(-r*.3,-r*.3,r*.3,0,7);cx.fill();cx.restore()}
function shieldC(x,y,s){cx.save();cx.translate(x,y);cx.scale(s,s);cx.fillStyle='#1F8060';cx.beginPath();cx.moveTo(0,-8);cx.lineTo(-7,-5);cx.lineTo(-7,0);cx.quadraticCurveTo(-7,6,0,9);cx.quadraticCurveTo(7,6,7,0);cx.lineTo(7,-5);cx.closePath();cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.moveTo(-3,0);cx.lineTo(-.5,2.6);cx.lineTo(3.5,-2.5);cx.stroke();cx.restore()}
function simLoop(now){const dt=Math.min(80,now-(SIM.lt||now));SIM.lt=now;if(SIM.vis){simTick(dt);simDraw(now/1000)}requestAnimationFrame(simLoop)}
function simUI(){const M=SIM.M,d=SIM.anim?SIM.anim.d:M.day,p=SIM.anim?SIM.anim.p:-1;
 let when=SIM.cls+'반 · ';if(M.day>=5&&!SIM.anim)when+='금요일 끝';else if(!SIM.started)when+='월요일 아침';else when+=DAYN[Math.min(d,4)]+'요일<small>'+(p>=0?GX_PH[p].n:'아침')+'</small>';
 $('#gxWhen').innerHTML=when;$('#gxN1').textContent=M.count();$('#gxN2').textContent=M.kids.filter(k=>!M.present(k,Math.min(M.day,4))&&SIM.started).length;
 $('#gxDays').innerHTML=DAYN.map((n,i)=>'<span class="'+(i<SIM.daily.length?'gx-past':(SIM.started&&i===Math.min(d,4)&&M.day<5)?'gx-now':'')+'">'+n+'</span>').join('');
 const busy=!!SIM.run||!!SIM.anim,end=M.day>=5;$('#gxDay').disabled=busy||end;$('#gxAll').disabled=busy||end;
 $$('#gxConds .gx-cond').forEach(b=>{b.disabled=SIM.started;b.setAttribute('aria-pressed',SIM.cond[b.dataset.k]?'true':'false')});
 {const cl=$('#gxClear');if(cl)cl.disabled=busy||!CONDS.some(c=>SIM.cond[c.k]);}
 $('#gxCondNote').textContent=SIM.started?(end?'금요일까지 끝났어요. 처음 아팠던 친구도, 옮은 친구도 누구의 잘못이 아니에요. ‘같은 조건으로 다시’나 ‘조건 모두 끄기’를 누르면 다시 실험할 수 있어요.':'실험 중에는 조건을 바꿀 수 없어요. 공정한 실험을 위해서예요.'):'켜고 싶은 예방 수칙을 고른 뒤 실험을 시작해요. 월요일 아침, 한 친구(점선 동그라미)가 아직 모르는 채 병원체를 가지고 학교에 왔어요. 누구의 잘못도 아니에요.';
 renderGraph()}
function recCard(r,i){return '<div class="gx-rec"><h4><span>실험 '+(i+1)+' · '+r.cls+'반</span><b>'+r.n+'명</b></h4><div class="gx-rc">'+CONDS.map(c=>'<span class="'+(r.c[c.k]?'on':'')+'">'+ic(r.c[c.k]?c.ic:'x')+c.n+'</span>').join('')+'</div>'+
 '<svg viewBox="0 -14 200 84" width="100%" style="display:block;max-height:120px" aria-hidden="true">'+r.d.map((v,j)=>{const bh=Math.max(2,v/23*46);return '<rect x="'+(8+j*39)+'" y="'+(52-bh)+'" width="26" height="'+bh+'" rx="4" fill="#8A3FC4" fill-opacity=".75"/><text x="'+(21+j*39)+'" y="'+(48-bh)+'" text-anchor="middle" font-size="11" fill="currentColor">'+v+'</text><text x="'+(21+j*39)+'" y="66" text-anchor="middle" font-size="11" fill="currentColor" opacity=".7">'+DAYN[j]+'</text>'}).join('')+'</svg></div>'}
function renderRecs(){const R=ST.rec;let h='';for(let i=0;i<3;i++)h+=R[i]?recCard(R[i],i):'<div class="gx-rec gx-empty">'+(i===0?'아직 기록이 없어요.<br>금요일까지 실험해 봐요.':'조건을 바꿔 한 번 더<br>실험하면 여기에 적혀요.')+'</div>';$('#gxRecs').innerHTML=h;$('#gxRecs').style.color='var(--gx-ink)';
 $('#gxConcl span').textContent=concl()}
function concl(){const R=ST.rec;if(!R.length)return '먼저 아무 조건도 켜지 않고 한 번 실험해 보세요. 그다음 조건 하나만 켜고 다시 실험해 비교해요.';if(R.length<2)return '좋아요! 이제 조건 하나만 바꿔 한 번 더 실험해 결과를 비교해 봐요.';
 const a=R[R.length-2],b=R[R.length-1];if(a.cls!==b.cls)return '두 실험의 반이 달라요. 공정하게 비교하려면 같은 반에서 조건만 바꿔 실험해요.';
 const diff=CONDS.filter(c=>!!a.c[c.k]!==!!b.c[c.k]);if(!diff.length)return '두 실험의 조건이 같아요. 같은 반, 같은 조건이면 결과도 똑같아요. 조건을 바꿔 실험해 봐요.';
 const on=diff.filter(c=>b.c[c.k]),off=diff.filter(c=>!b.c[c.k]);const phr=A=>A.slice(0,-1).map(c=>c.n+',').join(' ')+(A.length>1?' ':'')+A[A.length-1].o;let s='';if(on.length)s=phr(on)+' 켰'+(off.length?'고 ':'');if(off.length)s+=phr(off)+' 껐';
 const tail=b.n<a.n?'줄었어요.':b.n>a.n?'늘었어요.':'그대로예요.';let msg=s+'더니 병원체가 옮은 친구가 '+a.n+'명에서 '+b.n+'명으로 '+tail;if(diff.length>1)msg+=' (조건을 하나씩만 바꾸면 무엇 때문인지 더 잘 알 수 있어요.)';return msg}
function buildConds(){$('#gxConds').innerHTML=CONDS.map(c=>'<button class="gx-cond" type="button" data-k="'+c.k+'" aria-pressed="'+(!!SIM.cond[c.k])+'"><i class="gx-ci">'+ic(c.ic)+'</i><span>'+c.n+'<small>'+c.sub+'</small></span><i class="gx-sw"></i></button>').join('');
 $$('#gxConds .gx-cond').forEach(b=>b.addEventListener('click',()=>{if(SIM.started)return;const k=b.dataset.k;SIM.cond[k]=!SIM.cond[k];ST.cond=SIM.cond;save();simNew()}))}
function simStart(mode){if(!SIM.started){SIM.started=true}SIM.run=mode;SIM.fast=mode===2;if(!SIM.anim)simPhase();simUI()}
$('#gxDay').addEventListener('click',()=>simStart(1));
$('#gxAll').addEventListener('click',()=>simStart(2));
$('#gxReset').addEventListener('click',()=>simNew());
$('#gxClear').addEventListener('click',()=>{if(SIM.run||SIM.anim)return;SIM.cond={};ST.cond={};save();simNew();$('#gxLabLive').textContent='조건을 모두 껐어요.'});
$('#gxNewClass').addEventListener('click',()=>{SIM.cls=SIM.cls%9+1;ST.cls=SIM.cls;save();simNew();$('#gxLabLive').textContent=SIM.cls+'반으로 바꿨어요.'});
$('#gxSayLab').addEventListener('click',()=>TTS.toggle('월요일 아침, 한 친구가 아직 모르는 채 병원체를 가지고 학교에 왔어요. 켜고 싶은 예방 수칙을 고르고, 하루 지나기를 눌러 금요일까지 실험해요. 조건을 하나만 바꿔 다시 실험하면 결과를 비교할 수 있어요.'));
$('#gxRoomLeg').innerHTML='<span><svg viewBox="-12 -12 24 24"><circle r="9" fill="none" stroke="#8A3FC4" stroke-width="2" stroke-dasharray="4 3"/></svg>처음 아팠던 친구 <small>(누구의 잘못도 아니에요)</small></span><span><svg viewBox="-8 -8 16 16"><use href="#gx-germ" style="color:#8A3FC4"/></svg>병원체가 옮은 친구</span><span><svg viewBox="-8 -8 16 16"><use href="#gx-germ" style="color:#9AA0A8"/><circle r="7.5" fill="none" stroke="#9AA0A8" stroke-width="1.5"/></svg>예방 수칙으로 막힘</span><span><svg viewBox="-9 -10 18 20"><path d="M0 -8 -7 -5v5c0 6 4 9 7 9.5C3 9 7 6 7 0v-5z" fill="#1F8060"/></svg>예방 접종을 한 친구</span>';
/* ───────── 미션 1: 숨은 위험 찾기 ───────── */
const HB={bg:$('#gxHBg'),act:$('#gxHAct'),front:$('#gxHFront'),mark:$('#gxHMark')};
const DOTS='<g fill="#9C7A55"><circle cx="-3" cy="-2" r="1.6"/><circle cx="2.5" cy="1.5" r="1.4"/><circle cx="-1" cy="3.5" r="1.2"/><circle cx="3" cy="-3" r="1.1"/></g>';
function drops(x,y,dir){let s='';for(let i=0;i<9;i++){const a=-.5+i*.12,d=14+(i*7)%26;s+='<circle cx="'+(x+Math.cos(a)*d*dir).toFixed(1)+'" cy="'+(y+Math.sin(a)*d).toFixed(1)+'" r="'+(2+(i%3)).toFixed(1)+'" fill="#CDEBFA" stroke="#86C3E6"/>'}return s}
const PLACES=[
 {id:'cafe',name:'급식실',th:'<rect x="4" y="20" width="32" height="6" rx="2" fill="#D9A76A"/><ellipse cx="20" cy="18" rx="9" ry="4" fill="#F08F5A"/><path d="M11 18 q9 -10 18 0" fill="#fff" stroke="#E0D2C0"/>',
  bg(){return '<rect width="800" height="480" fill="#FFF3E2"/><rect y="300" width="800" height="180" fill="#E8D8C3"/><g stroke="#DCC9B1" stroke-width="2">'+[...Array(8)].map((_,i)=>'<path d="M'+i*110+' 300 v180"/>').join('')+'</g>'+
   '<rect x="40" y="36" width="720" height="84" rx="10" fill="#fff" stroke="#EAD9C3" stroke-width="4"/><rect x="50" y="46" width="700" height="64" rx="6" fill="#D6ECF7"/><path d="M225 46v64M400 46v64M575 46v64" stroke="#fff" stroke-width="6"/>'+
   '<rect x="610" y="140" width="150" height="100" rx="10" fill="#14302A"/><text x="685" y="170" text-anchor="middle" font-size="18" font-family="Jua, sans-serif" fill="#fff">오늘의 급식</text><text x="685" y="198" text-anchor="middle" font-size="15" font-family="Jua, sans-serif" fill="#FFF3DC">밥 · 국 · 떡볶이</text><text x="685" y="222" text-anchor="middle" font-size="15" font-family="Jua, sans-serif" fill="#FFF3DC">사과</text>'+
   '<rect x="14" y="252" width="116" height="16" rx="5" fill="#C7D5E1"/><rect x="20" y="268" width="104" height="100" rx="6" fill="#E9EFF4"/><path d="M60 252 V214 Q60 204 72 204 L82 204 Q90 204 90 214 V222" stroke="#9AA8B5" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="96" y="226" width="20" height="26" rx="6" fill="#F4A7B9"/>'},
  front(){return '<rect x="168" y="330" width="626" height="18" rx="6" fill="#D9A76A"/><rect x="176" y="346" width="610" height="80" rx="6" fill="#C68F55"/><path d="M190 426 v40 M770 426 v40" stroke="#A9733F" stroke-width="10" stroke-linecap="round"/>'+
   '<g><rect x="196" y="316" width="90" height="16" rx="4" fill="#9CC9E3"/><circle cx="220" cy="322" r="8" fill="#fff"/><circle cx="256" cy="322" r="8" fill="#F6E3B2"/></g><g><rect x="640" y="316" width="90" height="16" rx="4" fill="#9CC9E3"/><circle cx="664" cy="322" r="8" fill="#fff"/><circle cx="700" cy="322" r="8" fill="#F6E3B2"/></g>'+
   '<ellipse cx="475" cy="328" rx="44" ry="11" fill="#F7F2EA" stroke="#D8CCBB" stroke-width="2"/><path d="M433 326 q42 26 84 0" fill="#F08F5A"/><g fill="#fff" opacity=".8"><ellipse cx="460" cy="328" rx="6" ry="3"/><ellipse cx="490" cy="331" rx="6" ry="3"/></g><path d="M436 300 L462 322 M514 300 L490 322" stroke="#AEB6BF" stroke-width="4" stroke-linecap="round"/><ellipse cx="464" cy="324" rx="6" ry="3.6" fill="#AEB6BF"/><ellipse cx="488" cy="324" rx="6" ry="3.6" fill="#AEB6BF"/><circle cx="432" cy="302" r="7.2" fill="#F6D2B5"/><circle cx="518" cy="302" r="7.2" fill="#F6D2B5"/>'},
  kids(){const a=[];
   a.push([{x:240,y:440,s:.95,f:1,sit:1,shirt:'#F3A85C',hair:'#4A3426',face:'eat'},k=>{const H=k.setArm(k.L(26,-160));k.propAt(BREAD+'<g transform="translate(-10,8)">'+DOTS+'</g>',H[0]+4,H[1]-6,0,1)}]);
   a.push([{x:385,y:440,s:.95,f:1,sit:1,shirt:'#8EC3EA',hair:'#2E2420',style:'pony',face:'eat'},k=>{k.setArm([432,302])}]);
   a.push([{x:565,y:440,s:.95,f:-1,sit:1,shirt:'#9CCB86',hair:'#5A3A2A',style:'bob',face:'eat'},k=>{k.setArm([518,302])}]);
   a.push([{x:705,y:440,s:.95,f:-1,sit:1,shirt:'#B9A3E3',hair:'#2E2420',face:'sneeze'},k=>{k.setArm();const m=k.L(21,-164);k.propAt(drops(0,0,-1),m[0],m[1],0,1)}]);
   a.push([{x:150,y:440,s:.92,f:-1,shirt:'#F6CF6A',hair:'#3B2A20',face:'happy'},k=>{const H=k.setArm([82,262]);k.propAt('<g>'+[0,1,2,3,4,5].map(i=>'<circle cx="'+((i%3)*7-7)+'" cy="'+(Math.floor(i/3)*6-4)+'" r="3.4" fill="#fff" stroke="#8CC6EA"/>').join('')+'</g>',H[0],H[1],0,1)}]);
   return a},
  spots:[{x:252,y:276,r:44,risk:1,t:'손을 씻지 않고 밥을 먹어요',w:'손에 묻은 병원체가 음식과 함께 입으로 들어갈 수 있어요.',f:'밥 먹기 전에 비누로 손을 씻어요.'},
   {x:475,y:320,r:48,risk:1,t:'한 그릇 음식을 덜지 않고 같이 떠먹어요',w:'숟가락에 묻은 침을 통해 병원체가 옮을 수 있어요.',f:'음식은 개인 접시에 덜어 먹어요.'},
   {x:688,y:268,r:44,risk:1,t:'입을 가리지 않고 재채기해요',w:'병원체가 든 침방울이 음식과 친구에게 튈 수 있어요.',f:'팔(옷소매)로 입과 코를 가려요.'},
   {x:96,y:260,r:46,risk:0,t:'밥 먹기 전에 비누로 손을 씻어요',w:'좋은 습관이에요! 손에 묻은 병원체를 씻어 내요.'}]},
 {id:'class',name:'교실',th:'<rect x="4" y="6" width="22" height="16" rx="2" fill="#3F6B58"/><rect x="8" y="26" width="26" height="6" rx="2" fill="#D9B98F"/><circle cx="30" cy="14" r="5" fill="#F6D2B5"/>',
  bg(){return '<rect width="800" height="480" fill="#F7EEDF"/><rect y="330" width="800" height="150" fill="#E5C79C"/>'+[...Array(4)].map((_,i)=>'<path d="M0 '+(360+i*32)+' H800" stroke="#D3B07F" stroke-width="2"/>').join('')+
   '<rect x="260" y="34" width="300" height="140" rx="10" fill="#B98858"/><rect x="272" y="46" width="276" height="116" rx="6" fill="#3F6B58"/><path d="M296 80 h120 M296 110 h180 M296 136 h90" stroke="#E9F3EC" stroke-width="4" stroke-linecap="round" opacity=".7"/>'+
   '<rect x="20" y="40" width="200" height="200" rx="8" fill="#fff" stroke="#E2D2BC" stroke-width="4"/><rect x="30" y="50" width="180" height="180" fill="#D3E5EE"/><path d="M120 50v180M30 140h180" stroke="#fff" stroke-width="6"/><g stroke="#9BA6AE" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".55"><path d="M40 90 q14 -10 28 0 t28 0 t28 0"/><path d="M60 170 q14 -10 28 0 t28 0 t28 0"/><path d="M230 110 q14 -10 28 0"/><path d="M240 210 q14 -10 28 0 t28 0"/></g>'+
   '<rect x="600" y="40" width="160" height="110" rx="8" fill="#E9C38F"/><rect x="612" y="52" width="60" height="44" fill="#fff"/><rect x="684" y="56" width="62" height="36" fill="#FCE3A5"/>'},
  front(){return [130,350,570].map(x=>'<rect x="'+(x-10)+'" y="350" width="180" height="16" rx="5" fill="#D9B98F"/><rect x="'+(x)+'" y="364" width="160" height="12" fill="#C9A77B"/><path d="M'+(x+10)+' 376 v70 M'+(x+150)+' 376 v70" stroke="#A9733F" stroke-width="8" stroke-linecap="round"/>').join('')+'<rect x="170" y="338" width="44" height="14" rx="2" fill="#fff" stroke="#DDD"/><rect x="420" y="340" width="38" height="12" rx="2" fill="#F7C9A8"/>'},
  kids(){const a=[];
   a.push([{x:205,y:440,s:.95,f:1,sit:1,shirt:'#E99AB5',hair:'#3B2A20',style:'pony',face:'itch'},k=>{k.setArm(k.L(22,-182))}]);
   a.push([{x:420,y:440,s:.95,f:1,sit:1,shirt:'#7FC8B4',hair:'#2E2420',face:'smile'},k=>{const H=k.setArm(k.L(26,-150));const m=k.L(24,-163);k.propAt('<path d="M0 0 L26 -10" stroke="#F2C14E" stroke-width="5" stroke-linecap="round"/><path d="M24 -9.5 L31 -12" stroke="#E8A0A0" stroke-width="5" stroke-linecap="round"/>',m[0]-2,m[1]+1,0,1)}]);
   a.push([{x:640,y:440,s:.95,f:-1,sit:1,shirt:'#F3A85C',hair:'#5A3A2A',style:'bob',face:'cough'},k=>{k.setArm(k.L(8,-152),k.L(46,-160),1)}]);
   a.push([{x:740,y:440,s:.86,f:-1,shirt:'#8EC3EA',hair:'#1F1A17',face:'smile',mask:1},k=>{k.setArm()}]);
   return a},
  spots:[{x:120,y:140,r:80,risk:1,t:'창문을 닫아 두어 공기가 탁해요',w:'환기를 하지 않으면 공기 중에 떠 있는 작은 침방울을 통해 병원체가 옮을 수 있어요.',f:'창문을 자주 열어 환기해요.'},
   {x:224,y:262,r:42,risk:1,t:'씻지 않은 손으로 눈을 비벼요',w:'손에 묻은 병원체가 눈으로 들어올 수 있어요.',f:'손을 씻기 전에는 눈·코·입을 만지지 않아요.'},
   {x:450,y:282,r:44,risk:1,t:'연필을 입에 물어요',w:'여러 곳에 닿은 연필과 손의 병원체가 입으로 들어올 수 있어요.',f:'물건을 입에 넣지 않아요.'},
   {x:612,y:280,r:44,risk:0,t:'팔로 가리고 기침해요',w:'좋은 습관이에요! 기침 예절을 지키면 침방울이 튀지 않아요.'},
   {x:728,y:286,r:36,risk:0,t:'기침이 날 때 마스크를 써요',w:'좋은 습관이에요! 마스크는 침방울이 퍼지는 것을 막아요.'}]},
 {id:'park',name:'놀이터',th:'<path d="M6 30 L18 10 L22 10 L12 30Z" fill="#6FB9DE"/><rect x="18" y="8" width="16" height="4" rx="1" fill="#F2A65A"/><path d="M22 12v20M32 12v20" stroke="#E2734F" stroke-width="2.5"/>',
  bg(){return BG.park()+'<ellipse cx="590" cy="446" rx="70" ry="16" fill="#9CC3D9"/><ellipse cx="575" cy="442" rx="40" ry="6" fill="#C6E2F0" opacity=".8"/><rect x="60" y="410" width="200" height="50" rx="8" fill="#E2C58E" stroke="#C9A66A" stroke-width="4"/><path d="M90 430 q10 -8 20 0 M160 440 q12 -8 24 0" stroke="#D2B077" stroke-width="3" fill="none"/>'},
  front(){return '<g transform="translate(560,400) scale(.9)">'+MOSQ+'</g><g transform="translate(620,380) scale(.8) scale(-1,1)">'+MOSQ+'</g><g transform="translate(596,420) scale(.75)">'+MOSQ+'</g>'+BG.parkTap()},
  kids(){const a=[];
   a.push([{x:160,y:452,s:.92,f:1,shirt:'#F3A85C',hair:'#3B2A20',face:'eat',kneel:1},k=>{const H=k.setArm(k.L(26,-160));k.propAt('<circle r="9" fill="#D9A15F" stroke="#B5793A" stroke-width="1.5"/><circle cx="-3" cy="-2" r="1.4" fill="#7A4A25"/><circle cx="3" cy="2" r="1.4" fill="#7A4A25"/><g transform="translate(-8,10)">'+DOTS+'</g>',H[0]+4,H[1]-4,0,1)}]);
   a.push([{x:380,y:448,s:.92,f:1,shirt:'#B9A3E3',hair:'#2E2420',style:'pony',face:'happy',kneel:1},k=>{const H=k.setArm([432,440]);k.propAt('<circle r="7" fill="#F2788C"/><path d="M-7 0 l-6 -4 v8z M7 0 l6 -4 v8z" fill="#F7A6B4"/>',H[0]+6,H[1]-2,0,1)}]);
   a.push([{x:520,y:446,s:.9,f:1,shirt:'#F6CF6A',hair:'#5A3A2A',face:'smile'},k=>{k.setArm()}]);
   a.push([{x:648,y:446,s:.9,f:1,shirt:'#7FC8B4',hair:'#1F1A17',style:'bob',face:'happy'},k=>{const H=k.setArm([684,346]);k.propAt('<g>'+[0,1,2,3,4].map(i=>'<circle cx="'+(i*6-12)+'" cy="'+((i%2)*5-2)+'" r="3.6" fill="#fff" stroke="#8CC6EA"/>').join('')+'</g>',H[0],H[1],0,1)}]);
   return a},
  spots:[{x:178,y:300,r:46,risk:1,t:'모래 놀이 뒤 손을 씻지 않고 간식을 먹어요',w:'손에 묻은 병원체가 간식과 함께 입으로 들어올 수 있어요.',f:'놀고 나서 먹기 전에 비누로 손을 씻어요.'},
   {x:438,y:436,r:40,risk:1,t:'땅에 떨어진 사탕을 주워 먹어요',w:'땅에 떨어진 음식에는 병원체가 묻어 있을 수 있어요.',f:'떨어진 음식은 먹지 않아요.'},
   {x:590,y:412,r:52,risk:1,t:'모기가 많은 물웅덩이 옆에서 놀아요',w:'모기 같은 곤충을 통해 병원체가 옮을 수 있어요.',f:'모기가 많은 곳은 피하고, 긴 옷을 입어요.'},
   {x:690,y:300,r:44,risk:0,t:'놀고 나서 비누로 손을 씻어요',w:'좋은 습관이에요! 손에 묻은 병원체를 씻어 내요.'}]}];
PLACES[0].atmos={k:'h1',h:300,l:[400,60,520,'#FFF1D2'],v:.6,m:0,lo:.35};PLACES[1].atmos={k:'h2',h:330,l:[120,140,460,'#FFF4DA'],v:.6,m:0,lo:.35};PLACES[2].atmos={k:'h3',h:318,l:[560,40,600,'#FFF0C0'],v:.6,m:0,lo:.35};
(function(){const lamp=x=>'<path d="M'+x+' 0v26" stroke="#5B4A3E" stroke-width="2"/><path d="M'+(x-22)+' 44 Q'+x+' 18 '+(x+22)+' 44Z" fill="#2F4A6E"/><ellipse cx="'+x+'" cy="45" rx="22" ry="4" fill="#FFE7A6"/><path d="M'+(x-60)+' 300 L'+(x-22)+' 46 L'+(x+22)+' 46 L'+(x+60)+' 300Z" fill="#FFF3C9" opacity=".18"/>';
 const book=(x,y,c,h)=>'<rect x="'+x+'" y="'+(y-h)+'" width="9" height="'+h+'" rx="1.5" fill="'+c+'"/><rect x="'+x+'" y="'+(y-h+4)+'" width="9" height="2" fill="rgba(255,255,255,.35)"/>';
 const flower=(x,y,c)=>'<g transform="translate('+x+' '+y+')"><path d="M0 0v-14" stroke="#5E9E5A" stroke-width="2"/><g fill="'+c+'"><circle cx="0" cy="-18" r="4"/><circle cx="4" cy="-14" r="4"/><circle cx="-4" cy="-14" r="4"/><circle cx="0" cy="-10" r="4"/></g><circle cx="0" cy="-14" r="2.6" fill="#FFD95A"/></g>';
 const E=[
  [140,260,380,620].map(lamp).join('')+'<g transform="translate(470 140)"><rect x="0" y="0" width="86" height="104" rx="8" fill="#FFFDF7" stroke="#E2D2BC" stroke-width="3"/><circle cx="43" cy="40" r="20" fill="#DDF3EA"/><path d="M33 46 q10 -22 20 0" fill="#F6D2B5"/><g fill="#fff" stroke="#8FE9FF" stroke-width="1.2"><circle cx="34" cy="30" r="4"/><circle cx="50" cy="26" r="3"/><circle cx="56" cy="36" r="3.5"/></g><rect x="16" y="72" width="54" height="7" rx="3" fill="#BFD9CE"/><rect x="24" y="84" width="38" height="6" rx="3" fill="#E2D2BC"/></g><g transform="translate(580 148)"><circle r="20" fill="#fff" stroke="#D9C6AC" stroke-width="4"/><path d="M0 0v-12M0 0l8 5" stroke="#3A2E28" stroke-width="2.6" stroke-linecap="round"/></g>'+'<g stroke="rgba(150,120,90,.18)" stroke-width="1.5">'+[...Array(10)].map((_,i)=>'<path d="M'+(i*90-40)+' 480 L'+(i*90+40)+' 300"/>').join('')+'</g>'+'<g transform="translate(150 300)"><rect x="-20" y="-16" width="40" height="8" rx="2" fill="#9CC9E3"/><rect x="-20" y="-24" width="40" height="8" rx="2" fill="#8BBCD9"/><rect x="-20" y="-32" width="40" height="8" rx="2" fill="#9CC9E3"/></g>',
  '<g transform="translate(640 196)"><rect x="0" y="0" width="140" height="140" rx="6" fill="#B98858"/><rect x="8" y="8" width="124" height="58" fill="#8E6440"/><rect x="8" y="74" width="124" height="58" fill="#8E6440"/>'+[0,1,2,3,4,5,6,7,8].map(i=>book(12+i*13,66,['#E46A5D','#4A8DD4','#F2C14E','#7FC8B4','#B9A3E3'][i%5],38+(i*7)%18)).join('')+[0,1,2,3,4,5].map(i=>book(14+i*13,132,['#7FC8B4','#F2A65A','#4A8DD4','#E99AB5'][i%4],34+(i*5)%16)).join('')+'<path d="M96 132 q10 -30 22 -36 q-4 20 -14 36z" fill="#7BB57D"/></g>'+'<g transform="translate(250 180)"><rect width="0" height="0"/></g><g transform="translate(110 236)"><path d="M-14 0 l3 -16 h22 l3 16z" fill="#D98A5C"/><path d="M0 -16 q-16 -22 -6 -40 q10 16 6 40z M0 -16 q4 -30 22 -38 q0 22 -22 38z" fill="#7BB57D"/></g><g transform="translate(560 120)"><circle r="22" fill="#fff" stroke="#D9C6AC" stroke-width="4"/><path d="M0 0v-13M0 0l9 5" stroke="#3A2E28" stroke-width="2.6" stroke-linecap="round"/></g>',
  '<g fill="#fff" opacity=".9"><ellipse cx="140" cy="60" rx="38" ry="13"/><ellipse cx="168" cy="52" rx="26" ry="13"/><ellipse cx="700" cy="110" rx="30" ry="10"/></g><g transform="translate(470 360)"><rect x="0" y="0" width="120" height="10" rx="4" fill="#C98A55"/><rect x="0" y="14" width="120" height="10" rx="4" fill="#B97A48"/><path d="M10 24v22M110 24v22" stroke="#7E5434" stroke-width="6" stroke-linecap="round"/></g>'+[[40,470,'#F2788C'],[70,476,'#F5C040'],[300,470,'#B79CFF'],[330,474,'#F2788C'],[770,470,'#F5C040'],[620,474,'#B79CFF']].map(f=>flower(f[0],f[1],f[2])).join('')+'<g transform="translate(560 210) rotate(-12)"><path d="M0 0 q-10 -12 -16 -2 q6 8 16 2z M0 0 q10 -12 16 -2 q-6 8 -16 2z" fill="#F5A7C8"/><path d="M0 -4v8" stroke="#3A2E28" stroke-width="1.6"/></g>'];
 PLACES.forEach((P,i)=>{const o=P.bg;P.bg=()=>o()+E[i]})})();
const HU={pl:0,hint:null,last:-1};
/* 키보드로 찾기: 살펴볼 곳마다 초점이 가는 칸(좋은 습관 칸도 같은 모양이라 답이 드러나지 않음) */
function huntKeys(){const sv=$('#gxHunt');let g=$('#gxHKeys');if(!g){g=el('g',{id:'gxHKeys'},sv)}const P=PLACES[HU.pl];const pos=sp=>(sp.y<200?'위쪽':sp.y>340?'아래쪽':'가운데')+' '+(sp.x<270?'왼쪽':sp.x>530?'오른쪽':'가운데');
 g.innerHTML=P.spots.map((sp,j)=>'<circle class="gx-hk" cx="'+sp.x+'" cy="'+sp.y+'" r="'+sp.r+'" tabindex="0" role="button" aria-label="살펴볼 곳 '+(j+1)+' ('+pos(sp)+')" data-j="'+j+'"/>').join('');
 $$('.gx-hk',g).forEach(c=>{c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();huntPick(+c.dataset.j);setTimeout(()=>{const n=$('#gxHKeys .gx-hk[data-j="'+c.dataset.j+'"]');if(n)n.focus()},0)}});c.addEventListener('click',()=>huntPick(+c.dataset.j))})}
function huntPlaces(){$('#gxPlaces').innerHTML=PLACES.map((p,i)=>'<button class="gx-chip" type="button" data-i="'+i+'" aria-pressed="'+(i===HU.pl)+'"><svg class="gx-th" viewBox="0 0 40 40" aria-hidden="true">'+p.th+'</svg><span>'+p.name+'<small>위험 '+p.spots.filter(s=>s.risk).length+'곳</small></span><i class="gx-done">'+ic('check')+'</i></button>').join('');
 $$('#gxPlaces .gx-chip').forEach(b=>b.addEventListener('click',()=>{HU.pl=+b.dataset.i;huntLoad()}));huntMark()}
function huntMark(){$$('#gxPlaces .gx-chip').forEach((b,i)=>{const P=PLACES[i],f=ST.h[P.id]||[];b.classList.toggle('gx-ok',P.spots.every((s,j)=>!s.risk||f.includes(j)));b.setAttribute('aria-pressed',i===HU.pl?'true':'false')})}
function huntLoad(){const P=PLACES[HU.pl];HB.bg.innerHTML=P.bg();HB.act.innerHTML='';HB.front.innerHTML='';
 HU.kids=[];for(const [o,fn] of P.kids()){const k=mkKid(HB.act,o);fn(k);HU.kids.push(k)}HB.front.innerHTML=P.front();HB.bg.insertAdjacentHTML('beforeend',atmosSVG(P.atmos,'under')+aoSVG(P.atmos.h));$('#gxHLight').innerHTML=atmosSVG(P.atmos,'over');huntDraw();huntMark();huntKeys();
 $('#gxHFb').className='gx-fb';$('#gxHFb').innerHTML='<p><b>'+P.name+'</b>에서 <b>감염병에 걸릴 수 있는 생활 습관</b> '+P.spots.filter(s=>s.risk).length+'가지를 찾아 눌러요. 좋은 습관도 숨어 있어요!</p>'}
$('#gxHunt').addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#gxHKeys'))return;const sv=$('#gxHunt'),pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const m=sv.getScreenCTM();if(!m)return;const q=pt.matrixTransform(m.inverse());
 const P=PLACES[HU.pl];let best=-1,bd=1e9;P.spots.forEach((sp,j)=>{const d=Math.hypot(q.x-sp.x,q.y-sp.y)/sp.r;if(d<1&&d<bd){bd=d;best=j}});huntPick(best)});
function huntPick(best){const P=PLACES[HU.pl];const fb=$('#gxHFb');
 if(best<0){fb.className='gx-fb';fb.innerHTML='<p>여기에는 위험한 습관이 없어요. 사람들이 무엇을 하고 있는지 자세히 살펴봐요.</p>';return}
 const sp=P.spots[best];HU.hint=null;HU.last=best;
 if(sp.risk){const f=ST.h[P.id]=ST.h[P.id]||[];const nw=!f.includes(best);if(nw)f.push(best);save();fb.className='gx-fb gx-risk';fb.innerHTML='<h3>'+ic('search')+'찾았어요!</h3><p><b>'+esc(sp.t)+'</b></p><p>'+esc(sp.w)+'</p><p class="gx-fix">'+ic('shield')+'<span>'+esc(sp.f)+'</span></p>';
  const n=P.spots.filter(s=>s.risk).length;if(nw&&f.length>=n){fb.innerHTML+='<p style="margin-top:6px"><b>'+P.name+'의 위험을 모두 찾았어요!</b> 다른 장소도 살펴봐요.</p>'}checkBadges()}
 else{const g=ST.h[P.id+'g']=ST.h[P.id+'g']||[];if(!g.includes(best))g.push(best);save();fb.className='gx-fb gx-good';fb.innerHTML='<h3>'+ic('heart')+'좋은 습관</h3><p><b>'+esc(sp.t)+'</b></p><p>'+esc(sp.w)+'</p>';}
 huntDraw();huntMark()}
$('#gxHint').addEventListener('click',()=>{const P=PLACES[HU.pl],f=ST.h[P.id]||[];const j=P.spots.findIndex((s,j)=>s.risk&&!f.includes(j));if(j<0){$('#gxHFb').className='gx-fb gx-good';$('#gxHFb').innerHTML='<p>이 장소의 위험은 모두 찾았어요!</p>';return}HU.hint=j;huntDraw();$('#gxHFb').className='gx-fb';$('#gxHFb').innerHTML='<p>점선 동그라미 근처를 잘 살펴봐요. 사람의 손과 입, 주변 물건을 보세요.</p>'});
$('#gxHAgain').addEventListener('click',()=>{const P=PLACES[HU.pl];delete ST.h[P.id];delete ST.h[P.id+'g'];save();HU.hint=null;huntLoad()});

/* ───────── 미션 2: 예방 수칙 카드 ───────── */
const PIC={
 cough:'<circle cx="60" cy="50" r="26" fill="#F6D2B5"/><path d="M34 44 Q34 20 60 20 Q86 20 86 46 Q70 32 34 44Z" fill="#4A3426"/><path d="M50 50 q4 3 8 0 M66 50 q4 3 8 0" stroke="#3A2E28" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="72" cy="62" rx="5" ry="6" fill="#8E3B3B"/>'+drops(82,62,1),
 play:'<rect width="120" height="90" fill="#D9EEF8"/><rect y="60" width="120" height="30" fill="#EBD8B0"/><circle cx="28" cy="62" r="13" fill="#F2A65A" stroke="#D8823A" stroke-width="2"/><path d="M15 62 h26 M28 49 v26" stroke="#D8823A" stroke-width="2"/><g transform="translate(56 8) scale(2.6)"><path d="M8 13V7a1.5 1.5 0 0 1 3 0v4V5a1.5 1.5 0 0 1 3 0v6V7a1.5 1.5 0 0 1 3 0v7a6 6 0 0 1-6 6h-.5a5 5 0 0 1-4-2l-2.6-3.6A1.5 1.5 0 0 1 6.2 12.5L8 14" fill="#F6D2B5" stroke="#D9A882" stroke-width=".9" stroke-linejoin="round"/></g><g fill="#9C7A55"><circle cx="86" cy="52" r="2.6"/><circle cx="94" cy="44" r="2.2"/><circle cx="80" cy="42" r="1.8"/><circle cx="100" cy="56" r="2"/><circle cx="90" cy="60" r="1.6"/></g>',
 window:'<rect x="20" y="12" width="80" height="70" rx="6" fill="#fff" stroke="#D9C6AC" stroke-width="3"/><rect x="26" y="18" width="68" height="58" fill="#D3E5EE"/><path d="M60 18v58M26 47h68" stroke="#fff" stroke-width="4"/><g stroke="#9BA6AE" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"><path d="M30 34 q8 -6 16 0 t16 0"/><path d="M50 64 q8 -6 16 0 t16 0"/></g>',
 fever:'<circle cx="52" cy="50" r="26" fill="#F6D2B5"/><path d="M26 44 Q26 20 52 20 Q78 20 78 46 Q62 32 26 44Z" fill="#2E2420"/><path d="M42 50 q4 2.5 8 0 M56 50 q4 2.5 8 0" stroke="#3A2E28" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="40" cy="60" rx="5" ry="3" fill="#F07A7A" opacity=".7"/><ellipse cx="66" cy="60" rx="5" ry="3" fill="#F07A7A" opacity=".7"/><rect x="82" y="22" width="10" height="44" rx="5" fill="#fff" stroke="#AAB" stroke-width="2"/><circle cx="87" cy="68" r="8" fill="#F07A7A"/><rect x="85" y="40" width="4" height="26" fill="#F07A7A"/>',
 dish:'<ellipse cx="60" cy="60" rx="44" ry="14" fill="#F7F2EA" stroke="#D8CCBB" stroke-width="2"/><path d="M18 58 q42 26 84 0" fill="#F08F5A"/><g fill="#fff" opacity=".85"><ellipse cx="46" cy="60" rx="7" ry="3.5"/><ellipse cx="72" cy="62" rx="7" ry="3.5"/></g><path d="M22 20 L48 54 M98 20 L72 54 M60 12 L60 50" stroke="#B5BCC4" stroke-width="4" stroke-linecap="round"/>',
 stream:'<rect width="120" height="90" fill="#CBE3A3"/><path d="M0 40 C40 44 70 60 86 90 L0 90Z" fill="#8FCBEA"/><g stroke="#E6F5FC" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M10 56 q8 -4 16 0 t16 0"/><path d="M20 76 q8 -4 16 0 t16 0"/></g><path d="M80 34 L104 34 L74 0Z" fill="#F2A65A"/><path d="M84 52 h20 l-2 22 h-16z" fill="#EEF7FC" stroke="#86B4CF" stroke-width="2"/>',
 notice:'<rect x="30" y="10" width="60" height="74" rx="6" fill="#fff" stroke="#D9C6AC" stroke-width="3"/><path d="M60 22 46 28v10c0 10 6 16 14 19 8-3 14-9 14-19V28z" fill="#1F8060"/><path d="M60 32v14M53 39h14" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M42 66h36M42 74h24" stroke="#C9B8A6" stroke-width="3" stroke-linecap="round"/>',
 friend:'<circle cx="38" cy="52" r="20" fill="#F6D2B5"/><path d="M18 46 Q18 28 38 28 Q58 28 58 48 Q46 38 18 46Z" fill="#4A3426"/><circle cx="82" cy="52" r="20" fill="#EEC19E"/><path d="M62 48 Q62 28 82 28 Q102 28 102 46 Q88 38 62 48Z" fill="#2E2420"/><path d="M30 56 q8 6 16 0 M74 56 q8 6 16 0" stroke="#3A2E28" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M60 20s-8-5-8-10a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5-8 10-8 10z" fill="#F2788C"/>',
 sleep:'<rect width="120" height="90" rx="10" fill="#4E5788"/><circle cx="92" cy="24" r="12" fill="#FFF1B8"/><circle cx="98" cy="20" r="11" fill="#4E5788"/><rect x="14" y="56" width="92" height="20" rx="6" fill="#F2B5A0"/><circle cx="30" cy="52" r="11" fill="#F6D2B5"/><path d="M25 52 q3 2 6 0" stroke="#3A2E28" stroke-width="2" fill="none"/><g fill="#FFF3C9"><circle cx="58" cy="30" r="2"/><circle cx="40" cy="22" r="1.6"/></g>'};
const CARDS=[
 {p:'cough',s:'기침이 자꾸 나와요.',o:[['손바닥으로 가리고 친구와 손을 잡아요','hand'],['팔(옷소매)로 입과 코를 가리고 기침해요','arm'],['친구 쪽을 보고 크게 기침해요','x']],a:1,w:'팔이나 휴지로 가리면 침방울이 튀지 않아요. 기침이 계속되면 마스크도 써요.'},
 {p:'play',s:'운동장에서 놀고 교실에 들어왔어요.',o:[['비누로 30초 넘게 손을 씻어요','soap'],['옷에 손을 쓱쓱 닦아요','shirt'],['물로만 살짝 헹궈요','cup']],a:0,w:'손바닥·손등·손가락 사이·손가락·엄지·손톱 밑까지 6단계로, 비누로 30초 넘게 씻어요.'},
 {p:'window',s:'교실 공기가 답답하고 탁해요.',o:[['창문을 꼭 닫아 둬요','ban'],['창문을 열어 환기해요','window'],['책으로 부채질만 해요','paper']],a:1,w:'창문을 자주 열어 공기를 바꾸면 공기 중에 떠 있는 작은 침방울이 줄어요.'},
 {p:'fever',s:'아침에 열이 나고 몸이 아파요.',o:[['참고 학교에 가요','ban'],['친구에게 숨겨요','x'],['집에서 쉬고 병원에 가요','home']],a:2,w:'아플 때 집에서 쉬면 몸도 빨리 낫고, 다른 사람에게 옮기지 않아요.'},
 {p:'dish',s:'친구들과 떡볶이 한 접시를 함께 먹어요.',o:[['개인 접시에 덜어 먹어요','plate'],['한 접시에서 같이 떠먹어요','x'],['내 숟가락으로 친구에게 먹여 줘요','heart']],a:0,w:'음식을 덜어 먹고 수저를 함께 쓰지 않으면 침을 통해 병원체가 옮는 것을 막아요.'},
 {p:'stream',s:'캠핑장의 냇물이 맑아 보여요.',o:[['맑으니까 그냥 마셔요','cup'],['손으로 떠서 마셔요','hand'],['끓인 물을 마셔요','pot']],a:2,w:'물은 끓여서 마시고, 오염된 물은 마시지 않아요. 음식은 익혀 먹어요.'},
 {p:'notice',s:'예방 접종 안내문을 받았어요.',o:[['정해진 때에 예방 접종을 해요','vax'],['바빠서 잊어버려요','x'],['안내문을 버려요','paper']],a:0,w:'정해진 때에 예방 접종을 하면 감염병을 예방하는 데 도움이 돼요.'},
 {p:'sleep',s:'요즘 밤늦게 자고 과자만 먹어요.',o:[['밤늦게까지 게임해요','x'],['골고루 먹고 일찍 자요','food'],['밥 대신 과자를 먹어요','ban']],a:1,w:'골고루 먹고, 충분히 자고, 운동하면 몸이 튼튼해져요.'},
 {p:'friend',s:'감기로 쉬었던 친구가 다시 학교에 왔어요.',q:'병이 나아 학교에 온 친구를 어떻게 대할까요?',o:[['멀리 피해 다녀요','x'],['아팠던 일을 놀려요','ban'],['반갑게 맞아 줘요','heart']],a:2,w:'감염병에 걸린 것은 누구의 잘못도 아니에요. 아팠던 친구를 따뜻하게 맞아 줘요.'}];
const CD={i:0,tries:0};
function cardShow(){const box=$('#gxCardBox'),done=ST.c.done||[];
 if(CD.i>=CARDS.length){box.innerHTML='<div class="gx-final">'+badgeSVG(4)+'<h3>예방 수칙 카드를 모두 끝냈어요!</h3><p>오늘 배운 예방 수칙을 집과 학교에서 꾸준히 실천해요.</p><div class="gx-cardnav" style="justify-content:center"><button class="gx-btn" type="button" id="gxCardRe">'+ic('reset')+'처음부터 다시</button></div></div>';$('#gxCardRe').addEventListener('click',()=>{CD.i=0;cardShow()});return}
 const C=CARDS[CD.i];CD.tries=0;
 box.innerHTML='<div class="gx-cardtop"><h2 class="gx-h2">'+ic('cards')+'상황 카드 '+(CD.i+1)+' / '+CARDS.length+'</h2><div class="gx-dots">'+CARDS.map((_,i)=>'<i class="'+(done.includes(i)?'on':'')+(i===CD.i?' now':'')+'"></i>').join('')+'</div></div>'+
  '<div class="gx-sit"><svg viewBox="0 0 120 90" aria-hidden="true">'+PIC[C.p]+'</svg><p>'+esc(C.s)+'<small>'+esc(C.q||'어떤 예방 수칙을 지키면 좋을까요?')+' <button class="gx-say" type="button" id="gxCardSay" aria-label="상황 읽어 주기">'+ic('speaker')+'</button></small></p></div>'+
  '<div class="gx-opts">'+C.o.map((o,i)=>'<button class="gx-opt" type="button" data-i="'+i+'"><b class="gx-num">'+(i+1)+'</b><span>'+esc(o[0])+'</span></button>').join('')+'</div><div id="gxCardFb"></div>'+
  '<div class="gx-cardnav"><button class="gx-btn gx-sm" type="button" id="gxCardPrev"'+(CD.i?'':' disabled')+'>'+ic('prev')+'앞 카드</button><button class="gx-btn gx-pri" type="button" id="gxCardNext" hidden>카드 넘기기 ▶</button></div>';

 $('#gxCardSay').addEventListener('click',()=>TTS.toggle(C.s+' '+(C.q||'어떤 예방 수칙을 지키면 좋을까요?')+' '+C.o.map((o,i)=>(i+1)+'번, '+o[0]+'.').join(' ')));
 $('#gxCardPrev').addEventListener('click',()=>{CD.i=Math.max(0,CD.i-1);cardShow()});
 $('#gxCardNext').addEventListener('click',()=>{CD.i++;cardShow()});
 $$('#gxCardBox .gx-opt').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.i,fb=$('#gxCardFb');
  if(i===C.a){$$('#gxCardBox .gx-opt').forEach(x=>x.disabled=true);b.classList.add('gx-right');b.querySelector('.gx-num').innerHTML=ic('check');fb.innerHTML='<div class="gx-cfb ok">'+ic('check')+'<span><b>맞아요!</b> '+esc(C.w)+'</span></div>';
   const d=ST.c.done=ST.c.done||[];if(!d.includes(CD.i))d.push(CD.i);save();$('#gxCardNext').hidden=false;$('#gxCardNext').focus();$$('#gxCardBox .gx-dots i')[CD.i].classList.add('on');checkBadges()}
  else{b.classList.add('gx-wrong');b.disabled=true;b.querySelector('.gx-num').innerHTML=ic('x');CD.tries++;fb.innerHTML='<div class="gx-cfb no">'+ic('bulb')+'<span>'+(CD.tries>1?'힌트: 병원체가 몸에 들어오지 않게, 또는 다른 사람에게 옮기지 않게 하는 방법을 골라요.':'다시 골라 볼까요? 병원체가 옮겨 가는 길을 떠올려 봐요.')+'</span></div>';}}))}
$('#gxM1').addEventListener('click',()=>{$('#gxM1').setAttribute('aria-pressed','true');$('#gxM2').setAttribute('aria-pressed','false');$('#gxMis1').hidden=false;$('#gxMis2').hidden=true});
$('#gxM2').addEventListener('click',()=>{$('#gxM2').setAttribute('aria-pressed','true');$('#gxM1').setAttribute('aria-pressed','false');$('#gxMis1').hidden=true;$('#gxMis2').hidden=false;cardShow()});

/* ───────── 배지 ───────── */
const BADGES=[{n:'병원체 탐험가',d:'살펴보기 확인 질문 5개',c:'#F2B84B',i:'eye'},{n:'막기 박사',d:'막아 보기를 켜고 다섯 장면 끝까지 보기',c:'#7FC8B4',i:'shield'},{n:'실험 과학자',d:'같은 반, 다른 조건으로 실험 2번',c:'#8EC3EA',i:'flask'},{n:'위험 탐정',d:'세 장소의 위험 모두 찾기',c:'#B9A3E3',i:'search'},{n:'예방 수칙 지킴이',d:'상황 카드 9장 모두',c:'#F39A93',i:'heart'}];
function badgeOK(i){if(i===0)return SCENES.every(s=>ST.q[s.id]);if(i===1)return SCENES.every(s=>ST.p[s.id]);if(i===2)return ST.rec.some((a,x)=>ST.rec.some((b,y)=>y>x&&a.cls===b.cls&&CONDS.some(c=>!!a.c[c.k]!==!!b.c[c.k])));if(i===3)return PLACES.every(P=>P.spots.every((s,j)=>!s.risk||(ST.h[P.id]||[]).includes(j)));return CARDS.every((_,i)=>(ST.c.done||[]).includes(i))}
let toastT=0;
function checkBadges(silent){let n=0;BADGES.forEach((b,i)=>{const ok=badgeOK(i);if(ok){n++;if(!ST.b[i]){ST.b[i]=1;save();if(!silent)toast(i)}}});$('#gxBadgeN').textContent=n;
 $('#gxBadges').innerHTML='<h2 class="gx-h2">'+ic('medal')+'내 배지</h2>'+BADGES.map((b,i)=>'<span class="gx-bdg'+(badgeOK(i)?' gx-got':'')+'" title="'+esc(b.d)+'">'+badgeSVG(i)+'<span>'+b.n+'<small style="display:block;font-family:var(--gx-body);font-size:12px;color:var(--gx-soft)">'+b.d+'</small></span></span>').join('')}

/* ───────── v4 화면 그림: 실험실·그래프·메달·돋보기 ───────── */
function simDraw(T){const dpr=Math.min(2,window.devicePixelRatio||1);if(cv.width!==860*dpr){cv.width=860*dpr;cv.height=560*dpr}cx.setTransform(dpr,0,0,dpr,0,0);
 const M=SIM.M,c=SIM.cond,d=SIM.anim?SIM.anim.d:Math.min(M.day,4);let g;
 g=cx.createLinearGradient(0,60,0,560);g.addColorStop(0,'#EDD6B1');g.addColorStop(1,'#D6B286');cx.fillStyle=g;cx.fillRect(0,0,672,560);
 for(let y=60,i=0;y<560;y+=34,i++){cx.fillStyle=i%2?'rgba(255,255,255,.07)':'rgba(120,80,40,.05)';cx.fillRect(0,y,672,34);cx.strokeStyle='rgba(110,72,36,.2)';cx.lineWidth=1;cx.beginPath();cx.moveTo(0,y+.5);cx.lineTo(672,y+.5);cx.stroke();for(let x=(i*97)%170+20;x<672;x+=170){cx.beginPath();cx.moveTo(x+.5,y);cx.lineTo(x+.5,y+34);cx.stroke()}}
 g=cx.createLinearGradient(0,0,0,58);g.addColorStop(0,'#F7EBD6');g.addColorStop(1,'#E9D6B6');cx.fillStyle=g;cx.fillRect(0,0,672,58);g=cx.createLinearGradient(0,58,0,74);g.addColorStop(0,'rgba(70,40,15,.28)');g.addColorStop(1,'rgba(70,40,15,0)');cx.fillStyle=g;cx.fillRect(0,58,672,16);
 for(let i=0;i<3;i++){const y=98+i*150;const bg=cx.createLinearGradient(12,0,330,0);bg.addColorStop(0,c.vent?'rgba(205,238,255,.55)':'rgba(255,246,214,.5)');bg.addColorStop(1,'rgba(255,246,214,0)');cx.fillStyle=bg;cx.beginPath();cx.moveTo(12,y+4);cx.lineTo(320,y+70);cx.lineTo(320,y+170);cx.lineTo(12,y+106);cx.closePath();cx.fill();
  g=cx.createLinearGradient(0,y,0,y+110);g.addColorStop(0,c.vent?'#CFEFFF':'#DCEBF4');g.addColorStop(1,c.vent?'#A8DCF6':'#BCD4E3');cx.fillStyle=g;cx.fillRect(0,y,12,110);cx.fillStyle='#8E6440';cx.fillRect(11,y-2,5,114);if(c.vent){cx.fillStyle='rgba(255,255,255,.95)';cx.fillRect(0,y+38,11,34)}}
 cx.save();cx.shadowColor='rgba(40,25,10,.4)';cx.shadowBlur=10;cx.shadowOffsetY=4;rr(190,8,292,38,8);cx.fillStyle='#8E6440';cx.fill();cx.restore();
 g=cx.createLinearGradient(0,13,0,41);g.addColorStop(0,'#3F7360');g.addColorStop(1,'#2A4F41');rr(197,13,278,28,5);cx.fillStyle=g;cx.fill();cx.fillStyle='rgba(255,255,255,.08)';rr(197,13,278,9,5);cx.fill();
 cx.fillStyle='#F3F7F2';cx.font='700 19px Jua, sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('칠판',336,28);
 cx.save();cx.shadowColor='rgba(40,25,10,.35)';cx.shadowBlur=8;cx.shadowOffsetY=4;rr(292,62,88,28,6);cx.fillStyle='#B98656';cx.fill();cx.restore();cx.fillStyle='rgba(255,255,255,.18)';rr(292,62,88,7,6);cx.fill();
 g=cx.createLinearGradient(640,470,668,470);g.addColorStop(0,'#B88A5C');g.addColorStop(1,'#9A6E45');rr(640,468,28,78,4);cx.fillStyle=g;cx.fill();cx.fillStyle='#E8C36B';cx.beginPath();cx.arc(646,508,2.6,0,7);cx.fill();
 cx.save();cx.shadowColor='rgba(40,25,10,.25)';cx.shadowBlur=8;cx.shadowOffsetY=3;rr(556,498,74,44,10);cx.fillStyle='#E4EDF3';cx.fill();cx.restore();g=cx.createRadialGradient(593,512,2,593,512,24);g.addColorStop(0,'#D8E8F2');g.addColorStop(1,'#93ADC0');cx.fillStyle=g;cx.beginPath();cx.ellipse(593,512,24,7,0,0,7);cx.fill();
 if(c.wash){cx.fillStyle='#F4A7B9';rr(612,502,14,14,4);cx.fill();for(let i=0;i<5;i++){const bx=582+i*7,by=504-((T*20+i*5)%12);cx.fillStyle='rgba(255,255,255,.85)';cx.beginPath();cx.arc(bx,by,3.2,0,7);cx.fill();cx.strokeStyle='rgba(180,140,255,.6)';cx.lineWidth=1;cx.stroke()}}
 rr(561,466,64,26,13);cx.fillStyle='rgba(255,255,255,.94)';cx.fill();cx.strokeStyle='rgba(110,90,71,.35)';cx.lineWidth=1;cx.stroke();cx.fillStyle='#3A2E28';cx.font='700 16px "Gowun Dodum", sans-serif';cx.fillText('세면대',593,480);
 for(const k of M.kids){const [x,y]=seatXY(k);cx.save();cx.shadowColor='rgba(60,35,10,.35)';cx.shadowBlur=7;cx.shadowOffsetY=4;rr(x-36,y-46,72,26,6);g=cx.createLinearGradient(0,y-46,0,y-20);g.addColorStop(0,'#E3C49A');g.addColorStop(1,'#C9A272');cx.fillStyle=g;cx.fill();cx.restore();cx.fillStyle='rgba(255,255,255,.28)';rr(x-36,y-46,72,6,6);cx.fill()}
 if(c.vent){cx.lineCap='round';for(let i=0;i<7;i++){const y=112+i*60,x0=((T*70+i*131)%720)-40;g=cx.createLinearGradient(x0,0,x0+90,0);g.addColorStop(0,'rgba(150,215,245,0)');g.addColorStop(.5,'rgba(150,215,245,.75)');g.addColorStop(1,'rgba(150,215,245,0)');cx.strokeStyle=g;cx.lineWidth=3;cx.beginPath();cx.moveTo(x0,y);cx.quadraticCurveTo(x0+22,y-9,x0+45,y);cx.quadraticCurveTo(x0+68,y+9,x0+90,y);cx.stroke()}}
 g=cx.createLinearGradient(672,0,860,0);g.addColorStop(0,'#FBF1DF');g.addColorStop(1,'#FFF8EC');cx.fillStyle=g;cx.fillRect(672,0,188,560);g=cx.createLinearGradient(672,0,690,0);g.addColorStop(0,'rgba(70,40,15,.18)');g.addColorStop(1,'rgba(70,40,15,0)');cx.fillStyle=g;cx.fillRect(672,0,18,560);
 g=cx.createLinearGradient(0,34,0,96);g.addColorStop(0,'#F3A07C');g.addColorStop(1,'#E07A5A');cx.fillStyle=g;cx.beginPath();cx.moveTo(690,96);cx.lineTo(766,36);cx.lineTo(842,96);cx.closePath();cx.fill();cx.fillStyle='#FFF1DE';cx.fillRect(704,94,124,30);cx.fillStyle='#6B5747';cx.font='700 20px Jua, sans-serif';cx.fillText('집에서 쉬어요',766,110);
 const A=SIM.anim,evT=A?seg(A.t,.5,1):0;
 for(const k of M.kids){const p=curPos(k.id);if(!p)continue;const L=SIM.look[k.id],[x,y]=p;
  const shown=k.inf!==null&&!(SIM.newSet.has(k.id)&&evT<.85);const sick=shown&&M.sick(k,d);
  cx.fillStyle='rgba(40,25,10,.22)';cx.beginPath();cx.ellipse(x+1,y+19,16,4.5,0,0,7);cx.fill();
  if(shown){cx.save();cx.shadowColor='rgba(196,80,240,.95)';cx.shadowBlur=16;cx.strokeStyle='rgba(196,90,240,.9)';cx.lineWidth=2.5;cx.beginPath();cx.arc(x,y+2,19,0,7);cx.stroke();cx.restore()}
  cx.fillStyle=L.shirt;rr(x-14,y+2,28,17,8);cx.fill();g=cx.createLinearGradient(x-14,y,x+14,y+19);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(30,15,50,.18)');cx.fillStyle=g;rr(x-14,y+2,28,17,8);cx.fill();
  if(L.pony){cx.fillStyle=L.hair;cx.beginPath();cx.arc(x-12,y-11,6,0,7);cx.fill()}
  cx.fillStyle=L.skin;cx.beginPath();cx.arc(x,y-4,14,0,7);cx.fill();g=cx.createRadialGradient(x-5,y-9,2,x,y-4,15);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(160,80,50,.18)');cx.fillStyle=g;cx.beginPath();cx.arc(x,y-4,14,0,7);cx.fill();
  cx.fillStyle=L.hair;cx.beginPath();cx.arc(x,y-6,14.5,Math.PI*1.05,Math.PI*1.95);cx.quadraticCurveTo(x,y-14,x-14,y-8);cx.fill();cx.strokeStyle='rgba(255,255,255,.3)';cx.lineWidth=1.6;cx.beginPath();cx.arc(x+1,y-7,11,Math.PI*1.25,Math.PI*1.6);cx.stroke();
  cx.fillStyle='#2E2622';cx.beginPath();cx.arc(x-5,y-3,1.9,0,7);cx.arc(x+5,y-3,1.9,0,7);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(x-4.4,y-3.6,.7,0,7);cx.arc(x+5.6,y-3.6,.7,0,7);cx.fill();
  cx.fillStyle=sick?'rgba(240,110,100,.6)':'rgba(240,140,130,.35)';cx.beginPath();cx.arc(x-8,y+2,3,0,7);cx.arc(x+8,y+2,3,0,7);cx.fill();
  if(c.mask){cx.fillStyle='#F7FAFC';rr(x-8.5,y,17,9,3);cx.fill();cx.strokeStyle='#A9BBCB';cx.lineWidth=1;cx.stroke()}else{cx.strokeStyle='#2E2622';cx.lineWidth=1.6;cx.beginPath();cx.arc(x,y+2,4,.15*Math.PI,.85*Math.PI);cx.stroke()}
  cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=1.4;cx.beginPath();cx.arc(x,y-4,14.4,0,7);cx.stroke();
  if(k.zero){const fin=M.day>=5&&!SIM.anim;cx.globalAlpha=fin?.3:1;cx.strokeStyle='#A436D6';cx.setLineDash([4,3]);cx.lineWidth=2;cx.beginPath();cx.arc(x,y+2,23,0,7);cx.stroke();cx.setLineDash([]);cx.globalAlpha=1}
  if(shown)germC(x+12,y-15,5,'#A436D6');
  if(c.vax&&k.vax)shieldC(x-13,y+12,.95);
  if(SIM.newSet.has(k.id)&&evT>.8){cx.strokeStyle='rgba(196,80,240,'+((1-evT)*4).toFixed(2)+')';cx.lineWidth=3;cx.beginPath();cx.arc(x,y,16+(evT-.8)*70,0,7);cx.stroke()}}
 if(A&&evT>0){cx.lineCap='round';for(const e of A.ev){const a=A.to[e.a],b=A.to[e.b];if(!a||!b)continue;const k=e.ok?evT:Math.min(evT,.5);const px=lerp(a[0],b[0],k),py=lerp(a[1],b[1],k)-Math.sin(Math.PI*k)*18;
   cx.save();if(e.ok){const lg=cx.createLinearGradient(a[0],a[1],px,py);lg.addColorStop(0,'rgba(196,80,240,0)');lg.addColorStop(1,'rgba(196,80,240,.9)');cx.strokeStyle=lg;cx.shadowColor='rgba(196,80,240,.9)';cx.shadowBlur=12}else{const o=evT<.5?1:Math.max(0,1-(evT-.5)*2);const lg=cx.createLinearGradient(a[0],a[1],px,py);lg.addColorStop(0,'rgba(150,160,175,0)');lg.addColorStop(1,'rgba(150,160,175,'+(.8*o).toFixed(2)+')');cx.strokeStyle=lg}
   cx.lineWidth=4;cx.beginPath();const steps=12;for(let i=0;i<=steps;i++){const kk=k*i/steps,qx=lerp(a[0],b[0],kk),qy=lerp(a[1],b[1],kk)-Math.sin(Math.PI*kk)*18;i?cx.lineTo(qx,qy):cx.moveTo(qx,qy)}cx.stroke();cx.restore();
   if(e.ok)germC(px,py,5.5,'#A436D6');else{const o=evT<.5?1:Math.max(0,1-(evT-.5)*2);cx.globalAlpha=o;shieldC(px,py,1.15);cx.globalAlpha=1}}}
}
let gxLastBars=0;
function renderGraph(){const g=$('#gxGraph'),D=SIM.daily,max=23,x0=40,w=274,h=112,y0=136;
 let s='<defs><linearGradient id="gxBarG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D07BF0"/><stop offset="1" stop-color="#8A2FC0"/></linearGradient></defs>';
 [10,20].forEach(v=>{const y=y0-v/max*h;s+='<line x1="'+x0+'" y1="'+y+'" x2="'+(x0+w)+'" y2="'+y+'" stroke="currentColor" stroke-opacity=".14" stroke-dasharray="3 5"/><text x="'+(x0-6)+'" y="'+(y+4)+'" text-anchor="end" font-size="12" font-weight="700" fill="currentColor" opacity=".8">'+v+'명</text>'});
 s+='<line x1="'+x0+'" y1="'+y0+'" x2="'+(x0+w)+'" y2="'+y0+'" stroke="currentColor" stroke-opacity=".3" stroke-width="1.5"/>';
 DAYN.forEach((n,i)=>{const cw=w/5,bw=34,bx=x0+i*cw+(cw-bw)/2,v=D[i];
  if(v!==undefined){const bh=Math.max(4,v/max*h);s+='<g class="'+(i>=gxLastBars&&!RM?'gx-barin':'')+'"><rect x="'+bx+'" y="'+(y0-bh)+'" width="'+bw+'" height="'+bh+'" rx="9" fill="url(#gxBarG)"/><rect x="'+(bx+5)+'" y="'+(y0-bh+4)+'" width="6" height="'+Math.max(0,bh-12)+'" rx="3" fill="#fff" opacity=".22"/><text x="'+(bx+bw/2)+'" y="'+(y0-bh-7)+'" text-anchor="middle" font-size="16" font-weight="800" fill="currentColor" style="font-variant-numeric:tabular-nums">'+v+'</text></g>'}
  else s+='<rect x="'+bx+'" y="'+(y0-4)+'" width="'+bw+'" height="4" rx="2" fill="currentColor" opacity=".12"/>';
  s+='<text x="'+(bx+bw/2)+'" y="'+(y0+22)+'" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor" opacity=".8">'+n+'</text>'});
 g.innerHTML=s;gxLastBars=D.length;g.style.color='var(--gx-ink)'}
const MEDAL=[['#FFE9A8','#F2C14E','#B57A14'],['#E6F6EF','#9FD9C2','#3C8F72'],['#E3F0FB','#9CC6EC','#3F78A8'],['#F1E6FB','#C7A3EA','#7A48A8'],['#FDE6E6','#F2A3A3','#B5545A']];
function badgeSVG(i){const b=BADGES[i],m=MEDAL[i],id='gxMd'+i;return '<svg viewBox="0 0 64 72" aria-hidden="true"><defs><linearGradient id="'+id+'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1BF"/><stop offset=".45" stop-color="#F2C14E"/><stop offset="1" stop-color="#B9801C"/></linearGradient><radialGradient id="'+id+'c" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="'+m[0]+'"/><stop offset="1" stop-color="'+m[1]+'"/></radialGradient></defs>'+
 '<path d="M17 1h13l6 24-11 4z" fill="'+m[2]+'"/><path d="M47 1H34l-6 24 11 4z" fill="'+m[1]+'"/><path d="M17 1h13l2 7H19z" fill="#fff" opacity=".28"/>'+
 '<circle cx="32" cy="45" r="25" fill="url(#'+id+'g)"/><circle cx="32" cy="45" r="25" fill="none" stroke="#A36E12" stroke-width="1"/><circle cx="32" cy="45" r="21.5" fill="none" stroke="#FFF4CF" stroke-width="1.3" stroke-dasharray="1.6 2.2"/>'+
 '<circle cx="32" cy="45" r="18" fill="url(#'+id+'c)"/><circle cx="32" cy="45" r="18" fill="none" stroke="rgba(0,0,0,.12)"/>'+
 '<g transform="translate(20 33)" fill="none" stroke="#1E2340" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+IC[b.i]+'</g>'+
 '<path d="M13 38 A20 20 0 0 1 25 23" stroke="#fff" stroke-opacity=".75" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M50 30 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2z" fill="#fff" opacity=".9"/></svg>'}
function toast(i){const t=$('#gxToast');t.innerHTML='<span class="gx-tmedal">'+badgeSVG(i)+'</span><span><em class="gx-tkick">새 배지</em>‘'+BADGES[i].n+'’<small>'+BADGES[i].d+'</small></span>';t.hidden=false;t.classList.remove('gx-pop');t.getBoundingClientRect();t.classList.add('gx-pop');
 if(!RM){const cf=document.createElement('div');cf.className='gx-confetti';const C=['#F2C14E','#1FA07A','#A436D6','#E5604F','#5BB8F0','#FFF1BF'];for(let k=0;k<26;k++){const sp=document.createElement('i'),a=(k/26)*Math.PI*2+Math.random()*.3,dd=80+Math.random()*90;sp.style.setProperty('--x',(Math.cos(a)*dd).toFixed(0)+'px');sp.style.setProperty('--y',(Math.sin(a)*dd*.7-30).toFixed(0)+'px');sp.style.setProperty('--r',(Math.random()*540-270).toFixed(0)+'deg');sp.style.background=C[k%C.length];sp.style.animationDelay=(Math.random()*.08).toFixed(2)+'s';cf.appendChild(sp)}t.appendChild(cf);setTimeout(()=>cf.remove(),1500)}
 clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,3800)}
function huntDraw(){const P=PLACES[HU.pl],f=ST.h[P.id]||[];let s='';
 P.spots.forEach((sp,j)=>{if(f.includes(j)||(ST.h[P.id+'g']||[]).includes(j)){const c=sp.risk?'#A436D6':'#178466',r=sp.r,hx=sp.x+r*.72,hy=sp.y+r*.72;
  s+='<g class="gx-mag'+(HU.last===j?' gx-magin':'')+'"><circle cx="'+sp.x+'" cy="'+sp.y+'" r="'+(r+5)+'" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="10"/><circle cx="'+sp.x+'" cy="'+sp.y+'" r="'+r+'" fill="'+c+'" fill-opacity=".1" stroke="'+c+'" stroke-width="5"/><circle cx="'+sp.x+'" cy="'+sp.y+'" r="'+(r-4)+'" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/><path d="M'+(sp.x-r*.55)+' '+(sp.y-r*.25)+' A'+(r*.6)+' '+(r*.6)+' 0 0 1 '+(sp.x-r*.2)+' '+(sp.y-r*.58)+'" stroke="#fff" stroke-opacity=".8" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="'+hx+'" y1="'+hy+'" x2="'+(hx+r*.42)+'" y2="'+(hy+r*.42)+'" stroke="'+c+'" stroke-width="10" stroke-linecap="round"/><line x1="'+hx+'" y1="'+hy+'" x2="'+(hx+r*.42)+'" y2="'+(hy+r*.42)+'" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>'+
   '<g transform="translate('+(sp.x+r*.72)+','+(sp.y-r*.72)+')"><circle r="15" fill="'+c+'" stroke="#fff" stroke-width="2.5"/><path d="'+(sp.risk?'M-1.6 -7h3.2l-.6 8.5h-2zM0 4.2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z':'M-6 0l4 4 8-8')+'" '+(sp.risk?'fill="#fff"':'stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"')+'/></g></g>'}});
 if(HU.hint!==null){const sp=P.spots[HU.hint];s+='<circle cx="'+sp.x+'" cy="'+sp.y+'" r="'+(sp.r+30)+'" fill="none" stroke="#E9B23C" stroke-width="4" stroke-dasharray="10 8"><animate attributeName="r" values="'+(sp.r+40)+';'+(sp.r+18)+';'+(sp.r+40)+'" dur="1.4s" repeatCount="indefinite"/></circle>'}
 HB.mark.innerHTML=s;HU.last=-1;const n=P.spots.filter(s=>s.risk).length,got=P.spots.filter((s,j)=>s.risk&&f.includes(j)).length;$('#gxMeter').innerHTML=[...Array(n)].map((_,i)=>'<i class="'+(i<got?'on':'')+'"></i>').join('');
 const fl=$('#gxFList');if(fl)fl.innerHTML=P.spots.map((sp,j)=>sp.risk?(f.includes(j)?'<li class="gx-fok">'+ic('check')+'<span>'+esc(sp.t)+'</span></li>':'<li>'+ic('search')+'<span>숨은 위험을 찾아요</span></li>'):'').join('')}

/* ───────── 탭·읽어 주기·시작 ───────── */
function showTab(n){$$('.gx-tab').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===String(n)?'true':'false'));[1,2,3].forEach(i=>$('#gxT'+i).hidden=i!==n);$('#gxScenes').hidden=n!==1;requestAnimationFrame(fitAll);EX.vis=n===1;SIM.vis=n===2;if(n!==1&&EX.state==='playing')pause();TTS.stop();try{ST.tab=n;save()}catch(e){}}
$$('.gx-tab').forEach(b=>b.addEventListener('click',()=>showTab(+b.dataset.t)));
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(EX.state==='playing')pause();TTS.stop()}});
$('.gx-tabs').addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;const tabs=$$('.gx-tab'),i=tabs.findIndex(t=>t.getAttribute('aria-selected')==='true');const j=(i+(e.key==='ArrowRight'?1:2))%3;tabs[j].focus();showTab(j+1)});
$('#gxBadgeBtn').addEventListener('click',()=>{showTab(3);$('#gxBadges').scrollIntoView({behavior:RM?'auto':'smooth',block:'center'})});
const tb=$('#gxTts');if(!TTS.ok){tb.disabled=true;tb.title='이 브라우저는 읽어 주기를 지원하지 않아요'}
function ttsUI(){const can=TTS.can(),on=TTS.on&&can;tb.setAttribute('aria-pressed',on?'true':'false');tb.querySelector('.gx-ic').outerHTML=ic(on?'speaker':'mute');$('.gx-ttsst',tb).textContent=!can?'읽기 안 됨':TTS.on?'읽기 켬':'읽기 끔';tb.classList.toggle('gx-cant',!can);tb.setAttribute('aria-label',!can?'이 기기는 읽어 주기를 쓸 수 없어요':TTS.on?'읽어 주기 켜짐, 누르면 꺼요':'읽어 주기 꺼짐, 누르면 켜요');tb.title=tb.getAttribute('aria-label')}
ttsUI();
tb.addEventListener('click',()=>{if(!TTS.can()){gxNote('이 기기는 읽어 주기를 쓸 수 없어요. 그림과 글로 봐요.');return}TTS.on=!TTS.on;ST.tts=TTS.on;save();ttsUI();if(EX.state==='ready'||EX.state==='ended')renderOv();
 if(!TTS.on){TTS.stop();gxNote('읽어 주기를 껐어요. 그림만 움직여요.');return}
 const t1=!$('#gxT1').hidden;if(t1&&EX.state==='playing'){speakNow(0);return}
 if(t1&&EX.state==='paused'&&EX.resume)EX.resume.idx=0;
 gxNote(t1?(EX.state==='paused'?'읽어 주기를 켰어요. ‘계속 보기’를 누르면 지금 단계를 읽어 줘요.':'읽어 주기를 켰어요. 관찰을 시작하면 함께 읽어 줘요.'):'읽어 주기를 켰어요. 스피커 단추를 누르면 읽어 줘요.')});
/* 선생님 설정: 목소리·빠르기 */
$('#gxSet').addEventListener('click',()=>{if(EX.state==='playing')pause();const R=ST.rate||'mid';
 modal('<span class="gx-mtag">선생님 설정</span><h3 id="gxMT">읽어 주기 목소리</h3>'+
  '<label class="gx-fld"><b>목소리 고르기</b><select id="gxVoice"></select></label><p class="gx-note" id="gxVoiceNote"></p>'+
  '<div class="gx-fld"><b>읽기 빠르기</b><div class="gx-seg" id="gxRate">'+[['slow','느리게'],['mid','보통'],['fast','빠르게']].map(r=>'<button class="gx-btn gx-sm" type="button" data-r="'+r[0]+'" aria-pressed="'+(R===r[0])+'">'+r[1]+'</button>').join('')+'</div></div>'+
  '<div class="gx-fld"><b>살펴보기 진행 방식</b><div class="gx-seg" id="gxMode">'+[['auto','저절로 이어 보기'],['step','한 단계씩']].map(r=>'<button class="gx-btn gx-sm" type="button" data-m="'+r[0]+'" aria-pressed="'+((ST.mode==='step'?'step':'auto')===r[0])+'">'+r[1]+'</button>').join('')+'</div></div><p class="gx-note">‘저절로 이어 보기’는 한 단계의 그림과 읽기가 모두 끝나면 다음 단계로 넘어가요. ‘한 단계씩’은 단계마다 멈추고 ‘이어서’를 기다려요. 어느 쪽이든 장면이 끝나면 멈춰요.</p>'+
  '<p class="gx-note">고른 목소리와 빠르기는 이 기기에 기억돼요. 읽는 중에 스피커 단추를 다시 누르면 멈춰요.</p>'+
  '<div class="gx-mfoot"><button class="gx-btn" type="button" id="gxTry">'+ic('speaker')+'들어 보기</button><button class="gx-btn gx-pri" type="button" data-close>닫기</button></div>');
 TTS.load();fillVoices();if(!TTS.can()){const tb2=$('#gxTry');tb2.disabled=true;tb2.title='이 기기는 읽어 주기를 쓸 수 없어요'}
 $('#gxVoice').addEventListener('change',e=>{ST.voice=e.target.value;save();TTS.stop()});
 $$('#gxRate .gx-btn').forEach(b=>b.addEventListener('click',()=>{ST.rate=b.dataset.r;save();$$('#gxRate .gx-btn').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'))}));
 $$('#gxMode .gx-btn').forEach(b=>b.addEventListener('click',()=>{ST.mode=b.dataset.m;save();$$('#gxMode .gx-btn').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'))}));
 $('#gxTry').addEventListener('click',()=>TTS.toggle('안녕하세요. 병원체는 아주 작아서 눈으로 볼 수 없어요. 손을 깨끗이 씻으면 감염병을 예방하는 데 도움이 돼요.'))});
/* 무대·교실·장면을 화면 높이에 맞춰 좌우 빈 띠 없이 */
function fitRoute(){const rp=$('.gx-routepath'),wr=$('.gx-routewrap');if(!rp||!wr||!wr.offsetParent)return;const st=$$('#gxScenes .gx-thw');if(st.length<2)return;const W0=wr.getBoundingClientRect().left;const c=st.map(e=>{const b=e.getBoundingClientRect();return [b.left+b.width/2-W0,b.top+b.height/2-wr.getBoundingClientRect().top]});
 const a=c[0][0],z=c[c.length-1][0],W=(z-a)/.96;rp.style.left=(a-.02*W)+'px';rp.style.right='auto';rp.style.width=W+'px';rp.style.top=(c[0][1]-rp.offsetHeight/2)+'px'}
function fitAll(){requestAnimationFrame(fitRoute);const vh=innerHeight,wide=innerWidth>1100,top=e=>e.getBoundingClientRect().top+scrollY;
 const sc=$('.gx-stagecol'),stg=$('.gx-stage'),pl=$('.gx-player'),ex=$('.gx-explore');
 if(sc&&sc.offsetParent){if(!wide)sc.style.width='';else{const h=Math.max(280,vh-top(stg)-10-(pl?pl.offsetHeight:120)-24);sc.style.width=Math.round(Math.min(h*5/3+20,ex.clientWidth-376))+'px'}}
 const rm=$('.gx-room'),cv=$('#gxCanvas'),lb=$('.gx-lab');
 if(rm&&rm.offsetParent){if(!wide)rm.style.width='';else{const other=$('.gx-roomhead').offsetHeight+$('.gx-roomleg').offsetHeight+48,padw=rm.offsetWidth-cv.offsetWidth;const h=Math.max(260,vh-top(rm)-other-24);rm.style.width=Math.round(Math.min(h*860/560+padw,lb.clientWidth-376))+'px'}}
 const hc=$('.gx-hunt'),ms=$('.gx-mission');if(hc&&hc.offsetParent){if(!wide)hc.style.width='';else{const h=Math.max(300,vh-top(hc)-24);hc.style.width=Math.round(Math.min(h*5/3,ms.clientWidth-356))+'px'}}}
addEventListener('resize',()=>requestAnimationFrame(fitAll));addEventListener('load',fitAll);setTimeout(fitAll,400);setTimeout(fitAll,1200);
try{document.fonts&&document.fonts.ready.then(fitAll)}catch(e){}

$('#gxWipe').addEventListener('click',()=>{if(!confirm('이 기기에 저장된 질문·미션·실험 기록과 배지를 모두 지울까요?'))return;try{localStorage.removeItem(KEY)}catch(e){}ST={q:{},p:{},h:{},c:{},b:{},rec:[]};markScenes();renderRecs();huntLoad();checkBadges(true);CD.i=0;if(!$('#gxMis2').hidden)cardShow()});

buildScenes();loadScene(0);buildConds();simNew();renderRecs();huntPlaces();huntLoad();checkBadges(true);
showTab(ST.tab===2||ST.tab===3?ST.tab:1);
requestAnimationFrame(loop);requestAnimationFrame(simLoop);
})();

