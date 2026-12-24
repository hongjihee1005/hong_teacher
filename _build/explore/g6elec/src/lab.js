/* ───────── 전기의 이용: 장면 · 행동 단추 · 오늘의 실험 그림 · 첫 화면 ───────── */
function fxOn(id){return UI.fx&&UI.fx.id===id}
function has(id){const r=R(),k=idxOf(id);if(k<0)return false;return k<r.step||(k===r.step&&(!!r.done[id]||fxOn(id)))}
const sn=id=>!!R().seen[id]||fxOn(id);   /* 해 본 행동(또는 지금 하는 중) */
const stv=k=>(R().st||{})[k]||0;
/* 지금 움직이는 차례 행동의 번호(없으면 -1) */
function fxSeq(ids){const f=UI.fx;return f?ids.indexOf(f.id):-1}
/* 차례대로 하는 행동 묶음: 단계 → [저장 이름, 행동들, 걸리는 시간, 단추 글] */
const SQ={c1:['k1',['a1','a2']],c2:['k2',['b1','b2']],c3:['k3',['c1','c2']],c4:['k4',['d1','d2']],
 bulb:['bu',['u1','u2']],motor:['mo',['v1','v2']],buzz:['bz',['w1','w2']],
 off:['of',['o1','o2']],on:['on',['n1','n2','n3']],one:['r1',['e1','e2']],two:['r2',['f1','f2','f3']],dirA:['dA',['p1']],dirB:['dB',['q1']]};
const SMS={c:[1700,1500],bulb:[1600,1500],motor:[1600,1500],buzz:[1600,1500],off:[1400,1600],on:[1900,1900,1700],one:[1900,1900],two:[2000,1900,1900],dirA:[2600],dirB:[2600]};
/* 이 단계에서 지금 보여 줄 차례(하는 중이면 그 차례) */
function sq(id){const S=SQ[id],i=fxSeq(S[1]);return i>=0?i+1:stv(S[0])}
/* 붙은 철 고리 세기: 누른 차례대로 번호 */
function marks(n){const r=R(),k='mk'+n;return r.st[k]||(r.st[k]=[])}
function counting(){const s=curStep();return !!s.em&&!UI.fx&&sq(s.id)>=SQ[s.id][1].length&&!rowDone(s.rows[0])}

/* 전지·전자석·스위치가 있는 옆모습. cells 전지 수, tip 전자석 아래 끝, c 스위치, rn 붙은 고리 수 */
const TIP={up:270,lo:398};
function emBack(n,c,ca,add){let g=bg({});const X=n>1?[110,240]:[240];
 g+=X.map((x,i)=>'<g'+(add&&i===0?an('lb-a-slide',.4,'--dx:-200px'):'')+'><g transform="translate('+x+' 392) scale(.62)">'+cellArt(0,0)+'</g></g>').join('')+'<g transform="translate(760 392) scale(.8)">'+swArt(0,0,c,ca)+'</g>';return g}
const EZ={mv:'.45 .05 .4 1',a:'.3 .7 .4 1'};
/* 움직이는 전선: 전자석(전지)과 같은 때·같은 빠르기로 끝이 따라감. a = 처음 모습 {n,dy,t 기다림,d 걸림,e 빠르기} */
function emLines(n,dy,a){const L=(n,dy)=>{const x0=n>1?45:175,y=TIP.up+dy;return['M'+x0+' 392 C'+(x0-30)+' '+(y-150)+' 300 '+(y-240)+' 382 '+(y-192),'M828 392 C880 '+(y-120)+' 670 '+(y-80)+' 578 '+(y-34)]},E=L(n,dy);
 if(a&&typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion:reduce)').matches)a=null;const F=a?L(a.n||n,a.dy):E;
 const p=(i,c)=>'<path d="'+F[i]+'" stroke="'+c+'">'+(a&&F[i]!==E[i]?'<animate attributeName="d" from="'+F[i]+'" to="'+E[i]+'" begin="'+a.t+'s" dur="'+a.d+'s" calcMode="spline" keyTimes="0;1" keySplines="'+a.e+'" fill="freeze"/>':'')+'</path>';
 return '<g fill="none" stroke-width="4" stroke-linecap="round">'+p(0,RED)+'<path d="M305 392 C420 440 560 440 692 392" stroke="var(--w-wire,#2B3036)"/>'+p(1,'var(--w-wire,#2B3036)')+'</g>'}
