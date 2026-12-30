#!/usr/bin/env python3
"""나머지 일곱 장면 그림 조각 만들기 (2026-12-30)

    python3 _build/spot/art_more.py <캔바 원본 폴더> <장면> [PNG도 남길 폴더]      # 장면: beach field snow farm living balcony kitchen

방법과 도구는 art_spring.py 와 같음: 장면마다 바탕 한 장과, 자리가 똑같이 맞는 짝 그림 한 장(물건을 더한 그림).
원본 이름: <장면>_바탕.png, <장면>_물건.png (1456×1088). 조각은 break/spot/art/<장면>/, 목록은 art_<장면>.js.
장면마다 다른 설정은 scenes/<장면>.py 에 둠: LIFT, DYE, FILL, MOVE, SPILL, SPILL2, SHADE, GROUND, fix(B)(바탕 손보기), redraw(obj, E).
"""
import sys, json, runpy, pathlib, cv2, numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
sys.dont_write_bytecode = True
HERE = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(HERE))
SRC, NAME = pathlib.Path(sys.argv[1]), sys.argv[2]; PNG = pathlib.Path(sys.argv[3]) if len(sys.argv) > 3 else None
import art_spring as K
from art_spring import H, W

def rd(k):
    im = cv2.cvtColor(np.array(Image.open(SRC / f'{NAME}_{k}.png').convert('RGB')), cv2.COLOR_RGB2BGR); assert im.shape[:2] == (H, W), (k, im.shape); return im
def shift(o, dx, dy): r = tuple(cv2.warpAffine(v.astype(np.float32), np.float32([[1, 0, dx], [0, 1, dy]]), (W, H)) for v in o); return r[0], r[1] > .5
def main():
    C = runpy.run_path(str(HERE / 'scenes' / f'{NAME}.py'), init_globals={'K': K, 'np': np, 'cv2': cv2})
    K.OUT = HERE.parents[1] / 'break' / 'spot' / 'art' / NAME; K.PNG = PNG
    for k, d in (('SPILL', set()), ('SPILL2', {}), ('SHADE', (60, 60, 60)), ('GROUND', None)): setattr(K, k, C.get(k, d))
    for q, e in ((K.OUT, 'webp'), (PNG, 'png')):
        if q: q.mkdir(parents=True, exist_ok=True); [p.unlink() for p in q.glob('*.' + e)]
    E = rd('바탕'); P = K.warp(E, rd('물건')); La, Lb = K.bgr2lab(E), K.bgr2lab(P); pool = ThreadPoolExecutor(4)
    jobs = {n: pool.submit(K.lift, E, P, La, Lb, ps, o) for n, (ps, o) in C['LIFT'].items()}; obj = {n: j.result() for n, j in jobs.items()}
    for n, (dx, dy) in C.get('MOVE', {}).items(): obj[n] = shift(obj[n], dx, dy)
    B = C['fix'](E.astype(np.float32)) if 'fix' in C else E.astype(np.float32)
    if 'redraw' in C: C['redraw'](obj, E, P)
    def one(n):
        im, A = (B, None) if n == 'base' else obj[n]; b = (0, 0, W, H) if n == 'base' else K.crop(im[..., 3]); e = {'b': K.unit(b), 'o': K.unit(b if A is None else K.crop(A * 255)), 'c': {}, 'v': {}}
        K.save(n, im[b[1]:b[3], b[0]:b[2]], 84 if n == 'base' else 88)
        for key, (ps, rule, names, *mn) in C['DYE'].get(n, {}).items():
            mk, base, org = K.mask(im, ps, rule, None if A is None else im[..., 3], mn[0] if mn else None, n == 'base' and key[:3] in ('top', 'bot'), (n, key) in K.SPILL and .5 or K.SPILL2.get((n, key), 0), K.BLADE.get(n))
            lo = K.bgr2lab(np.array([[org[::-1]]], np.float32))[0, 0]; al = mk * (255 if A is None else im[..., 3]) * (1 - K.BLADE.get(n, 0)); z = K.crop(al)
            nm = [c for c in names if np.linalg.norm(K.bgr2lab(np.array([[K.COL[c][::-1]]], np.float32))[0, 0] - lo) > 24]
            for c in nm: K.save(f'{n}_{key}_{c}', np.dstack([K.dye(im, base, K.COL[c]), al])[z[1]:z[3], z[0]:z[2]])
            e['c'][key] = {'b': K.unit(z), 'n': nm, 'o': org}
        for v, p in C.get('FILL', {}).get(n, []):
            m = K.fillp([p]); s = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1)[..., None]; src = cv2.inpaint(im[..., :3].clip(0, 255).astype(np.uint8), m.astype(np.uint8), 5, cv2.INPAINT_TELEA); z = K.crop(s[..., 0] * 255)
            K.save(f'{n}_{v}', np.dstack([src, s * 255])[z[1]:z[3], z[0]:z[2]]); e['v'][v] = K.unit(z)
        return n, e
    man = dict(pool.map(one, ['base'] + list(obj)))
    for n, e in man.items(): print(n, e['o'], {k: len(v['n']) for k, v in e['c'].items()})
    (HERE / f'art_{NAME}.js').write_text(f'/* art_more.py 가 만든 목록(손으로 고치지 말 것) */\nvar SDART_{NAME} = ' + json.dumps(man, ensure_ascii=False, separators=(',', ':')) + f";\nif (typeof module !== 'undefined') module.exports = SDART_{NAME};\n")
    fs = list(K.OUT.glob('*.webp')); print(len(fs), '개', round(sum(p.stat().st_size for p in fs) / 1024), 'KB')
if __name__ == '__main__': main()
