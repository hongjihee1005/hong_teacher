#!/usr/bin/env python3
"""공통 › 한자 급수(한국어문회) 급수 페이지 만들기 (2026-10-04)

    python3 _build/hanja/build.py      # common/hanja/lv8.html … lv1.html (13개 급). 먼저 gen.py check로 점검합니다.

자료·시험지 만들기는 gen.py(설명 맨 위), 화면은 page.html + page.css(연습지·시험지·인쇄) + ink.css(2026-12-26 새 화면 '화선지 한 장') + app.js, 한자 글꼴은 fonts/.
공통 덮개를 입히지 않는 자체 화면. 고친 뒤 루트에서 python3 -B _build/logo/logo.py common/hanja/lv*.html (자동 보완 run_all.py에도 들어 있음). 여러 번 실행해도 안전합니다.
"""
import re, sys, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
import gen
from groups import GROUPS
sys.path.insert(0, str(ROOT / '_build/break')); import kit  # noqa: E402  위 막대·글꼴·꼬리말
import base64, functools, hashlib, io
from concurrent.futures import ProcessPoolExecutor
kit.P.update(x='<path d="M6 6l12 12M18 6L6 18"/>', find='<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>')

ACC = '#B23A3A'
STROKES = json.loads((HERE / 'data' / 'strokes.json').read_text(encoding='utf-8'))   # 획순(strokes.py가 만듦)
def fname(lid): return 'lv' + lid + '.html'

GRADE = {'8급': '추천 1~2학년', '7급Ⅱ': '추천 2~3학년', '7급': '추천 2~3학년', '6급Ⅱ': '추천 3~4학년', '6급': '추천 3~4학년',
         '5급Ⅱ': '추천 5~6학년', '5급': '추천 5~6학년'}   # 이 자료에서 정한 참고용(2026-10-29 교육자팀). 4급Ⅱ 이상은 '도전'

def order(d):
    """익히기 차례를 뜻 묶음으로(groups.py), 5급Ⅱ 이상은 부수 묶음으로. d['groups'] = [[이름, 글자 수], …]"""
    import unicodedata as u
    L = d['learn']; key = lambda c: u.normalize('NFC', c)
    gs = GROUPS.get(d['name'])
    if gs:
        pos = {key(x[0]): x for x in L}; out = []; meta = []
        for nm, chars in gs:
            got = [pos.pop(key(c)) for c in chars if key(c) in pos]
            if len(got) != len(chars): sys.exit(f"groups.py {d['name']} '{nm}': 이 급에 없는 글자나 겹친 글자")
            out += got; meta.append([nm, len(got)])
        if pos: sys.exit(f"groups.py {d['name']}: 묶음에 빠진 글자 " + ''.join(pos))
    else:
        by = {}
        for x in L: by.setdefault(x[2], []).append(x)
        big = sorted([k for k in by if len(by[k]) >= 3], key=lambda k: (-len(by[k]), list(by).index(k)))
        out, meta = [], []
        for k in big: out += by[k]; meta.append(['부수 ' + k, len(by[k])])
        rest = [x for k in by if k not in big for x in by[k]]
        if rest: out += rest; meta.append(['그 밖의 글자', len(rest)])
    d['learn'][:] = out; d['groups'] = meta

CJK = re.compile('[\u2e80-\u2fdf\u3400-\u9fff\uf900-\ufaff]')
@functools.lru_cache(None)
def _serif(n): return (HERE / f'fonts/serif-{n}.woff2').read_bytes()
def serif(text, old=''):
    """그 쪽에 나오는 한자만 남긴 붓글씨체(fonts/, Noto Serif KR → JP). 글꼴 도구가 없으면 있던 것을 그대로"""
    need = {ord(c) for c in CJK.findall(text)}; tag = hashlib.md5(''.join(map(chr, sorted(need))).encode()).hexdigest()[:10]
    m = re.search(r'/\*hzs:(\w+)\*/.*?/\*hzs-end\*/', old, re.S)
    if m and m[1] == tag: return m[0]
    try:
        from fontTools import subset
        import brotli  # noqa: F401
    except ImportError: return m[0] if m else ''
    out = ''
    for n in ('kr', 'jp'):
        o = subset.Options(); o.flavor = 'woff2'; o.layout_features = []; o.name_IDs = [1, 2]; o.hinting = False
        f = subset.load_font(io.BytesIO(_serif(n)), o); use = need & set(f.getBestCmap()); need -= use
        if not use: continue
        f['head'].modified = 3800000000; f.recalcTimestamp = False; z = subset.Subsetter(o); z.populate(unicodes=use); z.subset(f); b = io.BytesIO(); subset.save_font(f, b, o)
        out += f"@font-face{{font-family:HZS;font-display:block;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format('woff2')" + ('' if n == 'kr' else ';unicode-range:' + ','.join(f'U+{u:x}' for u in sorted(use))) + '}'
    return f'/*hzs:{tag}*/{out}/*hzs-end*/'

