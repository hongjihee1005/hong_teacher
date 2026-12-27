#!/usr/bin/env python3
"""계절·행사 만들기 › 24절기 색칠 도안 쪽 (2026-12-20)

새 절기 도안이 나오면:
    python3 _build/craft/jeolgi/build_jeolgi.py --src /mnt/project-files/24절기
      · <src> 아래 어디든 '학년별/<절기>_<N>학년_흑백_색칠판.png'와 '..._컬러_참고판.jpg'가 있으면 그 절기를 넣어요.
      · <src>/코드/cfg_<절기>.js가 있으면 한자·날짜·학년별 글을 읽어 와요.
      · 그림은 craft/jeolgi/jNN/ 에 줄여 넣고, 목록은 _build/craft/jeolgi/data.json 에 적어요.
--src 없이 돌리면 data.json만으로 craft/jeolgi.html을 다시 만들어요.
고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py craft/jeolgi.html
"""
import json, pathlib, subprocess, sys, re
HERE = pathlib.Path(__file__).resolve().parent
CR = HERE.parent
ROOT = CR.parents[1]
OG = ROOT / '_build' / 'origami'
rd = lambda p: pathlib.Path(p).read_text(encoding='utf-8')
import importlib.util as _U
_sp = _U.spec_from_file_location('cr_build', CR / 'build.py'); _m = _U.module_from_spec(_sp); _sp.loader.exec_module(_m); _crcss = _m.css
NAMES = ['입춘', '우수', '경칩', '춘분', '청명', '곡우', '입하', '소만', '망종', '하지', '소서', '대서',
         '입추', '처서', '백로', '추분', '한로', '상강', '입동', '소설', '대설', '동지', '소한', '대한']
SEASON = lambda i: ['봄', '여름', '가을', '겨울'][(i - 1) // 6]
KOR = ['', '첫', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열', '열한', '열두', '열세', '열네', '열다섯', '열여섯', '열일곱', '열여덟', '열아홉', '스무', '스물한', '스물두', '스물세', '스물네']
DATA = HERE / 'data.json'

def grab(src):
    from PIL import Image
    data = json.loads(rd(DATA)) if DATA.exists() else []
    have = {d['name']: d for d in data}
    for i, nm in enumerate(NAMES, 1):
        gs = {}
        for g in range(1, 7):
            # '<절기>_민화_1-6학년/학년별/' 안 파일을 먼저, 없으면 가장 최근 파일(예시·시험 폴더는 옛 판)
            pick = lambda fs: sorted(fs, key=lambda f: (f.parent.parent.name == f'{nm}_민화_1-6학년', f.stat().st_mtime))[-1] if fs else None
            bw = pick(list(src.rglob(f'학년별/{nm}_{g}학년_흑백_색칠판.png')))
            co = pick(list(src.rglob(f'학년별/{nm}_{g}학년_컬러_참고판.jpg')))
            if bw and co: gs[g] = (bw, co)
        if len(gs) < 6: continue
        jid = f'j{i:02d}'; out = ROOT / 'craft' / 'jeolgi' / jid; out.mkdir(parents=True, exist_ok=True)
        for g, (bw, co) in gs.items():
            im = Image.open(bw).convert('L').resize((1654, 2339), Image.LANCZOS).quantize(16)
            im.save(out / f'g{g}_bw.png', optimize=True)
            c = Image.open(co).convert('RGB')
            c.resize((1240, 1754), Image.LANCZOS).save(out / f'g{g}_color.jpg', quality=82, optimize=True, progressive=True)
            c.resize((480, 679), Image.LANCZOS).save(out / f'g{g}_thumb.jpg', quality=78, optimize=True, progressive=True)
        d = {'id': jid, 'n': i, 'name': nm, 'season': SEASON(i), 'hanja': '', 'date': '', 'lines': {}}
        cfg = src / '코드' / f'cfg_{nm}.js'
        if cfg.exists():
            j = subprocess.run(['node', '-e', f"const c=require({json.dumps(str(cfg))});const o={{hanja:c.hanja||'',date:c.sub1||'',lines:{{}}}};for(const g in (c.grades||{{}}))o.lines[g]=c.grades[g].lines||[];console.log(JSON.stringify(o))"],
                               capture_output=True, text=True)
            if j.returncode == 0: d.update(json.loads(j.stdout))
        have[nm] = d
        print('넣음:', nm)
    data = sorted(have.values(), key=lambda d: d['n'])
    DATA.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding='utf-8')

def page():
    data = json.loads(rd(DATA))
    for d in data: d['ord'] = f"{KOR[d['n']]} 번째 절기"
    # 계절 메뉴: 봄·여름·가을·겨울마다 절기 6개, 도안이 없는 절기는 화면에서 '준비 중' (2026-12-22)
    seasons = [{'key': k, 'name': nm, 'range': rg, 'acc': ac,
                'terms': [{'id': f'j{i:02d}', 'name': NAMES[i - 1], 'ord': f"{KOR[i]} 번째 절기"} for i in range(si * 6 + 1, si * 6 + 7)]}
               for si, (k, nm, rg, ac) in enumerate([('spring', '봄', '입춘부터 곡우까지, 2월 초~4월 무렵', '#3F8F4E'),
                                                      ('summer', '여름', '입하부터 대서까지, 5월 초~7월 무렵', '#1F7A9E'),
                                                      ('autumn', '가을', '입추부터 상강까지, 8월 초~10월 무렵', '#B4572A'),
                                                      ('winter', '겨울', '입동부터 대한까지, 11월 초~1월 무렵', '#4B5BA6')])]
    sys.path.insert(0, str(CR)); import build as _b
    rep = {'{MONNAV}': _b.monnav('jeolgi'), '{CSS}': _crcss(HERE / 'jeolgi.css'), '{HEADSNIP}': rd(OG / 'head_snip.html'),
           '{FOOT}': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '절기마다 우리 풍속을 민화 그림체로 그린 1~6학년 색칠 도안입니다.'),
           '{HOMEFRAG}': rd(OG / 'home.html').replace('{HOME}', '../index.html'),
           '{DATA}': 'window.JG=' + json.dumps(data, ensure_ascii=False) + ';window.JS=' + json.dumps(seasons, ensure_ascii=False) + ';', '{APP}': rd(HERE / 'jeolgi_app.js')}
    s = rd(HERE / 'jeolgi_page.html')
    for k, v in rep.items(): s = s.replace(k, v)
    out = ROOT / 'craft' / 'jeolgi.html'
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda t: re.sub(r'<!--hj-c(?:theme|icons|emfont)-->.*?<!--/hj-c(?:theme|icons|emfont)-->|<!--hj-emfont-->.*?<!--/hj-emfont-->', '', t, flags=re.S)
    if strip(old) != strip(s): out.write_text(s, encoding='utf-8'); print('craft/jeolgi.html 다시 만듦')

if __name__ == '__main__':
    if '--src' in sys.argv: grab(pathlib.Path(sys.argv[sys.argv.index('--src') + 1]))
    page()
