#!/usr/bin/env python3
"""4학년 사회 차시 수업. python3 build.py [키…] · check는 점검만. 나온 HTML(../sem2/uN-lM.html)은 직접 고치지 마세요."""
import os, sys, json, base64, subprocess, importlib, re
sys.dont_write_bytecode = True
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
FILES = ['lessons2_u1', 'lessons2_u2', 'lessons2_u3']          # 단원 원본. 'lessons<학기>_u<단원>'
CIR = '①②③④⑤'

def art(pics, look):
    r = subprocess.run(['node', D + '/art.js'], input=json.dumps({'look': look, 'p': {k: v[1] for k, v in pics.items()}}), capture_output=True, text=True)
    if r.returncode: raise SystemExit('\n'.join(x for x in r.stderr.split('\n') if 'Error' in x))
    return json.loads(r.stdout)

def check(k, L):
    bad = []
    pk = set(L.get('pics', {})); used = set()
    for c in L['intro']['cards'] + L['explore']['cards'] + L['act1']['items']:
        if c.get('p'): used.add(c['p'])
    used |= {p['ph'] for p in L['act2']['problems'] if p.get('ph')}
    if used - pk: bad.append(f'그림 없음 {used - pk}')
    if pk - used: bad.append(f'안 쓰는 그림 {pk - used}')
    bins = {b['k'] for b in L['act1']['bins']}
    for i in L['act1']['items']:
        if i['k'] not in bins: bad.append('활동 1 답 ' + i['x'])
    if {i['k'] for i in L['act1']['items']} != bins: bad.append('한 번도 안 나오는 상자')
    for p in L['act2']['problems']:
        if p.get('w'): continue
        o = [x['k'] for x in p.get('options') or L['act2']['options']]
        if len(set(o)) != len(o) or not set(p['a']) < set(o): bad.append('활동 2 ' + p['t'])
    for q in L['quiz']:
        if len(set(q['o'])) != 4 or not 0 <= q['a'] < 4: bad.append('확인 문제 ' + q['q'])
    if len(L['plan']) != 5 or sum(int(re.search(r'(\d+)분$', x).group(1)) for x in L['plan']) != 40 * L.get('hours', 1): bad.append('시간 합')
    if set(L['notes']) != set('012345'): bad.append('교사 안내 여섯 쪽')
    if bad: raise SystemExit(f'[문제] {k}: ' + ' / '.join(bad))

def main(a, FILES=FILES, OUT=D):          # 5학년(grade5/social/_build)도 이 틀을 함께 씀
    tpl = open(D + '/tpl.html', encoding='utf-8').read(); only = [x for x in a if x != 'check']
    for f in FILES:
        sem = re.match(r'lessons(\d)_', f).group(1)
        for k, L in importlib.import_module(f).LESSONS.items():
            if only and k not in only: continue
            check(k, L)
            if 'check' in a: continue
            pics = L.get('pics', {}); svg = art(pics, L.get('look', 0)) if pics else {}
            C = {x: L[x] for x in ('explore', 'links', 'title', 'sub', 'goal', 'plan', 'intro', 'act1', 'act2', 'summary', 'quiz', 'final', 'notes')}
            C['photos'] = {n: {'name': pics[n][0], 'data': 'data:image/svg+xml;base64,' + base64.b64encode(svg[n].encode()).decode()} for n in pics}
            js = json.dumps(C, ensure_ascii=False).replace('</', '<\\/')
            s = tpl.replace('@TITLE@', L['title']).replace('@SUB@', L['sub']).replace('@GOAL@', L['goal']).replace('/*@C@*/', js).replace('@ENGINE@ ', '')
            out = os.path.normpath(f'{OUT}/../sem{sem}/{k}.html'); os.makedirs(os.path.dirname(out), exist_ok=True)
            open(out, 'w', encoding='utf-8').write(s); print(os.path.relpath(out, OUT), len(s))
if __name__ == '__main__': main(sys.argv[1:])
