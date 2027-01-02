"""차근차근 분수의 계산 대본이 함께 쓰는 도우미. 답과 풀이는 모두 여기서 분수로 셈해 넣음(손으로 적지 않음).
수는 글로 씀: '3/4' · '2_1/3'(대분수) · '5'. 식은 E('3/4 + 1_1/2 = [2_1/4]@2') — 띄어쓰기로 나누고 [ ]는 답 상자, @2는 둘째 말에 나타남, 줄 앞 '@1| '은 그 줄 모두. * = ×, : = ÷, ~ = 빈칸, 분수 안의 * 도 ×"""
import re
from fractions import Fraction as Q
from math import gcd
from kit import *
from map4 import END, GO2, GO3, first
_jo = jo
def jo(w, a, b): return w + b if a == '으로' and str(w)[-1] in '178' else _jo(w, a, b)   # 일·칠·팔은 ㄹ받침이라 '로'
lcm = lambda a, b: a * b // gcd(a, b)
def sp(s):
    m = re.fullmatch(r'(?:(\d+)_)?(\d+)/(\d+)', s)
    return (int(m[1]) if m[1] else None, int(m[2]), int(m[3])) if m else (int(s), 0, 1)
def val(s): w, n, d = sp(s); return Q(w or 0) + Q(n, d)
def mx(q):
    """가장 간단한 꼴(대분수·기약분수)"""
    q = Q(q); w, n = divmod(q.numerator, q.denominator); return str(w) if not n else (f'{w}_' if w else '') + f'{n}/{q.denominator}'
def im(s): w, n, d = sp(s); return f'{(w or 0) * d + n}/{d}'
def rd(s):
    """읽는 글"""
    if s.isdigit(): return s
    w, n, d = sp(s); return (jo(str(w), '과', '와') + ' ' if w is not None else '') + f'{d}분의 {n}'
def jr(s, a, b): return jo(rd(s), a, b)
def tok(t, k0):
    m = re.fullmatch(r'(.*?)(?:@(\d))?', t); t, k = m[1], int(m[2]) if m[2] else k0; o = {'k': k} if k else {}
    if t[:1] == '[' and t[-1:] == ']': t = t[1:-1]; o['box'] = True
    t = t.replace('~', ' ')
    if t in ('(<)', '(>)', '(=)'): return dict(a=t[1], box='o', **o)
    if t in '+-*:=>': return dict(a={'*': ' × ', ':': ' ÷ '}.get(t, f' {t} '), **o)
    m = re.fullmatch(r'(?:(\d+|□)_)?([\d*:□㉠]+)/([\d*:□㉠]+)', t)
    if m: x = lambda v: int(v) if v.isdigit() else v.replace('*', ' × ').replace(':', ' ÷ '); return dict(f=[x(m[2]), x(m[3])] + ([x(m[1])] if m[1] else []), **o)
    return dict(a=t.replace('*', ' × '), **o)
def row(s):
    m = re.match(r'@(\d)\| ?', s); k = int(m[1]) if m else None; return [tok(t, k) for t in (s[m.end():] if m else s).split()]
