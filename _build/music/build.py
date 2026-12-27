#!/usr/bin/env python3
"""기초 학습 › 음악이론 주제 페이지 만들기 (2026-10-04, 2026-12-26 화면 새로 짬)

    python3 _build/music/build.py && python3 _build/logo/logo.py common/music/t*.html

내용: topics_a.py(01~07 악보 읽기) · topics_b.py(08~14 빠르기·셈여림·음계·화음) · topics_c.py(15~22 국악·악기·형식), 낱말 그림 terms.py·pics/
화면: stage.py(틀, 감상실과 함께 씀) + stage.css + page.css(활동지·악보) + app.js, 악보·소리 engine.js, 입체 악기 model3d.js, 표지 그림 pic3d/
메뉴 common/music/index.html은 menu.py가 만듦. 주제를 더하면 KEY·GR·그림도 더하고, 건반이 스물두 개를 넘으니 menu.py도 볼 것.
"""
import re, sys, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
from topics_a import T as A
from topics_b import T as B
from topics_c import T as C
import copy, terms, stage
from concurrent.futures import ProcessPoolExecutor
rd = lambda p: p.read_text(encoding='utf-8')
TOPICS = A + B + C

# 추천 학년(참고용, 2026-10-29) — 초등 음악 교과서에서 주로 다루는 때를 대강 맞춘 것
GR = {1: '3~4', 2: '3~6', 3: '3~4', 4: '3~4', 5: '3~4', 6: '3~4', 7: '3~6', 8: '3~6', 9: '3~4', 10: '5~6', 11: '5~6',
      12: '5~6', 13: '5~6', 14: '5~6', 15: '3~4', 16: '3~6', 17: '3~6', 18: '5~6', 19: '3~6', 20: '5~6', 21: '3~6', 22: '5~6'}

def fname(t): return f"t{t['no']:02d}-{t['slug']}.html"

def check():
    bad = 0
    for i, t in enumerate(TOPICS):
        if t['no'] not in GR: print(t['no'], '추천 학년 없음'); bad += 1
        if t['no'] != i + 1: print('번호 차례', t['no']); bad += 1
        for k in ('learn', 'act', 'quiz', 'music', 'sheet', 'sum'):
            if not t.get(k): print(t['no'], k, '비어 있음'); bad += 1
        for q in t['quiz']:
            if not 0 <= q['a'] < len(q['o']): print(t['no'], '정답 번호', q['q']); bad += 1
        for s in t['sheet']:
            if s['k'] == 'choice' and not 0 <= s['a'] < len(s['o']): print(t['no'], '활동지 정답', s['q']); bad += 1
    bad += terms.check()
    return bad

# 영역(첫 주제, 끝 주제, 색, 이름) — 메뉴의 건반 색과 같음
AREAS = [(1, 7, '#6A44B5', '악보 읽기'), (8, 10, '#A0500C', '빠르기와 셈여림'), (11, 14, '#2358A0', '음계와 화음'), (15, 18, '#A82F4E', '국악'), (19, 22, '#17694D', '악기와 합주')]
# 메뉴와 주제 고르기에 쓰는 짧은 이름
KEY = ['오선과 음자리표', '계이름', '음표', '쉼표', '점음표와 붙임줄', '박자표', '도돌이표', '빠르기', '셈여림', '나타냄표', '음계', '장조와 단조', '조표', '화음', '장단과 장구', '정간보', '우리나라 악기', '판소리와 민요', '서양 악기', '오케스트라', '목소리', '음악의 짜임']
SRC = '피아노 소리는 실제 그랜드 피아노 녹음이에요(Salamander Grand Piano, Alexander Holm, CC BY 3.0). 오케스트라 악기 소리도 실제 녹음이에요(VSCO 2 Community Edition, CC0). 장구 같은 다른 소리는 컴퓨터로 흉내 낸 소리예요. 악보 기호: Noto Music 글꼴(SIL OFL 1.1).'

def build(i):
    t = TOPICS[i]; d = copy.deepcopy(t); n = t['no']; d['no'] = f'{n:02d}'; d['pics'] = terms.pics_for(terms.enrich(d))
    d.update(id=f't{n:02d}', gr=GR[n], img=f'img/t{n:02d}.webp', sec=['배우기', '해 보기', '문제', '추천 음악'], mnote='유튜브 검색 결과가 새 창으로 열려요. 선생님이 먼저 들어 보고 골라 주세요.')
    if i + 1 < len(TOPICS): d['next'] = [fname(TOPICS[i + 1]), KEY[i + 1]]
    G = [(nm, c, [(fname(x), KEY[x['no'] - 1]) for x in TOPICS if a <= x['no'] <= b]) for a, b, c, nm in AREAS]
    return stage.build(ROOT / 'common/music' / fname(t), d=d, title=t['title'], tail='음악이론', desc=f"초등 음악이론 {t['title']}: 배우기, 해 보기, 문제, 추천 음악, 활동지", color=next(c for a, b, c, _ in AREAS if a <= n <= b), groups=G, back='음악이론', src=SRC)

if __name__ == '__main__':
    if check(): sys.exit('음악이론 내용 점검 실패')
    stage.small([json.dumps(TOPICS, ensure_ascii=False), SRC, rd(HERE / 'build.py'), rd(HERE / 'stage.py'), rd(HERE / 'terms.py')])
    with ProcessPoolExecutor(4) as ex: print(f'음악이론 {sum(ex.map(build, range(len(TOPICS))))}개 페이지 다시 만듦 (모두 {len(TOPICS)}개 주제)')
