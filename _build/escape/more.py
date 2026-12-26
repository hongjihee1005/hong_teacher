"""탈출한 뒤 새 문제(more.txt) 읽기와 점검: 검산식으로 답을 다시 계산하고 보기가 셋인지, 방마다 여덟인지 봄. 2D build.py와 3D escape3d/build.py가 함께 씀"""
import re, sys
from pathlib import Path
from decimal import Decimal as D
from fractions import Fraction as F
from math import gcd, lcm
from itertools import permutations
def load():
    O = {}; g = None
    for l in (Path(__file__).resolve().parent / 'more.txt').read_text(encoding='utf-8').splitlines():
        if l.startswith('## '): g = O.setdefault(l[3:].strip(), [])
        elif l.startswith('@ '):
            x = [y.strip() for y in l[2:].split(' | ')]; assert len(x) == 6 and all(x), l; k, q, a, h, s, c = x; e = dict(k=k, q=q, h=h, s=s)
            if ';' in a: e['o'] = [y.strip() for y in a.split(';')]; assert len(set(e['o'])) == 3 and c == '-', l
            else:
                m = re.fullmatch(r'([\d.]+)(?: (.+))?', a); assert m, l; e['a'] = m[1]; e['u'] = m[2] or ''
                v = eval(c, dict(D=D, F=F, gcd=gcd, lcm=lcm, permutations=permutations)); assert F(str(v) if isinstance(v, (D, float)) else v) == F(m[1]), (l, v)
            g.append(e)
    for k, v in O.items(): assert len(v) == 8 and len({e['q'] for e in v}) == 8, (k, len(v))
    for k, v in O.items():
        for i, e in enumerate(v): e['id'] = f'{k}-{i}'
    return O
def pool(rid, ids):
    """같은 학년 다른 방의 문제(자물쇠 이름은 뺌)"""
    O = load(); return [{a: b for a, b in e.items() if a != 'k'} for r in ids if r != rid for e in O[r]]
def mates(rid):
    """같은 학년 방들(역사 방은 따로)"""
    G = {}
    for r in load():
        f = Path(__file__).resolve().parent / ('rooms_' + r.replace('-', '_') + '.py')
        if r == 'history': G[r] = 0; continue
        G[r] = re.search(r"추천 (\d)학년", (f if f.exists() else f.parent / 'rooms.py').read_text(encoding='utf-8'))[1]
    return [r for r in G if G[r] == G[rid]]
if __name__ == '__main__': o = load(); print(len(o), '방', sum(map(len, o.values())), '문제 OK')
