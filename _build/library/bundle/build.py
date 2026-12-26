"""과학 체험 모음·수학 탐구 모음 아티팩트 만들기(2026-12-26 선생님 요청, 개인 자료방 카드).
원본은 고치지 않고 사이트의 쪽을 그대로 복사하며 <head>에 shim만 넣음. 목록 글은 각 메뉴에서 저절로 읽음. 결과는 저장소에 두지 않음.
화면 틀과 shim은 3D 게임 모음(../games3d/)을 같이 씀. 새 자료가 생기면 cover/<이름>.webp(480x300 표지, node shots.js)도 더할 것.
사용: python3 -B _build/library/bundle/build.py sci|math <폴더>   → 바뀐 파일만 아티팩트에 올림"""
import base64, html, json, re, shutil, sys
from pathlib import Path
H = Path(__file__).resolve().parent; ROOT = H.parents[2]; G3 = H.parent / 'games3d'
SITE = dict(
    sci=dict(t='과학 체험 모음', gr=[0, 3, 4, 5, 6], top='#BFEBD6,#12382E', hot='#0B6B4C,#6FD9B0', ph='단원이나 실험 이름 찾기',
             m='초등 3~6학년 과학 실험 @N@가지를 모은 화면. 자석, 물의 상태 변화, 산과 염기 같은 실험을 3D 실험대에서 한 단계씩 해 보고 기록하거나, 진짜 재료로 만드는 차례를 본다. 학년과 갈래를 고르거나 이름을 찾아 누르면 바로 열린다. 온라인 과학 실험실, 가상 실험 모음.',
             f="실험 기록은 이 기기의 브라우저에만 남아요. 인쇄와 파일 저장은 위쪽 '사이트에서 열기'에서 할 수 있어요."),
    math=dict(t='수학 탐구 모음', gr=[0, 1, 2, 3, 4, 5, 6], top='#FFDD80,#4A3606', hot='#A1430B,#FFC46B', ph='이름이나 내용 찾기',
              m='초등 1~6학년 수학 활동 @N@가지를 모은 화면. 마방진과 칠교 같은 퍼즐, 수 모형과 각도기 같은 교구, 사고력 문제, 수학 마술, 어림하기, 장보기, 대칭 그림, 거북이 코딩이 있다. 학년과 갈래를 고르거나 이름을 찾아 누르면 바로 열린다. 온라인 수학 교구와 퍼즐 모음.',
              f="기록은 이 기기의 브라우저에만 남아요. 인쇄와 파일 저장은 위쪽 '사이트에서 열기'에서 할 수 있어요."))

def cards(d):
    s = (ROOT / d / 'index.html').read_text('utf-8'); R = {}
    for m in re.finditer(r'<a ([^>]*class="card[^>]*)>(.*?)</a>', s, re.S):
        h = re.search(r'href="([\w-]+)\.html"', m[1])
        if not h or h[1] == 'index': continue
        t = [x.strip() for x in html.unescape(re.sub('<[^>]+>', '\n', m[2])).split('\n') if x.strip()]
        R.setdefault(h[1], t[1:])
    miss = {p.stem for p in (ROOT / d).glob('*.html')} - set(R) - {'index'}
    assert not miss, f'{d} 메뉴에 없는 쪽: {miss}'
    return R
span = lambda s: (lambda n: (n[0], n[-1]))([int(x) for x in re.findall(r'\d', s)])

def sci():
    L = []
    for kind, f in (('탐구 실험관', 'explore'), ('만들기 공방', 'make')):
        for g in (3, 4, 5, 6):
            for i, t in cards(f'grade{g}/science/{f}').items():
                u = t[1]; d = re.sub(r'^\d학기 \d단원 · ', '', t[-1]).split(' — ')[0]
                L.append(dict(i=f'{f}{g}-{i}', n=t[0], k=kind, s=f'{g}학년 {kind}', a=g, z=g, w=u, d=d, p=f'grade{g}/science/{f}/{i}.html'))
    return L

def math():
    sys.path.insert(0, str(ROOT / '_build/creative')); import build as C, menu as M
    G = {g['id']: g for g in C.GAMES}; L = []; cards('project/creative')
    for c in C.CATS:
        for i in (c['games'].split() if isinstance(c['games'], str) else c['games']):
            r = [span(l['rec']) for l in G[i]['levels']]
            L.append(dict(i='creative-' + i, n=G[i]['title'], k='퍼즐', s='퍼즐: ' + c['nm'], a=min(r)[0], z=max(x[1] for x in r), w='세 단계', d=M.SHORT[i], p=f'project/creative/{i}.html'))
    TG = dict(pattern=(2, 6))
    for d, k in (('mathtools', '교구'), ('thinking', '사고력 문제'), ('magic', '수학 마술'), ('estimate', '어림하기'), ('lifemath', '생활 속 수학'), ('mathart', '수학 미술'), ('coding', '코딩')):
        for i, t in cards('project/' + d).items():
            p = ' · '.join(t[1:]).split(' · '); g = [x for x in p if re.search(r'\d(~\d)?학년', x)]
            a, z = span(re.search(r'\d(~\d)?학년', g[0])[0]) if g else (2, 6) if d == 'thinking' else (3, 6)
            de = p[0] if d != 'thinking' else ', '.join(p[:-1]); w = '15문제' if d == 'thinking' else ''
            L.append(dict(i=f'{d}-{i}', n=t[0], k=k, s=k, a=a, z=z, w=w, d=de, p=f'project/{d}/{i}.html'))
    return L

