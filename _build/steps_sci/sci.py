"""차근차근 과학 대본이 함께 쓰는 도우미: 그림판 모으기(mk)와 자주 쓰는 장면 꼴(V·V2·OX·C2·CT)"""
import json, re
from kit import *
from map4 import END, GO2, GO3, first
def mk(img, *js, src=None):
    """draw.js + 힘과 빠르기 그림판의 공용 도우미(FIT·SHD·FPIC·WOOD·TG·QB·XV.f·XV.ph·표·막대) + 묶음 그림판"""
    def draw(base, H):
        from PIL import Image
        D = src or H; z = {f.stem[:-2]: Image.open(f).size for f in sorted((H / f'img/{img}').glob('*_i.webp'))}; f = (D / 'draw_force.js').read_text(encoding='utf-8'); a = f[:f.index('/* 밀기·당기기')]; i = f.index('/* 가로 막대 견주기 */'); b = f[i:f.index('/* 달리기 길')]; j = f.index('/* 표: head'); c = f[j:f.index('/* 멈추는 거리')]
        return base + (a + b + c).replace('/*@FSZ@*/{}', json.dumps(z)).replace('img/force/', f'img/{img}/') + ''.join((D / x).read_text(encoding='utf-8') for x in js)
    return draw
W6 = [.6, .4]
def rt(v, a, z, pre): return [[v], ([note(pre, 'w', 50)] if pre else []) + [eq(*(a if isinstance(a, list) else [[A(a)]]), z=z)]]
def V(n, v, a, ask, why, sec=7, z=92, w=None, pre=None): return sc(3, rt(v, a, z, pre), *(ask if isinstance(ask, (list, tuple)) else [ask]), sec, S(why, 1), w=w or W6, num=n)
def V2(v, a, ask, *ls, sec=7, z=92, w=None, pre=None, go=0): return sc(2, rt(v, a, z, pre), *([GO2] if go else []), *(ask if isinstance(ask, (list, tuple)) else [ask]), sec, *ls, w=w or W6)
def OX(n, v, t, a, why, ask='이 말은 맞을까요, 틀릴까요?'):
    xs = cards([it('txt:맞아요', **({'hl': 1} if a == 1 else {})), it('txt:틀려요', **({'hl': 1} if a == 2 else {}))], no='1', cw=300, ch=130, z=56)
    return sc(3, [[v], [note(t, 'b', 46), xs, eq([A(f'{a}번')], z=76)]] if v else [[note(t, 'b', 58), xs, eq([A(f'{a}번')], z=84)]], ask, 8, S(why, 1), num=n, **({'w': [.5, .5]} if v else {}))
def C2(items, ans, ask, *ls, sec=7, go=0, **o):
    xs = [it(*x) if isinstance(x, tuple) else it(x) for x in items]; xs[ans - 1]['hl'] = 1
    return sc(2, [[cards(xs, no='1', **o), eq([A(f'{ans}번')], z=84)]], *([GO2] if go else []), *(ask if isinstance(ask, (list, tuple)) else [ask]), sec, *ls)
def CT(n, items, a, ask, why, sec=7, z=96, pre=None, **o):
    """그림 카드를 보고 낱말로 답하기"""
    return sc(3, [[cards([it(*x) if isinstance(x, tuple) else it(x) for x in items], **o)] + ([note(pre, 'w', 54)] if pre else []) + [eq(*(a if isinstance(a, list) else [[A(a)]]), z=z)]], *(ask if isinstance(ask, (list, tuple)) else [ask]), sec, S(why, 1), num=n)
def SEQ(n, items, order, ask, why, sec=10, **o):
    """차례대로 번호 말하기"""
    return sc(3, [[cards([it(*x) for x in items], no='1', **o), eq([A(' → '.join(f'{i}번' for i in order))], z=84)]], ask, sec, S(why, 1), num=n)
CW3 = dict(cw=390, ch=290, nz=50); CW2 = dict(cw=460, ch=330, nz=54); CW4 = dict(cw=310, ch=270, nz=46, gp=26)
