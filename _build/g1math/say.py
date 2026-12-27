#!/usr/bin/env python3
"""1학년 수학 목소리(AI 음성 Supertonic 3 — sherpa-onnx 모델 파일, OpenRAIL-M). python3 say.py u1 <모델 폴더> [몇째 몇묶음]
수만 있는 짧은 말은 그대로 읽히면 흐려서 조금 천천히. 이미 있는 mp3는 건드리지 않음 → grade1/math/voice/<글 md5 앞 10자>.mp3. 받아쓰기로 확인한 정도는 <모델 폴더>/chk.<묶음>.json"""
import os, sys, json, re, hashlib, subprocess, pathlib, difflib, numpy as np, sherpa_onnx as S
H = pathlib.Path(__file__).resolve().parent; O = pathlib.Path(os.environ.get('SAY_OUT') or H.parents[1] / 'grade1/math/voice'); O.mkdir(parents=True, exist_ok=True); u, D = sys.argv[1], pathlib.Path(sys.argv[2]); i, n = map(int, sys.argv[3:5]) if len(sys.argv) > 4 else (0, 1)
L = json.loads(subprocess.run(['node', os.environ.get('SAY_JS') or str(H / 'voice.js'), u], capture_output=True, text=True, check=True).stdout)
m = next(D.glob('sherpa*supertonic*')); f = lambda x: str(next(m.glob(x)))
T = S.OfflineTts(S.OfflineTtsConfig(model=S.OfflineTtsModelConfig(supertonic=S.OfflineTtsSupertonicModelConfig(duration_predictor=f('duration*.onnx'), text_encoder=f('text_enc*.onnx'), vector_estimator=f('vector*.onnx'), vocoder=f('vocoder*.onnx'), tts_json=f('tts.json'), unicode_indexer=f('unicode*'), voice_style=f('voice*')), num_threads=1)))
a = next((D / 'asr').glob('*')); R = S.OfflineRecognizer.from_sense_voice(model=str(a / 'model.int8.onnx'), tokens=str(a / 'tokens.txt'), language='ko', use_itn=False, num_threads=1); N = lambda s: re.sub(r'[^가-힣0-9]', '', s); Q = {}
DG = [str.maketrans(dict(zip('0123456789', w))) for w in ('영일이삼사오육칠팔구', ['영', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'], ['영', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉'])]
SN = lambda n: '백' if n > 99 else (('' if n < 20 else '영일이삼사오육칠팔구'[n // 10]) + '십' if n > 9 else '') + ('영일이삼사오육칠팔구'[n % 10] if n % 10 or n < 10 else '')
NV = lambda n: '백' if n > 99 else ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'][n // 10] + ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'][n % 10]
def like(t, x):   # 받아쓰기가 수를 숫자로 적으므로 여러 가지로 읽어 견줌
    X = [x.translate(d) for d in DG] + [re.sub(r'\d+', lambda m: f(int(m[0])), x) for f in (SN, NV)]
    return max(difflib.SequenceMatcher(None, N(t), N(y)).ratio() for y in X)
def gen(t, sp, st):
    g = S.GenerationConfig(); g.sid = 5; g.speed = sp; g.num_steps = st; g.extra = {'lang': 'ko'}; q = T.generate(t, g); x = np.array(q.samples, dtype=np.float32); e = np.where(np.abs(x) > .012)[0]; return x[max(0, e[0] - 900):e[-1] + 2600], q.sample_rate
for t in L[i::n]:
    p = O / (hashlib.md5(t.encode()).hexdigest()[:10] + '.mp3')
    if p.exists(): continue
    short = len(N(t)) < 5; best = (-1,)
    for k in range(5):
        P = []
        for w in re.findall(r'[^.?!]+[.?!]?', t):
            if N(w): y, sr = gen(w.strip() if w.strip()[-1] in '.?!' else w.strip() + '.', .86 if len(N(w)) < 5 else .94 - k * .03, 12 + k * 4); P += [y, np.zeros(int(sr * .28), np.float32)]
        x = np.concatenate(P[:-1]); s = R.create_stream(); s.accept_waveform(sr, x); R.decode_stream(s); q = like(t, s.result.text)
        if q > best[0]: best = (q, s.result.text, x)
        if q > .92: break
    q, tx, x = best; x = x / np.abs(x).max() * .85
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', '24000', '-b:a', '40k', str(p)], input=x.astype(np.float32).tobytes(), check=True); Q[t] = [round(q, 2), tx]
(D / f'chk.{i}.json').write_text(json.dumps(Q, ensure_ascii=False, indent=0))
