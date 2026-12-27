"""3D 체험관(2026-12-26 선생님 요청): 흩어진 3D 놀이를 한곳에서 학년·과목으로 고르는 메뉴.
  python3 _build/play3dhub/build.py          project/play3d/index.html과 표지 그림(cover/)을 만들고 메뉴 덮개까지 입힘
  python3 _build/play3dhub/build.py links    학년·과목방·기초 학습·교육 프로그램 메뉴의 3D 카드를 '3D 체험관' 한 줄로 맞춤(여러 번 돌려도 같음)
목록은 _build/library/games3d/games.txt, 방탈출은 project/escape/index.html에서 읽음. HTML 직접 고치지 말 것."""
import html, importlib.util, re, shutil, subprocess, sys
from pathlib import Path
H = Path(__file__).resolve().parent; ROOT = H.parents[1]; OUT = ROOT / 'project/play3d'
G3 = ROOT / '_build/library/games3d'
_s = importlib.util.spec_from_file_location('games3d', G3 / 'build.py'); _m = importlib.util.module_from_spec(_s); _s.loader.exec_module(_m)
# 갈래: 목록의 이름 → (주소에 쓰는 글자, 화면 이름, 색)
KIND = {'수학': ('math', '수학', '#B4610F'), '과학': ('science', '과학', '#1F8060'), '국어·한자·영어': ('lang', '국어, 한자, 영어', '#C9463B'),
        '사회·역사': ('social', '사회, 역사', '#2B6FB8'), '안전·음악·놀이': ('art', '예술, 안전, 놀이', '#7A46B8'), '방탈출': ('escape', '방탈출', '#8A5A14')}
MAKE = {'bead', 'hedge', 'village', 'tale', 'orgel', 'sculpt', 'pond', 'builder', 'marble', 'bridge', 'paint', 'pottery', 'hill', 'ocean', 'garden'}      # 내 마음대로 만드는 활동이 있는 놀이
HASH = {'body', 'bread', 'forest', 'korea', 'market', 'race', 'timetrip', 'town', 'trip', 'world'}   # 주소 끝 #g3을 알아듣는 놀이
HUB = 'project/play3d/index.html'

def games(): return _m.games()
def grades(g): return f'{g["a"]}학년' if g['a'] == g['z'] else f'{g["a"]}~{g["z"]}학년'
def cover(g):
    if g['k'] != '방탈출': return g['i']
    c = Path(g['p']).stem[:-3]
    return 'escape-' + c if (G3 / 'cover' / f'escape-{c}.webp').exists() else c

def page():
    L = games(); cv = OUT / 'cover'; cv.mkdir(parents=True, exist_ok=True); keep = set(); secs = []
    for k, (key, nm, col) in KIND.items():
        cards = []
        for g in [x for x in L if x['k'] == k]:
            f = cover(g) + '.webp'; keep.add(f)
            if not (cv / f).exists() or (cv / f).read_bytes() != (G3 / 'cover' / f).read_bytes(): shutil.copyfile(G3 / 'cover' / f, cv / f)
            tag = ('m' if g['i'] in MAKE else '') + ('t' if re.search('모둠|짝|반 전체', g['w']) else '')
            e = html.escape
            cards.append(f'<a class="d3-c" href="../{g["p"][8:]}" data-a="{g["a"]}" data-z="{g["z"]}" data-t="{tag}"{" data-h=1" if g["i"] in HASH else ""}>'
                         f'<img src="cover/{f}" width="480" height="300" loading="lazy" alt=""><b>{e(g["n"])}</b><span class="d3-w">{grades(g)}, {e(g["w"])}</span><span class="d3-d">{e(g["d"])}</span></a>')
        assert cards, k
        secs.append(f'<section class="d3-s" data-k="{key}" style="--k:{col}"><h2 class="d3-h">{nm} <i>{len(cards)}</i></h2><div class="d3-g">{"".join(cards)}</div></section>')
    assert {g['k'] for g in L} <= set(KIND)
    for p in cv.iterdir():
        if p.name not in keep: p.unlink()
    gt = '<button type="button" data-g="0" aria-pressed="true">모든 학년</button>' + ''.join(f'<button type="button" data-g="{n}" aria-pressed="false">{n}학년</button>' for n in range(1, 7))
    kt = '<button type="button" data-k="all" aria-pressed="true">모두</button>' + ''.join(f'<button type="button" data-k="{a}" aria-pressed="false">{b}</button>' for a, b, _ in KIND.values())
    s = (H / 'page.html').read_text('utf-8')
    for a, b in (('@CSS@', (H / 'hub.css').read_text('utf-8')), ('@JS@', (H / 'hub.js').read_text('utf-8')), ('@GT@', gt), ('@KT@', kt), ('@SECS@', '\n'.join(secs))): s = s.replace(a, b)
    (OUT / 'index.html').write_text(s, 'utf-8')
    subprocess.run([sys.executable, str(ROOT / '_build/theme/apply_theme.py'), str(OUT / 'index.html')], check=True)
    print('3D 체험관', len(L), '가지')

