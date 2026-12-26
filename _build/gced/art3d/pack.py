#!/usr/bin/env python3
"""찍은 png를 여백을 잘라 640×480 투명 webp로(바닥을 아래에 맞춤 — 메뉴의 마을 땅에 놓이게). python3 pack.py <png 폴더> [이름…]"""
import sys, pathlib
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(__file__).resolve().parents[3] / 'project/global/img'; (out / 's').mkdir(parents=True, exist_ok=True)
def one(f):
    im = Image.open(f).convert('RGBA'); a = im.getchannel('A').point(lambda v: 255 if v > 40 else 0); bx = a.getbbox()
    assert bx[0] > 0 and bx[1] > 0 and bx[2] < im.width and bx[3] < im.height, f'{f.stem}: 그림이 잘림'
    im = im.crop((max(0, bx[0] - 10), bx[1], min(im.width, bx[2] + 10), min(im.height, bx[3] + 14))); W, H = (480, 360) if f.stem[1] == '-' else (640, 480); k = min(W / im.width, H / im.height)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); c = Image.new('RGBA', (W, H)); c.paste(im, ((W - im.width) // 2, H - im.height)); c.save(out / f'{f.stem}.webp', quality=84, method=6); c.resize((240, 180), Image.LANCZOS).save(out / f's/{f.stem}.webp', quality=80, method=6)
if __name__ == '__main__':
    with ProcessPoolExecutor(4) as ex: list(ex.map(one, [src / f'{n}.png' for n in sys.argv[2:]] or sorted(x for x in src.glob('*.png') if x.stem != 'all')))
    print('그림', len(list(out.glob('*.webp'))), sum(x.stat().st_size for x in out.glob('*.webp')) // 1024, 'KB')
