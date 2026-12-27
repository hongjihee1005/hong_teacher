"""말판 여행 3D 문제: 이미 있는 자료(속담·관용어·교과 낱말·맞춤법·한자·영어)를 읽어 보기 셋(맞춤법은 둘)짜리 문제로 바꿈. 자료를 고칠 때는 원래 파일을 고치세요.
묶음 1 = 1·2학년, 2 = 3·4학년, 3 = 5·6학년. 갈래: p 속담 · i 관용어 · w 낱말 뜻 · s 맞춤법 · h 한자 · e 영어(1·2학년은 없음)
문제 [갈래, 물음 갈래, 물음, 바른 답, [다른 답…], 풀이, [다른 답마다 견줌 글…]] — python3 -B data.py → 검산과 개수, python3 -B data.py list 갈래 묶음 → 늘어놓기"""
import csv, json, random, re, sys
from pathlib import Path
H = Path(__file__).resolve().parent; B = H.parent; rd = lambda p: (B / p).read_text(encoding='utf-8'); R = random.Random(7)
lines = lambda p: [l for l in rd(p).splitlines() if l.strip() and l[0] != '#']
big = lambda t: {t[i:i + 2] for w in re.sub(r'[^가-힣 ]', ' ', t).split() for i in range(len(w) - 1)} - set('하다 하는 이르 르는 는말 이나 에서 으로 것을 거나 어떤 사람 람이 아주 매우 몹시 있다 있는 없다 없는 이다 한다 하여 말이 일을 일이 것이 나는 다는'.split())
SAME = [l.split('|') for l in lines('words/data/same.txt')]
R2 = random.Random(11)   # 보기를 바꿀 때 쓰는 난수: R의 차례를 건드리면 한자 문제의 번호가 바뀌어 아이들 기록이 어긋남
NEAR = {}; SAME2 = []
for l in lines('trip3d/near.txt'):
    if l[0] == '!': SAME2.append(set(l[1:].split())); continue
    k, w = l.split('|'); w = w.split(); NEAR[k, w[0]] = w[1:]
two = lambda a, b: any(a in s and b in s for s in SAME2)
bat = lambda w: (ord(w[-1]) - 44032) % 28 if '가' <= w[-1] <= '힣' else 0
eun = lambda w: f"‘{w}’{'은' if bat(w) else '는'}"
# 한자의 헷갈릴 만한 짝: 같은 갈래의 글자
HG = [set(x) for x in '一二三四五六七八九十萬百千億|日月火水木金土|東西南北|父母兄弟子女祖孫親|春夏秋冬|上下左右中前後內外|大小長短多少高重輕|山川江海河湖島洋|年月日時朝夕晝夜午|校敎室學先生習|白靑黃綠赤黑|人民軍王國韓|口目手足心頭面耳鼻首|草林花植樹果根木葉|天地雨雪風電氣雲氷陽|出入來登立去|家門窓堂室戶屋店宅|洞里邑道市郡區村京州都|語話文字書言讀|食飮米|歌音樂唱|男女老童夫兒|牛馬魚|車船|強弱|新古舊始終|買賣商市價|問答聞|善惡良|寒冷溫熱|勝敗戰爭|衣服|直正平公|算數計|行動運步|住所場園庭|工事業作|力勇強|愛孝感情|使用|紙圖畫|病醫藥|石銀金鐵|近遠|開始|今現時|加減倍|勞作'.split('|')]
def hanja_words():
    """한자마다 낱말 둘: 한자 마법 서당이 고른 것을 그대로 씀"""
    import importlib.util as U; keep = sys.path[:]; sys.path.insert(0, str(B / 'seodang3d')); s = U.spec_from_file_location('sd', B / 'seodang3d/data.py'); m = U.module_from_spec(s); s.loader.exec_module(m); sys.path[:] = keep
    return {c['c']: [w[1] for w in c['w']] for d in m.D for c in d['ch']}
WD = hanja_words()
EG = {2: 'book lamp door gift ball kite|fish bird duck frog lion bear wolf|tree moon star|cake milk rice|girl home park ship|jump cook sing swim|blue pink|shoe lamp ball', 3: 'apple lemon salad bread pizza|water juice bread|chair table clock house|happy green white|dance drink paint smile|horse mouse sheep tiger|money music piano|night river plant|queen tiger sheep|train house piano|green white happy', 4: 'school desk teacher|pencil eraser ruler desk|teacher student uncle|mother father sister brother baby uncle|head hand foot mouth ear eye nose tooth|rain snow wind cloud|sunny rainy cloudy windy snowy', 5: 'family friend doctor singer|rabbit monkey chicken|yellow purple orange|morning summer winter spring autumn|banana orange carrot potato tomato|button window kitchen garden|cookie chicken tomato|flower garden planet|little pretty|animal planet picnic', 6: 'elephant dinosaur butterfly kangaroo|umbrella notebook computer|birthday tomorrow yesterday|classroom library hospital playground|sandwich strawberry chocolate vegetable breakfast|grandmother grandfather|basketball homework playground|mountain sunflower butterfly|beautiful delicious wonderful|airplane computer umbrella|tomorrow yesterday together'}
EG = {k: [g.split() for g in v.split('|')] for k, v in EG.items()}
def pick(i, L, mean, ban=lambda a, b: False, n=2):
    """i번째와 뜻이 겹치지 않는 보기 n개"""
    a = L[i]; C = [b for j, b in enumerate(L) if j != i and not ban(a, b) and len(big(mean(a)) & big(mean(b))) < 2]; R.shuffle(C); return C[:n]
