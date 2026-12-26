#!/usr/bin/env python3
"""첫 화면 '앞이 열린 학교'(2026-12-26 재디자인). apply_theme.py의 put_gdir()가 index.html에 block()을 넣음 — 따로 돌릴 것은 없음.
방 아홉(1~6학년·기초 학습·교육 프로그램·교실 도구)과 운동장(쉬는 시간)이 메뉴. 학년 방을 누르면 불이 켜지고 오른쪽에 그 학년 수업이 나옴.
수업 링크는 학년 길잡이(gdir)에서, 아래 '모든 방'은 index.html의 원래 카드(.hj-bento, 숨김)에서 저절로 읽음."""
import json, pathlib, re
HERE = pathlib.Path(__file__).resolve().parent
TINT = {1: ('#FDEAE3', '#B2472B'), 2: ('#FFF3D2', '#8F6100'), 3: ('#EAF5E1', '#3F7426'), 4: ('#E0F1FA', '#1F6590'), 5: ('#EFE8FB', '#6A48B4'), 6: ('#DFF2EE', '#17705F')}
SUB = {'korean': '국어', 'math': '수학', 'social': '사회', 'science': '과학'}
def links(h, cls): return re.findall(r'<a class="' + cls + r'"[^>]*?href="([^"]+)"([^>]*)>(.*?)</a>', h, re.S)
def units(u):
    """그 학기 목록 쪽에서 단원 이름을 차례대로 읽음(지어내지 않음)"""
    f = HERE.parents[1] / u
    if not f.exists(): return []
    t = f.read_text(encoding='utf-8'); t = t[t.find('<!--/hj-hero-->'):t.rfind('<footer')]; t = re.sub(r'<(style|script|svg)\b.*?</\1>', '', t, flags=re.S); d = {}
    for n, x in re.findall(r'>\s*[^\w<]*(\d)단원\s*[·.:]?\s*([^<]{1,40}?)\s*<', t):
        if '차시' not in x and x.strip(): d.setdefault(n, x.strip())
    return [d[k] for k in sorted(d)]
SKIP = ('네이버', '맞춤법 검사기', '3D 체험관', '교과 책')   # 첫 화면에는 배움과 바로 이어지는 것 세 가지만. 나머지는 과목방과 학년 쪽에
def panel(g, gd):
    rows = ''
    for k, b in re.findall(r'<section class="hd-col[^"]*" data-k="(\w+)"[^>]*>(.*?)</section>', gd, re.S):
        head = re.search(r'<a class="hd-head hd2-h" href="([^"]+)"', b)[1]; sem = ''; un = {}
        for v, c in re.findall(r'<div class="hd2-c" data-v="([^"]+)">(.*?)</div></div>', b, re.S):
            a = links(c, 'hd-sem')
            if a: sem += f'<span class="hm-sem"><i>' + v.replace(' 버전', '') + '</i>' + ''.join(f'<a href="{u}" data-m="{t[0]}">{t}</a>' for u, _, t in a) + '</span>'
            if v == '교과서':
                for u, _, t in a: un[t[0]] = (u, units(u))
        ut = ''.join(f'<p class="hm-u" data-m="{m}"><a href="{u}"><b>{m}학기 단원</b> {", ".join(x.replace(", ", "·") for x in L)}</a></p>' for m, (u, L) in un.items() if L)
        al = links(b, 'hd-gl'); ex = [(u, x, t) for u, x, t in al if not t.startswith(SKIP)] if ut else [q for q in al if not q[2].startswith('네이버')]
        ext = ''.join(f'<a href="{u}">{t}</a>' for u, x, t in ex[:3 if ut else 5]) + f'<a class="hm-mo" href="{head}">모두 보기</a>'
        rows += f'<div class="hm-r" data-k="{k}"><a class="hm-s" href="{head}"><img src="img/home/i{g}-{k}.webp" width="300" height="220" alt="" loading="{"eager" if g == 3 else "lazy"}">{SUB[k]}</a><div>{sem and f"<p>{sem}</p>"}{ut}<p class="hm-x">{ext}</p></div></div>'
    more = ''.join(f'<a href="{u}">{re.sub(r"^[1-6]학년 ", "", n)}</a>' for u, n in re.findall(r'<a class="hd-ext hd-wide" href="([^"]+)">.*?<span class="hd-wnm">(.*?)</span>', gd, re.S))
    if g < 3:
        rows += f'<div class="hm-r"><a class="hm-s" href="common/study/g{g}.html"><img src="img/home/i{g}-daily.webp" width="300" height="220" alt="" loading="lazy">날마다</a><div><p class="hm-x">{more}</p></div></div>'; more = ''
    return (f'<section class="hm-g" data-g="{g}" aria-label="{g}학년 수업"{"" if g == 3 else " hidden"}><p class="hm-no"><b>{g}</b>학년 교실</p>{rows}'
            f'<div class="hm-ft"><p class="hm-x">{more}</p><a class="hm-in" href="grade{g}/index.html">{g}학년 교실로 들어가기</a></div></section>')