/* mode: up 들고 있음 · lower 내리는 중 · low 가까이 댐 · lift 드는 중 · drop 떨어지는 중 */
function emScene(n,mode,o){o=o||{};let g=emBack(n,o.c,o.ca,o.add);const lo=mode==='low'||mode==='lower',tip=lo?TIP.lo:TIP.up,d=TIP.lo-TIP.up;g+=emLines(n,lo?d:0,mode==='lower'?{dy:0,t:o.ca?.5:0,d:1.1,e:EZ.mv}:mode==='lift'?{dy:d,t:0,d:1.4,e:EZ.mv}:o.add?{n:1,dy:0,t:.4,d:1.2,e:EZ.a}:null);
 g+=pile(480,430,o.rn&&!lo?14-o.rn:14);
 const m=emV(480,tip)+(o.rn&&!lo&&mode!=='drop'?ringsAt(480,tip,o.rn,o):'');
 g+=mode==='lower'?'<g'+an('lb-a-mv',o.ca?.5:0,'--dy:-'+d+'px')+'>'+m+'</g>':mode==='lift'?'<g'+an('lb-a-mv',0,'--dy:'+d+'px;animation-duration:1.4s')+'>'+m+'</g>':m;
 if(mode==='drop')g+='<g'+an('lb-a-mv',.4,'--dy:-90px;animation-duration:.6s')+'>'+pile(480,430,6)+'</g>';
 return g}
function makeArt(st,f){let g=bgTop();const P=[480,300];
 if(st===0){g+=emH(480,220,{})+itemArtAt('paper',480,400,1.3);return g}
 g+='<g transform="translate('+P[0]+' '+P[1]+') scale(1.7)">'+emH(0,0,{pa:1,paA:f==='wrap',co:st>=2,coA:f==='coil',sd:st>=3})+'</g>';
 if(st===1)g+=itemArtAt('wireE',480,450,1.1);
 if(f==='sand')g+=[317,643].map((x,i)=>'<g'+an('lb-a-slide',0,'--dx:'+(i?60:-60)+'px;animation-duration:.5s;animation-iteration-count:4;animation-direction:alternate')+'><g transform="translate('+x+' 165) scale(.7)">'+itemArt('sand')+'</g></g>').join('');
 return g}
function linkArt(f){const w=[wireArt(226,90,180,384,336,-90,RED,90),wireArt(422,90,0,612,90,180,BLK,10),wireArt(768,90,0,576,336,-90,BLK,90)];return bgTop()+cellArt(324,90)+swArt(690,90,0)+emH(480,420,{pa:1,co:1,sd:1})+w.map((t,i)=>'<g'+(f?an('lb-a-pop',.1+i*.45):'')+'>'+t+'</g>').join('')}
/* 전자석 양쪽 끝의 나침반. a: 빨간 바늘 각(-90 위 · 180 왼쪽 · 0 오른쪽) */
function cpArt(o){let g=bgTop()+cellArt(324,80,o.fl,o.fa)+swArt(690,80,o.c,o.ca)+emH(480,370,{pa:1,co:1,sd:1});
 g+=wireArt(222,80,180,384,286,-90,RED,60)+wireArt(426,80,0,612,80,180,BLK,10)+wireArt(768,80,0,576,286,-90,BLK,60);
 if(!o.no)g+='<g'+(o.pa?an('lb-a-pop',.2):'')+'>'+compass(205,370,92,o.a,o.from!=null?[o.from,o.d||.5]:null)+'</g><g'+(o.pa?an('lb-a-pop',.8):'')+'>'+compass(755,370,92,o.a,o.from!=null?[o.from,o.d||.5]:null)+'</g>';
 return g}
function duoArt(part,o){const S=(x,n,s)=>'<g transform="translate('+x+' 250) scale('+s+')">'+loopArt(n,part,o)+'</g>';
 return bgTop()+S(235,1,.78)+S(705,2,.78)+tag(235,470,'전지 한 개',22)+tag(705,470,'전지 두 개',22)}
