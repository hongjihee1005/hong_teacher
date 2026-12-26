/* 사회 차시 화면(도입·자료 탐구·활동 1·활동 2·정리). build.py가 tpl.html의 @ACT@ 자리에 넣음. 클래스 앞글자 sx- */
const X=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pic=(k,c='')=>k&&PH[k]?`<img class="${c}" src="${PH[k].data}" alt="${X(PH[k].name)}">`:'';
const cr=k=>PH[k]&&PH[k].lic?`${PH[k].title} / ${PH[k].artist} / ${PH[k].lic} / 위키미디어 공용`:'';   // 사진 출처
{const p=Object.values(PH).filter(x=>x.lic);if(p.length&&$('phc'))$('phc').textContent='사진 출처(위키미디어 공용): '+p.map(x=>`${x.name}(${x.title} / ${x.artist} / ${x.lic})`).join(' · ')}
const face=(o,c='')=>o.p&&PH[o.p]?pic(o.p,c):o.big?`<div class="sx-big ${c}">${o.big}</div>`:`<div class="sx-emo ${c}">${o.e||''}</div>`;
const put=(ask,h)=>{$('body').innerHTML=`<p class="hd">${ask}</p><div class="sx"><div class="sx-z">${h}</div></div>`;fit()};
/* 큰 화면에서 내용이 짧으면 무대에 맞게 키움(풀이가 나올 자리는 남겨 둠) */
let fitT=0;function fit(){const b=$('body'),z=b.querySelector('.sx-z');if(!z)return;z.style.zoom='';if(innerWidth<=900)return;const c=getComputedStyle(b),H=b.clientHeight-parseFloat(c.paddingTop)-parseFloat(c.paddingBottom)-($('sxR')&&!$('sxN')?118:8);
  for(let k=1.32;k>1.01;k-=.04){z.style.zoom=k;if(z.getBoundingClientRect().height/(b.getBoundingClientRect().height/b.offsetHeight||1)<=H)return}z.style.zoom=''}
/* 풀이가 나온 뒤 조금 넘치면 그만큼만 줄임 */
function snug(){const b=$('body'),z=b.querySelector('.sx-z');if(!z||innerWidth<=900)return;let k=+z.style.zoom||1;while(b.scrollHeight>b.clientHeight+1&&k>.72){k-=.02;z.style.zoom=k}}
addEventListener('resize',()=>{clearTimeout(fitT);fitT=setTimeout(()=>{if(!$('sxN'))fit()},160)});
const all=(q,f)=>$('body').querySelectorAll(q).forEach(f);
/* 답을 한 뒤: 화면을 가리지 않고 활동 아래에 풀이와 '이어서'가 나옴 */
function done(o,go){const d=$('sxR');d.className='sx-res '+(o.ok===true?'ok':o.ok===false?'no':'');
  d.innerHTML=`<div><b>${o.t}</b>${o.w?`<p>${o.w}</p>`:''}${o.talk?`<p class="sx-talk"><i>함께 생각해요</i>${o.talk}</p>`:''}</div><button class="sx-go" id="sxN">${o.go||'이어서'}</button>`;
  if(o.ok===true)teamAdd(1);if(o.ok!=null)beep(o.ok?'ok':'no');if(stage===3||stage===4)teamChips($('score'));
  $('sxN').onclick=()=>{if(o.ok!=null){teamNext();if(stage===3||stage===4){teamChips($('score'));$('turnLine').textContent=teamTurn()}}go()};$('sxN').focus({preventScroll:true});snug();[120,400,900].forEach(t=>setTimeout(()=>$('sxN')&&snug(),t));d.scrollIntoView({block:'nearest'});}
const RES='<div id="sxR"></div>';

function intro(){let seen=0;
  put(C.intro.hd,`<div class="sx-in" style="--n:${C.intro.cards.length}">${C.intro.cards.map(r=>`<button class="sx-ic" style="--c:${r.c}" aria-expanded="false"><span class="im">${face(r)}<i>＋</i></span><b>${r.t}</b><span class="d">${r.d}</span></button>`).join('')}</div>
   <p class="sx-q" id="sxQ">${C.intro.q}</p>`);
  all('.sx-ic',c=>c.onclick=()=>{const o=c.classList.toggle('on');c.setAttribute('aria-expanded',o);beep('tick');if(o&&++seen>=C.intro.cards.length)$('sxQ').classList.add('on')});}

