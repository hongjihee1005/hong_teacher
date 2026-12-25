/* 입체·평면 그림이 같이 쓰는 셈(단위 cm, 도). 그림 속 태양 고도는 40° (교과서 버전 앱 u1-1 더 알아보기와 같은 값)
   옆에서 본 자리: 태양은 왼쪽, 막대는 x = 0, 그림자는 오른쪽(+x). 막대의 그림자 쪽 모서리가 자의 0 */
const RAD=Math.PI/180,SUN=40,STK=10;
/* tilt 판의 그림자 쪽이 들린 각 · lean 막대가 그림자 쪽으로 기운 각 · off 각도기 중심이 그림자 끝에서 어긋난 거리 */
function calcA(o){o=o||{};const t=o.tilt||0,l=(o.lean||0)*RAD,a=(o.sun||SUN)+t,top=[STK*Math.sin(l),STK*Math.cos(l)],tip=top[0]+top[1]/Math.tan(a*RAD),cen=tip+(o.off||0);
 return{a,top,tip,cen,read:Math.atan2(top[1],cen-top[0])/RAD}}
/* 빨대 측정기. tilt 우드록이 기운 각 · sk 빨대가 0 선과 어긋난 각 · aim 빨대가 태양보다 낮게 향한 각 → rot 각도기를 돌린 각, read 우드록의 선이 가리키는 눈금 */
function calcB(o){o=o||{};const st=SUN-(o.aim||0),z=st+(o.sk||0);return{straw:st,zero:z,read:z+(o.tilt||0),hit:!o.aim}}
const SET={A:{tilt:{tilt:10},lean:{lean:15},off:{off:-3}},B:{tilt:{tilt:10},sk:{sk:10},aim:{aim:10}}};
const CM1=x=>x.toFixed(1),DG=x=>Math.round(x)+'°';
/* 어긋난 측정기와 바른 측정기에 적을 짧은 글 */
const capOf=(d,v,ok)=>{const o=ok?{}:SET[d][v];if(d==='A'){const c=calcA(o);return v==='lean'?DG(c.read)+', 그림자 '+CM1(c.tip)+' cm':DG(c.read)+'로 읽혀요'}const c=calcB(o);return v==='aim'&&!ok?'빛이 안 보여요':DG(c.read)+'로 읽혀요'};

/* 학생이 적은 값 읽기 */
const numOf=k=>{const m=String(P()[k]||'').replace(',','.').match(/\d+(\.\d+)?/);return m?+m[0]:null};
/* 잰 값에 붙이는 한 줄: 결과를 정해 주지 않고 다시 살필 곳만 알려 줌 */
function recMsg(){const a=numOf('a1'),l=numOf('l1');if(!has('a1'))return'시각은 시와 분까지 적어요.';if(a==null)return'태양 고도는 숫자로 적어요.';if(a<=0||a>=90)return'태양 고도는 0°와 90° 사이예요. 눈금을 다시 읽어 봐요.';
 if(DB.cur==='A'&&l){const w=Math.atan2(STK,l)/RAD;if(Math.abs(w-a)>6)return'막대가 10 cm라면 각과 그림자 길이가 서로 맞지 않아요. 다시 재 봐요.';return'각과 그림자 길이가 서로 잘 맞아요.'}return'한 번 더 재서 같은 값이 나오는지 봐요.'}
function recMsg2(){const a=numOf('a1'),b=numOf('a2');if(a==null||b==null)return'기록표를 인쇄하면 여러 시각에 잰 값을 모을 수 있어요.';const d=Math.round(Math.abs(b-a)*10)/10;return d?'두 번 잰 값이 '+d+'° 달라요. 시각과 함께 견주어 봐요.':'두 번 잰 값이 같아요. 시각이 더 벌어지게 재 봐요.'}
const live=f=>'<p class="gg-msg ok" role="status"><span id="sgM">'+f()+'</span></p>';

/* 인쇄: 기록표 */
function recSheet(){const id=DB.cur,p=PO(id),R=[[p.t1,p.a1,p.l1],[p.t2,p.a2,p.l2]].filter(r=>r.some(q=>(q||'').trim())),B=id==='B',row=r=>'<tr>'+[0,1,2,3].map(i=>'<td>'+esc((r&&r[i])||'')+'</td>').join('')+'</tr>';
 const W={A:['우드록을 돌려 그림자를 자와 나란하게 해요.','각도기 중심을 그림자 끝에 맞추고 실을 팽팽하게 당겨요.','그림자와 실이 이루는 각과 그림자 길이를 읽어요.'],B:['우드록을 반듯하게 세워요.','빨대를 지난 빛이 종이판에 비칠 때까지 각도기를 돌려요.','우드록의 선이 가리키는 각을 읽어요. 그림자 길이는 막대를 따로 세워 재요.'],C:['평평한 곳에 측정기를 놓아요.','우리 모둠이 정한 방법으로 각을 읽어요.','같은 시각에 막대의 그림자 길이도 재요.']}[id];
 PR.out('<header><div><small>태양 고도 측정기</small><h1>태양 고도 기록표</h1></div><div class="pr-who"><b>모둠</b><u>'+esc(p.maker||'')+'</u></div></header><p class="sg-sun"><b>태양을 직접 보지 않아요.</b> 눈이 부시면 태양 빛을 가리는 모자를 써요.</p><div class="sg-how">'+FL.scene(id==='C'?{k:'use',d:'A'}:{k:'use',d:id},{bare:1,t:'재는 방법'})+'<ol>'+W.map(q=>'<li>'+q+'</li>').join('')+'</ol></div><p class="sg-ln"><span>날짜 <i></i></span><span>재는 곳 <i></i></span><span>막대 길이 <i class="s"></i> cm</span></p><table class="sg-t"><thead><tr><th>시각</th><th>태양 고도 (°)</th><th>그림자 길이 (cm)</th><th>알아 둘 점</th></tr></thead><tbody>'+R.map(row).join('')+row().repeat(8-R.length)+'</tbody></table><p class="sg-q"><b>알게 된 점</b></p>'+PR.lines(2)+'<p class="pr-src">날마다 같은 곳에서 같은 막대로 재면 값을 견주기 쉬워요. 이 기록표는 이 자료에서 만든 것이에요.</p><p class="pr-made">'+WORK.made+'</p>','pr-rec')}