function cardsArt(){let g=bgTop();[1,2,3,4].forEach((i,k)=>{const x=20+(k%2)*470,y=14+Math.floor(k/2)*264;g+='<g transform="translate('+x+' '+y+')"><rect width="450" height="248" rx="16" fill="var(--w-label)" stroke="#7CC5D0" stroke-width="4"/><g transform="translate(20 8) scale(.47)">'+cirArt(CARD[i],{j:1})+'</g><text x="22" y="36" font-size="25" font-weight="800" fill="var(--w-labeltx)">'+CARD[i].n+'</text></g>'});return g}
function sceneSVG(){const v=V(),r=R(),s=curStep(),id=s.id,no=v.no,f=UI.fx?UI.fx.id:'';
 const T=(g,l,vb)=>svg(g,l||s.t,vb);
 if(id==='tools'){if(!(r.done.tools||fxOn('tools')))return T(bg({})+boxArt(480),'준비물 상자');return T(bg({})+toolsScene(v.tools,fxOn('tools')),'준비물: '+v.tools.map(x=>x[1]).join(', '),v.tools.length>8?'-80 0 1120 540':null)}
 if(no===1){if(id==='pred')return T(cardsArt(),s.t);
  const m=/^c([1-4])$/.exec(id);if(m){const C=CARD[+m[1]],q=sq(id),S=SQ[id][1];return T(cirArt(C,{j:q>=1,ja:f===S[0],c:q>=2,ca:f===S[1],l:q>=2&&C.lit?1:0,la:f===S[1]?.7:0}),s.t,'50 40 860 460')}
  if(id==='bar'){const c=UI.mq.cur||'',b=/^b[pgm]$/.test(c)?c:'';return T(cirArt(CARD[2],{j:1,bar:b,ba:f===b&&!!b,l:b==='bm'?1:0,la:f===b?.7:0}),s.t,'50 40 860 460')}}
 if(no===2){if(id==='plan')return T(duoArt('bulb',{j:1,c:0}),s.t);if(id==='ser'){const on=has('ser'),a=fxOn('ser');return T(bgTop()+'<g transform="translate(480 270) scale(1.5)"><g'+(a?an('lb-a-slide',0,'--dx:-50px'):'')+'>'+cellArt(on?-101:-150,0)+'</g><g'+(a?an('lb-a-slide',0,'--dx:50px'):'')+'>'+cellArt(on?101:150,0)+'</g></g>',s.t,'60 120 840 300')}
  if(id==='pred')return T(duoArt('bulb',{j:1,c:0}),s.t);
  const q=sq(id),S=SQ[id][1];return T(duoArt(id,{j:q>=1,ja:f===S[0],c:q>=2,ca:f===S[1],la:f===S[1]?.6:0}),s.t)}
 if(no===3){const mk={wrap:1,coil:2,sand:3}[id];if(mk)return T(makeArt(has(id)?mk:mk-1,f),s.t,'160 100 640 420');
  if(id==='link')return T(has('link')?linkArt(f==='link'):bgTop()+cellArt(324,90)+swArt(690,90,0)+emH(480,420,{pa:1,co:1,sd:1}),s.t,'140 20 700 480');
  if(id==='pred')return T(emScene(1,'up',{c:0}),s.t,'20 0 920 470');
  if(id==='off'){const q=sq('off');return T(emScene(1,q===1?(f==='o1'?'lower':'low'):f==='o2'?'lift':'up',{c:0}),s.t,'20 0 920 470')}
  if(id==='on'){const q=sq('on');return T(q===0?emScene(1,'up',{c:0}):q===1?emScene(1,f==='n1'?'lower':'low',{c:1,ca:f==='n1',rn:4}):q===2?emScene(1,f==='n2'?'lift':'up',{c:1,rn:4}):emScene(1,f==='n3'?'drop':'up',{c:0,ca:f==='n3'}),s.t,'20 0 920 470')}}
 if(no===4){if(id==='pred'||id==='plan')return T(emScene(1,'up',{c:0}),s.t,'20 0 920 470');
  const n=s.em,two=n>1,q=sq(id)-(two?1:0),ct=counting(),o={mk:marks(n),tap:ct};
  if(two&&q<=0)return T(q<0?emScene(1,'up',{c:0}):emScene(2,'up',{c:0,add:f==='f1'}),s.t,'20 0 920 470');
  if(q<=0)return T(emScene(n,'up',{c:0}),s.t,'20 0 920 470');
  const a=two?['f2','f3']:['e1','e2'];if(q===1)return T(emScene(n,f===a[0]?'lower':'low',{c:1,ca:f===a[0],rn:RN[n]}),s.t,'20 0 920 470');
  return T(emScene(n,f===a[1]?'lift':'up',Object.assign(o,{c:1,rn:RN[n]})),s.t,ct?'300 120 360 270':'20 0 920 470')}
 if(no===5){if(id==='put')return T(cpArt({no:!has('put'),pa:f==='put',a:-90,c:0}),s.t,'90 20 780 460');
  if(id==='pred')return T(cpArt({a:-90,c:0}),s.t,'90 20 780 460');
  if(id==='dirA'){const on=sq('dirA');return T(cpArt({a:on?180:-90,from:f==='p1'?-90:null,c:on,ca:f==='p1'}),s.t,'90 20 780 460')}
  if(id==='flip'){const on=has('flip');return T(cpArt({fl:on,fa:f==='flip',a:on?-90:180,from:f==='flip'?180:null,d:.3,c:!on,ca:f==='flip'}),s.t,'90 20 780 460')}
  if(id==='dirB'){const on=sq('dirB');return T(cpArt({fl:1,a:on?0:-90,from:f==='q1'?-90:null,c:on,ca:f==='q1'}),s.t,'90 20 780 460')}}
 return T(bg({}))}

