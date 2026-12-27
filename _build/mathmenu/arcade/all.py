#!/usr/bin/env python3
"""수학 오락실 사진 열네 장의 촬영 설정. python3 all.py <폴더> [이름…] — pack <폴더>는 그림과 자리 저장 · 이름: W(긴 화면) M(보통 화면) Z0~Z5(가까이) P0~P5(휴대폰)
core = 화면에 꼭 들어와야 하는 가운데 부분(비율), ew·eh = 그 둘레로 벽과 바닥을 더 찍는 배율. menu.py가 같은 표를 읽음."""
import json, math, os, pathlib, subprocess, sys
HERE = pathlib.Path(__file__).resolve().parent
def cfg(L, ch, asp, ew, eh, px, at, N=16, **k):
    d = 43; f = 2 * math.degrees(math.atan(ch * eh / 2 / d)); H = round(px * eh); W = round(px * asp * ew)
    return dict(dict(L=L, gap=.09, win=1, N=N, W=W, H=H, fov=f, cam=[0, at + .64, d], at=[0, at, 0], ex=1.1, core=[asp, ew, eh]), **k)
ROOM = dict(dz=[.03, -.05, .04, 0, .03, -.04], ry=[.006, -.004, .005, 0, -.006, .005])
S = {'W': cfg([[0, 2.25], [1, 2.25], [2, 2.25], [3, 6.7], [4, 3.3], [5, 2.1]], 9.5, 2.1, 1.3, 1.12, 1250, 4.3, **ROOM),
     'M': cfg([[0, 1.93], [1, 1.93], [2, 1.93], [3, 4.85], [4, 2.8], [5, 1.74]], 9.5, 1.705, 1.16, 1.34, 1250, 4.3, **ROOM)}
for i in range(6):
    S[f'Z{i}'] = cfg([[i, 12.4]], 8.75, 1.66, 1.42, 1.12, 1060, 3.98)
    S[f'P{i}'] = cfg([[i, 4.75]], 8.6, .585, 1, 1, 1380, 3.95)
def pack(src):
    """찍은 그림 → img/mathgame/*.webp, 화면 자리(가운데 부분을 0~100으로) → pts.json"""
    from PIL import Image
    out = HERE.parents[2] / 'img/mathgame'; out.mkdir(parents=True, exist_ok=True); f = HERE / 'pts.json'; P = json.loads(f.read_text()) if f.exists() else {}
    for n, c in S.items():
        g = pathlib.Path(src) / f'{n}.png'
        if not g.exists(): continue
        Image.open(g).convert('RGB').save(out / f'{n}.webp', quality=84, method=6); _, ew, eh = c['core']; Q = []
        for name, q in json.loads(g.with_suffix('.json').read_text()):
            X = [(a[0] - 50) * ew + 50 for a in q]; Y = [(a[1] - 50) * eh + 50 for a in q]
            x, y = max(X[0], X[3]), max(Y[0], Y[1]); Q.append([name, *(round(v, 2) for v in (x, y, min(X[1], X[2]) - x, min(Y[2], Y[3]) - y))])
        P[n] = Q; print(n, (out / f'{n}.webp').stat().st_size // 1024, 'KB')
    f.write_text(json.dumps(P, ensure_ascii=False) + '\n')
if __name__ == '__main__' and sys.argv[1] == 'pack': pack(sys.argv[2])
elif __name__ == '__main__':
    for n in sys.argv[2:] or S: subprocess.run(['node', 'shoot.js', sys.argv[1], n, json.dumps(S[n])], cwd=HERE, env=dict(os.environ, SRC='arcade2.js', FONT=str(HERE.parents[1] / 'play3d/fonts/su-h.woff2')))
