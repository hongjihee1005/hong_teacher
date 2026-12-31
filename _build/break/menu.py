#!/usr/bin/env python3
"""쉬는 시간 메뉴 일곱 쪽의 그림 묶음 만들기(2026-12-26 재디자인).

    python3 _build/break/menu.py && python3 _build/theme/apply_theme.py break/index.html break/sudoku/index.html …

- break/index.html: 일곱 놀이를 그림 카드로, 카드마다 학년(판 놀이는 놀이) 줄 — 쉬는 시간에서 한 번에 그 학년으로 감
- break/{sudoku,coloring,maze,spot,hidden,board}/index.html: 학년(놀이)마다 진짜 자료 그림 카드
- <!--bk-menu--> 사이만 바꿈. 원래 카드 묶음은 .hj-gold로 숨겨 둠(펼침 메뉴·수학 사이트·개인 자료방이 읽으므로 지우지 말 것)
- 그림은 cover/*.webp(covers.js로 찍고 covers.py로 줄임)
"""
import base64, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
uri = lambda n: 'data:image/webp;base64,' + base64.b64encode((HERE / 'cover' / f'{n}.webp').read_bytes()).decode()
GR = [(f'g{n}.html', f'{n}학년') for n in range(1, 7)]
BD = [('omok.html', '오목'), ('baduk.html', '바둑'), ('connect4.html', '사목'), ('othello.html', '오셀로'), ('janggi.html', '장기')]
ROOMS = [  # 폴더, 이름, 한 줄, 갈 곳
 ('sudoku', '스도쿠', '줄마다 수를 하나씩', GR), ('maze', '미로찾기', '벽 미로와 조건 미로', GR), ('spot', '틀린 그림 찾기', '두 그림에서 다른 곳', GR), ('hidden', '숨은 그림 찾기', '그림 속에 숨은 물건', GR),
 ('coloring', '컬러링', '색연필로 칸 채우기', GR), ('origami', '종이접기', '한 단계씩 따라 접기', GR), ('board', '판 놀이', '컴퓨터나 친구와 한 판', BD)]
SUB = {  # 학년마다 한 줄
 'sudoku': ['4×4 판', '4×4 판, 빈칸 더 많이', '6×6 판', '6×6 판, 빈칸 더 많이', '9×9 판', '9×9 판, 빈칸 더 많이'],
 'coloring': ['큼직한 사물과 도형', '무늬를 더한 사물', '되풀이 무늬, 쉬운 만다라', '촘촘한 무늬와 만다라', '여러 겹 만다라', '정교한 만다라'],
 'maze': ['작은 미로, 과일과 동물', '뛰어 세기와 덧셈', '원형 미로와 곱셈구구', '큰 수, 소수, 배수', '약수와 배수, 분수', '비와 비율, 큰 미로'],
 'spot': ['다른 곳 3~8군데', '다른 곳 3~8군데', '다른 곳 4~9군데', '다른 곳 4~9군데', '다른 곳 5~10군데', '다른 곳 5~10군데'],
 'hidden': ['숨은 물건 8가지부터'] * 3 + ['숨은 물건 12가지까지'] * 3,
 'origami': ['우리 집, 펭귄, 여우 얼굴', '튤립, 왕관, 병아리', '종이비행기, 종이배, 셔츠', '하트, 물풍선, 백조', '점프 개구리, 나비, 연꽃', '종이학, 소노베 큐브, 연학'],
 'board': ['다섯 개를 먼저 잇기', '돌을 잡고 집 짓기', '떨어뜨려 네 개 잇기', '사이에 끼워 뒤집기', '말을 움직여 궁 잡기']}
