"""학생용 '깜짝 문제' — 활동지의 OX·빈칸 문제로 영상 중간 팝업 문제를 만듦(마지막 OX 퀴즈와 겹치지 않음).
문제마다 그 내용이 나온 영상 장면(sc)을 찾아 그 장면이 끝난 뒤(at)에 띄우고, 풀이도 그 장면으로 보여 줌.
python3 quiz.py 로 점검."""
import json, re
from pathlib import Path
WHY = json.loads((Path(__file__).resolve().parent / 'data/quiz_why.json').read_text('utf-8'))   # 영상·퀴즈에 까닭이 없는 틀린 말의 풀이(손으로 씀)
N = lambda t: re.sub(r'[^0-9A-Za-z가-힣]', '', t)
G = lambda t: {N(w)[i:i+2] for w in t.split() for i in range(max(1, len(N(w)) - 1)) if N(w)}
STOP = {'해요', '어요', '아요', '에요', '예요', '니다', '에서', '으로', '하고', '해도', '돼요', '있어', '않아', '하면', '우리', '까지', '부터', '니까', '이에', '이예', '들이', '에게', '때는', '수가', '것은'}
def near(t, vid, must=''):
    g = G(t) - STOP; best = (0, None)
    for i, v in enumerate(vid[2:], 2):
        if '?' in v['s'] or '생각해 보' in v['s']: continue      # 묻기만 하는 장면은 풀이가 되지 않음
        h = G(v['s']) - STOP; c = len(g & h) / max(1, len(g)) + (.6 if must and N(must) in N(v['s']) else 0)
        if c > best[0] + 1e-9: best = (c, i)
    return best
def make(L, grade, idx):
    vid = L['vid']; n = len(vid); seen = {N(x[0]) for x in L['play']['ox']}
    ox = [x[:2] for w in L['ws'] if w['k'] == 'ox' for x in w['items'] if N(x[0]) not in seen]
    O = [x[0] for x in ox if x[1] == '○']; X = [x[0] for x in ox if x[1] != '○']; q = []
    why = [(x[0] + ' ' + x[2], x[2]) for x in L['play']['ox']] + [(x[1] + ' ' + x[2], x[1] + ' — ' + x[2]) for x in L['play']['find']['spots']]
    def add(d, t, must='', need=.42):
        c, s = near(t, vid, must); d['sc'] = s if c >= need else None; d['_'] = s if c >= need else max(s or 0, n * 2 // 3); q.append(d)
        if d['sc'] is None:                      # 장면을 못 찾으면 퀴즈·찾기의 까닭 글로
            g = G(t) - STOP; b = max(((len(g & (G(a) - STOP)) / max(1, len(g)), w) for a, w in why), default=(0, ''))
            if t in WHY: d['w'] = WHY[t]
            elif b[0] >= .4: d['w'] = b[1]
    kinds = (['O', 'X'] if idx % 2 == 0 else ['X', 'O'])   # O: 맞는 말 고르기, X: 틀린 말 고르기
    for k in kinds:
        a, b = (O, X) if k == 'O' else (X, O)
        if len(a) >= 1 and len(b) >= 2 and len(O) + len(X) >= 4:
            add({'k': 'pick', 'q': '맞는 말을 하나 골라 보세요.' if k == 'O' else '틀린 말을 하나 골라 보세요.', 'ch': [a[0], b[0], b[1]], 'a': 0}, a[0])
            rest = [(t, '○') for t in O if t not in (a[0], b[0], b[1])] + [(t, '✕') for t in X if t not in (a[0], b[0], b[1])]
            t, y = rest[0]; add({'k': 'ox', 'q': t, 'a': y}, t); break
    else:
        for t, y in ([(O[0], '○')] if O else []) + ([(X[0], '✕')] if X else []): add({'k': 'ox', 'q': t, 'a': y}, t)
    bl = [w['text'] for w in L['ws'] if w['k'] == 'blank']; cand = []
    for t in bl:
        for m in re.finditer(r'\[([^\]]+)\]', t):
            a = m.group(1).strip(); f = re.sub(r'\[([^\]]+)\]', r'\1', t[:m.start()]) + '\x00' + re.sub(r'\[([^\]]+)\]', r'\1', t[m.end():]); full = f.replace('\x00', a)
            if N(a) in N(f): continue            # 답이 글 안에 또 나오면 뺌
            cand.append((N(a) in N(' '.join(v['s'] for v in vid)), 2 <= len(N(a)) <= 5, a, f, full))
    if cand:
        s, _, a, f, full = max(cand, key=lambda c: (c[0], c[1])); d = {'k': 'write', 'q': f, 'a': a}
        if grade <= 2 or not s: d['tile'] = 1        # 1·2학년과 영상에 나오지 않은 말은 글자판에서 골라 완성
        add(d, full, a)
    # 놓는 자리: 내용이 나온 뒤, 서로 한 장면 넘게 띄우고, 첫 두 장면에는 넣지 않음
    q.sort(key=lambda d: d['_']); last = 1
    for i, d in enumerate(q):
        d['at'] = min(max(d.pop('_'), last + (2 if i else 1)), n - 1 - 0 * i); last = d['at']
    for i in range(len(q) - 2, -1, -1):          # 끝에 몰리면 앞으로가 아니라 같은 자리에 이어서 냄
        q[i]['at'] = min(q[i]['at'], q[i + 1]['at'])
    F = L['play']['find']['spots']
    fq = None
    if len({N(x[2]) for x in F}) == len(F) >= 2:
        j = idx % len(F); fq = {'k': 'pick', 'q': f"‘{F[j][1]}’에 알맞은 설명을 골라 보세요.", 'ch': [F[j][2]] + [x[2] for i, x in enumerate(F) if i != j], 'a': 0, 'it': F[j][0]}
    return q, fq
if __name__ == '__main__':
    import merge, collections, random
    S = [s for s in merge.load(None)[0] if s['done']]; c = collections.Counter(); al = []
    for s in S:
        for i, L in enumerate(s['lessons']):
            q, f = make(L, s['grade'], i); c[tuple(x['k'] for x in q)] += 1; c['find ' + str(bool(f))] += 1; c['sc none'] += sum(x['sc'] is None for x in q); c['w'] += sum('w' in x for x in q); c['all'] += len(q); c['same place'] += len({x['at'] for x in q}) < len(q); c['tile'] += sum('tile' in x for x in q)
            c['ox ' + ''.join(x['a'] for x in q if x['k'] == 'ox')] += 1
            for x in q:
                assert x['sc'] is None or x['sc'] <= x['at'], (s, i); al.append((L['t'], len(L['vid']), x['at'], x['k'], x['q'].replace('\x00', '[' + str(x['a']) + ']') + ((' > ' + x['ch'][0]) if 'ch' in x else ''), L['vid'][x['sc']]['s'] if x['sc'] else '-'))
    print(c)
    for x in random.Random(5).sample(al, 45): print(*x, sep=' | ')
