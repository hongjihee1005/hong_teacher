"""python3 pack.py <찍은 폴더> [지형 earth-topology.png] → ../img/map/*.webp (지형 자료는 npm three-globe 꾸러미의 example/img, NASA)"""
import sys, numpy as np
from pathlib import Path
from PIL import Image
S = Path(sys.argv[1]); O = Path(__file__).resolve().parent.parent / 'img/map'; O.mkdir(parents=True, exist_ok=True)
for f in sorted(S.glob('*_?.png')):
    m = Image.open(f).convert('RGBA')
    if f.stem.endswith('_s'): m.convert('RGB').resize((616, 440), Image.LANCZOS).save(O / (f.stem + '.webp'), quality=82, method=6); continue
    if f.stem[:4] == 'cont' or f.stem == 'profile_w': m.resize((1300, 420) if f.stem == 'profile_w' else (880, round(m.height * 880 / m.width)), Image.LANCZOS).save(O / (f.stem + '.webp'), quality=84, method=6); continue
    m = m.crop(m.getchannel('A').point(lambda v: 255 if v > 6 else 0).getbbox()); m.thumbnail((420, 420), Image.LANCZOS); m.save(O / (f.stem + '.webp'), quality=86, method=6)
if len(sys.argv) > 2:  # 우리나라 높낮이: draw_geo.js B.kor의 상자(경도 123.7~132.5, 위도 32.8~43.25)와 같은 범위
    t = Image.open(sys.argv[2]).convert('L'); W, H = t.size; x = lambda l: (l + 180) / 360 * W; y = lambda a: (90 - a) / 180 * H
    g = t.transform((700, 1050), Image.EXTENT, (x(123.7), y(43.25), x(132.5), y(32.8)), Image.BICUBIC); h = np.asarray(g, np.float32); h = np.clip(h / 78, 0, 1) ** .62
    n = np.random.RandomState(3).rand(132, 88).astype(np.float32); n = np.asarray(Image.fromarray((n * 255).astype(np.uint8)).resize((700, 1050), Image.BICUBIC), np.float32) / 255; h2 = h + (n - .5) * .16 * h
    gy, gx = np.gradient(h2); sh = np.clip(1 - (gx + gy) * 15, .72, 1.22); K = [0, .16, .34, .52, .72, 1]; C = np.array([[176, 214, 146], [205, 224, 158], [240, 224, 152], [228, 181, 110], [193, 128, 72], [140, 82, 46]]) / 255
    c = np.stack([np.interp(h, K, C[:, i]) for i in range(3)], -1) * sh[..., None]; Image.fromarray((np.clip(c, 0, 1) * 255).astype(np.uint8)).save(O / 'korea_relief.webp', quality=84, method=6)
print({f.name: f.stat().st_size // 1024 for f in sorted(O.iterdir())})
