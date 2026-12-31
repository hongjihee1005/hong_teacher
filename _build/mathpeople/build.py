#!/usr/bin/env python3
"""기타 › 수학게임 › 수학자 이야기 (2026-10-07, 2026-12-27 다시 짬 — 옛날로 가는 길: 사람마다 그 사람의 장소)

    python3 -B _build/mathpeople/build.py [check]     # project/mathpeople/ 열세 쪽 + 메뉴

글 people.py, 장소와 메뉴의 입체 그림 art3d/(shoot.js → pack.py → project/mathpeople/img/), 해 보기 바탕 art.py, 발견 그림 figs.py, 해 보기 acts.js, 진행 room.js, 모양 room.css, 메뉴 menu.py·home.css·home.js, 점검 check.js.
자체 화면(hj-notheme). 고친 뒤 루트에서 python3 -B _build/logo/logo.py project/mathpeople/*.html.
"""
import re, sys, json, html, base64, random, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; OUT = ROOT / 'project/mathpeople'
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
from people import PEOPLE as _P, ERAS
import art, figs
rd = lambda f: (HERE / f).read_text(encoding='utf-8'); esc = lambda s: html.escape(s, quote=True)
PEOPLE = [next(p for p in _P if p['id'] == k) for k in art.ID]   # 태어난 차례
AGO = dict(thales='2,600년 전', archimedes='2,200년 전', eratosthenes='2,200년 전', fibonacci='800년 전', pascal='400년 전', choi='300년 전', euler='300년 전', germain='200년 전', gauss='200년 전', lovelace='200년 전', ramanujan='100년 전', mirzakhani='오늘날', huh='오늘날')
SPR = json.loads((HERE / 'art3d/sprites.json').read_text()); USE = dict(shadow=('pyr', 'tree', 'tower'), seq=('rab', 'kit'), robot=('bot', 'star', 'rock'))   # 해 보기에 쓰는 입체 그림
DARK = ('germain',); LIGHT1 = ('germain', 'pascal', 'lovelace', 'ramanujan')   # 글이 밝아야 하는 이야기 · 해 보기
IDEAS = dict(thales='운동장에서 같은 시각에 막대와 나무의 그림자를 재어 나무의 높이를 구해 보기', archimedes='여러 가지 원의 둘레와 지름을 끈으로 재어 둘레 ÷ 지름을 견주기', eratosthenes='100이 넘는 수도 체로 거르려면 어디까지 지워야 하는지 이야기하기', fibonacci='6달째의 8쌍 가운데 어른은 몇 쌍인지 그림에서 세어 보기', pascal='삼각형에서 비스듬히 놓인 수들의 규칙도 찾아보기', choi='4 × 4 칸에도 라틴 방진을 만들어 보기', euler='우리 동네 지도에서 한 번에 돌 수 있는 산책길을 찾아보기', germain='29와 41도 소피 제르맹 소수인지 알아보기', gauss='2부터 100까지 짝수만 더하면 얼마일지 같은 방법으로 구하기', lovelace='친구가 쓴 명령을 몸으로 따라 해 보고 틀린 곳 고치기', ramanujan='5를 자연수의 합으로 나누는 방법은 몇 가지인지 써 보기', mirzakhani='모눈종이에 당구대를 그리고 공의 길을 자로 그어 보기', huh='집이 네 채라면 몇 가지일지 생각해 보기')

def mix(p):   # 보기 차례를 섞음 — 정답이 늘 첫째가 아니게(화면과 인쇄가 같음)
    out = []
    for i, q in enumerate(p['quiz']):
        r = random.Random(p['id'] + str(i)); k = list(range(4)); r.shuffle(k); want = (art.ID.index(p['id']) + i * 2 + 1) % 4; j = k.index(q[2]); k[j], k[want] = k[want], k[j]
        out.append((q[0], [q[1][x] for x in k], want, q[3]))
    return out
