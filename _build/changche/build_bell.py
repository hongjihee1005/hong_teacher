"""골든벨 project/changche/bell.html + bell/<학년>.json — 차시마다 있는 상황·OX·빈칸 문제를 모아 반 전체가 TV로 푸는 놀이.
원본 bell/(page.html·bell.css·bell.js), 문제는 plus·new 자료에서 저절로. python3 build_bell.py check 로 점검."""
import json, re, sys
from pathlib import Path
import build_play, merge, quiz
H = Path(__file__).resolve().parent; OUT = H.parent.parent / 'project' / 'changche'
rd = lambda p: (H / p).read_text('utf-8'); N = quiz.N
# 반 전체가 겨루는 놀이에 맞지 않는 내용(생명존중, 성폭력·가정폭력·아동학대)은 차시째 빼고, 다른 차시에 섞인 문제도 뺌
OFF = re.compile(r'성폭력|가정폭력|아동학대|학대|자살|죽고|몸을 만|내 몸은|내 몸, |몸 소중|나를 지키고 도움|우리만의 비밀|때려요|때렸|맞았어요|멍이|집에서 폭력|집은 폭력|음란')

def ques(L, g, i):
    P, V, q = L['play'], L['vid'], []; seen = set()
    sc = lambda t, must='': (lambda c: V[c[1]]['art'] if c[1] is not None and c[0] >= .5 else '')(quiz.near(t, V, must))
    for s in P['story']:
        ch = [[c[0], c[1], c[2], c[3] if len(c) > 3 else ''] for c in s['ch']]
        q.append({'k': 's', 'q': s['q'], 'art': s['art'], 'ch': ch})
    for t, a, w in P['ox']:
        seen.add(N(t)); q.append({'k': 'o', 'q': t, 'a': int(a == '○'), 'w': w, 'art': sc(t + ' ' + w)})
    for d in quiz.make(L, g, i)[0]:
        w = d.get('w') or (V[d['sc']]['s'] if d.get('sc') is not None else ''); art = V[d['sc']]['art'] if d.get('sc') is not None else ''
        if not w: continue
        if d['k'] == 'write': q.append({'k': 'w', 'q': d['q'].replace('\x00', '□'), 'a': d['a'], 'w': w, 'art': art})
        elif d['k'] == 'pick': q.append({'k': 'p', 'q': d['q'], 'ch': [[c, int(j == d['a']), '', ''] for j, c in enumerate(d['ch'])], 'w': w, 'art': art})
        elif N(d['q']) not in seen: q.append({'k': 'o', 'q': d['q'], 'a': int(d['a'] == '○'), 'w': w, 'art': art})
    return q

def load(sets=None):
    G, err = {}, []
    for s in sets or merge.load()[0]:
        if not s['done'] or s['sub'].startswith('생명존중'): continue
        g = int(s['grade']); D = G.setdefault(g, [])
        L = []
        for i, l in enumerate(s['lessons']):
            if OFF.search(l['t'] + l['g']): L.append([l['t'], []]); continue
            q = [x for x in ques(l, g, i) if not OFF.search(json.dumps(x, ensure_ascii=False))]; w = f"{merge.SID(s)} {i + 1}차시"
            for x in q:
                if x['k'] in 'sp' and (sum(c[1] for c in x['ch']) != 1 or not 2 <= len(x['ch']) <= 4 or len({N(c[0]) for c in x['ch']}) != len(x['ch'])): err.append(f'{w}: 보기 {x["q"]}')
                if x['k'] == 'w' and (x['q'].count('□') != 1 or N(x['a']) in N(x['q'])): err.append(f'{w}: 빈칸 {x["q"]}')
                if x['k'] == 'o' and not x['w']: err.append(f'{w}: 까닭 없음 {x["q"]}')
            if len(q) < 4: err.append(f'{w}: 문제 {len(q)}개')
            L.append([l['t'], q])
        D.append({'id': s['id'], 'sub': {'생명존중 및 자살예방': '생명존중교육'}.get(s['sub'], s['sub']), 'area': s['area'], 'l': L})
    if err: raise SystemExit('\n'.join('[문제] 골든벨 ' + e for e in err))
    return G

def main(sets=None):
    G = load(sets); (OUT / 'bell').mkdir(exist_ok=True); js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    for g, D in G.items(): (OUT / 'bell' / f'{g}.json').write_text(js(D), 'utf-8')
    I = {g: [{'id': s['id'], 'sub': s['sub'], 'area': s['area'], 'l': [l[0] if l[1] else '' for l in s['l']]} for s in D] for g, D in G.items()}
    h = rd('bell/page.html')
    for k, v in (('FONT', build_play.TF[0]), ('CSS', rd('bell/bell.css')), ('ART', '\n'.join(rd('art/' + f) for f in ('core.js', 'bg.js', 'props.js', 'props2.js', 'look.js')).replace('</script', '<\\/script')), ('INDEX', js(I)), ('LOGO', build_play.logo_js()), ('JS', rd('bell/bell.js'))):
        assert h.count('{' + k + '}') == 1, k; h = h.replace('{' + k + '}', v)
    (OUT / 'bell.html').write_text(h, 'utf-8'); print('골든벨 bell.html — 문제', sum(len(l[1]) for D in G.values() for s in D for l in s['l']), '개')

if __name__ == '__main__':
    if sys.argv[1:] == ['check']:
        import collections
        G = load(); [print(g, dict(collections.Counter(x['k'] for s in D for l in s['l'] for x in l[1])), max(len(x['q']) for s in D for l in s['l'] for x in l[1]), len(json.dumps(D, ensure_ascii=False).encode())) for g, D in G.items()]
        T = [x for D in G.values() for s in D for l in s['l'] for x in l[1]]; print(collections.Counter(x['a'] for x in T if x['k'] == 'o'), max(len(c[0]) for x in T for c in x.get('ch', [])), max(len(x.get('w', '')) for x in T), max(len(c[2]) for x in T for c in x.get('ch', [])))
        for x in sorted(T, key=lambda x: -len(x['q']))[:3]: print(x['q'])
        import random
        for x in random.Random(3).sample([x for x in T if x['k'] in 'wp'], 24): print(x['k'], x['q'], x.get('a') or [c[0] for c in x['ch'] if c[1]], '|', x['w'])
    else: main()