/* 자료 탐구: 자료를 한 장씩 크게. 아래 작은 그림으로 옮겨 가고, 이야기할 물음은 하나씩 */
function explore(){const E=C.explore,cs=E.cards;let i=0,q=0;
  put(E.hd,`<div class="sx-ex"><div class="sx-pv"></div><div class="sx-tx"></div></div>
   <div class="sx-ft">${cs.length>1?`<div class="sx-th" role="tablist">${cs.map((c,k)=>`<button role="tab" data-i="${k}" style="--c:${c.c}">${face(c)}<span>${k+1}</span></button>`).join('')}</div>`:''}
   <div class="sx-ask"><p id="sxQt"></p><button id="sxQn"></button></div></div>`);
  const b=$('body'),draw=()=>{const c=cs[i];b.querySelector('.sx-pv').innerHTML=c.p&&PH[c.p]?`<button class="sx-zm" aria-label="그림 크게 보기">${pic(c.p)}</button>`:face(c);
    b.querySelector('.sx-tx').innerHTML=`<b style="--c:${c.c}">${c.t}</b><p>${c.d}</p>${c.s?`<small>${c.s}</small>`:''}<button class="sx-how">이렇게 해 봐요 · ${E.method.n}</button>`;
    all('.sx-th button',x=>x.setAttribute('aria-selected',+x.dataset.i===i));
    const z=b.querySelector('.sx-zm');if(z)z.onclick=()=>{$('bvI').src=PH[c.p].data;$('bvT').textContent=PH[c.p].name;$('bvS').textContent=cr(c.p);$('bvS').style.display='';$('bv').classList.add('on')};
    b.querySelector('.sx-how').onclick=how;};
  const ask=()=>{$('sxQt').textContent=E.qs[q];$('sxQn').textContent=E.qs.length>1?`물음 ${q+1} / ${E.qs.length}  다른 물음`:'';$('sxQn').hidden=E.qs.length<2;};
  const how=()=>{const m=E.method;$('lkB').innerHTML=`<div style="text-align:left"><b style="font-family:var(--display);font-size:1.2em">${m.n}</b><p style="color:var(--soft)">${m.type} · ${m.time} · 준비물: ${m.need}</p><p>${m.goal}</p>${m.steps.map(x=>`<div class="lkrow" style="cursor:default">${x}</div>`).join('')}<p style="margin-top:10px">${m.tip}</p></div>`;openO('lk');};
  all('.sx-th button',x=>x.onclick=()=>{i=+x.dataset.i;draw();beep('tick')});$('sxQn').onclick=()=>{q=(q+1)%E.qs.length;ask();beep('tick')};draw();ask();}

/* 활동 1·2는 활동을 차례로 이어 감. 활동 1은 보통 '나누어 담기' */
function act1(){if(C.act1.problems)return run(C.act1.problems,'a1',C.act1.ask,()=>{stage=4;render()});sortAct();}
function act2(){run(C.act2.problems,'a2',C.act2.ask,()=>{stage=5;render()});}
const KIND={};
function run(list,key,ask,end){const p=list[S[key]],go=()=>{if(S[key]+1<list.length){S[key]++;render()}else end()};
  const head=`<div class="sx-hd" style="--c:${p.c}">${p.ph?pic(p.ph):p.e?`<span class="e">${p.e}</span>`:''}<div><b>${p.t}</b><p>${p.p}</p></div>${list.length>1?`<i>${S[key]+1} / ${list.length}</i>`:''}</div>`;
  KIND[p.w?'write':p.kind||'pick'](p,p.ask||ask,head,go,S[key]);}

