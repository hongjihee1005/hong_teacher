"""탈출한 뒤 새 문제(more.txt) 읽기와 점검: 검산식으로 답을 다시 계산하고 보기가 셋인지, 방마다 넷인지 봄. 2D build.py와 3D escape3d/build.py가 함께 씀"""
import re, sys
from pathlib import Path
from decimal import Decimal as D
from fractions import Fraction as F
from math import gcd, lcm
from itertools import permutations
def load():
    O = {}; g = None
    for l in (Path(__file__).resolve().parent / 'more.txt').read_text(encoding='utf-8').splitlines():
        if l.startswith('## '): g = O[l[3:].strip()] = []
        elif l.startswith('@ '):
            x = [y.strip() for y in l[2:].split(' | ')]; assert len(x) == 6 and all(x), l; k, q, a, h, s, c = x; e = dict(k=k, q=q, h=h, s=s)
            if ';' in a: e['o'] = [y.strip() for y in a.split(';')]; assert len(set(e['o'])) == 3 and c == '-', l
            else:
                m = re.fullmatch(r'([\d.]+)(?: (.+))?', a); assert m, l; e['a'] = m[1]; e['u'] = m[2] or ''
                v = eval(c, dict(D=D, F=F, gcd=gcd, lcm=lcm, permutations=permutations)); assert F(str(v) if isinstance(v, (D, float)) else v) == F(m[1]), (l, v)
            g.append(e)
    for k, v in O.items(): assert len(v) == 4, (k, len(v))
    return O
if __name__ == '__main__': o = load(); print(len(o), '방', sum(map(len, o.values())), '문제 OK')
