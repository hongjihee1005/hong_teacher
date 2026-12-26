#!/usr/bin/env python3
"""세계시민교육 화면(2026-12-26 재디자인). 메뉴는 '지구촌 마을' 한 장(project/global/index.html): 스무 주제가 바다 위의 땅 하나씩.
안쪽 20쪽은 자체 화면(hj-notheme): 수업 화면(#lesson, TV에서 한 장면씩) · 모아 보기(#all, 같은 내용을 한 번에) · 활동지(#sheet, A4 1쪽).
글은 topics_*.py, 그림은 project/global/img(art3d/). 생각 칸의 저장 열쇠(hj-gced-v1의 '주제번호-id')는 예전 그대로. build.py가 부름."""
import base64, html, json, pathlib, re, sys
from concurrent.futures import ProcessPoolExecutor
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; OUT = ROOT / 'project/global'
sys.path[:0] = [str(HERE), str(ROOT / '_build/break')]
import kit
from topics_a import T as A; from topics_b import T as B; from topics_c import T as C
TOPICS = A + B + C; E = html.escape
EMO = re.compile('(?:[\U0001F000-\U0001FAFF\u2600-\u26FF\u2705\u2708-\u270F\u2728\u274C-\u2757\u2795-\u2797\u2B50\u2B55\u231A-\u23FF][\uFE0F\U0001F3FB-\U0001F3FF]?(?:\u200D[\U0001F000-\U0001FAFF\u2600-\u27BF]\uFE0F?)*|©\uFE0F?) ?')
cl = lambda s: EMO.sub('', s).replace(' · ', ', ').replace(' — ', ': ')
wj = lambda s: re.sub(r'>[^<>]+<', lambda m: re.sub(r'([)）’”」])(?=[가-힣])', '\\1\u2060', m[0]).replace('·', '\u2060·'), s)   # 닫는 괄호 뒤 토씨와 가운뎃점이 다음 줄로 밀리지 않게
fname = lambda t: f"t{t['no']:02d}-{t['slug']}.html"
uri = lambda n: 'data:image/webp;base64,' + base64.b64encode((OUT / f'img/{n}.webp').read_bytes()).decode()
GROUPS = [  # 첫 주제, 끝 주제, 색, 이름, 한 줄
    (1, 2, '#17697A', '세계시민교육 첫걸음', '처음이라면 여기부터'), (3, 8, '#6540AE', '정체성, 다양성, 인권', '나와 이웃을 알고 존중해요'), (9, 12, '#2358A0', '지구촌 문제와 평화', '함께 풀어야 할 일을 살펴봐요'),
    (13, 17, '#17694D', '지속가능발전', '지구와 오래 함께 살아요'), (18, 20, '#A84A14', '참여와 실천', '배운 것을 행동으로 옮겨요')]
grp = lambda n: next(g for g in GROUPS if g[0] <= n <= g[1])
DOM = {'인지': '알기', '사회정서': '느끼기', '행동': '행동하기'}
UNT = ['', '지역·국가·세계의 체계와 구조', '지역·국가·세계 공동체를 잇는 문제', '숨은 생각과 힘의 관계', '여러 겹의 정체성', '내가 속한 여러 공동체와 그 연결', '차이와 다양성 존중', '혼자서, 함께 할 수 있는 행동', '윤리적으로 책임 있는 행동', '참여하고 행동하기']
SH = {1: '세계시민의 뜻', 2: '물건과 문화가 오가요', 3: '여러 겹의 나', 4: '문화가 다른 까닭', 5: '“정말 그럴까?”', 6: '차별과 배려', 7: '모두에게 있는 권리', 8: '아동권리협약', 9: '빈곤의 까닭', 10: '떠나온 사람들의 마음', 11: '대화로 갈등 풀기',
      12: '유엔과 여러 기구', 13: '17가지 목표', 14: '온실가스 줄이기', 15: '세계의 물 문제', 16: '공정무역과 소비', 17: '바다와 숲 지키기', 18: '온라인 예절과 안전', 19: '캠페인 계획하기', 20: '꾸준히 실천하기'}
PIC = {'인지': 'bulb', '사회정서': 'heart', '행동': 'sprout', '초콜릿': 'choc', '티셔츠': 'shirt', '휴대 전화': 'phone', '바나나': 'banana', '생존권': 'rice', '보호권': 'shield', '발달권': 'books', '참여권': 'mic', '자연재해·기후': 'cactus', '분쟁': 'crack', '교육 기회 부족': 'books', '불공정한 구조': 'scale',
       '폭염·가뭄': 'hot', '해수면 상승': 'wave', '집중 호우': 'rain', '생태계 변화': 'ice', '먹을거리': 'honey', '약': 'pill', '맑은 공기와 물': 'leaf', '먹이 그물': 'net', '바른 말': 'talk', '개인정보 지키기': 'lock', '사실 확인': 'find', '저작권 존중': 'copy'}
SDG = [('#E5243B', '빈곤 퇴치', '모든 곳에서 모든 형태의 가난을 없애요.'), ('#DDA63A', '기아 종식', '굶주림을 없애고 누구나 영양 있는 음식을 먹게 해요. 지속 가능한 농업도 키워요.'), ('#4C9F38', '건강과 웰빙', '모든 나이의 사람이 건강하게 살도록 해요.'), ('#C5192D', '양질의 교육', '모두가 차별 없이 좋은 교육을 받고 평생 배울 수 있게 해요.'), ('#FF3A21', '성평등', '여자와 남자가 똑같이 존중받고 같은 기회를 가져요.'), ('#26BDE2', '깨끗한 물과 위생', '모두가 깨끗한 물과 화장실을 쓸 수 있게 해요.'),
       ('#FCC30B', '깨끗한 에너지', '누구나 값싸고 깨끗한 에너지를 쓸 수 있게 해요.'), ('#A21942', '좋은 일자리와 경제 성장', '모두가 안전하고 보람 있는 일을 하며 경제가 함께 자라요. 어린이 노동을 없애요.'), ('#FD6925', '산업·혁신·사회 기반 시설', '튼튼한 길·다리·통신망을 갖추고 새로운 기술을 키워요.'), ('#DD1367', '불평등 감소', '나라 안, 나라와 나라 사이의 불평등을 줄여요.'), ('#FD9D24', '지속 가능한 도시와 공동체', '안전하고 살기 좋은 마을과 도시를 만들어요.'), ('#BF8B2E', '책임 있는 소비와 생산', '아껴 쓰고 다시 쓰고, 쓰레기를 줄여요.'),
       ('#3F7E44', '기후 변화 대응', '기후 변화를 막고 그 피해에 대비해요.'), ('#0A97D9', '해양 생태계 보호', '바다와 바다 생물을 지켜요.'), ('#56C02B', '육상 생태계 보호', '숲과 땅, 그곳에 사는 생물을 지켜요.'), ('#00689D', '평화·정의·제도', '폭력 없는 평화로운 사회, 모두에게 공정한 법과 제도를 만들어요.'), ('#19486A', '목표를 위한 협력', '나라와 사람들이 힘을 모아 함께 목표를 이뤄요.')]
