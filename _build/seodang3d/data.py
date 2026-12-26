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
# 소리는 같고 한자가 다른 낱말(뜻으로 고르기 문제): 많이 쓰는 낱말에서, 같은 한글이 그 글자로도 쓰이면 뺌
FORM = {}
for w in gen.WORDS: FORM.setdefault(w[1], []).append(w[0])
NOH = set('''일월 산하 미소 학력 성명 동의 불심 자체 정서 유감 전례 수도 정부 사기 전사 자살 성인 양산 성전 사정 자위 정사 발정 성기 창녀 매춘 도박 마약 음주 양주 사형 고문 감사 시기 시가 소화 이상 사상 연기 전기 공기 지도 지방 부정 의사 신문 사장 이사 양식 정기 인정 사원 수학 고지 부자 공사 기사 장사 장기 방화 공중 상품 조화 동화 주장 부인 회의 동기 대사 대신 유학 해독 고대 시장 자신 주의 인상 인사 가정 정도 경우 이해 조사 과정 의지 전원 가구 상가 차도 상사 회사 과거 단지 자기 우수 수상 사고 고전 향수 대기 전선 전시 사용 지원 지사 원수 부양 비상 비행 경기 경비 조선 조리 개정 개화 공동 공모 공용 교감 교사 교정 구조 구호 국가 기구 기수 노력 녹음 대상 도로 매장 면회 무기 방문 보고 보도 부상 분수 비명 사례 사이 상속 선정 소수 시비 시인 신부 신선 실정 실수 안정 양성 역사 연패 용기 용지 우수 유산 유지 의식 일정 입장 장관 재고 전공 전문 전통 절감 정상 정원 정의 조정 주간 지대 지지 진정 최고 축전 통화 표지 필수 현상 화장 후기 공원 조상 산수 동지 공연 만일 무사 상도 세수 수목 배수 가사 과실 녹지 대지 독자 동상 명일 문호 미수 반장 백화 병사 부동 부제 사수 사제 선전 성장 소식 소장 수신 수입 시계 시정 신도 신장 심사 연장 영상 영화 외과 유도 이전 이행 인도 인명 일가 일대 일행 자원 장수 재배 전경 전력 전면 전승 제정 제지 조소 조직 종사 지각 지배 지상 지성 지시 직선 초대 출사 탄성 특수 하기 해산 호기 환경 회장 후원'''.split())
# 대표 훈의 뜻이 낱말에 그대로 살아 있지 않은 짝(글자+낱말). '뜻이 들어 있는 낱말' 문제에서 뺌 — 낱말을 더하면 여기도 볼 것
OFF = set('''水수평 長실장 敎교인 平불평 天천연 主주인 主민주 祖조국 少소녀 少소년 重이중 便방편 便형편 圖의도 等등지 等평등 計생계 公공공 公공안 部부분 部일부 表대표 發발표 發발생 苦고생 苦노고 樹수립 英영문 朝왕조 交교통 號신호 度속도 度온도 由자유 勝기승 以이후 任임의 宿숙제 實사실 實현실 性여성 決대결 史여사 典상전 質질문 局결국 切친절 節시절 節예절 團단체 團집단 當당신 鮮생선 漢한자 案방안 案안내 可허가 可가능 善개선 善최선 擧선거 擧대거 操체조 曜요일 固고유 落촌락 領요령 料재료 期초기 原원인 致이치 致일치 市시민 工공장 道효도 角삼각 代시대 直직후 直직전 果과연 元신원 種각종 種종류 行행동 電전화 分기분 責책임'''.split())
def homo(c):
    s = hun(c)[1]; o = []; seen = set()
    for w in gen.WORDS[:4200]:
        z, k = w[0], w[1]
        if len(z) != 2 or len(k) != 2 or k in seen or k in NOH or z in NOW or set(z) & NOC or len(FORM[k]) > 1: continue
        for i, x in enumerate(z):
            if x != c and k[i] == s and c not in z and x in CH and s not in [b for a, S in CH[c]['hun'] for b in S if b != s]: o.append([k, z, ' '.join(hun(x))]); seen.add(k); break
        if len(o) == 6: break
    return o if len({x[2] for x in o}) and len(o) >= 3 else []
for d in D:
    for x in d['ch']:
        good = [w for w in x['w'] if x['c'] + w[1] not in OFF and len(FORM.get(w[1], [0])) < 2 and w[1] not in NOH and len(w) == 2 and w[1][w[0].index(x['c'])] == x['s'] and len(w[0]) == 2]; h = homo(x['c']) if good and x['c'] not in NOC else []
        if h: x['y'] = [good, h]
P = {g: nm(g) for L in PART.values() for g, _ in L}
if __name__ == '__main__':
    print('글자', sum(len(d['ch']) for d in D), '조각', len(PART), '이야기', len(MEMO), '획순', sum('st' in c for d in D for c in d['ch']), '낱말 없음', ''.join(c['c'] for d in D for c in d['ch'] if not c['w'])); print('조각 없고 획순도 없음', ''.join(c['c'] for d in D for c in d['ch'] if 'st' not in c)); print('문제', bad); print('안 쓴 이름', [g for g in NAME if g not in P])
    if sys.argv[1:] == ['w']: print('\n'.join(d['name'] + ' ' + ' '.join(c['c'] + ':' + ','.join(''.join(w) for w in c['w']) for c in d['ch']) for d in D))
    (H / 'data.json').write_text(json.dumps(dict(L=D, P=P), ensure_ascii=False), encoding='utf-8') if sys.argv[1:] == ['json'] else 0
