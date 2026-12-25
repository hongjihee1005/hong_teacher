#!/usr/bin/env python3
"""기초 학습 › 음악 감상실 작품 페이지 만들기 (2026-12-12)

    python3 _build/listen/build.py         # common/listen/wNN-slug.html
    python3 _build/listen/build.py check   # 점검만

내용: works.py. 화면은 음악이론(_build/music)의 page.html·page.css·app.js·engine.js를 그대로 빌려 쓰고
여기서 글 몇 곳만 바꿈(활동지 '그림 칸' box 더함). 음악이론 틀을 고치면 이 방도 다시 빌드할 것(자동 보완 run_all.py가 함께 봄).
목록 common/listen/index.html은 손으로 고치는 메뉴(고친 뒤 apply_theme.py).
고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py common/listen/w*.html
"""
import re, sys, json, html, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
MUS = ROOT / '_build' / 'music'
OG = ROOT / '_build' / 'origami'
sys.path.insert(0, str(HERE))
from works import T as WORKS, AREAS as _AREAS
sys.path.insert(0, str(MUS))
import copy, terms

def fname(t): return f"w{t['no']:02d}-{t['slug']}.html"

CSS = '''
.ls-by{margin:-.2rem 0 .6rem;color:var(--muted,#555);font-size:.98rem}
.ls-story{margin:.3rem 0 0;padding-left:1.4rem;display:grid;gap:.45rem}
.ls-story li{line-height:1.65}.ls-story li>b:first-child{display:inline-block;min-width:5.2em;margin-right:.4rem;color:var(--hjs-ink,#5B3FA8)}
.ls-ask{margin:.5rem 0 0;padding:.6rem .9rem .6rem 1.8rem;border-radius:12px;background:rgba(91,63,168,.07)}
.ls-ask li{margin:.2rem 0}
.ws-box{border:1.4px solid #777;border-radius:3mm;margin-top:2mm}
@media print{.ws-box{break-inside:avoid}}
'''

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

def allnav(i):
    """갈래별 모든 작품 — 덮개가 넓은 화면 왼쪽 메뉴바에 보여 줌. 화면 본문에서는 숨김"""
    out, area = ['<nav class="mu-all" hidden aria-label="모든 작품">'], None
    for j, t in enumerate(WORKS):
        if t['area'] != area:
            if area is not None: out.append('</div>')
            area = t['area']; out.append(f'<div class="mu-ag"><b>{html.escape(area)}</b>')
        cur = ' aria-current="page"' if j == i else ''
        out.append(f'<a href="{fname(t)}"{cur}><span>{t["no"]:02d}</span>{html.escape(t["title"])}</a>')
    out.append('</div></nav>')
    return ''.join(out)

def subs(s, pairs, what):
    for a, b in pairs:
        if a not in s: sys.exit(f'음악 감상실: {what}에서 "{a[:40]}"을 찾지 못함(음악이론 틀이 바뀌었나요?)')
        s = s.replace(a, b)
    return s

# 음악이론 주제 화면과 같은 '사고전략 모양'(2026-12-25 선생님: 하위 쪽까지 통일) — 갈래마다 음악이론 영역 색 하나
_INK = ['#6A44B5', '#A9560F', '#2560A8', '#B23656', '#1B7456']
_INKD = ['#B79BF0', '#F2A560', '#7DB1EE', '#F08AA3', '#5FCFA6']
def ink(area):
    k = _AREAS.index(area)
    return f'html:not(#hjm){{--ac:{_INK[k]};--acd:{_INKD[k]}}}\n'

