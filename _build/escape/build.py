#!/usr/bin/env python3
"""기타 › 수학게임 › 수학 방탈출 페이지 만들기 (2026-10-07)

    python3 _build/escape/build.py          # project/escape/<방>.html (먼저 점검: 자물쇠 답을 chk로 다시 계산)
    python3 _build/escape/build.py check

방 자료 rooms.py, 화면 page.html·escape.js·escape.css(수학 교구실 page.css·shell.js를 같이 씀).
메뉴 project/escape/index.html은 손으로 고치는 메뉴(apply_theme.py). 고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py.
"""
import re, sys, json, pathlib, html
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OG = ROOT / '_build' / 'origami'
MT = ROOT / '_build' / 'mathtools'
OUT = ROOT / 'project' / 'escape'
sys.dont_write_bytecode = True
sys.path.insert(0, str(HERE))
from rooms import ROOMS, ORDER, ONLY

LTYPES = {'num', 'dir', 'color', 'shape'}
ARTS = None

import more as more_, steps; MORE = more_.load()
N2 = []
def artsrc():
    """art.js + 주제마다 더한 그림 art_<주제>.js(ART.A.이름 = function …)"""
    return ''.join(f.read_text(encoding='utf-8') + '\n' for f in [HERE / 'art.js'] + sorted(HERE.glob('art_*.js')))

def arts():
    global ARTS
    if ARTS is None: ARTS = set(re.findall(r'\bA\.(\w+) = function', artsrc()))
    return ARTS

