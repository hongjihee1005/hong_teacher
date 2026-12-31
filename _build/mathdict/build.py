#!/usr/bin/env python3
"""기타 › 수학게임 › 그림 수학 사전 (2026-10-07, 2026-12-27 다시 짬 — 팝업북: 장소 스물두 곳이 종이에서 솟음)

    python3 -B _build/mathdict/build.py [check]     # project/mathdict/ book.html · quiz.html · 메뉴 · 옛 주소 넷(안내 쪽)

낱말 terms.py, 장소 places.py, 입체 그림과 이름표 자리 art3d/(shoot.js → pack.py → project/mathdict/img/·marks.json), 낱말 그림 figs.js(교과 책·수학 놀이·일일학습도 읽음 — 지우지 말 것)·figs2.js,
진행 room.js·모양 room.css, 메뉴 menu.py(home.css·home.js). dict.css는 수학 놀이가 읽으므로 남겨 둠(그림 색도 여기서). 자체 화면(hj-notheme). 고친 뒤 루트에서 python3 -B _build/logo/logo.py project/mathdict/*.html.
"""
import re, sys, json, html, base64, pathlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; OUT = ROOT / 'project/mathdict'
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE)); sys.path.insert(0, str(ROOT / '_build/break'))
from terms import TERMS
from places import PLACES
import kit
AREAS = {'num': '수와 연산', 'shape': '도형과 측정', 'rel': '변화와 관계', 'data': '자료와 가능성'}
OLD = dict(num='pizza', shape='rail', reldata='class', all='pizza')   # 옛 주소 → 처음 펼칠 장소
rd = lambda f: (HERE / f).read_text(encoding='utf-8'); esc = lambda s: html.escape(s, quote=True)
MARKS = json.loads(rd('art3d/marks.json'))
def check():
    bad, seen, figs, f2 = [], set(), rd('figs.js'), rd('figs2.js')
    for t in TERMS:
        w = t['w']
        if w in seen: bad.append(f'겹침: {w}')
        seen.add(w)
        if t['a'] not in AREAS: bad.append(f'{w}: 영역')
        if not 1 <= t['g'] <= 6: bad.append(f'{w}: 학년')
        if not t['d'].rstrip().endswith(('.', ')', '…')): bad.append(f'{w}: 뜻 끝')
        if t['fig'] and not re.search(r'\b' + t['fig'] + r'\s*:\s*function|F\.' + t['fig'] + r'\s*=', figs): bad.append(f"{w}: 그림 {t['fig']} 없음")
        if not t['fig'] and f"'{w}': function" not in f2: bad.append(f'{w}: 그림 없음(figs2.js)')
    put = [w for _, _, W in PLACES for w in W]
    bad += [f'{w}: 장소가 {put.count(w)}곳' for w in seen if put.count(w) != 1] + [f'{w}: terms.py에 없음' for w in put if w not in seen]
    for i, n, W in PLACES:
        if set(MARKS.get(i, {})) != set(W): bad.append(f'{n}: 그림 속 이름표와 낱말이 다름 {set(MARKS.get(i, {})) ^ set(W)}')
        bad += [f'{n}: 그림 {f} 없음' for f in (i, 't-' + i, *(f'{i}-{k}' for k in range(3))) if not (OUT / f'img/{f}.webp').exists()]
    return bad
def face(name, f): return f'@font-face{{font-family:{name};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode((ROOT / f"_build/play3d/fonts/{f}.woff2").read_bytes()).decode()}) format("woff2")}}'
FD = '\n'.join(l for l in rd('dict.css').splitlines() if l.startswith('.fd-'))
def bar(q):
    how = ('<ul><li>뜻을 읽고, 책에서 솟은 그림 속 이름표 가운데 알맞은 낱말을 골라요.</li><li>틀리면 고른 낱말의 뜻을 보여 줘요. 한 번 더 고를 수 있어요.</li><li>‘그림 보고’는 그림에 알맞은 낱말을 넷 가운데 골라요.</li><li>10문제예요. 몇 학년 낱말까지 나올지 위에서 골라요. 학년은 교과서에서 주로 처음 배우는 때예요(참고용).</li></ul>' if q else
           '<ul><li>그림 속 이름표를 누르면 낱말의 뜻이 책 아래쪽에 나오고, 물건 위에 노란 선이 그려져요.</li><li>양옆의 화살표나 키보드 ←, →로 다른 장소를 펼쳐요.</li><li>책 오른쪽 색인표 1~6을 누르면 그 학년 낱말을 모아 봐요.</li></ul><p><b>수업에서</b></p><ul><li>단원을 시작할 때 그 단원의 낱말 카드를 인쇄해 벽에 붙이기</li><li>‘헷갈리지 않기’를 함께 읽고 왜 헷갈리는지 이야기하기(이상과 초과)</li><li>우리 교실에서도 같은 낱말을 찾아보기</li></ul>')
    s = f'<header class="tb{" qz" if q else ""}"><a href="index.html" aria-label="차례로">{{i:back}}<span>차례</span></a><h1>{"낱말 맞히기" if q else "그림 수학 사전"}</h1>'
    if q: s += '<button type="button" data-m="d">뜻 보고</button><button type="button" data-m="f">그림 보고</button><i class="sp"></i><b id="no" style="font-size:19px;padding:0 14px;white-space:nowrap"></b>' + ''.join(f'<button type="button" data-g="{g}" aria-label="{g}학년 낱말까지">{g}</button>' for g in range(2, 7)) + '<span class="hid" style="font-weight:700;padding:0 8px 0 2px;white-space:nowrap">학년까지</span><a href="book.html" aria-label="사전 보기">{i:grid}<span>사전</span></a>'
    else: s += '<div class="fi"><input id="q" type="search" placeholder="낱말 찾기" aria-label="낱말 찾기" autocomplete="off"><div id="ls" hidden></div></div><i class="sp"></i><a href="quiz.html" aria-label="낱말 맞히기">{i:check}<span>낱말 맞히기</span></a><details class="bk-pop rt"><summary aria-label="인쇄">{i:print}<span>인쇄</span></summary><div class="pr"><p>어떤 낱말을 인쇄할까요?</p><select id="ps" aria-label="인쇄할 낱말"><option value="here">지금 펼친 장소</option>' + ''.join(f'<option value="{g}">{g}학년 낱말</option>' for g in range(1, 7)) + '<option value="all">모든 낱말</option></select><button type="button" data-pr="cards">낱말 카드 (한 쪽에 6장)</button><button type="button" data-pr="list">낱말 목록</button></div></details>'
    return s + f'<details class="bk-pop rt bk-how"><summary aria-label="이렇게 해요">{{i:help}}</summary><div>{how}</div></details><button type="button" id="bkFull" aria-label="전체 화면">{{i:full}}</button></header>'
