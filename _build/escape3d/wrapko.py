"""한국어 줄바꿈 다듬기: 문장마다 새 줄, 한 덩어리로 읽는 말(꾸미는 말+이름, 식, '~할 수 있다')은 붙는 빈칸(U+00A0)으로 묶음."""
import re
NB = '\u00a0'; MAX = 15
# 이 끝맺음 뒤에서는 줄을 바꿔도 자연스러움
OKEND = re.compile(r'(을|를|에|에서|에게|에는|에도|으로|로|고|면|서|니|니까|며|지만|처럼|부터|까지|마다|도|은|는|이|가|와|과|만으로는|보다|씩|라고|이라고|자|자마자|에서만|만|는지|데|올라|더니|려면|때|뒤에|뒤|게|동안)["\'”’)]*$|[,.:!?·)]["\'”’]*$')
# '은/는/이/가…'로 끝나지만 뒤의 말을 꾸미거나 뒤와 이어지는 말
MOD = set('''같은 작은 넓은 높은 낡은 깊은 많은 붉은 닮은 남은 쌓은 받은 얻은 숨은 있는 없는 나누는 빠지는 빛나는 가는 찾는 바뀌는 보는 더하는 감싸는 적는 따르는 열리는 맞는 알려주는 누르는 이 이런 그 저 어느 여러 아무 더 또 다시 모두 서로 함께 똑같이 나란히 깊이 가까이 높이 가로 세로 바로 새로 하나 둘 셋 네 세 두 한 다섯 여섯 아주 아직 가장 이미 이제 너무 잘 못 안 구멍이 자리가 소리가 차례로 앞에서 위에서 아이고 차례대로 이것도 저절로 까지의 길고 크고 다른 아는 막힌 걸리는 보이는 쓰이는 담는 줄은 만드는'''.split())
DEP = re.compile(r'^(수|것|때|줄|번|뿐|적|채|데|개|칸|곳|쪽|중|안|밖|속|뒤|앞|위|아래|옆|사이|가운데|만큼|동안|셋|넷|둘|하나)(은|는|이|가|을|를|에|에서|에는|의|도|만|로|으로|와|과|예요|이에요|인|부터|까지|마다|짜리|에서만)?[,.!?"\'”’)]*$')
OPS = re.compile(r'^[×÷=+−:→>·]$|^&gt;$')
NUMW = re.compile(r'^\(?[\d.,/%□①②③④⑤Ⅰ-Ⅲ]')
def plain(w): return re.sub(r'\*\*|\x01\d+\x02', '', w)
def bind(s, mx=MAX):
    W = s.split(' '); n = len(W)
    if n < 2: return s
    P = [plain(w) for w in W]; g = []                                    # g[i] = i와 i+1 사이: 0 바꿔도 됨 · 1 붙이면 좋음 · 2 꼭 붙임
    q = None; inq = set()                                               # 짧은 따옴표 묶음은 안에서 나누지 않음
    for i, w in enumerate(P):
        if q is None and re.match(r'[\'"“‘]', w): q = i
        if q is not None and re.search(r'.[\'"”’]', w[1:] if i == q else w):
            if sum(map(len, P[q:i + 1])) + i - q <= 14: inq |= set(range(q, i))
            q = None
    for i in range(n - 1):
        a, b = P[i], P[i + 1]; a0 = a.strip('"\'“”‘’()')
        if i in inq: g.append(2)
        elif re.search(r'\d$', a) and re.match(r'(km|cm|mm|m|kg|g|mL|L)(?![A-Za-z])', b) or re.fullmatch(r'(km|cm|L|kg)', a) and re.match(r'\d', b) or re.fullmatch(r'\d+(시|분)', a) and re.match(r'\d+(분|초)', b): g.append(2)   # 수+단위, 4 cm 5 mm, 1분 58초
        elif re.match(r'^\d+,$', a) and re.match(r'\d', b) and not (i + 2 < n and OPS.match(P[i + 2])) and not (i and OPS.match(P[i - 1])) or re.match(r'^[Ⅰ-Ⅲ]+[은는]?$', a): g.append(2)
        elif i == n - 2 and len(re.sub(r'[^가-힣A-Za-z0-9]', '', b)) <= 4: g.append(2)
        elif OPS.match(b) and b in '=→>': g.append(1 if b == '=' else 0 if b == '→' else 1)
        elif OPS.match(a) or OPS.match(b): g.append(2)
        elif re.search(r'[.!?:]["\'”’)]*$', a): g.append(1 if len(a) <= 3 else 0)
        elif a.endswith(','): g.append(0)
        elif DEP.match(b): g.append(2)
        elif a0 in ('한', '두', '세', '네', '첫', '이', '그', '더', '안', '못', '잘', '또', '제', '각', '푸른') or a.endswith('지') and b[:1] == '않': g.append(2)
        elif a0 in MOD or not OKEND.search(a): g.append(1)
        else: g.append(0)
    # 뒤에서부터 묶기: 꾸미는 말은 가까운 이름에 먼저 붙음
    out = W[-1]; cur = len(P[-1]); math = bool(OPS.search(P[-1]))
    for i in range(n - 2, -1, -1):
        L = len(P[i]); lim = {0: 0, 1: mx, 2: mx + 5}[g[i]]
        if g[i] and (OPS.match(P[i]) or OPS.match(P[i + 1])): lim = 22
        if P[i + 1] == '=':                                               # 등호 왼쪽이 통째로 들어갈 때만 이어 붙임
            j = i; k = L
            while j and g[j - 1] and P[j] != '=' and k < 30: j -= 1; k += 1 + len(P[j])
            if cur + 1 + k > 22: lim = 0
        if g[i] and cur + 1 + L <= lim: out = W[i] + NB + out; cur += 1 + L
        else: out = W[i] + ' ' + out; cur = L
    return out