def main(kind, out):
    out = Path(out); c = SITE[kind]; L = globals()[kind](); assert not out.exists() or (out / 'cover.js').exists() or not any(out.iterdir()), '다른 폴더'
    shutil.rmtree(out, ignore_errors=True); out.mkdir(parents=True); CV = {}
    shim = (G3 / 'shim.js').read_text('utf-8'); a = "a.href=new URL(h,S+P).href"; assert shim.count(a) == 1
    # 이 묶음에 있는 다른 쪽으로 가는 링크는 묶음 안에서 엶
    shim = shim.replace(a, "var q=new URL(h,S+P).href.slice(S.length).split(/[?#]/)[0];if(parent!==window&&@IN@.indexOf(q)>=0){e.preventDefault();e.stopPropagation();parent.postMessage({g3:q},'*');return}" + a)
    shim += (H / 'shim_more.js').read_text('utf-8')
    for g in L:
        o = out / g['p']; o.parent.mkdir(parents=True, exist_ok=True); s = (ROOT / g['p']).read_text('utf-8'); m = re.search(r'<head[^>]*>', s)
        near = [x['p'] for x in L if Path(x['p']).parent.parent == Path(g['p']).parent.parent]
        o.write_text(s[:m.end()] + '<script>' + shim.replace('@PATH@', g['p']).replace('@IN@', json.dumps(near)) + '</script>' + s[m.end():], 'utf-8')
        f = H / 'cover' / (g['i'] + '.webp')
        if f.exists(): CV[g['i']] = 'data:image/webp;base64,' + base64.b64encode(f.read_bytes()).decode()
        else: print('[알림] 표지 없음:', g['i'])
    if kind == 'math': shutil.copytree(ROOT / 'project/mathtools/media', out / 'project/mathtools/media')
    (out / 'common/lib').mkdir(parents=True); shutil.copy(ROOT / 'common/lib/three.min.js', out / 'common/lib'); shutil.copy(ROOT / '_build/logo/logo96.webp', out / 'logo.webp')
    s = (G3 / 'page.html').read_text('utf-8')
    def rp(a, b, n=1):
        nonlocal s; assert s.count(a) == n, (a, s.count(a)); s = s.replace(a, b)
    rp('3D 게임 모음', c['t'], 2); s = re.sub(r'(<meta name="claude:search" content=")[^"]*', lambda m: m[1] + c['m'], s)
    rp('light-dark(#BFE3FF,#16324D)', f"light-dark({c['top']})"); rp('light-dark(#C8371B,#FF9478)', f"light-dark({c['hot']})")
    rp('게임 이름이나 내용 찾기', c['ph']); rp('aria-label="게임 찾기"', 'aria-label="자료 찾기"')
    s = re.sub(r'<p>놀이 기록은.*?</p>', '<p>' + c['f'] + '</p>', s)
    (out / 'cover.js').write_text('window.CV=' + json.dumps(CV, indent=0), 'utf-8')
    rp('.c:hover b{', '.c{align-self:start}.c span:last-child{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.c:hover b{'); rp("'g3-", f"'{kind}-", 5); rp(f"'{kind}-close'", "'g3-close'")
    rp('[0,1,2,3,4,5,6].map', json.dumps(c['gr']) + '.map'); rp('KD.map(k=>{const l=L.filter(g=>g.k===k)', '[...new Set(G.map(g=>g.s))].map(k=>{const l=L.filter(g=>g.s===k)')
    rp('${gt(g)}, ${g.w}', "${gt(g)}${g.w?', '+g.w:''}"); rp('맞는 게임이 없어요', '맞는 자료가 없어요')
    rp("addEventListener('message',e=>{", "addEventListener('message',e=>{const w=e.data&&e.data.g3&&$('f')&&e.source===$('f').contentWindow&&G.find(g=>g.p===e.data.g3);if(w){location.hash=w.i;return}\n ")
    rp('@N@', str(len(L)), s.count('@N@')) if '@N@' in s else None; rp('@DATA@', json.dumps(L, ensure_ascii=False).replace('<', '\\u003c'))
    (out / 'index.html').write_text(s, 'utf-8'); print(c['t'], len(L), out)

if __name__ == '__main__': main(*sys.argv[1:])
