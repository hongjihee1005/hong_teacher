#!/usr/bin/env python3
"""프로젝트 › 수학게임 학년 페이지 만들기 (2026-10-07)

    python3 _build/mathgame/build.py          # project/mathgame/g1.html ~ g6.html. 먼저 node check.js로 점검합니다.
    python3 _build/mathgame/build.py check    # 점검만

문제는 공통 › 기초연산의 생성기 _build/arith/skills.js를 그대로 씁니다(125단계). 게임에서는 씨앗을 Math.random()으로 줘서 할 때마다 새 숫자가 나옵니다.
학년별 단원 묶음: units.json (단계 id는 skills.js의 S, 모든 단계가 한 번씩 꼭 들어가야 함 — check.js가 확인)
보기(정답 + 오답) 만들기: choices.js, 화면: page.html + page.css + app.js. 아래쪽 '만든 사람'·홈 단추 조각은 _build/origami/의 것을 같이 씁니다.
목록 project/mathgame/index.html은 메뉴 페이지(손으로 고치고 apply_theme.py).
고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py (자동 보완 run_all.py에도 들어 있음). 여러 번 실행해도 안전합니다.
"""
import base64, re, sys, json, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.dont_write_bytecode = True
sys.path.insert(0, str(ROOT / '_build/break')); import kit

GRADES = range(1, 7)
ACC = {1: '#E85A84', 2: '#46A850', 3: '#3E7FE6', 4: '#8C5CDB', 5: '#F08A2A', 6: '#1B9E90'}   # 게임기 색(cabinet/shoot.js)과 같게

def check():
    r = subprocess.run(['node', str(HERE / 'check.js')], capture_output=True, text=True)
    print((r.stdout + r.stderr).strip()[-3000:])
    return r.returncode == 0

def extra(kind):   # 따로 만든 게임 games/<id>.js·.meta.js·.css (2026-12-07, 이름 차례)
    d = HERE / 'games'
    if not d.exists(): return []
    if kind == 'meta': return sorted(d.glob('*.meta.js'))
    if kind == 'gm': return sorted(f for f in d.glob('*.js') if not f.name.endswith('.meta.js'))
    return sorted(d.glob('*.css'))

def thumbs():   # 게임 카드 그림: thumbs3d/<id>.webp를 data URI로 넣음 (수학 사이트로 html만 복사되므로 파일로 두지 않음, 2026-12-16)
    out = []
    for f in sorted((HERE / 'thumbs3d').glob('*.webp')):
        b64 = base64.b64encode(f.read_bytes()).decode()
        out.append(f"THUMB['{f.stem}'] = '<svg viewBox=\"0 0 160 100\" aria-hidden=\"true\"><image href=\"data:image/webp;base64,{b64}\" width=\"160\" height=\"100\"/></svg>';")
    return '\n'.join(out)

def fx3d_css():   # 게임 화면 입체 그림: fx3d/fx3d.css의 중괄호 두 겹 이름을 fx3d/<이름>.webp data URI로 (2026-12-16)
    d = HERE / 'fx3d'
    if not (d / 'fx3d.css').exists(): return ''
    css = (d / 'fx3d.css').read_text(encoding='utf-8')
    def url(m):
        f = d / (m.group(1) + '.webp')
        return 'url(data:image/webp;base64,' + base64.b64encode(f.read_bytes()).decode() + ')'
    css = re.sub(r'\{\{(\w+)\}\}', url, css)
    assert '{{' not in css
    return css

def fx3d_js():   # 게임 인물·물건 입체 그림: fx3d/fx3d.js의 중괄호 두 겹 이름을 data:image/webp 주소로 (2026-12-16)
    d = HERE / 'fx3d'
    if not (d / 'fx3d.js').exists(): return ''
    js = (d / 'fx3d.js').read_text(encoding='utf-8')
    js = re.sub(r'\{\{(\w+)\}\}', lambda m: 'data:image/webp;base64,' + base64.b64encode((d / (m.group(1) + '.webp')).read_bytes()).decode(), js)
    assert '{{' not in js
    return js

def app(rd):
    s = rd(HERE / 'app.js')
    s = s.replace('/*@EXTRA_META@*/', '\n'.join(rd(f) for f in extra('meta')) + '\n' + thumbs() + '\n' + shots() + '\n' + fx3d_js(), 1)
    return s.replace('/*@EXTRA_GM@*/', '\n'.join(rd(f) for f in extra('gm')), 1)

def shots():   # 게임기 화면에 나오는 진짜 게임 장면: shots/<id>.webp (shots.js로 찍음, 2026-12-26)
    return '\n'.join(f"SHOT['{f.stem}'] = 'data:image/webp;base64,{base64.b64encode(f.read_bytes()).decode()}';" for f in sorted((HERE / 'shots').glob('*.webp')))

def bold(css):   # 예전 제목 글꼴(Jua) 자리는 굵게, 본문 글꼴 자리는 보통 굵기로(글꼴은 kit.py의 하나)
    def one(m):
        b = m[2]
        if 'font-family:var(--display)' in b: b = re.sub(r'font-weight:400;?', '', b).replace('font-family:var(--display)', 'font-weight:700')
        return m[1] + '{' + b.replace('font-family:var(--body)', 'font-weight:500').replace('font-weight:400', 'font-weight:600') + '}'
    return re.sub(r'([^{}]+)\{([^{}]*)\}', one, css)