SCH = [('a', '색 블록 학교'), ('b', '벽돌 학교'), ('c', '국제학교'), ('d', '미래학교'), ('e', '숲속 나무 학교'), ('f', '한옥 학교')]
def places(k):
    """학교 그림에서 방 아홉·운동장·시계의 자리(퍼센트). 원본 art3d/pts/<k>.json은 그림을 찍을 때 함께 나옴"""
    P = json.loads((HERE / f'art3d/pts/{k}.json').read_text(encoding='utf-8')); R = []
    def box(pts): xs, ys = zip(*pts); return min(xs), min(ys), max(xs) - min(xs), max(ys) - min(ys)
    def lit(x, y, w, h): return f'left:{x:.2f}%;top:{y:.2f}%;width:{w:.2f}%;height:{h:.2f}%;--bs:{10000 / w:.1f}% {10000 / h:.1f}%;--bp:{x / (100 - w) * 100:.2f}% {y / (100 - h) * 100:.2f}%'
    for q in P['rooms']:
        x, y, w, h = box(q['p'] + q['p2']); cp = ','.join(f'{(a - x) / w * 100:.1f}% {(b - y) / h * 100:.1f}%' for a, b in q['p'])
        R.append([f'{lit(x, y, w, h)};--cp:polygon({cp})', f'left:{(q["l"][0] - x) / w * 100:.1f}%;top:{(q["l"][1] - y) / h * 100:.1f}%;--r:{q["rot"]}deg'])
    a, b = P['yard']; q = P['yl']; w, h = min(b[0], 99.5) - a[0], q['l'][1] + 3.4 - a[1]
    R.append([f'{lit(a[0], a[1], w, h)};--cp:none', f'left:{(q["l"][0] - a[0]) / w * 100:.1f}%;top:{(q["l"][1] - a[1]) / h * 100:.1f}%;--r:{q["rot"]}deg'])
    c, r = P['clock']; cr = r[0] - c[0]
    return dict(r=R, c=f'left:{c[0] - cr:.2f}%;top:{c[1] - cr * 16 / 15:.2f}%;width:{cr * 2:.2f}%', z=f'{min(P["hz"], 74)}%')
