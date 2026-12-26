"""교실 포스터 project/changche/poster.html + poster/<학년>.json — 차시의 약속·상황·차례를 교실 벽에 붙이는 포스터로(A4·A3·A2, 색칠용).
원본 poster/(page.html·poster.css·poster.js·steps.txt 차례 그림). python3 build_poster.py check 로 점검."""
import json, sys
import build_play, merge, quiz
from build_bell import OFF, OUT, rd
G = quiz.G

def load(sets=None):
    sets = sets or merge.load()[0]; S = {}; Y = {g: [] for g in range(1, 7)}; errs = []
    for ln in rd('poster/steps.txt').splitlines():
        if ln[:1] == 'g': a, t, *p = [x.strip() for x in ln.split('|')]; s, i = a.split(); S[s, int(i)] = (t, [x for x in p if x])
    for s in sets:
        if not s['done']: continue
        for i, l in enumerate(s['lessons'], 1):
            p = l['play']; o = S.pop((s['id'][:6], i), None)
            off = OFF.search(json.dumps([l['t'], l['g'], p['story']], ensure_ascii=False)) or '생명존중' in s['sub']
            st = [[x['q'], x['art'], k[0], k[3] if len(k) > 3 else ''] for x in p['story'] for k in x['ch'] if k[1]]
            pool = [(p['hero'], l['t'])] + [(x[3], x[2]) for x in st if x[3]]; pa = []
            for t in p['pledge']:                       # 약속마다 가장 가까운 그림
                left = [x for x in pool if x[0] not in pa] or pool
                pa.append(max(left, key=lambda x: len(G(x[1]) & G(t)) / max(1, len(G(t))) + (.01 if x[0] == p['hero'] else 0))[0])
            u = {'id': s['id'], 'i': i - 1, 'sub': {'생명존중 및 자살예방': '생명존중교육'}.get(s['sub'], s['sub']), 't': l['t'], 'h': p['hero'], 'pl': [t.rstrip('.') for t in p['pledge']], 'pa': pa}
            if not off: u['st'] = st
            if o:
                n = [t.rstrip('.') for t in p.get('order', {}).get('steps', [])]
                if not n or o[1] and len(o[1]) != len(n): errs.append(f"{s['id']} {i}차시: 차례 {len(n)}개, 그림 {len(o[1])}개")
                u['or'] = [o[0], n, o[1]]
            Y[int(s['grade'])].append(u)
    errs += [f'없는 차시 {k}' for k in S]
    if errs: raise SystemExit('\n'.join('[문제] 교실 포스터 ' + e for e in errs))
    return Y

def main(sets=None):
    Y = load(sets); (OUT / 'poster').mkdir(exist_ok=True); js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
    for g, y in Y.items(): (OUT / 'poster' / f'{g}.json').write_text(js(y), 'utf-8')
    h = rd('poster/page.html')
    for k, v in (('FONT', build_play.TF[0]), ('CSS', rd('poster/poster.css')), ('ART', '\n'.join(rd('art/' + f) for f in ('core.js', 'bg.js', 'props.js', 'props2.js', 'look.js', 'emph.js')).replace('</script', '<\\/script')), ('LOGO', build_play.logo_js()), ('JS', rd('poster/poster.js'))):
        assert h.count('{' + k + '}') == 1, k; h = h.replace('{' + k + '}', v)
    (OUT / 'poster.html').write_text(h, 'utf-8'); print('교실 포스터 poster.html — 차시', sum(map(len, Y.values())), '· 차례', sum('or' in u for y in Y.values() for u in y))

if __name__ == '__main__':
    if sys.argv[1:] == ['check']: print({g: (len(y), sum('or' in u for u in y), sum('st' in u for u in y)) for g, y in load().items()})
    else: main()
