#!/usr/bin/env python3
"""공통 › 속담·관용어·사자성어 페이지 만들기 (2026-10-05)

    python3 _build/words/build.py          # common/words/proverb.html · idiom.html · saja.html (먼저 자료 점검)
    python3 _build/words/build.py check    # 자료 점검만

자료(쉬운 것부터, 10줄씩 1~15급):
  data/same.txt     뜻이 같아 서로 보기로 나오면 안 되는 묶음 `영역|말|말|…`(문제 보기에서 뺌)
  data/proverb.txt  속담    `앞부분/뒷부분|뜻|예문|비슷한 속담`
  data/idiom.txt    관용어  `앞부분/뒷부분|뜻|예문|반대·비슷한 관용어`
  data/saja.txt     사자성어 `한글|한자|뜻|예문|글자 풀이(훈음·훈음·…)`
'/'는 짝 맞추기에서 앞뒤를 나누는 자리(띄어쓰기 자리). 사자성어는 두 글자씩 나눔.
사자성어 한자는 _build/hanja/data/hanja.csv(한국어문회 배정한자)에 있으면 급을 붙이고 한자 급수 페이지로 이어 줌.
화면은 page.html + page.css(학습지·인쇄) + say.css(2026-12-26 새 화면 '말 한마디') + app.js, 큰 글씨는 고운바탕(_build/play3d/fonts/gb-b.woff2).
공통 덮개를 입히지 않는 자체 화면. 고친 뒤 루트에서 python3 -B _build/logo/logo.py common/words/proverb.html common/words/idiom.html common/words/saja.html (자동 보완 run_all.py에도 들어 있음).
메뉴 common/words/index.html은 menu.py.
"""
import base64, hashlib, importlib.util, io, re, sys, csv, json, pathlib, unicodedata
from concurrent.futures import ProcessPoolExecutor
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
N = 150
sys.path[:0] = [str(ROOT / '_build/break')]
import kit  # noqa: E402  위 막대·글꼴·꼬리말
def _hz():   # 한자 글꼴 자르기는 한자 급수 방의 것을 함께 씀
    sys.path.insert(0, str(ROOT / '_build/hanja')); sp = importlib.util.spec_from_file_location('hzbuild', ROOT / '_build/hanja/build.py'); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
AREAS = [  # (id, 파일, 이름, 바탕 --f, 글자 --k, 주된 단추 --p, 추천 학년 — 2026-10-29 교육자팀이 정한 참고용)
    ('proverb', 'proverb.html', '속담', '#FFD08A', '#3B1E05', '#A8410F', '추천 3~6학년'),
    ('idiom', 'idiom.html', '관용어', '#BBDDF7', '#0D2B4A', '#1F5FA8', '추천 5~6학년'),
    ('saja', 'saja.html', '사자성어', '#CFE5BF', '#17331A', '#2A6B3A', '추천 5~6학년'),
]
CREDIT = '뜻은 국립국어원 「표준국어대사전」의 뜻풀이를 어린이 말로 쉽게 다듬었고, 예문은 새로 지었어요.'

def hanja_levels():
    m = {}
    with open(ROOT / '_build/hanja/data/hanja.csv', encoding='utf-8') as f:
        for r in csv.DictReader(f): m.setdefault(unicodedata.normalize('NFC', r['hanja']), (r['level'], r['hanja']))
    return m

def lv_file(lv):   # '7급Ⅱ' → lv7-2.html
    n = re.match(r'(\d)급', lv)
    return f"lv{n.group(1)}{'-2' if 'Ⅱ' in lv else ''}.html" if n else ''

def load(area):
    rows, bad = [], []
    for n, line in enumerate((HERE / 'data' / f'{area}.txt').read_text(encoding='utf-8').splitlines(), 1):
        s = line.strip()
        if not s or s.startswith('#'): continue
        p = [x.strip() for x in s.split('|')]
        want = 5 if area == 'saja' else 4
        if len(p) != want: bad.append(f'{area}:{n} 칸 수 {len(p)}(→{want})'); continue
        rows.append(p)
    return rows, bad

def items(area, rows, HL):
    out = []
    for p in rows:
        if area == 'saja':
            t, h, m, e, c = p
            parts = [x.strip() for x in c.split('·')]
            cs = []
            for k, ch in enumerate(h):
                lv = HL.get(ch, ('', ''))[0]
                cs.append([ch, parts[k] if k < len(parts) else '', lv, lv_file(lv)])
            out.append({'t': t, 'h': h, 'a': t[:2], 'b': t[2:], 'm': m, 'e': e, 'c': cs})
        else:
            raw, m, e, r = p
            a, b = raw.split('/', 1)
            out.append({'t': a.strip() + ' ' + b.strip(), 'a': a.strip(), 'b': b.strip(), 'm': m, 'e': e, 'r': r})
    return out

