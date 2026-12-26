"""책 읽는 소리(AI 음성 Supertonic 3). python3 rec.py <모델 폴더> <whisper 폴더> [i n] → voice/s/*.mp3(문장마다), python3 rec.py join → voice/1~6.mp3 + time.json"""
import sys, json, re, hashlib, subprocess, difflib, os
from pathlib import Path
from data import load
H = Path(__file__).resolve().parent; V = H / 'voice'; D = Path(os.environ.get('BKTMP', '/tmp/bookroom-voice')); D.mkdir(parents=True, exist_ok=True); B, _, _ = load(); SET = {1: (1, .82), 2: (1, .85), 3: (1, .9), 4: (4, .94), 5: (4, .97), 6: (8, .98)}
L = [(l, e) for l in B for p in B[l] for e, _ in p]; fn = lambda l, e: D / (hashlib.md5(f'{l}:{e}'.encode()).hexdigest()[:12] + '.wav')
if sys.argv[1] == 'join':
    import numpy as np, soundfile as sf
    TM = {}
    for l in B:
        t = .3; X = []; TM[l] = []; sr = 24000
        for k, e in L:
            if k != l: continue
            x, s = sf.read(fn(l, e), dtype='float32'); assert s == sr; TM[l].append([round(t, 3), round(len(x) / sr + .06, 3)]); X += [x, np.zeros(int(.5 * sr), 'float32')]; t += len(x) / sr + .5
        w = D / f'{l}.wav'; sf.write(w, np.concatenate([np.zeros(int(.3 * sr), 'float32')] + X), sr); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, '-ac', '1', '-b:a', '56k', V / f'{l}.mp3'], check=True)
    (V / 'time.json').write_text(json.dumps(TM), encoding='utf-8'); sys.exit(print({l: round(sum(d for _, d in TM[l])) for l in TM}))
import numpy as np, soundfile as sf, sherpa_onnx as S
M, W = (a.rstrip('/') + '/' for a in sys.argv[1:3]); i, n = map(int, sys.argv[3:5]) if len(sys.argv) > 4 else (0, 1)
T = S.OfflineTts(S.OfflineTtsConfig(model=S.OfflineTtsModelConfig(supertonic=S.OfflineTtsSupertonicModelConfig(**{k: M + f for k, f in dict(duration_predictor='duration_predictor.int8.onnx', text_encoder='text_encoder.int8.onnx', vector_estimator='vector_estimator.int8.onnx', vocoder='vocoder.int8.onnx', tts_json='tts.json', unicode_indexer='unicode_indexer.bin', voice_style='voice.bin').items()}), num_threads=1)))
R = S.OfflineRecognizer.from_whisper(encoder=W + 'base.en-encoder.int8.onnx', decoder=W + 'base.en-decoder.int8.onnx', tokens=W + 'base.en-tokens.txt', num_threads=1); N = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
for l, e in L[i::n]:
    f = fn(l, e)
    if f.exists(): continue
    sid, sp = SET[l]; b = None; t = re.sub('[“”]', '', e).replace('’', "'")
    for k in range(4):
        g = S.GenerationConfig(); g.sid = sid; g.num_steps = 16 + k * 4; g.speed = sp; g.extra['lang'] = 'en'; a = T.generate(t, g); x = np.array(a.samples, dtype=np.float32); s = R.create_stream(); s.accept_waveform(a.sample_rate, np.concatenate([np.zeros(8000, np.float32), x, np.zeros(8000, np.float32)])); R.decode_stream(s); q = difflib.SequenceMatcher(None, N(t), N(s.result.text)).ratio()
        if b is None or q > b[0]: b = (q, s.result.text.strip(), x)
        if q > .96: break
    q, h, x = b; z = np.where(np.abs(x) > .01)[0]; x = x[max(0, z[0] - 900):z[-1] + 2600]; w = str(f) + '.raw.wav'; sf.write(w, x / np.abs(x).max() * .9, a.sample_rate); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, '-af', 'acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-16:TP=-1.5', '-ac', '1', '-ar', '24000', str(f)], check=True); print('%.2f' % q, l, e, '←', h, flush=True)