def block(gdir, page):
    N = [(f'{g}학년', f'grade{g}/index.html') for g in range(1, 7)] + [('기초 학습', 'common/index.html'), ('교육 프로그램', 'project/index.html'), ('교실 도구', 'tools/index.html'), ('쉬는 시간', 'break/index.html')]
    PL = {k: places(k) for k, _ in SCH}; A = PL['a']
    rooms = ''.join(f'<a class="hm-rm{" hm-yd" if i == 9 else ""}" href="{u}"' + (f' data-g="{i + 1}"' if i < 6 else '') + f' style="{A["r"][i][0]}"><b style="{A["r"][i][1]}">{n}</b></a>' for i, (n, u) in enumerate(N))
    import importlib.util as U; sp = U.spec_from_file_location('hj_sky', HERE / 'sky.py'); sky = U.module_from_spec(sp); sp.loader.exec_module(sky)
    air = '<div class="hm-far" aria-hidden="true"></div><div class="hm-air" aria-hidden="true">' + '<i></i>' * 12 + '</div>'
    clock = (f'<svg class="hm-ck" viewBox="-50 -50 100 100" aria-hidden="true" style="{A["c"]}">'
             '<g stroke="#2A3550" stroke-linecap="round"><path id="hmH" d="M0 5V-20" stroke-width="6"/><path id="hmM" d="M0 6V-31" stroke-width="4"/></g><circle r="4" fill="#D9483B"/></svg>')
    ar = lambda d: f'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="{d}"/></svg>'
    pick = (f'<div class="hm-pk"><button type="button" data-d="-1" aria-label="앞 학교">{ar("M15 5l-7 7 7 7")}</button><button type="button" class="hm-nm" aria-expanded="false" aria-controls="hmPk" title="학교 고르기">색 블록 학교</button><button type="button" data-d="1" aria-label="뒤 학교">{ar("M9 5l7 7-7 7")}</button>'
            '<div class="hm-ls" id="hmPk" role="group" aria-label="학교 고르기" hidden>' + ''.join(f'<button type="button" data-s="{k}"><i></i><span>{n}</span></button>' for k, n in SCH) + '</div></div>')
    import base64
    ff = ''.join(f'@font-face{{font-family:hms{k};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode((HERE / f"fonts/{k}.woff2").read_bytes()).decode()}) format("woff2")}}' for k, _ in SCH)
    pans = ''.join(panel(g, gdir(g, f'grade{g}/')) for g in range(1, 7))
    tabs = ''.join(f'<button type="button" data-g="{g}" aria-label="{g}학년"' + (' aria-current="true"' if g == 3 else '') + f'>{g}</button>' for g in range(1, 7))
    al = ''
    for cls, body in re.findall(r'<section class="bn (bn-\w[^"]*)">(.*?)</section>', page, re.S):
        nm = re.search(r'<h2 class="sec-h">([^<]+)', body)[1]; url = re.search(r'<a class="(?:hj-tonly )?bn-all" href="([^"]+)"', body)[1]; gr = ''
        parts = re.split(r'<span class="bn-gl">(.*?)</span>', body); parts = [('', parts[0])] if len(parts) == 1 else list(zip(parts[1::2], parts[2::2]))
        for lab, h in parts:
            a = ''.join(f'<a href="{u}"{x}>{t}</a>' for u, x, t in re.findall(r'<a class="[^"]*card room[^"]*"[^>]*?href="([^"]+)"((?: target="_blank" rel="noopener")?)>.*?<span class="nm">(.*?)</span></a>', h, re.S))
            gr += f'<p>{lab and f"<i>{lab}</i>"}{a}</p>'
        pic = {'기초 학습': 'common/img/study', '교육 프로그램': 'common/img/play3d', '교실 도구': 'class/img/timer', '쉬는 시간': 'class/img/puzzle', '업무': 'class/img/work'}[nm]
        al += f'<section class="hm-d{" hj-tonly" if "hj-tonly" in cls else ""}"><a class="hm-dp" href="{url}" tabindex="-1" aria-hidden="true"><img src="{pic}.webp" alt="" loading="lazy"></a><h2 class="sec-h">{nm}</h2><a class="hm-dl" href="{url}">모두 보기</a>{gr}</section>'
    css, js = ((HERE / f).read_text(encoding='utf-8') for f in ('home.css', 'home.js'))
    st = ''.join(f'.hm[data-g="{g}"]{{--tint:{a};--ink:{b}}}' for g, (a, b) in TINT.items())
    return (f'<!--hj-gdir--><style id="hm-css">{ff}{css}{st}{sky.css()}</style><div class="hm" data-g="3" data-s="a"><div class="hm-pic" style="--hz:{A["z"]}"><nav class="hm-sc" aria-label="학교 안 둘러보기">{air}'
            f'<img width="1600" height="1500" alt="앞이 열린 3층 학교. 1층은 1~3학년, 2층은 4~6학년 교실, 3층은 기초 학습, 교육 프로그램, 교실 도구, 마당은 쉬는 시간">{clock}{rooms}</nav>{pick}</div><script>window.HMS={json.dumps(PL, ensure_ascii=False, separators=(",", ":"))};{(HERE / "pick.js").read_text(encoding="utf-8")}</script><noscript><style>.hm-sc>img{{content:url(img/home/school-a.webp)}}</style></noscript>'
            f'<div class="hm-pan"><h2 class="sec-h">학년별 수업</h2><div class="hm-tb" role="group" aria-label="학년 고르기">{tabs}<span>학년</span></div>{pans}</div></div>'
            f'<div class="hm-all">{al}</div><script>{js}</script><!--/hj-gdir-->')

