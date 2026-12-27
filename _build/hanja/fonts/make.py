#!/usr/bin/env python3
"""한자 글꼴 줄이기(2026-12-26): 13개 급의 자료·시험과 사자성어에 나오는 한자만 남긴 Noto Serif KR → 없는 글자는 JP → TC (굵기 500, SIL OFL 1.1 — LICENSE.txt).
원본은 npm @expo-google-fonts/noto-serif-kr|jp의 500Medium ttf. 급에 새 글자를 더했으면: python3 make.py <ttf 둘이 든 폴더>"""
import json, pathlib, re, sys
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H.parent))
import gen
from fontTools import subset
from fontTools.ttLib import TTFont
CJK = re.compile('[\u2e80-\u2fdf\u3400-\u9fff\uf900-\ufaff]')
need = {ord(c) for i in range(len(gen.LEVELS)) for c in CJK.findall(json.dumps(gen.level(i), ensure_ascii=False))}
need |= {ord(c) for c in CJK.findall((H.parents[1] / 'words/data/saja.txt').read_text(encoding='utf-8'))}   # 사자성어 방도 이 글꼴을 씀
print('한자', len(need))
for n in ('KR', 'JP'):
    f = next(pathlib.Path(sys.argv[1]).rglob(f'NotoSerif{n}_500Medium.ttf')); t = TTFont(f, recalcTimestamp=False); use = need & set(t.getBestCmap()); need -= use
    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = []; o.hinting = False; o.name_IDs = [0, 1, 2, 13, 14]
    if use: s = subset.Subsetter(o); s.populate(unicodes=use); s.subset(t); subset.save_font(t, H / f'serif-{n.lower()}.woff2', o)
    print(n, len(use), (H / f'serif-{n.lower()}.woff2').stat().st_size if use else 0)
print('없는 글자', ''.join(map(chr, need)))
