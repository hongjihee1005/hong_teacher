"""python3 _build/lifemath/art3d/pack.py <폴더> — shoot.js가 찍은 그림을 project/lifemath/img/*.webp로"""
import sys, pathlib
from PIL import Image
D = pathlib.Path(sys.argv[1]); O = pathlib.Path(__file__).resolve().parents[3] / 'project/lifemath/img'; O.mkdir(exist_ok=True); n = 0
for f in sorted(D.glob('[hbfei]-*.png')):
    im = Image.open(f); k = f.stem[0]
    if k == 'b': im.convert('RGB').save(O / f'{f.stem}.webp', quality=82, method=6)
    else:
        im = im.convert('RGBA')
        if k == 'h':   # 다섯 집이 같은 땅에 서게 같은 자리로 자름
            im = im.crop((0, 110, 1000, 960))
        im.save(O / f'{f.stem}.webp', quality=86, method=6, alpha_quality=92)
    n += 1
print(n, '장', sum(p.stat().st_size for p in O.glob('*.webp')) // 1024, 'KB')
