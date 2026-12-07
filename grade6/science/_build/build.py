#!/usr/bin/env python3
"""6학년 과학 · 홍지희 선생님 버전(실험·탐구 중심) 만들기 — 3-2 홍지희 버전 틀(grade3/science/_build_hong2)을 그대로 씀
사용법: python3 build.py            -> lessons_u*.py 의 모든 차시를 ../sem1-hong/ 에 만듦
        python3 build.py sci61-u1-l2 -> 그 차시만
- 사진: 이 환경에서 위키미디어를 받을 수 없어(2026-10-24) photos 값에 {'svg': '<svg …>', 'name': …}로 직접 그린 그림을 넣을 수 있습니다.
  위키미디어 사진('File:….jpg')은 캐시(_build/wmcache)에 있을 때만 씁니다.
        python3 build.py u1-l2      -> 그 차시만
        SEM=2 python3 build.py [sci62-u2-l2 …] -> 2학기(lessons2_uN.py → ../sem2-hong/)
- 화면 틀·엔진: 사회 선생님 버전(grade3/social/sem1-hong) 것을 그대로 쓰고(shell_head/tail, engine_social.js),
  과학 단계 3가지(pred 예상하기 · lab 실험하고 기록하기 · pvr 예상과 결과 비교)를 engine_science.js 에 더했습니다.
- 차시 내용은 lessons_u1.py … 의 LESSONS 목록만 고칩니다. photos 값은 위키미디어 공용 파일 이름("File:….jpg")이고,
  빌드할 때 wm.py 로 받아(캐시) base64로 넣습니다.
"""
import json, os, sys, base64, importlib, glob
B = os.path.dirname(os.path.abspath(__file__))
SEM = '2' if 'sem2' in sys.argv else os.environ.get('SEM', '1')  # 'sem2' 인자도 됨(자동 보완 run_all.py용)
sys.argv = [a for a in sys.argv if a != 'sem2']
# 2학기는 SEM=2: lessons2_uN.py·examples2_uN.py → ../sem2-hong/, 키 sci{학년}2-
LP, EP = ('lessons_u', 'examples_u') if SEM == '1' else ('lessons2_u', 'examples2_u')
G = os.path.basename(os.path.dirname(os.path.dirname(B))).replace('grade', '')  # 학년은 경로에서 읽음
OUT = os.path.join(B, '..', f'sem{SEM}-hong')
sys.path.insert(0, B)
import wm  # noqa
sys.path.insert(0, os.path.join(B, '..', '..', '..', '_build', 'explore'))
import hong_links  # noqa — 실험 단계 → 탐구 실험관 바로 가기(_build/explore/hong_links.py)

head = open(os.path.join(B, 'shell_head.html'), encoding='utf-8').read()
tail = open(os.path.join(B, 'shell_tail.html'), encoding='utf-8').read()
eng = open(os.path.join(B, 'engine_social.js'), encoding='utf-8').read() + open(os.path.join(B, 'engine_science.js'), encoding='utf-8').read() + open(os.path.join(B, 'engine_lab2.js'), encoding='utf-8').read() + open(os.path.join(B, 'engine_ex.js'), encoding='utf-8').read()
css = open(os.path.join(B, 'science.css'), encoding='utf-8').read() + open(os.path.join(B, 'lab2.css'), encoding='utf-8').read() + open(os.path.join(B, 'ex.css'), encoding='utf-8').read()


def photo(key, spec):
    if isinstance(spec, str):
        spec = {'f': spec}
    if 'svg' in spec:  # 직접 그린 그림(SVG)
        svg = spec['svg'] if 'xmlns=' in spec['svg'] else spec['svg'].replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"', 1)
        return {'name': spec.get('name', key), 'data': 'data:image/svg+xml;base64,' + base64.b64encode(svg.encode()).decode(),
                'lic': 'CC0', 'artist': '초등교사 홍지희', 'title': spec.get('name', key) + ' (그림)', 'page': ''}
    m, fn = wm.fetch(spec['f'])
    return {'name': spec.get('name', key), 'data': 'data:image/jpeg;base64,' + base64.b64encode(open(fn, 'rb').read()).decode(),
            'lic': m['license'], 'artist': spec.get('artist') or m['artist'], 'title': m['title'].replace('File:', ''), 'page': m['page']}


def build(L, topic):
    C = dict(L)
    C['topic'] = topic
    C['photos'] = {k: photo(k, v) for k, v in L.get('photos', {}).items()}
    js = json.dumps(C, ensure_ascii=False).replace('</', '<\\/')
    h = head.replace('__TITLE__', L['title']).replace('</style>', css + '</style>', 1)
    html = h + '<script>\nconst C=' + js + ';\n' + eng + '</script>' + tail
    # 사이트 공통 조각(연락처 줄·홈 단추): CLAUDE.md '모든 자료 페이지가 지켜야 할 것'
    sn = open(os.path.join(B, 'site_snippets.html'), encoding='utf-8').read()
    css_, rest = sn.split('<!--CONTACT-->')
    cp_, home_ = rest.split('<!--HOME-->')
    css_ = css_.replace('<!--CSS-->', '').strip(); cp_ = cp_.strip(); home_ = home_.strip()
    html = html.replace('</head>', css_ + '</head>', 1)
    html = html.replace('<p>만든 사람: 초등교사 홍지희</p>', '<p>만든 사람: 초등교사 홍지희</p>' + cp_, 1)
    k = html.rfind('</body>'); html = html[:k] + home_ + html[k:]
    os.makedirs(OUT, exist_ok=True)
    open(os.path.join(OUT, L['file']), 'w', encoding='utf-8').write(html)
    print('만듦', L['file'], '%.0f KB' % (len(html.encode()) / 1024))


if __name__ == '__main__':
    only = sys.argv[1:]
    units = {k.split('-')[1][1:] for k in only if k.startswith(f'sci{G}{SEM}-u')}  # 고른 차시의 단원 파일만 읽음(다른 작업자 파일이 고치는 중이어도 안전)
    for mod in sorted(glob.glob(os.path.join(B, LP + '*.py'))):
        if units and os.path.basename(mod)[len(LP):-3] not in units:
            continue
        M = importlib.import_module(os.path.basename(mod)[:-3])
        topic = M.TOPIC
        ex_mod = EP + os.path.basename(mod)[len(LP):-3]
        EX = importlib.import_module(ex_mod).EX if os.path.exists(os.path.join(B, ex_mod + '.py')) else {}
        for L in M.LESSONS:  # 사고전략 칸별 예시(engine_ex.js) — 단계 이름으로 찾아 hints로 넣음
            for t, v in EX.get(L['lessonKey'], {}).items():
                hit = [s for s in L['steps'] if s['t'] == t]
                assert len(hit) == 1, (L['lessonKey'], t, len(hit))
                assert all(len(c) in (0, 2) for c in v), (L['lessonKey'], t, '칸마다 예시 2개')
                hit[0]['hints'] = v
        hong_links.apply(M.LESSONS)
        topic['map'] = [{'s': L['soop'], 'f': L['file'], 'n': L['short'], 't': L['title'].split(' ', 1)[-1]} for L in M.LESSONS]
        for L in M.LESSONS:
            if not only or L['lessonKey'] in only:
                build(L, topic)