def check():
    """구조 점검 + flow 차례대로 따라가 탈출할 수 있는지(가방 물건·먼저 열 것·장면 이동) + 자물쇠 답 = chk"""
    bad = []
    for r in ROOMS:
        rid = r['id']; objs = {}; scene_of = {}
        for sc in r['scenes']:
            for o in sc['objs']:
                if o['id'] in objs: bad.append(f'{rid}: 물건 id 겹침 {o["id"]}')
                objs[o['id']] = o; scene_of[o['id']] = sc['id']
                if o['art'] not in arts(): bad.append(f'{rid} {o["id"]}: 그림 {o["art"]} 없음')
                if o.get('in'):
                    pa = next((q for q in sc['objs'] if q['id'] == o['in']), None)
                    if not pa: bad.append(f'{rid} {o["id"]}: 숨은 곳의 부모 {o["in"]}가 같은 장면에 없음')
                    elif not (0 <= o['x'] and o['x'] + o['w'] <= pa['w'] and -20 <= o['y'] and o['y'] + o['h'] <= pa['h'] + 10): bad.append(f'{rid} {o["id"]}: 부모 그림 밖으로 나감')
                    elif min(o['w'], o['h']) < 30: bad.append(f'{rid} {o["id"]}: 숨은 곳이 너무 작음(30 미만)')
                elif not (0 <= o['x'] and o['x'] + o['w'] <= 1000 and 0 <= o['y'] and o['y'] + o['h'] <= 560): bad.append(f'{rid} {o["id"]}: 방 그림 밖으로 나감')
                for f in ('lookFig', 'afterFig'):
                    if f in o and o[f]['art'] not in arts(): bad.append(f'{rid} {o["id"]}: {f} 그림 없음')
                if o.get('need') and o['need'] not in r['items']: bad.append(f'{rid} {o["id"]}: 없는 물건 {o["need"]}')
                for g in o.get('give', []):
                    if g not in r['items']: bad.append(f'{rid} {o["id"]}: 없는 물건 {g}')
                L = o.get('lock')
                if L:
                    if L['t'] not in LTYPES: bad.append(f'{rid} {o["id"]}: 자물쇠 종류 {L["t"]}')
                    if not (2 <= len(L['hints']) <= 3): bad.append(f'{rid} {o["id"]}: 힌트 {len(L["hints"])}개')
                    if L['t'] == 'num' and not (isinstance(L['code'], str) and L['code'].isdigit() and 1 <= len(L['code']) <= 5): bad.append(f'{rid} {o["id"]}: 숫자 답 {L["code"]!r}')
                    if L['t'] != 'num':
                        if not isinstance(L['code'], list) or not (2 <= len(L['code']) <= 6): bad.append(f'{rid} {o["id"]}: 답 목록 {L["code"]!r}')
                        opts = L.get('opts') or {'dir': ['↑', '→', '↓', '←'], 'shape': ['○', '△', '□', '☆'], 'color': ['빨강', '노랑', '초록', '파랑']}[L['t']]
                        if any(v not in opts for v in L['code']): bad.append(f'{rid} {o["id"]}: 답 {L["code"]}가 고를 것 {opts}에 없음')
                    if L.get('chk') is None: bad.append(f'{rid} {o["id"]}: chk 없음')
                    else:
                        got = L['chk']()
                        got = (str(got) if L['t'] == 'num' else list(got))
                        if L['t'] == 'num' and len(got) < len(L['code']): got = got.zfill(len(L['code']))
                        if got != L['code']: bad.append(f'{rid} {o["id"]}: 답 {L["code"]} ≠ 계산 {got}')
                if o.get('go') not in (None, 'exit') and o['go'] not in [s['id'] for s in r['scenes']]: bad.append(f'{rid} {o["id"]}: 없는 장면 {o["go"]}')
                if not o.get('guide'): bad.append(f'{rid} {o["id"]}: guide 없음')
        for sc in r['scenes']:
            os_ = [q for q in sc['objs'] if not q.get('in')]
            for i in range(len(os_)):
                for j in range(i + 1, len(os_)):
                    a_, b_ = os_[i], os_[j]
                    if set(a_.get('req', [])) != set(b_.get('req', [])) and (b_['id'] in a_.get('req', []) or a_['id'] in b_.get('req', [])): continue
                    ix = max(0, min(a_['x'] + a_['w'], b_['x'] + b_['w']) - max(a_['x'], b_['x'])); iy = max(0, min(a_['y'] + a_['h'], b_['y'] + b_['h']) - max(a_['y'], b_['y']))
                    if ix * iy > 0.12 * min(a_['w'] * a_['h'], b_['w'] * b_['h']): bad.append(f'{rid} {sc["id"]}: {a_["id"]}·{b_["id"]} 그림이 많이 겹침')
        comb = {}
        for c in r.get('combine', []):
            for k in ('a', 'b', 'make'):
                if c[k] not in r['items']: bad.append(f'{rid}: 합치기의 없는 물건 {c[k]}')
            comb[frozenset((c['a'], c['b']))] = c
        if r.get('story') is not None and not (1 <= len(r['story']) <= 5): bad.append(f'{rid}: 이야기 줄 {len(r["story"])}개')
        bad += cast_check(r, objs)
        # 따라가 보기
        inv, done, scenes = set(), set(), {r['scenes'][0]['id']}
        def opened(q):
            o_ = objs[q]
            return (not (o_.get('lock') or o_.get('need')) or q in done) and all(x in done for x in o_.get('req', [])) and (not o_.get('in') or opened(o_['in']))
        first = {x for x, ox in objs.items() if ox.get('go') not in (None, 'exit') and scene_of[x] == r['scenes'][0]['id'] and opened(x)}
        if first: bad.append(f'{rid}: 시작부터 열린 장면 {[objs[x]["go"] for x in first]}(문 {sorted(first)}에 잠금·req 없음)')
        for oid in r['flow']:
            if '+' in oid:
                a_, b_ = oid.split('+'); c = comb.get(frozenset((a_, b_)))
                if not c: bad.append(f'{rid}: flow의 합치기 {oid}가 combine에 없음'); break
                if not (a_ in inv and b_ in inv): bad.append(f'{rid}: 합치기 {oid} 때 가방에 둘 다 없음'); break
                inv -= {a_, b_}; inv.add(c['make']); continue
            if oid not in objs: bad.append(f'{rid}: flow에 없는 물건 {oid}'); break
            o = objs[oid]
            if scene_of[oid] not in scenes: bad.append(f'{rid}: {oid}에 갈 수 없음(장면 {scene_of[oid]} 아직 잠김)'); break
            if any(q not in done for q in o.get('req', [])): bad.append(f'{rid}: {oid}가 아직 안 보임(req {o["req"]})'); break
            if o.get('in') and not opened(o['in']): bad.append(f'{rid}: {oid}의 부모 {o["in"]}가 아직 안 열림'); break
            if o.get('need'):
                if o['need'] not in inv: bad.append(f'{rid}: {oid}에 쓸 {o["need"]}이 가방에 없음'); break
                if not r['items'][o['need']].get('keep'): inv.discard(o['need'])
            inv |= set(o.get('give', [])); done.add(oid)
            # 화면(escape.js openScenes)과 같은 규칙: 열린 장면 안의 보이고 풀린 문이 가리키는 장면
            ch = True
            while ch:
                ch = False
                for x, ox in objs.items():
                    if ox.get('go') not in (None, 'exit') and ox['go'] not in scenes and scene_of[x] in scenes and opened(x): scenes.add(ox['go']); ch = True
        else:
            if not any(objs[x].get('go') == 'exit' for x in done): bad.append(f'{rid}: flow를 따라가도 탈출 문(go=exit)에 닿지 않음')
        for c in r.get('combine', []):
            if not any(f in (c['a'] + '+' + c['b'], c['b'] + '+' + c['a']) for f in r['flow']): bad.append(f'{rid}: 합치기 {c["a"]}+{c["b"]}가 flow에 없음')
        locked = [x for x in objs if (objs[x].get('lock') or objs[x].get('need')) and x not in r['flow']]
        if locked: bad.append(f'{rid}: flow에 없는 자물쇠·장치 {locked}')
    return bad

