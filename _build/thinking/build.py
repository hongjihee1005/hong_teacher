#!/usr/bin/env python3
"""기타 › 수학게임 › 사고력 수학 페이지 만들기 (2026-10-07)

    python3 _build/thinking/build.py          # project/thinking/<영역>.html 7쪽. 먼저 점검합니다.
    python3 _build/thinking/build.py check    # 점검만

문제 원본은 areas.py(영역 7가지 × 쉬움·보통·도전 × 5문제), 그림은 figs.py, 빈칸 셈 풀이기는 blanks.py.
2026-12-26부터 자체 화면(스프링 연습장): think.js·think.css + 쉬는 시간 공통 틀 _build/break/kit.py. 메뉴는 menu.py(menu.css·menu.js·그림 art.py), 원래 카드는 숨겨 둠.
점검: 단계마다 5문제, 생각 열쇠 3개, 풀이 있음, chk가 있는 문제는 계산한 답 = 적어 둔 답(빈칸 셈은 답이 하나뿐인지도).
"""
import re, sys, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
from areas import AREAS

LV = [('easy', '쉬움', '2~3학년'), ('normal', '보통', '3~4학년'), ('hard', '도전', '5~6학년')]

def want(a):
    return a['v'] if a['t'] in ('num', 'pick') else tuple(x['v'] for x in a['f'])

def check():
    bad, n = [], 0
    for A in AREAS:
        for lv, _, _ in LV:
            qs = [q for q in A['qs'] if q['lv'] == lv]
            if len(qs) != 5: bad.append(f"{A['id']} {lv}: 문제 {len(qs)}개(5개여야 함)")
        for i, q in enumerate(A['qs'], 1):
            n += 1; tag = f"{A['id']} {i}"
            if len(q['k']) != 3: bad.append(f'{tag}: 생각 열쇠가 3개가 아님')
            if not q['s']: bad.append(f'{tag}: 풀이 없음')
            if q['a']['t'] == 'pick' and q['a']['v'] not in q['a']['o']: bad.append(f'{tag}: 정답이 보기에 없음')
            if q['chk']:
                try:
                    got = q['chk']()
                except AssertionError as e:
                    bad.append(f'{tag}: 답이 하나뿐이 아니거나 규칙이 맞지 않음 {e}'); continue
                except Exception as e:
                    bad.append(f'{tag}: 확인 코드 오류 {e!r}'); continue
                if isinstance(got, list): got = tuple(got)
                if got != want(q['a']): bad.append(f"{tag}: 계산한 답 {got} ≠ 적은 답 {want(q['a'])}")
    print('\n'.join(bad) or f'사고력 수학 점검 통과: {n}문제 (계산으로 확인 {sum(1 for A in AREAS for q in A["qs"] if q["chk"])}문제)')
    return not bad

# 영역 색(연습장 위의 색연필 색 — 흰 종이에서 글자로 써도 읽히는 진하기)
ACC = dict(pattern='#3F6CAE', blank='#4C8238', logic='#7A5CA8', count='#B8641F', shape='#B45242', clock='#2C7F72', strategy='#8F6912')
def uri(svg): return "url(\"data:image/svg+xml," + svg.replace('%', '%25').replace('#', '%23').replace('"', "'").replace('<', '%3C').replace('>', '%3E') + "\")"
PAPER = dict(GRID=uri('<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26"><path d="M26 0H0V26" fill="none" stroke="#E1E7EB"/></svg>'),
             SPIRAL=uri('<svg xmlns="http://www.w3.org/2000/svg" width="43" height="78"><circle cx="21.5" cy="50" r="7" fill="#CFC8BC"/><path d="M18.5 50C10 22 11 9 21.5 9S33 22 25 48" fill="none" stroke="#8B8F94" stroke-width="4" stroke-linecap="round"/></svg>'))
def fnt(name, text, f, old=''):
    """글꼴(고운바탕·SUIT, SIL OFL)에서 쓰는 글자만 남긴 CSS. 같은 글자면 예전 쪽(old)에 든 것을 그대로 씀(만들기가 느려서)"""
    import io, base64, hashlib
    text = ''.join(sorted(set(text))); tag = hashlib.md5((f + text).encode()).hexdigest()[:10]
    m = re.search(r'/\*thf:' + tag + r'\*/@font-face\{.*?\}', old, re.S)
    if m: return m[0]
    from fontTools import subset
    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern']; t = subset.load_font(str(ROOT / f'_build/play3d/fonts/{f}.woff2'), o); t['head'].modified = 3800000000; t.recalcTimestamp = False
    s = subset.Subsetter(o); s.populate(text=text); s.subset(t); b = io.BytesIO(); t.flavor = 'woff2'; t.save(b)
    return f'/*thf:{tag}*/@font-face{{font-family:{name};font-weight:700;font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format("woff2")}}'