def dueum(c):   # 두음 법칙: 로→노, 량→양, 녀→여 (글자 풀이는 본음, 낱말은 두음 법칙 적용 소리도 맞음)
    n = ord(c) - 0xAC00
    if not 0 <= n < 11172: return c
    cho, jung, jong = n // 588, n // 28 % 21, n % 28
    y = jung in (2, 6, 7, 12, 17, 20)   # ㅑ ㅕ ㅖ ㅛ ㅠ ㅣ
    if cho == 5: cho = 11 if y else 2    # ㄹ → ㅇ/ㄴ
    elif cho == 2 and y: cho = 11        # ㄴ → ㅇ
    return chr(0xAC00 + cho * 588 + jung * 28 + jong)

def core(m): return re.sub(r'^.*?뜻으로,\s*', '', m)
def bigr(m): t = re.sub(r'[^가-힣]', '', core(m)); return {t[i:i + 2] for i in range(len(t) - 1)}

def same_groups():
    """data/same.txt: '영역|말|말|…' — 뜻이 같거나 아주 비슷해서 서로 보기로 나오면 답이 둘이 되는 묶음"""
    g = {}
    f = HERE / 'data' / 'same.txt'
    if f.exists():
        for line in f.read_text(encoding='utf-8').splitlines():
            if line.strip() and not line.startswith('#'):
                a, *ws = [x.strip() for x in line.split('|')]
                g.setdefault(a, []).append(ws)
    return g

def avoid(area, its, groups):
    """문제마다 보기에서 뺄 항목 번호(x): 같은 묶음 · '비슷:'에 적힌 말 · 뜻 글자가 많이 겹치는 말"""
    idx, bad = {it['t']: i for i, it in enumerate(its)}, []
    X = [set() for _ in its]
    def link(i, j):
        if i != j: X[i].add(j); X[j].add(i)
    for ws in groups.get(area, []):
        miss = [w for w in ws if w not in idx]
        if miss: bad.append(f'same.txt {area}: 자료에 없는 말 {miss}')
        ns = [idx[w] for w in ws if w in idx]
        for i in ns:
            for j in ns: link(i, j)
    for i, it in enumerate(its):
        for w in re.findall(r'비슷:\s*([^|]+)', it.get('r', '')):
            for v in re.split(r'\s*[,/·]\s*', w):
                if v in idx: link(i, idx[v])
        for j in range(i + 1, len(its)):
            A, B = bigr(it['m']), bigr(its[j]['m'])
            if len(A & B) / max(1, len(A | B)) >= .4: link(i, j)
    for it, x in zip(its, X): it['x'] = sorted(x)
    return bad

def check(area, rows, its):
    bad = []
    if len(rows) != N: bad.append(f'{area} {len(rows)}개({N}개여야 함)')
    seen = set()
    for p, it in zip(rows, its):
        t = it['t']
        if t in seen: bad.append(f'{area} 겹침: {t}')
        seen.add(t)
        if re.search(r'\d', '|'.join(p)): bad.append(f'{area} 숫자: {t}')
        if not re.search(r'[.?!]$', it['e']): bad.append(f'{area} 예문 끝 부호: {t}')
        if not it['m']: bad.append(f'{area} 뜻 없음: {t}')
        if area == 'saja':
            if len(t) != 4 or not re.fullmatch(r'[가-힣]{4}', t): bad.append(f'{area} 한글 네 글자 아님: {t}')
            if len(it['h']) != 4 or re.search(r'[가-힣A-Za-z]', it['h']): bad.append(f'{area} 한자 네 글자 아님: {it["h"]}')
            if len(p[4].split('·')) != 4: bad.append(f'{area} 글자 풀이 네 개 아님: {t}')
            for (ch, hm, *_), hg in zip(it['c'], t):
                if hm and not (hm.endswith(hg) or dueum(hm[-1]) == hg): bad.append(f'{area} 글자 풀이 음이 한글과 다름: {t} {ch} {hm}')
            if t not in it['e']: bad.append(f'{area} 예문에 말이 없음: {t}')
        else:
            if p[0].count('/') != 1: bad.append(f'{area} "/"가 한 개가 아님: {p[0]}')
            if area == 'proverb' and t not in it['e']: bad.append(f'{area} 예문에 속담이 그대로 없음: {t}')
            if area == 'idiom' and it['a'] not in it['e']: bad.append(f'{area} 예문에 첫 낱말이 없음: {t}')
    return bad

