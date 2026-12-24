"""한자 마법 서당 자료 만들기: 한자 급수 자료(_build/hanja) + 조각 풀이(parts.txt·names.txt) + 외우는 이야기(memo.txt) → data.js 글
점검: 조각 획수 합 = 총획, 조각 이름 빠짐, 모든 글자가 한 번씩 수업에 나오는지"""
import sys, json, re, unicodedata as ud
from pathlib import Path
H = Path(__file__).resolve().parent; HJ = H.parent / 'hanja'; sys.path.insert(0, str(HJ))
import gen
from groups import GROUPS
from dueum import dueum
N = lambda s: ud.normalize('NFC', s); rows = lambda f: [N(l) for l in (H / f).read_text(encoding='utf-8').split('\n') if l and not l.startswith('#')]
CH = gen.CH; NL = 7; LV = [(l[0], l[1]) for l in gen.LEVELS[:NL]]; ST = {N(k): v for k, v in json.loads((HJ / 'data/strokes.json').read_text(encoding='utf-8')).items()}
MY = [c for c in CH if CH[c]['lv'] < NL]; hun = lambda c: (gen.clean(CH[c]['hun'][0][0][0]), CH[c]['hun'][0][1][0])
NAME = dict(r.split('|') for r in rows('names.txt')); MEMO = dict(r.split('|') for r in rows('memo.txt')); bad = []
def rng(t):
    o = []
    for x in t.split(','): a, _, b = x.partition('-'); o += range(int(a), int(b or a) + 1)
    return [i - 1 for i in o]
PART = {}
for r in rows('parts.txt'):
    c, *ps = r.split(' '); k = 0; L = []
    if c not in CH or c not in ST: bad.append(('글자 없음', c)); continue
    for p in ps:
        m = re.fullmatch(r'(.+?)(?:@([\d,-]+)|(\d+))', p); g = m[1]; ix = rng(m[2]) if m[2] else list(range(k, k + int(m[3]))); k += len(ix) if not m[2] else 0
        if g not in NAME and g not in MY: bad.append(('이름 없음', g, c))
        L.append((g, ix))
    if sorted(i for _, ix in L for i in ix) != list(range(CH[c]['st'])): bad.append(('획수', c, CH[c]['st'], [(g, len(ix)) for g, ix in L]))
    PART[c] = L
def nm(g): return NAME[g] if g in NAME else ' '.join(hun(g))
for c in MEMO:
    if c not in MY: bad.append(('이야기 글자', c))
def order(i):
    mine = [c for c in MY if CH[c]['lv'] == i]; g = GROUPS.get(LV[i][1])
    if g: L = [c for _, s in g for c in N(s)]
    else:
        rk = {}
        for c in mine: rk.setdefault(CH[c]['rad'], []).append(c)
        L = [c for r in sorted(rk, key=lambda r: -len(rk[r])) for c in rk[r]]
    if sorted(L) != sorted(mine): bad.append(('차례', LV[i][1], set(mine) ^ set(L)))
    return L
NOC = set('死戰兵敗亡罪凶惡病軍災爭'); NOW = set('''中共 共和國 北韓 南韓 南北韓 大統領 失業 言論 任期 市長 告白 毒 不法 失效 不良 事件 事故'''.split()); USE = {}
MYW = {}
for r in rows('words.txt'):
    c, L = r.split('|'); MYW[c] = [[re.sub('[가-힣]', '', w), re.sub('[^가-힣]', '', w)] for w in L.split(' ')]
    for w, r2 in MYW[c]:
        if c not in w or len(w) != len(r2): bad.append(('낱말', c, w, r2))
        for i, x in enumerate(w):
            if x not in CH or r2[i] not in gen.sounds(x): bad.append(('낱말 소리', w, r2, x))
def words(c, n=2):
    if c in MYW: return MYW[c]
    lv = CH[c]['lv']; L = [w for w in gen.WORDS if c in w[0] and len(w[0]) in (2, 3) and len(set(w[0])) == len(w[0]) and w[3] < NL and w[0] not in NOW and (c in NOC or not set(w[0]) & NOC)]
    L.sort(key=lambda w: (max(w[3] - lv, 0), len(w[0]) != 2, -w[2])); return [[w[0], w[1]] for w in L[:n]]
D = []
for i, (lid, name) in enumerate(LV):
    cs = order(i); D.append(dict(id=lid, name=name, ch=[dict(c=c, h=hun(c)[0], s=hun(c)[1], r=CH[c]['rad'], n=CH[c]['st'], **({'st': ST[c]} if c in ST else {}), **({'p': [[g, ix] for g, ix in PART[c]]} if c in PART else {}), **({'m': MEMO[c]} if c in MEMO else {}), w=[[w, r] + ([1] if w[0] == c and dueum(hun(c)[1]) == r[0] != hun(c)[1] else []) for w, r in words(c)], **({'x': [gen.clean(a[0]) + ' ' + b for a, S in CH[c]['hun'] for b in S if gen.clean(a[0]) + ' ' + b != ' '.join(hun(c))]} if len(CH[c]['hun']) > 1 or len(CH[c]['hun'][0][1]) > 1 else {})) for c in cs]))
P = {g: nm(g) for L in PART.values() for g, _ in L}
if __name__ == '__main__':
    print('글자', sum(len(d['ch']) for d in D), '조각', len(PART), '이야기', len(MEMO), '획순', sum('st' in c for d in D for c in d['ch']), '낱말 없음', ''.join(c['c'] for d in D for c in d['ch'] if not c['w'])); print('조각 없고 획순도 없음', ''.join(c['c'] for d in D for c in d['ch'] if 'st' not in c)); print('문제', bad); print('안 쓴 이름', [g for g in NAME if g not in P])
    if sys.argv[1:] == ['w']: print('\n'.join(d['name'] + ' ' + ' '.join(c['c'] + ':' + ','.join(''.join(w) for w in c['w']) for c in d['ch']) for d in D))
    (H / 'data.json').write_text(json.dumps(dict(L=D, P=P), ensure_ascii=False), encoding='utf-8') if sys.argv[1:] == ['json'] else 0
