"""바둑 개념 돋보기 소리 — 배경음악(이 자료에서 계산으로 만든 잔잔한 가락) + 효과음.
python3 audio.py ep3 출력.wav   (events.js로 소리 낼 때를 읽음, numpy만 씀)
mp4에 입히기: ffmpeg -i 영상.mp4 -i 출력.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -shortest 새.mp4
"""
import json, subprocess, sys, wave
import numpy as np

SR = 44100
BGM_DB, SFX_DB = -8, -2.5           # 배경음악 최고 크기 · 효과음 최고 크기(dBFS) — 합쳐서 약 -18 LUFS

def tt(d): return np.arange(int(d * SR)) / SR
def env(t, a, d): return np.minimum(t / a, 1) * np.exp(-t / d) if a > 0 else np.exp(-t / d)
def hz(n): return 440 * 2 ** ((n - 69) / 12)

# ---------- 배경음악: C장조 5음 음계, 1마디 4박 · 84 BPM, 16마디(약 46초)를 이어 붙임 ----------
BPM = 84; BEAT = 60 / BPM; BAR = 4 * BEAT
CHORDS = [[48, 55, 64], [45, 52, 60], [41, 48, 57], [43, 50, 59]]   # C · Am · F · G
PENTA = [72, 74, 76, 79, 81, 84]

def mallet(n, d=1.2):   # 마림바 같은 부드러운 소리
    t = tt(d); f = hz(n)
    return env(t, .004, .35) * (np.sin(2 * np.pi * f * t) + .25 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t / .05))

def pad(ns, d):         # 느리게 들어오는 화음
    t = tt(d); a = np.minimum(t / .8, 1) * np.minimum((d - t) / .8, 1)
    s = sum(np.sin(2 * np.pi * hz(n) * t) + .3 * np.sin(2 * np.pi * hz(n) * 2.003 * t) for n in ns)
    return a * s / len(ns)

def loop(seed):
    rng = np.random.default_rng(seed); bars = 16
    out = np.zeros(int(bars * BAR * SR) + SR * 2)
    def add(x, at): i = int(at * SR); out[i:i + len(x)] += x[:len(out) - i]
    for b in range(bars):
        ch = CHORDS[b % 4]; t0 = b * BAR
        add(.30 * pad(ch, BAR + .9), t0)
        add(.35 * mallet(ch[0] - 12, 1.6), t0)                        # 낮은 소리
        last = None
        for k in range(8):                                            # 8분음표 자리에 띄엄띄엄
            if rng.random() < (.55 if k % 2 == 0 else .2):
                cand = [p for p in PENTA if (p - ch[0]) % 12 in (0, 4, 7, 9, 2)] if k % 4 == 0 else PENTA
                n = int(rng.choice(cand))
                if last is not None and abs(n - last) > 7: n = last + (5 if n > last else -5)
                last = n; add(.22 * mallet(n), t0 + k * BEAT / 2)
    n = int(bars * BAR * SR)
    tail = out[n:]; out = out[:n]; out[:len(tail)] += tail             # 끝에 남은 울림을 처음에 겹쳐 고리처럼
    return out

def bgm(dur, seed):
    L = loop(seed); reps = int(np.ceil(dur * SR / len(L))) + 1
    x = np.tile(L, reps)[:int(dur * SR)]
    t = np.arange(len(x)) / SR
    x *= np.minimum(t / 3, 1) * np.minimum((dur - t) / 4, 1)           # 처음 3초 커지고 끝 4초 작아짐
    return x / (np.abs(x).max() + 1e-9) * 10 ** (BGM_DB / 20)

# ---------- 효과음 ----------
def noise(d, seed=1): return np.random.default_rng(seed).uniform(-1, 1, int(d * SR))

def s_stone():          # 바둑돌 '딱'
    t = tt(.12); n = noise(.12)
    n = np.convolve(n, np.ones(3) / 3, 'same')
    return env(t, 0, .006) * n * .8 + env(t, 0, .025) * (np.sin(2 * np.pi * 2100 * t) * .5 + np.sin(2 * np.pi * 980 * t) * .6)

def s_capture():        # 돌 들어내기 '또르르' + 맑은 두 음
    x = np.zeros(int(.7 * SR))
    for i, at in enumerate([0, .06, .11]):
        s = .5 * s_stone()[:int(.08 * SR)]; j = int(at * SR); x[j:j + len(s)] += s
    for n, at in [(84, .16), (88, .26)]:
        s = .5 * mallet(n, .45); j = int(at * SR); x[j:j + len(s)] += s[:len(x) - j]
    return x

def s_nope():           # 놓을 수 없어요 '뚜둥'(낮게 내려감)
    x = np.zeros(int(.5 * SR))
    for n, at in [(67, 0), (62, .13)]:
        t = tt(.3); f = hz(n)
        s = env(t, .01, .12) * (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * 3 * f * t))
        j = int(at * SR); x[j:j + len(s)] += .55 * s[:len(x) - j]
    return x

def s_label():          # '단수!' 같은 이름표 '뿅'
    t = tt(.16); f = 700 + 900 * t / .16
    return .45 * env(t, .005, .06) * np.sin(2 * np.pi * np.cumsum(f) / SR)

def s_tick():           # 생각할 시간 '똑'
    t = tt(.08); return .35 * env(t, 0, .012) * np.sin(2 * np.pi * 1500 * t)

def s_ding():           # 생각할 시간 끝 '딩'
    t = tt(1.0); f = hz(88)
    return .55 * env(t, .002, .35) * (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t / .1))

def s_card():           # 소제목 카드 '도미솔'
    x = np.zeros(int(1.0 * SR))
    for i, n in enumerate([72, 76, 79]):
        s = .45 * mallet(n, .7); j = int(i * .09 * SR); x[j:j + len(s)] += s[:len(x) - j]
    return x

SFX = {'stone': s_stone(), 'capture': s_capture(), 'nope': s_nope(), 'label': s_label(),
       'tick': s_tick(), 'ding': s_ding(), 'card': s_card()}

def main(ep, out):
    d = json.loads(subprocess.check_output(['node', 'events.js', ep], cwd=sys.path[0] or '.'))
    dur = d['dur']; n = int(dur * SR)
    fx = np.zeros(n + SR * 2)
    for at, k in d['ev']:
        s = SFX[k]; j = int(at * SR); fx[j:j + len(s)] += s[:len(fx) - j]
    fx = fx[:n]
    peak = max(abs(v).max() for v in SFX.values())
    fx *= 10 ** (SFX_DB / 20) / peak
    mix = bgm(dur, int(ep[2:]) * 7 + 3) + fx
    mix = np.tanh(mix * 1.1) / 1.1                                   # 겹쳐도 찢어지지 않게
    st = (np.stack([mix, mix], 1) * 32767).astype('<i2')
    with wave.open(out, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
    print('소리', ep, round(dur, 1), '초 · 효과음', len(d['ev']), '개 →', out)

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
