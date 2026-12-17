#!/usr/bin/env python3
"""공통 › 음악이론 주제 페이지 만들기 (2026-10-04)

    python3 _build/music/build.py      # common/music/tNN-slug.html (22개 주제)

내용: topics_a.py(01~07 악보 읽기) · topics_b.py(08~14 빠르기·셈여림·음계·화음) · topics_c.py(15~22 국악·악기·형식)
화면: page.html + page.css + app.js, 악보·소리 엔진 engine.js, 악보 기호 glyphs.json(Noto Music, SIL OFL에서 뽑은 모양)
목록 common/music/index.html은 메뉴 페이지(손으로 고치고 apply_theme.py). 주제를 더하면 목록에도 카드를 더하세요.
고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py (자동 보완 run_all.py에도 들어 있음).
"""
import re, sys, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OG = ROOT / '_build' / 'origami'
sys.path.insert(0, str(HERE))
from topics_a import T as A
from topics_b import T as B
from topics_c import T as C
import copy, terms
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

def allnav(i):
    """모든 주제 목록(영역별) — 덮개가 넓은 화면 왼쪽 메뉴바에 보여 줌(2026-10-29). 화면 본문에서는 숨김"""
    import html as _h
    out, area = ['<nav class="mu-all" hidden aria-label="모든 주제">'], None
    for j, t in enumerate(TOPICS):
        if t['area'] != area:
            if area is not None: out.append('</div>')
            area = t['area']; out.append(f'<div class="mu-ag"><b>{_h.escape(area)}</b>')
        cur = ' aria-current="page"' if j == i else ''
        out.append(f'<a href="{fname(t)}"{cur}><span>{t["no"]:02d}</span>{_h.escape(t["title"])}</a>')
    out.append('</div></nav>')
    return ''.join(out)

# 주제 화면의 영역 색(2026-12-17 사고전략 모양): menu.py GROUPS와 같은 색. (첫 주제, 끝 주제, 밝은 화면 색, 어두운 화면 색)
AREA_INK = [(1, 7, '#6A44B5', '#B79BF0'), (8, 10, '#A9560F', '#F2A560'), (11, 14, '#2560A8', '#7DB1EE'), (15, 18, '#B23656', '#F08AA3'), (19, 22, '#1B7456', '#5FCFA6')]

def area_vars(no):
    for lo, hi, c, cd in AREA_INK:
        if lo <= int(no) <= hi:
            return f'html:not(#hjm){{--ac:{c};--acd:{cd}}}\n'
    return ''

def build(i):
    t = TOPICS[i]; rd = lambda p: p.read_text(encoding='utf-8')
    prev = f'<a href="{fname(TOPICS[i - 1])}">← {TOPICS[i - 1]["no"]}. {TOPICS[i - 1]["title"]}</a>' if i else '<a href="index.html">← 음악이론 목록</a>'
    nxt = f'<a href="{fname(TOPICS[i + 1])}">{TOPICS[i + 1]["no"]}. {TOPICS[i + 1]["title"]} →</a>' if i + 1 < len(TOPICS) else '<a href="index.html">음악이론 목록 →</a>'
    d = copy.deepcopy(t); d['no'] = f"{t['no']:02d}"; d['pics'] = terms.pics_for(terms.enrich(d))
    data = json.dumps(d, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    rep = {'{NO}': d['no'], '{TITLE}': t['title'], '{GOAL}': t['goal'], '{AREA}': t['area'], '{ICO}': t['ico'], '{GRTAG}': f'<span class="hj-grtag">추천 {GR[t["no"]]}학년 <small>참고용</small></span>', '{PREV}': prev, '{NEXT}': nxt,
           '{DESIGN}': area_vars(t['no']) + rd(HERE / 'design_tk.css'), '{CSS}': rd(HERE / 'page.css'), '{HEADSNIP}': rd(OG / 'head_snip.html'),
           '{FOOT}': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '초등 음악 교과서의 음악 개념을 주제별로 정리한 자료입니다.'),
           '{GLYPHS}': rd(HERE / 'glyphs.json').strip(), '{ENGINE}': rd(HERE / 'engine.js'), '{APP}': rd(HERE / 'app.js'),
           '{HOMEFRAG}': rd(OG / 'home.html').replace('{HOME}', '../../index.html')}
    s = rd(HERE / 'page.html')
    for k in ('{DESIGN}', '{CSS}', '{HEADSNIP}', '{FOOT}', '{GLYPHS}', '{ENGINE}', '{APP}', '{HOMEFRAG}', '{PREV}', '{NEXT}', '{NO}', '{TITLE}', '{GOAL}', '{GRTAG}', '{AREA}', '{ICO}'):
        s = s.replace(k, rep[k])
    s = s.replace('{DATA}', data)
    s = s.replace('<nav class="mu-pn">', allnav(i) + '<nav class="mu-pn">', 1)
    out = ROOT / 'common' / 'music' / fname(t)
    out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda x: re.sub(r'<!--hj-c(?:theme|icons)-->.*?<!--/hj-c(?:theme|icons)-->', '', x, flags=re.S)
    if strip(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    if check(): sys.exit('음악이론 내용 점검 실패')
    print(f'음악이론 {sum(build(i) for i in range(len(TOPICS)))}개 페이지 다시 만듦 (모두 {len(TOPICS)}개 주제)')