def ink(c):   # 색 바탕 위의 글자색: 밝은 색이면 짙은 글자
    r = [int(c[i:i + 2], 16) / 255 for i in (1, 3, 5)]; r = [x / 12.92 if x < .04 else ((x + .055) / 1.055) ** 2.4 for x in r]; return '#141A26' if .2126 * r[0] + .7152 * r[1] + .0722 * r[2] > .19 else '#fff'

CSS = r'''
:root{--c:COL;--sea:#D8EDF1;--sea2:#BFE0E7;--acc:var(--c);--line:#C5D3DA}
body{background:#fff}.bk-top{border-bottom:1px solid #DCE1E8}
.bk-sw>div{width:min(960px,calc(100vw - 24px));max-height:calc(100dvh - 80px);overflow:auto;padding:14px 16px 18px}.sw{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px 16px}.sw b{display:block;padding:6px 8px 4px;font-size:15px;color:var(--k)}.bk-top .sw a{height:auto;min-height:40px;padding:7px 8px;white-space:normal;line-height:1.3;font-size:16px}
[data-v=sheet] #sheet,[data-v=lesson] #les,[data-v=all] #les{display:flex}#sheet,#les{display:none;flex-direction:column}
.sn{font-size:calc(var(--z)*var(--f,1));--z:clamp(19px,min(1.95vw,3.35vh),40px);line-height:1.5}.sn h2{font-size:2.25em;font-weight:800;letter-spacing:-.04em;line-height:1.18;text-wrap:balance}.sn b,.sn strong{font-weight:800}.sn .tx b{color:var(--c)}
.sn ul,.sn ol{padding-left:1.1em}.sn li{margin:.35em 0}.sn .tx p+p{margin-top:.7em}.sn .tx .cap,.cap{font-size:.82em;color:#3F4C60}
.sn p,.sn li{text-wrap:pretty}
/* 수업 화면: 바다 위의 장면 하나 */
[data-v=lesson] #les{height:calc(100dvh - 57px);min-height:480px;background:linear-gradient(var(--sea),#EFF8F9)}#les:fullscreen{height:100vh!important}
[data-v=lesson] .sl{flex:1;min-height:0;position:relative}[data-v=lesson] .sn{position:absolute;inset:0;display:none;flex-direction:column;justify-content:center;gap:1.1em;padding:clamp(14px,2.6vh,40px) clamp(24px,5.5vw,110px);overflow:auto}[data-v=lesson] .sn.on{display:flex}.sn>*{flex:none}
.cv{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,46%);gap:3vw;align-items:center}.cv .ar{font-weight:800;color:var(--c)}.cv h1{font-size:3.2em;font-weight:800;letter-spacing:-.045em;line-height:1.12;text-wrap:balance;margin:.12em 0 .3em}.cv .go{font-size:1.12em;line-height:1.5}.cv .un{margin-top:1em;font-size:.76em;color:#3F4C60;line-height:1.55}.cv img{display:block;width:100%;max-height:66vh;object-fit:contain}
.tw{display:grid;grid-template-columns:minmax(0,38%) minmax(0,1fr);gap:1em 3.2vw;align-items:center}.tw img{display:block;width:100%;max-height:42vh;object-fit:contain;object-position:left center;margin-top:.8em}.tw .tx{font-size:1.18em;line-height:1.55}
.hd{display:grid;gap:.35em}.hd .tx{font-size:1em;max-width:46em}
.cd{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:1em 1.6em;list-style:none;padding:0!important}.cd li{margin:0}.cd img{display:block;width:100%;height:min(30vh,9em);object-fit:contain;object-position:left bottom;margin-bottom:.5em}.cd strong{display:block;font-size:1.4em;letter-spacing:-.03em;line-height:1.25}.cd small{display:block;font-size:.84em;font-weight:700;color:var(--c)}.cd p{margin-top:.2em;line-height:1.45}.cd.np li{border-top:.22em solid var(--c);padding-top:.7em}
.sn table{width:100%;border-collapse:collapse;border-top:.16em solid var(--ink)}.sn th,.sn td{text-align:left;vertical-align:top;padding:.42em 1.2em .42em 0;border-bottom:1px solid #A9BDC6}.sn thead th{font-size:.8em;color:#3F4C60;padding-block:.35em}.sn td:first-child{font-weight:800;white-space:nowrap}.long td,.long th{padding-block:.2em}
.fl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2.2em;list-style:none;padding:0!important}.fl li{position:relative;border-top:.22em solid var(--c);padding-top:.6em;margin:0}.fl li+li::before{content:"";position:absolute;left:-1.55em;top:1.1em;width:.65em;height:.65em;border:solid var(--c);border-width:.18em .18em 0 0;transform:rotate(45deg)}.fl strong{display:block;font-size:1.4em}
.rg{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2vw;align-items:center}.rg svg{height:min(66vh,17.5em);width:auto;display:block}.rg text{font:800 25px BK,sans-serif;text-anchor:middle;letter-spacing:-.03em}
.sd{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:.3em}.sd button{display:flex;gap:.5em;align-items:center;text-align:left;min-height:3.9em;padding:.4em .65em;background:var(--k);color:var(--i);border-radius:.3em;font-size:.86em;font-weight:700;line-height:1.25}.sd b{font-size:1.75em;line-height:1}.sd button[aria-pressed=true]{outline:.22em solid var(--ink);outline-offset:.1em}.sdg{min-height:3em}.sdg b{color:var(--c)}
.op{display:grid;gap:.45em;list-style:none;padding:0!important}.op.o2{grid-template-columns:1fr 1fr;gap:.5em 1em}.op li{margin:0}.op button{display:flex;gap:.75em;align-items:baseline;width:100%;text-align:left;font-size:1.12em;font-weight:700;line-height:1.35;padding:.6em .8em;background:#fff;border-radius:.4em;box-shadow:inset 0 0 0 1.5px #A9C6CF}.op button i{font-style:normal;font-weight:800;color:var(--c)}.op button:hover{box-shadow:inset 0 0 0 2.5px var(--c)}
.op .ok,.so .ok{background:#1F7A55!important;color:#fff;box-shadow:none}.op .no,.so .no{background:#F9E1DC!important;box-shadow:inset 0 0 0 2px #C6392F}.op .ok i{color:#fff}
.fb{min-height:1.5em;font-weight:700}.fb.g{color:#14603F}.fb.r{color:#A62B22}
.so{display:grid;gap:0;list-style:none;padding:0!important;border-top:.16em solid var(--ink)}.so li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.15em 1em;align-items:center;padding:.45em 0;margin:0;border-bottom:1px solid #A9BDC6}.so li>b{font-size:1.06em;font-weight:700;line-height:1.35}.so span{display:flex;grid-area:1/2/3/3}.so button{padding:.42em .8em;background:#fff;font-weight:700;font-size:.92em;box-shadow:inset 0 0 0 1.5px #A9C6CF;margin-left:-1.5px}.so button:first-child{border-radius:.35em 0 0 .35em}.so button:last-child{border-radius:0 .35em .35em 0}.so p{grid-column:1;font-size:.86em;font-weight:700;line-height:1.35;min-height:0}.so p:empty{display:none}
.th label{display:block;font-size:1.5em;font-weight:800;line-height:1.35;letter-spacing:-.03em;margin-bottom:.6em;text-wrap:balance}.th textarea{display:block;width:100%;height:9.6em;font:600 1.12em/1.6em BK,sans-serif;padding:0 .7em;border:0;border-radius:.2em;background:#fff repeating-linear-gradient(#0000 0 calc(1.6em - 1.5px),#C9DBE1 calc(1.6em - 1.5px) 1.6em) local;resize:none;color:var(--ink);box-shadow:0 1px 0 #A9C6CF,0 14px 30px -22px #1748}.th textarea::placeholder{color:#64738A}.th .cap{margin-top:.6em}.kh{font-size:1.15em;font-weight:800;color:var(--c)}
.me{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2.4em;border-top:.16em solid var(--ink);padding-top:1em}.me strong{display:block;font-size:1.25em;line-height:1.3;letter-spacing:-.03em}.me small{display:block;font-size:.82em;color:#3F4C60;margin:.2em 0 .4em}.me a{display:inline-block;margin-top:.5em;font-weight:800;color:var(--c);text-underline-offset:.25em}
.fi ul{list-style:none;padding:0}.fi li{padding:.45em 0 .45em .9em;border-left:.2em solid var(--c);margin:.5em 0;font-weight:600}
.pn{display:contents}
/* 길 */
.rd{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:20px;align-items:center;padding:8px clamp(16px,3vw,48px) 14px}.rd ol{display:flex;justify-content:center;gap:clamp(10px,1.6vw,34px);list-style:none;padding:0;min-width:0}.rd ol>li{text-align:center;font-size:clamp(15px,1.1vw,21px);font-weight:700;color:#44546A;white-space:nowrap}.rd ol>li.on{color:var(--ink);font-weight:800}
.rd ol div{display:flex;justify-content:center;position:relative}.rd ol div::before{content:"";position:absolute;left:12px;right:12px;top:50%;border-top:3px dotted #7FA9B4}.rd ol button{position:relative;width:clamp(26px,2.1vw,40px);height:34px;display:grid;place-items:center}.rd ol button::before{content:"";width:13px;height:13px;border-radius:50%;background:#fff;box-shadow:0 0 0 3px #7FA9B4}.rd ol button.dn::before{background:var(--c);box-shadow:0 0 0 3px var(--c)}.rd ol button[aria-current]::before{width:21px;height:21px;background:#fff;box-shadow:0 0 0 6px var(--c)}
.rd>button,.rd>a{display:inline-flex;align-items:center;gap:8px;min-height:58px;padding:0 24px;border-radius:12px;font-size:20px;font-weight:800;text-decoration:none;white-space:nowrap}.nx{background:var(--c);color:#fff}.pv[disabled]{visibility:hidden}
/* 모아 보기 */
[data-v=all] .rd{display:none}[data-v=all] .sl{width:min(1080px,100% - 40px);margin:0 auto;padding:10px 0 50px}[data-v=all] .sn{--z:18px;--f:1!important;display:flex;flex-direction:column;gap:18px;padding:34px 0;border-top:1px solid var(--line)}[data-v=all] .sn:first-child{border:0}[data-v=all] .cv{grid-template-columns:1fr 380px}[data-v=all] .cv h1{font-size:2.5em}[data-v=all] .sn h2{font-size:1.5em}[data-v=all] .tw{grid-template-columns:1fr;gap:10px}[data-v=all] .tw img{display:none}[data-v=all] .tw .tx{font-size:1em}[data-v=all] .cd img{height:120px}[data-v=all] .cd strong,[data-v=all] .fl strong{font-size:1.15em}[data-v=all] .th label{font-size:1.15em}[data-v=all] .th textarea{height:6.4em;box-shadow:inset 0 0 0 1px #C9DBE1}[data-v=all] .rg svg{height:340px}[data-v=all] .op button{padding:.5em .7em;font-size:1em}
.nt{padding:14px 0 0;font-size:14.5px;color:var(--soft)}[data-v=lesson] .nt{display:none}[data-v=all] .nt{border-top:1px solid var(--line)}
/* 활동지 */
#sheet{background:var(--sea);padding-bottom:40px;align-items:center}.wb{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 12px;padding:16px 12px}.wb button{min-height:48px;padding:0 16px;border-radius:10px;font-weight:700}.wb button:hover{background:#0001}.wb .go{background:var(--c);color:#fff;font-weight:800;font-size:18px;padding:0 24px}.wb .go:hover{background:color-mix(in srgb,var(--c) 86%,#000)}
.ws{width:min(210mm,100% - 24px);aspect-ratio:210/297;background:#fff;padding:13mm 14mm 9mm;display:flex;flex-direction:column;font-size:12pt;line-height:1.5;box-shadow:0 20px 44px -26px #0006}
.wt{display:grid;grid-template-columns:1fr 34mm;align-items:end;border-bottom:2.5px solid var(--c);padding-bottom:2mm}.wt img{width:100%;display:block;margin-bottom:-1mm}.wt h2{font-size:21pt;font-weight:800;letter-spacing:-.04em;line-height:1.2;text-wrap:balance}.wt p{font-size:10.5pt;font-weight:700;color:var(--c)}.wt .nm{color:var(--ink);font-size:11pt;margin-top:3mm;font-weight:600}
.wk{margin:3.5mm 0 1mm;font-size:10.8pt;line-height:1.5;display:grid;grid-template-columns:21mm 1fr}.wk>b{color:var(--c);font-weight:800}.wk ul{padding:0;list-style:none}.wk li b{font-weight:800}
.wi{display:flex;flex-direction:column;padding-top:3mm}.wi.wr{flex:var(--g) 1 0}.wi>p:first-child{font-weight:700;font-size:12.6pt;line-height:1.42}.wi>p:first-child i{font-style:normal;font-weight:800;color:var(--c);margin-right:2mm}.wl{flex:1;min-height:9mm;display:flex;flex-direction:column}.wl i{flex:1;min-height:9mm;border-bottom:1.2px solid #8C99AB;display:flex;align-items:end;padding-bottom:1mm;font-style:normal;font-weight:700;font-size:11pt;color:#44546A}
.wo{display:grid;grid-template-columns:1fr 1fr;gap:1mm 6mm;padding:1.5mm 0 0 6mm}.wm{display:grid;grid-template-columns:auto 1fr auto;padding:1.5mm 6mm 0}.wm div{display:grid;gap:2.2mm}.wm div:last-child{grid-column:3}.an{display:none;color:#B3261E;font-weight:800;font-size:11.5pt;padding:1mm 0 0 6mm}.ke .an{display:block}.ke .wo .a{color:#B3261E;font-weight:800;text-decoration:underline;text-underline-offset:3px}.ke .wl i{border-color:#D8DEE6}.wf{font-size:8.5pt;color:#566175;padding-top:3mm;text-align:right}
@media (max-width:1000px){.bk-top :is(.flx,.pn){display:none}.sw{grid-template-columns:1fr 1fr}.rd ol{gap:8px}}
@media (max-width:760px){.bk-top{gap:0;padding:0 6px;overflow:visible}.bk-top>i,.bk-top :is(.flx,.pn){display:none}.bk-top a,.bk-top button,.bk-top summary{padding:0 8px;font-size:15.5px}.bk-top .bk-gr a{padding:0 7px}.bk-sw>summary{font-size:15.5px;max-width:30vw}.bk-sw>summary em{overflow:hidden;text-overflow:ellipsis}.bk-sw>div{position:fixed;left:12px;top:60px}
.sn{--z:18px}[data-v=lesson] #les{height:auto;min-height:calc(100dvh - 57px)}[data-v=lesson] .sl{display:grid}[data-v=lesson] .sn{position:static;overflow:visible;padding:22px 18px;--f:1!important;justify-content:start}.sn h2{font-size:1.65em}.cv h1{font-size:2.1em}.cv,[data-v=all] .cv,.tw,.rg{grid-template-columns:minmax(0,1fr)}.cv img{max-height:240px}.tw img{max-height:150px}.cd{grid-template-columns:1fr 1fr}.cd img{height:100px}.cd strong{font-size:1.2em}.cd.np,.fl,.me,.op.o2,.wo{grid-template-columns:minmax(0,1fr)}.fl li+li::before{display:none}.sn td:first-child{white-space:normal}.sn th,.sn td{padding-right:.6em}.sd{grid-template-columns:1fr 1fr}.rg svg{width:100%;height:auto!important}.so li{grid-template-columns:minmax(0,1fr)}.so span{flex-wrap:wrap;grid-area:auto}.th label{font-size:1.2em}
.rd{position:sticky;bottom:0;background:#EFF8F9;grid-template-columns:auto auto;justify-content:space-between;padding-inline:14px}.rd ol{display:none}.ws{aspect-ratio:auto;padding:18px 16px}.wk{grid-template-columns:1fr}.wt{grid-template-columns:1fr 84px}.wm{padding-inline:0}}
.bk-sw>summary em{font-style:normal}
@media (prefers-reduced-motion:no-preference){[data-v=lesson] .sn.on>*{animation:in .32s both}@keyframes in{from{opacity:0;transform:translateY(10px)}}}
@media print{@page{size:A4;margin:0}:root{color-scheme:light}html,body{background:#fff!important}body,main{display:block}.bk-top,.wb,.hjfoot,#les,.hj-watch{display:none!important}#sheet{display:block!important;background:none;padding:0}.ws{width:210mm;height:296mm;aspect-ratio:auto;padding:13mm 14mm 9mm;box-shadow:none;overflow:hidden}.ws,.ws *{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
'''
JS = r'''(function(){
var B=document.body,$=function(s){return document.querySelector(s)},A=function(s){return [].slice.call(document.querySelectorAll(s))},T=A('.bk-gr a'),L=$('#les'),S=A('.sn'),D=A('.rd ol button'),G=A('.rd ol>li'),nx=$('button.nx'),pv=$('.pv'),go=$('a.nx'),n=0;
/* 장면이 화면보다 길면 글자를 조금씩 줄여 맞춤 */
function fit(){var s=S[n];if(B.dataset.v!=='lesson'||innerWidth<=760){S.forEach(function(x){x.style.removeProperty('--f')});return}var f=1;s.style.setProperty('--f',1);while(f>.6&&(s.scrollHeight>s.clientHeight+1||s.scrollWidth>s.clientWidth+1)){f-=.03;s.style.setProperty('--f',f)}}
function sl(i){n=Math.max(0,Math.min(S.length-1,i));S.forEach(function(d,k){d.classList.toggle('on',k===n)});D.forEach(function(b,k){b.classList.toggle('dn',k<n);if(k===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});G.forEach(function(g){g.classList.toggle('on',!!g.querySelector('[aria-current]'))});pv.disabled=!n;nx.hidden=n===S.length-1;go.hidden=!nx.hidden;if(innerWidth<=760&&B.dataset.v==='lesson')scrollTo(0,0);fit()}
function show(v){if(v==='slides'||!/^(all|sheet)$/.test(v))v='lesson';B.dataset.v=v;T.forEach(function(t){if(t.dataset.p===v)t.setAttribute('aria-current','page');else t.removeAttribute('aria-current')});$('#gcF').hidden=v!=='lesson'||!document.documentElement.requestFullscreen;fit()}
A('[data-p]').forEach(function(t){t.addEventListener('click',function(e){e.preventDefault();if(document.fullscreenElement)document.exitFullscreen();history.replaceState(null,'','#'+t.dataset.p);show(t.dataset.p);scrollTo(0,0)})});addEventListener('hashchange',function(){show(location.hash.slice(1))});
nx.onclick=function(){sl(n+1)};pv.onclick=function(){sl(n-1)};D.forEach(function(b,k){b.onclick=function(){sl(k)}});addEventListener('resize',fit);
addEventListener('keydown',function(e){if(B.dataset.v!=='lesson'||e.altKey||e.ctrlKey||e.metaKey||/TEXTAREA|INPUT/.test(e.target.tagName))return;if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();sl(n+1)}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();sl(n-1)}});
$('#gcF').onclick=function(){if(document.fullscreenElement)document.exitFullscreen();else L.requestFullscreen()};
addEventListener('click',function(e){A('details[open]').forEach(function(d){if(!d.contains(e.target))d.open=false})});
/* 생각 칸: 이 기기에만 저장(예전과 같은 열쇠) */
var KEY='hj-gced-v1',st={};try{st=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
A('textarea[data-key]').forEach(function(t){t.value=st[t.dataset.key]||'';t.addEventListener('input',function(){try{st=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}st[t.dataset.key]=t.value;try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}})});
/* 고르기, 나누기, 확인 문제: 답과 풀이는 단추에 */
function fb(p,ok,w){p.classList.toggle('g',ok);p.classList.toggle('r',!ok);p.textContent=w}
A('.op button').forEach(function(b){b.onclick=function(){var s=b.closest('.sn'),ok=b.dataset.ok==='1';[].forEach.call(s.querySelectorAll('.op button'),function(x){x.classList.remove('ok','no')});b.classList.add(ok?'ok':'no');fb(s.querySelector('.fb'),ok,b.dataset.w||(ok?'맞아요!':'다시 생각해 봐요.'));fit()}});
A('.so button').forEach(function(b){b.onclick=function(){var l=b.closest('li'),u=l.parentNode,ok=b.dataset.ok==='1',p=l.querySelector('p');[].forEach.call(l.querySelectorAll('button'),function(x){x.classList.remove('ok','no')});b.classList.add(ok?'ok':'no');l.dataset.ok=ok?'1':'';p.className='fb '+(ok?'g':'r');p.textContent=ok?l.dataset.w:'다시 생각해 봐요.';var k=u.querySelectorAll('li[data-ok="1"]').length,f,N=u.children.length;f=u.parentNode.querySelector('.all');fb(f,k===N,k===N?'모두 바르게 나누었어요!':'');fit()}});
A('.sd button').forEach(function(b){b.onclick=function(){A('.sd button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('.sdg').innerHTML='<b>'+b.dataset.t+'</b> '+b.dataset.w}});
/* 활동지 */
var ws=$('.ws'),kb=$('#gcK');function key(on){ws.classList.toggle('ke',on);kb.setAttribute('aria-pressed',on);kb.textContent=on?'정답 숨기기':'정답과 예시 보기'}kb.onclick=function(){key(!ws.classList.contains('ke'))};
A('[data-pr]').forEach(function(b){b.onclick=function(){var was=ws.classList.contains('ke');key(b.dataset.pr==='key');addEventListener('afterprint',function f(){removeEventListener('afterprint',f);key(was)});window.print()}});
show(location.hash.slice(1));sl(0);if(document.fonts)document.fonts.ready.then(fit);
})();'''