def links():
    L = games(); ids = '|'.join(sorted({g['i'] for g in L if g['k'] != '방탈출'}, key=len, reverse=True))
    CARD = re.compile(r'[ \t]*(?:<div class="rw" data-hj="1">)?<a class="card room[^"]*"[^>]*href="(?:[^"]*/)?(?:' + ids + r'|play3d)/index\.html[^"]*"[^>]*>.*?</a>(?:<button class="r-tg".*?</button><div class="r-sub".*?</div></div>)?[ \t]*\n?', re.S)
    def card(up, hsh, small, nm='3D 체험관', mt=''):
        return (f'<a class="card room nosub" style="--acc:#0F6C74" href="{up}play3d/index.html{hsh}"><span class="ico">🎡</span><span class="nm">{nm}</span>'
                + (f'<span class="hj-mt">{mt}</span>' if mt else '') + f'<small>{small}</small></a>\n')
    def put(rel, new):
        """rel 쪽에서 3D 카드를 모두 빼고, 첫 카드가 있던 자리(없으면 마지막 카드 뒤)에 새 카드"""
        p = ROOT / rel; s = o = p.read_text('utf-8'); i = s.find('<!--/hj-hero-->'); assert i > 0, rel
        # 길잡이(hj-gdir)는 apply_theme이 다시 만드니 원래 카드 묶음만 봄
        j = s.find('<!--/hj-gdir-->'); i = max(i, j); e = s.find('<footer', i); body = s[i:e]
        out = []; first = None
        parts = re.split(r'(?=<h2 class="sec-h">)', body)
        for part in parts:
            c = CARD.search(part); b = CARD.sub('', part); n = new(part) if c or len(parts) == 1 else ''
            if n:
                at = c.start() if c else [m.end() for m in re.finditer(r'</a>(?:<button class="r-tg".*?</button><div class="r-sub".*?</div></div>)?\s*', b, re.S)][-1]
                b = b[:at] + ('' if b[:at].endswith('\n') else '\n') + n + b[at:]
            out.append(b)
        s = s[:i] + ''.join(out) + s[e:]
        if s != o: p.write_text(s, 'utf-8'); print('고침', rel)
    def names(l): return ', '.join(g['n'] for g in l[:4]) + (' 등' if len(l) > 4 else '')
    for n in range(1, 7):
        M = [g for g in L if g['a'] <= n <= g['z']]; a = [g for g in M if g['k'] != '방탈출']; r = len(M) - len(a)
        put(f'grade{n}/index.html', lambda _: card('../project/', f'#g{n}', f'입체 놀이 {len(a)}가지, 방탈출 {r}방을 과목별로 골라 해요'))
        for d, k in (('korean', '국어·한자·영어'), ('math', '수학'), ('social', '사회·역사'), ('science', '과학')):
            l = [g for g in M if g['k'] == k]; f = f'grade{n}/{d}/index.html'
            if l and (ROOT / f).exists() and 'class="card room' in (ROOT / f).read_text('utf-8'):
                wide = 'class="card room wide' in re.sub(r'<a class="card room wide"[^>]*play3d', '', (ROOT / f).read_text('utf-8'))   # 그 방의 다른 카드와 같은 모양으로
                put(f, lambda _: card('../../project/', f'#g{n}-{KIND[k][0]}', names(l), mt=f'{len(l)}가지') if not wide else f'<a class="card room wide" href="../../project/play3d/index.html#g{n}-{KIND[k][0]}"><span class="head"><span class="ico">🎡</span>'
                    f'<span class="nm">3D 체험관</span><span class="cnt-b">{len(l)}가지</span></span><span class="sum">{names(l)}</span></a>\n')
    lang = [g for g in L if g['k'] == '국어·한자·영어']
    put('common/index.html', lambda part: card('../project/', '#all-lang', names(lang), '3D 국어·한자·영어 놀이', '1~6학년 · 3D 체험관') if '국어·한자</h2>' in part
        else card('../project/', '', f'수학, 과학, 국어, 사회, 예술과 방탈출까지 입체 놀이 {len(L)}가지', mt='1~6학년 · 과목별'))
    put('project/index.html', lambda _: card('', '', f'수학, 과학, 국어, 사회, 예술과 방탈출까지 입체 놀이 {len(L)}가지', mt='1~6학년 · 과목별'))

if __name__ == '__main__': links() if sys.argv[1:] == ['links'] else page()
