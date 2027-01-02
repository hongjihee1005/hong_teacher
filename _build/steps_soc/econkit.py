"""차근차근 경제 대본이 함께 쓰는 도우미"""
from matter import PH2, PH2q, cyc, pic, ph, lb, ar, tab, Q, TX, sc, title, S, cards, it, note, eq, A
from sci import *
PC = lambda o, **q: pic(o, w=q.pop('w', 560), h=q.pop('h', 480), m=q.pop('m', 30), **q)
B2 = dict(cw=480, ch=390, nz=50); B3 = dict(cw=400, ch=330, nz=48); B4 = dict(cw=310, ch=290, nz=44, gp=26)
T1 = dict(cw=900, ch=140, per=1, z=60)
def swap(a, b, *r, **o):
    """주고받기: 줄은 (글, 1 오른쪽|-1 왼쪽, 차례[, 1이면 물음표])"""
    f = lambda q: dict(o=q[0], n=q[1], **({'k': q[2]} if len(q) > 2 else {}))
    return dict(t='swap', a=f(a), b=f(b), r=[dict(t=x[0], d=x[1], **({'k': x[2]} if x[2] else {}), **({'q': 1} if len(x) > 3 else {})) for x in r], **o)
_CH, _n = CH, [0]
def CH(n, items, ans, ask, why, sec=7, **o):
    """글 보기 둘이면 정답 자리를 번갈아 놓고(1번에 몰리지 않게), 긴 글은 번호와 겹치지 않게 줄임"""
    if all(x[0].startswith('txt:') for x in items):
        if len(items) == 2 and ans == 1:
            _n[0] += 1
            if _n[0] % 2 == 0: assert why.count('1번') == 1, why; items = items[::-1]; ans = 2; why = why.replace('1번', '2번')
        m = max(sum(1 if c >= '가' else .5 for c in x[0][4:]) for x in items); o['z'] = min(o.get('z', 60), int((o.get('cw', 900) - 170) / m))
    return _CH(n, items, ans, ask, why, sec, **o)