function sortAct(){const A=C.act1,D=A.deck,it=D[S.a1];
  put(A.ask,`<div class="sx-card">${face(it,'pc')}<p>${it.x}</p><i>${S.a1+1} / ${D.length}</i></div>
   <div class="sx-bins" style="--n:${A.bins.length}">${A.bins.map(b=>`<button class="bin" data-k="${b.k}" style="--cc:${b.c}"><span class="h"><span class="e">${b.e}</span><span class="n">${b.n}</span></span><span class="put">${D.slice(0,S.a1).filter(x=>x.k===b.k).map(x=>face(x,'mini')).join('')}</span></button>`).join('')}</div>${RES}`);
  all('.bin',b=>b.onclick=()=>{const ok=b.dataset.k===it.k,n=A.bins.find(x=>x.k===it.k);
    all('.bin',x=>{x.disabled=true;if(x.dataset.k===it.k){x.classList.add('lit');x.querySelector('.put').insertAdjacentHTML('beforeend',face(it,'mini in'))}else if(x===b)x.classList.add('miss')});
    done({ok,t:ok?'맞아요!':`알맞은 곳: ${n.n}`,w:it.w,go:S.a1+1<D.length?'이어서':'활동 2로'},()=>{if(S.a1+1<D.length){S.a1++;render()}else{stage=4;render()}});});}

KIND.pick=(p,ask,head,go)=>{const O=p.options||C.act2.options;S.sel=new Set();
  put(ask+(p.one?'':' (모두 골라요)'),`${head}<div class="sx-ways" style="--n:${O.length===4?2:3}">${shuffle(O).map(o=>`<button class="way" data-k="${o.k}" aria-pressed="false"><span>${o.e}</span><b>${o.n}</b></button>`).join('')}</div>${RES}<div class="sx-act"><button class="sx-go" id="chk" disabled>확인하기</button></div>`);
  all('.way',b=>b.onclick=()=>{const k=b.dataset.k;if(p.one){S.sel.clear();all('.way',x=>x.setAttribute('aria-pressed','false'))}
    if(S.sel.has(k)){S.sel.delete(k);b.setAttribute('aria-pressed','false')}else{S.sel.add(k);b.setAttribute('aria-pressed','true')}$('chk').disabled=!S.sel.size;beep('tick')});
  $('chk').onclick=()=>{const ok=p.a.length===S.sel.size&&p.a.every(k=>S.sel.has(k)),hit=p.a.filter(k=>S.sel.has(k)).length;
    all('.way',b=>{b.disabled=true;if(p.a.includes(b.dataset.k))b.classList.add('right');else if(S.sel.has(b.dataset.k))b.classList.add('miss')});$('chk').parentNode.remove();
    done({ok,t:ok?(p.one?'맞아요!':'모두 찾았어요!'):p.one?'초록색으로 표시한 것이 답이에요':`${p.a.length}개 가운데 ${hit}개를 찾았어요`,w:p.why,talk:p.talk},go);};};

/* 자리에 놓기: 차례(order)·짝(match)·빈칸(fill)·연표(line). 카드를 누르면 지금 자리에 놓이고, 놓은 것을 누르면 돌아옴 */
function slots(p,ask,head,go,view,ans,extra){const T=shuffle([...ans,...(extra||[])]),V=ans.map(()=>-1);let cur=0,tries=0;
  put(ask,`${head}<div class="sx-sl"></div><div class="sx-tray"></div>${RES}<div class="sx-act"><button class="sx-go" id="chk">확인하기</button></div>`);const b=$('body');
  const cell=i=>`<button class="sx-slot${V[i]<0?'':' f'}${i===cur?' cur':''}" data-i="${i}">${V[i]<0?'':T[V[i]]}</button>`;
  const draw=()=>{b.querySelector('.sx-sl').innerHTML=view(cell);b.querySelector('.sx-tray').innerHTML=T.map((t,k)=>V.includes(k)?'':`<button class="sx-tk" data-k="${k}">${t}</button>`).join('');$('chk').disabled=V.includes(-1);
    all('.sx-tk',x=>x.onclick=()=>{V[cur]=+x.dataset.k;const n=V.indexOf(-1);cur=n<0?-1:n;beep('tick');draw()});
    all('.sx-slot',x=>x.onclick=()=>{const i=+x.dataset.i;V[i]=-1;cur=i;beep('tick');draw()});};
  $('chk').onclick=()=>{tries++;const bad=ans.map((a,i)=>T[V[i]]===a?-1:i).filter(i=>i>=0);
    const end=ok=>{ans.forEach((a,i)=>V[i]=T.findIndex((t,k)=>t===a&&!V.slice(0,i).includes(k)));cur=-1;draw();all('.sx-slot',x=>{x.disabled=true;x.classList.add(bad.includes(+x.dataset.i)?'fix':'right')});b.querySelector('.sx-tray').remove();$('chk').parentNode.remove();
      done({ok,t:ok?(tries>1?'고쳐서 다 맞혔어요!':'다 맞아요!'):'바른 자리를 확인해요',w:p.why,talk:p.talk},go)};
    if(!bad.length)return end(true);if(tries>1)return end(false);
    beep('no');bad.forEach(i=>V[i]=-1);cur=bad[0];draw();$('sxR').className='sx-res no';$('sxR').innerHTML=`<div><b>${bad.length}곳을 다시 놓아 봐요</b></div>`;};
  draw();}
