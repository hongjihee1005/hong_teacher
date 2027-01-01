"""차근차근 사회 녹음(AI 음성 Supertonic 3, sherpa-onnx, OpenRAIL-M). python3 voice.py <모델 폴더> [map …]
문장마다 따로 읽혀 쉼(GAP)을 넣어 이음. 한 번 만든 말은 CCVOICE(기본 ~/.cache/stepsoc)에 두고 다시 만들지 않음 → sprites/<차시>.mp3 + times/<묶음>.json(줄마다 t, d)
모델: github.com/k2-fsa/sherpa-onnx releases tts-models의 sherpa-onnx-supertonic-3-tts-int8-2026-05-11"""
import sys, re, os, json, hashlib, importlib, subprocess, numpy as np
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
H = Path(__file__).resolve().parent; C = Path(os.environ.get('CCVOICE', os.path.expanduser('~/.cache/stepsoc'))); C.mkdir(parents=True, exist_ok=True)
VO = {'선생님': (0, .92), '여학생': (1, .88), '남학생': (5, .88)}; GAP = .42; SR = 44100
parts = lambda t: [p for p in re.split(r'(?<=[.!?])\s+', t) if p]
key = lambda w, p: C / (hashlib.sha1(f'{VO[w]}|{p}'.encode()).hexdigest() + '.npy')
def make(job):
    import sherpa_onnx as S
    D, L = job; T = S.OfflineTts(S.OfflineTtsConfig(model=S.OfflineTtsModelConfig(supertonic=S.OfflineTtsSupertonicModelConfig(**{k: f'{D}/{f}' for k, f in dict(duration_predictor='duration_predictor.int8.onnx', text_encoder='text_encoder.int8.onnx', vector_estimator='vector_estimator.int8.onnx', vocoder='vocoder.int8.onnx', tts_json='tts.json', unicode_indexer='unicode_indexer.bin', voice_style='voice.bin').items()}), num_threads=1)))
    for w, p in L:
        g = S.GenerationConfig(); g.sid, g.speed = VO[w]; g.num_steps = 14; g.extra = {'lang': 'ko'}; a = T.generate(p, g); assert a.sample_rate == SR, a.sample_rate
        x = np.array(a.samples, np.float32); e = np.where(np.abs(x) > .01)[0]; x = x[max(0, e[0] - 900):e[-1] + 3500].copy(); n = 600; x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); v = x[np.abs(x) > .02]; np.save(key(w, p), x / np.sqrt((v ** 2).mean()) * .11)
    return len(L)
def lines(m, k): who, ss = m.L[k]; return [(l['t'], who) if isinstance(l, dict) else (l[0] if isinstance(l, tuple) else l, '선생님') for s in ss for l in s['lines'] if not isinstance(l, (int, float))]
def main():
    D, names = sys.argv[1], sys.argv[2:] or ['map']
    for nm in names:
        m = importlib.import_module(nm); out = H.parent.parent / m.OUT / 'sprites'; out.mkdir(parents=True, exist_ok=True); TM = {}
        todo = sorted({(w, p) for k in m.L for t, w in lines(m, k) for p in parts(t) if not key(w, p).exists()}); n = os.cpu_count() or 2
        if todo:
            with ProcessPoolExecutor(n) as ex: print('새로 녹음', sum(ex.map(make, [(D, todo[i::n]) for i in range(n) if todo[i::n]])))
        for k in m.L:
            buf = [np.zeros(int(.1 * SR), np.float32)]; n0 = len(buf[0]); TM[k] = []
            for t, w in lines(m, k):
                x = np.concatenate([y for i, p in enumerate(parts(t)) for y in ([np.zeros(int(GAP * SR), np.float32)] if i else []) + [np.load(key(w, p))]]); TM[k].append([t, round(n0 / SR, 3), round(len(x) / SR, 3)]); buf += [x, np.zeros(int(.5 * SR), np.float32)]; n0 += len(x) + int(.5 * SR)
            r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'volume=1.6,alimiter=limit=0.9:level=disabled', '-ar', '24000', '-b:a', '64k', str(out / f'{k}.mp3')], input=np.clip(np.concatenate(buf), -1, 1).astype(np.float32).tobytes()); assert r.returncode == 0; print(k, round(n0 / SR), '초')
        (H / 'times').mkdir(exist_ok=True); (H / 'times' / f'{nm}.json').write_text(json.dumps(TM, ensure_ascii=False, indent=0), encoding='utf-8')
if __name__ == '__main__': main()
