#!/usr/bin/env python3
"""세계시민교육 목록 project/global/index.html 본문을 음악이론 목록과 같은 모양으로 만들기 (2026-12-18)

    python3 _build/gced/menu.py && python3 _build/theme/apply_theme.py project/global/index.html \
        && python3 _build/theme/apply_content_theme.py project/global/index.html

선생님: '음악이론에 있는 것처럼 디자인 바꾸기' + 음악이론 목록의 번호 카드(01~05) 그림 → '둘 다'(목록 화면과 주제 화면).
- 위: 영역 5개를 한 장의 흰 판(가는 줄로 다섯 칸)에 가는 큰 숫자 01~05와 짧은 색 선으로.
- 아래: 영역마다 큰 숫자 머리 + 주제 카드(꼬리표는 바탕 없는 작은 색 글자).
- 모양(CSS)은 _build/strategy/build.py의 TK5_CSS를 그대로 가져다 씀(음악이론·사고전략 목록과 늘 같도록).
- 영역 색은 주제 화면과 같은 build.py AREA_INK.
- 바꾸는 곳: 영웅 띠(<!--/hj-hero-->) 뒤부터 '📖 책으로 만나는 세계시민교육' 제목 앞까지, 그리고 <style id="gc-tk5">.
  책 묶음과 출처 줄은 그대로 둠. 알약(999px) 모양이던 책 메뉴·경로·연락처·의견 단추는 네모(10px)로.
주제를 더하면 아래 GROUPS의 이름과 DESC만 고치면 됩니다(번호 범위·색은 AREA_INK, 제목은 topics_*.py).
"""
import ast, html, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
from topics_a import T as A
from topics_b import T as B
from topics_c import T as C
from build import AREA_INK, fname
TOPICS = A + B + C
E = html.escape
OUT = ROOT / 'project' / 'global' / 'index.html'

def tk5_css():
    tree = ast.parse((ROOT / '_build' / 'strategy' / 'build.py').read_text(encoding='utf-8'))
    for n in tree.body:
        if isinstance(n, ast.Assign) and any(getattr(t, 'id', '') == 'TK5_CSS' for t in n.targets):
            return ast.literal_eval(n.value)
    raise SystemExit('TK5_CSS를 찾지 못함')

NAMES = [
    dict(name='세계시민교육 첫걸음', q='세계시민의 뜻 · 유네스코 세 영역과 9가지 주제 · 서로 이어진 지구촌', p='처음이라면 여기부터 차례로 보세요.'),
    dict(name='정체성·다양성·인권', q='여러 겹의 나 · 문화 다양성 · 편견과 차별 · 세계인권선언 · 어린이의 권리'),
    dict(name='지구촌 문제와 평화', q='빈곤과 불평등 · 난민 · 갈등과 평화 · 국제기구와 NGO'),
    dict(name='지속가능발전(SDGs)', q='SDGs 17가지 목표 · 기후 변화 · 물 · 책임 있는 소비 · 생물 다양성'),
    dict(name='참여와 실천', q='디지털 세계시민 · 함께 목소리 내기 · 나의 실천 계획'),
]
GROUPS = [dict(id=f'g{i}', lo=lo, hi=hi, c=c, cd=cd, **NAMES[i - 1]) for i, (lo, hi, c, cd) in enumerate(AREA_INK, 1)]