SRC = ('<p class="hz-src">배정한자와 훈음은 한국어문회, 획순은 <a href="https://kanjivg.tagaini.net" target="_blank" rel="noopener">KanjiVG</a>(Ulrich Apel, CC BY-SA 3.0)와 <a href="https://github.com/chanind/hanzi-writer-data" target="_blank" rel="noopener">Hanzi Writer data</a>(Arphic Public License), '
       '한자어는 <a href="https://github.com/libhangul/libhangul" target="_blank" rel="noopener">libhangul</a>(BSD), 글꼴은 Noto Serif(SIL OFL)</p>')
def build(i):
    d = gen.level(i); rd = lambda p: p.read_text(encoding='utf-8')
    for x in d['learn']: x.append(STROKES.get(x[0], 0))
    order(d)
    out = ROOT / 'common' / 'hanja' / fname(d['id']); old = out.read_text(encoding='utf-8') if out.exists() else ''
    data = json.dumps(d, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    nav = ''.join(f'<a href="{fname(L[0])}"' + (' aria-current="page"' if L[0] == d['id'] else '') + f'>{L[1]}</a>' for L in gen.LEVELS)
    top = (f'<header class="bk-top"><a href="index.html">{{i:back}}<span class="bk-hide">한자 급수</span></a><i aria-hidden="true"></i><details class="bk-pop bk-sw hz-lv"><summary>{d["name"]} 한자{{i:down}}<small>{len(d["learn"])}자, {GRADE.get(d["name"], "도전 급수")}</small></summary><div>{nav}</div></details>'
           '<nav class="hz-tabs" role="tablist"><button type="button" role="tab" data-tab="learn" aria-selected="true">익히기</button><button type="button" role="tab" data-tab="sheet" aria-selected="false">쓰기 연습지</button><button type="button" role="tab" data-tab="exam" aria-selected="false">모의 시험</button></nav>'
           '<span class="bk-sp"></span><button type="button" id="bkFull">{i:full}<span class="bk-hide">전체 화면</span></button></header>')
    top, body, app = kit.icons(top), kit.icons(rd(HERE / 'page.html')), kit.icons(rd(HERE / 'app.js'))
    text = CJK.sub('', top + body + app + data + SRC + kit.FOOT)
    # 익히기와 낱말의 한자는 모두, 시험에 나오는 다른 급의 한자는 5급까지만 쪽에 넣음(4급Ⅱ부터는 너무 커서 구글 글꼴로)
    hz = json.dumps(d['learn'], ensure_ascii=False) + json.dumps(d['groups'], ensure_ascii=False) + (data if d['name'][0] in '8765' else '')
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{d["name"]} 한자 · 한자 급수 · 초등교사 홍지희</title>\n'
         f'<meta name="description" content="한국어문회 한자능력검정 {d["name"]}: 한자 익히기, 획순과 따라 쓰기, 쓰기 연습지, 모의 시험 20회">\n<meta name="hj-notheme" content="1">\n'
         '<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@500&family=Noto+Serif+JP:wght@500&family=Noto+Serif+TC:wght@500&display=block" rel="stylesheet">\n'
         f'<style>{kit.font(text, old)}\n{serif(hz, old)}\n{rd(ROOT / "_build/break/base.css")}\n{rd(HERE / "page.css").replace("{ACC}", ACC)}\n{rd(HERE / "ink.css")}</style></head><body data-k="hanja">\n{top}\n<main>\n{body}</main>\n{kit.FOOT}\n{SRC}\n'
         f'<script>{rd(ROOT / "_build/break/base.js")}</script>\n<script>window.HZ={data};\n{app}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    import contextlib
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf): bad = gen.check()
    if bad: print(buf.getvalue()[-1500:]); sys.exit('한자 시험지 점검 실패')
    try:   # 한글 글꼴을 한 번만 줄여 두면 쪽마다 자르는 일이 빨라짐
        t = kit.font(CJK.sub('', ''.join(json.dumps(gen.level(i), ensure_ascii=False) for i in range(len(gen.LEVELS))) + ''.join((HERE / n).read_text(encoding='utf-8') for n in ('build.py', 'page.html', 'app.js', 'groups.py', 'gen.py')) + kit.FOOT)); small = base64.b64decode(re.search(r'base64,([^)]+)\)', t)[1]); kit._src = lambda: small
    except (TypeError, AttributeError): pass
    with ProcessPoolExecutor(4) as ex: print(f'한자 급수 {sum(ex.map(build, range(len(gen.LEVELS))))}개 페이지 다시 만듦')