def tx(p): return f'<div class="tx">{p}</div>' if p else ''
def head(c): return f'<div class="hd"><h2>{c["h"]}</h2>{tx(c.get("p"))}</div>'
def fbk(k=''): return f'<p class="fb {k}" aria-live="polite"></p>'
def rings(o):
    h = ''; n = len(o['items']); R = 300
    for i, (t, c) in enumerate(reversed(o['items'])):
        r = R - i * 50 if i < n - 1 else 52; cy = 600 - r; c = f'color-mix(in srgb,{c} 74%,#fff)'
        h += f'<circle cx="300" cy="{cy}" r="{r}" fill="{c}" stroke="#fff" stroke-width="3"/><text x="300" y="{cy - r + 34 if i < n - 1 else cy + 9}" fill="#141A26">{t}</text>'
    return f'<svg viewBox="0 0 600 600" role="img" aria-label="{E(", ".join(t for t, _ in o["items"]))}">{h}</svg>'

def scene(t, c, im):
    """배우기와 해 보기 한 칸 → 장면 하나"""
    w = c.get('w') or {}; k = w.get('w')
    if not k: return f'<div class="tw"><div><h2>{c["h"]}</h2><img src="{im}" alt=""></div>{tx(c["p"])}</div>'
    if k == 'cards':
        it = [(EMO.sub('', x['t']), x) for x in w['items']]; pc = all(a in PIC for a, _ in it)
        return head(c) + f'<ul class="cd{"" if pc else " np"}" style="--n:{len(it)}">' + ''.join('<li>' + (f'<img src="{uri("c-" + PIC[a])}" alt="">' if pc else '') + f'<strong>{a}</strong>' + (f'<small>{x["sub"]}</small>' if x.get('sub') else '') + f'<p>{x["d"]}</p></li>' for a, x in it) + '</ul>'
    if k == 'table':
        rows = [[re.sub(r'^[①②③④⑤] ', lambda m: f'{"①②③④⑤".index(m[0][0]) + 1}. ', x) for x in r] for r in w['rows']]
        return head(c) + f'<table{" class=long" if len(rows) > 6 else ""}><thead><tr>' + ''.join(f'<th>{x}</th>' for x in w['head']) + '</tr></thead><tbody>' + ''.join('<tr>' + ''.join(f'<td>{x}</td>' for x in r) + '</tr>' for r in rows) + '</tbody></table>'
    if k == 'html':   # 5번 주제의 '고정관념 → 편견 → 차별'
        a = [x for x in re.findall(r'<th>(.*?)</th>', w['h']) if x != '→']; b = [x for x in re.findall(r'<td>(.*?)</td>', w['h']) if x]; assert len(a) == len(b) == 3, t['no']
        return head(c) + '<ol class="fl">' + ''.join(f'<li><strong>{x}</strong><p>{y}</p></li>' for x, y in zip(a, b)) + '</ol>'
    if k == 'circles': return f'<div class="rg"><div>{head(c)}' + (f'<p class="cap" style="margin-top:1em">{w["cap"]}</p>' if w.get('cap') else '') + f'</div>{rings(w)}</div>'
    if k == 'sdg': return head(c) + '<div class="sd">' + ''.join(f'<button type="button" aria-pressed="false" style="--k:{a};--i:{ink(a)}" data-t="목표 {i}. {b}." data-w="{d}"><b>{i}</b>{b}</button>' for i, (a, b, d) in enumerate(SDG, 1)) + f'</div><p class="sdg" aria-live="polite">{w.get("cap") or "목표를 눌러 보세요."}</p>'
    if k == 'pick': return f'<p class="kh">{c["h"]}</p>' + tx(c.get('p')) + f'<h2 style="font-size:1.75em">{w["q"]}</h2><ul class="op">' + ''.join(f'<li><button type="button" data-ok="{int(x[2])}" data-w="{E(cl(x[1]))}"><i>{i}</i>{x[0]}</button></li>' for i, x in enumerate(w['o'], 1)) + '</ul>' + fbk()
    if k == 'sort': return head(c) + '<ul class="so">' + ''.join(f'<li data-w="{E(cl(x[2])) if len(x) > 2 and x[2] else "맞아요!"}"><b>{x[0]}</b><span>' + ''.join(f'<button type="button" data-ok="{int(j == x[1])}">{q}</button>' for j, q in enumerate(w['cats'])) + '</span><p aria-live="polite"></p></li>' for x in w['items']) + '</ul>' + fbk('all')
    if k == 'think': i = f'{t["no"]:02d}-{w["id"]}'; return f'<p class="kh">{c["h"]}</p>' + tx(c.get('p')) + f'<div class="th"><label for="q{i}">{w["q"]}</label><textarea id="q{i}" data-key="{i}" placeholder="{E(cl(w.get("ph") or "내 생각을 써 보세요."))}"></textarea>' + (f'<p class="cap">{w["cap"]}</p>' if w.get('cap') else '') + '</div>'
    raise SystemExit(f'모르는 활동 {k}')