def say(kind, f):
    L = []
    for l in lines(f):
        a, m, ex, sim = (l.split('|') + [''])[:4]; h, t = a.split('/'); L.append(dict(h=h, t=t, a=f'{h} {t}', m=m, ex=ex, sim=sim))
    S = [set(s[1:]) for s in SAME if s[0] == kind]
    ban = lambda a, b: any(a['a'] in s and b['a'] in s for s in S) or ('반대' not in a['sim'] and b['a'] in a['sim']) or ('반대' not in b['sim'] and a['a'] in b['sim'])
    return L, ban
# 틀린 보기도 다른 뜻으로는 맞는 말이 되는 것(보기 글이 없을 때)과, 높임말·뜻 문제라 '바르게 쓴 말'로 묻기 어려운 것
DROP = set('의자에 반듯이 앉아요|줄을 반듯이 그어요|우산을 잃어버렸어요|바닷가에서 게를 잡아요|멸치를 조려요|아버지께서 오셨어요|아버지께서 말씀하셨어요|선생님께서 말씀하셨어요|할머니께서 주무시고 계세요|선생님 댁을 찾아가요|할머니 연세가 많으세요|할아버지 연세가 많으세요|할머니께서 편찮으세요|할머니 댁에 가요|삼촌께서 집에 계세요|할아버지께서 말씀하세요|할아버지께서 진지를 드세요|음료가 나왔습니다|거스름돈은 이천 원입니다|장갑을 잃어버렸어요'.split('|'))
OKS = set('거름 일기 공언 업다 안다 막다 무치다 가치 안치다 느리다 들리다 회수 반듯이 반드시 붙이다 다리다 넘어 지지다 밥다 치렬'.split())
def hide(q):
    """보기 글에서 답 자리를 □로(빵집 main.js hideX와 같은 방식)"""
    a, x = q['a'], q.get('x', '')
    for n in range(min(3, len(a)), 0, -1):
        for i in range(0, len(a) - n + 1 if n > 1 else 1):
            if a[i:i + n] in x: return x.replace(a[i:i + n], '□' * n)
    return x if x and a not in x else ''