/* ───────── 결과 한 장: 관찰 그림 ───────── */
const LABNAME='electric';
function snapsOf(v,r){const L=[],no=v.no,S=(g,vb,cap)=>L.push([S3.sheet(no,cap)||svg(g,cap,vb),cap]);const ok=k=>rowDone(k);
 if(no===1){if(ok('c2'))S(cirArt(CARD[2],{j:1,c:1,l:1}),'60 50 840 440','불이 켜진 회로 카드 (나)');if(ok('c3'))S(cirArt(CARD[3],{j:1,c:1}),'60 50 840 440','불이 켜지지 않은 회로 카드 (다)')}
 if(no===2&&ok('bulb'))S(duoArt('bulb',{j:1,c:1}),'20 60 920 440','전지 한 개와 두 개를 연결한 전구');
 if(no===3){if(ok('on'))S(emScene(1,'up',{c:1,rn:4}),'20 0 920 470','스위치를 닫았을 때');if(ok('re'))S(emScene(1,'up',{c:0}),'20 0 920 470','스위치를 다시 열었을 때')}
 if(no===4){if(ok('r1'))S(emScene(1,'up',{c:1,rn:4}),'200 0 560 460','전지 한 개를 연결한 전자석');if(ok('r2'))S(emScene(2,'up',{c:1,rn:8}),'200 0 560 460','전지 두 개를 연결한 전자석')}
 if(no===5){if(ok('nA'))S(cpArt({a:180,c:1}),'90 20 780 460','전지의 방향을 바꾸기 전');if(ok('nB'))S(cpArt({fl:1,a:0,c:1}),'90 20 780 460','전지의 방향을 바꾼 뒤')}
 return L}

/* ───────── 이 단계의 행동 단추 ───────── */
function actsOf(s){const A=[],r=R(),busy=!!UI.fx,Q=(id,L)=>seqActs(A,SQ[id][0],SQ[id][1],L,busy);
 const no=(id,label)=>A.push({id,label,sub:1,dis:busy});
 switch(s.id){
  case 'c1':Q('c1',['카드 (가)처럼 전선 연결하기','스위치 닫기']);no('wet','젖은 손으로 연결하기');break;
  case 'c2':Q('c2',['카드 (나)처럼 전선 연결하기','스위치 닫기']);no('rub','집게로 전선의 겉 부분 물기');break;
  case 'c3':Q('c3',['카드 (다)처럼 전선 연결하기','스위치 닫기']);no('short','전지만 전선으로 바로 잇기');break;
  case 'c4':Q('c4',['카드 (라)처럼 전선 연결하기','스위치 닫기']);no('plug','콘센트에 연결해 보기');break;
  case 'bar':[['bp','플라스틱 막대'],['bg','고무 막대'],['bm','금속 막대']].forEach(x=>A.push({id:x[0],label:x[1],cell:1,grp:'연결할 막대',pressed:UI.mq.cur===x[0]&&!busy,seen:!!r.seen[x[0]],dis:busy}));break;
  case 'bulb':Q('bulb',['두 회로에 전구 연결하기','두 스위치를 함께 닫기']);break;
  case 'motor':Q('motor',['두 회로에 전동기 연결하기','두 스위치를 함께 닫기']);no('touch','도는 날개 만져 보기');break;
  case 'buzz':Q('buzz',['두 회로에 버저 연결하기','두 스위치를 함께 닫기']);no('ear','버저에 귀를 바짝 대기');break;
  case 'off':Q('off',['전자석을 철 고리에 가까이 하기','천천히 들어 올리기']);break;
  case 'on':Q('on',['스위치를 닫고 가까이 하기','천천히 들어 올리기','스위치 열기']);no('keep','스위치를 계속 닫아 두기');break;
  case 'one':Q('one',['스위치를 닫고 가까이 하기','천천히 들어 올리기']);no('shk','전자석을 흔들며 들기');break;
  case 'two':Q('two',['스위치를 열고 전지 하나 더 연결하기','스위치를 닫고 가까이 하기','천천히 들어 올리기']);no('part','전자석의 가운데로 대어 보기');break;
  case 'dirA':Q('dirA',['스위치를 닫기']);no('soon','바늘이 움직일 때 바로 적기');break;
  case 'dirB':Q('dirB',['스위치를 닫기']);no('mag','옆에 막대자석 두기');break}
 return A}
