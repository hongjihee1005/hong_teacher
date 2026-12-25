#!/usr/bin/env python3
"""그림 모으기: sheet.py <폴더> <앞글자> <나갈 png> [칸 수=4] [칸 너비=480]"""
import sys, glob, os
from PIL import Image, ImageDraw
d, pre, out = sys.argv[1:4]; n = int(sys.argv[4]) if len(sys.argv) > 4 else 4; w = int(sys.argv[5]) if len(sys.argv) > 5 else 480
F = sorted(glob.glob(os.path.join(d, pre + '*.png'))); I = []
for f in F:
    im = Image.open(f).convert('RGB'); im = im.resize((w, im.height * w // im.width)); ImageDraw.Draw(im).text((4, 2), os.path.basename(f), fill=(200, 0, 0)); I.append(im)
h = max(i.height for i in I); r = (len(I) + n - 1) // n; S = Image.new('RGB', (n * (w + 6), r * (h + 6)), 'white')
for k, i in enumerate(I): S.paste(i, (k % n * (w + 6), k // n * (h + 6)))
S.save(out); print(out, len(I))