def link(m):
    from urllib.parse import quote; q = quote(m.get('q') or re.sub('[「」]', '', m['t']) + (' ' + m['by'] if m['kind'] == 'book' else ''))
    return ('https://www.google.com/search?q=' if m['kind'] == 'book' else 'https://www.youtube.com/results?search_query=') + q

def sheet(t, im):
    h = ''
    for n, x in enumerate(t['sheet'], 1):
        q = f'<p><i>{n}</i>{x["q"]}</p>'; a = x.get('a')
        if x['k'] == 'choice': h += f'<div class="wi">{q}<div class="wo">' + ''.join(f'<span{" class=a" if i == a else ""}>{"①②③④⑤"[i]} {o}</span>' for i, o in enumerate(x['o'])) + '</div></div>'
        elif x['k'] == 'match': h += f'<div class="wi">{q}<div class="wm"><div>' + ''.join(f'<p>{o} ●</p>' for o in x['l']) + '</div><div>' + ''.join(f'<p>● {o}</p>' for o in x['r']) + f'</div></div><p class="an">정답: {a}</p></div>'
        else: l = len(x.get('lab') or []) or x.get('lines', 2); h += f'<div class="wi wr" style="--g:{l}">{q}<div class="wl">' + ''.join(f'<i>{z}</i>' for z in x.get('lab') or [''] * l) + '</div>' + (f'<p class="an">{"예시" if x.get("ex") else "정답"}: {", ".join(a) if isinstance(a, list) else a}</p>' if a else '') + '</div>'
    return (f'<article class="ws"><header class="wt"><div><p>세계시민교육 {t["no"]}. {grp(t["no"])[3]}</p><h2>{t["title"]}</h2><p class="nm">학년 ____ 반 ____ 번 &nbsp; 이름 ______________</p></div><img src="{im}" alt=""></header>'
            f'<div class="wk"><b>핵심 정리</b><ul>' + ''.join(f'<li>{s}</li>' for s in t['sum']) + f'</ul></div>{h}<p class="wf">만든 사람: 초등교사 홍지희</p></article>')

