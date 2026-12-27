"""점수판의 문 사진 묶기: python3 _build/escape/board/pack.py <shoot.js가 찍은 폴더> → project/escape/door/<방>_0.webp(닫힘)·<방>_1.webp(열림), 760 × 760"""
import sys, pathlib
from PIL import Image
OUT = pathlib.Path(__file__).resolve().parents[3] / 'project/escape/door'; t = 0
for p in sorted(pathlib.Path(sys.argv[1]).glob('*_[01].png')):
    q = OUT / (p.stem + '.webp'); Image.open(p).convert('RGB').resize((760, 760), Image.LANCZOS).save(q, quality=80, method=6); t += q.stat().st_size
print('문 사진', len(list(OUT.glob('*_[01].webp'))), '장', round(t / 1e6, 2), 'MB')
