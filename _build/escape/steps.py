"""단계별 풀이(steps.txt) 읽기와 점검: 모든 자물쇠에 있는지, 마지막 단계에 답이 있는지, 글 속의 셈이 맞는지"""
import re
from pathlib import Path
from fractions import Fraction as F
H = Path(__file__).resolve().parent
KIND = {'arr', 'grp', 'bar', 'len', 'clk', 'line', 'col', 'ten', 'seq', 'ang', 'poly', 'shp', 'tbl', 'path'}
def raw():
    O = {}; g = None
    for l in (H / 'steps.txt').read_text(encoding='utf-8').splitlines():
        if l.startswith('## '): g = O[l[3:].strip()] = {}
        elif l.startswith('@ '):
            x = [y.strip() for y in l[2:].split(' | ')]; assert x[0] not in g and len(x) >= 3, l; g[x[0]] = [cut(y, l) for y in x[1:]]
    return O
def cut(y, l):
    m = re.fullmatch(r'(.*?)(?: ?\{(.+)\})?', y); f = m[2]
    assert '{' not in m[1] and (not f or f.split()[0] in KIND), l; return [m[1].strip(), f] if f else [m[1].strip()]
N = r'\d+(?:\.\d+)?(?:/\d+)?'; E = rf'\(?{N}(?:\)? [-+−×÷] \(?{N}\)?)*'
def calc(s): return eval(re.sub(N, lambda m: "(" + "/".join(f"F('{a}')" for a in m[0].split('/')) + ")", s).replace('×', '*').replace('÷', '/').replace('−', '-'), {'F': F})
def sums(t):
    """'가 + 나 = 다' 꼴의 셈을 모두 다시 계산. 나머지가 있는 나눗셈은 몫과 나머지로, %·'1과 1/5'가 붙은 끝은 빼고"""
    bad = []
    for m in re.finditer(r'(\d+) ÷ (\d+) = (\d+) … (\d+)', t):
        a, b, q, r = map(int, m.groups())
        if divmod(a, b) != (q, r): bad.append(m[0])
    for m in re.finditer(rf'(?<![\d.과÷×−+] )(?<![\d./(])(?:{E})(?: = {E})+', t):
        p = m[0].split(' = '); z = t[m.end():m.end() + 3]
        if re.match(r'%|…| …|\.\.\.|과 \d', z): p.pop()
        if len(p) < 2 or p[-1].count('(') != p[-1].count(')'): continue
        try:
            if len({calc(x) for x in p}) > 1: bad.append(m[0])
        except SyntaxError: bad.append('못 읽음 ' + m[0])
    return bad
WAY = [('위', '↑'), ('오른', '→'), ('아래', '↓'), ('왼', '←')]
def auto(L):
    P = [(next(s for k, s in WAY if a.startswith(k)), int(n)) for a, n in re.findall(r'(위|오른|아래|왼)[가-힣]* (\d+)칸', L.get('sol', ''))] or [(c, 1) for c in L['code']]
    assert [p[0] for p in P] == list(L['code']), ('길과 답이 다름', L)
    return [['그림의 길을 처음부터 따라가며 꺾이는 곳마다 번호를 붙여요.', 'path ' + ' '.join(f'{a}{n}' for a, n in P)], ['같은 쪽으로 여러 칸을 가도 방향이 바뀌지 않으면 한 번만 눌러요.'], ['누를 차례는 ' + ' '.join(L['code']) + '예요.']]
def attach(rid, objs):
    """방의 자물쇠마다 L['st']를 넣음"""
    S = dict(raw()[rid]); B = []
    for o in objs:
        L = o.get('lock')
        if not L: continue
        st = S.pop(o['id'], None) or (auto(L) if L['t'] == 'dir' else None)
        if not st: B.append(f'{rid}/{o["id"]} 풀이 없음'); continue
        T = ' '.join(x[0] for x in st); e = st[-1][0]
        if L['t'] == 'num': ok = str(L['code']) in re.sub(r'(?<=\d),(?=\d)', '', e)
        else: ok = re.search('.*?'.join(map(re.escape, L['code'])), e)
        if not ok: B.append(f'{rid}/{o["id"]} 마지막 단계에 답 {L["code"]} 없음: {e}')
        B += [f'{rid}/{o["id"]} 셈 {b}' for b in sums(T)]
        L['st'] = st
    B += [f'{rid}/{k} 그런 자물쇠 없음' for k in S]; assert not B, '\n'.join(B)
def attach2d(rid, objs):
    """2D판은 답이 3D판과 같은 자물쇠에만(다른 것은 예전 한 줄 풀이)"""
    import sys, importlib.util
    if str(H.parent / 'escape3d') not in sys.path: sys.path.append(str(H.parent / 'escape3d'))
    sp = importlib.util.spec_from_file_location('r3', H.parent / 'escape3d/rooms' / (rid + '.py')); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    ob = [o for s in m.R['scenes'] for o in s['objs']]; attach(rid, ob); D = {o['id']: o['lock'] for o in ob if 'lock' in o}; n = 0
    for o in objs:
        a, b = o.get('lock'), D.get(o['id'])
        if a and b and a['code'] == b['code']: a['st'] = b['st']; n += 1
    return n
if __name__ == '__main__':
    import sys, importlib.util; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'escape3d')]; n = 0
    for r in raw():
        sp = importlib.util.spec_from_file_location('r', H.parent / 'escape3d/rooms' / (r + '.py')); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); ob = [o for s in m.R['scenes'] for o in s['objs']]
        try: attach(r, ob); n += sum('lock' in o for o in ob)
        except AssertionError as e: print(e)
    import more
    for r, q in more.load().items():
        for x in q:
            for b in sums(x['s']): print('새 문제', r, b)
    print('자물쇠', n)
