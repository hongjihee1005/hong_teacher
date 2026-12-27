"""빠진 영어 말 녹음(AI 음성 Supertonic 3, sherpa-onnx). 쓰는 법: build.py가 남긴 miss.json을 읽음 — python3 rec.py <모델 폴더> <whisper 폴더> [i n]
모델: github.com/k2-fsa/sherpa-onnx releases의 sherpa-onnx-supertonic-3-tts-int8-2026-05-11 · sherpa-onnx-whisper-base.en(녹음을 다시 받아 적어 확인)"""
import sys, json, re, hashlib, subprocess, difflib, os, numpy as np, soundfile as sf, sherpa_onnx as S
from pathlib import Path
H = Path(__file__).resolve().parent; D, W = (a.rstrip('/') + '/' for a in sys.argv[1:3]); i, n = map(int, sys.argv[3:5]) if len(sys.argv) > 4 else (0, 1)
T = S.OfflineTts(S.OfflineTtsConfig(model=S.OfflineTtsModelConfig(supertonic=S.OfflineTtsSupertonicModelConfig(**{k: D + f for k, f in dict(duration_predictor='duration_predictor.int8.onnx', text_encoder='text_encoder.int8.onnx', vector_estimator='vector_estimator.int8.onnx', vocoder='vocoder.int8.onnx', tts_json='tts.json', unicode_indexer='unicode_indexer.bin', voice_style='voice.bin').items()}), num_threads=1)))
R = S.OfflineRecognizer.from_whisper(encoder=W + 'base.en-encoder.int8.onnx', decoder=W + 'base.en-decoder.int8.onnx', tokens=W + 'base.en-tokens.txt', num_threads=1); N = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
GAP = .6   # 문장 사이 쉼(초) — 한꺼번에 읽히면 0~.45초로 들쭉날쭉하고 붙어서 들려(2026-12-26 선생님), 문장마다 따로 읽혀 이어 붙임
def one(t, sid):
    b = None
    for k in range(5):
        g = S.GenerationConfig(); g.sid = sid; g.num_steps = 16 + k * 4; g.speed = .92; g.extra['lang'] = 'en'; a = T.generate(t, g); x = np.array(a.samples, dtype=np.float32); s = R.create_stream(); s.accept_waveform(a.sample_rate, np.concatenate([np.zeros(8000, np.float32), x, np.zeros(8000, np.float32)])); R.decode_stream(s); q = difflib.SequenceMatcher(None, N(t), N(s.result.text)).ratio()
        if b is None or q > b[0]: b = (q, s.result.text.strip(), x)
        if q > .97: break
    q, h, x = b; e = np.where(np.abs(x) > .01)[0]; x = x[max(0, e[0] - 600):e[-1] + 1800].copy(); n = 400; x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); v = x[np.abs(x) > .02]; return q, h, x / np.sqrt((v ** 2).mean()) * .12, a.sample_rate
for sid, t in json.loads((H / 'miss.json').read_text(encoding='utf-8'))[i::n]:
    L = [one(p, sid) for p in re.split(r'(?<=[.!?])\s+', t)]; sr = L[0][3]; z = np.zeros(int(GAP * sr), np.float32); x = np.concatenate([np.zeros(900, np.float32)] + [y for j, p in enumerate(L) for y in ([z] if j else []) + [p[2]]] + [np.zeros(2500, np.float32)]); x = x / np.abs(x).max() * .9; f = H / (hashlib.md5(f'{sid}:{t}'.encode()).hexdigest()[:10]); w = f'/tmp/town-{os.getpid()}.wav'; sf.write(w, x, sr)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, '-af', 'acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-15:TP=-1.5', '-ac', '1', '-ar', '24000', '-b:a', '64k', str(f) + '.mp3'], check=True); print('%.2f' % min(p[0] for p in L), sid, t, '←', ' / '.join(p[1] for p in L), '%.1fs' % (len(x) / sr), flush=True)
