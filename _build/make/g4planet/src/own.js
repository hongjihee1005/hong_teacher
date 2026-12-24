/* 토성 고리 도안(실제 크기) */
const RING=(function(){
 function ring(d){d=Math.max(8,Math.min(14,Math.round(d*2)/2));const L=[d+1,d,d-1],R=92;let s='';
  s+='<circle r="'+R+'" class="k"/>';[88,84.5,81,77].forEach((r,i)=>s+='<circle r="'+r+'" class="g"/>');
  L.forEach(x=>{const r=(x*10-5)/2;s+='<circle r="'+r+'" class="'+(x===d?'k':'q')+'"/><text y="'+(-r+3.5)+'" class="'+(x===d?'b':'')+'">지름 '+x+' cm 풍선</text>'});
  s+='<path d="M-4 0H4M0 -4V4" class="g"/><text y="10" class="n">가운데</text>';
  PR.out('<header><div><small>실제 크기 도안</small><h1>토성 고리</h1></div><p>바깥 선을 오린 뒤, <b>내 풍선 지름에 맞는 안쪽 선 하나</b>를 골라 오려요. 굵은 선이 지름 '+d+'\u00a0cm\u00a0풍선용이에요.</p></header><svg class="pr-ring" viewBox="-93 -93 186 186" role="img" aria-label="토성 고리 도안">'+s+'</svg><div class="pr-rf"><div><svg class="pr-rule" viewBox="0 0 54 10"><path d="M2 8H52M2 8V3M52 8V3'+[1,2,3,4].map(i=>'M'+(2+i*10)+' 8V5').join('')+'" class="k"/><text x="27" y="4" class="b">5 cm</text></svg><p>자로 재어 5 cm가 맞는지 봐요. 인쇄 창의 배율을 <b>100 %(실제 크기)</b>로 해요.</p></div><ol><li>옅은 선을 따라 연한 갈색으로 띠를 칠해요.</li><li>구멍은 풍선보다 5 mm 작아요. 살살 내려 가운데에 걸어요.</li><li>헐거우면 안쪽을 조금 접어 풀로 붙여요. 가위를 조심해요.</li></ol></div><p class="pr-src">고리 크기와 끼우는 방법은 이 자료에서 정한 것이에요. 조금 두꺼운 종이에 인쇄하면 잘 휘지 않아요.</p>'+'<p class="pr-made">'+WORK.made+'</p>','pr-rg')}
 function ringAsk(){const d=$('#ggRing');d.hidden=false;const i=$('#ggRd');i.value=Math.min(14,cmOf('sa'));i.focus();i.select()}
 const val=()=>{const v=+$('#ggRd').value;return v>=8&&v<=14?v:0};
 $('#ggRd').addEventListener('input',()=>{const v=val();$('#ggRgo').disabled=!v;$('#ggRm').textContent=v?'구멍 크기가 다른 고리 세 가지('+[v-1,v,v+1].join(', ')+' cm용)가 한 장에 나와요.':'8 cm에서 14 cm까지 적을 수 있어요. 더 큰 고리는 A4 한 장에 들어가지 않아요.'});
 $('#ggRgo').addEventListener('click',()=>{const v=val();$('#ggRing').hidden=true;ring(v)});$('#ggRno').addEventListener('click',()=>$('#ggRing').hidden=true);
 $('#ggRing').addEventListener('keydown',e=>{if(e.key==='Escape')$('#ggRing').hidden=true;if(e.key==='Enter'&&e.target.id==='ggRd'&&val())$('#ggRgo').click()});
 return{ask:ringAsk}});