KIND.order=(p,a,h,go)=>slots(p,a,h,go,c=>`<ol class="sx-or" style="--n:${p.items.length}">${p.items.map((_,i)=>`<li><i>${i+1}</i>${c(i)}</li>`).join('')}</ol>`,p.items);
KIND.line=(p,a,h,go)=>slots(p,a,h,go,c=>`<ol class="sx-or tl" style="--n:${p.rows.length}">${p.rows.map((r,i)=>`<li><i>${r[0]}</i>${c(i)}</li>`).join('')}</ol>`,p.rows.map(r=>r[1]),p.extra);
KIND.match=(p,a,h,go)=>slots(p,a,h,go,c=>`<div class="sx-mt" style="--n:${p.rows.length>3?2:1}">${p.rows.map((r,i)=>`<div>${r[2]?pic(r[2]):''}<span>${r[0]}</span>${c(i)}</div>`).join('')}</div>`,p.rows.map(r=>r[1]),p.extra);
KIND.fill=(p,a,h,go)=>{let n=0;slots(p,a,h,go,c=>{n=0;return `<div class="sx-fl">${p.lines.map(l=>`<p>${l.replace(/\{[^}]+\}/g,()=>c(n++))}</p>`).join('')}</div>`},p.lines.join(' ').match(/\{[^}]+\}/g).map(x=>x.slice(1,-1)),p.extra);};

/* 그림에서 찾기. 자리는 장면 좌표(480×270) */
KIND.spot=(p,ask,head,go)=>{const F=new Set();let miss=0;
  put(ask,`${head}<div class="sx-sp"><div class="sx-sc">${pic(p.sc)}</div><ol>${p.hot.map((_,i)=>`<li data-i="${i}"><span>?</span></li>`).join('')}</ol></div>${RES}<div class="sx-act"><button class="sx-lt" id="sxH">어디일까?</button></div>`);
  const sc=$('body').querySelector('.sx-sc'),mark=(i,c)=>{const h=p.hot[i],d=document.createElement('u');d.className=c;d.style.cssText=`left:${h[0]/4.8}%;top:${h[1]/2.7}%;width:${h[2]/2.4}%`;sc.appendChild(d);return d};
  const hit=i=>{F.add(i);mark(i,'on').textContent=F.size;const l=$('body').querySelector(`li[data-i="${F.size-1}"]`);l.className='on';l.innerHTML=`<b>${p.hot[i][3]}</b><span>${p.hot[i][4]}</span>`;beep('ok');
    if(F.size===p.hot.length){$('sxH').parentNode.remove();done({ok:true,t:`${p.hot.length}곳을 모두 찾았어요!`,w:p.why,talk:p.talk},go)}};
  sc.onclick=e=>{const r=sc.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*480,y=(e.clientY-r.top)/r.height*270;let b=-1,m=1e9;p.hot.forEach((h,i)=>{const d=Math.hypot(x-h[0],y-h[1]);if(!F.has(i)&&d<Math.max(h[2],26)&&d<m){m=d;b=i}});
    if(b>=0)return hit(b);if(F.size<p.hot.length){const u=document.createElement('u');u.className='no';u.style.cssText=`left:${x/4.8}%;top:${y/2.7}%;width:9%`;sc.appendChild(u);setTimeout(()=>u.remove(),500);beep('tick');if(++miss===4)$('sxH').click()}};
  $('sxH').onclick=()=>{const i=p.hot.findIndex((_,i)=>!F.has(i));if(i<0)return;const u=mark(i,'hint');setTimeout(()=>u.remove(),1600)};};

