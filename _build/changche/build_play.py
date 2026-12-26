"""학생용 인터랙티브 project/changche/play/<id>.html — python3 build_play.py [g1-0-0 …]"""
import json, re, sys, base64
from pathlib import Path
import merge, quiz
H = Path(__file__).resolve().parent; OUT = H.parent.parent / 'project' / 'changche' / 'play'
rd = lambda p: (H / p).read_text('utf-8')
AC = {'생활안전': '#1F8060', '교통안전': '#2B6FB8', '폭력예방 및 신변보호': '#7A55B0', '약물 및 사이버 중독예방': '#B2591C', '재난안전': '#C2413B', '직업안전': '#7C6614', '응급처치': '#BF3F63',
      '생명존중 및 자살예방': '#2F7D7A', '감염병 교육': '#1F8060', '인성교육': '#B2591C', '학교폭력 예방교육': '#7A55B0', '장애인식 개선교육': '#2B6FB8', '장애인권교육': '#3F5FA8', '학생 인권 교육': '#9A4C8E',
      '다문화 이해교육': '#A8492F', '통일교육': '#3C6E47', '독도 교육': '#1E6C93'}
def art(): return '\n'.join(rd('art/' + f) for f in ('core.js', 'bg.js', 'props.js', 'props2.js', 'look.js', 'emph.js', 'player.js'))
TF = ('<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gowun+Dodum&display=swap">', "--tf:'Gowun Dodum';--tw:700;--tk:1.04")   # 글자체는 학습지와 같은 고운돋움 하나
LOGO = 'data:image/webp;base64,' + base64.b64encode((H / 'play' / 'logo.webp').read_bytes()).decode()
def logo_js(): return rd('art/logo.js').replace('{WEBP}', LOGO) + rd('art/tools.js') + rd('art/nav.js')   # 도구 화면마다: 로고, 도구 목록, 도구 사이 이동
def main(ids=None):
    OUT.mkdir(parents=True, exist_ok=True); n = 0
    T = rd('play/page.html'); css = rd('art/player.css') + rd('play/play.css'); js = rd('play/play.js'); A = art()
    for s in merge.load(ids)[0]:
        if not s['done']: continue
        sid = merge.SID(s); sub = {'생명존중 및 자살예방': '생명존중교육'}.get(s['sub'], s['sub'])  # 학생 화면에는 부드러운 이름
        d = {'id': sid, 'grade': s['grade'], 'sub': sub, 'logo': LOGO, 'lessons': [{'t': L['t'], 'g': L['g'], 'kw': [a.strip() for w in L['ws'] if w['k'] == 'blank' for a in re.findall(r'\[(.+?)\]', w['text'])], 'voice': L.get('voice', 0), 'vid': [{k: v[k] for k in ('s', 'art', 't', 'd') if k in v} for v in L['vid']], 'play': L['play'], **dict(zip(('qz', 'fq'), quiz.make(L, s['grade'], i)))} for i, L in enumerate(s['lessons'])]}
        h = T
        if s['area'] != '안전': h = h.replace('7대 안전교육 표준안 등 공인 기관', '공인 기관')
        for k, v in (('TITLE', f"{s['grade']}학년 {sub} · 학생용 인터랙티브 · 초등교사 홍지희"), ('DESC', f"초등 {s['grade']}학년 {sub} {len(s['lessons'])}차시 — 영상, 그림에서 찾기, 상황 고르기, 모의 체험, 퀴즈, 약속 카드"), ('LOGO', LOGO), ('TFONT', TF[0]), ('TVAR', TF[1]), ('AC', AC[s['sub']]), ('SID', s['id']), ('CSS', css), ('JS', js), ('ART', A), ('DATA', json.dumps(d, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'))):
            assert h.count('{' + k + '}') == 1, k
            h = h.replace('{' + k + '}', v)
        (OUT / f'{sid}.html').write_text(h, 'utf-8'); n += 1
    print(f'학생용 인터랙티브 {n}개')
if __name__ == '__main__': main(sys.argv[1:] or None)
