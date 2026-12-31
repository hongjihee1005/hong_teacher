#!/usr/bin/env python3
"""기타 › 수학게임 › 수학 미술 만들기 (2026-10-07, 2026-12-26 다시 짬)

    python3 _build/mathart/build.py [check]          # project/mathart/<활동>.html 넷 + 메뉴

규칙 넷(비추기·돌리기·밀기·잇기) × 재료 셋(펜·색종이·수실). 그림 도구 studio.js를 메뉴(home.js)와 네 화면(room.js)이 함께 씀.
활동마다 다른 것(도구 판·설명 글)은 아래 TOOLS. 자체 화면(hj-notheme). 고친 뒤 루트에서 python3 -B _build/logo/logo.py project/mathart/*.html.
"""
import re, sys, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / 'project' / 'mathart'
sys.dont_write_bytecode = True
step = lambda k, lo, hi, by, t: f'<div class="st"><button type="button" data-s="{k}" data-by="-{by}" data-min="{lo}" data-max="{hi}" aria-label="줄이기">−</button><b id="maV"></b><button type="button" data-s="{k}" data-by="{by}" data-min="{lo}" data-max="{hi}" aria-label="늘리기">+</button><span>{t}</span></div>'
opt = lambda k, L: '<div class="op">' + ''.join(f'<button type="button" data-o="{k}" data-v="{v}">{n}</button>' for v, n in L) + '</div>'
sl = lambda k, lo, hi, n, on, by=1: f'<label class="sl" data-if="{on}"><span>{n}</span><input type="range" data-r="{k}" min="{lo}" max="{hi}" step="{by}"><b data-out="{k}"></b></label>'
TOOLS = [
 dict(id='mirror', nm='비추기', title='대칭 그림', d='#B5562F', fl='#FBEEE5', c=1, seed=[1.25, 150, 0], set=dict(k=1), ctl=opt('k', [(1, '거울 하나'), (2, '거울 둘'), (4, '거울 넷')]),
      desc='한쪽에 그리면 거울에 비친 모양이 저절로 그려지는 대칭 그림',
      note="function(o){return '한쪽에만 그려도 거울에 비친 쪽이 함께 그려져요. 점선을 따라 접으면 <b>꼭 겹쳐요</b>.'}",
      how=['거울 수를 고르고 한쪽에 그어 보세요.', '점선이 대칭축이에요. 대칭축을 따라 접었을 때 완전히 겹치는 도형을 선대칭도형이라고 해요.'], idea=['나비·얼굴처럼 좌우가 같은 것을 그리고 대칭축을 찾아봐요.', '인쇄한 그림을 접어 정말 겹치는지 확인해요.'], rec='3~6학년 · 평면도형의 이동, 선대칭도형(5학년)'),
 dict(id='mandala', nm='돌리기', title='각도 만다라', d='#3C649C', fl='#EDF2F9', c=6, seed=[1.05, 0, -165], set=dict(n=8, m=0), ctl=step('n', 2, 16, 1, '조각') + opt('m', [(0, '돌리기만'), (1, '거울도 함께')]),
      desc='360°를 똑같이 나누어 돌려 그리는 만다라',
      note="function(o){var d=360/o.n;d=d%1?d.toFixed(1):d;document.getElementById('maV').textContent=o.n;return '<big>360° ÷ '+o.n+' = <b>'+d+'°</b></big>'+(o.n===2?'180° 돌리면 겹쳐요. 이런 도형이 점대칭도형이에요.':'한 번에 '+d+'°씩 돌려 '+o.n+'번 그려져요.')}",
      how=['조각 수를 고르고 한 조각에 그어 보세요. 나머지 조각은 저절로 그려져요.', '‘거울도 함께’를 고르면 한 조각 안에서도 비쳐요.'], idea=['6조각과 8조각을 그리고 한 조각의 각도를 계산해 봐요.', '2조각이 점대칭이 되는 까닭을 이야기해요.'], rec='4~6학년 · 각도(360°), 점대칭도형'),
 dict(id='tile', nm='밀기', title='무늬 만들기', d='#2C7560', fl='#E8F3ED', c=5, seed=[.68, 0, 0], set=dict(t='slide'), ctl=opt('t', [('slide', '밀기'), ('flip', '뒤집기'), ('turn', '돌리기')]),
      desc='한 칸에 그리면 밀기·뒤집기·돌리기로 판 전체에 퍼지는 무늬',
      note="function(o){return {slide:'<b>밀기</b>: 같은 모양을 옆으로, 아래로 밀어서 채워요.',flip:'<b>뒤집기</b>: 이웃한 칸은 좌우로 뒤집힌 모양이에요.',turn:'<b>돌리기</b>: 이웃한 네 칸이 90°씩 돌아가요.'}[o.t]}",
      how=['아무 칸에나 그어 보세요. 모든 칸에 함께 그려져요.', '칸 밖으로 나가게 그으면 이웃 칸과 이어지는 무늬가 돼요.', '밀기·뒤집기·돌리기를 바꾸면 같은 그림이 다른 무늬가 돼요.'], idea=['같은 그림으로 세 무늬를 만들고 다른 점을 찾아봐요.', '벽지나 보자기에서 밀기·뒤집기·돌리기를 찾아봐요.'], rec='4~6학년 · 평면도형의 이동, 규칙'),
 dict(id='string', nm='잇기', title='실 그림', d='#6D4F98', fl='#F2EDF7', c=7, seed=[2.6, 0, 0], set=dict(t='own', c=7, p=46, m=2, n=72, a=20, deg=90), ctl=opt('t', [('own', '내 선에'), ('circle', '원에'), ('angle', '각에')])
      + sl('p', 10, 120, '핀 수', 'own') + sl('n', 10, 240, '핀 수', 'circle') + sl('m', 2, 20, '곱하는 수', 'own circle') + sl('a', 4, 40, '핀 수', 'angle') + sl('deg', 30, 150, '각도', 'angle', 5),
      desc='곧은 실만 이어서 굽은 모양을 만드는 실 그림',
      note="function(o){if(o.t==='angle')return '한 변의 1번 핀과 다른 변의 '+o.a+'번 핀, 2번과 '+(o.a-1)+'번 … 차례로 이어요. <b>곧은 실만으로 굽은 선</b>이 나타나요.';var n=o.t==='own'?o.p:o.n,x=7*o.m;return '<big>7번 → <b>'+(x%n)+'번</b></big>7 × '+o.m+' = '+x+(x>=n?'. 핀이 '+n+'개라 '+x+'에서 '+n+'씩 빼고 남은 '+(x%n)+'번으로 가요.':'. 핀마다 번호에 '+o.m+(/[1368]$|0$|7$/.test(o.m)?'을':'를')+' 곱한 핀으로 실을 이어요.')}",
      how=['<b>내 선에</b>: 선을 그으면 핀이 꽂히고 실이 걸려요.', '<b>원에</b>: 핀 번호에 수를 곱한 핀으로 이어요. 2를 곱하면 하트 모양이 나와요.', '<b>각에</b>: 두 변의 핀을 차례로 이어요.'], idea=['모눈종이에 점을 찍고 자로 이어 실 그림을 그려 봐요.', '핀 10개, 2를 곱할 때 3번 → 6번, 7번 → 4번처럼 직접 이어 봐요.'], rec='3~6학년 · 각, 곱셈과 나머지, 규칙'),
]
MATS = [
 ('pen', '펜', '<svg viewBox="0 0 74 50" aria-hidden="true"><path d="M10 40C6 14 34 6 42 20C49 34 28 40 27 27C26 12 52 6 64 22" fill="none" stroke="#5D86BE" stroke-width="7" stroke-linecap="round"/></svg>'),
 ('cut', '색종이', '<svg viewBox="0 0 74 50" aria-hidden="true"><path d="M14 45C0 26 10 9 28 5C36 22 32 38 14 45Z" fill="#B65A44"/><path d="M14 43C0 24 10 7 28 3C36 20 32 36 14 43Z" fill="#CF6B53"/><path d="M34 45C28 24 44 10 66 10C66 30 54 44 34 45Z" fill="#C2963A"/><path d="M34 43C28 22 44 8 66 8C66 28 54 42 34 43Z" fill="#E0B34C"/></svg>'),
 ('sew', '수실', '<svg viewBox="0 0 74 50" aria-hidden="true"><circle cx="37" cy="26" r="21.500" fill="#F3EADB" stroke="#C99B63" stroke-width="4.500"/><path d="M25 35C22 18 38 12 43 22C46 32 33 33 34 24C35 16 45 15 50 22" fill="none" stroke="#8468AE" stroke-width="3" stroke-dasharray="6 3.500" stroke-linecap="round"/></svg>'),
]
def fnt(name, text, f, old=''):
    """글꼴(SUIT, SIL OFL)에서 쓰는 글자만 남긴 CSS. 같은 글자면 예전 쪽(old)에 든 것을 그대로 씀(만들기가 느려서)"""
    import io, base64, hashlib
    text = ''.join(sorted(set(text))); tag = hashlib.md5((f + text).encode()).hexdigest()[:10]
    m = re.search(r'/\*maf:' + tag + r'\*/@font-face\{.*?\}', old, re.S)
    if m: return m[0]
    from fontTools import subset
    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern']; t = subset.load_font(str(ROOT / f'_build/play3d/fonts/{f}.woff2'), o); t['head'].modified = 3800000000; t.recalcTimestamp = False
    s = subset.Subsetter(o); s.populate(text=text); s.subset(t); b = io.BytesIO(); t.flavor = 'woff2'; t.save(b)
    return f'/*maf:{tag}*/@font-face{{font-family:{name};font-weight:900;font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format("woff2")}}'

