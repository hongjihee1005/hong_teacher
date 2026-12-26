"""아침 5분 안전 project/changche/morning.html + morning/<학년>.json — 날짜마다 정해진 안전 이야기 하나(월~목), 금요일은 그 주 되돌아보기.
원본 morning/(page.html·morning.css·morning.js·window.txt 계절), 이야기는 차시 자료(상황·찾기·OX·약속)에서 저절로. python3 build_morning.py check 로 점검."""
import collections, json, re, sys
from pathlib import Path
import build_play, merge, quiz
from build_bell import OFF, OUT, H, rd
N, G = quiz.N, quiz.G
CAP = {1: 17, 2: 17, 8: 17}                       # 월~목은 한 달에 많아야 19일. 방학이 끼는 달은 나중에 채움
ORDER = [3, 4, 5, 6, 7, 9, 10, 11, 12, 8, 1, 2]
SP = {'4-16': ('국민안전의 날', r'불이 나면|불이 났을|비상구|소화기 사용|지진이 나면|지진을 바르게|소화기를|불이 나지'),
      '5-31': ('세계 금연의 날', r'담배|금연|흡연'), '10-15': ('세계 손 씻기의 날', r'손 씻|병원체|감염병을 막|감염병에 강한|감염병 예방|토했을 때|식중독'),
      '11-9': ('소방의 날', r'소화기|소방|불을 끄|불의 종류|불조심')}

def months(t):
    o = []
    for p in filter(None, t.replace(' ', '').split(',')):
        a, _, b = p.partition('-'); o += range(int(a), int(b or a) + 1)
    return o or list(range(1, 13))

def rules(errs, sets):
    W, B = {}, []; have = {(int(s['grade']), s['id'][3:6]): len(s['lessons']) for s in sets}
    for ln in rd('morning/window.txt').splitlines():
        if not ln.strip() or ln[0] == '#': continue
        a, m, w = [x.strip() for x in ln.split('|')]; g, k = a.split(); own, _, src = g.partition('<'); sub, _, r = k.partition('/'); i, _, u = r.partition('.')
        if int(i) > have.get((int(src or own), sub), 0): errs.append('달 목록에 없는 차시 ' + ln)
        x = (months(m), w)
        if src: B.append((int(own), int(src), sub, int(i), u, x))
        else: W[int(own), sub, int(i), u] = x
    return W, B

def pref():
    P = {}
    for ln in rd('plan/season.txt').splitlines():
        if '|' in ln and ln[0] != '#':
            a, b = ln.split('|'); s, g = a.split()
            for t in b.split():
                i, m = t.split(':'); P[int(g), s, int(i)] = int(m)
    return P

def load(sets=None):
    sets = sets or merge.load()[0]; errs = []; W, B = rules(errs, sets); P = pref(); U = {g: [] for g in range(1, 7)}
    for s in sets:
        if not s['done'] or not (s['area'] == '안전' or '감염병' in s['sub']): continue
        g, sub = int(s['grade']), s['id'][3:6]
        for i, l in enumerate(s['lessons'], 1):
            p, V = l['play'], l['vid']
            if OFF.search(l['t'] + l['g']): continue
            ox = [[t, int(a == '○'), w, (lambda c: V[c[1]]['art'] if c[1] is not None and c[0] >= .5 else '')(quiz.near(t + ' ' + w, V))] for t, a, w in p['ox'] if not OFF.search(t + w)]
            if len(ox) < 3: errs.append(f"{s['id']} {i}차시: OX {len(ox)}개"); continue
            left = list(p['pledge'])
            for k, x in [*enumerate(p['story']), ('f', p['find'])]:
                if OFF.search(json.dumps(x, ensure_ascii=False)): continue
                f = k == 'f'; ok = None if f else next(c for c in x['ch'] if c[1])
                key = x['q'] + (' '.join(a[1] + a[2] for a in x['spots']) if f else ok[0] + ok[2]); gg = G(key)
                pl = max(left or p['pledge'], key=lambda t: len(G(t) & gg)); pl in left and left.remove(pl)
                n = 2 if f else k % 3; o = [ox[n % len(ox)], ox[(n + 2) % len(ox)]]
                pl = pl.rstrip('.'); u = {'id': s['id'], 'i': i - 1, 'sub': s['sub'], 't': l['t'], 'q': x['q'], 'art': x['art'], 'pl': pl, 'ox': o}
                if f: u['sp'] = x['spots']; u['end'] = p['hero']
                else: u['ch'] = [[c[0], c[1], c[2], c[3] if len(c) > 3 else ''] for c in x['ch']]; u['end'] = u['ch'][x['ch'].index(ok)][3] or p['hero']
                kk = 'f' if f else str(k)
                r = W.get((g, sub, i, kk)) or W.get((g, sub, i, ''))
                rr = lambda o_: r if o_ == g else None
                put = [(g, r or (list(range(1, 13)), ''))] + [(o_, x_) for o_, g_, s_, i_, u_, x_ in B if (g_, s_, i_) == (g, sub, i) and u_ in ('', kk)]
                for o_, (m, w) in put: U[o_].append({**u, '_m': m, '_w': w, '_p': P.get((g, sub, i), 0), '_l': (s['id'], i), '_k': kk})
    if errs: raise SystemExit('\n'.join('[문제] 아침 5분 안전 ' + e for e in errs))
    return {g: plan(g, L) for g, L in U.items()}

