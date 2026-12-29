/* 학생 화면 만들기: 고른 것 → s/index.html?g=학년&m=이름표들&t=이름&w=한마디 (이름표 넉 자는 build.py의 code) */
(function(){const K='hj-share-v1',D=Object.assign({g:3,on:{},t:'',w:'',my:[]},store(K)||{}),L=location,open=new Set();
 const b64=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 const h=(L.hash.match(/^#g([1-6])$/)||[])[1];if(h)D.g=+h;let S=new Set(D.on[D.g]||[]),last='';
 const sem=()=>{const m=new Date().getMonth()+1;return m>2&&m<9?1:2},rows=()=>C[D.g].flatMap(x=>x[2]);
 const full=x=>S.has(x[0]),part=x=>!full(x)&&(x[4]||[]).filter(u=>S.has(u[0]));
 const picked=()=>rows().flatMap(x=>full(x)?[x[0]]:part(x).map?part(x).map(u=>u[0]):[]);
 const name=()=>$('#shT').value.trim()||D.g+'학년 배움 메뉴';
 function url(){const t=$('#shT').value.trim(),w=$('#shW').value.trim();return new URL('../s/index.html',L.href.split(/[?#]/)[0]).href.replace(/index\.html$/,'')+'?g='+D.g+'&m='+picked().join('')+(t?'&t='+b64(t):'')+(w?'&w='+b64(w):'')}
 function keep(){D.on[D.g]=[...S];D.t=$('#shT').value;D.w=$('#shW').value;store(K,D)}
 function draw(){document.querySelector('.wb').style.setProperty('--ink1',INK[D.g]);document.querySelectorAll('.sh-gr button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g==D.g));$('#shT').placeholder=D.g+'학년 배움 메뉴';
  $('#shPg').innerHTML=C[D.g].map((q,i)=>`<section class="sh-g" aria-label="${esc(q[0])}"><h3><img src="../${q[1]}" alt="" width="60" height="44">${esc(q[0])}<button type="button" data-all="${i}" aria-label="${esc(q[0])} 모두 켜거나 끄기"></button></h3><ul>${q[2].map(x=>`<li><div class="sh-r"><label><input type="checkbox" data-c="${x[0]}">${esc(x[1])}</label>${x[4]&&x[4].length?`<button class="sh-un" type="button" data-un="${x[0]}" aria-label="${esc(x[1])} 단원 고르기" aria-expanded="${open.has(x[0])}">단원</button>`:''}</div>${x[4]&&x[4].length?`<ul id="u-${x[0]}"${open.has(x[0])?'':' hidden'}>${x[4].map(u=>`<li><label><input type="checkbox" data-c="${u[0]}" data-p="${x[0]}">${u[1]}. ${esc(u[2])}</label></li>`).join('')}</ul>`:''}</li>`).join('')}</ul></section>`).join('');tick()}
 function tick(){rows().forEach(x=>{const e=document.querySelector(`[data-c="${x[0]}"]`),p=part(x);e.checked=full(x);e.indeterminate=!!(p&&p.length);(x[4]||[]).forEach(u=>document.querySelector(`[data-c="${u[0]}"]`).checked=full(x)||S.has(u[0]))});
  document.querySelectorAll('[data-all]').forEach(b=>b.textContent=C[D.g][b.dataset.all][2].every(full)?'끄기':'모두');
  const n=rows().filter(x=>full(x)||(part(x)||[]).length).length,o=$('#shU');$('#shN').textContent=n?`메뉴 ${n}개를 골랐어요`:'아직 고른 메뉴가 없어요';const u=n?url():'';o.className='sh-u';o.textContent=u.replace(/^https?:\/\//,'');
  document.querySelectorAll('.sh-act button').forEach(b=>b.disabled=!n);const a=$('#shGo');n?(a.href=u,a.removeAttribute('aria-disabled')):(a.removeAttribute('href'),a.setAttribute('aria-disabled','true'));last='';keep()}
 function log(){const u=url();D.my=D.my.filter(x=>x.u!==u);D.my.unshift({u,g:D.g,t:$('#shT').value.trim(),w:$('#shW').value.trim(),c:[...S],d:new Date().toLocaleDateString('ko-KR',{month:'long',day:'numeric'})});D.my.length=Math.min(D.my.length,12);keep();my()}
 function my(){$('#shMy').hidden=!D.my.length;$('#shMy ul').innerHTML=D.my.map((x,i)=>`<li><button type="button" data-o="${i}" title="이대로 불러오기">${esc(x.t||x.g+'학년 배움 메뉴')}<small>${esc(x.d)}</small></button><button type="button" data-k="${i}">복사</button><button type="button" data-x="${i}" aria-label="기록에서 지우기">✕</button></li>`).join('')}
 const go=g=>{keep();D.g=g;S=new Set(D.on[g]||[]);draw()};
 document.querySelector('.sh-gr').onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.g)};
 $('#shPg').addEventListener('change',e=>{const c=e.target.dataset.c,p=e.target.dataset.p,on=e.target.checked;
  if(p){const x=rows().find(y=>y[0]===p);if(S.delete(p))x[4].forEach(u=>S.add(u[0]));on?S.add(c):S.delete(c);if(x[4].every(u=>S.has(u[0]))){x[4].forEach(u=>S.delete(u[0]));S.add(p)}}
  else{const x=rows().find(y=>y[0]===c);(x[4]||[]).forEach(u=>S.delete(u[0]));on?S.add(c):S.delete(c)}tick()});
 $('#shPg').addEventListener('click',e=>{const a=e.target.closest('[data-all]'),u=e.target.closest('[data-un]');
  if(a){const q=C[D.g][a.dataset.all][2],on=!q.every(full);q.forEach(x=>{(x[4]||[]).forEach(v=>S.delete(v[0]));on?S.add(x[0]):S.delete(x[0])});tick()}
  if(u){const k=u.dataset.un,s=!open.has(k);s?open.add(k):open.delete(k);u.setAttribute('aria-expanded',s);$('#u-'+CSS.escape(k)).hidden=!s}});
 $('#shAll').onclick=()=>{S=new Set(rows().map(x=>x[0]));tick()};$('#shNo').onclick=()=>{S.clear();tick()};
 $('#shSem').onclick=()=>{S=new Set(rows().filter(x=>x[3]===sem()&&/교과서/.test(x[1])).map(x=>x[0]));tick()};
 $('#shT').value=D.t;$('#shW').value=D.w;$('#shT').oninput=$('#shW').oninput=tick;
 $('#shCp').onclick=e=>{log();copyText(last||url(),e.currentTarget)};
 $('#shQr').onclick=()=>{log();showFull(qrSvg(last||url()),name())};$('#shPr').onclick=()=>{log();printQr(qrSvg(last||url()),name(),last)};$('#shGo').onclick=log;
 $('#shSt').onclick=async()=>{const o=$('#shU'),b=$('#shSt'),u=url();log();b.disabled=true;o.className='sh-u on';o.textContent='짧은 주소를 만드는 중…';const bad=t=>{o.className='sh-u on bad';o.textContent=t};
  try{const j=await(await fetch('https://is.gd/create.php?format=json&url='+encodeURIComponent(u),{cache:'no-store'})).json();if(u!==url())return;if(j.shorturl){last=j.shorturl;o.innerHTML='<b></b>';o.firstChild.textContent=last.replace(/^https?:\/\//,'')}else bad('짧은 주소를 만들지 못했어요. 잠시 뒤에 다시 하거나 주소 복사를 쓰세요.')}
  catch(e){if(u===url())bad('짧은 주소 서비스(is.gd)에 연결하지 못했어요. 주소 복사나 QR을 쓰세요.')}finally{b.disabled=!picked().length}};
 $('#shMy').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.k)copyText(D.my[d.k].u,b);else if(d.x){D.my.splice(+d.x,1);keep();my()}else{const x=D.my[d.o];keep();D.g=x.g;S=new Set(x.c);$('#shT').value=x.t;$('#shW').value=x.w;draw()}};
 draw();my()})();
