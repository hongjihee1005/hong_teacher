"""pic2.js가 찍은 그림의 빈 둘레를 자르고 줄여 pic2/<이름>.webp로(2026-12-28)"""
import sys, pathlib
from PIL import Image
O = pathlib.Path(__file__).resolve().parent / 'pic2'; O.mkdir(exist_ok=True)
for f in sorted(pathlib.Path(sys.argv[1]).glob('*.png')):
    im = Image.open(f).convert('RGBA'); im = im.crop(im.getchannel('A').point(lambda a: 255 if a > 50 else 0).getbbox()); im.thumbnail((140, 140), Image.LANCZOS)
    c = Image.new('RGBA', (148, 148)); c.paste(im, ((148 - im.width) // 2, (148 - im.height) // 2)); c.save(O / f'{f.stem}.webp', quality=82, method=6)
print(len(list(O.glob('*.webp'))), sum(p.stat().st_size for p in O.glob('*.webp')))
