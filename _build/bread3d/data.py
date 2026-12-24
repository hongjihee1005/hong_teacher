"""맞춤법 빵집 3D 자료: _build/dictation/data/g1~g6.txt(학년마다 350개)를 그대로 읽어 놀이 문제로 바꿈. 낱말·까닭을 고칠 때는 그 파일을 고치세요.
문제 갈래 k: L 빠진 글자 쿠키 · C 바르게 구운 빵 고르기 · F 잘못 구운 말 찾기 · S 식빵 자르기(띄어쓰기) · J 식빵 붙이기 · P 문장 부호 토핑
python3 -B data.py json → data.json(검사용) · python3 -B data.py list → 문제마다 보기를 늘어놓음(눈으로 볼 때)"""
import re, json, sys, random
from pathlib import Path
H = Path(__file__).resolve().parent; SRC = H.parent / 'dictation/data'; SEC = ['낱말', '어절', '문장', '문장 부호']
CH, JU, JO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ', ['', *'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ']
sp = lambda c: divmod(ord(c) - 44032, 588)[0:1] + divmod((ord(c) - 44032) % 588, 28); jn = lambda a, b, c: chr(44032 + a * 588 + b * 28 + c); isk = lambda c: '가' <= c <= '힣'
NV = {'ㅐ': 'ㅔㅏㅒ', 'ㅔ': 'ㅐㅓㅖ', 'ㅒ': 'ㅐㅖ', 'ㅖ': 'ㅔㅐㅕ', 'ㅏ': 'ㅑㅓㅘ', 'ㅑ': 'ㅏㅕ', 'ㅓ': 'ㅕㅏㅝ', 'ㅕ': 'ㅓㅑㅖ', 'ㅗ': 'ㅛㅜㅓ', 'ㅛ': 'ㅗㅠ', 'ㅜ': 'ㅠㅗㅡ', 'ㅠ': 'ㅜㅛ', 'ㅘ': 'ㅗㅏㅝ', 'ㅝ': 'ㅓㅜㅘ', 'ㅙ': 'ㅚㅞㅐ', 'ㅚ': 'ㅙㅞㅗ', 'ㅞ': 'ㅙㅚㅔ', 'ㅟ': 'ㅣㅜㅢ', 'ㅢ': 'ㅣㅡㅟ', 'ㅣ': 'ㅢㅟㅡ', 'ㅡ': 'ㅜㅓㅢ'}
NF = {'': 'ㅅㄴㅎ', 'ㄱ': 'ㅋㄲㄺ', 'ㄲ': 'ㄱㅋㄳ', 'ㄳ': 'ㄱㄲ', 'ㄴ': 'ㄶㄵㅇ', 'ㄵ': 'ㄴㄶ', 'ㄶ': 'ㄴㄵ', 'ㄷ': 'ㅅㅌㅈ', 'ㄹ': 'ㅀㄼㄺ', 'ㄺ': 'ㄱㄹㄼ', 'ㄻ': 'ㅁㄹㄼ', 'ㄼ': 'ㅂㄹㄺ', 'ㄽ': 'ㄹㅅ', 'ㄾ': 'ㄹㅌㅀ', 'ㄿ': 'ㅍㄹㅂ', 'ㅀ': 'ㄹㅎㄾ', 'ㅁ': 'ㄻㅂㄴ', 'ㅂ': 'ㅍㅄㄼ', 'ㅄ': 'ㅂㅅㅍ', 'ㅅ': 'ㅆㅈㄷ', 'ㅆ': 'ㅅㅈㄷ', 'ㅇ': 'ㄴㅁ', 'ㅈ': 'ㅊㅅㄷ', 'ㅊ': 'ㅈㅅㅌ', 'ㅋ': 'ㄱㄲ', 'ㅌ': 'ㄷㅅㅊ', 'ㅍ': 'ㅂㅄ', 'ㅎ': 'ㅅㄷㅌ'}
NC = {'ㄱ': 'ㄲㅋ', 'ㄲ': 'ㄱㅋ', 'ㄷ': 'ㄸㅌ', 'ㄸ': 'ㄷㅌ', 'ㅂ': 'ㅃㅍ', 'ㅃ': 'ㅂㅍ', 'ㅅ': 'ㅆㅈ', 'ㅆ': 'ㅅㅉ', 'ㅈ': 'ㅉㅊ', 'ㅉ': 'ㅈㅊ', 'ㅊ': 'ㅈㅉ', 'ㅋ': 'ㄲㄱ', 'ㅌ': 'ㄸㄷ', 'ㅍ': 'ㅃㅂ', 'ㅇ': 'ㄹㄴㅎ', 'ㄴ': 'ㄹㅇㄷ', 'ㄹ': 'ㄴㅇ', 'ㅁ': 'ㅂㄴ', 'ㅎ': 'ㅇㄱ'}
def near(r, w):
    """바른 글자 r과 헷갈리는 글자. 틀린 꼴 w가 달라진 자리(첫소리·가운뎃소리·받침)를 먼저 바꿈"""
    if not (isk(r) and isk(w)): return []
    a, b = sp(r), sp(w); o = []
    for q, base in ((a, r), (b, w)):
        if a[1] != b[1]: o += [jn(q[0], JU.index(v), q[2]) for v in NV[JU[q[1]]]]
        if a[2] != b[2]: o += [jn(q[0], q[1], JO.index(v)) for v in NF[JO[q[2]]]]
        if a[0] != b[0]: o += [jn(CH.index(v), q[1], q[2]) for v in NC.get(CH[q[0]], '')]
    o += [jn(a[0], JU.index(v), a[2]) for v in NV[JU[a[1]]]] + [jn(a[0], a[1], JO.index(v)) for v in NF[JO[a[2]]]]
    return [x for x in dict.fromkeys(o) if x not in (r, w)]