BG = {'sudoku': '#E4E9F0', 'coloring': '#DCDCDF', 'maze': '#123B35', 'spot': '#F9CF4A', 'hidden': '#BFE0E8', 'origami': '#F3D9DC'}
LOOK = {'omok': '#3A2A20', 'baduk': '#26362D', 'connect4': '#1B2A55', 'othello': '#33303B', 'janggi': '#4B211C'}
CSS = '''
html:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .hj-hero{background:none!important;color:var(--c-ink,#141A26)!important;box-shadow:none!important}html:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .hj-hero::before,html:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .hj-hero::after{display:none!important}
html:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .hj-hero :is(h1,.crumb,.crumb a,.crumb span,.crumb svg){color:inherit!important}html:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6) body .hj-hero h1{font-size:clamp(34px,3.3vw,56px)!important;font-weight:800!important;letter-spacing:-.045em}
#bk{--p:var(--c-panel,#fff);--i:var(--c-ink,#141A26);--s:var(--c-mute,#5F6776);display:grid;gap:22px;margin-top:4px}
#bk.r6{grid-template-columns:repeat(12,minmax(0,1fr))}#bk.r6>*{grid-column:span 3}#bk.r6>:nth-child(-n+3){grid-column:span 4}#bk.g6{grid-template-columns:repeat(3,minmax(0,1fr))}#bk.b5{grid-template-columns:repeat(6,minmax(0,1fr))}#bk.b5>*{grid-column:span 2}#bk.b5>:nth-child(n+4){grid-column:span 3}
html:not(#z1):not(#z2):not(#z3) body main #bk :is(a,h2,p){margin:0;text-decoration:none}
#bk .c{position:relative;display:flex;flex-direction:column;overflow:hidden;border-radius:18px;background:var(--p);color:var(--i);box-shadow:0 1px 2px rgba(20,26,38,.1);transition:transform .16s,box-shadow .16s}
#bk .c:hover{transform:translateY(-4px);box-shadow:0 20px 30px -18px rgba(20,26,38,.5)}
#bk .im{display:block;overflow:hidden;background:var(--b)}
#bk .im img{display:block;width:100%;height:auto;aspect-ratio:2/1;object-fit:cover;object-position:50% 20%;transition:transform .3s}#bk.g6 .im img{object-fit:contain}
#bk .c:hover .im img{transform:scale(1.035)}
#bk .im.t{--h:clamp(104px,15.5vw,300px);height:var(--h);display:grid;place-items:center}#bk .im.t img{width:auto;height:calc(var(--h) * .92);aspect-ratio:auto;object-fit:fill;border-radius:3%;transform:perspective(900px) rotateX(40deg) rotateZ(-14deg);box-shadow:-9px 14px 0 -3px rgba(0,0,0,.45),-24px 40px 40px -8px rgba(0,0,0,.6)}#bk .c:hover .im.t img{transform:perspective(900px) rotateX(34deg) rotateZ(-11deg) scale(1.05)}
html:not(#z1):not(#z2):not(#z3) body main #bk .tx{display:flex;align-items:baseline;gap:4px 12px;flex-wrap:wrap;padding:16px 20px 18px;color:var(--i)}
html:not(#z1):not(#z2):not(#z3) body main #bk .tx b{font-size:22px;font-weight:800;letter-spacing:-.02em;line-height:1.3;color:var(--i)}
html:not(#z1):not(#z2):not(#z3) body main #bk .tx span{font-size:16px;line-height:1.4;color:var(--s)}
#bk.r6 .tx{padding-bottom:6px!important}
#bk .gr{display:grid;grid-template-columns:repeat(var(--n),1fr);margin-top:auto;padding:0 12px 12px}
html:not(#z1):not(#z2):not(#z3) body main #bk .gr a{display:grid;place-items:center;min-height:46px;border-radius:10px;font-size:16.5px;font-weight:700;color:var(--s);white-space:nowrap}
html:not(#z1):not(#z2):not(#z3) body main #bk .gr a:hover{background:color-mix(in srgb,var(--i) 9%,transparent);color:var(--i)}
html:not(#z1):not(#z2):not(#z3) body main #bk .gr a.me{color:var(--i);box-shadow:inset 0 0 0 2px var(--i)}
#bk a:focus-visible{outline:3px solid var(--i);outline-offset:-3px}
html:not(#z1):not(#z2):not(#z3) body main>#bk.r6~*:not(footer){display:none!important}
#bk .more{grid-column:1/-1!important;display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap}
html:not(#z1):not(#z2):not(#z3) body main #bk .more a{display:inline-flex;align-items:center;min-height:44px;font-size:17px;font-weight:700;color:var(--i);text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}
#bk .more span{font-size:16px;color:var(--s)}
@media (max-width:1280px){#bk.r6{grid-template-columns:repeat(2,minmax(0,1fr))}#bk.r6>*,#bk.r6>:nth-child(-n+3){grid-column:auto}#bk.r6>:last-child{grid-column:1/-1}#bk.r6>:last-child .im img{aspect-ratio:4/1}}
@media (max-width:960px){#bk.r6,#bk.g6{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}#bk.b5{grid-template-columns:1fr 1fr;gap:16px}#bk.b5>*,#bk.b5>:nth-child(n+4){grid-column:auto}}
@media (max-width:620px){#bk.r6{grid-template-columns:minmax(0,1fr)}#bk.r6>:last-child .im img{aspect-ratio:2/1}#bk.g6,#bk.b5{gap:12px}html:not(#z1):not(#z2):not(#z3) body main :is(#bk.g6,#bk.b5) .tx{padding:10px 12px 13px}html:not(#z1):not(#z2):not(#z3) body main :is(#bk.g6,#bk.b5) .tx b{font-size:19px}html:not(#z1):not(#z2):not(#z3) body main :is(#bk.g6,#bk.b5) .tx span{font-size:14px;flex-basis:100%}}
@media (prefers-reduced-motion:reduce){#bk *{transition:none!important}}
'''
ME = "<script>try{var g=localStorage.getItem('hj-grade');if(/^[1-6]$/.test(g))document.querySelectorAll('#bk .gr a[href$=\"/g'+g+'.html\"]').forEach(function(a){a.classList.add('me')})}catch(e){}</script>"

