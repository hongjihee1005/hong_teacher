"""차근차근 민주주의 대본이 함께 쓰는 도우미"""
from econkit import *
B5 = dict(cw=262, ch=250, nz=38, gp=16); P1_ = dict(w=880, h=630)
_C2 = C2
def C2(items, ans, ask, *ls, **o):
    """글 보기는 글 길이에 맞춰 크기를 줄임"""
    if all(x[0].startswith('txt:') for x in items):
        m = max(sum(1 if c >= '가' else .5 for c in x[0][4:]) for x in items); o['z'] = min(o.get('z', 60), int((o.get('cw', 900) - 170) / m))
    return _C2(items, ans, ask, *ls, **o)
def two(rows, k0=1, c=(300, 830), z=54, head=None):
    """이름과 뜻을 나란히"""
    return tab([[dict(t=a, k=k0 + i), dict(t=b, k=k0 + i)] for i, (a, b) in enumerate(rows)], head=head, cw=list(c), z=z)