def build(A, bk=None, gb=''):
    """bk가 없으면 {글: 화면에 쓰는 글}만 돌려줌(글꼴은 일곱 쪽이 같은 것을 한 번만 만들어 씀)"""
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    rd = lambda p: p.read_text(encoding='utf-8'); out = ROOT / 'project' / 'thinking' / f"{A['id']}.html"; old = rd(out) if out.exists() else ''
    mark = lambda t: t.replace('✔', '<svg class="i i-y" viewBox="0 0 24 24">' + kit.P['check'] + '</svg>').replace('✘', '<svg class="i i-n" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>') if t else t
    qs = lambda i: [dict(q=q['q'].replace('몇 ', '몇\u00a0'), a=q['a'], k=[mark(t) for t in q['k']], s=[mark(t) for t in q['s']], fig=q['fig'], tag=q['tag']) for q in A['qs'] if q['lv'] == i]
    data = json.dumps(dict(id=A['id'], title=A['title'], levels=[dict(id=i, nm=nm, rec=r) for i, nm, r in LV], data={i: qs(i) for i, _, _ in LV}), ensure_ascii=False, separators=(',', ':'))
    how = (f"<p><b>{A['intro']}</b></p><ul><li>문제를 읽고, 오른쪽 자리에 그리고 써 보며 생각해요. 쓴 것은 이 기기에만 남아요.</li><li>막히면 <b>생각 열쇠</b>를 하나씩 열어요. 답이 아니라 생각할 길을 알려 줘요.</li>"
           '<li>맞히면 풀이가 나와요. 내가 쓴 것과 견주어 보고, 밑줄 친 <b>전략 이름</b>을 기억해 두세요.</li></ul>')
    top = kit.icons(f'<header class="bk-top"><a href="index.html" aria-label="사고력 수학 첫 화면으로">{{i:back}}<span class="bk-hide">연습장</span></a><h1 class="nb-h">{A["title"]}</h1><div class="nb-lv" id="nbL" role="tablist" aria-label="단계"></div><nav class="nb-no" id="nbN" aria-label="문제 번호"></nav><span class="bk-sp"></span>'
                    '<details class="bk-pop rt bk-prt"><summary aria-label="인쇄">{i:print}<span class="bk-hide">인쇄</span></summary><div><button type="button" data-pr="0">이 단계 학습지</button><button type="button" data-pr="1">정답과 풀이</button></div></details>'
                    f'<details class="bk-pop rt bk-how"><summary aria-label="이렇게 해요">{{i:help}}<span class="bk-hide">이렇게 해요</span></summary><div>{how}</div></details><button type="button" id="bkFull" aria-label="전체 화면">{{i:full}}</button></header>')
    body = kit.icons('<div class="nb-g" id="nbG"><section class="nb-q" id="nbQ" aria-live="polite"></section><div class="nb-a" id="nbA"><div></div><p class="nb-m" id="nbM" role="status"></p></div>'
                     '<section class="nb-p" id="nbP" aria-label="생각 쓰는 자리"><div class="nb-f" id="nbF"></div><p class="nb-w" id="nbW">여기에 그리고 써 보세요</p><canvas aria-label="쓰고 그리는 자리"></canvas><div class="nb-t"><button type="button" data-c="0" style="--c:#2F58A6" aria-label="파랑"></button><button type="button" data-c="1" style="--c:#C9503F" aria-label="빨강"></button><button type="button" data-c="2" style="--c:#4A4640" aria-label="검정"></button><button type="button" data-e>지우개</button><button type="button" data-u aria-label="되돌리기">{i:undo}</button><button type="button" data-x>모두 지움</button></div></section>'
                     '<div class="nb-k" id="nbK"></div><section class="nb-s" id="nbS" aria-live="polite" hidden></section><button type="button" class="nb-an" id="nbAn">정답 보기</button></div>')
    js = f'window.TH={data};\n' + rd(HERE / 'think.js')
    if bk is None: return top + body + js
    css = rd(HERE / 'think.css').replace('{SPIRAL}', PAPER['SPIRAL']).replace('{GRID}', PAPER['GRID'])
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{A["title"]} · 사고력 수학 · 교육 프로그램 · 초등교사 홍지희</title>\n<meta name="description" content="사고력 수학 {A["title"]} — 쉬움·보통·도전 15문제, 생각 열쇠와 풀이">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{bk}\n{gb}\n'
         f'{rd(ROOT / "_build/break/base.css")}\n:root{{--acc:{ACC[A["id"]]}}}\n{css}</style></head><body data-v="play">\n<div class="nb">\n{top}\n<main>\n{body}\n</main>\n</div>\n{kit.FOOT}\n'
         f'<script>{rd(ROOT / "_build/break/base.js")}</script>\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    if not check(): sys.exit('사고력 수학 점검 실패')
    if sys.argv[1:] == ['check']: sys.exit(0)
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    f = ROOT / 'project/thinking' / f"{AREAS[0]['id']}.html"; old = f.read_text(encoding='utf-8') if f.exists() else ''
    bk = kit.font(''.join(map(build, AREAS)) + kit.FOOT, old); gb = fnt('GBQ', re.sub('<[^>]+>', '', ''.join(A['title'] + q['q'] for A in AREAS for q in A['qs'])) + '\u00a0', 'gb-b', old)
    n = sum(build(A, bk, gb) for A in AREAS)
    print(f'사고력 수학 {n}쪽 다시 만듦 (모두 {len(AREAS)}쪽)')
    sys.path.insert(0, str(HERE)); import menu; menu.main()