/* 하면 안 되는 행동: 그림은 그대로, 까닭만 알림 */
const SUBMSG={wet:'젖은 손으로 하면 위험해요. 손과 실험대의 물기를 먼저 닦아요.',rub:'카드와 다르게 연결했어요. 카드처럼 집게를 부품의 은색 부분에 물려요.',short:'전지가 매우 뜨거워져 위험해요. 카드처럼 전구와 스위치도 함께 연결해요. (이 자료)',plug:'콘센트의 전기는 아주 위험해요. 실험에는 전지만 써요. (이 자료)',
 touch:'손가락을 다칠 수 있어요. 눈으로만 봐요.',ear:'귀를 다칠 수 있어요. 떨어져서 들어요.',keep:'전자석이 뜨거워져요. 필요할 때만 닫고 바로 열어요.',shk:'흔들면 붙어 있던 철 고리가 떨어져 바르게 셀 수 없어요. 천천히 들어요.',
 part:'전지 한 개일 때와 같은 끝을 대어야 견줄 수 있어요. 전자석의 한쪽 끝을 가까이 해요.',soon:'흔들리는 동안에는 가리키는 쪽을 알 수 없어요. 완전히 멈춘 뒤에 봐요.',mag:'막대자석 때문에 바늘이 움직일 수 있어요. 다른 자석은 멀리 두어요. (이 자료)'};
function doX(id){const r=R(),s=curStep(),st=r.st;if(UI.fx)return;
 if(SUBMSG[id]){fx(id,500,()=>flash(SUBMSG[id]));return}
 r.act[s.id]=1;if(idxOf('pred')>=0&&r.step>idxOf('pred'))r.obs=1;
 if(s.id==='bar'){UI.mq.cur=id;fx(id,1700,()=>{r.seen[id]=1});return}
 const S=SQ[s.id];if(!S)return;const i=S[1].indexOf(id);if(i<0||(st[S[0]]||0)!==i)return;
 fx(id,(SMS[s.id]||SMS.c)[i],()=>{st[S[0]]=i+1;r.seen[id]=1;s.rows.forEach(k=>{const w=ROWS[k];if(w.t==='num'&&!rowDone(k)&&w.need.every(x=>r.seen[x]))r.pend[k]=1})})}