/* 그래프 읽기: 막대를 눌러 답함 */
KIND.chart=(p,ask,head,go)=>{let q=0,good=0;const mx=Math.max(...p.rows.map(r=>r[1]));
  put(ask,`${head}<div class="sx-ch"><p class="u">단위: ${p.unit}</p><div class="g" style="--n:${p.rows.length}">${p.rows.map((r,i)=>`<button data-i="${i}"><div class="a"><em>${r[1].toLocaleString()}</em><i style="height:calc((100% - 30px)*${(r[1]/mx).toFixed(4)})"></i></div><span>${r[0]}</span></button>`).join('')}</div>${p.src?`<small>${p.src}</small>`:''}</div><p class="sx-cq" id="sxC"></p>${RES}`);
  const show=()=>{$('sxC').textContent=`${p.qs.length>1?(q+1)+'. ':''}${p.qs[q][0]}`;$('sxR').className='';$('sxR').innerHTML='';all('.sx-ch button',b=>{b.disabled=false;b.className=''})};
  all('.sx-ch button',b=>b.onclick=()=>{const [,a,w]=p.qs[q],ok=+b.dataset.i===a;if(ok)good++;all('.sx-ch button',x=>{x.disabled=true;if(+x.dataset.i===a)x.className='right';else if(x===b)x.className='miss'});
    const last=q+1===p.qs.length;done({ok,t:ok?'맞아요!':`답은 ‘${p.rows[a][0]}’`,w,talk:last?p.talk:''},()=>{if(last)go();else{q++;show();}})});show();};

/* 기준으로 견주기: 별을 눌러 점수를 주고 합을 견줌. 정해진 답은 없음 */
KIND.weigh=(p,ask,head,go)=>{const V=p.opts.map(()=>p.crit.map(()=>0));
  put(ask,`${head}<table class="sx-wt"><tr><th></th>${p.crit.map(c=>`<th>${c}</th>`).join('')}<th>모두</th></tr>${p.opts.map((o,i)=>`<tr data-i="${i}"><th>${o}</th>${p.crit.map((c,j)=>`<td data-t="${c}"><span role="group" aria-label="${c}">${[1,2,3].map(n=>`<button data-j="${j}" data-n="${n}" aria-label="${n}점">★</button>`).join('')}</span></td>`).join('')}<td class="s">0</td></tr>`).join('')}</table>${RES}<div class="sx-act"><button class="sx-go" id="chk" disabled>가장 점수가 높은 것 보기</button></div>`);
  all('.sx-wt tr[data-i]',r=>r.querySelectorAll('button').forEach(b=>b.onclick=()=>{const i=+r.dataset.i,j=+b.dataset.j;V[i][j]=+b.dataset.n;r.querySelectorAll(`[data-j="${j}"]`).forEach(x=>x.classList.toggle('on',+x.dataset.n<=V[i][j]));r.querySelector('.s').textContent=V[i].reduce((a,b)=>a+b);$('chk').disabled=V.some(v=>v.includes(0));beep('tick')}));
  $('chk').onclick=()=>{const t=V.map(v=>v.reduce((a,b)=>a+b)),m=Math.max(...t),w=t.map((x,i)=>x===m?i:-1).filter(i=>i>=0);all('.sx-wt tr[data-i]',r=>r.classList.toggle('win',w.includes(+r.dataset.i)));$('chk').parentNode.remove();beep('win');
    done({t:w.length>1?'점수가 같은 것이 있어요':`우리가 고른 것: ${p.opts[w[0]]}`,w:w.length>1?'무엇을 더 중요하게 볼지 이야기해서 정해요.':p.why||'점수가 다르게 나온 모둠은 까닭을 들어 봐요.',talk:p.talk},go)};};