def build(t, bk=None):
    """bk가 없으면 화면에 쓰는 글만 돌려줌(글꼴은 네 쪽이 같은 것을 한 번만 만들어 씀)"""
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    rd = lambda f: (HERE / f).read_text(encoding='utf-8'); i = t['id']; li = lambda L: '<ul>' + ''.join(f'<li>{x}</li>' for x in L) + '</ul>'; st = i == 'string'
    cols = re.search(r"COL = \[(.*?)\]", rd('studio.js'))[1].replace("'", '').split(', '); CN = ['먹색', '벽돌색', '주황', '노랑', '초록', '청록', '파랑', '보라', '분홍', '갈색']
    how = f'<p><b>이렇게 해요</b></p>{li(t["how"])}<p><b>수업에서</b> ({t["rec"]})</p>{li(t["idea"])}'
    body = kit.icons(f'<aside class="md"><div class="mt"><a href="index.html">{{i:back}}네 가지로 보기</a><span class="r"><details class="bk-pop bk-how"><summary aria-label="이렇게 해요">{{i:help}}</summary><div>{how}</div></details><button type="button" id="bkFull" aria-label="전체 화면">{{i:full}}</button></span></div>'
                     f'<h1>{t["nm"]}<small>{t["title"]}</small></h1>{t["ctl"]}<p class="nt" id="maN" role="status"></p>'
                     + ('' if st else '<div class="mm" role="group" aria-label="재료">' + ''.join(f'<button type="button" data-m="{m}">{svg}{n}</button>' for m, n, svg in MATS) + '</div>')
                     + '<div class="cc" role="group" aria-label="색">' + ''.join(f'<button type="button" data-c="{k}" style="--k:{c}" aria-label="{CN[k]}"></button>' for k, c in enumerate(cols)) + '</div>'
                     + ('' if st else '<div class="ww" role="group" aria-label="굵기">' + ''.join(f'<button type="button" data-w="{k}" style="--h:{h}px" aria-label="{n}"></button>' for k, (h, n) in enumerate([(3, '가늘게'), (7, '보통'), (14, '굵게')])) + '</div>')
                     + '<div class="ac"><button type="button" id="maU">{i:undo}되돌리기</button><button type="button" id="maX">{i:reset}모두 지우기</button><button type="button" id="maS">{i:save}저장</button><button type="button" id="maP">{i:print}인쇄</button></div></aside>'
                     '<section class="cv" id="maC" aria-label="그림판"><canvas id="maB"></canvas><canvas id="maT"></canvas><p class="hi" id="maH">여기에 그어 보세요</p><nav class="ru"><span>이 그림을 다른 규칙으로</span>' + ''.join(f'<a href="{x["id"]}.html" data-go="{x["id"]}" style="--c:{x["d"]}">{x["nm"]}</a>' for x in TOOLS if x is not t) + '</nav>' + ('' if st else '<button type="button" class="gd" id="maG" aria-pressed="true">점선 보기</button>') + '</section>')
    js = rd('studio.js') + f'window.ROOM={{id:"{i}",col:{t["c"]},set:{json.dumps(t["set"])},seed:{json.dumps(t["seed"])},note:{t["note"]}}};\n' + rd('room.js')
    sh = f'<div id="arSheet"><div class="ap-pg"><div class="ap-hd"><b>{t["title"]} · {t["nm"]}</b><span>이름 ______________</span></div><img alt=""><p class="ap-ft">수학 미술 · 초등교사 홍지희</p></div></div>'
    if bk is None: return body + js + sh
    out = OUT / f'{i}.html'; old = out.read_text(encoding='utf-8') if out.exists() else ''; bs = lambda f: (ROOT / '_build/break' / f).read_text(encoding='utf-8')
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{t["title"]} · 수학 미술 · 수학게임 · 교육 프로그램 · 초등교사 홍지희</title>\n<meta name="description" content="{t["desc"]}">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{bk}\n{bs("base.css")}\n:root{{--d:{t["d"]};--fl:{t["fl"]};--acc:{t["d"]}}}\n{rd("room.css")}</style></head><body data-v="play">\n<main>\n{body}\n</main>\n{kit.FOOT}\n{sh}\n<script>{bs("base.js")}</script>\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    assert [t['id'] for t in TOOLS] == ['mirror', 'mandala', 'tile', 'string']; print('수학 미술 점검 통과')
    if sys.argv[1:] == ['check']: sys.exit(0)
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    f = OUT / 'mirror.html'; bk = kit.font(''.join(map(build, TOOLS)) + kit.FOOT, f.read_text(encoding='utf-8') if f.exists() else '')
    print(f'수학 미술 {sum(build(t, bk) for t in TOOLS)}쪽 다시 만듦 (모두 {len(TOOLS)}가지)')
    sys.path.insert(0, str(HERE)); import menu; menu.main()
