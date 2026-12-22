#!/usr/bin/env python3
"""업무 › 법정감염병 코드 판별기 (2026-12-22 선생님 요청)

    python3 _build/disease/build.py [check]      # work/disease-code/index.html

자료 codes.tsv.gz(make_data.py가 선생님 엑셀에서 뽑음)를 그대로 base64로 넣고 브라우저가 풀어 씀(DecompressionStream).
고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py work/disease-code/index.html (자동 보완 run_all.py에도 들어 있음).
"""
import base64, gzip, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OG = ROOT / '_build' / 'origami'
rd = lambda p: pathlib.Path(p).read_text(encoding='utf-8')
DATA = HERE / 'codes.tsv.gz'


def check():
    rows = [l.split('\t') for l in gzip.decompress(DATA.read_bytes()).decode().split('\n')]
    assert all(len(r) == 4 and re.fullmatch(r'[A-Z]\d{2,5}', r[0]) and r[1] in ('', '1', '2', '3', '4') and r[2] in ('', 'N') and r[3] for r in rows)
    D = {r[0]: r for r in rows}
    assert len(D) == len(rows) == 44846 and sum(bool(r[1]) for r in rows) == 590, '코드 수가 선생님 엑셀과 다름(엑셀을 바꿨으면 이 수도 고칠 것)'
    for c, g in dict(B01='2', B019='2', B300='', B303='4', J09='1', J10='', A01='', U071='4').items():
        assert D[c][1] == g, c
    return len(rows)


def build():
    n = check()
    s = rd(HERE / 'page.html')
    rep = {'{CSS}': rd(ROOT / '_build/linktools/page.css') + '\n' + rd(HERE / 'disease.css'), '{HEADSNIP}': rd(OG / 'head_snip.html'),
           '{FOOT}': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '질병코드로 법정감염병 표시를 찾아보는 업무 도구입니다.')
                     + rd(OG / 'home.html').replace('{HOME}', '../../index.html'),
           '{N}': f'{n:,}', '{APP}': rd(HERE / 'disease.js'), '{DATA}': base64.b64encode(DATA.read_bytes()).decode()}
    for k, v in rep.items(): s = s.replace(k, v)
    assert '종이접기 자료' not in s
    out = ROOT / 'work' / 'disease-code' / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda t: re.sub(r'<!--hj-c(?:theme|icons|emfont)-->.*?<!--/hj-c(?:theme|icons|emfont)-->|<!--hj-emfont-->.*?<!--/hj-emfont-->', '', t, flags=re.S)
    if strip(old) == strip(s): return False
    out.write_text(s, encoding='utf-8'); return True


if __name__ == '__main__':
    if sys.argv[1:] == ['check']: print('점검 통과: 코드', check(), '개')
    else: print('법정감염병 코드 판별기', '다시 만듦' if build() else '바뀐 것 없음')
