/* 만들기 공방 · 태양계 행성 모형 — 내용(글·차례·준비물). 근거: 4-2 과학 지도서 131·133·138~143쪽, 표시 src:1 = 이 자료에서 더한 요령 */
const ORDER=['ju','sa','ur','ne','ea','ve','ma','me'];           /* 크기가 큰 차례 */
const PL={
 me:{n:'수성',m:'clay',cm:2.5,sz:'small',f:'회색을 띠고, 충돌 구덩이가 많아요.',f2:'행성 가운데 가장 작아요.',ck:'회색과 충돌 구덩이가 잘 드러났나요?'},
 ve:{n:'금성',m:'clay',cm:3.5,sz:'small',f:'노란색을 띠고, 표면이 얼룩진 것처럼 보여요.',f2:'지구보다 작아요.',ck:'노란색과 얼룩이 잘 드러났나요?'},
 ma:{n:'화성',m:'clay',cm:3,sz:'small',f:'전체가 붉은색을 띠어요.',f2:'지구보다 작아요.',ck:'붉은색이 잘 드러났나요?'},
 ea:{n:'지구',m:'ball',cm:4,sz:'base',f:'바다는 파란색, 육지는 초록색과 갈색을 띠어요.',f2:'다른 모형의 크기를 정하는 기준이에요.',ck:'파란색 바다와 초록색·갈색 육지가 잘 드러났나요?'},
 ju:{n:'목성',m:'loon',cm:18,sz:'big',f:'흰색과 연한 갈색 줄무늬가 있어요.',f2:'행성 가운데 가장 커요.',ck:'흰색과 연한 갈색 줄무늬가 잘 드러났나요?',faint:1},
 sa:{n:'토성',m:'loon',cm:14,sz:'big',f:'연한 갈색을 띠고, 뚜렷한 고리가 있어요.',f2:'지구보다 커요.',ck:'연한 갈색과 뚜렷한 고리가 잘 드러났나요?'},
 ur:{n:'천왕성',m:'loon',cm:12,sz:'big',f:'청록색을 띠고, 희미한 줄무늬가 있어요.',f2:'지구보다 커요.',ck:'청록색과 희미한 줄무늬가 잘 드러났나요?',faint:1},
 ne:{n:'해왕성',m:'loon',cm:10,sz:'big',f:'파란색을 띠고, 동그란 무늬가 있어요.',f2:'지구보다 커요.',ck:'파란색과 동그란 무늬가 잘 드러났나요?',faint:1}
};
const MAT={clay:'수지 점토',ball:'탁구공',loon:'투명한 둥근 풍선'};
const SURF=[['pen','유성펜'],['mk','페인트 마커'],['clay','색 점토'],['paper','흰 종이']];
/* 준비물: [3D 물체, 이름] */
const COM=[['paper','흰 종이'],['sciglue','가위와 풀']];
const KIT={
 me:[['glove','비닐장갑'],['clay','흰색·검은색 점토'],['pen','검은색 유성펜']].concat(COM),
 ve:[['glove','비닐장갑'],['clay','흰색·노란색·주황색 점토']].concat(COM),
 ma:[['glove','비닐장갑'],['clay','빨간색·주황색·갈색 점토']].concat(COM),
 ea:[['glove','비닐장갑'],['ball','탁구공'],['pen','초록색·갈색·파란색 유성펜']].concat(COM),
 ju:[['glove','비닐장갑'],['loon','투명한 둥근 풍선'],['pump','공기 주입기'],['tape','줄자'],['mk','흰색·밝은 갈색 페인트 마커']].concat(COM),
 sa:[['glove','비닐장갑'],['loon','투명한 둥근 풍선'],['pump','공기 주입기'],['tape','줄자'],['mk','연한 갈색 페인트 마커']].concat(COM),
 ur:[['glove','비닐장갑'],['loon','투명한 둥근 풍선'],['pump','공기 주입기'],['tape','줄자'],['mk','청록색·흰색 페인트 마커']].concat(COM),
 ne:[['glove','비닐장갑'],['loon','투명한 둥근 풍선'],['pump','공기 주입기'],['tape','줄자'],['pen','파란색·남색 유성펜']].concat(COM)
};
/* 점토·펜 색 */
const COL={
 me:{a:'#F2EFE8',b:['#2B2B2E'],mix:'#8B8A88',pen:['#1E1E22'],body:'#A3A19D'},
 ve:{a:'#F2EFE8',b:['#F3C22E','#EE8E2C'],mix:'#EBB23C',pen:['#DE8B32'],body:'#EBBB52'},
 ma:{a:'#D4553A',b:['#E8863F','#7E4028'],mix:'#BE4A30',pen:['#8C3B28'],body:'#C65B3E'},
 ea:{pen:['#2F9A55','#2F9A55','#2C6FD0'],body:'#2C6FD0'},
 ju:{pen:['#FBF8F2','#D9A06A'],body:'#E3BE95'},
 sa:{pen:['#DDB67C'],body:'#DDB67C'},
 ur:{pen:['#5FC3BE','#EAF7F5'],body:'#74CDC8'},
 ne:{pen:['#2A5BD0','#16296F'],body:'#2A5BD0'}
};
/* 만드는 차례(칸 뜻은 common/README.md). L 이 단계에서 칠하는 겹 · v 지금까지 칠한 겹 · tool 칠하는 도구 */
const cmOf=id=>{const v=+(PO(id).cm);return v>=6&&v<=30?v:PL[id].cm};
const cmBox=()=>'<label class="gg-cm"><span>책상 사이</span><button type="button" data-a="cm" data-v="-1" aria-label="1 cm 줄이기">－</button><input type="number" inputmode="numeric" min="6" max="30" data-f="cm" value="'+cmOf(DB.cur)+'" aria-label="책상 사이의 거리(cm)"><button type="button" data-a="cm" data-v="1" aria-label="1 cm 늘리기">＋</button><b>cm</b></label>';
const PEN_C='펜이 피부에 닿지 않게 비닐장갑을 껴요.';
function steps(id){const P=PL[id],A=[];
 if(P.m==='clay'){
  const w={me:['흰색 점토를 지구 모형보다 작게 떼어 내요.','흰색 점토에 검은색 점토를 조금 섞어 회색을 만들어요.','늘였다 접기를 여러 번 되풀이하면 잘 섞여요.','검은색 유성펜으로 충돌 구덩이를 그려요.','구덩이 그리기','크고 작은 동그라미를 섞어 그리면 더 비슷해요.'],
   ve:['흰색 점토를 지구 모형보다 작게 떼어 내요.','노란색, 주황색 점토를 섞어 노란색을 만들어요.','다 섞지 말고 색이 조금 남아 있을 때 멈춰요.','주황색 점토를 얇게 눌러 붙여 얼룩을 나타내요.','얼룩 나타내기','얼룩의 크기와 모양을 다르게 해요.'],
   ma:['빨간색 점토를 지구 모형보다 작게 떼어 내요.','빨간색 점토에 주황색 점토를 섞어 붉은색을 만들어요.','늘였다 접기를 여러 번 되풀이하면 잘 섞여요.','갈색 점토를 얇게 눌러 붙여 어두운 곳을 나타내요.','어두운 곳 나타내기','붉은색이 더 많이 보이게 조금만 붙여요.']}[id];
  A.push({id:'cut',k:'cut',t:'점토 떼어 내기',d:w[0],c:'비닐장갑을 끼고 만들어요.',tip:'지름 '+P.cm+' cm쯤이면 알맞아요.',src:1,v:0,ms:2600});
  A.push({id:'mix',k:'mix',t:'색 섞기',d:w[1],c:'점토를 던지지 않아요.',tip:w[2],src:1,v:0,ms:5200});
  A.push({id:'roll',k:'roll',t:'동그랗게 굴리기',d:'종이 위에서 이리저리 굴려 동그랗게 만들어요.',c:'점토를 던지지 않아요.',tip:'힘을 고르게 주면서 굴려요.',src:1,v:0,ms:4200});
  A.push({id:'pat',k:'paint',t:w[4],d:w[3],c:id==='me'?PEN_C:'점토를 던지지 않아요.',tip:w[5],src:1,L:1,v:1,ms:5000,tool:id==='me'?'pen':'bit'});
 }else if(P.m==='ball'){
  A.push({id:'stand',k:'stand',t:'받침 만들기',d:'종이 띠를 둥글게 말아 붙이고, 탁구공을 올려요.',c:'가위를 조심하고, 탁구공을 던지지 않아요.',tip:'받침이 있으면 탁구공이 굴러가지 않아요.',src:1,v:0,ms:3600});
  A.push({id:'out',k:'paint',t:'육지 모양 그리기',d:'초록색 유성펜으로 육지의 테두리를 그려요.',c:PEN_C,tip:'지구본이나 지구 사진을 보면서 그려요.',src:1,L:1,v:1,ms:4600,tool:'pen'});
  A.push({id:'land',k:'paint',t:'육지 칠하기',d:'테두리 안을 초록색과 갈색으로 칠해요.',c:PEN_C,tip:'탁구공을 조금씩 돌려 가며 칠해요.',src:1,L:2,v:2,ms:4600,tool:'pen'});
  A.push({id:'sea',k:'paint',t:'바다 칠하기',d:'남은 곳을 파란색으로 칠해 바다를 나타내요.',c:PEN_C,tip:'초록색이 마른 뒤에 칠하면 번지지 않아요.',src:1,L:3,v:3,ms:6000,tool:'pen'});
 }else{
  const g=P.n==='토성'?'고리를 끼울 풍선이에요. ':'';
  A.push({id:'gap',k:'gap',s:{cm:cmOf(id),air:0},t:'책상 사이 재기',d:'책상 두 개를 떨어뜨려 놓고, 그 사이를 줄자로 재요.',c:'책상을 옮길 때 부딪히지 않게 해요.',csrc:1,tip:P.n+'은 '+P.cm+' cm쯤이면 알맞아요.',src:1,v:0,ms:3400,b:cmBox,hx:' · '+cmOf(id)+' cm'});
  A.push({id:'air',k:'gap',s:{cm:cmOf(id),air:1},t:'공기 넣기',d:'책상 사이에서 공기를 넣다가 책상에 닿으면 멈춰요.',c:'공기를 무리하게 넣지 않아요. 풍선이 터질 수 있어요.',tip:'책상 사이의 거리가 풍선의 지름이 돼요.',v:0,ms:5200});
  A.push({id:'tie',k:'tie',t:'받침에 올리기',d:'입구를 묶고, 종이 띠로 만든 받침에 올려요.',c:'가위를 조심하고, 풍선이 터지지 않게 해요.',tip:'묶은 곳이 아래로 가게 놓으면 가려져요.',src:1,v:0,ms:3200});
  const X={ju:[['흰 줄무늬 그리기','흰색 페인트 마커로 띄엄띄엄 줄무늬를 그려요.','풍선을 천천히 돌리면서 그려요.','mk'],['갈색 줄무늬 그리기','흰 줄무늬 사이를 밝은 갈색으로 칠해요.','줄의 굵기를 조금씩 다르게 해요.','mk']],
   sa:[['색칠하기','연한 갈색 페인트 마커로 전체를 칠해요.','풍선을 천천히 돌리면서 칠해요.','mk']],
   ur:[['색칠하기','청록색 페인트 마커로 전체를 칠해요.','풍선을 천천히 돌리면서 칠해요.','mk'],['희미한 줄무늬 그리기','흰색 페인트 마커로 줄무늬를 가늘고 연하게 그려요.','청록색이 마른 뒤에 그려요.','mk']],
   ne:[['색칠하기','파란색 유성펜으로 전체를 칠해요.','풍선을 천천히 돌리면서 칠해요.','pen'],['동그란 무늬 그리기','남색 유성펜으로 동그란 무늬를 그려요.','파란색이 마른 뒤에 그려요.','pen']]}[id];
  X.forEach((x,i)=>A.push({id:'p'+i,k:'paint',t:x[0],d:x[1],c:PEN_C,tip:x[2],src:1,L:i+1,v:i+1,ms:6000,tool:x[3]}));
  if(id==='sa'){A.push({id:'ring',k:'ring',t:'고리 오리기',d:'흰 종이에 고리를 그리고 가위로 오려요.',c:'가위를 사용할 때 다치지 않게 조심해요.',tip:'고리 도안을 인쇄해 쓰면 크기가 꼭 맞아요.',src:1,v:1,ms:6000,b:()=>btn('pring',I.print+'<span>고리 도안 인쇄</span>','gg-txt gg-lnk')});
   A.push({id:'fit',k:'fit',t:'고리 끼우기',d:'풍선 가운데까지 고리를 내려 끼워요.',c:'풍선이 터지지 않게 살살 끼워요.',tip:'연한 갈색으로 띠를 그려 넣으면 더 비슷해요.',src:1,v:1,ms:3600})}
 }
 A.push({id:'put',k:'put',t:id==='ea'?'이웃한 모형과 견주기':'지구 모형과 견주기',d:id==='ea'?'지구 모형 옆에 해왕성과 금성을 놓고 크기 차례를 견줘요.':'받침에 올리고, 지구 모형보다 '+(P.sz==='small'?'작은지':'큰지')+' 견줘요.',c:'다 마를 때까지 만지지 않아요.',csrc:1,tip:'먼저 끝냈으면 다른 친구를 도와요.',v:3,ms:3000});
 return A}

