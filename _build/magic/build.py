#!/usr/bin/env python3
"""기타 › 수학게임 › 수학 마술 페이지 만들기 (2026-10-07)

    python3 _build/magic/build.py          # project/magic/<마술>.html (먼저 점검)
    python3 _build/magic/build.py check

2026-12-26부터 자체 화면(봉인된 편지): 마술 목록·비밀 풀이는 tricks.py, 화면 seal.css·seal.js, 마술마다 tricks/<id>.js(window.TRICK(api), 덧그림이 있으면 window.SECRET), 그림 art.py.
메뉴는 menu.py(원래 카드는 숨겨 둠). 고친 뒤 루트에서 python3 -B _build/logo/logo.py project/magic/*.html.
"""
import re, sys, json, pathlib, html
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / 'project' / 'magic'
sys.dont_write_bytecode = True
sys.path.insert(0, str(HERE))
from tricks import TRICKS

def check():
    bad, ids = [], set()
    for t in TRICKS:
        if t['id'] in ids: bad.append(t['id'] + ': 겹침')
        ids.add(t['id'])
        for k in ('title', 'ico', 'acc', 'rec', 'intro', 'think', 'secret', 'friend'):
            if not t.get(k): bad.append(f"{t['id']}: {k} 빔")
        js = HERE / 'tricks' / f"{t['id']}.js"
        if not js.exists() or 'window.TRICK = function' not in js.read_text(encoding='utf-8'): bad.append(f"{t['id']}: tricks/{t['id']}.js 없음")
    # 수학 점검: 1089, 수 카드, 9의 마술, 11 곱하기
    for n in range(100, 1000):
        a, c = n // 100, n % 10
        if abs(a - c) < 2: continue
        r = int(str(n)[::-1]); d = abs(n - r); rd = int(str(d).zfill(3)[::-1])
        if d + rd != 1089: bad.append(f'1089 아님: {n}'); break
    for n in range(1, 32):
        if sum(k for k in (1, 2, 4, 8, 16) if n & k) != n: bad.append(f'카드: {n}')
    for n in range(1000, 10000):
        r = n - sum(map(int, str(n)))
        if r % 9: bad.append(f'9의 마술: {n}'); break
    for n in range(10, 100):
        a, b = divmod(n, 10)
        if a * 100 + (a + b) * 10 + b != n * 11: bad.append(f'11: {n}'); break
    return bad

def esc(s): return html.escape(s)

def sheet(t):
    s = f'<div class="mc-pg"><div class="mc-hd"><b>🎩 마술 카드 · {esc(t["title"])}</b><span>____학년 ____반 이름 __________</span></div><p>{esc(t["intro"])}</p>'
    s += '<h3>🎭 친구에게 해 보는 차례</h3><ol>' + ''.join(f'<li>{x}</li>' for x in t['friend']) + '</ol>'
    s += '<h3>🤔 비밀을 생각해 봐요</h3><ol>' + ''.join(f'<li>{x}</li>' for x in t['think']) + '</ol>'
    s += '<div class="mc-wr"><h3>✏️ 내가 찾은 비밀(까닭)을 써요</h3><div></div></div><p class="mc-ft">수학 마술 · 초등교사 홍지희</p></div>'
    if t.get('card') == 'cards':
        cs = ''.join(f'<div class="mc-card"><b>카드 {"①②③④⑤"[i]}</b><span>' + ''.join(f'<i>{n}</i>' for n in range(1, 32) if n & k) + '</span></div>' for i, k in enumerate((1, 2, 4, 8, 16)))
        s += f'<div class="mc-pg"><div class="mc-hd"><b>✂️ 생각한 수 맞히기 카드</b><span>점선을 따라 잘라 써요</span></div><div class="mc-cards">{cs}</div><p class="mc-ft">수학 마술 · 초등교사 홍지희</p></div>'
    return s

