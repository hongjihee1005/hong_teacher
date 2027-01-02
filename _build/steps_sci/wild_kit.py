"""차근차근 동물과 식물 대본이 함께 쓰는 도우미"""
from sci import *
from bio import cyc
from matter import pic, ph, lb, ar, tab
B2 = dict(cw=470, ch=350, nz=52); B3 = dict(cw=395, ch=300, nz=48); B4 = dict(cw=305, ch=250, nz=44, gp=26); B6 = dict(cw=330, ch=215, nz=42, gp=26, per=3); T2 = dict(cw=900, ch=140, per=1, z=60)
def P1(o, *lab, **q): return pic(o, w=q.pop('w', 620), h=q.pop('h', 500), m=q.pop('m', 30), lab=list(lab), **q)
def im(t, o, **k): return dict(t=t, im=o, **k)
def YN(q, y, n, k=(1, 2), z=50, cw=430, h=('그렇다', '그렇지 않다')):
    """분류 기준과 두 무리 표"""
    m = max(len(y), len(n)); g = lambda r, i, kk: im(*r[i], **({'k': kk} if kk else {})) if i < len(r) else ''
    return [note(q, 'y', 56)] * bool(q) + [tab([[g(y, i, k[0]), g(n, i, k[1])] for i in range(m)], head=list(h), cw=[cw, cw], z=z)]
f = lambda x, k=None, **o: it('f:' + x[1], x[0], **({'k': k} if k else {}), **o)
LN = lambda t, s, y, x2, y2, k=None, **o: dict(t=t, s=s, y=y, to=[x2, y2], **({'k': k} if k else {}), **o)   # 양옆 이름표와 이어 주는 선
c_ = lambda *xs: [('f:' + x[1], x[0]) for x in xs]
