#!/usr/bin/env python3
"""4학년 사회 차시 수업. python3 build.py [키…] · check는 점검만. 나온 HTML(../sem2/uN-lM.html)은 직접 고치지 마세요."""
import os, sys, json, base64, subprocess, importlib, re, zlib
sys.dont_write_bytecode = True
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
FILES = ['lessons2_u1', 'lessons2_u2', 'lessons2_u3']          # 단원 원본. 'lessons<학기>_u<단원>'
CIR = '①②③④⑤'

def art(pics, look):
    r = subprocess.run(['node', D + '/art.js'], input=json.dumps({'look': look, 'p': {k: v[1] for k, v in pics.items()}}), capture_output=True, text=True)
    if r.returncode: raise SystemExit('\n'.join(x for x in r.stderr.split('\n') if 'Error' in x))
    return json.loads(r.stdout)

def act(p, L):
    """활동 하나 점검"""
    k, t, e = p.get('kind'), p['t'], []; txt = lambda x: re.sub(r'<[^>]+>', '', x)
    if p.get('w'): return e
    if not k:
        o = [x['k'] for x in p.get('options') or L['act2']['options']]
        if len(set(o)) != len(o) or not set(p['a']) < set(o): e.append('활동 2 ' + t)
        if p.get('one') and len(p['a']) != 1: e.append('답이 하나가 아님 ' + t)
        return e
    if k not in ('order', 'line', 'match', 'fill', 'spot', 'chart', 'weigh', 'poll', 'tale', 'clue'): return ['모르는 활동 ' + k]
    if k == 'order' and (len(set(p['items'])) != len(p['items']) or not 3 <= len(p['items']) <= 6): e.append('차례 3~6개 ' + t)
    if k in ('match', 'line'):
        a = [r[1] for r in p['rows']]
        if len(set(a) | set(p.get('extra', []))) != len(a) + len(p.get('extra', [])) or not 3 <= len(a) <= 6: e.append('짝 3~6개, 겹치지 않게 ' + t)
    if k == 'fill':
        a = [w for l in p['lines'] for w in re.findall(r'\{([^}]+)\}', l)]
        if not 2 <= len(a) <= 6 or set(a) & set(p.get('extra', [])): e.append('빈칸 2~6개 ' + t)
    if k == 'spot' and (not 3 <= len(p['hot']) <= 5 or any(not (0 < h[0] < 480 and 0 < h[1] < 270 and 14 <= h[2] <= 60) for h in p['hot'])): e.append('찾을 곳 ' + t)
    if k == 'chart' and (any(not 0 <= q[1] < len(p['rows']) for q in p['qs']) or not 2 <= len(p['rows']) <= 9): e.append('그래프 ' + t)
    if k == 'weigh' and not (2 <= len(p['opts']) <= 4 and 2 <= len(p['crit']) <= 4): e.append('표 크기 ' + t)
    if k == 'poll' and not 2 <= len(p['opts']) <= 4: e.append('생각 2~4개 ' + t)
    if k == 'tale' and any(len(s['o']) < 2 for s in p['steps']): e.append('고를 것 ' + t)
    if k == 'clue' and (len(set(p['o'])) != len(p['o']) or not 3 <= len(p['o']) <= 4 or not 3 <= len(p['clues']) <= 5 or any(p['o'][0] in txt(c) for c in p['clues'])): e.append('실마리 ' + t)
    return e

def check(k, L):
    bad = []
    for r, v in L.get('regions', {}).items():          # 지역마다 그림과 답 상자
        if v.get('items') and {i['k'] for i in v['items']} != {b['k'] for b in L['act1']['bins']}: bad.append('지역 카드 ' + r)
        for a, i, x in v.get('set', []): bad += [r + ' ' + e for e in act({**L[a]['problems'][i], **x}, L)]
    pk = set(L.get('pics', {})) | set(L.get('photos', {})); used = {i['p'] for v in L.get('regions', {}).values() for i in v.get('items', []) if i.get('p')} | {y for v in L.get('regions', {}).values() for a, i, x in v.get('set', []) for y in [x.get('ph'), x.get('sc')] + [w[2] for w in x.get('rows', []) if len(w) > 2] if y} | {x[c][0] for v in L.get('regions', {}).values() for x in v.get('book', {}).get('topics', []) for c in 'ow'}; A1 = L['act1']; P = A1.get('problems', []) + L['act2']['problems']
    for c in L['intro']['cards'] + L['explore']['cards'] + A1.get('items', []):
        if c.get('p'): used.add(c['p'])
    for p in P: used |= {x for x in [p.get('ph'), p.get('sc')] + [r[2] for r in p.get('rows', []) if p.get('kind') == 'match' and len(r) > 2] + [t.get('p') for t in p.get('steps', [])] if x}
    if used - pk: bad.append(f'그림 없음 {used - pk}')
    if pk - used: bad.append(f'안 쓰는 그림 {pk - used}')
    if 'items' in A1:
        bins = {b['k'] for b in A1['bins']}
        for i in A1['items']:
            if i['k'] not in bins: bad.append('활동 1 답 ' + i['x'])
        if {i['k'] for i in A1['items']} != bins: bad.append('한 번도 안 나오는 상자')
    for p in P: bad += act(p, L)
    for q in L['quiz']:
        if len(set(q['o'])) != 4 or not 0 <= q['a'] < 4: bad.append('확인 문제 ' + q['q'])
    if len(L['plan']) != 5 or sum(int(re.search(r'(\d+)분$', x).group(1)) for x in L['plan']) != 40 * L.get('hours', 1): bad.append('시간 합')
    if set(L['notes']) != set('012345'): bad.append('교사 안내 여섯 쪽')
    if bad: raise SystemExit(f'[문제] {k}: ' + ' / '.join(bad))