CAP = dict(n1089='이 안에 답이 미리 적혀 있어요', three='이 안에 답이 미리 적혀 있어요', predict='이 안에 답이 미리 적혀 있어요', cards='카드를 모두 고르면 마술사가 답을 써서 봉해요', calendar='날짜를 고르면 마술사가 답을 써서 봉해요', nine='마술사는 숨긴 숫자를 맞힐 수 있을까요?', dicetower='', eleven='수를 정하면 마술사가 바로 답을 써서 봉해요')
FIX = {'n1089', 'nine', 'eleven'}   # 자릿수가 정해진 수: 다 쓰면 저절로 정해짐
def fnt(name, text, f, old=''):
    """글꼴(고운바탕, SIL OFL)에서 쓰는 글자만 남긴 CSS. 같은 글자면 예전 쪽(old)에 든 것을 그대로 씀(만들기가 느려서)"""
    import io, base64, hashlib
    text = ''.join(sorted(set(text))); tag = hashlib.md5((f + text).encode()).hexdigest()[:10]
    m = re.search(r'/\*mlf:' + tag + r'\*/@font-face\{.*?\}', old, re.S)
    if m: return m[0]
    from fontTools import subset
    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern']; t = subset.load_font(str(ROOT / f'_build/play3d/fonts/{f}.woff2'), o); t['head'].modified = 3800000000; t.recalcTimestamp = False
    s = subset.Subsetter(o); s.populate(text=text); s.subset(t); b = io.BytesIO(); t.flavor = 'woff2'; t.save(b)
    return f'/*mlf:{tag}*/@font-face{{font-family:{name};font-weight:700;font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format("woff2")}}'

