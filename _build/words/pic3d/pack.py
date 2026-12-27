#!/usr/bin/env python3
"""찍은 말 그림 → common/words/img/<영역 첫 글자><번호 세 자리>.webp(640×480, 투명). python3 _build/words/pic3d/pack.py <폴더>"""
import pathlib, re, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
H = pathlib.Path(__file__).resolve().parents[1]; O = H.parents[1] / 'common/words/img'; O.mkdir(parents=True, exist_ok=True)
def one(q): Image.open(q[0]).convert('RGBA').resize((640, 480), Image.LANCZOS).save(q[1], quality=82, method=4)
if __name__ == '__main__':
    J = []
    for a in ('proverb', 'idiom', 'saja'):
        L = [l.split('|')[0].replace('/', ' ') for l in (H / f'data/{a}.txt').read_text(encoding='utf-8').splitlines() if l and l[0] != '#']
        J += [(pathlib.Path(sys.argv[1]) / f'{t}.png', O / f'{a[0]}{i + 1:03d}.webp') for i, t in enumerate(L) if (pathlib.Path(sys.argv[1]) / f'{t}.png').exists()]
    with ProcessPoolExecutor(4) as ex: list(ex.map(one, J))
    print('말 그림', len(J), '장, 모두', len(list(O.glob('*.webp'))), '장', sum(f.stat().st_size for f in O.glob('*.webp')) // 1024, 'KB')