WARN = []
def cast_check(r, objs):
    """미션 카드·인트로 대사·친구 한마디 꼴(2026-11-28): who는 nar/tori/momo, 물건 say는 (tori|momo, 글). 미션이 없으면 경고만"""
    rid, bad = r['id'], []
    M = r.get('mission')
    if M is None: WARN.append(f'{rid}: mission 없음(시작 화면은 intro로 대신)')
    elif not (isinstance(M, dict) and isinstance(M.get('title'), str) and M['title'].strip() and isinstance(M.get('goal'), str) and M['goal'].strip()): bad.append(f'{rid}: mission에 title·goal 글이 있어야 함')
    elif not (isinstance(M.get('tips', []), (list, tuple)) and len(M.get('tips', [])) <= 2 and all(isinstance(t, str) and t.strip() for t in M.get('tips', []))): bad.append(f'{rid}: mission tips는 글 0~2개')
    for key, who in (('dialog', ('nar', 'tori', 'momo')), ('outro_dialog', ('nar', 'tori', 'momo'))):
        D = r.get(key)
        if D is None: continue
        if not isinstance(D, (list, tuple)): bad.append(f'{rid}: {key}는 목록'); continue
        for i, x in enumerate(D):
            if not (isinstance(x, (list, tuple)) and len(x) == 2 and x[0] in who and isinstance(x[1], str) and x[1].strip()): bad.append(f'{rid}: {key}[{i}] 꼴이 (nar|tori|momo, 글)이 아님: {x!r}')
    if r.get('dialog') is not None and not (1 <= len(r['dialog']) <= 9): bad.append(f'{rid}: dialog 줄 {len(r["dialog"])}개(1~9)')
    for o in objs.values():
        v = o.get('say')
        if v is not None and not (isinstance(v, (list, tuple)) and len(v) == 2 and v[0] in ('tori', 'momo') and isinstance(v[1], str) and v[1].strip()): bad.append(f'{rid} {o["id"]}: say 꼴이 (tori|momo, 글)이 아님: {v!r}')
    return bad

def esc(s): return html.escape(str(s))
def plain(s): return esc(re.sub(r'\*\*(.+?)\*\*', r'\1', str(s)))

