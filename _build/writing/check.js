/* 글을 살펴보는 일(맞춤법은 보지 않음). 틀리게 알리지 않도록 확실한 것만 봄. parts: {op:'…',…} → [{k, t 제목, w 까닭}] */
(function(g){
function sents(t){return (t.replace(/\s+/g,' ').trim().match(/[^.!?]+[.!?]*["”’)]*/g)||[]).map(function(s){return s.trim()}).filter(function(s){return /[가-힣a-z0-9]/i.test(s)})}
var SOFT={'합니다':'높임말','해요':'높임말','한다':'예사말','해':'예사말'};
function tone(s,L){s=s.replace(/["”’).!?\s]+$/,'');return /(니다|니까|시다|십시오)$/.test(s)?'합니다':/(요|죠)$/.test(s)?'해요':/다$/.test(s)?'한다':L&&/(어|아|야|지|자|래|워|줘|해|봐|게|니)$/.test(s)?'해':''}
g.CHECK=function(P,D,kind,N){var out=[],all=[],add=function(k,t,w){out.push({k:k,t:t,w:w})};
 P.forEach(function(p){var raw=(D[p.k]||'').trim();if(!raw)return;
  if(!p.np&&!/[.!?]["”’)]*$/.test(raw))add(p.k,'문장 끝에 부호가 없어요','마침표나 물음표, 느낌표를 찍어요.');
  if(/[가-힣][.!?][가-힣]/.test(raw))add(p.k,'문장과 문장이 붙어 있어요','마침표 뒤에서 한 칸 띄어 써요.');
  if(/ {2,}/.test(D[p.k].trim()))add(p.k,'빈칸이 두 칸이에요','띄어쓰기는 한 칸이면 돼요.');
  sents(raw).forEach(function(s){all.push([p.k,s]);
   if(s.replace(/\s/g,'').length>45)add(p.k,'문장이 길어요','한숨에 읽기 어려우면 두 문장으로 나누어 봐요.');
   if(/^왜냐하면/.test(s)&&!/때문/.test(s))add(p.k,'‘왜냐하면’의 짝이 없어요','‘왜냐하면’은 ‘~기 때문입니다’와 짝을 이루어요.')})});
 var c={};all.forEach(function(a){var t=tone(a[1],kind==='heart');if(kind==='heart')t=SOFT[t];if(t)(c[t]=c[t]||[]).push(a[0])});
 var ks=Object.keys(c).sort(function(a,b){return c[b].length-c[a].length});
 if(ks.length>1)ks.slice(1).forEach(function(t){c[t].forEach(function(k){kind==='heart'?add(k,'말씨가 달라요','다른 문장은 '+ks[0]+'이에요. 받는 사람에게 알맞은 말씨 하나로 맞춰요.'):add(k,'끝맺는 말이 달라요','다른 문장은 ‘'+ks[0]+'’처럼 끝나요. 하나로 맞추면 읽기 편해요.')})});
 var f={};all.forEach(function(a){var m=/^(그리고|그래서|그런데|하지만|또|왜냐하면|나는|저는|반면에|따라서)(?=[\s,])/.exec(a[1]);if(m)(f[m[1]]=f[m[1]]||[]).push(a[0])});
 Object.keys(f).forEach(function(w){if(f[w].length>2)add(f[w][2],'‘'+w+'’'+(/(고|서|데|만|또)$/.test(w)&&w!=='왜냐하면'?'로':'으로')+' 시작하는 문장이 많아요','빼도 뜻이 통하면 빼 봐요.')});
 var seen={};all.forEach(function(a){var s=a[1].replace(/[\s.!?]/g,'');if(seen[s])add(a[0],'똑같은 문장이 두 번 나와요','다른 말로 바꾸어 써 봐요.');seen[s]=1});
 if(kind==='report'){['d1','r2'].forEach(function(k){var m=/(예쁘|예뻤|예쁜|귀엽|귀여|신기|멋있|멋지|멋졌|재미있)/.exec(D[k]||'');if(m)add(k,'본 것이 아니라 느낌이에요','색, 모양, 길이, 개수처럼 본 것으로 바꾸어 봐요.')});
  var O=['r1','d1','r2'].map(function(k){return D[k]||''}).join(' ');if(O.trim()&&!/\d|(하나|둘|셋|넷)|(한|두|세|네|다섯|여섯|일곱|여덟|아홉|열|몇) ?(개|마리|번|장|시|분|초|칸|배|송이|줄|뼘)|(하루|이틀|사흘|나흘|닷새)/.test(O))add('d1','수가 하나도 없어요','길이, 개수, 시각 가운데 하나를 수로 나타내면 더 정확해요.')}
 if(kind==='pro'&&(D.d1||'').trim()&&!/면 좋|시다|세요|십시오|제안|건의|어떨까|바랍|부탁|주시|자고/.test(D.d1))add('d1','제안하는 말인지 다시 읽어 봐요','‘~면 좋겠습니다’나 ‘~자고 제안합니다’로 맺으면 또렷해요.');
 /* 조사: 글에 쓴 'N명'이 표의 수, 몇 개를 더한 수, 둘의 차 가운데 하나인지 */
 if(kind==='sur'&&N&&N.length){var ok={},sum=0;N.forEach(function(a){sum+=a;N.forEach(function(b){ok[Math.abs(a-b)]=1})});for(var m=1;m<1<<N.length;m++){var z=0;N.forEach(function(a,i){if(m>>i&1)z+=a});ok[z]=1}
  ['d1','r2','d2'].forEach(function(k){(((D[k]||'').match(/\d+(?=\s*명)/g))||[]).some(function(x){if(!ok[+x]){add(k,'‘'+x+'명’이 표와 맞는지 봐요','표의 수를 더하거나 빼도 나오지 않는 수예요. 다시 세어 봐요.');return true}})});
  if(!/\d/.test(D.d1||'')&&(D.d1||'').trim())add('d1','몇 명인지 수가 없어요','표를 보고 사람 수를 넣으면 더 정확해요.');
  var q=/(\d+)\s*명/.exec(D.r1||'');if(q&&+q[1]!==sum)add('r1','표의 합계는 '+sum+'명이에요','글에는 '+q[1]+'명이라고 썼어요. 대답하지 않은 친구가 있었는지, 잘못 세었는지 봐요.')}
 if(kind==='arg'||kind==='deb'){(kind==='arg'?['d1','d2']:['d1']).forEach(function(k){if((D[k]||'').trim()&&!/따르면|의하면|말씀|말했|밝혔|나와 있|실려|실린|조사|설문|기사|책|누리집|보도|발표|통계|자료|「/.test(D[k]))add(k,'어디에서 온 자료인지 드러나지 않아요','‘~에 따르면’처럼 출처를 글 속에 밝혀요.')});
  if((D.cl||'').trim()&&!/야 |야만|시다|자[.!]|필요|좋겠|바람직|반대|찬성|안 됩니다|안 된다|안 돼|옳|주장/.test(D.cl))add('cl','주장인지 다시 읽어 봐요','‘~해야 합니다’처럼 맺으면 또렷해요.');
  ['cl','r1','r2','an','end'].forEach(function(k){if(/것 같|아마|인 듯/.test(D[k]||''))add(k,'자신 없어 보이는 말이 있어요','‘~인 것 같다’, ‘아마’를 빼면 주장에 힘이 생겨요.')})}
 if(kind==='cmp'&&N&&(D.op||'').trim())N.forEach(function(w){w=w.trim();if(w&&D.op.replace(/\s/g,'').indexOf(w.replace(/\s/g,''))<0)add('op','처음에 이름이 빠졌어요: '+w,'무엇과 무엇을 견주는 글인지 처음에 알려 줘요.')});
 if(kind==='exp'||kind==='me')['d1','d2','end'].forEach(function(k){var v=(D[k]||'').replace(/\s/g,'');if(v&&v.length<=14&&/재미있|재밌|좋았|신기|즐거|멋있|멋졌/.test(v))add(k,'왜 그런 느낌이 들었나요?','무엇이 그런 마음을 들게 했는지 한마디 더 써 봐요.')});
 if(kind==='deb'&&(D.ob||'').trim()&&!/반대|걱정|생각|물론|의견|주장|말하|우려|다고|라고|지적/.test(D.ob))add('ob','누구의 생각인지 드러나지 않아요','‘~라고 생각하는 사람도 있습니다’처럼 상대의 생각임을 밝혀요.');
 if(kind==='med')P.forEach(function(p,i){var v=(D[p.k]||'').replace(/\s/g,'').length;if(v>(i?32:16))add(p.k,i?'카드에 담기에 글이 많아요':'제목이 길어요',i?'그림으로 보여 줄 수 있는 말은 빼 봐요.':'열다섯 글자쯤으로 줄이면 눈에 더 잘 들어와요.')});
 return out};
/* 원고지 칸 나누기: 문단 첫 칸 비우기, 줄 첫 칸에는 빈칸을 두지 않기, 부호가 줄 첫 칸에 오면 앞줄 끝 칸에 함께, 마침표·쉼표 뒤에는 칸을 비우지 않기, 숫자는 두 개씩 */
g.CELLS=function(text,n){var rows=[],row=[''],T=text.replace(/\s+/g,' ').trim(),i=0;
 while(i<T.length){var c=T[i];
  if(c===' '){i++;if(row.length===0||row.length>=n||/[.,]$/.test(row[row.length-1]))continue;row.push('');continue}
  if(/[0-9]/.test(c)&&/[0-9]/.test(T[i+1]||''))c+=T[i+1];
  if(/[.,!?”’]/.test(c)&&row.length>=n){row[n-1]+=c;i++;continue}
  if(row.length>=n){rows.push(row);row=[]}
  row.push(c);i+=c.length}
 if(row.length)rows.push(row);return rows};
})(typeof window==='undefined'?global:window);
