#!/usr/bin/env python3
"""음악이론 목록 common/music/index.html 본문을 사고전략 메뉴와 같은 모양으로 만들기 (2026-12-17)

    python3 _build/music/menu.py && python3 _build/theme/apply_theme.py common/music/index.html \
        && python3 _build/theme/apply_content_theme.py common/music/index.html

선생님: '음악 이론쪽 디자인을 사고전략쪽 디자인처럼 수정해서 올려줘.'
- 위: 영역 5개를 한 장의 흰 판(가는 줄로 다섯 칸)에 가는 큰 숫자 01~05와 짧은 색 선으로.
- 아래: 영역마다 큰 숫자 머리 + 주제 카드(꼬리표는 바탕 없는 작은 색 글자).
- 모양(CSS)은 _build/strategy/build.py의 TK5_CSS를 그대로 가져다 씀(두 메뉴가 늘 같도록).
- 바꾸는 곳: 영웅 띠(<!--/hj-hero-->) 뒤부터 꼬리말(<footer class="hjfoot">) 앞까지, 그리고 <style id="mu-tk5">.
주제를 더하면 아래 GROUPS의 주제 번호 범위만 고치면 됩니다(제목·설명은 topics_*.py에서 가져옴).
"""
import ast, html, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
from topics_a import T as A
from topics_b import T as B
from topics_c import T as C
TOPICS = A + B + C
E = html.escape
OUT = ROOT / 'common' / 'music' / 'index.html'

def tk5_css():
    tree = ast.parse((ROOT / '_build' / 'strategy' / 'build.py').read_text(encoding='utf-8'))
    for n in tree.body:
        if isinstance(n, ast.Assign) and any(getattr(t, 'id', '') == 'TK5_CSS' for t in n.targets):
            return ast.literal_eval(n.value)
    raise SystemExit('TK5_CSS를 찾지 못함')

# 영역 색: 사고전략 다섯 단계와 같은 잉크(밝은 화면 --c, 어두운 화면 --cd)
GROUPS = [
    dict(id='g1', lo=1, hi=7, name='악보 읽기', q='오선·계이름·음표·쉼표·박자', c='#6A44B5', cd='#B79BF0',
         p='처음이라면 여기부터 차례로 보세요.'),
    dict(id='g2', lo=8, hi=10, name='빠르기와 셈여림', q='빠르기말·셈여림표·나타냄표', c='#A9560F', cd='#F2A560'),
    dict(id='g3', lo=11, hi=14, name='음계와 화음', q='음계·장조와 단조·조표·화음', c='#2560A8', cd='#7DB1EE'),
    dict(id='g4', lo=15, hi=18, name='국악', q='장단·정간보·국악기·판소리와 민요', c='#B23656', cd='#F08AA3'),
    dict(id='g5', lo=19, hi=22, name='악기와 합주', q='서양 악기·오케스트라·목소리·음악의 짜임', c='#1B7456', cd='#5FCFA6'),
]

# 카드 아랫줄(핵심 낱말) — 예전 목록 카드의 글 그대로
DESC = {
    1: '오선, 덧줄, 높은음자리표, 낮은음자리표',
    2: '도레미파솔라시와 다라마바사가나, 계이름 맞히기',
    3: '온음표부터 16분음표까지, 박 세기',
    4: '온쉼표, 2분쉼표, 4분쉼표, 8분쉼표',
    5: '점음표 길이 계산, 붙임줄',
    6: '2박자, 3박자, 4박자, 8분의 6박자, 마디',
    7: '도돌이표, 1번 2번 괄호, D.C. D.S. Fine',
    8: 'Andante, Moderato, Allegretto, Allegro, accel. rit.',
    9: 'pp p mp mf f ff, 점점 세게',
    10: '이음줄, 스타카토, 테누토, 악센트',
    11: '음계, 온음과 반음, 장음계의 짜임',
    12: '밝은 장조와 어두운 단조 듣고 구별하기',
    13: '올림표 내림표 제자리표, 사장조 바장조',
    14: '으뜸화음, 버금딸림화음, 딸림화음',
    15: '덩 쿵 덕, 세마치장단, 굿거리장단',
    16: '정간보 읽는 순서, 황 태 중 임 남',
    17: '가야금 거문고 해금 대금 단소 피리, 사물놀이',
    18: '소리꾼과 고수, 추임새, 다섯 마당, 지역 민요',
    19: '현악기, 목관악기, 금관악기, 타악기',
    20: '악기 자리, 지휘, 교향곡과 협주곡',
    21: '소프라노부터 베이스까지, 합창, 돌림노래',
    22: '동기와 악절, 한도막 두도막, 론도, 변주곡',
}