def page(t):
    g = grp(t['no']); im = uri(f't{t["no"]:02d}'); i = t['no'] - 1; P = []; add = lambda k, h: P.append((k, h))
    add('처음', f'<div class="cv"><div><p class="ar">{t["no"]}. {g[3]}</p><h1>{t["title"]}</h1><p class="go">{t["goal"]}</p><p class="un">유네스코 주제: {", ".join(UNT[n] for n in t["un"])}<br>배움 영역: {", ".join(DOM[d] for d in t["dom"])}</p></div><img src="{im}" alt="" width="640" height="480"></div>')
    for c in t['learn']: add('배우기', scene(t, c, im))
    for c in t['act']: add('해 보기', scene(t, c, im))
    for n, q in enumerate(t['quiz'], 1):
        add('확인 문제', f'<p class="kh">확인 문제 {n}</p><h2 style="font-size:1.75em">{q["q"]}</h2><ul class="op{"" if max(map(len, q["o"])) > 26 else " o2"}">' + ''.join(f'<li><button type="button" data-ok="{int(k == q["a"])}" data-w="{E("맞아요! " + cl(q.get("e") or "")).strip() if k == q["a"] else "다시 생각해 봐요."}"><i>{k + 1}</i>{o}</button></li>' for k, o in enumerate(q['o'])) + '</ul>' + fbk())
    bk = f'../gced-books/{fname(t)[:-5]}/'
    add('볼 자료', '<div class="hd"><h2>함께 볼 자료</h2><p class="cap">누르면 검색 결과가 열려요. 선생님이 먼저 보고 학년에 맞는 것을 골라 주세요.</p></div><div class="me">' + ''.join(f'<div><strong>{m["t"]}</strong><small>{"책" if m["kind"] == "book" else "영상"}, {m["by"]}</small><p>{m["why"]}</p><a href="{link(m)}" target="_blank" rel="noopener">찾아보기</a></div>' for m in t['media'])
        + f'<div><strong>이 주제로 함께 읽을 책</strong><small>책 소개와 이야기 나눌 질문</small><p><a href="{bk}low.html">1·2학년 책</a><br><a href="{bk}mid.html">3·4학년 책</a><br><a href="{bk}high.html">5·6학년 책</a></p></div></div>')
    add('정리', f'<div class="tw fi"><div><h2>오늘 배운 것</h2><img src="{im}" alt=""></div><ul>' + ''.join(f'<li>{s}</li>' for s in t['sum']) + '</ul></div>')
    dots = []
    for k, _ in P:
        if not dots or dots[-1][0] != k: dots.append([k, 0])
        dots[-1][1] += 1
    no = 0; rd = ''
    for k, m in dots: rd += '<li><div>' + ''.join(f'<button type="button" aria-label="{k}{f" {j + 1}" if m > 1 else ""}"></button>' for j in range(m)) + f'</div>{k}</li>'
    sw = ''.join(f'<div style="--k:{q[2]}"><b>{q[3]}</b>' + ''.join(f'<a href="{fname(x)}"{" aria-current=page" if x is t else ""}>{x["no"]}. {x["title"]}</a>' for x in TOPICS if q[0] <= x['no'] <= q[1]) + '</div>' for q in GROUPS)
    nxt = f'<a href="{fname(TOPICS[i + 1])}" aria-label="다음 주제: {TOPICS[i + 1]["title"]}"><span class="flx">다음 주제</span>{{i:next}}</a>' if i + 1 < len(TOPICS) else ''
    pre = f'<a href="{fname(TOPICS[i - 1])}" aria-label="앞 주제: {TOPICS[i - 1]["title"]}">{{i:prev}}</a>' if i else ''
    body = (f'<header class="bk-top"><a href="index.html" aria-label="세계시민교육 마을로">{{i:back}}<span class="bk-hide">세계시민교육</span></a><i aria-hidden="true"></i><details class="bk-pop bk-sw"><summary><em>{t["title"]}</em>{{i:down}}</summary><div class="swb"><div class="sw">{sw}</div></div></details><i aria-hidden="true"></i>'
            '<nav class="bk-gr" aria-label="보기"><a href="#lesson" data-p="lesson">수업<span class="flx">화면</span></a><a href="#all" data-p="all">모아<span class="flx">보기</span></a><a href="#sheet" data-p="sheet">활동지</a></nav><span class="bk-sp"></span>'
            f'<span class="pn">{pre}{nxt}</span><button type="button" id="gcF">{{i:full}}<span class="flx">크게 띄우기</span></button></header>\n<main>\n<section id="les"><div class="sl">' + ''.join(f'<section class="sn" aria-label="{k}">{h}</section>' for k, h in P)
            + '<p class="nt">주제 틀: 유네스코 「세계시민교육: 주제와 학습 목표」(2015). 화면에 쓴 글은 이 기기에만 남아요.</p></div><div class="rd"><button type="button" class="pv">{i:prev}앞으로</button><ol>' + rd + '</ol><button type="button" class="nx">이어서{i:next}</button><a class="nx" href="#sheet" data-p="sheet" hidden>활동지{i:next}</a></div></section>\n'
            f'<section id="sheet"><div class="wb"><button type="button" class="go" data-pr="blank">활동지 인쇄</button><button type="button" data-pr="key">정답 인쇄</button><button type="button" id="gcK" aria-pressed="false">정답과 예시 보기</button></div>{sheet(t, im)}</section>\n</main>')
    return fname(t), f'{t["no"]}. {t["title"]} · 세계시민교육', kit.icons(wj(cl(body))), CSS.replace('COL', g[2], 1), t['goal']