def sheet(r):
    objs = {o['id']: (o, sc['nm']) for sc in r['scenes'] for o in sc['objs']}
    rows = ''
    for i, oid in enumerate(r['flow'], 1):
        if '+' in oid:
            a_, b_ = oid.split('+'); c = next(x for x in r['combine'] if {x['a'], x['b']} == {a_, b_}); it = r['items']
            rows += f'<tr><td>{i}</td><td>가방</td><td>합치기: {esc(it[a_]["nm"])} + {esc(it[b_]["nm"])}</td><td></td><td>{esc(it[c["make"]]["nm"])}</td></tr>'; continue
        o, sn = objs[oid]; L = o.get('lock'); what = []
        if o.get('in'): sn += ' · ' + objs[o['in']][0]['nm'] + ' 속'
        if o.get('need'): what.append(f"가방의 {esc(r['items'][o['need']]['nm'])} 쓰기")
        if L: what.append({'num': '숫자', 'dir': '방향', 'color': '색깔', 'shape': '모양'}[L['t']] + ' 자물쇠: ' + plain(L['q']))
        if not what: what.append('살펴보기 — ' + plain(o.get('look', '')))
        ans = (L['code'] if L['t'] == 'num' else (' ' if L['t'] == 'dir' else ' → ').join(L['code'])) if L else ''
        gets = ', '.join(r['items'][g]['nm'] for g in o.get('give', []))
        rows += f'<tr><td>{i}</td><td>{esc(sn)} · {esc(o["nm"])}</td><td>{" / ".join(what)}</td><td><b>{esc(ans)}</b>{"<br><small>" + plain(L["sol"]) + "</small>" if L else ""}</td><td>{esc(gets)}</td></tr>'
    # 맨 위 '답만 한눈에' 한 줄(2026-11-28 예비 사용자 팀): 자물쇠 이름: 답
    keys = []
    for oid in r['flow']:
        if '+' in oid: continue
        o, _ = objs[oid]; L = o.get('lock')
        if L: keys.append(f'{esc(o["nm"])} <b>{esc(L["code"] if L["t"] == "num" else (" " if L["t"] == "dir" else "·").join(L["code"]))}</b>')
    return (f'<div class="ep-pg"><div class="ep-hd"><b>{esc(r["title"])} · 선생님용 풀이 흐름</b><span>{esc(r["rec"])}</span></div>'
            f'<p class="ep-ans"><b>답만 한눈에</b> ' + ' · '.join(keys) + '</p>'
            f'<table class="ep-key"><tr><th>차례</th><th>곳 · 물건</th><th>할 일</th><th>답 · 풀이</th><th>얻는 것</th></tr>{rows}</table></div>')

_ICON = None
def icon(e):
    """방 머리 아이콘: 메뉴(icons.js)와 같은 선 아이콘 SVG로(이모지 글꼴로 보이지 않게, 2026-11-28)"""
    global _ICON
    if _ICON is None:
        t = (ROOT / '_build' / 'theme' / 'icons.js').read_text(encoding='utf-8')
        b = t.split('var P={', 1)[1].split('\nvar E={}', 1)[0]
        P = dict(re.findall(r"(\w+):'(.*?)'(?=,\s*\w+:'|\};)", b, re.S)); E = {}
        for k, v in re.findall(r"m\('(\w+)', *'([^']*)'", t.split('var E={}', 1)[1]):
            for c in v.split(): E[c.replace('\ufe0f', '')] = k
        _ICON = (P, E)
    P, E = _ICON; k = E.get(e.replace('\ufe0f', ''))
    if k not in P: raise SystemExit(f'방 아이콘 {e}: icons.js에 선 아이콘이 없음')
    return f'<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{P[k]}</svg>'

def grade(r):
    m = re.search(r'추천 (\d)학년', r['rec'])
    if not m: raise SystemExit(f"{r['id']}: rec에 '추천 N학년'이 없음")
    return int(m.group(1))