def pack(C, old):
    """지역이 여럿이면 부산 말고는 그림째 눌러 담음(화면에서 고른 지역만 풀어 씀 — region.js). 압축 결과는 기기마다 조금 다를 수 있어, 지금 HTML에 든 것과 내용이 같으면 그대로 씀"""
    was = {}
    if os.path.exists(old):
        m = re.search(r'"zip": (\{[^}]*\})', open(old, encoding='utf-8').read())
        was = json.loads(m.group(1)) if m else {}
    C['zip'] = {}
    for r in [x for x in C['regions'] if x != 'busan']:
        ph = {k: C['photos'].pop(k) for k in [k for k in C['photos'] if k.startswith(r + '_')]}
        raw = json.dumps(dict(v=C['regions'].pop(r), ph=ph), ensure_ascii=False).encode()
        try: same = zlib.decompress(base64.b64decode(was[r])) == raw
        except Exception: same = False
        C['zip'][r] = was[r] if same else base64.b64encode(zlib.compress(raw, 9)).decode()

def main(a, FILES=FILES, OUT=D, more=None):          # 3·5·6학년도 이 틀을 함께 씀. more(학기, 키, L)는 차시에 더 넣을 것(3학년 자료실 단추). a에 파일 이름을 넣으면 그 파일만
    rd = lambda f: open(D + '/' + f, encoding='utf-8').read(); tpl = rd('tpl.html').replace('/*@CSS@*/', rd('act.css')).replace('/*@ACT@*/', rd('act.js') + '/*@REGION@*/'); only = [x for x in a if x != 'check' and x not in FILES]; FILES = [f for f in FILES if f in a] or FILES; PD = {}          # 사진 이름 → (정보, 파일). 그 학년 것이 먼저, 없으면 3학년 것
    for d in (D + '/../../../grade3/social/_build', OUT):
        if os.path.exists(d + '/photos.json'): PD.update({n: (x, f'{d}/photo/{n}.jpg') for n, x in json.load(open(d + '/photos.json', encoding='utf-8')).items()})
    for f in FILES:
        sem = re.match(r'lessons(\d)_', f).group(1)
        for k, L in importlib.import_module(f).LESSONS.items():
            if only and k not in only: continue
            check(k, L)
            if 'check' in a: continue
            pics = L.get('pics', {}); svg = art(pics, L.get('look', 0)) if pics else {}
            C = {x: L[x] for x in ('explore', 'links', 'title', 'sub', 'goal', 'plan', 'intro', 'act1', 'act2', 'summary', 'quiz', 'final', 'notes')}
            C['photos'] = {n: {'name': pics[n][0], 'data': 'data:image/svg+xml;base64,' + base64.b64encode(svg[n].encode()).decode()} for n in pics}
            for n, i in L.get('photos', {}).items():          # 실제 사진: photos.json의 이름, 파일은 photo/. 출처는 화면(표지·크게 보기)에 저절로 나옴
                C['photos'][n] = {**PD[i][0], 'data': 'data:image/jpeg;base64,' + base64.b64encode(open(PD[i][1], 'rb').read()).decode()}
            out = os.path.normpath(f'{OUT}/../sem{sem}/{k}.html')
            if L.get('regions'):
                C['regions'] = dict(L['regions']); C.update({x: L[x] for x in ('regOpt', 'bookUrl') if L.get(x)})
                if any(n.startswith('busan_') for n in C['photos']): pack(C, out)          # 지역 그림이 있을 때만 눌러 담음
            js = json.dumps(C, ensure_ascii=False).replace('</', '<\\/')
            s = tpl.replace('/*@REGION@*/', rd('region.js') if L.get('regions') else '').replace('@TITLE@', L['title']).replace('@SUB@', L['sub']).replace('@GOAL@', L['goal']).replace('/*@C@*/', js).replace('@ENGINE@ ', '').replace('@TOPIC@', more(sem, k) if more else '')
            os.makedirs(os.path.dirname(out), exist_ok=True)
            open(out, 'w', encoding='utf-8').write(s); print(os.path.relpath(out, OUT), len(s))
if __name__ == '__main__': main(sys.argv[1:])
