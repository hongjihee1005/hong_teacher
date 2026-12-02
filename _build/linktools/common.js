/* 공통: QR 그리기(qrcode-generator, MIT) · 저장 · 크게 보기 · 인쇄 */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function qrSvg(text,ec){qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];const q=qrcode(0,ec||'M');q.addData(text);q.make();return q.createSvgTag({scalable:true,margin:2})}
function svgToPng(svg,px){return new Promise((ok,no)=>{const img=new Image();const url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ','<svg width="'+px+'" height="'+px+'" '));
 img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=px;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,px,px);x.imageSmoothingEnabled=false;x.drawImage(img,0,0,px,px);c.toBlob(b=>b?ok(b):no(new Error('그림을 만들지 못했어요')),'image/png')};img.onerror=()=>no(new Error('그림을 만들지 못했어요'));img.src=url})}
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
async function copyText(t,el){try{await navigator.clipboard.writeText(t);if(el){const o=el.textContent;el.textContent='✔ 복사했어요';setTimeout(()=>el.textContent=o,1500)}}catch(e){prompt('아래 글을 복사하세요',t)}}
function showFull(svg,cap){const f=$('#ltFull');f.innerHTML=`<div class="b">${svg}</div>${cap?`<div class="c">${esc(cap)}</div>`:''}<div class="h">화면을 누르거나 Esc를 누르면 닫혀요</div>`;f.hidden=false;try{f.requestFullscreen&&f.requestFullscreen()}catch(e){}
 const close=()=>{f.hidden=true;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});document.removeEventListener('keydown',k)};const k=e=>{if(e.key==='Escape')close()};f.onclick=close;document.addEventListener('keydown',k)}
function printQr(svg,cap,url){$('#ltPrint').innerHTML=`<div class="b">${svg}</div>${cap?`<div class="c">${esc(cap)}</div>`:''}${url?`<div class="u">${esc(url)}</div>`:''}`;setTimeout(()=>print(),60)}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