def fname(t):
    return f't{t["no"]:02d}-{t["slug"]}.html'

def topics(g):
    return [t for t in TOPICS if g['lo'] <= t['no'] <= g['hi']]

def rng(g):
    return f'주제 {g["lo"]:02d}~{g["hi"]:02d}'

def panel():
    li = ''
    for i, g in enumerate(GROUPS, 1):
        li += (f'<li class="tk5-li" style="--c:{g["c"]};--cd:{g["cd"]}"><a class="tk5-a" href="#{g["id"]}">'
               f'<span class="tk5-n" aria-hidden="true">{i:02d}</span><span class="tk5-t"><span class="tk5-k">{rng(g)}</span>'
               f'<b>{E(g["name"])}</b><span class="tk5-q">{E(g["q"])}</span><span class="tk5-c">주제 {len(topics(g))}개</span></span></a></li>')
    return f'<ol class="tk5" aria-label="음악이론 영역 5개">{li}</ol>'

def section(i, g):
    p = f'<p class="tk5-p">{E(g["p"])}</p>' if g.get('p') else ''
    head = (f'<div class="tk5-hd" style="--c:{g["c"]};--cd:{g["cd"]}"><span class="tk5-big" aria-hidden="true">{i:02d}</span>'
            f'<div><p class="tk5-k">{rng(g)}</p><h2 id="h-{g["id"]}">{E(g["name"])}</h2><p class="tk5-q">{E(g["q"])}</p>{p}</div></div>')
    cards = ''.join(f'<a class="card" href="{fname(t)}"><span class="tag" style="--c:{g["c"]}">주제 {t["no"]:02d}</span>'
                    f'<span class="nm">{E(t["title"])}</span><span class="de">{E(DESC.get(t["no"], t["goal"]))}</span></a>' for t in topics(g))
    return f'<section class="tk5-sec" id="{g["id"]}">{head}<div class="grid">{cards}</div></section>'

def body():
    return ('\n<h2>영역으로 고르기</h2><p class="gsub">영역을 누르면 그 영역의 주제로 내려가요. 주제마다 배우기 · 해 보기 · 연습 문제 · 활동지 · 슬라이드가 있어요.</p>\n'
            + panel() + '\n' + '\n'.join(section(i, g) for i, g in enumerate(GROUPS, 1)) + '\n')

def main():
    s = OUT.read_text(encoding='utf-8')
    a = s.index('<!--/hj-hero-->') + len('<!--/hj-hero-->')
    b = s.index('<footer class="hjfoot">')
    s = s[:a] + body() + s[b:]
    css = ('main .tk5-sec{scroll-margin-top:84px}main .tk5-sec:first-of-type .tk5-hd{margin-top:44px}'
           'main .tk5-k{font-family:inherit}main .tk5-hd h2 small{display:none}html:not(#mz):not(#my):not(#mx):not(#mw):not(#mv) body main .tk5-sec .grid{row-gap:22px!important}')
    style = f'<style id="mu-tk5">{tk5_css()}{css}</style>'
    s = re.sub(r'<style id="mu-tk5">.*?</style>', '', s, flags=re.S)
    s = s.replace('<!--hj-theme-->', style + '<!--hj-theme-->', 1)
    OUT.write_text(s, encoding='utf-8')
    print('ok', OUT.relative_to(ROOT), sum(len(topics(g)) for g in GROUPS), '주제')

if __name__ == '__main__':
    main()
