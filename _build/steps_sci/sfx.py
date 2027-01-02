"""차시 안에 들려주는 진짜 소리: python3 sfx.py → sfx/<이름>.npy(44.1kHz). 악기는 common/lib/orch(VSCO 2 CE, CC0), 줄·소리굽쇠·두드리는 소리는 계산해서 만듦"""
import subprocess, numpy as np
from pathlib import Path
H = Path(__file__).resolve().parent; O = H.parent.parent / 'common/lib/orch'; SR = 44100; rng = np.random.default_rng(3)
def orch(n, sp=1, d=1.6):
    x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(O / f'{n}.mp3'), '-af', f'asetrate=44100*{sp},aresample=44100', '-f', 'f32le', '-ac', '1', '-ar', '44100', '-'], capture_output=True).stdout, np.float32).copy(); i = np.argmax(np.abs(x) > .02 * np.abs(x).max()); x = x[max(0, i - 200):][:int(d * SR)]; return x / np.abs(x).max()
def ks(f, d=1.3, damp=.996):
    n = int(SR / f); b = rng.uniform(-1, 1, n); b = np.convolve(b, np.ones(5) / 5, 'same'); out = np.empty(int(d * SR))
    for i in range(0, len(out), n):
        m = min(n, len(out) - i); out[i:i + m] = b[:m]; b = damp * .5 * (b + np.roll(b, 1))
    return out / np.abs(out).max()
def tone(f, d=1.6, dec=2.2, hs=(1,)): t = np.arange(int(d * SR)) / SR; x = sum(a * np.sin(2 * np.pi * f * (i + 1) * t) * np.exp(-dec * (1 + i) * t) for i, a in enumerate(hs)); return x / np.abs(x).max()
def knock(f=210): t = np.arange(int(.16 * SR)) / SR; return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.7 * t)) * np.exp(-34 * t) / 1.3
sil = lambda s: np.zeros(int(s * SR)); cat = lambda *a: np.concatenate(a)
def rep(x, n, gap=.45):
    o = np.zeros(int(gap * SR) * (n - 1) + len(x))
    for i in range(n): o[int(gap * SR) * i:][:len(x)] += x
    return o
bd = orch('bd', 1, 1.1); xy = lambda s, d=.9: orch('xy', s, d); vn = orch('vln', 1, 1.8)
X = dict(drum=rep(bd, 3, .6) * .9, drumL=rep(bd, 2, .75), drumS=rep(bd, 2, .75) * .1, band=rep(ks(196, 1.2), 2, .8) * .6, bandL=ks(196, 1.5) * .9, bandS=ks(196, 1.5) * .1, fork=tone(440, 2.2, 1.3) * .5, tri=orch('tri', 1, 2) * .55, cym=orch('cym', 1, 2) * .6,
 glockL=rep(tone(1046, 1.2, 4, (1, .25, .2)), 3, .5) * .8, glockS=rep(tone(1046, 1.2, 4, (1, .25, .2)), 3, .5) * .08, up=cat(*[tone(523.25 * 2 ** (k / 12), .36, 5, (1, .3, .15)) for k in (0, 2, 4, 5, 7, 9, 11, 12)]) * .6, hi=rep(tone(1046.5, .9, 4, (1, .25, .2)), 2, .6) * .6, lo=rep(tone(261.6, .9, 4, (1, .5, .25)), 2, .6) * .75,
 uhi=ks(523, 1.3) * .6, ulo=ks(261, 1.5) * .7, loS=rep(tone(261.6, .9, 4, (1, .5, .25)), 2, .6) * .1, whistle=orch('fl', 1.5, .8) * .6, cello=orch('vc', 1, 1.8) * .7, violin=vn * .55, knock=rep(knock(), 3, .32) * .95, kwater=rep(np.convolve(knock(330), np.ones(40) / 40, 'same') * 2, 3, .32) * .9,
 jar=cat(*[orch('vln', 1, .85) * a for a in (.7, .4, .2, .08, .025)]))
if __name__ == '__main__':
    (H / 'sfx').mkdir(exist_ok=True); D = Path('/root/.cache/stepsoc')
    for k, x in X.items():
        x = np.asarray(x, np.float32).copy(); n = 900; x[-n:] *= np.linspace(1, 0, n); np.save(H / 'sfx' / f'{k}.npy', (np.clip(x, -1, 1) * 32767 / 1.6).astype(np.int16))
