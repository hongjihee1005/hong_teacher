#!/usr/bin/env python3
"""타자 연습 그림 → common/typing/img. DIR=_build/typing/pic3d node _build/words/pic3d/shoot.js <폴더> → python3 _build/typing/pic3d/pack.py <폴더>
달리는 친구(ka·kb·ea·eb·kc·ec)와 낙하산 선물(d0~d4)은 그림자를 지우고 바짝 잘라 냄(달리는 두 장은 같은 크기)."""
import pathlib, sys
from PIL import Image
S = pathlib.Path(sys.argv[1]); O = pathlib.Path(__file__).resolve().parents[3] / 'common/typing/img'; O.mkdir(parents=True, exist_ok=True)
def op(n):
    a = Image.open(S / f'{n}.png').convert('RGBA'); r, g, b, m = a.split(); a.putalpha(m.point(lambda v: 0 if v < 90 else v)); return a
for grp, h in ((['ka', 'kb'], 260), (['ea', 'eb'], 260), (['kc'], 420), (['ec'], 420), *[([f'd{i}'], 220) for i in range(5)]):
    L = [op(n) for n in grp]; bs = [x.getbbox() for x in L]; b = (min(x[0] for x in bs), min(x[1] for x in bs), max(x[2] for x in bs), max(x[3] for x in bs))
    for n, x in zip(grp, L): x = x.crop(b); x.resize((round(x.width * h / x.height), h), Image.LANCZOS).save(O / f'{n}.webp', quality=86, method=4)
for n in ('game',): Image.open(S / f'{n}.png').convert('RGBA').resize((640, 480), Image.LANCZOS).save(O / f'{n}.webp', quality=84, method=4)
print(sum(f.stat().st_size for f in O.glob('*.webp')) // 1024, 'KB')
