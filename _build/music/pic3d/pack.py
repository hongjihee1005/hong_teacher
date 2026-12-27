#!/usr/bin/env python3
"""음악이론(t01~t22)·음악 감상실(w01~w25) 그림 → common/music/img · common/listen/img (640×480 투명 webp)
DIR=_build/music/pic3d NODE_PATH=<three·esbuild>:<playwright> node _build/words/pic3d/shoot.js <폴더> [t01 w03 …] → python3 _build/music/pic3d/pack.py <폴더>"""
import pathlib, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
R = pathlib.Path(__file__).resolve().parents[3]
def one(f):
    o = R / 'common' / ('music' if f.stem[0] == 't' else 'listen') / 'img' / f'{f.stem}.webp'; o.parent.mkdir(exist_ok=True)
    Image.open(f).convert('RGBA').save(o, quality=82, method=4); return o.stat().st_size
if __name__ == '__main__':
    with ProcessPoolExecutor(4) as ex: L = list(ex.map(one, sorted(p for p in pathlib.Path(sys.argv[1]).glob('[tw][0-9][0-9].png'))))
    print('음악 그림', len(L), '장', sum(L) // 1024, 'KB')
