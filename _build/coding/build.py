#!/usr/bin/env python3
"""기타 › 수학게임 › 코딩 만들기 (2026-10-07, 2026-12-26 다시 짬)

    python3 _build/coding/build.py [check]     # project/coding/missions.html · free.html + 메뉴

장소 넷(모래밭 거북이 · 운동장 수레 · 하늘 비행기 · 잔디 깎는 차) 가운데 고름 — 명령과 미션은 같고 그림·남는 선·지워지는 모습이 다름.
미션 missions.py(풀이 sol을 화면에서 그대로 실행해 점선을 그림), 장소 그림 place.js, 실행 core.js, 화면 room.js·room.css. 자체 화면(hj-notheme).
고친 뒤 루트에서 python3 -B _build/logo/logo.py project/coding/*.html.
"""
import re, sys, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / 'project' / 'coding'
sys.dont_write_bytecode = True
sys.path.insert(0, str(HERE))
from missions import MISSIONS

PLACES = [('sand', '모래밭'), ('yard', '운동장'), ('sky', '하늘'), ('lawn', '잔디밭')]
R = lambda n, *b: [['rep', n], *[list(x) for x in b], ['end']]
EXAMPLES = [
 dict(name='별', prog=[['col', 2]] + R(5, ('fd', 150), ('rt', 144))),
 dict(name='꽃', prog=[['col', 6]] + R(12, *R(6, ('fd', 40), ('rt', 60)), ('rt', 30))),
 dict(name='소용돌이', prog=[['col', 4], ['fd', 10], ['rt', 90], ['fd', 20], ['rt', 90], ['fd', 30], ['rt', 90], ['fd', 40], ['rt', 90], ['fd', 50], ['rt', 90], ['fd', 60], ['rt', 90], ['fd', 70], ['rt', 90], ['fd', 80], ['rt', 90], ['fd', 90], ['rt', 90], ['fd', 100], ['rt', 90], ['fd', 110], ['rt', 90], ['fd', 120]]),
 dict(name='해', prog=[['col', 1]] + R(18, ('fd', 120), ('bk', 120), ('rt', 20))),
 dict(name='다각형 탑', prog=[['col', 3]] + R(3, ('fd', 60), ('rt', 120)) + R(4, ('fd', 60), ('rt', 90)) + R(5, ('fd', 60), ('rt', 72)) + R(6, ('fd', 60), ('rt', 60))),
]
PAGES = [
 dict(id='missions', title='그림 미션', rec='3~6학년 · 각도, 정다각형, 규칙과 반복', desc='명령을 이어 점선 그림을 똑같이 그리는 미션 18개',
      how=['명령을 누르면 종이에 적혀요. 적은 명령을 누르면 수를 바꾸거나 차례를 옮길 수 있어요.', '명령을 고른 채 새 명령을 누르면 그 아래에 들어가요.', '‘한 칸씩’은 명령을 하나씩 보여 줘요. 돌 때는 도는 각도가 나와요.', '오른쪽으로 돌기는 시계 방향이에요. 처음에 어느 쪽을 보는지 살펴봐요.', '적은 명령으로 그리면 별이 늘어요.'],
      idea=['정다각형에서 도는 각(360 ÷ 변의 수)과 도형의 한 각을 견주어 봐요.', '짝 코딩: 한 명은 명령을 말하고 한 명은 적어요.', '별(144°)처럼 두 바퀴를 도는 도형을 찾아봐요.', '운동장에 나가 친구에게 명령을 말해 주고 정말 그 도형이 되는지 봐요.']),
 dict(id='free', title='마음대로 그리기', rec='모든 학년 · 반복과 각으로 무늬 만들기', desc='색과 반복으로 나만의 무늬를 그리는 코딩',
      how=['보기를 불러와 수를 바꿔 보면서 시작해요.', '‘색’ 뒤에 긋는 선은 그 색으로 그려져요.', '‘선 멈추기’ 뒤에는 선을 긋지 않고 움직여요.'],
      idea=['반복 수와 도는 각을 바꾸면 무늬가 어떻게 달라지는지 표로 정리해요.', '우리 반 무늬 전시회를 열어요.']),
]
def fnt(name, text, old='', f='su-h'):
    """글꼴(SUIT, SIL OFL)에서 쓰는 글자만 남긴 CSS. 같은 글자면 예전 쪽(old)에 든 것을 그대로 씀(만들기가 느려서)"""
    import io, base64, hashlib
    text = ''.join(sorted(set(text))); tag = hashlib.md5((f + text).encode()).hexdigest()[:10]
    m = re.search(r'/\*cdf:' + tag + r'\*/@font-face\{.*?\}', old, re.S)
    if m: return m[0]
    from fontTools import subset
    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern']; t = subset.load_font(str(ROOT / f'_build/play3d/fonts/{f}.woff2'), o); t['head'].modified = 3800000000; t.recalcTimestamp = False
    s = subset.Subsetter(o); s.populate(text=text); s.subset(t); b = io.BytesIO(); t.flavor = 'woff2'; t.save(b)
    return f'/*cdf:{tag}*/@font-face{{font-family:{name};font-weight:900;font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format("woff2")}}'