def check():
    bad = []
    for p in _P:
        i = p['id']
        if not re.fullmatch('[a-z]+', i) or i not in art.ID: bad.append(f'{i}: id 또는 그림 없음')
        for k in ('name', 'en', 'life', 'place', 'ico', 'acc', 'era', 'nick', 'story', 'finds', 'act', 'quiz', 'keep', 'src'):
            if not p.get(k): bad.append(f'{i}: {k} 빔')
        if p['era'] not in {e[0] for e in ERAS}: bad.append(f'{i}: era')
        if 'W.' + p['act']['w'] + ' = ' not in rd('acts.js'): bad.append(f"{i}: 해 보기 {p['act']['w']} 없음")
        if len(figs.FIGS[i]) != len(p['finds']): bad.append(f'{i}: 발견 그림 수')
        if len(p['story']) > 4: bad.append(f'{i}: 이야기는 네 쪽까지')
        if len(p['quiz']) != 3: bad.append(f'{i}: 확인 문제 3개가 아님')
        for q in p['quiz']:
            if len(q[1]) != 4 or not 0 <= q[2] < 4 or len(set(q[1])) != 4: bad.append(f'{i}: 문제 보기와 정답 "{q[0]}"')
        for q, m in zip(p['quiz'], mix(p)):
            if q[1][q[2]] != m[1][m[2]]: bad.append(f'{i}: 섞은 정답')
        for _, u in p['src']:
            if not u.startswith('https://'): bad.append(f'{i}: 출처 주소 {u}')
        if not all((OUT / f'img/{n}.webp').exists() for n in (i, 't-' + i)): bad.append(f'{i}: 입체 그림 없음(art3d)')
        if i not in AGO or i not in IDEAS: bad.append(f'{i}: AGO·IDEAS')
    r = subprocess.run(['node', str(HERE / 'check.js')], capture_output=True, text=True)
    if r.returncode: bad.append(r.stdout + r.stderr)
    return bad
def sheet(p):
    """인쇄: 1쪽 읽기 자료, 2쪽 확인 문제"""
    hd = lambda t: f'<div class="ws-hd"><b>수학자 이야기 · {p["name"]}</b><span>{t}</span></div>'; Q = mix(p)
    s = '<div class="ws-pg">' + hd('____학년 ____반 ____번 이름 ____________') + '<div>' + f'<img class="ws-pc" src="img/t-{p["id"]}.webp" alt="">'
    s += f'<p><b>{esc(p["en"])}</b><br>{esc(p["life"])}<br>{esc(p["place"])}</p><p><b>{esc(p["nick"])}</b></p><h3>삶 이야기</h3>' + ''.join(f'<p>{t}</p>' for t in p['story'])
    s += '<h3>이런 것을 발견했어요</h3>' + ''.join(f'<p>• <b>{esc(a)}</b>: {esc(b)}</p>' for a, b in p['finds']) + '</div>'
    s += '<div class="ws-wr"><h3>이 수학자의 이야기에서 가장 놀라운 점과 그 까닭을 써 보세요.</h3><div></div></div><p class="ws-ft">수학자 이야기 · 초등교사 홍지희</p></div>'
    s += '<div class="ws-pg">' + hd('확인 문제') + ''.join(f'<div class="ws-q"><p><b>{n}.</b> {esc(q[0])}</p><p>' + ''.join(f'<span>{"①②③④"[k]} {esc(o)}</span>' for k, o in enumerate(q[1])) + '</p></div>' for n, q in enumerate(Q, 1))
    s += '<h3>기억해요</h3>' + ''.join(f'<p>• {esc(t)}</p>' for t in p['keep']) + '<div class="ws-wr"><h3>이 수학자를 만난다면 묻고 싶은 질문을 써 보세요.</h3><div></div></div>'
    return s + '<p class="ws-ft">정답: ' + ', '.join(f'{n}번 {"①②③④"[q[2]]}' for n, q in enumerate(Q, 1)) + ' (선생님용, 잘라서 쓰세요)</p></div>'
