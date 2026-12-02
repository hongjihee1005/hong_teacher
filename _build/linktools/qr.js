/* QR 코드 만들기: 주소나 글 → QR(이 기기 안에서 만듦, 어디로도 보내지 않음) */
(function(){const K='hj-qrmaker-v1',S=store(K)||{t:'',cap:'',ec:'M'};
 const q=new URLSearchParams(location.search).get('u');if(q){S.t=q;S.cap=S.cap||''}
 const t=$('#qT'),c=$('#qC');t.value=S.t||'';c.value=S.cap||'';document.querySelectorAll('[name=ec]').forEach(r=>r.checked=r.value===(S.ec||'M'));
 let svg='';
 function draw(){const v=t.value.trim();S.t=t.value;S.cap=c.value;S.ec=(document.querySelector('[name=ec]:checked')||{}).value||'M';store(K,S);
  const box=$('#qOut'),m=$('#qMsg');document.querySelectorAll('.qneed').forEach(b=>b.disabled=!v);
  if(!v){box.innerHTML='<div class="lt-msg">위 칸에 주소나 글을 적으면 바로 QR 코드가 나와요.</div>';svg='';return}
  try{svg=qrSvg(v,S.ec);box.innerHTML=`<div class="lt-qrbox">${svg}</div>${c.value.trim()?`<div class="lt-cap">${esc(c.value.trim())}</div>`:''}`;
   m.textContent=/^https?:\/\//i.test(v)?'휴대폰 카메라로 비추면 이 주소가 열려요.':'휴대폰 카메라로 비추면 이 글이 보여요.';m.className='lt-msg'}
  catch(e){svg='';box.innerHTML='';m.textContent='글이 너무 길어요. 줄이거나 \'인터넷 주소 줄이기\'로 짧게 만든 뒤 넣어 보세요.';m.className='lt-msg bad'}}
 t.oninput=draw;c.oninput=draw;document.querySelectorAll('[name=ec]').forEach(r=>r.onchange=draw);
 $('#qFull').onclick=()=>svg&&showFull(svg,c.value.trim());
 $('#qPng').onclick=async()=>{if(!svg)return;try{save(await svgToPng(svg,1200),'qr-code.png')}catch(e){alert(e.message)}};
 $('#qSvg').onclick=()=>svg&&save(new Blob([svg],{type:'image/svg+xml'}),'qr-code.svg');
 $('#qPrint').onclick=()=>svg&&printQr(svg,c.value.trim(),t.value.trim());
 $('#qCopy').onclick=async e=>{if(!svg)return;const b=e.currentTarget;try{const png=await svgToPng(svg,800);await navigator.clipboard.write([new ClipboardItem({'image/png':png})]);const o=b.textContent;b.textContent='✔ 복사했어요';setTimeout(()=>b.textContent=o,1500)}catch(err){save(await svgToPng(svg,800),'qr-code.png')}};
 draw()})();
