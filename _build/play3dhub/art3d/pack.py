"""찍은 png → project/play3d/img/<놀이>.webp(바닥을 아래에 맞춤, 520×400), 방탈출은 진짜 방 안 문 사진에서 문 둘레만. python3 _build/play3dhub/art3d/pack.py <png 폴더>"""
import sys, pathlib, numpy as np
from PIL import Image
R = pathlib.Path(__file__).resolve().parents[3]; O = R / 'project/play3d/img'; O.mkdir(parents=True, exist_ok=True); W, H = 520, 400; (R / 'online').mkdir(exist_ok=True)
for f in sorted(pathlib.Path(sys.argv[1]).glob('*.png')):
    if f.stem == 'tv':   # 온라인 체험관 — 크게
        im = Image.open(f).convert('RGBA'); b = im.getchannel('A').point(lambda v: 255 if v > 90 else 0).getbbox(); im.crop((max(0, b[0] - 20), max(0, b[1] - 6), min(im.width, b[2] + 90), min(im.height, b[3] + 24))).save(R / 'online/tv.webp', quality=86, method=4); continue
    im = Image.open(f).convert('RGBA'); a = im.getchannel('A').point(lambda v: 255 if v > 90 else 0); x0, y0, x1, y1 = a.getbbox()   # 옅은 그림자는 자리로 세지 않음
    assert x0 > 0 and y0 > 0 and x1 < im.width and y1 < im.height, f'{f.stem}: 그림이 잘림'
    y1 = min(im.height, y1 + 16); k = min((W - 76) / (x1 - x0), (H - 4) / (y1 - y0)); w = W / k; cx = (x0 + x1) / 2
    c = im.transform((W, H), Image.AFFINE, (1 / k, 0, cx - w / 2, 0, 1 / k, y1 - H / k), Image.BICUBIC) if k > .95 else im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    if k <= .95: q = Image.new('RGBA', (W, H)); q.paste(c, (round(W / 2 - cx * k), round(H - y1 * k))); c = q
    A = np.array(c).astype(float); ex = np.minimum(np.arange(W), W - 1 - np.arange(W)) / 44; r = np.clip(ex, 0, 1)[None, :] * np.clip((H - np.arange(H)) / 14, 0, 1)[:, None]; m = A[..., 3] <= 110   # 그림자가 칸 끝에서 뚝 끊기지 않게
    A[..., 3] = np.where(m, A[..., 3] * r, A[..., 3]); c = Image.fromarray(A.astype('uint8'), 'RGBA')
    c.save(O / f'{f.stem}.webp', quality=84, method=4)
for f in sorted((R / 'project/escape/door').glob('*.webp')):
    if f.stem[-2:] not in ('_0', '_1'): Image.open(f).convert('RGB').crop((0, 0, 480, 580) if f.stem == 'airport' else (0, 60, 480, 640)).resize((336, 406), Image.LANCZOS).save(O / f'door-{f.stem}.webp', quality=80, method=6)
print(len(list(O.glob('*.webp'))), sum(x.stat().st_size for x in O.glob('*.webp')) // 1024, 'KB')
