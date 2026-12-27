"""교과 책 만들기 common/subjbook/ — 배운 낱말로 아이마다 만드는 작은 책 네 가지(한 장 책·병풍책·도톰한 책·모양 책)와 우리 반 책, A4. 1·2학년 통합·수학·국어, 3~6학년 사회·과학·수학·국어·영어.
글과 그림 data/*.txt, 과목 활동 act.txt, 표지 그림 cover.txt, 선생님용 답 ans/<학년>.txt, 그림 틀 ../changche/art + ../mathdict/figs.js + props3~5.js, 화면 page.html·book.css·book.js. HTML·JSON을 직접 고치지 말 것.
python3 build.py [check] — 그림이 오류 없이 그려지는지는 node chk.js <출력.json>, 표지는 node chk2.js"""
import json, re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent; B = HERE.parent; OUT = B.parent / 'common' / 'subjbook'
SUBJ = {'tong': 'tong', 'soc': 'soc', 'sci': 'sci', 'math': 'math', 'ko': 'ko', 'en': 'en'}; ORDER = ['tong', 'soc', 'sci', 'math', 'ko', 'en']; ONE = ('ko', 'en')  # 국어·영어는 활동·답·표지까지 data 한 파일에
FONT = '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gowun+Dodum&display=swap">'
rd = lambda p: Path(p).read_text('utf-8')

def load():
    Y = {g: [] for g in range(1, 7)}; errs = []; ids = set(); acts = {}; cv = {}; an = {}
    for f in sorted((HERE / 'data').glob('*.txt')):
        s = re.match('[a-z]+', f.stem)[0]; cur = None
        for n, line in enumerate(rd(f).split('\n'), 1):
            at = f'{f.name} {n}줄'
            if line.startswith('## '):
                a, no, u, *z = line[3:].split('|'); g, _, q = a.partition('-')
                cur = dict(id=f'{g}-{s}-{q + "-" if q else ""}{no}', s=s, q=int(q or 0), no=int(no), u=u, l=[]); Y[int(g)].append(cur)
                if cur['id'] in ids: errs.append(at + ' 단원이 겹침')
                ids.add(cur['id'])
                if s in ONE:
                    if len(z) != 2 or not all(z): errs.append(at + ' 표지 그림과 살펴볼 점이 있어야 함'); z = ['', '']
                    cv[cur['id']] = z[0]; acts[cur['id']] = []; an[cur['id']] = [z[1], []]
                continue
            if not line or line[0] == '#': continue
            p = line.split('|'); gl = ''
            if s in ONE:
                if len(p) != (7 if s == 'en' else 6) or not all(p): errs.append(at + ' 칸 수가 맞지 않음'); continue
                acts[cur['id']].append(p[4]); an[cur['id']][1].append(p[5].split(' ~ ')); gl = p[6] if s == 'en' else ''; p = p[:4]
            if len(p) != 4 or not all(p): errs.append(at + ' 칸이 네 개가 아님'); continue
            w = p[0].lstrip('+')
            if w not in p[1]: errs.append(f'{at} 낱말 {w}이 문장에 없음')
            cur['l'].append([w, p[1], p[2], p[3]] + ([1] if p[0][0] == '+' else []))
            if gl: cur.setdefault('gl', []).append(gl)   # 영어 낱말의 우리말 뜻
    for g, us in Y.items():
        us.sort(key=lambda u: (ORDER.index(u['s']), u['q'], u['no']))
        for u in us:
            ws = [x[0] for x in u['l']]
            if len(ws) < 6: errs.append(f"{u['id']} 낱말이 {len(ws)}개뿐")
            if len(set(ws)) < len(ws): errs.append(f"{u['id']} 낱말이 겹침")
    for line in rd(HERE / 'act.txt').split('\n'):
        if line and line[0] != '#': k, v = line.split(' = ', 1); acts[k] = [x.strip() for x in v.split(' ; ')]
    for u in (u for us in Y.values() for u in us):
        a = acts.pop(u['id'], []); n = {'c': 2, 's': 3}
        if len(a) != len(u['l']): errs.append(f"{u['id']} 활동 {len(a)}개, 낱말 {len(u['l'])}개"); continue
        for x, w in zip(a, u['l']):
            m = re.fullmatch(r'([qdwcspgm])(?::([^=]+))?(?:=(.+))?', x)
            if not m or len((m[2] or '').split('/')) != n.get(m[1], 1) or (m[2] and m[1] not in n) or (m[1] in 'gm' and u['s'] != 'math') or (m[1] == 'm' and not m[3]): errs.append(f"{u['id']} {w[0]} 활동 표시가 맞지 않음: {x}"); continue
            if len(w) < 5: w.append(0)
            w.append([m[1], m[3] or w[2]] + ([m[2].split('/')] if m[2] else []))
    cv |= dict(x.split(' = ', 1) for x in rd(HERE / 'cover.txt').split('\n') if x and x[0] != '#')
    for u in (u for us in Y.values() for u in us):
        u['cv'] = cv.pop(u['id'], '')
        if not u['cv']: errs.append(f"{u['id']} 표지 그림이 없음")
    k = ''   # 선생님용 한 장 : ans/<학년>.txt — ## 단원 id 살펴볼 점, 낱말마다 '과목 활동의 답 ~ 물음의 답'
    for f in sorted((HERE / 'ans').glob('*.txt')):
        for x in rd(f).split('\n'):
            if x.startswith('## '): k, t = x[3:].split(' ', 1); an[k] = [t, []]
            elif x and x[0] != '#': an[k][1].append(x.split(' ~ '))
    for u in (u for us in Y.values() for u in us):
        t, a = an.pop(u['id'], ['', []]); u['tip'] = t
        if len(a) != len(u['l']): errs.append(f"{u['id']} 답 {len(a)}개, 낱말 {len(u['l'])}개"); continue
        for x, w in zip(a, u['l']):
            c = w[5] if len(w) > 5 else ['q', w[2]]
            if len(x) > 2 or (len(x) < 2 and c[1] != w[2]) or (len(c) > 2 and len(x[0].split(' / ')) != len(c[2])): errs.append(f"{u['id']} {w[0]} 답의 칸이 활동과 맞지 않음: {' ~ '.join(x)}")
            w.append(x)
    errs += [f'ans에 없는 단원 {k}' for k in an]
    errs += [f'cover.txt에 없는 단원 {k}' for k in cv]
    errs += [f'act.txt에 없는 단원 {k}' for k in acts]
    if errs: raise SystemExit('\n'.join('[문제] 교과 책 ' + e for e in errs))
    return Y