# 카드 아랫줄(핵심 낱말) — 예전 목록 카드의 글 그대로
DESC = {
    1: '세계시민의 뜻, 알기·느끼기·행동하기, 유네스코 9가지 주제',
    2: '세계화, 상호 의존, 내 물건은 어디에서 왔을까',
    3: '정체성, 나 → 가족 → 학교 → 나라 → 지구촌',
    4: '문화가 다른 까닭, 문화 상대주의',
    5: '고정관념 → 편견 → 차별, “정말 그럴까?”',
    6: '차별과 배려, 성평등, 차별을 보았을 때',
    7: '인권의 특징, 1948 세계인권선언 30개 조항',
    8: '유엔아동권리협약, 생존·보호·발달·참여권',
    9: '빈곤과 불평등의 까닭, 빈곤의 악순환',
    10: '난민의 뜻, 세계 난민의 날, 가방 하나',
    11: '적극적 평화, 나 전달법, 갈등 풀기 4단계',
    12: '유엔, 유니세프·유네스코·WHO·UNHCR, NGO',
    13: '지속가능발전, 17가지 목표, 아무도 소외되지 않게',
    14: '온실 효과, 지구 온난화, 파리 협정, 기후 행동',
    15: '세계의 물 문제, SDGs 6번, 물 아끼기',
    16: '공정무역, 거절하기·줄이기·다시 쓰기·재활용',
    17: '생물 다양성, 바다 플라스틱, 숲 지키기',
    18: '사이버 예절, 개인정보, 사실 확인, 저작권',
    19: '말랄라·그레타 툰베리, 캠페인 계획하기',
    20: '좋은 실천 계획, 실천 기록표',
}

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
    return f'<ol class="tk5" aria-label="세계시민교육 영역 5개">{li}</ol>'

def section(i, g):
    p = f'<p class="tk5-p">{E(g["p"])}</p>' if g.get('p') else ''
    head = (f'<div class="tk5-hd" style="--c:{g["c"]};--cd:{g["cd"]}"><span class="tk5-big" aria-hidden="true">{i:02d}</span>'
            f'<div><p class="tk5-k">{rng(g)}</p><h2 id="h-{g["id"]}">{E(g["name"])}</h2><p class="tk5-q">{E(g["q"])}</p>{p}</div></div>')
    cards = ''.join(f'<a class="card" href="{fname(t)}"><span class="tag" style="--c:{g["c"]}">주제 {t["no"]:02d}</span>'
                    f'<span class="nm">{E(t["title"])}</span><span class="de">{E(DESC.get(t["no"], t["goal"]))}</span></a>' for t in topics(g))
    return f'<section class="tk5-sec" id="{g["id"]}">{head}<div class="grid">{cards}</div></section>'

def body():
    return ('\n<h2>영역으로 고르기</h2><p class="gsub">영역을 누르면 그 영역의 주제로 내려가요. 주제마다 배우기 · 생각하고 해 보기 · 확인 문제 · 활동지 · 슬라이드가 있어요.</p>\n'
            + panel() + '\n' + '\n'.join(section(i, g) for i, g in enumerate(GROUPS, 1)) + '\n')

# 알약(999px) → 네모: 책 메뉴 펼침 항목, 경로, 연락처·의견 단추, 꼬리표(높은 우선순위로 테마 위에 씀)
PILL = ('html:not(#gz1):not(#gz2):not(#gz3):not(#gz4) body :is(.r-item,.crumb .c-link,.hj-contact a,.hj-fb .hj-tbtn,.legend span,.u-chip,.cnt-b,.ubtn)'
        '{border-radius:10px!important}'
        'main .tk5-sec{scroll-margin-top:84px}main .tk5-sec:first-of-type .tk5-hd{margin-top:44px}'
        'main .tk5-k{font-family:inherit}html:not(#mz):not(#my):not(#mx):not(#mw):not(#mv) body main .tk5-sec .grid{row-gap:22px!important}'
        'main .tk5-sec+h2{margin-top:64px}')

def main():
    s = OUT.read_text(encoding='utf-8')
    a = s.index('<!--/hj-hero-->') + len('<!--/hj-hero-->')
    b = s.index('<h2>📖 책으로 만나는 세계시민교육')
    s = s[:a] + body() + s[b:]
    style = f'<style id="gc-tk5">{tk5_css()}{PILL}</style>'
    s = re.sub(r'<style id="gc-tk5">.*?</style>', '', s, flags=re.S)
    s = s.replace('<!--hj-theme-->', style + '<!--hj-theme-->', 1)
    OUT.write_text(s, encoding='utf-8')
    print('ok', OUT.relative_to(ROOT), sum(len(topics(g)) for g in GROUPS), '주제')

if __name__ == '__main__':
    main()
