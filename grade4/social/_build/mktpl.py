# 3학년 2학기 사회 차시(sem2/u1-l2.html)에서 화면 틀만 떼어 tpl.html을 만듭니다. 한 번만 씁니다.
import re, os
D = os.path.dirname(os.path.abspath(__file__)); s = open(D + '/../../../grade3/social/sem2/u1-l2.html', encoding='utf-8').read()
for k in ('ctheme', 'cicons', 'emfont'): s = re.sub(rf'<!--hj-{k}-->.*?<!--/hj-{k}-->', '', s, flags=re.S)
s = re.sub(r'<meta name="hj-next"[^>]*>|<meta name="hj-list"[^>]*>', '', s)
def one(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:60]); s = s.replace(a, b)
s, n = re.subn(r'(?m)^const C=\{.*\};\s*$', 'const C=/*@C@*/;', s); assert n == 1
s = re.sub(r'<title>.*?</title>', '<title>@TITLE@</title>', s)
one('<h1 class="title">🔎 우리 사회의 변화 모습</h1>', '<h1 class="title">@TITLE@</h1>')
one('3학년 2학기 사회 1단원 · 2차시', '@SUB@')
s, n = re.subn(r'우리 사회가 어떻게, 왜 변화했는지 알아봅시다\.', '@GOAL@', s); assert n == 2, n
s, n = re.subn(r'<a class="tolist" data-topic[^>]*>.*?</a>', '', s); assert n == 1
one("$('phc').innerHTML=Object.keys(PH).length?'사진 출처 · 위키미디어 공용: '+Object.values(PH).map(p=>`${p.name}(${p.title} / ${p.artist} / ${p.lic})`).join(' · '):'';", '')
s, n = re.subn(r"\$\('bvS'\)\.textContent=`[^`]*`;", "$('bvS').textContent='';", s); assert n == 2, n
one('shuffle(C.act2.options)', 'shuffle(p.options||C.act2.options)'); one('C.act2.options.find', '(p.options||C.act2.options).find')
one('/* 활동 단위', '/* @ENGINE@ 활동 단위')
s = s.replace('</head>', '<style>/* 4학년 사회: 직접 그린 그림(16:9)이 잘리지 않게 */.ec img,.card1 img.cphoto{aspect-ratio:16/9;object-fit:contain;background:#fff}.ec img{max-height:23vh}.rc .front img{object-fit:cover}.pph{width:clamp(150px,20vw,270px);border-radius:12px;flex:none}.card1 img.cphoto{width:clamp(190px,27vw,370px)}.ways:has(>.way:nth-child(6):last-child){grid-template-columns:repeat(3,1fr)}@media(max-width:600px){.ways:has(>.way:nth-child(6):last-child),.opts2{grid-template-columns:1fr 1fr}.opts2{grid-template-columns:1fr}.card1:has(.cphoto),.prob:has(.pph){flex-direction:column}.card1 img.cphoto{width:min(100%,300px)}}</style></head>', 1)
one('function act2(){\n  const p=C.act2.problems[S.a2];S.sel=new Set();', 'function act2(){\n  const p=C.act2.problems[S.a2];S.sel=new Set();if(p.w)return write2(p);')
one('<small style="font-size:.55em;color:var(--soft)">(알맞은 것을 모두 고르세요)</small>', '${p.one?"":\'<small style="font-size:.55em;color:var(--soft)">(알맞은 것을 모두 고르세요)</small>\'}')
one('<div class="e">${p.e}</div>', '${p.ph?`<img class="pph" src="${PH[p.ph].data}" alt="${PH[p.ph].name}">`:`<div class="e">${p.e}</div>`}')
one('function wrap(){', """/* 직접 쓰는 칸: 쓴 글은 이 기기에만 남고, 활동지로 인쇄할 수 있음 */
function write2(p){const K='hj-soc4:'+C.sub+':'+S.a2;let v={};try{v=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
  const E=t=>String(t||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  $('body').innerHTML=`<p class="hd">${p.ask||C.act2.ask}</p><div class="prob" style="--pc2:${p.c}"><div class="e">${p.e}</div><div><b>${p.t}</b><p>${p.p}</p></div></div>
   <div class="wr">${p.w.map(([n,h],i)=>`<label><b>${n}</b><textarea data-i="${i}" rows="3" placeholder="${h}">${E(v[i])}</textarea></label>`).join('')}</div>
   <div class="row"><button class="ghost-btn" id="wrP" style="font-size:clamp(18px,1.6vw,24px);padding:10px 20px">활동지 인쇄</button><button class="big-btn" id="chk2" style="font-size:clamp(24px,2.2vw,34px);padding:12px 36px">다 썼어요</button></div>`;
  $('body').querySelectorAll('textarea').forEach(t=>t.oninput=()=>{v[t.dataset.i]=t.value;try{localStorage.setItem(K,JSON.stringify(v))}catch(e){}});
  $('wrP').onclick=()=>{let d=$('wsp');if(!d){d=document.createElement('div');d.id='wsp';document.body.appendChild(d)}
    d.innerHTML=`<div class="wh"><span>${C.sub}</span><span><i></i>학년<i></i>반 이름<i class="l"></i></span></div><h2>${p.t}</h2><p>${p.p}</p>${p.w.map(([n,h],i)=>`<section><b>${n}</b><small>${h}</small><div>${E(v[i])}</div></section>`).join('')}<footer>만든 사람: 초등교사 홍지희</footer>`;
    document.body.classList.add('soc-print');addEventListener('afterprint',()=>document.body.classList.remove('soc-print'),{once:true});print();};
  $('chk2').onclick=()=>{beep('ok');$('fbP').style.setProperty('--pc',p.c);$('fbT').textContent=p.dt||'잘 정리했어요!';$('fbW').innerHTML=p.dw||'';$('fbF').style.display='block';$('fbF').innerHTML=`<b style="font-family:var(--display)">함께 생각해요</b><br>${p.talk}`;
    $('fbNext').textContent=S.a2+1<C.act2.problems.length?'다음 문제':'정리로 넘어가기';
    $('fbNext').onclick=()=>{closeO('fb');teamNext();if(S.a2+1<C.act2.problems.length){S.a2++;render();}else{stage=5;render();}};openO('fb');$('fbNext').focus();};
}
function wrap(){""")
s = s.replace('@media(max-width:600px){.ways', """.wr{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:12px;width:min(1200px,96vw)}.wr label{display:block;text-align:left}.wr b{display:block;font-family:var(--display);font-size:clamp(18px,1.7vw,24px);margin-bottom:4px}.wr textarea{width:100%;box-sizing:border-box;font:500 clamp(17px,1.6vw,22px)/1.5 var(--body);color:var(--ink);background:var(--paper);border:1.5px solid var(--line);border-radius:12px;padding:10px 12px;resize:vertical}.wr textarea:focus{outline:3px solid #2F74E0;outline-offset:1px}#wsp{display:none}@page socws{size:A4;margin:0}@media print{body.soc-print{overflow:visible!important;height:auto!important;background:#fff!important;padding:0!important}body.soc-print>*:not(#wsp){display:none!important}body.soc-print #wsp{display:flex!important;page:socws;box-sizing:border-box;width:210mm;height:296mm;padding:14mm 15mm;flex-direction:column;gap:3.5mm;color:#000;font-family:var(--body);overflow:hidden}#wsp .wh{display:flex;justify-content:space-between;font-size:11pt}#wsp i{display:inline-block;width:9mm}#wsp i.l{width:36mm;border-bottom:.3mm solid #444}#wsp h2{font-size:20pt;margin:0}#wsp p{font-size:12pt;margin:0}#wsp section{flex:1;min-height:0;display:flex;flex-direction:column;border:.4mm solid #444;border-radius:3mm;padding:3mm 4mm}#wsp section b{font-size:13pt}#wsp section small{font-size:10pt;color:#555}#wsp section div{flex:1;font-size:13pt;line-height:1.6;white-space:pre-wrap}#wsp footer{font-size:9pt;text-align:center;color:#555}}@media(max-width:600px){.ways""", 1)
open(D + '/tpl.html', 'w', encoding='utf-8').write(s); print(len(s))