/* 생각 모으기: 손 든 수를 세고, 이야기를 나눈 뒤 다시 셈 */
KIND.poll=(p,ask,head,go)=>{let r=0;const V=[p.opts.map(()=>0),p.opts.map(()=>0)];put(ask,`${head}<div class="sx-po" style="--n:${p.opts.length}"></div>${RES}<div class="sx-act"><button class="sx-go" id="chk" disabled></button></div>`);
  const draw=()=>{const m=Math.max(1,...V.flat());$('body').querySelector('.sx-po').innerHTML=p.opts.map((o,i)=>`<div><b>${o}</b><div class="bars">${V.slice(0,r+1).map((v,k)=>`<span class="${k<r?'old':''}"><em>${v[i]}</em><i style="height:${v[i]/m*100}%"></i><small>${r?(k?'이야기한 뒤':'처음'):''}</small></span>`).join('')}</div><p><button data-i="${i}" data-d="-1" aria-label="${o} 한 명 빼기">−</button><button data-i="${i}" data-d="1" aria-label="${o} 한 명 더하기">＋</button></p></div>`).join('');
    $('chk').disabled=!V[r].some(x=>x);$('chk').textContent=r?'달라진 점 보기':'까닭을 이야기했어요';all('.sx-po button',b=>b.onclick=()=>{const i=+b.dataset.i;V[r][i]=Math.max(0,V[r][i]+ +b.dataset.d);beep('tick');draw()})};
  $('chk').onclick=()=>{if(!r){r=1;$('sxR').className='sx-res';$('sxR').innerHTML=`<div><b>${p.mid||'친구의 까닭을 들었어요. 다시 한번 손을 들어 봐요.'}</b></div>`;return draw()}
    all('.sx-po button',b=>b.disabled=true);$('chk').parentNode.remove();const ch=p.opts.some((_,i)=>V[0][i]!==V[1][i]);done({t:ch?'이야기를 나누고 생각이 달라졌어요':'이야기를 나눈 뒤에도 생각이 같았어요',w:p.why,talk:p.talk},go)};draw();};

/* 이야기 따라 고르기: 고른 것마다 일어나는 일이 다름 */
KIND.tale=(p,ask,head,go)=>{let i=0;const log=[];put(ask,`${head}<div class="sx-tl"></div>${RES}`);const T=$('body').querySelector('.sx-tl');
  const draw=()=>{const s=p.steps[i];$('sxR').className='';$('sxR').innerHTML='';T.innerHTML=`<div class="now">${s.p?pic(s.p):''}<p>${s.x}</p></div><div class="op">${s.o.map((o,k)=>`<button data-k="${k}">${o[0]}</button>`).join('')}</div>`;
    T.querySelectorAll('.op button').forEach(b=>b.onclick=()=>{const o=s.o[+b.dataset.k];log.push(o[0]);T.querySelectorAll('.op button').forEach(x=>{x.disabled=true;x.classList.toggle('on',x===b)});beep('tick');
      const last=i+1===p.steps.length;done({t:o[1],w:last?p.why:'',talk:last?p.talk:''},()=>{if(last)go();else{i++;draw()}})})};draw();};

/* 가려진 그림 맞히기: 실마리를 들을 때마다 그림이 조금씩 열림 */
KIND.clue=(p,ask,head,go)=>{let n=0;const ti=shuffle([...Array(12).keys()]),per=Math.floor(12/(p.clues.length+1));
  put(ask,`${head}<div class="sx-cl"><div class="im">${pic(p.sc)}<div class="cv">${ti.map(()=>'<i></i>').join('')}</div></div><div><ol></ol><button class="sx-lt" id="sxH"></button></div></div><div class="sx-op" style="--n:${p.o.length}">${shuffle(p.o).map(o=>`<button>${o}</button>`).join('')}</div>${RES}`);
  const cv=$('body').querySelectorAll('.cv i'),ol=$('body').querySelector('.sx-cl ol'),next=()=>{ol.insertAdjacentHTML('beforeend',`<li>${p.clues[n]}</li>`);ti.slice(n*per,(n+1)*per).forEach(k=>cv[k].classList.add('off'));n++;$('sxH').textContent='실마리 더 보기';$('sxH').hidden=n>=p.clues.length};
  $('sxH').onclick=()=>{next();beep('tick')};next();
  all('.sx-op button',b=>b.onclick=()=>{if(b.textContent!==p.o[0]){b.disabled=true;b.className='miss';beep('no');if(n<p.clues.length)next();else if($('body').querySelectorAll('.sx-op .miss').length>1)fin(false);return}fin(true)});
  const fin=ok=>{cv.forEach(c=>c.classList.add('off'));$('sxH').hidden=true;all('.sx-op button',x=>{x.disabled=true;if(x.textContent===p.o[0])x.className='right'});done({ok,t:ok?`맞아요! ${n}번째 실마리에서 찾았어요`:`답은 ‘${p.o[0]}’`,w:p.why,talk:p.talk},go)};};

