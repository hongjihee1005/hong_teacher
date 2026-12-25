#!/usr/bin/env python3
"""실제 인체 해부 모형(BodyParts3D 3.0)을 게임에 맞게 줄여 anat.bin으로 굽는 도구. 쓰는 법: python3 anat.py <stl·parts.txt·have.txt가 있는 폴더>
출처: BodyParts3D, (c) The Database Center for Life Science licensed under CC Attribution-Share Alike 2.1 Japan
받는 곳: https://github.com/Kevin-Mattheus-Moerman/BodyParts3D (필요한 번호는 anat_pick.py가 need.txt로 뽑음)
원본 mm(앞 -y, 위 z, 몸의 왼쪽 +x) → 게임(앞 +z, 위 y, 몸의 왼쪽 +x). 피부는 초등용으로 민감한 부분을 없애고 매끈하게 다시 만듦"""
import os, sys, struct, zlib, pathlib
from concurrent.futures import ProcessPoolExecutor
import numpy as np, trimesh, fast_simplification as fs
from scipy import ndimage as nd, sparse as sp
from scipy.spatial import cKDTree
HERE = pathlib.Path(__file__).resolve().parent; SRC = pathlib.Path(sys.argv[1]).resolve(); os.chdir(SRC); sys.path.insert(0, str(HERE))
from anat_pick import G, H
K = 70
def game(v): return np.c_[v[:, 0] / K, v[:, 2] / K - 8.96, (-v[:, 1] - 100) / K]
# 이름: 면 수(천)
N = dict(cere=26, cbl=3, stem=2, trach=6, thy=.8, eso=1.4, lur=2.6, lmr=2, llr=2.6, lul=2.8, lll=2.8, heart=7, cora=3, corv=2, aorta=2.4, pa=4, pv=3, svc=.5, art=6, vein=5, liver=4, gb=.8, sto=3.4, spl=1.4, panc=1.6, duo=1.6, jej=8, ile=8, col=12, tae=2.4, kid=3, adr=.8, ure=1, bla=1.2, marm=20, mleg=11, mtor=13, skull=13, teeth=3, spine=11, disk=2, ribs=9, cart=3.4, ster=5, hip=4, bone_l=11)
CUT = .6  # 가볍게: 모든 모형의 면을 이만큼만 남김(2026-12-25 선생님 결정, 1이면 25만 6천 면)
N = {k: n * CUT for k, n in N.items()}
CROP = dict(pa=46, pv=46, trach=62)  # 폐 속으로 들어가는 가지는 겉에서 안 보여 잘라 냄(mm)
def load(x):
    m = trimesh.load(f'stl/{x}.stl', process=False); v, i = np.unique(np.round(m.vertices, 3), axis=0, return_inverse=True); f = i.reshape(-1)[m.faces]; f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]; return v, f
def dec(v, f, n):
    if len(f) <= n: return v, f
    if len(f) > n * 14: v, f = fs.simplify(v.astype('f4'), f.astype('i4'), target_count=int(n * 10), agg=7)
    return fs.simplify(v.astype('f4'), f.astype('i4'), target_count=int(n), agg=6)
def cavity(v, f, k=10):
    """오목한 곳 0 … 볼록한 곳 1: 둘레를 고르게 한 겉면과의 높이 차"""
    e = np.r_[f[:, :2], f[:, 1:], f[:, [2, 0]]]; A = sp.coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (len(v),) * 2).tocsr(); A = ((A + A.T) > 0).astype(float); d = np.maximum(np.asarray(A.sum(1)).ravel(), 1); L = sp.diags(1 / d) @ A; s = v.astype(float).copy()
    for _ in range(k): s = .5 * s + .5 * (L @ s)
    n = trimesh.Trimesh(v, f, process=False).vertex_normals; c = ((v - s) * n).sum(1); q = np.percentile(np.abs(c), 92) or 1; c = np.clip(c / q, -1, 1)
    for _ in range(1): c = .5 * c + .5 * (L @ c)
    return c * .5 + .5