/* 인쇄: 바닥판 본(실제 크기, 1 = 1 mm) */
function planSheet(){const B=DB.cur==='B',N=[];let b='';const tx=(x,y,t,o)=>{o=o||{};return'<text x="'+x+'" y="'+y+'" font-size="'+(o.s||4.2)+'" text-anchor="'+(o.a||'middle')+'" font-weight="'+(o.w||700)+'"'+(o.r?' transform="rotate('+o.r+' '+x+' '+y+')"':'')+(o.c?' class="'+o.c+'"':'')+'>'+t+'</text>'};
 if(!B){const X=60,Y=30;b+='<rect x="0" y="0" width="120" height="210" class="o"/><rect x="66" y="'+(Y-5)+'" width="30" height="160" class="d"/>'+tx(80,Y+76,'자를 붙이는 자리 (눈금 0을 굵은 선에 맞춰요)',{r:90})+'<path d="M24 '+Y+'H100" class="k"/>'+tx(103,Y+2,'0',{s:6,a:'start'})+'<circle cx="'+X+'" cy="'+(Y-5)+'" r="5" class="h"/><circle cx="'+X+'" cy="'+(Y-5)+'" r=".7" class="f"/>'+tx(X,Y-14,'막대 꽂는 자리')+'<path d="M'+X+' '+Y+'V203" class="g"/><path d="M'+(X-4)+' 196L'+X+' 203L'+(X+4)+' 196" class="g"/>'+Array.from({length:17},(q,i)=>'<path d="M'+X+' '+(Y+i*10)+'h'+(i%5?-4:-8)+'" class="t"/>'+(i&&i%5===0?tx(X-10,Y+i*10+1.8,i,{s:5,a:'end'}):'')).join('')+tx(X-24,Y+80,'그림자 선: 각도기 중심을 그림자 끝에 맞춰 이 선 위에 세워요',{r:90,c:'gt'})+tx(X-34,Y+80,'그림자가 이 선과 나란해질 때까지 우드록을 돌려요',{r:90,w:500});N.push('점선을 따라 오리거나, 우드록에 대고 자리만 표시해요.','막대는 우드록에 수직으로 세워요.','숫자는 막대에서 잰 거리(cm)예요.')}
 else{const C=70;b+='<rect x="0" y="0" width="140" height="140" class="o"/><path d="M4 70H136" class="k"/><circle cx="70" cy="70" r="1" class="f"/><circle cx="70" cy="70" r="4" class="h"/><path d="M20 70A50 50 0 0 0 120 70" class="d"/><path d="M20 70V60H120V70" class="d"/>'+tx(70,58,'각도기의 0 선 바깥쪽에 빨대와 종이판을 붙여요',{w:500})+tx(70,82,'장구핀 자리 · 각도기 중심',{s:4.2})+tx(70,100,'각도기 붙이는 자리',{c:'gt',s:5})+tx(70,106,'(반지름 5 cm일 때)',{w:500})+tx(12,75.5,'중간',{s:4})+tx(12,80.5,'높이 선',{s:4})+tx(70,134,'아래 (바닥에 닿는 쪽)',{s:4.6})+'<path d="M62 138H78" class="k"/>';N.push('점선을 따라 오려 우드록에 붙여요.','각도기는 장구핀으로만 고정해 돌아가게 해요.','우드록 뒤로 나온 장구핀은 작은 우드록 조각으로 막아요.')}
 const ch='<svg class="sg-ck" viewBox="0 0 54 12" style="width:54mm;height:12mm"><path d="M2 2V8M2 5H52M52 2V8'+[1,2,3,4].map(i=>'M'+(2+i*10)+' 3V7').join('')+'" class="t"/><text x="27" y="11.500" font-size="4" text-anchor="middle" font-weight="700">5 cm</text></svg>',w=B?140:120,h=B?140:210;
 PR.out('<header><div><small>'+(B?'빨대 측정기':'수수깡과 실 측정기')+'</small><h1>바닥판 본</h1></div><p>실제 크기예요. 인쇄할 때 배율을 100%로 해요.</p></header><div class="sg-pl'+(B?' b':'')+'"><svg viewBox="-.5 -.5 '+(w+1)+' '+(h+1)+'" style="width:'+(w+1)+'mm;height:'+(h+1)+'mm" role="img" aria-label="바닥판 본">'+b+'</svg><div class="sg-nt"><p><b>크기 확인</b><br>자를 대어 5 cm인지 먼저 재요.</p>'+ch+'<ol>'+N.map(q=>'<li>'+q+'</li>').join('')+'</ol><p class="sg-s">가위를 쓸 때 다치지 않게 조심해요.</p></div></div><p class="pr-src">크기와 자리는 이 자료에서 정한 것이에요.</p><p class="pr-made">'+WORK.made+'</p>','pr-plan')}