def E(*rs, z=92, **o): return dict(t='eq', rows=[row(r) for r in rs], z=z, **o)
OPN = {'+': '더하기', '-': '빼기', '*': '곱하기', ':': '나누기'}
def calc(a, op, b): x, y = val(a), val(b); return x + y if op == '+' else x - y if op == '-' else x * y if op == '*' else x / y
def K_(s, k): return [[dict(t, k=t.get('k', k)) for t in row(s)]]
def Ek(s, k, z=92): return dict(t='eq', rows=K_(s, k), z=z)
def work(a, op, b, mode=None):
    """풀이 줄(= 로 시작하는 식 조각들), 말, 답"""
    r = calc(a, op, b); ans = mx(r); W, N, D = sp(a), sp(b), None
    if op in '+-':
        (w1, n1, d1), (w2, n2, d2) = sp(a), sp(b); d = lcm(d1, d2); p, q = n1 * d // d1, n2 * d // d2; mix = w1 is not None or w2 is not None; u = lambda w, n: (f'{w}_' if w else '') + f'{n}/{d}' if n else str(w); A1, B1 = u(w1, p), u(w2, q); st = []; say = []
        if (A1, B1) != (a, b): st.append(f'{A1} {op} {B1}'); say.append(f'통분하면 {rd(A1)} {OPN[op]} {jr(B1, "이에요", "예요")}.')
        if op == '-' and p < q: A2 = (f'{w1 - 1}_' if w1 > 1 else '') + f'{p + d}/{d}'; st.append(f'{A2} {op} {B1}'); say.append(f'{jr(u(w1, p) if p else str(w1), "을", "를")} {jr(A2, "으로", "로")} 바꾸어 빼요.'); raw = u((w1 - 1) - (w2 or 0), p + d - q)
        elif op == '-': raw = u((w1 or 0) - (w2 or 0), p - q)
        else: raw = u((w1 or 0) + (w2 or 0), p + q)
        if raw != ans: st.append(raw)
    elif op == '*':
        x, y = im(a) if '_' in a else a, im(b) if '_' in b else b; st, say = [], []
        if (x, y) != (a, b): st.append(f'{x} * {y}'); say.append('대분수를 가분수로 바꾸어 곱해요.')
        (w1, n1, d1), (w2, n2, d2) = [(None, int(v), 1) if v.isdigit() else sp(v) for v in (x, y)]; st.append(f'{n1}*{n2}/{d1}*{d2}' if d1 > 1 and d2 > 1 else f'{n1}*{n2}/{max(d1, d2)}'); raw = f'{n1 * n2}/{d1 * d2}'
        if raw != ans and not (ans.isdigit() and d1 * d2 == 1): st.append(raw)
        say.append(f'{"분모는 분모끼리, 분자는 분자끼리 곱하면" if d1 > 1 and d2 > 1 else "분모는 그대로 두고 분자와 자연수를 곱하면"} {jr(raw, "이에요", "예요")}.')
    elif mode: st, say = divs(a, b, mode, ans)
    else:
        x, y = im(a) if '_' in a else a, im(b) if '_' in b else b; st, say = [], []
        if (x, y) != (a, b): st.append(f'{x} : {y}'); say.append('대분수를 먼저 가분수로 바꾸어요.')
        (w2, n2, d2) = (None, int(y), 1) if y.isdigit() else sp(y); iv = f'{d2}/{n2}' if n2 > 1 else str(d2); st.append(f'{x} * {iv}'); say.append(f'{jr(y, "으로", "로")} 나누는 것은 {jr(iv, "을", "를")} 곱하는 것과 같아요.')
        n1, d1 = (int(x), 1) if x.isdigit() else sp(x)[1:]; raw = f'{n1 * d2}/{d1 * n2}'
        if raw != ans and d1 * n2 > 1: st.append(raw); say.append(f'곱하면 {jr(raw, "이에요", "예요")}.')
    return st, ' '.join(say), ans