OKW = json.loads((H / 'okword.json').read_text(encoding='utf-8')) if (H / 'okword.json').exists() else {}   # 보기로 쓰면 다른 바른 말이 되는 글자(빼는 것)
MK = '.,?!…·~()“”‘’"\''; isM = lambda c: c in MK
MARK = {'.': '마침표', ',': '쉼표', '?': '물음표', '!': '느낌표', '~': '물결표', '·': '가운뎃점', '……': '줄임표', '()': '소괄호', '""': '큰따옴표', "''": '작은따옴표'}
def slots(t):
    """부호를 뺀 글자들과, 글자 사이마다 놓인 부호"""
    L, S = [], ['']
    for c in t:
        if isM(c): S[-1] += c
        elif c != ' ': L.append(c); S.append('')
    return ''.join(L), S
def trim(x, y):
    i = 0
    while i < min(len(x), len(y)) and x[i] == y[i]: i += 1
    j = 0
    while j < min(len(x), len(y)) - i and x[-1 - j] == y[-1 - j]: j += 1
    return i, x[i:len(x) - j], y[i:len(y) - j]
def punct(a, b, pt=''):
    la, sa = slots(a); lb, sb = slots(b)
    if la != lb: return None
    D = [(i, *trim(x, y)) for i, (x, y) in enumerate(zip(sa, sb)) if x != y]
    if len(D) == 1: r = D[0][2]; w = D[0][3]
    elif len(D) == 2 and D[0][2] + D[1][2] in ('()', '""', "''"): r = D[0][2] + D[1][2]; w = D[0][3] + D[1][3]
    else: return None
    if r not in MARK: return None
    ask = re.search(r'까|니\W|니$|나\W|가\W|어때|몇|무엇|무슨|뭐|왜|어디|언제|누가|누구|어떻|얼마|어느|래\W|냐', a)
    P = {'.': '?,', ',': '~?' if not re.search('부르|부를|대답|느낌|놀라|이름', pt) else ['~', '()'], '?': '.,' if ask else ',~', '!': ',~', '~': '?!', '·': '?!', '……': ',~', '()': ["''", '~'], '""': ["''", '()'], "''": ['""', '()']}[r]
    ch = [r, *P]; pos = []; n = -1; k = 0   # 글에서 부호 자리
    it = {(i, o + j) for i, o, x, _ in D for j in range(len(x))}; out = ''
    for c in a:
        if isM(c): out += ('◯' if (n + 1, k) in it and (n + 1, k - 1) not in it else '' if (n + 1, k) in it else c); k += 1
        else:
            out += c
            if c != ' ': n += 1; k = 0
    return dict(k='P', t=out, r=r, ch=ch[:3])
