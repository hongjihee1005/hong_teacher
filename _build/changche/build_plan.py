"""창체 연간 계획표 project/changche/plan.html — plan/(page.html·plan.css·plan.js·season.txt·base.json), 한글 파일 만들기는 app.html에서 떼어 씀"""
import json, re
from pathlib import Path
import merge
H = Path(__file__).resolve().parent; OUT = H.parent.parent / 'project' / 'changche' / 'plan.html'
rd = lambda p: (H / p).read_text('utf-8')

def data(sets=None):
    """(화면에 넣을 자료 글, 한글 파일 만들기 글) — 수업 기록장 build_log.py도 씀"""
    sets = sets or merge.load()[0]; base = json.loads(rd('plan/base.json')); sea = {}; err = []
    for l in rd('plan/season.txt').splitlines():
        if not l or l[0] == '#': continue
        a, b = l.split('|'); s, g = a.split(); sea[f'g{g}-{s}'] = [[int(x) for x in t.split(':')] for t in b.split()]
    out = {}
    for s in sets:
        if not s['done']: continue
        sid = merge.SID(s); o = sea.pop(sid, []); n = len(s['lessons'])
        if s['sub'] not in base['area']: err.append(f"{sid}: {s['sub']} 기준이 base.json에 없음"); continue
        if any(not 1 <= a <= n or b not in (3, 4, 5, 6, 7, 9, 10, 11, 12) for a, b in o) or len({a for a, _ in o}) != len(o): err.append(f'{sid}: season.txt 차시나 달')
        h = base['area'][s['sub']].get('h', 0); k = o[:base['area'][s['sub']]['n']]
        for q in (0, 1):
            if o and sum((b >= 9) == bool(q) for _, b in k) < min(h, (len(k) + 1) // 2): err.append(f'{sid}: {q + 1}학기 {h}번보다 적음')
        out[s['id']] = {'g': int(s['grade']), 'sub': s['sub'], 'l': [[l['t'], l['g']] for l in s['lessons']], 'o': o}
    if sea: err.append(f'season.txt에만 있음: {list(sea)}')
    if err: raise SystemExit('\n'.join('[문제] 연간 계획표 ' + e for e in err))
    a = rd('app.html'); i = a.index('const CRC_T')
    j = a.index('/* ---------- 기본 ---------- */'); z = a[i:j]
    k = "const scale=W/cw.reduce"; assert z.count(k) == 1  # 계획표는 칸 너비를 정해 줌
    z = z.replace(k, "if(c.cols&&c.cols.length===ncol){const q=c.cols.reduce((a,b)=>a+b,0);for(let i=0;i<ncol;i++)cw[i]=Math.floor(W*c.cols[i]/q)}" + k)
    js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    return js({**base, 'sets': out}), z

def page(d, parts, out):
    import build_play
    h = rd(d + '/page.html'); parts = (('LOGO', build_play.logo_js()), *parts)
    for k, v in parts: assert h.count('{' + k + '}') == 1, k; h = h.replace('{' + k + '}', v)
    out.write_text(h, 'utf-8')
def script(f):
    s = rd(f); assert s.count('{CORE}') == 1, f; return s.replace('{CORE}', rd('plan/core.js'))

def main(sets=None):
    d, z = data(sets)
    page('plan', (('CSS', rd('plan/plan.css')), ('DATA', d), ('ZIP', z), ('JS', script('plan/plan.js'))), OUT)
    print('연간 계획표 plan.html —', d.count('"sub":'), '묶음'); return d, z
if __name__ == '__main__': main()
