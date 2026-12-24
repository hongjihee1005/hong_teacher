"""학생용 인터랙티브 project/changche/play/<id>.html — python3 build_play.py [g1-0-0 …]"""
import json, sys, base64
from pathlib import Path
import merge
H = Path(__file__).resolve().parent; OUT = H.parent.parent / 'project' / 'changche' / 'play'
rd = lambda p: (H / p).read_text('utf-8')
AC = {'생활안전': '#1F8060', '교통안전': '#2B6FB8', '폭력예방 및 신변보호': '#7A55B0', '약물 및 사이버 중독예방': '#B2591C', '재난안전': '#C2413B', '직업안전': '#7C6614', '응급처치': '#BF3F63'}
def art(): return '\n'.join(rd('art/' + f) for f in ('core.js', 'bg.js', 'props.js', 'player.js'))
def main(ids=None):
    OUT.mkdir(parents=True, exist_ok=True); n = 0
    logo = 'data:image/webp;base64,' + base64.b64encode((H / 'play' / 'logo.webp').read_bytes()).decode()
    T = rd('play/page.html'); css = rd('art/player.css') + rd('play/play.css'); js = rd('play/play.js'); A = art()
    for s in merge.load(ids)[0]:
        if not s['done']: continue
        sid = merge.SID(s)
        d = {'id': sid, 'grade': s['grade'], 'sub': s['sub'], 'logo': logo, 'lessons': [{'t': L['t'], 'g': L['g'], 'voice': L.get('voice', 0), 'vid': [{k: v[k] for k in ('s', 'art', 't', 'd') if k in v} for v in L['vid']], 'play': L['play']} for L in s['lessons']]}
        h = T
        for k, v in (('TITLE', f"{s['grade']}학년 {s['sub']} · 학생용 인터랙티브 · 초등교사 홍지희"), ('DESC', f"초등 {s['grade']}학년 {s['sub']} 6차시 — 영상, 그림에서 찾기, 상황 고르기, 모의 체험, 퀴즈, 약속 카드"), ('AC', AC[s['sub']]), ('SID', s['id']), ('CSS', css), ('JS', js), ('ART', A), ('DATA', json.dumps(d, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'))):
            assert h.count('{' + k + '}') == 1, k
            h = h.replace('{' + k + '}', v)
        (OUT / f'{sid}.html').write_text(h, 'utf-8'); n += 1
    print(f'학생용 인터랙티브 {n}개')
if __name__ == '__main__': main(sys.argv[1:] or None)