EX = {'바람': '나의 바람은 가족의 건강이다', '들르다': '집에 가는 길에 서점에 들르다', '냇가': '냇가에서 물놀이를 하다', '과자': '바삭바삭한 과자', '내일': '오늘이 지나면 내일', '대문': '집 앞의 커다란 대문', '새우': '바다에 사는 새우', '깃발': '바람에 펄럭이는 깃발', '이론': '과학자가 세운 이론', '개미': '줄지어 가는 개미', '빗길': '미끄러운 빗길', '숫자': '숫자 0부터 9까지', '얼음': '차가운 얼음', '수레': '짐을 싣는 수레', '집게': '빨래를 집는 집게', '되레': '잘못한 사람이 되레 큰소리치다', '찻집': '차를 마시는 찻집', '뒷짐': '뒷짐을 지고 걷다'}   # 소리나 꼴이 비슷한 다른 말이 있어 덧붙이는 보기 글
AUX = re.compile('주|줘|줬|보|봐|봤|있|버|놓|두|둬|뒀|가|갔|오|와|왔|나|났|대|싶|지|내|냈|드')   # 붙여 써도 되는 자리(보조 용언)일 수 있어 식빵 붙이기 보기에서 뺌
def conv(g, n, sec, a, pt, b, ex):
    ex = ex or (EX.get(a, '') if sec == 0 else '')
    d = dict(a=a, p=pt); wa, wb = a.split(), b.split(); na, nb = ''.join(wa), ''.join(wb)
    if ex: d['x'] = ex
    q = punct(a, b, pt)
    if q: return {**d, **q}
    if na == nb:
        ca = {i for i in _cut(wa)}; cb = {i for i in _cut(wb)}; m, e = sorted(ca - cb), sorted(cb - ca)
        if len(m) == 1 and not e:
            lo = max([0, *[c for c in cb if c < m[0]]]); hi = min([len(nb), *[c for c in cb if c > m[0]]])
            if hi - lo > 2: return dict(d, k='S', b=b, s=m[0], lo=lo, hi=hi)
        if len(e) == 1 and not m:
            cs = [0, *sorted(cb)]; G = [c for i, c in enumerate(cs[1:]) if c == e[0] or not AUX.match(wb[i + 1])]
            if len(G) > 1: return dict(d, k='J', b=b, s=e[0], g=G)
        return dict(d, k='C', b=b)
    if sec < 2:
        D = [i for i, (x, y) in enumerate(zip(a, b)) if x != y] if len(a) == len(b) else []
        if len(D) == 1 and n % 2 == 0 and isk(a[D[0]]) and isk(b[D[0]]):
            i = D[0]; ch = [x for x in near(a[i], b[i]) if x not in OKW.get(a, '')][:1]; return dict(d, k='L', i=i, ch=[a[i], b[i], *ch])
        return dict(d, k='C', b=b)
    D = [i for i, (x, y) in enumerate(zip(wa, wb)) if x != y] if len(wa) == len(wb) else []
    return dict(d, k='F', b=b, i=D[0]) if len(D) == 1 else dict(d, k='C', b=b)
def _cut(w):
    n = 0
    for x in w[:-1]: n += len(x); yield n
def load():
    R = []
    for g in range(1, 7):
        s = -1; I = []
        for l in (SRC / f'g{g}.txt').read_text(encoding='utf-8').splitlines():
            if l.startswith('# '): s = SEC.index(l[2:]) if l[2:] in SEC else s; continue
            if not l.strip() or l[0] == '#' or s < 0: continue
            p = [x.strip() for x in l.split('|')]; I.append(conv(g, len(I), s, p[0], p[1], p[2], p[3] if len(p) > 3 else ''))
        assert len(I) == 350, (g, len(I)); R.append(I)
    return R
def curl(t):
    o = {'"': 0, "'": 0}; r = ''
    for c in t:
        if c in o: r += {'"': '“”', "'": '‘’'}[c][o[c]]; o[c] ^= 1
        else: r += c
    return r
def why(p):   # 까닭 글: 작은따옴표로 묶은 말은 굵게
    p = p.replace("(' ')", '(‘ ’)').replace('(" ")', '(“ ”)').replace('()', '( )'); return re.sub(r"'([^']+)'", r'<b>\1</b>', p)
D = load(); RAW = [[q['a'] for q in I] for I in D]   # 녹음 이름은 따옴표를 바꾸기 전 글로 찾음
CU = {"''": '‘’', '""': '“”'}
for I in D:
    for q in I:
        q['p'] = why(q['p'])
        for k in ('a', 'b', 't'):
            if k in q: q[k] = curl(q[k])
        if q['k'] == 'P': q['r'] = CU.get(q['r'], q['r']); q['ch'] = [CU.get(c, c) for c in q['ch']]
MARK = {CU.get(k, k): v for k, v in MARK.items()}
if __name__ == '__main__':
    if sys.argv[1:] == ['json']: (H / 'data.json').write_text(json.dumps(D, ensure_ascii=False), encoding='utf-8')
    if sys.argv[1:] == ['list']:
        for g, I in enumerate(D, 1):
            for n, q in enumerate(I): print(g, n // 10 + 1, json.dumps(q, ensure_ascii=False))