def check():
    bad = []
    for i, m in enumerate(MISSIONS):
        depth = 0
        for b in m['sol']:
            if b[0] == 'rep': depth += 1
            if b[0] == 'end': depth -= 1
            if depth < 0: bad.append(f'미션 {i+1}: 반복 짝')
        if depth: bad.append(f'미션 {i+1}: 반복 짝')
        if not m['rep'] and any(b[0] == 'rep' for b in m['sol']): bad.append(f'미션 {i+1}: 반복을 못 쓰는데 풀이에 반복')
        if not m['pen'] and any(b[0] in ('pu', 'pd') for b in m['sol']): bad.append(f'미션 {i+1}: 펜 블록을 못 쓰는데 풀이에 펜')
    return bad

def build(t, bk=None):
    """bk가 없으면 화면에 쓰는 글만 돌려줌(글꼴은 두 쪽이 같은 것을 한 번만 만들어 씀)"""
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    rd = lambda f: (HERE / f).read_text(encoding='utf-8'); i = t['id']; ms = i == 'missions'; li = lambda L: '<ul>' + ''.join(f'<li>{x}</li>' for x in L) + '</ul>'
    how = f'<p><b>이렇게 해요</b></p>{li(t["how"])}<p><b>수업에서</b> ({t["rec"]})</p>{li(t["idea"])}'
    ink = re.search(r"INK = \[null, (.*?)\]", rd('place.js'))[1].replace("'", '').split(', ')
    ch = lambda k, n, c='', a='': f'<button type="button" data-k="{k}"{c}{a}>{n}</button>'
    body = kit.icons(f'<div class="sg" id="cdS"><canvas id="cdB"></canvas><canvas id="cdT"></canvas><canvas id="cdV" role="img" aria-label="그림판"></canvas></div>'
        f'<div class="hd" id="cdH"><div class="tt">' + ('<h1><button type="button" id="cdPv" aria-label="앞 미션">{i:prev}</button><small id="cdNo">1</small><span id="cdT1"></span><button type="button" id="cdNx" aria-label="뒤 미션">{i:next}</button></h1>' if ms else '<h1 class="f">마음대로 그리기</h1>') + '<div class="ms" id="cdM" role="status"></div></div>'
        '<div class="pl" role="group" aria-label="어디에 그릴까요">' + ''.join(f'<button type="button" data-pl="{k}" aria-label="{n}" title="{n}" aria-pressed="false"></button>' for k, n in PLACES) + '</div></div>'
        f'<section class="pp" id="cdP" aria-label="명령 적는 종이"><div class="pt"><a href="index.html" id="cdHome">{{i:back}}그림 고르기</a><span>'
        + ('<button type="button" id="cdPr" aria-label="활동지 인쇄">{i:print}</button>' if ms else '<button type="button" id="cdPng" aria-label="그림 저장">{i:save}</button>')
        + f'<details class="bk-pop bk-how"><summary aria-label="이렇게 해요">{{i:help}}</summary><div>{how}</div></details><button type="button" id="bkFull" aria-label="전체 화면">{{i:full}}</button></span></div>'
        + ('' if ms else '<div class="ex" role="group" aria-label="보기 불러오기">' + ''.join(f'<button type="button" data-ex="{k}">{e["name"]}</button>' for k, e in enumerate(EXAMPLES)) + '</div>')
        + '<ol id="cdL" aria-label="내 명령"></ol><div class="qn"><span id="cdQ"></span><span><button type="button" id="cdU">{i:undo}되돌리기</button><button type="button" id="cdX">{i:erase}지우기</button></span></div>'
        '<div class="kp" id="cdK" hidden><p id="cdKt"></p>' + ''.join(f'<button type="button" data-n="{n}" aria-label="{a}">{n if n != "<" else "⌫"}</button>' for n, a in [*((str(k), str(k)) for k in range(1, 6)), ('-', '하나 빼기'), *((str(k), str(k)) for k in (6, 7, 8, 9, 0)), ('+', '하나 더하기')]).replace('>-<', '>−<') + '</div>'
        '<div class="cp" id="cdC" hidden role="group" aria-label="색">' + ''.join(f'<button type="button" data-c="{k}" style="--k:{c}" aria-label="{n}"></button>' for k, (c, n) in enumerate(zip(['#fff', *ink], ['처음 색', '빨강', '주황', '초록', '파랑', '보라', '분홍']))) + '</div>'
        '<div class="ch" role="group" aria-label="명령 넣기">' + ch('fd', '앞으로') + ch('bk', '뒤로') + ch('rep', '반복', '', ' data-if="rep"' if ms else '') + ch('rt', '오른쪽으로', ' class="h"') + ch('lt', '왼쪽으로', ' class="h"')
        + (ch('pu', '선 멈추기', ' class="h"', ' data-if="pen"') + ch('pd', '선 다시 긋기', ' class="h"', ' data-if="pen"') if ms else ch('pu', '선 멈추기') + ch('pd', '선 긋기') + ch('col', '색')) + '</div>'
        '<div class="rn"><button type="button" id="cdGo">출발</button><button type="button" id="cdO">한 칸씩</button><button type="button" id="cdSp" aria-label="빠르기 바꾸기"><span hidden></span>보통</button></div></section>')
    js = 'window.CDR=' + json.dumps(dict(ms=MISSIONS) if ms else dict(ex=EXAMPLES), ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + ';\n' + rd('place.js') + rd('core.js') + rd('room.js')
    if bk is None: return body + js
    out = OUT / f'{i}.html'; old = out.read_text(encoding='utf-8') if out.exists() else ''; bs = lambda f: (ROOT / '_build/break' / f).read_text(encoding='utf-8')
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{t["title"]} · 코딩 · 수학게임 · 교육 프로그램 · 초등교사 홍지희</title>\n<meta name="description" content="{t["desc"]}">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{bk}\n{bs("base.css")}\n{rd("room.css")}</style></head><body data-v="play" data-p="sand">\n<main>\n{body}\n</main>\n{kit.FOOT}\n<div id="ttSheet"></div>\n<script>{bs("base.js")}</script>\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    bad = check()
    if bad: sys.exit('코딩 점검 실패:\n' + '\n'.join(bad))
    print(f'코딩 점검 통과 (미션 {len(MISSIONS)}개)')
    if sys.argv[1:] == ['check']: sys.exit(0)
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    f = OUT / 'missions.html'; bk = kit.font(''.join(map(build, PAGES)) + kit.FOOT, f.read_text(encoding='utf-8') if f.exists() else '')
    print(f'코딩 {sum(build(t, bk) for t in PAGES)}쪽 다시 만듦 (모두 {len(PAGES)}쪽)')
    sys.path.insert(0, str(HERE)); import menu; menu.main()
