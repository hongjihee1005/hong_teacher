#!/usr/bin/env python3
"""python3 voice.py <모델 폴더> <출력 폴더> — lines.json의 둘째 글을 AI 음성(Supertonic 3, sherpa-onnx 모델 파일, 목소리 F1)으로. 문장 사이 0.3초 쉼, 받아쓰기로 확인해 가장 잘 들리는 것을 고름"""
import json, re, sys, pathlib, difflib, numpy as np, soundfile as sf, sherpa_onnx as S
from multiprocessing import Pool
H = pathlib.Path(__file__).parent; D, O = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]) / 'vo'; O.mkdir(parents=True, exist_ok=True)
N = lambda s: re.sub(r'[^가-힣0-9]', '', s)
def init():
    global T, R
    f = lambda x: str(next(next((D / 'm').glob('sherpa*')).glob(x))); a = next((D / 'asr').glob('sherpa*'))
    T = S.OfflineTts(S.OfflineTtsConfig(model=S.OfflineTtsModelConfig(supertonic=S.OfflineTtsSupertonicModelConfig(duration_predictor=f('duration*'), text_encoder=f('text_enc*'), vector_estimator=f('vector*'), vocoder=f('vocoder*'), tts_json=f('tts.json'), unicode_indexer=f('unicode*'), voice_style=f('voice*')), num_threads=1)))
    R = S.OfflineRecognizer.from_sense_voice(model=str(a / 'model.int8.onnx'), tokens=str(a / 'tokens.txt'), language='ko', use_itn=False, num_threads=1)
def one(w, sp, n):
    g = S.GenerationConfig(); g.sid = 0; g.speed = sp; g.num_steps = n; g.extra = {'lang': 'ko'}; q = T.generate(w, g); x = np.array(q.samples, dtype=np.float32); e = np.where(np.abs(x) > .01)[0]
    return x[max(0, e[0] - 900):e[-1] + 3000], q.sample_rate
def do(job):
    k, t = job; P, out = [], []
    for w in re.findall(r'[^.?!]+[.?!]', t):
        best = (-1,)
        for i in range(4):
            x, sr = one(w.strip(), 1.02 - i * .02, 14 + i * 4); s = R.create_stream(); s.accept_waveform(sr, x); R.decode_stream(s); q = difflib.SequenceMatcher(None, N(w), N(s.result.text)).ratio()
            if q > best[0]: best = (q, s.result.text, x)
            if q > .96: break
        P += [best[2], np.zeros(int(sr * .3), np.float32)]; out.append((round(best[0], 2), best[1]))
    x = np.concatenate(P[:-1]); x = x / np.abs(x).max() * .85; sf.write(O / f'{k}.wav', x, sr); return k, len(x) / sr, out
if __name__ == '__main__':
    L = json.loads((H / 'lines.json').read_text()); only = sys.argv[3:]
    J = [(f'{c}_{k}', v[1]) for c, d in L.items() for k, v in d.items() if not only or f'{c}_{k}' in only]
    m = O / 'man.json'; M = json.loads(m.read_text()) if m.exists() else {}
    with Pool(3, init) as p:
        for k, d, out in p.imap_unordered(do, J): M[k] = d; print(k, round(d, 1), out)
    m.write_text(json.dumps(M)); print(sum(M.values()))