def gbt(text, old):
    """말을 크게 쓰는 글꼴(고운바탕 굵은 것, SIL OFL)에서 쓰는 글자만"""
    ch = sorted({ord(c) for c in text if '가' <= c <= '힣' or c in ' ,□0123456789'}); tag = hashlib.md5(str(ch).encode()).hexdigest()[:10]
    m = re.search(r'/\*gbt:(\w+)\*/(url\([^)]*\) format\("woff2"\))', old)
    if m and m[1] == tag: return m[0]
    try:
        from fontTools import subset
        import brotli  # noqa: F401
    except ImportError: return m[0] if m else 'local("Batang")'
    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = []; o.name_IDs = [1, 2]; f = subset.load_font(str(ROOT / '_build/play3d/fonts/gb-b.woff2'), o)
    miss = {c for c in ch if c not in f.getBestCmap()} - {ord('□')}; assert not miss, '고운바탕에 없는 글자: ' + ''.join(map(chr, miss))
    f['head'].modified = 3800000000; f.recalcTimestamp = False; z = subset.Subsetter(o); z.populate(unicodes=ch); z.subset(f); b = io.BytesIO(); subset.save_font(f, b, o)
    return f'/*gbt:{tag}*/url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format("woff2")'

def build(area, its):
    _, fname, name, bg, ink, main, grade = next(a for a in AREAS if a[0] == area)
    rd = lambda p: p.read_text(encoding='utf-8')
    out = ROOT / 'common' / 'words' / fname; old = rd(out) if out.exists() else ''
    data = json.dumps({'area': area, 'name': name, 'items': its}, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    nav = ''.join(f'<a href="{f}"' + (' aria-current="page"' if k == area else '') + f'>{n}</a>' for k, f, n, *_ in AREAS)
    top = kit.icons(f'<header class="bk-top"><a href="index.html">{{i:back}}<span class="bk-hide">말 익히기</span></a><i aria-hidden="true"></i><details class="bk-pop bk-sw wd-sw"><summary>{name}{{i:down}}</summary><div>{nav}</div></details>'
        '<nav id="wdTabs" role="tablist"><button type="button" role="tab" data-t="learn">익히기</button><button type="button" role="tab" data-t="mean">뜻 고르기</button><button type="button" role="tab" data-t="expr">말 고르기</button><button type="button" role="tab" data-t="pair">짝 맞추기</button><button type="button" role="tab" data-t="print">인쇄</button></nav>'
        '<span class="bk-sp"></span><button type="button" id="bkFull">{i:full}<span class="bk-hide">전체 화면</span></button></header>')
    body = kit.icons(rd(HERE / 'page.html').replace('{HIDE}', '뒷말 가리기' if area == 'proverb' else '뜻 가리기').replace('id="t-learn"', f'id="t-learn" data-a="{area}"')); app = kit.icons(rd(HERE / 'app.js'))
    src = f'<p class="wd-src">{CREDIT}' + (' 한자의 훈음과 급수는 한국어문회 배정한자를 따랐어요.' if area == 'saja' else '') + '</p>'
    hz = ''
    if area == 'saja': hz = HZB.serif(''.join(i['h'] for i in its), old)
    big = ''.join(i['t'] for i in its) + '문제 맞혔어요'
    css = f'{rd(ROOT / "_build/break/base.css")}\n:root{{--f:{bg};--k:{ink};--p:{main}}}\n{rd(HERE / "page.css")}\n{rd(HERE / "say.css").replace("{GBT}", gbt(big, old))}'
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{name} · 속담·관용어·사자성어 · 초등교사 홍지희</title>\n'
         f'<meta name="description" content="초등 {name} 150개({grade}): 익히기, 뜻 고르기, 말 고르기, 짝 맞추기, 학습지 인쇄">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{kit.font(re.sub("[一-鿿豈-﫿]", "", top + body + app + data + src + kit.FOOT), old)}\n{hz}\n{css}</style></head><body data-k="words">\n{top}\n<main>\n{body}</main>\n{kit.FOOT}\n{src}\n'
         f'<script>{rd(ROOT / "_build/break/base.js")}</script>\n<script>window.WD={data};\n{app}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    HL, allbad, D, SG = hanja_levels(), [], {}, same_groups()
    for area, *_ in AREAS:
        rows, b = load(area); its = items(area, rows, HL); D[area] = its
        allbad += b + check(area, rows, its) + avoid(area, its, SG)
    if allbad: print('\n'.join(allbad[:60])); sys.exit('속담·관용어·사자성어 자료 점검 실패')
    print(f'속담·관용어·사자성어 자료 점검 통과 — {len(AREAS)}개 영역 × {N}개')
    if sys.argv[1:] == ['check']: sys.exit(0)
    HZB = _hz()
    try:   # 한글 글꼴을 한 번만 줄여 둠
        t = kit.font(re.sub('[一-鿿豈-﫿]', '', json.dumps(D, ensure_ascii=False) + ''.join((HERE / n).read_text(encoding='utf-8') for n in ('build.py', 'page.html', 'app.js')) + kit.FOOT)); small = base64.b64decode(re.search(r'base64,([^)]+)\)', t)[1]); kit._src = lambda: small
    except (TypeError, AttributeError): pass
    with ProcessPoolExecutor(3) as ex: print(f'속담·관용어·사자성어 {sum(ex.map(build, [a[0] for a in AREAS], [D[a[0]] for a in AREAS]))}개 페이지 다시 만듦')