def fonts(Y):
    """화면 글꼴 SUIT(play3d/fonts, SIL OFL) — 쓰는 글자만(선생님용의 답과 살펴볼 점 글자도). 글꼴 도구가 없으면 있던 것을 그대로"""
    import base64, hashlib, io
    f0 = OUT / 'index.html'; old = rd(f0) if f0.exists() else ''
    ch = ''.join(sorted(set(json.dumps(Y, ensure_ascii=False) + rd(HERE / 'book.js') + '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz')))
    tag = hashlib.md5(ch.encode()).hexdigest()[:10]; m = re.search(r'/\*sbu:(\w+)\*/.*?/\*sbu\*/', old, re.S)
    if m and m[1] == tag: return m[0]
    try:
        from fontTools import subset
        import brotli  # noqa: F401
    except ImportError: return m[0] if m else ''
    css = ''
    for f, w in (('su-m', 500), ('su-b', 700)):
        o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern']; o.notdef_outline = True
        ft = subset.load_font(str(B / f'play3d/fonts/{f}.woff2'), o); ft['head'].modified = 3800000000; ft.recalcTimestamp = False
        s = subset.Subsetter(o); s.populate(text=ch); s.subset(ft); b = io.BytesIO(); subset.save_font(ft, b, o)
        css += f'@font-face{{font-family:SBU;font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format("woff2")}}'
    return f'/*sbu:{tag}*/{css}/*sbu*/'

def main():
    Y = load(); OUT.mkdir(parents=True, exist_ok=True); h = rd(HERE / 'page.html')
    art = '\n'.join([rd(B / 'changche/art/core.js')] + [rd(B / 'changche/art' / f) for f in ('bg.js', 'props.js', 'props2.js')] + ['globalThis.FIG=(()=>{' + rd(B / 'mathdict/figs.js') + '\nreturn FIG})();'] + [rd(HERE / f) for f in ('props3.js', 'props4.js', 'props5.js')] + [rd(B / 'changche/art/look.js')])
    for k, v in (('FONT', FONT), ('CSS', fonts(Y) + rd(HERE / 'book.css')), ('ART', art.replace('</script', '<\\/script')), ('JS', rd(HERE / 'book.js').replace('{LOGO}', 'data:image/webp;base64,' + __import__('base64').b64encode((B / 'logo/logo96.webp').read_bytes()).decode()))):
        assert h.count('{' + k + '}') == 1, k; h = h.replace('{' + k + '}', v)
    (OUT / 'index.html').write_text(h, 'utf-8')
    for g, us in Y.items(): (OUT / f'{g}.json').write_text(json.dumps(us, ensure_ascii=False, separators=(',', ':')), 'utf-8')
    print('교과 책 만들기 — 단원', sum(map(len, Y.values())), '· 낱말', sum(len(u['l']) for us in Y.values() for u in us))

if __name__ == '__main__':
    if sys.argv[1:] == ['check']: print({g: len(us) for g, us in load().items()})
    else: main()