def face(name, f): return f'@font-face{{font-family:{name};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode((ROOT / f"_build/play3d/fonts/{f}.woff2").read_bytes()).decode()}) format("woff2")}}'
sv = lambda b, pos: f'<svg viewBox="0 0 1366 768" preserveAspectRatio="{pos} slice" aria-hidden="true">{b}</svg>'
def build(k, bk=None):
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    p = PEOPLE[k]; i = p['id']; nx = PEOPLE[k + 1] if k + 1 < len(PEOPLE) else None
    tx, hi = ('#F6EBD2', '#FFCF73') if i in DARK else ('#33291C', '#9A3F18'); t1 = '#FFF3DC' if i in LIGHT1 else '#33291C'
    body = kit.icons(f'''<header class="tb"><a href="index.html#{i}">{{i:back}}길로</a><h1>{p['name']}</h1><span>{AGO[i]}, {esc(p['place'])}</span><i class="sp"></i><button type="button" id="pr" aria-label="읽기 자료 인쇄">{{i:print}}<span>읽기 자료 인쇄</span></button><details class="bk-pop bk-how"><summary aria-label="이렇게 해요">{{i:help}}</summary><div><p><b>이렇게 해요</b></p><ul><li>이야기를 읽고, 이 사람이 궁금해한 것을 직접 해 보아요.</li><li>아래 길에서 이야기, 해 보기, 발견, 확인을 골라 바로 갈 수도 있어요.</li><li>‘전해지는 이야기’는 옛 기록에 남아 있지만 정말 있었던 일인지 확실하지 않은 이야기예요.</li></ul><p><b>수업에서</b></p><ul><li>{IDEAS[i]}</li></ul></div></details><button type="button" id="bkFull" aria-label="전체 화면">{{i:full}}</button></header>
<main><div class="wd"><div class="bg" id="p0"><img src="img/{i}.webp" alt=""></div><div class="bg" id="p1">{sv(art.near(i), 'xMidYMid').replace('ysky', 'ysky1')}</div>
<section id="say" aria-live="polite"></section><div id="dt" aria-hidden="true"></div><section id="act"><div class="gd"><h2 id="qh"></h2><p id="ms" aria-live="polite"></p><div id="bt"></div><div id="pd"></div><img class="wh" src="img/t-{i}.webp" alt=""></div><div class="pl" id="pl"></div></section><section id="find"></section><section id="quiz"></section></div>
<nav class="wk" aria-label="차례"><button type="button" id="bk">{{i:back}}<span>앞으로</span></button><div id="st"><button type="button">이야기</button><button type="button">해 보기</button><button type="button">발견</button><button type="button">확인</button></div><button type="button" id="go"><span>이어서</span>{{i:next}}</button></nav></main>''')
    data = dict(id=i, name=p['name'], nick=p['nick'], life=p['life'], place=p['place'], story=p['story'], finds=p['finds'], figs=[figs.fig(i, n) for n in range(len(p['finds']))], act=dict(w=p['act']['w']), quiz=mix(p), keep=p['keep'], src=p['src'], next=[nx['id'], nx['name']] if nx else None)
    jo = lambda v: re.sub('’(?=[가-힣])', '’\u2060', v) if isinstance(v, str) else [jo(x) for x in v] if isinstance(v, (list, tuple)) else v   # 닫는 따옴표 뒤에서 줄이 바뀌지 않게
    data = {k: v if k in ('figs', 'next', 'src') else jo(v) for k, v in data.items()}
    acts = rd('acts.js').split('if (typeof module')[0]; js = f"window.SPR={json.dumps({k: v for k, v in SPR.items() if k.split('-')[-1] in USE.get(p['act']['w'], ()) or p['act']['w'] == 'color' and k[0] == 'h'})};\nwindow.MP={json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')};\n{acts}\n{rd('room.js')}"
    if bk is None: return body + js + sheet(p)
    out = OUT / f'{i}.html'; old = out.read_text(encoding='utf-8') if out.exists() else ''; bs = lambda f: (ROOT / '_build/break' / f).read_text(encoding='utf-8')
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{p["name"]} · 수학자 이야기 · 수학게임 · 교육 프로그램 · 초등교사 홍지희</title>\n<meta name="description" content="{p["name"]}({esc(p["en"])}) — {esc(p["nick"])}. 이야기, 해 보기, 발견, 확인 문제.">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{bk}\n{face("hF", "su-h")}\n{bs("base.css")}\n{rd("room.css")}</style></head><body data-v="play" data-s="0" style="--fog:{art.FOG[i]};--tx:{tx};--hi:{hi};--tx1:{t1}">\n{art.DEFS}\n{body}\n{kit.FOOT}\n<div id="mpSheet">{sheet(p)}</div>\n<script>{bs("base.js")}</script>\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    bad = check()
    if bad: print('\n'.join(bad)); sys.exit('수학자 이야기 점검 실패')
    print('수학자 이야기 점검 통과')
    if sys.argv[1:] == ['check']: sys.exit(0)
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    n = range(len(PEOPLE)); f = OUT / 'thales.html'; bk = kit.font(''.join(build(k) for k in n) + kit.FOOT, f.read_text(encoding='utf-8') if f.exists() else '')
    print(f'수학자 이야기 {sum(build(k, bk) for k in n)}쪽 다시 만듦 (모두 {len(PEOPLE)}명)')
    sys.path.insert(0, str(HERE)); import menu; menu.main()