def build(q):
    tab = ''.join(f'<a href="index.html#g{i}" aria-label="{i}학년 낱말" style="left:{x}%;top:{y}%"></a>' for i, (x, y) in enumerate(MARKS['book']['tab'], 1))
    side = '' if q else '<button type="button" class="sd" id="pv">{i:prev}<span></span></button><button type="button" class="sd" id="nx">{i:next}<span></span></button>'
    body = kit.icons(f'''{bar(q)}
<main><div class="bgd"></div><div id="bk"><div class="v"><div class="in"><img src="img/book.webp" alt=""><img id="im" alt="" style="visibility:hidden"><div id="rs" aria-hidden="true"></div><svg id="ln" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true"></svg><div id="lb"></div><nav class="tab" aria-label="학년별 낱말">{'' if q else tab}</nav></div>{side}</div><p id="nm" aria-live="polite"></p><div id="ch"></div><section id="lp" aria-live="polite"></section><section id="rp"></section></div></main>''')
    data = dict(t=TERMS, p=[dict(id=i, n=n, w=W) for i, n, W in PLACES], m={k: v for k, v in MARKS.items() if k != 'book'}, quiz=q)
    js = f"var MD={json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')};\n{rd('figs.js')}\n{rd('figs2.js')}\n{rd('room.js')}"
    f = OUT / ('quiz.html' if q else 'book.html'); old = f.read_text(encoding='utf-8') if f.exists() else ''; bs = lambda n: (ROOT / '_build/break' / n).read_text(encoding='utf-8')
    foot = kit.FOOT; ti = '낱말 맞히기 · 그림 수학 사전' if q else '그림 수학 사전'
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{ti} · 수학게임 · 교육 프로그램 · 초등교사 홍지희</title>\n<meta name="description" content="교과서 수학 낱말 {len(TERMS)}개를 팝업북에서 그림으로 찾아봐요.">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{kit.font(body + js + foot, old)}\n{face("hF", "su-h")}\n{bs("base.css")}\n{FD}\n{rd("room.css")}</style></head><body>\n{body}\n{foot}\n<div id="mdSheet"></div>\n<script>{bs("base.js")}</script>\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return 0
    f.write_text(s, encoding='utf-8'); return 1
def old(n, p):
    f = OUT / f'{n}.html'; s = f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>그림 수학 사전 · 초등교사 홍지희</title><meta name="hj-notheme" content="1"><meta http-equiv="refresh" content="0; url=book.html#{p}"><link rel="canonical" href="book.html"></head><body><p><a href="book.html#{p}">그림 수학 사전으로 가기</a></p></body></html>\n'
    if f.exists() and f.read_text(encoding='utf-8') == s: return 0
    f.write_text(s, encoding='utf-8'); return 1
if __name__ == '__main__':
    bad = check()
    if bad: print('\n'.join(bad)); sys.exit('그림 수학 사전 점검 실패')
    print(f'그림 수학 사전 점검 통과 (낱말 {len(TERMS)}개, 장소 {len(PLACES)}곳)')
    if sys.argv[1:] == ['check']: sys.exit(0)
    n = build(False) + build(True) + sum(old(*x) for x in OLD.items()); print(f'그림 수학 사전 {n}쪽 다시 만듦')
    sys.path.insert(0, str(HERE)); import menu; menu.main()