def write(a):
    path, title, body, css, goal = a; out = OUT / path; old = out.read_text(encoding='utf-8') if out.exists() else ''
    f = kit.font(re.sub(r'data:[^"\')]+', '', title + body + JS + kit.FOOT), old)
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{title} · 초등교사 홍지희</title>\n<meta name="description" content="{E(goal)}">\n<meta name="hj-notheme" content="1">\n<style>{f}\n{kit.rd(kit.HERE / "base.css")}\n{css}</style></head><body data-v="lesson">\n{body}\n{kit.FOOT}\n<script>{JS}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return 0
    out.write_text(s, encoding='utf-8'); return 1

# ── 메뉴: 지구촌 마을 ──
Q = 'html:not(#a):not(#b):not(#c) body main '
MCSS = f'''
{Q}h2.hj-gold{{display:none!important}}
{Q}.gv{{margin:0 0 24px;font-size:17px;color:#141A26}}
{Q}.gv-s{{display:flex;flex-wrap:wrap;align-items:end;gap:0 2px;margin:0 0 12px;border-bottom:1px solid #CDD4DE}}{Q}.gv-s button{{border:0;background:none;border-radius:0;box-shadow:none;padding:9px 12px 13px;font:inherit;font-size:18px;font-weight:600;color:#515C6E;cursor:pointer}}{Q}.gv-s button:hover{{color:#141A26}}{Q}.gv-s button[aria-pressed=true]{{color:#141A26;font-weight:800;box-shadow:inset 0 -4px 0 #14213D}}{Q}.gv-s span{{margin-left:auto;padding:9px 4px 13px;font-size:16px;color:#3C475B}}
{Q}.gv-m{{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:30px 0;padding:26px 22px 34px;border-radius:14px;background:linear-gradient(#D3ECF2,#C3E4EC)}}
{Q}.gv-g{{grid-column:span var(--n);min-width:0}}{Q}.gv-g h2{{margin:0;padding:0 10px;border:0;font-size:21px;font-weight:800;line-height:1.3;letter-spacing:-.03em;color:var(--c);white-space:nowrap}}{Q}.gv-g h2::before{{content:none}}{Q}.gv-g>p{{margin:0;padding:0 10px;font-size:16px;color:#2F3E50;max-width:none}}
{Q}.gv-l{{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:16px 0;list-style:none;margin:0;padding:0}}{Q}.gv-l li{{position:relative}}{Q}.gv-l li::before{{content:"";position:absolute;left:0;right:0;top:92px;border-top:5px dotted #fff}}{Q}.gv-l li:first-child::before{{left:50%}}{Q}.gv-l li:last-child::before{{right:50%}}
{Q}.gv-l a{{position:relative;display:block;height:100%;color:inherit;text-decoration:none;text-align:center}}{Q}.gv-l img{{display:block;width:calc(100% + 12px);max-width:none;margin:14px -6px 0;height:auto;aspect-ratio:4/3;object-fit:contain;object-position:center bottom;transition:transform .2s,filter .2s;filter:drop-shadow(0 9px 6px #3C7F9155)}}{Q}.gv-l a:is(:hover,:focus-visible) img{{transform:translateY(-7px);filter:drop-shadow(0 16px 8px #3C7F9150)}}
{Q}.gv-l strong{{display:block;padding:8px 6px 0;font-size:17.5px;font-weight:800;line-height:1.3;letter-spacing:-.035em;text-wrap:balance}}{Q}.gv-l small{{display:block;padding:2px 6px 0;font-size:15px;line-height:1.35;color:#2F3E50}}{Q}.gv-l a:hover strong{{color:var(--c)}}{Q}.gv-l li.off{{opacity:.3}}
{Q}.gv-b{{display:grid;grid-template-columns:minmax(0,190px) minmax(0,1fr);gap:0 14px;align-items:center;align-content:center;padding-left:26px;border-left:5px dotted #fff}}{Q}.gv-b img{{display:block;width:100%;height:auto;filter:drop-shadow(0 9px 6px #3C7F9155)}}{Q}.gv-b h2,{Q}.gv-b p{{padding:0!important}}{Q}.gv-b a{{display:inline-block;margin-top:8px;font-size:17px;font-weight:800;color:#7A4A0A;text-underline-offset:5px}}
@media (max-width:1180px){{{Q}.gv-m{{grid-template-columns:repeat(6,minmax(0,1fr))}}{Q}.gv-g{{grid-column:1/-1}}{Q}.gv-l{{grid-template-columns:repeat(6,minmax(0,1fr))}}{Q}.gv-b{{border:0;padding-left:10px;grid-template-columns:170px 1fr;order:9}}}}
@media (max-width:820px){{{Q}.gv-l{{grid-template-columns:repeat(3,minmax(0,1fr))}}{Q}.gv-l li::before{{display:none}}{Q}.gv-m{{padding:20px 10px}}}}
@media (max-width:520px){{{Q}.gv{{margin-inline:-6px}}{Q}.gv-l{{grid-template-columns:1fr 1fr}}{Q}.gv-l img{{margin-top:0}}{Q}.gv-s button{{padding:8px 9px 11px;font-size:17px}}{Q}.gv-s span{{margin:0;padding:6px 9px 12px}}{Q}.gv-b{{grid-template-columns:110px 1fr}}}}'''
MJS = '''(function(){var B=[].slice.call(document.querySelectorAll('.gv-s button'));B.forEach(function(b){b.onclick=function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});var k=b.dataset.k,n=0;document.querySelectorAll('.gv-l li').forEach(function(l){var on=!k||l.dataset.d.indexOf(k)>-1;l.classList.toggle('off',!on);if(on)n++});document.querySelector('.gv-s span').textContent=k?b.dataset.w+', 주제 '+n+'개':'이 주제가 기르는 힘으로 골라 볼 수 있어요.'}})})()'''
DW = {'인지': '세계와 지구촌 문제를 알고 생각해요', '사회정서': '다른 사람과 함께 느끼고 존중해요', '행동': '책임 있게 실천하고 참여해요'}
def menu():
    f = OUT / 'index.html'; s = f.read_text(encoding='utf-8')
    a = s.index('<!--/hj-hero-->') + len('<!--/hj-hero-->'); b = s.index('📖 책으로 만나는 세계시민교육'); b = s.rindex('<h2', 0, b)
    li = lambda t: f'<li data-d="{" ".join(t["dom"])}"><a href="{fname(t)}"><img src="img/t{t["no"]:02d}.webp" alt="" width="640" height="480"{" loading=lazy" if t["no"] > 12 else ""}><strong>{t["title"]}</strong><small>{SH[t["no"]]}</small></a></li>'
    gs = [f'<section class="gv-g" style="--n:{q[1] - q[0] + 1};--c:{q[2]}" id="g{i}"><h2>{q[3]}</h2><p>{q[4]}</p><ul class="gv-l">' + ''.join(li(t) for t in TOPICS if q[0] <= t['no'] <= q[1]) + '</ul></section>' for i, q in enumerate(GROUPS, 1)]
    gs.insert(3, '<section class="gv-g gv-b" style="--n:4;--c:#7A4A0A"><img src="img/books.webp" alt="" width="640" height="480"><div><h2>주제마다 함께 읽을 책</h2><p>스무 주제와 이어지는 책을 1·2학년, 3·4학년, 5·6학년으로 나누어 소개해요. 이야기 나눌 질문과 활동지도 있어요.</p><a href="../gced-books/index.html">책 고르러 가기</a></div></section>')
    blk = (f'\n<!--gv-menu--><style>{MCSS}</style><div class="gv"><div class="gv-s" role="group" aria-label="배움 영역 고르기"><button type="button" data-k="" aria-pressed="true">모든 주제</button>' + ''.join(f'<button type="button" data-k="{k}" data-w="{DW[k]}" aria-pressed="false">{v}</button>' for k, v in DOM.items())
           + f'<span>이 주제가 기르는 힘으로 골라 볼 수 있어요.</span></div><div class="gv-m">{"".join(gs)}</div></div><script>{MJS}</script><!--/gv-menu-->\n')
    # 원래 카드는 숨겨 둠(교육 프로그램 펼침 메뉴와 개인 자료방 묶음이 읽음)
    gold = ''.join(f'<h2 class="hj-gold">{q[3]}</h2><div class="grid hj-gold">' + ''.join(f'<a class="card" href="{fname(t)}"><span class="tag" style="--c:{q[2]}">주제 {t["no"]:02d}</span><span class="nm">{E(t["title"])}</span><span class="de">{SH[t["no"]]}</span></a>' for t in TOPICS if q[0] <= t['no'] <= q[1]) + '</div>\n' for q in GROUPS)
    rest = re.sub(r'<h2(?: class="hj-gold")?>', '<h2 class="hj-gold">', s[b:], count=1); rest = re.sub(r'<div class="grid(?: hj-gold)? g3 three">', '<div class="grid hj-gold g3 three">', rest, count=1)
    s = re.sub(r'<style id="gc-tk5">.*?</style>', '', s[:a] + blk + gold + rest, flags=re.S)
    s = re.sub(r'<p class="sub">.*?</p>', '<p class="sub">스무 곳을 찾아가며 세계시민을 배우는 지구촌 마을. 3~6학년</p>', s, count=1, flags=re.S)
    if s != f.read_text(encoding='utf-8'): f.write_text(s, encoding='utf-8')

def main():
    ps = [page(t) for t in TOPICS]; menu()
    try:   # 모든 쪽의 글자로 한 번 줄여 두면 쪽마다 자르는 일이 빨라짐
        f = kit.font(re.sub(r'data:[^"\')]+', '', ''.join(a[1] + a[2] for a in ps) + JS + kit.FOOT)); small = base64.b64decode(re.search(r'base64,([^)]+)\)', f)[1]); kit._src = lambda: small
    except (TypeError, AttributeError): pass
    with ProcessPoolExecutor(4) as ex: n = sum(ex.map(write, ps))
    print(f'세계시민교육: 메뉴 1, 주제 {len(ps)}쪽(바뀜 {n})')
if __name__ == '__main__': main()
