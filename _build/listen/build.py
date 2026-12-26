#!/usr/bin/env python3
"""기초 학습 › 음악 감상실 작품 페이지 만들기 (2026-12-12, 2026-12-26 화면 새로 짬)

    python3 _build/listen/build.py && python3 _build/logo/logo.py common/listen/w*.html   # check는 점검만

내용: works.py. 화면은 음악이론(_build/music)의 stage.py·stage.css·app.js·engine.js·model3d.js를 함께 씀(고치면 두 방 모두 다시 빌드).
표지 그림은 _build/music/pic3d/s2.js, 메뉴 common/listen/index.html은 menu.py가 만듦(작품을 더하면 그림도).
"""
import re, sys, json, html, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
MUS = ROOT / '_build' / 'music'
sys.path.insert(0, str(HERE))
from works import T as WORKS, AREAS as _AREAS
sys.path.insert(0, str(MUS))
import copy, terms, stage
from concurrent.futures import ProcessPoolExecutor

def fname(t): return f"w{t['no']:02d}-{t['slug']}.html"

def check():
    bad = 0
    for i, t in enumerate(WORKS):
        if t['no'] != i + 1: print('번호 차례', t['no']); bad += 1
        for k in ('title', 'by', 'gr', 'goal', 'learn', 'act', 'quiz', 'music', 'sheet', 'sum'):
            if not t.get(k): print(t['no'], k, '비어 있음'); bad += 1
        for q in t['quiz']:
            if not 0 <= q['a'] < len(q['o']): print(t['no'], '정답 번호', q['q']); bad += 1
        for s in t['sheet']:
            if s['k'] == 'choice' and not 0 <= s['a'] < len(s['o']): print(t['no'], '활동지 정답', s['q']); bad += 1
            if s['k'] == 'match' and len(s['l']) != len(s['r']): print(t['no'], '잇기 개수', s['q']); bad += 1
            if s['k'] == 'box' and sum(1 for x in t['sheet'] if x['k'] == 'box') > 1: print(t['no'], '그림 칸이 둘 이상'); bad += 1
            if s['k'] not in ('choice', 'match', 'write', 'box'): print(t['no'], '활동지 종류', s['k']); bad += 1
    slugs = [t['slug'] for t in WORKS]
    if len(set(slugs)) != len(slugs): print('slug 겹침'); bad += 1
    bad += terms.check()
    return bad

def subs(s, pairs, what):
    for a, b in pairs:
        if a not in s: sys.exit(f'음악 감상실: {what}에서 "{a[:40]}"을 찾지 못함(음악이론 틀이 바뀌었나요?)')
        s = s.replace(a, b)
    return s

INK = ['#6A44B5', '#A0500C', '#2358A0', '#A82F4E', '#17694D']   # 갈래 색(메뉴와 같음)
SRC = '줄거리와 인물 소개는 널리 알려진 내용을 어린이 말로 다시 쓴 것이에요. 노랫말과 악보는 싣지 않았어요. 공연에 따라 인물 이름과 장면이 조금씩 달라요. 입체 그림의 악기 소리는 실제 녹음이에요(VSCO 2 Community Edition, CC0).'
short = lambda t: re.sub(r'^(오페라|발레|뮤지컬|판소리|탈춤) ', '', t['title']).strip('「」').replace('」', '')

def app(s):
    return subs(s, [
        ("<b>음악이론 ' + D.no + '. ' + D.title", "<b>음악 감상 · ' + D.title"),
        ('홍지희 · 음악이론</p>', '홍지희 · 음악 감상실</p>'),
        ("      else if (it.k === 'write')", "      else if (it.k === 'box') h += '<div class=\"ws-box\" style=\"height:' + (it.mm || 60) + 'mm\"></div>';\n      else if (it.k === 'write')"),
    ], 'app.js')

def build(i):
    t = WORKS[i]; d = copy.deepcopy(t); n = t['no']; d['no'] = f'{n:02d}'; d['pics'] = terms.pics_for(terms.enrich(d))
    d.update(id=f'w{n:02d}', img=f'img/w{n:02d}.webp', sec=['작품 이야기', '들으며 해 보기', '확인 문제', '공연 찾기'], mnote='유튜브 검색 결과가 새 창으로 열려요. 공연마다 길이와 내용이 다르니 선생님이 먼저 보고 골라 주세요.')
    if i + 1 < len(WORKS): d['next'] = [fname(WORKS[i + 1]), short(WORKS[i + 1])]
    G = [(a, INK[k], [(fname(x), short(x)) for x in WORKS if x['area'] == a]) for k, a in enumerate(_AREAS)]
    return stage.build(ROOT / 'common/listen' / fname(t), d=d, title=t['title'], tail='음악 감상실', desc=f"초등 음악 감상 {t['title']}: 작품 이야기, 들으며 해 보기, 확인 문제, 공연 찾아보기, 감상 활동지", color=INK[_AREAS.index(t['area'])], groups=G, back='음악 감상실', src=SRC, find='찾아 듣기', show=True, app=app)

if __name__ == '__main__':
    if check(): sys.exit('음악 감상실 내용 점검 실패')
    if sys.argv[1:] == ['check']: print('음악 감상실 점검 통과'); sys.exit()
    rd = lambda p: p.read_text(encoding='utf-8')
    stage.small([json.dumps(WORKS, ensure_ascii=False), SRC, rd(HERE / 'build.py'), rd(MUS / 'stage.py'), rd(MUS / 'terms.py')])
    with ProcessPoolExecutor(4) as ex: print(f'음악 감상실 {sum(ex.map(build, range(len(WORKS))))}개 페이지 다시 만듦 (모두 {len(WORKS)}편)')