def noemo(s): return re.sub('[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F] ?', '', s)
def build(t, k, bk=None, gb=''):
    """bk가 없으면 화면에 쓰는 글만 돌려줌(글꼴은 여덟 쪽이 같은 것을 한 번만 만들어 씀)"""
    import art; sys.path.insert(0, str(ROOT / '_build/break')); import kit
    rd = lambda f: f.read_text(encoding='utf-8'); i = t['id']; c, d = art.C[i]; nx = TRICKS[(k + 1) % len(TRICKS)]; ol = lambda L: '<ol>' + ''.join(f'<li>{noemo(x)}</li>' for x in L) + '</ol>'
    env = lambda o, a: (f'<div class="ev{o}"{a}><div class="bk"></div><div class="sp">{{SP}}</div><svg viewBox="0 0 280 194" style="z-index:2"><path d="M0 66L140 144L280 66V188Q280 194 274 194H6Q0 194 0 188Z" fill="#FFF9EE"/><path d="M0 66L140 144L280 66V188Q280 194 274 194H6Q0 194 0 188Z" fill="{c}" opacity=".36"/><path d="M2 192L124 135M278 192L156 135M0 66L140 144L280 66" stroke="{c}" stroke-width="2.4" fill="none"/></svg>'
                        f'<svg class="fl" viewBox="0 0 280 194"><path d="M0 6Q0 0 6 0H274Q280 0 280 6L148 118Q140 125 132 118Z" fill="#FFFBF2"/><path d="M0 6Q0 0 6 0H274Q280 0 280 6L148 118Q140 125 132 118Z" fill="{c}" opacity=".5"/><path d="M0 5L132 118Q140 125 148 118L280 5" stroke="{c}" stroke-width="2.4" fill="none"/></svg><div class="sl">{k + 1}</div></div>')
    tab = lambda n, s: f'<button type="button" role="tab" aria-selected="{"true" if n == 1 else "false"}">{{i:lock}}{s}</button>'
    top = kit.icons(f'<header class="bk-top"><a href="index.html" aria-label="편지 여덟 통으로">{{i:back}}<span class="bk-hide">편지 여덟 통</span></a><div class="ml-t" role="tablist" aria-label="차례">{tab(1, "해 보기")}{tab(2, "비밀 찾기")}{tab(3, "친구에게")}</div><button type="button" id="bkFull" aria-label="전체 화면">{{i:full}}<span class="bk-hide">전체 화면</span></button></header>')
    body = kit.icons(f'<section class="ml-v" id="v1"><div class="ml-do"><div class="ml-l">{env("", " id=mlE").replace("{SP}", "")}<p class="ml-c" id="mlC" role="status"></p></div><div class="pp"><h1>{t["title"]}</h1><div class="ml-b" id="mlB"></div><p class="ml-m" id="mlM" role="status"></p><div class="ml-f"><button type="button" class="tx" id="mlA" hidden>처음부터 또 해 보기</button><button type="button" class="go" id="mlGo" disabled>봉인 풀기</button></div></div></div></section>'
                     f'<section class="ml-v" id="v2" hidden><div class="ml-2"><div class="pp"><h2>비밀을 찾아봐요</h2>{ol(t["think"])}<label class="ml-n">내가 찾은 비밀<textarea id="mlN" maxlength="600"></textarea></label></div><div class="fold" id="mlF"><p>먼저 생각해 본 다음<br>비밀 편지를 펼쳐요</p><button type="button" class="go" id="mlU">비밀 편지 펼치기</button></div><div class="pp sc" id="mlS" hidden><h2>비밀 편지</h2>{"".join(f"<p>{noemo(x)}</p>" for x in t["secret"])}<div class="vz" id="mlV" hidden></div><div class="nx"><button type="button" class="tx" id="ml3">친구에게 해 보기</button></div></div></div></section>'
                     f'<section class="ml-v" id="v3" hidden><div class="ml-3"><div class="ml-l">{env(" open", "").replace("{SP}", f"<svg viewBox=&quot;-105 -100 210 200&quot; style=&quot;position:static;height:74%&quot;>".replace("&quot;", chr(34)) + art.TR[i](c, d) + "</svg>")}</div><div class="pp"><h2>친구에게 해 보기</h2>{ol(t["friend"])}<div class="nx"><button type="button" id="mlP">{{i:print}}마술 카드 인쇄</button><a href="{nx["id"]}.html">이어서: {nx["title"]}</a></div></div></div></section>')
    js = f"window.MG={json.dumps(dict(id=i, cap=CAP[i], fix=int(i in FIX)), ensure_ascii=False)};\n" + rd(HERE / 'tricks' / f'{i}.js') + rd(HERE / 'seal.js')
    sh = noemo(sheet(t))
    if bk is None: return top + body + js + sh
    out = OUT / f'{i}.html'; old = out.read_text(encoding='utf-8') if out.exists() else ''
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{t["title"]} · 수학 마술 · 수학게임 · 교육 프로그램 · 초등교사 홍지희</title>\n<meta name="description" content="{t["intro"]}">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{bk}\n{gb}\n{rd(ROOT / "_build/break/base.css")}\n:root{{--c:{c};--d:{d};--acc:{d}}}\n{rd(HERE / "seal.css")}</style></head><body data-v="play">\n{top}\n<main>\n{body}\n</main>\n{kit.FOOT}\n<div id="mjSheet">{sh}</div>\n'
         f'<script>{rd(ROOT / "_build/break/base.js")}</script>\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    bad = check()
    if bad: print('\n'.join(bad)); sys.exit('수학 마술 점검 실패')
    print('수학 마술 점검 통과(1089·수 카드·9의 마술·11 곱하기 모든 경우 확인)')
    if sys.argv[1:] == ['check']: sys.exit(0)
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    f = OUT / f"{TRICKS[0]['id']}.html"; old = f.read_text(encoding='utf-8') if f.exists() else ''; txt = ''.join(build(t, k) for k, t in enumerate(TRICKS)) + kit.FOOT
    bk = kit.font(txt, old); gb = fnt('MLB', ''.join(sorted({c for c in txt if '가' <= c <= '힣' or ord(c) < 127})), 'gb-b', old)
    n = sum(build(t, k, bk, gb) for k, t in enumerate(TRICKS))
    print(f'수학 마술 {n}쪽 다시 만듦 (모두 {len(TRICKS)}가지)')
    sys.path.insert(0, str(HERE)); import menu; menu.main()
