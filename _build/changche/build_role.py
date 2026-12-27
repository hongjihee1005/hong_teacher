"""역할놀이 카드 project/changche/role.html + role/<학년>.json — 상황·역할 둘·지켜보는 사람·이야기 나누기 카드(A4 한 장)와 TV로 하는 화면.
원본 role/(page.html·role.css·role.js·role.txt 역할과 말 — 손으로 씀), 상황 글·그림·답은 차시 자료에서. 역할마다 쓰는 종이 인형은 build_doll.py. python3 build_role.py check 로 점검."""
import json, re, sys
import build_play, merge
from build_bell import OFF, OUT, rd
from build_letter import HOME
ASKQ = re.compile(r'\s*(?:[^.!?”"]*(?:어떻게|뭐라고|무엇|무슨 말|어떤 말|어떤 도움)[^.!?]*까요\?|사회자인 나는\?)$')

def load(sets=None):
    S = {s['id'][:6]: s for s in (sets or merge.load()[0]) if s['done']}; Y = {g: [] for g in range(1, 7)}; errs = []; k = ''; seen = set()
    for ln in rd('role/role.txt').splitlines():
        if ln.startswith('## '):
            k = ln[3:].strip()
            if k not in S: errs.append(f'없는 묶음 {k}')
        if not ln.strip() or ln[0] == '#' or k not in S: continue
        f = [x.strip() for x in ln.split('|')]
        if len(f) != 6 or not all(f): errs.append(f'{k}: 칸이 여섯이 아님 {ln[:30]}'); continue
        i, j = map(int, f[0].split('.')); s = S[k]
        try: l = s['lessons'][i - 1]; x = l['play']['story'][j]
        except IndexError: errs.append(f'{k} {f[0]}: 없는 상황'); continue
        if (k, i, j) in seen: errs.append(f'{k} {f[0]}: 겹침')
        seen.add((k, i, j))
        if OFF.search(l['t'] + l['g'] + json.dumps(x, ensure_ascii=False) + ln) or HOME.search(x['q']): errs.append(f'{k} {f[0]}: 놀이로 하기 조심스러운 상황')
        c = next(c for c in x['ch'] if c[1])
        Y[int(s['grade'])].append({'id': s['id'], 'i': i - 1, 'j': j, 'sub': {'생명존중 및 자살예방': '생명존중교육'}.get(s['sub'], s['sub']), 't': l['t'], 's': ASKQ.sub('', x['q']).strip() or x['q'], 'art': x['art'],
            'a': f[1].lstrip('*'), 'tch': int(f[1][0] == '*'), 'a1': f[2], 'me': f[3], 'a2': f[4], 'q': f[5], 'ans': c[0], 'why': c[2]})
    if errs: raise SystemExit('\n'.join('[문제] 역할놀이 카드 ' + e for e in errs))
    o = {k: n for n, k in enumerate(S)}
    for y in Y.values(): y.sort(key=lambda u: (o[u['id'][:6]], u['i'], u['j']))
    return Y

def main(sets=None):
    Y = load(sets); (OUT / 'role').mkdir(exist_ok=True)
    for g, y in Y.items(): (OUT / 'role' / f'{g}.json').write_text(json.dumps(y, ensure_ascii=False, separators=(',', ':')), 'utf-8')
    h = rd('role/page.html')
    for k, v in (('FONT', build_play.TF[0]), ('CSS', rd('role/role.css')), ('ART', '\n'.join(rd('art/' + f) for f in ('core.js', 'bg.js', 'props.js', 'props2.js', 'look.js')).replace('</script', '<\\/script')), ('LOGO', build_play.logo_js()), ('JS', rd('role/role.js'))):
        assert h.count('{' + k + '}') == 1, k; h = h.replace('{' + k + '}', v)
    (OUT / 'role.html').write_text(h, 'utf-8'); print('역할놀이 카드 role.html —', sum(map(len, Y.values())))
    return {(u['id'], u['i']) for y in Y.values() for u in y}

if __name__ == '__main__':
    if sys.argv[1:] == ['check']: print({g: (len(y), sum(u['tch'] for u in y)) for g, y in load().items()})
    else: main()