def wrap(cls, inner): return f'<!--bk-menu--><style>{CSS}</style>\n<div id="bk" class="{cls}">\n{inner}</div>{ME if cls == "r6" else ""}<!--/bk-menu-->\n'
def home():
    h = ''
    for d, n, sub, L in ROOMS:
        links = ''.join(f'<a href="{d}/{u}">{t}</a>' for u, t in L)
        h += (f'<div class="c"><a class="im" href="{d}/index.html" tabindex="-1" aria-hidden="true"><img src="{uri("room-" + d)}" width="720" height="450" alt=""></a>'
              f'<a class="tx" href="{d}/index.html"><b>{n}</b><span>{sub}</span></a><nav class="gr" style="--n:{len(L)}" aria-label="{n} 바로 가기">{links}</nav></div>\n')
    return wrap('r6', h)
def room(d):
    L = next(r[3] for r in ROOMS if r[0] == d); h = ''
    for i, (u, t) in enumerate(L):
        k = u[:-5]
        im = f'<span class="im t" style="--b:{LOOK[k]}"><img src="{uri("board-" + k)}" alt=""></span>' if d == 'board' else f'<span class="im" style="--b:{BG[d]}"><img src="{uri(d + "-" + k)}" width="400" height="300" alt=""></span>'
        h += f'<a class="c" href="{u}">{im}<span class="tx"><b>{t}</b><span>{SUB[d][i]}</span></span></a>\n'
    if d == 'board': h += '<p class="more"><span>바둑이 처음이라면</span><a href="../../special/baduk/index.html">바둑 학습관에서 차근차근 배우기</a></p>\n'
    return wrap('b5' if d == 'board' else 'g6', h)

def put(rel, blk, hide_heads=False, first=False):
    p = ROOT / rel; s = o = p.read_text(encoding='utf-8')
    s = re.sub(r'<!--bk-menu-->.*?<!--/bk-menu-->\n', '', s, flags=re.S)
    s = re.sub(r'<!--mg-tabs-->.*?<!--/mg-tabs-->\n?', '', s, flags=re.S)
    if hide_heads:   # 세 묶음 제목은 숨긴 카드와 함께 숨김
        s = re.sub(r'<h2 class="sec-h"(?: hidden)?>', '<h2 class="sec-h" hidden>', s); s = re.sub(r'<p class="gsub"(?: hidden)?>', '<p class="gsub" hidden>', s)
    i = min(x for x in (s.find('<h2 class="sec-h"'), s.find('<div class="grid')) if x > 0)
    s = s[:i] + blk + re.sub(r'<div class="grid( [^"]*?)?(?: hj-gold)?">', lambda m: f'<div class="grid{m[1] or ""} hj-gold">', s[i:], count=1 if first else 0)
    if s != o: p.write_text(s, encoding='utf-8')
    return s != o

if __name__ == '__main__':
    n = put('break/index.html', home(), True)
    for d in ('sudoku', 'coloring', 'maze', 'spot', 'hidden', 'board'): n += put(f'break/{d}/index.html', room(d))
    n += put('break/origami/index.html', room('origami'), first=True)   # 아래 '수업 시간에 함께 접기' 묶음은 그대로 보임
    print(f'쉬는 시간 메뉴 {n}쪽 바뀜')