def part(a):
    k, ids, n = a; W = [load(x) for x in ids]; T = sum(len(f) for _, f in W); O = []; o = 0
    if k in CROP: W = [(v, f[(np.abs(v[f][:, :, 0]).max(1) < CROP[k])]) for v, f in W]
    if k == 'mtor': W = [(v, f[v[f][:, :, 2].max(1) < (1392 if 'trapezius' in H[x] else 9999)]) for x, (v, f) in zip(ids, W)]  # 머리 뒤로 비치는 목덜미는 뺌
    w = [len(f) ** .6 for _, f in W]; w = [x / sum(w) for x in w]
    for (v, f), r in zip(W, w):
        if not len(f): continue
        m = max(24, int(n * 1000 * r)); hv, hf = (dec(v, f, m * 6) if len(f) > m * 6 else (v, f)); lv, lf = dec(hv, hf, m); c = cavity(hv, hf)[cKDTree(hv).query(lv)[1]]; t = np.zeros(len(lv))
        if k in ('marm', 'mleg', 'mtor'):  # 힘살 끝은 흰 힘줄
            q = hv - hv.mean(0); ax = np.linalg.svd(q[::max(1, len(q) // 3000)], full_matrices=False)[2][0]; p = q @ ax; u = (lv - hv.mean(0)) @ ax; u = (u - p.min()) / (np.ptp(p) or 1); e = np.minimum(u, 1 - u); t = np.clip(1 - e / (.17 if k != 'mtor' else .08), 0, 1) ** 1.3
        O.append((lv, lf + o, c, t)); o += len(lv)
    v, f, c, t = (np.concatenate([x[i] for x in O]) for i in range(4)); print(k, T, '→', len(f), flush=True); return k, game(v), f, c, t
def body(_):
    """피부: 속을 채운 덩어리로 바꿔 다듬음. 다리 사이 앞쪽은 지우고 인형처럼 매끈하게"""
    from skimage.measure import marching_cubes
    v, f = load(G['skin'][0]); P = 4.; lo = v.min(0) - 24; dim = np.ceil((v.max(0) + 24 - lo) / P).astype(int); g = np.zeros(dim, bool)
    t = v[f]; pts = [t.mean(1), v] + [t[:, i] * .5 + t[:, (i + 1) % 3] * .5 for i in range(3)]
    for p in pts: q = ((p - lo) / P).astype(int); g[tuple(q.T)] = True
    g = nd.binary_closing(np.pad(g, 6), iterations=3)[6:-6, 6:-6, 6:-6]
    a = g.copy()  # 가로로 자른 면과 앞뒤로 자른 면에서 속을 채움(골반 쪽 면이 열려 있어 한쪽만으로는 비어 버림)
    for i in range(dim[2]): a[:, :, i] = nd.binary_fill_holes(g[:, :, i])
    for i in range(dim[0]): a[i] |= nd.binary_fill_holes(g[i])
    g = a
    X, Y, Z = [lo[i] + (np.arange(dim[i]) + .5) * P for i in range(3)]; x, y, z = np.meshgrid(X, Y, Z, indexing='ij')
    w0 = np.interp(z, [640, 700, 760, 820, 870], [14, 26, 42, 52, 40]); front = np.interp(z, [700, 760, 800, 850, 880], [-60, -96, -136, -164, -176]); g &= ~((np.abs(x) < w0) & (z > 640) & (z < 872) & (y < front)); g &= ~((np.abs(x) < 7) & (z < 748) & (z > 600)); g |= ((x / 96) ** 2 + ((y + 74) / 98) ** 2 + ((z - 836) / 80) ** 2 < 1)
    lab, n = nd.label(g); s = nd.sum(g, lab, range(1, n + 1)); g = lab == 1 + np.argmax(s); a = nd.gaussian_filter(g.astype('f4'), .95); b = nd.gaussian_filter(g.astype('f4'), 3.2); w = 1 / (1 + np.exp(-(z - 1395) / 14)); w = np.maximum(w, 1 / (1 + np.exp((z - 760) / 14)) * (np.abs(x) > 238)); a = a * w + b * (1 - w)
    v, f, _, _ = marching_cubes(a, .42); v = v * P + lo + P / 2; f = f[:, ::-1]; v, f = fs.simplify(v.astype('f4'), f.astype('i4'), target_count=int(17000 * CUT), agg=6); m = trimesh.Trimesh(v, f, process=False)
    if m.volume < 0: f = f[:, ::-1]
    print('skin', len(f), flush=True); return 'skin', game(v), f, np.full(len(v), .5), np.zeros(len(v))
def pack(R):
    H = [struct.pack('<H', len(R))]; D = {i: [] for i in 'pcti'}
    for k, v, f, c, t in R:
        u, first = np.unique(f.reshape(-1), return_index=True); order = u[np.argsort(first)]; m = np.zeros(len(v), int); m[order] = np.arange(len(order)); v, c, t, f = v[order], c[order], t[order], m[f]; a, s = v.min(0), np.ptp(v, axis=0); q = np.round((v - a) / s * 4095).astype(np.int32); d = np.diff(q, axis=0, prepend=np.zeros((1, 3), np.int32)); z = ((d << 1) ^ (d >> 31)).astype('<u2').T.reshape(-1); D['p'].append(np.r_[(z & 255).astype('u1'), (z >> 8).astype('u1')].tobytes())
        D['c'].append(np.round(c * 15).astype('u1').tobytes()); D['t'].append(np.round(t * 15).astype('u1').tobytes()); i = f.reshape(-1); hi = np.maximum.accumulate(np.r_[-1, i])[:-1]; e = (hi + 1 - i).astype('<u2'); assert len(v) < 65536; D['i'].append(np.r_[(e & 255).astype('u1'), (e >> 8).astype('u1')].tobytes())
        H.append(struct.pack('<8sII6f', k.encode(), len(v), len(f), *a, *s))
    raw = b''.join(H) + b''.join(b''.join(D[i]) for i in 'pcti'); z = zlib.compressobj(9, zlib.DEFLATED, -15); return z.compress(raw) + z.flush()
if __name__ == '__main__':
    with ProcessPoolExecutor() as ex: a = ex.submit(body, 0); R = list(ex.map(part, [(k, G[k], n) for k, n in sorted(N.items(), key=lambda q: -len(G[q[0]]))])); R.append(a.result())
    b = pack(R); (HERE / 'anat.bin').write_bytes(b); print(len(R), '덩이', sum(len(r[2]) for r in R), '면', len(b) // 1024, 'KB')