def build(r):
    rd = lambda f: f.read_text(encoding='utf-8')
    g = grade(r)
    gnav = '<a href="index.html">모든 방</a>' + ''.join(f'<a href="{x["id"]}.html"' + (' aria-current="page"' if x is r else '') + f'>{x["title"]}</a>' for x in ROOMS if grade(x) == g)
    nlock = sum(1 for sc in r['scenes'] for o in sc['objs'] if o.get('lock') or o.get('need'))
    def strip(o):
        o = dict(o)
        if 'lock' in o: o['lock'] = {k: v for k, v in o['lock'].items() if k != 'chk'}
        return o
    N2.append(steps.attach2d(r['id'], [o for s in r['scenes'] for o in s['objs']]))
    data = dict(id=r['id'], idx=ORDER.index(r['id']), g=g, title=r['title'], intro=r['intro'], story=r.get('story', []), mission=r.get('mission'), dialog=r.get('dialog') or [], outro_dialog=r.get('outro_dialog') or [], combine=r.get('combine', []), more=MORE.get(r['id']), pool=more_.pool(r['id'], more_.mates(r['id'])), outro=r['outro'], items=r['items'], flow=r['flow'], scenes=[dict(sc, objs=[strip(o) for o in sc['objs']]) for sc in r['scenes']])
    rep = {'TITLE': r['title'], 'DESC': re.sub(r'\*\*(.+?)\*\*', r'\1', r['intro']), 'ICO': icon(r['ico']), 'SUB': f'추천 {g}학년 · 자물쇠와 장치 {nlock}개', 'MATH': ''.join(f'<span>{esc(x)}</span>' for x in re.sub(r'^추천 \d학년\s*·\s*', '', r['rec']).split('·')), 'GNAV': gnav, 'SHEET': sheet(r),
           'DATA': json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'), 'TOOL': artsrc() + rd(HERE / 'cast.js') + '\n' + rd(HERE / 'fig.js') + rd(HERE / 'escape.js'), 'SHELL': rd(MT / 'shell.js'),
           'CSS': rd(MT / 'page.css').replace('{ACC}', r['acc']).replace('{TOOLCSS}', rd(HERE / 'escape.css')), 'HEADSNIP': rd(OG / 'head_snip.html'),
           'FOOT': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '수학 문제로 자물쇠를 여는 방탈출 자료입니다.'),
           'HOMEFRAG': rd(OG / 'home.html').replace('{HOME}', '../../index.html')}
    s = re.sub(r'\{([A-Z]+)\}', lambda m: rep.get(m.group(1), m.group(0)), rd(HERE / 'page.html'))
    out = OUT / f"{r['id']}.html"; out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda x: re.sub(r'<!--hj-c(?:theme|icons)-->.*?<!--/hj-c(?:theme|icons)-->', '', x, flags=re.S)
    if strip(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

def build_board():
    """모둠 대항 점수판 project/escape/board.html — 자체 화면(원본 board/, 2026-12-27 '문 앞'). 이름과 자물쇠 수는 학생이 하는 3D 방에서 읽음"""
    import base64; sys.path.insert(0, str(ROOT / '_build/break')); import kit
    B = HERE / 'board'; rd = lambda f: f.read_text(encoding='utf-8'); L = []
    for r in ROOMS:
        f = OUT / f"{r['id']}-3d.html"; n = sum(1 for sc in r['scenes'] for o in sc['objs'] if o.get('lock') or o.get('need')); t = r['title']
        if f.exists():
            m = re.search(r'자물쇠와 장치 (\d+)개</p>', rd(f)); assert m, f"{r['id']}: 3D 방의 자물쇠 수를 못 찾음"; n = int(m[1])
        for k in '01': assert (OUT / f"door/{r['id']}_{k}.webp").exists(), f"{r['id']}: 문 사진이 없음(board/shoot.js → pack.py)"
        L.append(dict(i=ORDER.index(r['id']), g=grade(r), id=r['id'], title=t, n=n))
    pick = ''.join(f'<div class="gr"><span>{g}학년</span>' + ''.join(f'<button type="button" data-r="{j}"><img alt="" data-s="door/{r["id"]}.webp">{esc(r["title"])}</button>' for j, r in enumerate(L) if r['g'] == g) + '</div>' for g in range(1, 7))
    how = """<ul><li>모둠마다 기기에서 같은 방을 열어요. 시작 화면에 모둠 이름을 적어요.</li><li>‘모두 출발!’을 누를 때 모둠도 함께 시작해요.</li><li>모둠이 자물쇠를 열 때마다 그 문의 자물쇠 줄을 눌러요. 기기끼리 저절로 이어지지는 않아요.</li><li>탈출하면 ‘탈출!’을 누르고, 모둠 화면에 나온 결과 코드를 넣어요.</li><li>순위는 코드에 든 시간으로 정해요. 코드가 없으면 ‘탈출!’을 누른 때로 세고, 시간이 같으면 힌트를 적게 쓴 모둠이 앞이에요.</li></ul>"""
    body = kit.icons(f"""<header class="tb"><a href="index.html" aria-label="방탈출 목록으로">{{i:back}}</a><details class="bk-pop" id="rd"><summary><h1 id="rn"></h1>{{i:down}}</summary><div>{pick}</div></details><span id="rk"></span><span class="sp"></span>
<details class="bk-pop"><summary id="tn"></summary><div id="tp">{''.join(f'<button type="button" data-n="{n}">{n}</button>' for n in range(2, 9))}</div></details><b id="ck" role="timer" aria-label="걸린 시간"></b><button type="button" id="st"></button><span class="sp"></span>
<details class="bk-pop rt one"><summary>코드 확인</summary><div><label>학생의 결과 코드<input id="oi" inputmode="numeric" placeholder="000-000-0000"></label><p id="or" aria-live="polite"></p></div></details><details class="bk-pop rt bk-how"><summary aria-label="이렇게 해요">{{i:help}}</summary><div>{how}</div></details><button type="button" id="bkFull" aria-label="전체 화면">{{i:full}}</button></header>
<div id="dr"></div>""")
    js = f"window.EB={json.dumps(dict(rooms=L), ensure_ascii=False, separators=(',', ':'))};\n" + rd(B / 'board.js'); out = OUT / 'board.html'; old = rd(out) if out.exists() else ''
    face = lambda k, f: f'@font-face{{font-family:{k};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode((ROOT / f"_build/play3d/fonts/{f}.woff2").read_bytes()).decode()}) format("woff2")}}'
    s = ('<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>모둠 대항 점수판 · 수학 방탈출 · 수학게임 · 교육 프로그램 · 초등교사 홍지희</title>\n<meta name="description" content="수학 방탈출을 모둠끼리 겨룰 때 교실 화면에 띄우는 점수판이에요.">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{kit.font(body + js + kit.FOOT, old)}\n{face("eH", "su-h")}\n{face("eB", "su-b")}\n{rd(ROOT / "_build/break/base.css")}\n{rd(B / "room.css")}</style></head><body>\n<main>\n{body}\n</main>\n{kit.FOOT}\n<script>{rd(ROOT / "_build/break/base.js")}</script>\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

# 3D판(<방>-3d.html)이 있으면 카드를 3D판으로 잇는다(2026-12-23). 3D판에서 이야기가 달라진 방만 소개 글을 따로 적음
INTRO3 = {'station': '별빛호를 기다리다 깜빡 잠든 사이 기차역 문이 모두 잠겼어요! 승강장·대합실·기관실을 돌아보며 단서를 모아 별빛호에 올라타요.',
          'submarine': '깊은 바닷속을 탐사하던 잠수함에 경보가 울리고 문이 모두 잠겼어요! 조타실·기관실·장비실을 돌아보며 단서를 모아 탈출 해치를 열어요.',
          'school-mid': '별 보기 행사 날 밤, 보건실에 들렀다가 정전이 되어 문이 잠겼어요! 보건실·급식실·방송실을 돌아보며 단서를 모아 운동장으로 나가는 문을 열어요.',
          'airport': '제주행 비행기를 기다리다 정전이 되어 출국장에 갇혔어요! 출국장·탑승구·관제탑을 돌아보며 단서를 모아 비행기로 가는 탑승 문을 열어요.',
          'circus': '서커스 공연이 끝난 뒤 무대 뒤를 구경하다 천막 안에 갇혔어요! 천막 무대·분장실·동물 마차를 돌아보며 단서를 모아 천막 정문을 열어요.',
          'lab': '실험을 마치고 정리하다 보니 과학실 문이 모두 잠겼어요! 과학실·준비실·비밀 연구실을 돌아보며 단서를 모아 비상문을 열어요.',
          'museum': '박물관 구경에 푹 빠진 사이 정문이 닫혀 버렸어요! 두 전시실과 깜깜한 유물 창고를 돌아보며 단서를 모아 정문을 열어요.',
          'bakery': '제빵사 체험을 하는데 빵집 문이 모두 잠겨 버렸어요! 빵 가게와 주방, 깜깜한 창고를 돌아보며 단서를 모아 빵 축제가 열리는 거리로 나가요.',
          'greenhouse': '밤에 피는 꽃을 보러 왔는데 온실 문이 모두 잠겨 버렸어요! 열대 온실과 선인장 방, 깜깜한 씨앗 연구실을 돌아보며 단서를 모아 정원으로 나가요.',
          'detective': '축제 트로피가 사라졌어요! 탐정 사무실과 자료실, 깜깜한 금고 방을 돌아보며 단서를 모아 트로피를 찾고 정문을 열어요.',
          'park-high': '퍼레이드를 기다리는데 관람차가 멈추고 정문이 잠겨 버렸어요! 승강장과 퍼레이드 창고, 깜깜한 유령의 집을 돌아보며 단서를 모아 정문을 열어요.',
          'pirate-high': '폭풍 바람에 항구 창고 문이 쾅 닫혀 버렸어요! 창고와 등대 꼭대기, 깜깜한 보물 창고를 돌아보며 단서를 모아 항구 정문을 열어요.',
          'school-high': '별 보기 행사를 도우러 밤의 학교에 왔다가 문이 모두 잠겨 버렸어요! 교무실과 체육관, 깜깜한 옥상 천문대를 돌아보며 단서를 모아 현관문을 열어요.',
          'dino-high': '공룡 박물관을 둘러보다가 불이 꺼지고 문이 모두 잠겨 버렸어요! 지층 전시관과 뼈 조립실, 깜깜한 기념품 가게를 돌아보며 단서를 모아 정문을 열어요.',
          'candy': '과자를 고르다가 과자 가게에 갇혀 버렸어요! 사탕 가게와 쿠키 부엌, 깜깜한 얼음 창고를 돌아보며 단서를 모아 출구를 열어요.',
          'toy': '장난감 공장을 구경하다가 갇혀 버렸어요! 조립실과 포장실, 깜깜한 인형 창고를 뒤지고 고장 난 로봇도 고쳐 출구를 열어요.',
          'dino-low': '공룡 뼈를 구경하다가 전시실에 갇혀 버렸어요! 전시실과 발굴터, 깜깜한 부화실을 뒤져 출구를 열어요.',
          'camp': '캠핑장에 놀러 왔다가 밤에 갇혀 버렸어요! 텐트 앞과 개울가, 깜깜한 오두막을 뒤져 나가는 문을 열어요.',
          'farm': '농장을 구경하다가 닭장에 갇혀 버렸어요! 닭장과 외양간, 깜깜한 과수원 창고를 뒤져 나가는 문을 열어요.',
          'zoo': '동물 구경에 푹 빠졌다가 동물원에 갇혀 버렸어요! 정문 광장과 동물 우리길, 깜깜한 사육사 방을 뒤져 정문을 열어요.',
          'park-low': '해가 지고 놀이공원 정문이 잠겨 버렸어요! 입구 광장과 회전목마 마당, 깜깜한 유령의 집을 뒤져 정문을 열어요.',
          'pirate-low': '장난꾸러기 앵무새 때문에 해적선 문이 모두 잠겼어요! 갑판과 선장실, 깜깜한 보물 창고를 뒤져 구명보트 문을 열어요.',
          'school-low': '별 보기 행사를 하는 날 밤, 교실에 갇혀 버렸어요! 교실과 음악실, 깜깜한 별 관측실을 뒤져 운동장 문을 열어요.',
          'aquarium': '아쿠아리움에서 밤 탐험을 하다가 갇혀 버렸어요! 큰 수조 터널과 해파리 방, 깜깜한 사육사 준비실을 뒤져 출구를 열어요.'}
def build_menu():
    """메뉴 project/escape/index.html의 방 카드 묶음(<!--esc-rooms-->…)을 학년별(1~6학년)로 다시 씀 — 학년은 rec의 '추천 N학년'. 고친 뒤 apply_theme.py"""
    p = OUT / 'index.html'; s = p.read_text(encoding='utf-8')
    a, b = '<!--esc-rooms-->', '<!--/esc-rooms-->'
    if a not in s: return False
    by = {}
    for r in ROOMS:
        m = re.search(r'추천 (\d)학년', r['rec'])
        if not m: raise SystemExit(f"{r['id']}: rec에 '추천 N학년'이 없음")
        by.setdefault(int(m.group(1)), []).append(r)
    h = ''
    for g in sorted(by):
        h += f'\n<h2 class="sec-h">{g}학년</h2>\n<div class="grid g3 three">\n'
        for r in sorted(by[g], key=lambda r: ORDER.index(r['id'])):
            d3 = (OUT / f"{r['id']}-3d.html").exists(); intro = re.sub(r'\*\*(.+?)\*\*', r'\1', d3 and INTRO3.get(r['id']) or r['intro'])
            mt = []   # 카드에 보이는 수학 주제 한 줄: 앞에서부터 16자 안쪽(한 줄에 들어가게)
            for x in (x.strip() for x in re.split(r'·(?![^()]*\))', re.sub(r'^추천 \d학년\s*·\s*', '', r['rec']))):
                if mt and len('·'.join(mt + [x])) > 16: break
                mt.append(x)
                if len(mt) == 3: break
            mins = {1: 30, 2: 25}.get(g, 20)   # 예상 시간: 이 자료의 어림값(1학년 25~35분 · 2학년 25분 · 3학년부터 20분 안팎)
            h += f'<a class="card room" style="--acc:{r["acc"]}" href="{r["id"]}{"-3d" * d3}.html"><span class="ico">{r["ico"]}</span><span class="nm">{esc(r["title"])}</span><span class="hj-mt">{esc("·".join(mt))}<span class="es-mtm"> · {"3D · 제한 40" if d3 else f"약 {mins}"}분</span></span><small>{esc(intro)} · {esc(r["rec"])}</small></a>\n'
        h += '</div>\n'
    i, j = s.index(a) + len(a), s.index(b)
    if s[i:j] == h: return False
    p.write_text(s[:i] + h + s[j:], encoding='utf-8'); return True

if __name__ == '__main__':
    bad = check()
    if WARN: print('[경고] ' + ' / '.join(WARN))
    if bad: print('\n'.join(bad)); sys.exit('수학 방탈출 점검 실패')
    print('수학 방탈출 점검 통과 —', ', '.join(f"{r['title']} 자물쇠·장치 {sum(1 for sc in r['scenes'] for o in sc['objs'] if o.get('lock') or o.get('need'))}개" for r in ROOMS))
    if sys.argv[1:] == ['check']: sys.exit(0)
    if sys.argv[1:] == ['board']: print('점수판', '다시 만듦' if build_board() else '그대로'); sys.exit(0)
    n = sum(build(r) for r in ROOMS) + (0 if ONLY else build_board())
    if not ONLY and build_menu(): print('메뉴 학년별 카드 다시 씀 — apply_theme.py project/escape/index.html')
    print(f'수학 방탈출 {n}쪽 다시 만듦 (모두 {len(ROOMS)}방)')
