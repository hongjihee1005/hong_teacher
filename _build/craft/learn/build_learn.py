#!/usr/bin/env python3
"""계절·행사 만들기 › 교과 학습 도안 쪽 (2026-12-21)

수업 시간에 만들면서 배우는 1~6학년 교과 학습 도안(색칠·만들기).
새 도안이 나오면:
    python3 _build/craft/learn/build_learn.py --src /mnt/project-files/학습도안
      · <src>/제작리스트.md 의 표(순서·과목·학년·단원·도안·종류·배우는 것)와
        <src>/NN_과목_제목/ 안의 'NN_쪽이름_컬러.png'·'NN_쪽이름_흑백.png'를 읽어요.
      · --upto N 을 붙이면 N번까지만 넣어요(아직 올리기로 하지 않은 도안은 빼요).
      · 그림은 craft/learn/lNN/ 에 줄여 넣고(컬러 jpg, 흑백 png), 목록은 _build/craft/learn/data.json 에 적어요.
--src 없이 돌리면 data.json만으로 craft/learn.html을 다시 만들어요.
고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py craft/learn.html
"""
import json, pathlib, sys, re
HERE = pathlib.Path(__file__).resolve().parent
CR = HERE.parent
ROOT = CR.parents[1]
OG = ROOT / '_build' / 'origami'
rd = lambda p: pathlib.Path(p).read_text(encoding='utf-8')
import importlib.util as _U
_sp = _U.spec_from_file_location('cr_build', CR / 'build.py'); _m = _U.module_from_spec(_sp); _sp.loader.exec_module(_m); _crcss = _m.css
DATA = HERE / 'data.json'
# 학년 범위가 표 글과 다른 것(도안 안에 다른 학년 쪽이 더 있는 것)
GRADES = {6: [1, 2, 3, 4, 5, 6], 24: [1, 2, 3, 4, 5, 6], 12: [1, 2], 29: [1, 2]}
SUBJ = {'통합(슬기)': '통합', '한국사': '사회'}

def grades_of(n, txt, kind):
    if n in GRADES: return GRADES[n]
    if '1~6학년 단계' in kind: return [1, 2, 3, 4, 5, 6]
    m = re.search(r'(\d)~(\d)학년', txt)
    if m: return list(range(int(m[1]), int(m[2]) + 1))
    m = re.search(r'(\d)학년', txt)
    return [int(m[1])] if m else [1, 2, 3, 4, 5, 6]

def grab(src, upto=999):
    from PIL import Image
    rows = [l for l in rd(src / '제작리스트.md').splitlines() if re.match(r'^\|\s*\d+\s*\|', l)]
    data = []
    for l in rows:
        c = [x.strip() for x in l.strip('|').split('|')]
        n, subj, unit, name, kind, learn = int(c[0]), c[2], c[3], c[4], c[5], c[6]
        if n > upto: continue
        unit = re.sub(r'\(2015 개정 기준.*?\)', '', unit).strip()
        ds = [p for p in src.glob(f'{n:02d}_*') if p.is_dir() and any(p.glob('[0-9][0-9]_*_컬러.png'))]  # 이름이 바뀐 옛 빈 폴더는 빼요
        d = max(ds, key=lambda p: p.stat().st_mtime) if ds else None
        if not d: continue
        pages = []
        for co in sorted(d.glob('[0-9][0-9]_*_컬러.png')):
            if co.name.startswith('00_'): continue
            bw = co.with_name(co.name.replace('_컬러.png', '_흑백.png'))
            if not bw.exists(): continue
            pages.append((re.sub(r'^\d\d_|_컬러\.png$', '', co.name).replace('_', ' '), co, bw))
        lid = f'l{n:02d}'; out = ROOT / 'craft' / 'learn' / lid; out.mkdir(parents=True, exist_ok=True)
        for i, (_, co, bw) in enumerate(pages, 1):
            Image.open(bw).convert('L').quantize(16).save(out / f'p{i}_bw.png', optimize=True)
            c2 = Image.open(co).convert('RGB')
            c2.save(out / f'p{i}_color.jpg', quality=82, optimize=True, progressive=True)
            if i == 1: c2.resize((420, 594), Image.LANCZOS).save(out / 'thumb.jpg', quality=78, optimize=True, progressive=True)
        data.append({'id': lid, 'n': n, 'subj': SUBJ.get(subj, subj), 'subjFull': subj, 'unit': unit, 'name': name, 'kind': kind,
                     'learn': learn, 'grades': grades_of(n, unit, kind), 'pages': [p[0] for p in pages]})
        print('넣음:', n, name, len(pages), '쪽')
    DATA.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding='utf-8')

def page():
    data = json.loads(rd(DATA))
    rep = {'{CSS}': _crcss(HERE / 'learn.css'), '{HEADSNIP}': rd(OG / 'head_snip.html'),
           '{FOOT}': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '수업 시간에 만들면서 배우는 1~6학년 교과 학습 도안입니다.'),
           '{HOMEFRAG}': rd(OG / 'home.html').replace('{HOME}', '../index.html'),
           '{DATA}': 'window.LG=' + json.dumps(data, ensure_ascii=False) + ';', '{APP}': rd(HERE / 'learn_app.js')}
    s = rd(HERE / 'learn_page.html')
    for k, v in rep.items(): s = s.replace(k, v)
    out = ROOT / 'craft' / 'learn.html'
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda t: re.sub(r'<!--hj-c(?:theme|icons|emfont)-->.*?<!--/hj-c(?:theme|icons|emfont)-->|<!--hj-emfont-->.*?<!--/hj-emfont-->', '', t, flags=re.S)
    if strip(old) != strip(s): out.write_text(s, encoding='utf-8'); print('craft/learn.html 다시 만듦')

if __name__ == '__main__':
    upto = int(sys.argv[sys.argv.index('--upto') + 1]) if '--upto' in sys.argv else 999
    if '--src' in sys.argv: grab(pathlib.Path(sys.argv[sys.argv.index('--src') + 1]), upto)
    page()
