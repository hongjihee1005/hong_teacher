/* 인터넷 주소 줄이기: 무료 서비스 is.gd(https://is.gd)에 긴 주소를 보내 짧은 주소를 받음.
   원하는 이름(5~30자, 영어·숫자·밑줄)을 쓰면 is.gd/그이름. 만든 주소는 이 기기에만 기록(localStorage hj-shorturl-v1, 최근 30개). */
(function(){const K='hj-shorturl-v1',H=store(K)||[];
 const u=$('#sU'),n=$('#sN'),m=$('#sMsg'),out=$('#sOut');let busy=false;
 const msg=(t,c)=>{m.textContent=t;m.className='lt-msg'+(c?' '+c:'')};
 function list(){const L=$('#sHist');if(!H.length){L.innerHTML='<li class="lt-msg">아직 만든 주소가 없어요.</li>';return}
  L.innerHTML=H.map((x,i)=>`<li><a class="s" href="${esc(x.s)}" target="_blank" rel="noopener">${esc(x.s.replace(/^https?:\/\//,''))}</a><span class="l" title="${esc(x.u)}">${esc(x.u)}</span><button type="button" data-c="${i}">복사</button><button type="button" data-q="${i}">QR</button><button type="button" data-d="${i}" aria-label="기록에서 지우기">✕</button></li>`).join('');
  L.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>copyText(H[b.dataset.c].s,b));
  L.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>show(H[b.dataset.q]));
  L.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{H.splice(+b.dataset.d,1);store(K,H);list()})}
 function show(x){const svg=qrSvg(x.s);out.innerHTML=`<div class="lt-res"><a href="${esc(x.s)}" target="_blank" rel="noopener">${esc(x.s.replace(/^https?:\/\//,''))}</a>
  <button class="lt-btn go" type="button" id="sCp">📋 복사</button><button class="lt-btn" type="button" id="sFull">⛶ QR 크게 보기</button><button class="lt-btn" type="button" id="sPr">🖨️ QR 인쇄</button>
  <a class="lt-btn" style="display:inline-flex;align-items:center;text-decoration:none" href="../qr/index.html?u=${encodeURIComponent(x.s)}">QR 코드 만들기로</a></div>
  <div class="lt-qr" style="margin-top:12px"><div class="lt-qrbox" style="width:min(100%,220px)">${svg}</div><div class="lt-msg">원래 주소: ${esc(x.u)}</div></div>`;
  $('#sCp').onclick=e=>copyText(x.s,e.currentTarget);$('#sFull').onclick=()=>showFull(svg,x.s.replace(/^https?:\/\//,''));$('#sPr').onclick=()=>printQr(svg,x.s.replace(/^https?:\/\//,''),x.u)}
 async function go(){if(busy)return;let v=u.value.trim();if(!v){msg('줄일 주소를 적어 주세요.','bad');u.focus();return}
  if(!/^https?:\/\//i.test(v))v='https://'+v;
  try{new URL(v)}catch(e){msg('인터넷 주소 꼴이 아니에요. https:// 로 시작하는 주소를 붙여 넣어 주세요.','bad');return}
  const nm=n.value.trim();if(nm&&!/^[A-Za-z0-9_]{5,30}$/.test(nm)){msg('원하는 이름은 영어·숫자·밑줄(_)로 5~30자예요.','bad');return}
  busy=true;$('#sGo').disabled=true;msg('만드는 중…');
  try{const r=await fetch('https://is.gd/create.php?format=json&url='+encodeURIComponent(v)+(nm?'&shorturl='+encodeURIComponent(nm):''),{cache:'no-store'});const j=await r.json();
   if(j.shorturl){const x={s:j.shorturl,u:v,at:Date.now()};const i=H.findIndex(y=>y.s===x.s);if(i>=0)H.splice(i,1);H.unshift(x);H.length=Math.min(H.length,30);store(K,H);list();show(x);msg('짧은 주소를 만들었어요. 누르면 원래 주소로 가요.','ok')}
   else{const code=j.errorcode;msg(code===2?'그 이름은 이미 누가 쓰고 있어요. 다른 이름을 써 보세요.':code===3?'잠깐 너무 많이 만들었어요. 1분쯤 뒤에 다시 해 보세요.':(j.errormessage||'만들지 못했어요.'),'bad')}}
  catch(e){msg('주소 줄이기 서비스(is.gd)에 연결하지 못했어요. 인터넷 연결이나 학교 망에서 막혀 있는지 확인해 주세요.','bad')}
  finally{busy=false;$('#sGo').disabled=false}}
 $('#sGo').onclick=go;u.onkeydown=n.onkeydown=e=>{if(e.key==='Enter')go()};
 $('#sClr').onclick=()=>{if(confirm('이 기기의 만든 주소 기록을 모두 지울까요? (짧은 주소 자체는 지워지지 않아요)')){H.length=0;store(K,H);list()}};
 list();if(H[0])show(H[0])})();