def divs(a, b, mode, ans):
    """나눗셈을 배우는 차례에 맞춘 풀이: q 자연수÷자연수 · n 분자를 나누기 · s 분모가 같을 때 · c 통분 · f 자연수÷분수"""
    st, say = [], []
    def raw(n, d):
        r = f'{n}/{d}'
        if r != ans and d > 1 : st.append(r)
    if mode == 'q':
        if f'{a}/{b}' != ans: st.append(f'{a}/{b}'); say.append(f'{a} 나누기 {jo(b, "은", "는")} {jr(f"{a}/{b}", "이에요", "예요")}.')
    elif mode == 'n':
        x = im(a); n, d = sp(x)[1:]; m = int(b)
        if x != a: st.append(f'{x} : {b}'); say.append('대분수를 먼저 가분수로 바꾸어요.')
        if n % m: st.append(f'{n * m}/{d * m} : {b}'); say.append(f'분자가 {jo(b, "으로", "로")} 나누어떨어지게 {jr(f"{n * m}/{d * m}", "으로", "로")} 바꾸어요.'); n, d = n * m, d * m
        st.append(f'{n}:{m}/{d}'); say.append(f'분자를 {jo(b, "으로", "로")} 나누어요.'); raw(n // m, d)
    elif mode in 'sc':
        x, y = im(a) if '_' in a else a, im(b) if '_' in b else b
        if (x, y) != (a, b): st.append(f'{x} : {y}'); say.append('대분수를 먼저 가분수로 바꾸어요.')
        (n1, d1), (n2, d2) = sp(x)[1:], sp(y)[1:]; d = lcm(d1, d2)
        if d1 != d2: n1, n2 = n1 * d // d1, n2 * d // d2; st.append(f'{n1}/{d} : {n2}/{d}'); say.append(f'통분하면 {rd(f"{n1}/{d}")} 나누기 {jr(f"{n2}/{d}", "이에요", "예요")}.')
        st.append(f'{n1} : {n2}'); say.append(f'분모가 같으니까 분자끼리 {n1} 나누기 {jo(str(n2), "을", "를")} 해요.')
        if n1 % n2: raw(n1, n2)
    else:
        n, d = sp(b)[1:]; st.append(f'({a}÷{n}) * {d}' if n > 1 else f'{a} * {d}'); say.append(f'{jo(a, "을", "를")} {jo(str(n), "으로", "로")} 나눈 다음 {jo(str(d), "을", "를")} 곱해요.' if n > 1 else f'1에는 {rd(b)}{"이" if jo("1", "이", "가") and jr(b, "이", "가").endswith("이") else "가"} {nat_(d)} 번 들어가니까, {a}에 {jo(str(d), "을", "를")} 곱해요.')
    return st, say
nat_ = lambda n: ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열'][n]
fin = lambda s: f'{jr(s, "이에요", "예요")}.'
def AQ(a, op, b, n=None, ask=None, sec=18, left=None, pre=None, go=0, unit='', w=None, mode=None):
    """계산 문제: n이 없으면 함께 해요(선생님이 풀어 줌)"""
    st, say, ans = work(a, op, b, mode); sh = E(' '.join(f'= {t}' for t in st), z=64) if st else None
    if sh: sh['rows'] = [[dict(t, k=1) for t in r] for r in sh['rows']]
    R_ = ([note(pre, 'w', 46)] if pre else []) + [E(f'{a} {op} {b} = [{ans}]@2' + (f' ~{unit}@2' if unit else ''), z=100 if not left else 88)] + ([sh] if sh else [])
    c = [[left], R_] if left else [R_]; ask = ask or f'{rd(a)} {OPN[op]} {jr(b, "은", "는")} 얼마일까요?'
    l = ([(say, 1)] if say else []) + [(AN(ans, unit, n), 2)]
    if n is None: return sc(2, c, *([GO2] if go else []), ask, sec, *l, **({'w': w or [.36, .64]} if left else {}))
    l = [S(SAY(t), k) for t, k in l]; return sc(3, c, ask, sec, *l, num=n, **({'w': w or [.36, .64]} if left else {}))
UNR = {'L': '리터', 'm': '미터', 'kg': '킬로그램', 'km': '킬로미터', 'm²': '제곱미터', '배': '배', 'cm': '센티미터'}
def AN(ans, unit, n):
    t = rd(ans) + (UNR.get(unit, unit) if unit else ''); return jo(t, '입니다', '입니다') + '.' if n is not None else jo(t, '이에요', '예요') + '.'
def SAY(t): return re.sub(r'(이에요|예요)\.', '입니다.', t).replace('바꾸어요.', '바꿉니다.').replace('곱해요.', '곱합니다.').replace('빼요.', '뺍니다.').replace('같아요.', '같습니다.').replace('돼요.', '됩니다.').replace('나누어요.', '나눕니다.').replace('해요.', '합니다.')
img = lambda n, **o: dict(t='img', n=n, **o)
ub = lambda *r, **o: dict(t='ub', rows=list(r), **o)
sg = lambda n, c='coral', k=None, **o: dict(n=n, c=c, **({'k': k} if k else {}), **o)
am = lambda c, r, a, b, **o: dict(t='am', c=c, r=r, a=a, b=b, **o)
jp = lambda mx_, d, hops=None, **o: dict(t='jp', max=mx_, d=d, **({'hops': hops} if hops else {}), **o)
def hp(st, n, **o): return [dict(f=i * st, t=(i + 1) * st, k=o.get('k0', 1) + (0 if o.get('same') else i), c=['coral', 'blue'][i % 2]) for i in range(n)]
pz = lambda *i, **o: dict(t='pz', items=list(i), **o)
cup = lambda *i, **o: dict(t='cup', items=list(i), **o)
def OXQ(n, left, t, a, why, ask='이 계산은 맞을까요, 틀릴까요?', sec=14, two=0):
    xs = cards([it('txt:맞아요', **({'hl': 1} if a == 1 else {})), it('txt:틀려요', **({'hl': 1} if a == 2 else {}))], no='1', cw=300, ch=130, z=56)
    c = [(left if isinstance(left, list) else [left]) + [xs, eq([A(f'{a}번')], z=76)]]
    return sc(2, c, ask, sec, *[(x, 1) for x in why.split('|')][:1]) if two else sc(3, c, ask, sec, S(why, 1), num=n)
def PICK(n, items, ans, ask, why, sec=14, **o):
    """식이나 수를 보고 번호 고르기: items는 E에 넣는 글"""
    rs = [[dict(a=f'{i + 1}번 ~'.replace('~', ' '), c='blue')] + row(x) for i, x in enumerate(items)]
    for t in rs: t[0]['c'] = '#4a7fd6'
    c = [[dict(t='eq', rows=rs, z=o.get('z', 84), align=False, left=1)], [eq([A(f'{ans}번')], z=110)]]
    return sc(3, c, ask, sec, S(why, 1), num=n, w=[.68, .32]) if n else sc(2, c, ask, sec, (why, 1), w=[.68, .32])
def FREE(n, c, ask, sec, *ls, **o): return sc(3, c, ask, sec, *[S(t, i + 1) for i, t in enumerate(ls)], num=n, **o) if n else sc(2, c, ask, sec, *[(t, i + 1) for i, t in enumerate(ls)], **o)