def build(i):
    t = WORKS[i]; rd = lambda p: p.read_text(encoding='utf-8')
    prev = f'<a href="{fname(WORKS[i - 1])}">← {WORKS[i - 1]["title"]}</a>' if i else '<a href="index.html">← 음악 감상실 목록</a>'
    nxt = f'<a href="{fname(WORKS[i + 1])}">{WORKS[i + 1]["title"]} →</a>' if i + 1 < len(WORKS) else '<a href="index.html">음악 감상실 목록 →</a>'
    d = copy.deepcopy(t); d['no'] = f"{t['no']:02d}"; d['pics'] = terms.pics_for(terms.enrich(d))
    data = json.dumps(d, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    page = subs(rd(MUS / 'page.html'), [
        ('<title>{NO}. {TITLE} · 음악이론 · 공통 · 초등교사 홍지희</title>', '<title>{TITLE} · 음악 감상실 · 기초 학습 · 초등교사 홍지희</title>'),
        ('content="초등 음악이론 {NO}. {TITLE}: 배우기, 해 보기, 연습 문제, 추천 음악, 활동지, 슬라이드"', 'content="초등 음악 감상 {TITLE}: 작품 이야기, 들으며 해 보기, 확인 문제, 공연 찾아보기, 감상 활동지, 슬라이드"'),
        ('<h1>{TITLE}</h1>', '<h1>{TITLE}</h1>\n<p class="ls-by">{BY}</p>'),
        ('<a href="#s2">🎧 해 보기</a>', '<a href="#s2">🎧 들으며 해 보기</a>'),
        ('<a href="#s3">✏️ 연습 문제</a>', '<a href="#s3">✏️ 확인 문제</a>'),
        ('<a href="#s4">🎵 추천 음악</a>', '<a href="#s4">🎬 공연 찾아보기</a>'),
        ('<h2>🎧 들어 보고 해 보기</h2>', '<h2>🎧 들으며 해 보기</h2>'),
        ('<h2>✏️ 연습 문제 <small', '<h2>✏️ 확인 문제 <small'),
        ('<h2>🎵 추천 음악</h2><p class="mu-note">제목을 누르면 유튜브 검색 결과가 열려요. 선생님이 먼저 들어 보고 골라 주세요.</p>',
         '<h2>🎬 공연 찾아보기</h2><p class="mu-note">‘찾아 듣기’를 누르면 유튜브 검색 결과가 새 창으로 열려요. 공연·연주마다 길이와 내용이 다르니 선생님이 먼저 보고 골라 주세요.</p>'),
        ('<p class="mu-note mu-credit">피아노 소리는 실제 그랜드 피아노 녹음이에요(Salamander Grand Piano, Alexander Holm, CC BY 3.0). 오케스트라 악기 소리도 실제 녹음이에요(VSCO 2 Community Edition, CC0). 장구 같은 다른 소리는 컴퓨터로 흉내 낸 소리예요. 악보 기호: Noto Music 글꼴(SIL OFL 1.1).</p>',
         '<p class="mu-note mu-credit">줄거리와 인물 소개는 널리 알려진 내용을 어린이 말로 다시 쓴 것이에요. 노랫말과 악보는 싣지 않았어요. 공연에 따라 인물 이름·장면이 조금씩 달라요.</p>'),
    ], 'page.html')
    app = subs(rd(MUS / 'app.js'), [
        ("<b>음악이론 ' + D.no + '. ' + D.title", "<b>음악 감상 · ' + D.title"),
        ('홍지희 · 음악이론</p>', '홍지희 · 음악 감상실</p>'),
        ('🔎 소리 찾아 듣기', '🔎 찾아 듣기'),
        ("      else if (it.k === 'write')", "      else if (it.k === 'box') h += '<div class=\"ws-box\" style=\"height:' + (it.mm || 60) + 'mm\"></div>';\n      else if (it.k === 'write')"),
    ], 'app.js')
    rep = {'{NO}': d['no'], '{TITLE}': t['title'], '{BY}': html.escape(t['by']), '{GOAL}': t['goal'], '{AREA}': t['area'], '{ICO}': t['ico'],
           '{GRTAG}': f'<span class="hj-grtag">추천 {t["gr"]}학년 <small>참고용</small></span>', '{PREV}': prev, '{NEXT}': nxt,
           '{DESIGN}': ink(t['area']) + rd(MUS / 'design_tk.css'), '{CSS}': rd(MUS / 'page.css') + CSS, '{HEADSNIP}': rd(OG / 'head_snip.html'),
           '{FOOT}': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '오페라·발레·뮤지컬·이야기 음악·국악 공연을 감상하는 자료입니다.'),
           '{GLYPHS}': rd(MUS / 'glyphs.json').strip(), '{ENGINE}': rd(MUS / 'engine.js'), '{APP}': app,
           '{HOMEFRAG}': rd(OG / 'home.html').replace('{HOME}', '../../index.html')}
    s = page
    for k in ('{DESIGN}', '{CSS}', '{HEADSNIP}', '{FOOT}', '{GLYPHS}', '{ENGINE}', '{APP}', '{HOMEFRAG}', '{PREV}', '{NEXT}', '{NO}', '{TITLE}', '{BY}', '{GOAL}', '{GRTAG}', '{AREA}', '{ICO}'):
        s = s.replace(k, rep[k])
    s = s.replace('{DATA}', data)
    s = s.replace('<nav class="mu-pn">', allnav(i) + '<nav class="mu-pn">', 1)
    out = ROOT / 'common' / 'listen' / fname(t)
    out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda x: re.sub(r'<!--hj-c(?:theme|icons)-->.*?<!--/hj-c(?:theme|icons)-->', '', x, flags=re.S)
    if strip(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    if check(): sys.exit('음악 감상실 내용 점검 실패')
    if sys.argv[1:] == ['check']: print('음악 감상실 점검 통과'); sys.exit()
    print(f'음악 감상실 {sum(build(i) for i in range(len(WORKS)))}개 페이지 다시 만듦 (모두 {len(WORKS)}편)')