PAIR = {'mg-start', 'l', 'p1', 'p2', 'p3', 'p4', 'p5'}   # .pk.p1처럼 묶어 써서 겹쳐도 되는 이름
HOW = ('<ul><li>정답 하나에 <b>10점</b>, 빨리 맞힐수록 최대 10점을 더 받아요.</li><li>이어서 맞히면 점수가 더 붙고, 틀리면 이어 맞힌 수가 0이 돼요.</li><li>다섯 문제를 맞힐 때마다 조금씩 빨라져요.</li>'
       '<li><b>기초</b>는 쉬운 수와 넉넉한 시간, <b>심화</b>는 큰 수와 짧은 시간이에요. 최고 점수는 난이도마다 따로 남아요.</li><li>문제는 할 때마다 새로 나오고, 최고 점수는 이 기기에만 남아요.</li></ul>')

def build(g, U):
    rd = lambda p: p.read_text(encoding='utf-8'); R = json.loads(rd(HERE / 'cabinet/rects.json')); acc = ACC[g]
    out = ROOT / 'project' / 'mathgame' / f'g{g}.html'; old = out.read_text(encoding='utf-8') if out.exists() else ''
    data = json.dumps(dict(g=g, units=U[str(g)]), ensure_ascii=False, separators=(',', ':'))
    used = set(re.findall(r'class=["\'][^"\']*["\']', rd(HERE / 'app.js').split('/* ── 게임 공통 ── */')[1] + ''.join(rd(f) for f in extra('gm')))); used = {c for u in used for c in re.findall(r'[\w-]+', u[7:-1])}
    both = used & {c for c in re.findall(r'\.([a-zA-Z][\w-]*)', re.sub(r'url\([^)]*\)|/\*.*?\*/', '', rd(HERE / 'room.css'), flags=re.S))} - {'mg-stage', 'on'}
    if both - PAIR: sys.exit(f'고르는 화면(room.css)과 게임 속 이름이 겹침: {sorted(both)}')   # 겹치면 게임 속 배치가 깨짐(12-17~12-26 답 단추, 빙고 대결)
    pos = ''.join(f'--{n}{i + 1}:{v}%;' for n, k in (('m', 'mar'), ('s', 'scr'), ('g', 'go'), ('p', 'plate')) for i, v in enumerate(R[k]))
    dk = '#%02X%02X%02X' % tuple(int(int(acc[i:i + 2], 16) * .62) for i in (1, 3, 5))
    css = f':root{{--acc:{acc};--dk:{dk};{pos}}}\n' + rd(HERE / 'room.css') + bold(rd(HERE / 'game.css') + ''.join(rd(f) for f in extra('css'))).replace('{ACC}', acc) + fx3d_css()
    body = rd(HERE / 'page.html').replace('{CAB}', 'data:image/webp;base64,' + base64.b64encode((HERE / f'cabinet/g{g}.webp').read_bytes()).decode())
    gr = ''.join(f'<a href="g{k}.html"' + (' aria-current="page"' if k == g else '') + f'>{k}학년</a>' for k in GRADES)
    top = kit.icons(f'<header class="bk-top"><a href="../math/index.html">{{i:back}}<span class="bk-hide">수학게임</span></a><i aria-hidden="true"></i><h1 class="ap-h">교과수학게임</h1><nav class="bk-gr" aria-label="학년">{gr}</nav><span class="bk-sp"></span>'
                    f'<details class="bk-pop rt bk-how"><summary>{{i:help}}<span class="bk-hide">점수</span></summary><div>{HOW}</div></details><button type="button" id="bkFull">{{i:full}}<span class="bk-hide">전체 화면</span></button></header>')
    js = '\n'.join((rd(ROOT / '_build/arith/skills.js'), rd(HERE / 'choices.js'), f'window.MG={data};', app(rd)))
    text = re.sub(r'data:[^"\')]+', '', top + body + js + kit.FOOT)
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{g}학년 교과수학게임 · 기타 · 초등교사 홍지희</title>\n'
         f'<meta name="description" content="{g}학년 교과수학게임 — 단원별 계산을 게임 스무 가지로 연습해요. 할 때마다 새 문제가 나와요.">\n<meta name="hj-notheme" content="1">\n<style>{kit.font(text, old)}\n{rd(ROOT / "_build/break/base.css")}\n{css}</style></head>'
         f'<body data-v="pick" data-g="{g}">\n{top}\n<main>\n{body}</main>\n{kit.FOOT}\n<script>{rd(ROOT / "_build/break/base.js")}</script>\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    if not check(): sys.exit('수학게임 점검 실패')
    if sys.argv[1:] == ['check']: sys.exit(0)
    U = json.loads((HERE / 'units.json').read_text(encoding='utf-8'))
    n = sum(build(g, U) for g in GRADES if len(sys.argv) < 2 or str(g) in sys.argv[1:])
    print(f'수학게임 {n}개 페이지 다시 만듦 (모두 {len(GRADES)}개)')