const ITEMS={};ORDER.forEach(id=>ITEMS[id]={n:PL[id].n,mk:PL[id].n});
const WORK={
 key:'hj-g4planetmake-v1',items:ITEMS,ask:'먼저 만들 행성을 골라요.',thing:'모형',made:'4학년 2학기 과학 · 태양계 행성 모형 만들기 · 초등교사 홍지희',
 turn:['paint','roll','tie','fit','stand','put'],steps,kit:id=>KIT[id],
 pickScene:sel=>({k:'line',id:sel,mats:1}),
 pick(sel){const q=PL[sel];return{t:'어떤 행성을 만들까요?',go:q?q.n+' 만들기':'행성 만들기',b:q?say(q.n,q.f+' '+q.f2)+'<p class="gg-mat">'+MAT[q.m]+(q.m==='clay'?'로':'으로')+' 만들어요.</p>':say('만들 행성을 눌러 골라요','모둠 친구 여덟 명이 하나씩 맡아요. 그림은 크기의 차례만 나타냈어요.')}},
 plan(id,p){const Q=PL[id];return[
  ()=>{if(id==='ea'){const ok=p.size==='5';return{t:'지구는 큰 것부터 몇째일까요?',b:one('size',[['3','셋째'],['5','다섯째'],['7','일곱째']])+msg(p.size&&(ok?'맞아요. 지구 모형이 다른 모형의 크기를 정하는 기준이에요.':'목성부터 차례대로 다시 세어 봐요.'),ok),ok,s:{k:'line',id:ok?'ea':''}}}
   const ok=p.size===Q.sz;return{t:Q.n+' 모형은 지구 모형보다 어떻게 만들까요?',ok,s:{k:'size',pid:id,pick:p.size||'',ok},hit:v=>A.one(v,'size'),
    b:one('size',[['small','더 작게'],['big','더 크게']])+msg(p.size&&(ok?'맞아요. '+jo(Q.n,'은','는')+' 지구보다 '+(Q.sz==='small'?'작아요.':'커요.')+' 크기의 차례만 맞으면 돼요.':'크기 차례를 떠올려 봐요. 목성, 토성, 천왕성, 해왕성, 지구, 금성, 화성, 수성 차례예요.'),ok)}},
  ()=>{const ok=p.mat===Q.m;return{t:'무엇으로 '+Q.n+' 모형을 만들까요?',ok,s:{k:'mat',pick:p.mat||'',ok},hit:v=>A.one(v,'mat'),
    b:one('mat',[['clay','수지 점토'],['ball','탁구공'],['loon','투명한 둥근 풍선']])+msg(p.mat&&(ok?{clay:'좋아요. 점토는 탁구공보다 작게 빚을 수 있어요.',ball:'좋아요. 탁구공을 지구 모형의 크기로 정해요.',loon:'좋아요. 풍선은 탁구공보다 크게 만들 수 있어요.'}[p.mat]:{clay:Q.sz==='big'?'크게 빚으면 점토가 많이 들어요. 다른 재료를 골라요.':'다른 모형의 기준이 될 둥근 공을 골라요.',ball:'탁구공은 지구 모형으로 써요. 다른 재료를 골라요.',loon:Q.sz==='small'?'풍선으로는 지구 모형보다 작게 만들기 어려워요.':'풍선은 큰 행성을 만들 때 써요.'}[p.mat]),ok)}},
  ()=>({t:Q.n+'의 특징을 무엇으로 나타낼까요?',n:note('','특징',Q.f+(Q.faint?' 희미한 고리도 있지만 사진에서는 잘 보이지 않아요.':'')),ok:(p.surf||[]).length&&has('how'),s:{k:'surf',pick:p.surf||[]},hit:v=>A.many(v,'surf'),
    b:many('surf',SURF)+line('how','나타낼 방법','무엇으로 어떻게 나타낼지 써요')}),
  ()=>kitPage(id)]},
 fix(id){return[()=>({t:'완성한 모형을 살펴보고 고쳐요',s:{k:'line',id,mats:0},b:checks([['ord','여덟 모형이 크기 차례대로 놓였나요?'],['fea',PL[id].ck],['own','어떤 특징을 나타냈는지 말할 수 있나요?']])+line('fix','고칠 점','고친 곳이나 고칠 곳을 써요')})]},
 card(id){const Q=PL[id];return{small:'태양계 행성 모형',h:Q.n,p:MAT[Q.m],alt:Q.n+' 모형',f:[['maker','만든 사람','이름이나 번호',1,1],['mats','쓴 재료',KIT[id].filter(q=>['paper','sciglue','glove','tape','pump'].indexOf(q[0])<0).map(q=>q[1]).join(', '),1,1],['feat','내가 나타낸 특징','예: 무엇을 어떻게 나타냈어요',2,4],['praise','친구가 찾은 잘된 점','다른 친구가 써 줘요',2,4]]}},
 shot:id=>({k:'one',id}),
 how(id,p){const Q=PL[id];return{h:Q.n+' 모형',p:'<b>특징</b> '+Q.f+(Q.faint?' 희미한 고리도 있어요.':'')+'<br><b>재료</b> '+KIT[id].map(q=>q[1]).join(', '),memo:['내가 나타낼 방법',p.how],src:'지름, 받침 만들기, 칠하는 요령은 이 자료에서 정한 것이에요. 다른 방법으로 만들어도 좋아요.'}},
 act:{cm(v){P().cm=Math.max(6,Math.min(30,cmOf(DB.cur)+ +v));upd()},pring(){RINGP.ask()}},
 input(k,e){if(k!=='cm')return;const v=+e.value;if(v>=6&&v<=30){P().cm=v;save();V=view();scene()}return 1},
 change(k,e){if(k==='cm')e.value=cmOf(DB.cur)},
 init(){RINGP=RING()},print:{ring(){RINGP.ask()}},
 /* 빌드가 읽는 것 */
 page:{title:'태양계 행성 모형 만들기',where:'4학년 과학',desc:'4학년 2학기 과학 1단원: 점토, 탁구공, 풍선으로 태양계 행성 모형을 만들 때 옆에 띄워 놓고 보는 만들기 안내',
  prints:[['how','만드는 방법 한 장','고른 행성의 차례와 그림'],['ring','토성 고리 도안','풍선 지름에 맞춘 실제 크기'],['card','작품 카드','사진이나 그림을 붙이는 전시 카드']],
  foot:['모형은 크기의 차례와 겉모습만 나타낸 것이에요.','실제 행성의 크기와는 달라요.'],
  teach:['4학년 2학기 1단원 5~6차시(80분): 도입 5분, 계획 15분, 만들기 40분, 발표 20분. [4과13-02]','모둠을 여덟 명으로 하면 한 사람이 행성 하나씩 맡아요. 인원이 적으면 두 모둠이 나누어 만들어요(이 자료).','정확한 크기의 비가 아니라 크기의 차례만 나타내요.','비닐장갑을 끼고, 펜이 피부에 닿지 않게 해요. 풍선에 공기를 무리하게 넣지 않아요. 가위를 조심하고, 점토와 탁구공을 던지지 않아요.','목성, 천왕성, 해왕성에도 희미한 고리가 있어요. 토성에만 고리가 있다고 생각하기 쉬워요.'],
  ours:['모형의 지름(목성 18, 토성 14, 천왕성 12, 해왕성 10, 금성 3.5, 화성 3, 수성 2.5 cm)과 화면 속 크기','종이 띠 받침, 고리 도안과 끼우는 방법, 칠하는 요령','화성·토성·천왕성의 재료 색, 금성과 화성의 얼룩을 점토로 붙이는 방법'],
  dlg:' <div class="gg-dlg" id="ggRing" role="dialog" aria-modal="true" aria-labelledby="ggRt" hidden><div><h2 id="ggRt">토성 고리 도안</h2><label class="gg-cm"><span>풍선 지름</span><input type="number" id="ggRd" min="8" max="14" step="0.5" inputmode="decimal"><b>cm</b></label><p id="ggRm">구멍 크기가 다른 고리 세 가지가 한 장에 나와요.</p><div class="r"><button type="button" class="gg-b gg-txt" id="ggRno">닫기</button><button type="button" class="gg-b gg-pri" id="ggRgo">인쇄</button></div></div></div>'}
};
let RINGP;