def ko(s, nl='\n', mx=MAX):
    """nl: 문장 사이에 넣을 줄바꿈(없으면 묶기만)"""
    if not isinstance(s, str) or ' ' not in s: return s
    tags = []; s = re.sub(r'<[^>]+>', lambda m: tags.append(m.group(0)) or f'\x01{len(tags) - 1}\x02', s)
    s = re.sub(r'((?:^|[\s"])\*\*\?) ', '\\1' + NB, s)   # '**? 자리**'의 물음표는 문장 끝이 아님
    parts = [s]
    if nl:
        t = re.sub(r'(\S[.!?](?:\*\*)?["”]?(?:\x01\d+\x02)?) (?=\S)', lambda m: m.group(1) + '\n', s)
        t = re.sub(r'(글|쪽지|글씨|암호|단추판|뚜껑): (?=\S)', r'\1:\n', t); parts = t.split('\n')
        # 아주 짧은 조각은 옆 문장에 붙임
        q = []
        for p in parts:
            if q and (len(plain(q[-1])) <= 5 or len(plain(p)) <= 3): q[-1] += ' ' + p
            else: q.append(p)
        parts = q
    r = (nl or ' ').join(bind(p, mx) for p in parts)
    return re.sub(r'\x01(\d+)\x02', lambda m: tags[int(m.group(1))], r)
def room(d):
    """방 자료의 보이는 글 모두에 적용"""
    for o in (o for s in d['scenes'] for o in s['objs']):
        for k in ('look', 'needMsg', 'useMsg', 'after', 'guide'):
            if k in o: o[k] = ko(o[k])
        if 'say' in o: o['say'] = (o['say'][0], ko(o['say'][1], ''))
        if 'lock' in o: o['lock'] = dict(o['lock'], q=ko(o['lock']['q']), hints=[ko(h) for h in o['lock']['hints']], sol=ko(o['lock']['sol'], ''))
    d['combine'] = [dict(c, msg=ko(c['msg'])) for c in d['combine']]
    d['mission'] = dict(d['mission'], goal=ko(d['mission']['goal']), tips=[ko(t, '') for t in d['mission']['tips']])
    for k in ('dialog', 'outro_dialog'): d[k] = [(w, ko(t, '')) for w, t in d[k]]
    d['outro'] = ko(d['outro']); return d
def page(h):
    h = re.sub(r'<li>(.*?)</li>', lambda m: '<li>' + ko(m.group(1), '<br>', 16) + '</li>', h, flags=re.S)
    return re.sub(r'(<p class="v3-foot">)(.*?)(</p>)', lambda m: m.group(1) + ' · '.join(x.replace(' ', NB) for x in m.group(2).split(' · ')) + m.group(3), h)
