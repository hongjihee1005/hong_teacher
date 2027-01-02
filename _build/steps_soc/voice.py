"""차근차근 사회 녹음(AI 음성 Supertonic 3, sherpa-onnx, OpenRAIL-M). python3 voice.py <모델 폴더> [map …]
문장마다 따로 읽혀 쉼(GAP)을 넣어 이음. 한 번 만든 말은 CCVOICE(기본 ~/.cache/stepsoc)에 두고 다시 만들지 않음 → sprites/<차시>.mp3 + times/<묶음>.json(줄마다 t, d)
모델: github.com/k2-fsa/sherpa-onnx releases tts-models의 sherpa-onnx-supertonic-3-tts-int8-2026-05-11"""
import sys, re, os, json, hashlib, importlib, subprocess, numpy as np
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
H = Path(__file__).resolve().parent; sys.path += [str(H.parent / x) for x in ('steps_sci', 'steps_math')]; C = Path(os.environ.get('CCVOICE', os.path.expanduser('~/.cache/stepsoc'))); C.mkdir(parents=True, exist_ok=True)
VO = {'선생님': (0, .92), '여학생': (1, .88), '남학생': (5, .88)}; GAP = .42; SR = 44100
D = '영일이삼사오육칠팔구'; N1 = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉']; N10 = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔']
def sino(n):
    n = int(n); r = ''
    if n >= 10000: return (sino(n // 10000) if n >= 20000 else '') + '만' + (' ' + sino(n % 10000) if n % 10000 else '')
    for u, w in ((1000, '천'), (100, '백'), (10, '십')):
        if n >= u: q = n // u; r += ('' if q == 1 else D[q]) + w; n %= u
    return r + (D[n] if n else '') or '영'
nat = lambda n: '스무' if int(n) == 20 else N10[int(n) // 10] + N1[int(n) % 10]
def say(t):
    """읽는 글: 단위와 숫자를 우리말로"""
    t = re.sub(r'(\d),(\d{3})', r'\1\2', t)
    t = t.replace('색연필', '생년필')   # 소리 나는 대로(그냥 두면 '새견필'로 읽음)
    t = re.sub(r'(\d+)\.(\d+)', lambda m: sino(m[1]) + ' 점 ' + ''.join(D[int(x)] for x in m[2]), t)
    t = re.sub(r'(\d+)분의 (\d+)', lambda m: sino(m[1]) + '분의 ' + sino(m[2]) + ' ', t); t = re.sub(r'(분의 [영일이삼사오육칠팔구십백]+) (?=[가-힣])', r'\1', t)
    t = re.sub(r'(\d+) ?(개|칸|곳|가지|시간|시(?!도)|살|명|마리|번째|바퀴|달|배(?!\w*율))', lambda m: (nat(m[1]) if 0 < int(m[1]) < 100 else sino(m[1])) + ' ' + m[2], t)
    t = re.sub(r'\d+', lambda m: sino(m[0]), t)
    for a, b in (('km/h', '킬로미터 매 시'), ('cm/s', '센티미터 매 초'), ('m/s', '미터 매 초'), ('km²', '제곱킬로미터'), ('km', '킬로미터'), ('cm', '센티미터'), ('mm', '밀리미터'), ('kg', '킬로그램'), ('mL', '밀리리터'), ('℃', '도'), ('%', '퍼센트')): t = t.replace(a, b)
    t = re.sub(r'(?<![A-Za-z])m(?![A-Za-z])', '미터', t); t = re.sub(r'(?<![A-Za-z])g(?![A-Za-z])', '그램', t); return t.replace('°', '도').replace('→', ',')
parts = lambda t: [p for p in re.split(r'(?<=[.!?])\s+', t) if p]
key = lambda w, p: C / (hashlib.sha1(f'{VO[w]}|{say(p)}'.encode()).hexdigest() + '.npy')
def make(job):
    import sherpa_onnx as S
    D, L = job; T = S.OfflineTts(S.OfflineTtsConfig(model=S.OfflineTtsModelConfig(supertonic=S.OfflineTtsSupertonicModelConfig(**{k: f'{D}/{f}' for k, f in dict(duration_predictor='duration_predictor.int8.onnx', text_encoder='text_encoder.int8.onnx', vector_estimator='vector_estimator.int8.onnx', vocoder='vocoder.int8.onnx', tts_json='tts.json', unicode_indexer='unicode_indexer.bin', voice_style='voice.bin').items()}), num_threads=1)))
    for w, p in L:
        g = S.GenerationConfig(); g.sid, g.speed = VO[w]; g.num_steps = 9; g.extra = {'lang': 'ko'}; a = T.generate(say(p), g); assert a.sample_rate == SR, a.sample_rate
        x = np.array(a.samples, np.float32); e = np.where(np.abs(x) > .01)[0]; x = x[max(0, e[0] - 900):e[-1] + 3500].copy(); n = 600; x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); v = x[np.abs(x) > .02]; np.save(key(w, p), x / np.sqrt((v ** 2).mean()) * .11)
    return len(L)
def snd(m, t):
    """대본의 SFX {자막: 소리 이름} — 말 대신 들려주는 진짜 소리(steps_sci/sfx)"""
    n = getattr(m, 'SFX', {}).get(t); return None if n is None else np.load(Path(m.__file__).resolve().parent / 'sfx' / f'{n}.npy').astype(np.float32) / 32767
def lines(m, k): who, ss = m.L[k]; return [(l['t'], who) if isinstance(l, dict) else (l[0] if isinstance(l, tuple) else l, '선생님') for s in ss for l in s['lines'] if not isinstance(l, (int, float))]
def main():
    D, names = sys.argv[1], sys.argv[2:] or ['map']
    for nm in names:
        m = importlib.import_module(nm); HM = Path(m.__file__).resolve().parent; out = H.parent.parent / m.OUT / 'sprites'; out.mkdir(parents=True, exist_ok=True); TM = {}
        todo = sorted({(w, p) for k in m.L for t, w in lines(m, k) if snd(m, t) is None for p in parts(t) if not key(w, p).exists()}); n = os.cpu_count() or 2
        if todo:
            with ProcessPoolExecutor(n) as ex: print('새로 녹음', sum(ex.map(make, [(D, todo[i::n]) for i in range(n) if todo[i::n]])))
        for k in m.L:
            buf = [np.zeros(int(.1 * SR), np.float32)]; n0 = len(buf[0]); TM[k] = []
            for t, w in lines(m, k):
                x = snd(m, t)
                if x is None: x = np.concatenate([y for i, p in enumerate(parts(t)) for y in ([np.zeros(int(GAP * SR), np.float32)] if i else []) + [np.load(key(w, p))]])
                TM[k].append([t, round(n0 / SR, 3), round(len(x) / SR, 3)]); buf += [x, np.zeros(int(.5 * SR), np.float32)]; n0 += len(x) + int(.5 * SR)
            r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'volume=1.6,alimiter=limit=0.9:level=disabled', '-ar', '24000', '-b:a', '64k', str(out / f'{k}.mp3')], input=np.clip(np.concatenate(buf), -1, 1).astype(np.float32).tobytes()); assert r.returncode == 0; print(k, round(n0 / SR), '초')
        (HM / 'times').mkdir(exist_ok=True); (HM / 'times' / f'{nm}.json').write_text(json.dumps(TM, ensure_ascii=False, indent=0), encoding='utf-8')
if __name__ == '__main__': main()
