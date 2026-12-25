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
s = s.replace('</head>', '<style>/* 4학년 사회: 직접 그린 그림(16:9)이 잘리지 않게 */.ec img,.card1 img.cphoto{aspect-ratio:16/9;object-fit:contain;background:#fff}.rc .front img{object-fit:cover}.card1 img.cphoto{width:clamp(190px,27vw,370px)}.ways:has(>.way:nth-child(6):last-child){grid-template-columns:repeat(3,1fr)}@media(max-width:600px){.ways:has(>.way:nth-child(6):last-child),.opts2{grid-template-columns:1fr 1fr}.opts2{grid-template-columns:1fr}.card1:has(.cphoto){flex-direction:column}.card1 img.cphoto{width:min(100%,300px)}}</style></head>', 1)
open(D + '/tpl.html', 'w', encoding='utf-8').write(s); print(len(s))