/* ───────── 오늘의 실험: 이렇게 해요 그림(결과는 보여 주지 않음) ───────── */
function introPic(no,k){const p3=S3.intro(no,k);if(p3)return p3;const n0=NAR,l0=LEG;NAR=true;LEG=[];let g=bgTop(),vb='0 0 960 540';
 if(no===1){if(k==='card')g=cardsArt();else g=cirArt(CARD[2],{j:k!=='join',c:0,bar:k==='bar'?'':null}),vb='50 30 860 480';if(k==='close'){g+=arrow(560,60,590,120);vb='530 10 370 240'}}
 if(no===2){if(k==='ser'){g+='<g transform="translate(480 270) scale(1.5)">'+cellArt(-150,0)+cellArt(150,0)+'</g>'+arrow(300,170,400,170)+arrow(660,170,560,170);vb='60 90 840 340'}
  if(k==='two')g=duoArt('bulb',{j:1,c:0});if(k==='bulb')g=duoArt('bulb',{j:1,c:0});if(k==='part'){g+=motorArt(300,270,1,0)+buzzArt(660,270,1,0);vb='160 140 640 260'}}
 if(no===3){if(k==='wrap'){g=makeArt(1);vb='160 100 640 420'}if(k==='sand'){g=makeArt(2,'')+itemArtAt('sand',317,165,.7);vb='160 80 640 420'}if(k==='link'){g=linkArt(0);vb='140 20 700 480'}if(k==='near'){g=emScene(1,'up',{c:0})+arrow(600,180,600,260);vb='20 0 920 470'}}
 if(no===4){g=k==='cnt'?bgTop()+itemArtAt('rings',480,270,2.6):emScene(k==='two'?2:1,k==='near'?'low':'up',{c:0});vb=k==='cnt'?'300 160 360 220':'20 0 920 470'}
 if(no===5){g=cpArt({a:-90,c:0,no:k==='flip',fl:0});vb='90 20 780 460';if(k==='flip')g+=arrow(250,150,400,150)}
 const s=svg(g,'',vb).replace(' role="img" aria-label=""',' aria-hidden="true"');NAR=n0;LEG=l0;return s}

/* ───────── 첫 화면 ───────── */
function homeArt(no){const p3=S3.home(no,'실험 '+no+' 처음 모습');if(p3)return p3;NAR=true;LEG=[];let g='',vb='50 30 860 480';
 if(no===1)g=cirArt(CARD[2],{c:0});
 if(no===2){g=duoArt('bulb',{j:1,c:0});vb='0 60 960 440'}
 if(no===3){g=bgTop()+itemArtAt('bolt',330,230,2.4)+itemArtAt('wireE',640,230,1.7)+itemArtAt('rings',480,390,1.4);vb='140 110 680 350'}
 if(no===4){g=emScene(2,'up',{c:0});vb='20 0 920 470'}
 if(no===5){g=cpArt({a:-90,c:0});vb='90 20 780 460'}
 const s=svg(g,'실험 '+no+' 처음 모습',vb);NAR=false;LEG=[];return s}
function homeHTML(){const card=k=>{const v=EXPS[k],r=DB.runs[k];const st=r?(r.fin?'끝냄 · 결과 보기':(r.step+1)+'단계부터 이어서'):'실험 시작하기';
 return '<section class="lb-exc" aria-labelledby="lbE'+v.no+'"><div class="lb-exc-art">'+homeArt(v.no)+'</div><div class="lb-exc-b"><h2 id="lbE'+v.no+'"><em>실험 '+v.no+'</em>'+esc(v.name)+'</h2><p class="lb-exp">'+esc(v.sub)+'</p><button type="button" class="lb-pickb" data-pick="'+k+'" data-f="k'+k+'"><i>'+ic(['','bulbi','plus','magnet','ringi','compass'][v.no])+'</i><span><b>'+st+'</b><span>교과서 실험</span></span>'+(r&&r.fin?'<small>'+ic('check')+'</small>':'')+'</button></div></section>'};
 return '<div class="lb-home"><div class="lb-home-h"><div class="lb-kick"><em>6학년 2학기 과학</em>3. 전기의 이용</div><h1>무엇을 실험할까요?</h1><p>실험을 한 단계씩 직접 해 보고, 내 눈으로 본 것을 기록해요.</p></div>'+
 '<div class="lb-ex lb-ex5">'+['e1','e2','e3','e4','e5'].map(card).join('')+'</div>'+
 '<p class="lb-model">'+ic('info')+'<span>아주 단순하게 만든 모형이에요. 같은 조건이면 언제나 같은 결과가 나와요. 관찰 결과와 붙은 철 고리의 수는 교과서·지도서 예시와 같고, 실제로는 전지와 전자석에 따라 다를 수 있어요. 부품의 모양과 크기, 전구의 빛, 날개가 도는 빠르기, 소리를 나타낸 줄의 수, 철 고리가 붙은 자리는 이 실험관에서 정한 모습이에요. ‘(이 자료)’라고 적은 안내는 지도서에 없어서 이 실험관에서 더한 것이에요.</span></p></div>'}