def bank(g):
    Q = []; cut = lambda L: list(range(len(L)))[(g - 1) * 50:g * 50]
    P, ban = say('proverb', 'words/data/proverb.txt')
    for i in cut(P):
        a = P[i]
        if i % 2 == 0:   # 뒷부분 잇기
            D = [b for b in pick(i, P, lambda x: x['m'], ban, 9) if not (big(b['t']) & big(a['t'])) and abs(len(b['t']) - len(a['t'])) < 9][:2]; Q.append(['p', '이어질 말을 골라 속담을 완성해요', f"{a['h']} ____", a['t'], [b['t'] for b in D], f"<b>{a['a']}</b> {a['m']}", [f"‘{b['a']}’: {b['m']}" for b in D]])
        else: D = pick(i, P, lambda x: x['m'], ban); Q.append(['p', '이 뜻에 알맞은 속담을 골라요', a['m'], a['a'], [b['a'] for b in D], '이럴 때 써요. ' + a['ex'], [f"‘{b['a']}’: {b['m']}" for b in D]])
    I, ban = say('idiom', 'words/data/idiom.txt')
    for i in cut(I): a = I[i]; D = pick(i, I, lambda x: x['m'], ban); Q.append(['i', '이 뜻에 알맞은 말을 골라요', a['m'], a['a'], [b['a'] for b in D], '이럴 때 써요. ' + a['ex'], [f"‘{b['a']}’: {b['m']}" for b in D]])
    for f in ('korean', 'math', 'social', 'science', 'together'):
        for part in re.split(r'^## ', rd(f'study/data/mean_{f}.txt'), flags=re.M)[1:]:
            gr = int(part[0]);
            if (gr + 1) // 2 != g: continue
            L = [l.split('|') for l in part.splitlines()[1:] if '|' in l]
            for i, a in enumerate(L):
                if i % 2 or len(a[0]) < 2 or a[0] in a[1]: continue
                D = pick(i, L, lambda x: x[1], lambda a, b: a[0] in b[0] or b[0] in a[0] or a[0] in b[1] or b[0] in a[1]); M = dict(L); C = [w for w in NEAR.get((f'{f} {gr}', a[0]), []) if w in M and w != a[0] and not two(w, a[0])]
                if len(C) < 2: C += [b[0] for b in D if b[0] not in C and not two(b[0], a[0])] + [w for w in M if w != a[0] and w not in C and not two(w, a[0]) and len(big(M[w]) & big(a[1])) < 2]
                O = C[:2]; Q.append(['w', '이 뜻에 알맞은 낱말을 골라요', a[1], a[0], O, f'{eun(a[0])} {a[1]}', [f'{eun(w)} {M[w]}' for w in O]])
    sys.path.insert(0, str(B / 'bread3d')); import importlib.util as U; s = U.spec_from_file_location('bd', B / 'bread3d/data.py'); m = U.module_from_spec(s); s.loader.exec_module(m)
    for gr in (g * 2 - 2, g * 2 - 1):
        C = [q for q in m.D[gr] if q['k'] == 'C' and not re.search('높|어른|연세|진지|말씀|여쭈|께서|뵈|봬|시계요', q['p'] + q['a']) and q['a'] not in DROP and (q.get('x') or q['b'] not in OKS)]
        for q in C[::2][:70]: x = hide(q); Q.append(['s', '빈칸에 들어갈 바른 말을 골라요' if '□' in x else '바르게 쓴 말을 골라요', x, q['a'], [q['b']], q['p'], []])
    LV = {1: ['8급'], 2: ['7급', '7급Ⅱ', '6급', '6급Ⅱ'], 3: ['5급', '5급Ⅱ']}[g]; HJ = {}
    for r in csv.DictReader((B / 'hanja/data/hanja.csv').open(encoding='utf-8')):
        if r['level'] in LV and r['hanja'] not in HJ: HJ[r['hanja']] = r
    RD = {k: r['radical'] for k, r in HJ.items()}
    import ast
    L = []
    for r in HJ.values():
        M = ast.literal_eval(r['meaning']); M = [([re.sub(r'\[.*?\]|\(.*?\)', '', h).strip() for h in hs], ss) for hs, ss in M]; hun = [f'{h} {x}' for hs, ss in M for h in hs for x in ss]; L.append((r['hanja'], hun[0], {h for hs, _ in M for h in hs}, {x for _, ss in M for x in ss}, hun))
    R.shuffle(L); 
    def hnear(a, C, near):
        """보기 둘: 하나는 같은 갈래(수, 요일, 가족, 방향 …), 하나는 소리가 같거나 부수가 같은 글자"""
        O = [b for b in C if any(a[0] in s and b[0] in s for s in HG)]; R2.shuffle(O); O = O[:1]
        S = [b for b in C if b not in O and (a[3] & b[3])] or [b for b in C if b not in O and RD[b[0]] == RD[a[0]]]; R2.shuffle(S); return (O + S[:1] + [b for b in near if b not in O and b not in S[:1]])[:2]
    for a in L[:100]:
        C = [b for b in L if b is not a and not (a[2] & b[2])]; near = [b for b in C if not (a[3] & b[3])]; R.shuffle(near); O = hnear(a, C, near); u = WD.get(a[0], []); Q.append(['h', '이 한자의 뜻과 소리를 골라요', a[0], a[1], [b[1] for b in O], f'<b>{a[0]}</b> ' + ', '.join(a[4]) + (f". {', '.join(u)}에 들어 있어요." if u else ''), [f"‘{b[1]}’{'은' if bat(b[1]) else '는'} {b[0]}" for b in O]])
    if g > 1:
        S = re.split(r'^# ', rd('study/data/en_mean.txt'), flags=re.M)[1:]
        for st in {2: (2, 3, 4), 3: (4, 5, 6)}[g]:
            L = [l.split('|') for l in S[st - 1].splitlines()[1:] if '|' in l]
            for i, a in enumerate(L): D = [b for j, b in enumerate(L) if j != i and not (set(re.split(r'[, ]+', a[1])) & set(re.split(r'[, ]+', b[1])))]; R.shuffle(D); W = {w for z in EG[st] if a[0] in z for w in z}; O = [b for b in D if b[0] in W][:2]; O += [b for b in D if b not in O][:2 - len(O)]; Q.append(['e', '이 영어 낱말의 뜻을 골라요', a[0], a[1], [b[1] for b in O], f'<b>{a[0]}</b> {a[1]}', [f'‘{b[1]}’{"은" if bat(b[1]) else "는"} {b[0]}' for b in O]])
    return Q
D = {g: bank(g) for g in (1, 2, 3)}
bad = [q for L in D.values() for q in L if len(q[4]) != (1 if q[0] == 's' else 2) or q[3] in q[4] or len(set(q[4])) != len(q[4]) or not q[3]]
if __name__ == '__main__':
    from collections import Counter
    for g, L in D.items(): print(g, dict(Counter(q[0] for q in L)), len(L))
    print('잘못', len(bad), bad[:3], '가장 긴 물음', max((len(q[2]) for L in D.values() for q in L)), '답', max(len(x) for L in D.values() for q in L for x in [q[3], *q[4]]))
    if sys.argv[1:2] == ['list']:
        for q in D[int(sys.argv[3])]:
            if q[0] == sys.argv[2]: print(q[2], '→', q[3], '/', ' / '.join(q[4]))
