"""차근차근 지도 대본에서 함께 쓰는 도우미. 방위와 거리의 답은 지도에서 셈해 넣음(손으로 적지 않음)"""
def S(t, k=None): return dict(st=1, t=t, k=k)
def sc(stage, c, *ls, **o): return dict(stage=stage, c=c, lines=ls, **o)
def title(stage, t, *ls): return dict(stage=stage, title=t, lines=ls)
eq = lambda *rows, z=92, **o: dict(t='eq', rows=[list(r) for r in rows], z=z, align=False, **o)
A = lambda a, k=1, **o: dict(a=a, k=k, box=True, **o)
W = lambda a, k: dict(a=a, k=k)
note = lambda s, c='y', z=52, **o: dict(t='note', s=s, c=c, z=z, **o)
T1 = [['박물관', '경찰서', '아파트'], ['기차역', '학교', '병원'], ['우리 집', '공원', '방송국']]
X1 = [['', '경찰서', ''], ['기차역', '학교', '병원'], ['', '공원', '']]
X2 = [['', '우리 집', ''], ['학교', '시청', '기차역'], ['', '병원', '']]
def town(g=T1, comp=1, **o): return dict(t='town', g=g, comp=comp, **o)
H = lambda i, j, k=None, c='coral', **o: dict(at=[i, j], c=c, **({'k': k} if k else {}), **o)
AR = lambda f, t, k=None: dict(f=f, t=t, **({'k': k} if k else {}))
WW = [.57, .43]
def q(n, c1, c2, ask, ans, sec=6): return sc(3, [[c1], c2], ask, sec, S(ans, 1), w=WW, num=n)

def jo(w, a, b):
    """받침에 맞는 조사: jo('학교','은','는')"""
    c = ord(w[-1]) - 0xAC00; t = c % 28 if 0 <= c < 11172 else (w[-1] in '013678')
    return w + (b if not t or (a == '으로' and t == 8) else a)
NM = dict(n='북쪽', e='동쪽', s='남쪽', w='서쪽'); UP = ['위쪽', '오른쪽', '아래쪽', '왼쪽']; O4 = 'nesw'
def at(g, n): return next([i, r.index(n)] for i, r in enumerate(g) if n in r)
def rel(g, base, tgt, up='n'):
    """기준에서 본 방위(글)와 화면에서의 쪽"""
    (i, j), (p, q_) = at(g, base), at(g, tgt); assert (i == p) != (j == q_), (base, tgt)
    k = (0 if p < i else 2) if j == q_ else (1 if q_ > j else 3); return NM[O4[(k + O4.index(up)) % 4]], UP[k]
def tw_(g, base, tgt, up='n', comp=1, **o): return town(g, comp, up=up, hl=[H(*at(g, base), None, 'blue'), H(*at(g, tgt), 1)], ar=[AR(at(g, base), at(g, tgt), 1)], **o)
def QD(n, g, base, tgt, up='n', comp=1, sec=7):
    """어느 쪽에 있을까요?"""
    d, k = rel(g, base, tgt, up); return q(n, tw_(g, base, tgt, up, comp), [eq([jo(tgt, '은', '는')], [base + '의 ', A(d)])], f"{jo(tgt, '은', '는')} {base}의 어느 쪽에 있을까요?", f"방위표에서 {jo(k, '은', '는')} {d}이니까 {d}입니다." if comp else f"방위표가 없으면 위쪽이 북쪽이니까, {jo(k, '은', '는')} {d}입니다.", sec)
def QN(n, g, base, tgt, up='n', sec=7):
    """무엇이 있을까요?"""
    d, k = rel(g, base, tgt, up); return q(n, tw_(g, base, tgt, up), [eq([f'{base}의 {d}에는'], [A(tgt)], z=82)], f"{base}의 {d}에는 무엇이 있을까요?", f"{d}은 {k}이니까 {tgt}입니다.", sec)
cards = lambda items, **o: dict(t='cards', items=items, **o)
def it(v, n=None, **o): return dict(v=v, **({'n': n} if n else {}), **o)
def CH(n, items, ans, ask, why, sec=7, no='1', **o):
    """번호 고르기: ans = 1부터"""
    xs = [it(*x) if isinstance(x, tuple) else it(x) for x in items]; xs[ans - 1]['hl'] = 1; L = '가나다라'[ans - 1] if no == '가' else f'{ans}번'
    s = [[[cards(xs, no=no, **o), eq([A(L)], z=88)]], ask, sec, S(why, 1)]; return sc(3, s[0], *s[1:], num=n)
def QT(n, left, rows, ask, why, sec=7, z=84, w=None): return sc(3, [[left], rows if isinstance(rows[0], dict) else [eq(*rows, z=z)]], ask, sec, S(why, 1), w=w or WW, num=n)