GRJS = "<script>(function(){try{var s=localStorage.getItem('hj-school');if(/^[a-f]$/.test(s))document.querySelector('.gr').dataset.s=s}catch(e){}})()</script>"   # 첫 화면에서 고른 학교의 글자체
def grade(g, gd, find):
    """학년 쪽 '교실 책상'(2026-12-26): 과목마다 책상 하나(그림 img/home/g<학년>-<과목>.webp), 책상 아래에 수업과 연습·활동·영상."""
    a, b = TINT[g]; W = {1: '#F8CDBE', 2: '#FCE09A', 3: '#CFE6BF', 4: '#BFE1F2', 5: '#D9CCF4', 6: '#BCE3DA'}[g]; cols = ''
    img = lambda k, n: f'<img src="../img/home/g{g}-{k}.webp" width="720" height="630" alt="" loading="eager">'
    subs = re.findall(r'<section class="hd-col[^"]*" data-k="(\w+)"[^>]*>(.*?)</section>', gd, re.S)
    more = [(u, re.sub(r'^[1-6]학년 ', '', n)) for u, n in re.findall(r'<a class="hd-ext hd-wide" href="([^"]+)">.*?<span class="hd-wnm">(.*?)</span>', gd, re.S)]
    for k, h in subs:
        head = re.search(r'<a class="hd-head hd2-h" href="([^"]+)"', h)[1]; sem = ''
        for v, c in re.findall(r'<div class="hd2-c" data-v="([^"]+)">(.*?)</div></div>', h, re.S):
            q = links(c, 'hd-sem')
            if q: sem += f'<p class="gr-sem"><i>{v}</i>' + ''.join(f'<a href="{u}">{t}</a>' for u, _, t in q) + '</p>'
        ext = ''
        for lab, c in re.findall(r'<div class="hd2-g"><i>(.*?)</i><span>(.*?)</span></div>', h, re.S):
            ext += f'<p class="gr-x"><i>{lab}</i><span>' + ''.join(f'<a href="{u}"{" target=_blank rel=noopener" if u.startswith("http") else ""}>{t}</a>' for u, _, t in links(c, 'hd-gl')) + '</span></p>'
        cols += f'<section class="gr-c" data-k="{k}"><a class="gr-h" href="{head}">{img(k, SUB[k])}<h2>{SUB[k]}</h2></a><div class="gr-b">{sem}{ext}</div></section>'
    if g < 3:
        cols += f'<section class="gr-c"><a class="gr-h" href="{more[0][0]}">{img("daily", "")}<h2>날마다</h2></a><div class="gr-b"><p class="gr-x gr-big"><span>' + ''.join(f'<a href="{u}">{n}</a>' for u, n in more) + '</span></p></div></section>'; tail = ''
    else: tail = '<p class="gr-t"><i>함께 해요</i>' + ''.join(f'<a href="{u}">{n}</a>' for u, n in more) + '</p>'
    nav = ''.join(f'<a href="../grade{n}/index.html"' + (' aria-current="page"' if n == g else '') + f' aria-label="{n}학년">{n}</a>' for n in range(1, 7))
    css = (HERE / 'grade.css').read_text(encoding='utf-8')
    return (f'<style id="gr-css">{css}</style><div class="gr" data-s="a" style="--wall:{W};--tint:{a};--ink:{b};--n:{len(subs) + (g < 3)}"><div class="gr-top"><p class="gr-no"><b>{g}</b>학년 교실</p>'
            f'<div class="gr-r"><nav class="gr-n" aria-label="다른 학년">{nav}<span>학년</span></nav>{find}</div></div><div class="gr-row">{cols}</div>{tail}</div>{GRJS}')