gap = lambda a, b: min((a - b) % 12, (b - a) % 12)
def plan(g, L):
    D = {m: [] for m in range(1, 13)}; days = {}
    def fits(j, m): return all(L[x]['_l'] != L[j]['_l'] for x in D[m])
    for d, (name, r) in SP.items():                 # 기념일
        c = [j for j, u in enumerate(L) if re.search(r, u['t']) and len(u['_m']) == 12 and j not in days.values()]
        if not c: raise SystemExit(f'[문제] 아침 5분 안전 {g}학년 {name}에 맞는 이야기가 없음')
        days[d] = min(c, key=lambda j: (L[j]['_k'] == 'f', j))
    free = [j for j in range(len(L)) if j not in days.values()]
    for j in sorted(free, key=lambda j: (len(L[j]['_m']), j)):  # 계절이 좁은 것부터
        u = L[j]; pm = u['_p'] or 6
        o = [m for m in u['_m'] if len(D[m]) < CAP.get(m, 19)] or u['_m']
        full = len(u['_m']) == 12
        cost = lambda m: (0 if fits(j, m) else 9) + len(D[m]) * (.9 if full else .35) + gap(m, pm) * (.35 if full else .5) + (6 if m in CAP and full else 0)
        D[min(o, key=lambda m: (cost(m), m))].append(j)
    used = collections.Counter(j for m in D for j in D[m])
    for m in ORDER:                                  # 모자란 날은 가장 먼 달에 나온 이야기로 다시
        while len(D[m]) < 19:
            where = lambda j: min([gap(m, x) for x in D if j in D[x]] or [6])
            c = [j for j in range(len(L)) if m in L[j]['_m'] and fits(j, m) and used[j] < 3]
            j = min(c, key=lambda j: (used[j] > 1, -min(where(j), 3), used[j], len(L[j]['_m']) == 12, j)); used[j] += 1; D[m].append(j)
        D[m] = spread(L, D[m][:max(19, 0)])
    w = collections.defaultdict(list)
    for j, u in enumerate(L):
        if u['_w']: w[u['_w']].append(j)
    return {'U': [{k: v for k, v in u.items() if k[0] != '_'} for u in L], 'D': [D[m] for m in range(1, 13)], 'S': {d: [SP[d][0], j] for d, j in days.items()}, 'W': dict(w), '_L': L}

def spread(L, a):
    """같은 영역이 이틀 이어지지 않게, 처음 나온 이야기가 앞쪽에 오게"""
    a, o = list(a), []
    while a:
        c = collections.Counter(L[j]['sub'] for j in a); last = L[o[-1]]['sub'] if o else ''; lk = L[o[-1]]['_k'] == 'f' if o else 0
        k = min(range(len(a)), key=lambda i: (L[a[i]]['sub'] == last, -(c[L[a[i]]['sub']] >= (len(a) + 1) / 2), (L[a[i]]['_k'] == 'f') == lk, i)); o.append(a.pop(k))
    return o

def main(sets=None):
    Y = load(sets); (OUT / 'morning').mkdir(exist_ok=True); js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    for g, y in Y.items(): (OUT / 'morning' / f'{g}.json').write_text(js({k: v for k, v in y.items() if k != '_L'}), 'utf-8')
    h = rd('morning/page.html')
    for k, v in (('FONT', build_play.TF[0]), ('CSS', rd('morning/morning.css')), ('ART', '\n'.join(rd('art/' + f) for f in ('core.js', 'bg.js', 'props.js', 'props2.js', 'look.js')).replace('</script', '<\\/script')), ('LOGO', build_play.logo_js()), ('JS', rd('morning/morning.js'))):
        assert h.count('{' + k + '}') == 1, k; h = h.replace('{' + k + '}', v)
    (OUT / 'morning.html').write_text(h, 'utf-8'); print('아침 5분 안전 morning.html — 이야기', sum(len(y['U']) for y in Y.values()), '개')

if __name__ == '__main__':
    if sys.argv[1:] == ['check']:
        for g, y in load().items():
            L = y['_L']; c = collections.Counter(j for d in y['D'] for j in d); near = [(m + 1, L[j]['t']) for m in range(12) for j in y['D'][m] if j in y['D'][(m + 1) % 12]]
            bad = [(m + 1, L[j]['t']) for m in range(12) for j in y['D'][m] if m + 1 not in L[j]['_m']]
            tw = sum(L[a]['sub'] == L[b]['sub'] for d in y['D'] for a, b in zip(d, d[1:]))
            print(g, '이야기', len(L), '안 나옴', len([j for j in range(len(L)) if not c[j]]) - 4, '횟수', dict(collections.Counter(c.values())), '이웃 달 되풀이', len(near), '계절 어긋남', bad, '같은 영역 이어짐', tw, {k: len(v) for k, v in y['W'].items()}, [L[v[1]]['t'] for v in y['S'].values()])
    else: main()