/* 직접 쓰는 칸: 쓴 글은 이 기기에만 남고, 활동지로 인쇄할 수 있음 */
KIND.write=(p,ask,head,go,no)=>{const K='hj-soc4:'+C.sub+':'+p.t;let v={};try{v=JSON.parse(localStorage.getItem(K)||localStorage.getItem('hj-soc4:'+C.sub+':'+no)||'{}')}catch(e){}
  put(ask,`${head}<div class="sx-wr" style="--n:${p.w.length>4?3:p.w.length>1?2:1}">${p.w.map(([n,h],i)=>`<label><b>${n}</b><textarea data-i="${i}" rows="${p.w.length>4?2:3}" placeholder="${X(h)}">${X(v[i])}</textarea></label>`).join('')}</div>${RES}<div class="sx-act"><button class="sx-lt" id="wrP">활동지 인쇄</button><button class="sx-go" id="chk2">다 썼어요</button></div>`);
  all('textarea',t=>t.oninput=()=>{v[t.dataset.i]=t.value;try{localStorage.setItem(K,JSON.stringify(v))}catch(e){}});
  $('wrP').onclick=()=>{let d=$('wsp');if(!d){d=document.createElement('div');d.id='wsp';document.body.appendChild(d)}
    d.innerHTML=`<div class="wh"><span>${C.sub}</span><span><i></i>학년<i></i>반 이름<i class="l"></i></span></div><h2>${p.t}</h2><p>${p.p}</p>${p.w.map(([n,h],i)=>`<section><b>${n}</b><small>${h}</small><div>${X(v[i])}</div></section>`).join('')}<footer>만든 사람: 초등교사 홍지희</footer>`;
    document.body.classList.add('soc-print');addEventListener('afterprint',()=>document.body.classList.remove('soc-print'),{once:true});print();};
  $('chk2').onclick=()=>{$('chk2').remove();done({t:p.dt||'잘 정리했어요!',w:p.dw||'',talk:p.talk},go);beep('ok')};};

function wrap(){S.q=0;S.qs=0;
  put('오늘 배운 내용을 정리해 볼까요?',`<div class="sx-sum">${C.summary.map(b=>`<section style="--c:${b.c}"><b>${b.t}</b><ul>${b.items.map(i=>`<li>${i}</li>`).join('')}</ul></section>`).join('')}</div><div class="sx-act"><button class="sx-go" id="toQuiz">확인 문제 풀기</button></div>`);$('toQuiz').onclick=quiz;}
function quiz(){const q=C.quiz[S.q],ord=shuffle(q.o.map((_,i)=>i));
  put(`확인 문제 ${S.q+1} / ${C.quiz.length}`,`<p class="sx-qz">${q.q}</p><div class="sx-op qz">${ord.map((o,n)=>`<button class="opt2" data-o="${o}"><i>${n+1}</i><span>${q.o[o]}</span></button>`).join('')}</div>${RES}`);
  all('.opt2',b=>b.onclick=()=>{const ok=+b.dataset.o===q.a;if(ok)S.qs++;all('.opt2',x=>{x.disabled=true;if(+x.dataset.o===q.a)x.classList.add('right')});if(!ok)b.classList.add('miss');beep(ok?'ok':'no');
    const l=S.q+1<C.quiz.length;done({t:ok?'맞아요!':'초록색으로 표시한 것이 답이에요',w:q.w,go:l?'이어서':'마무리하기'},()=>{if(l){S.q++;quiz()}else final()});$('sxR').classList.add(ok?'ok':'no');});}
function final(){beep('win');put('오늘의 정리',`<ol class="sx-fin">${C.final.lines.map(t=>`<li>${t}</li>`).join('')}</ol><p class="sx-end">확인 문제 ${C.quiz.length}문제 가운데 ${S.qs}문제를 맞혔어요. ${teamWinnerText()}</p>${usesTeams()?`<div class="scores" style="justify-content:center">${teamPodium()}</div>`:''}`);}
