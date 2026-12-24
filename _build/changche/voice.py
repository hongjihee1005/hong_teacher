"""영상 목소리 만들기(AI 음성 Supertonic 3, 목소리 F1, 모델 OpenRAIL-M) — pip install supertonic(파이썬 3.13)
   python3 voice.py [g1-0-0 …]   만든 말은 CCVOICE(기본 ~/.cache/ccvoice)에 글마다 두어 다시 만들지 않음 → project/changche/voice/<id>-<차시>.mp3, data/voice.json"""
import json, sys, os, re, hashlib, subprocess, wave
import numpy as np
from pathlib import Path
import merge
H = Path(__file__).resolve().parent; OUT = H.parent.parent / 'project' / 'changche' / 'voice'; OUT.mkdir(parents=True, exist_ok=True)
C = Path(os.environ.get('CCVOICE', os.path.expanduser('~/.cache/ccvoice'))); C.mkdir(parents=True, exist_ok=True)
D = '영일이삼사오육칠팔구'
def sino(n):
    n = int(n)
    if n == 0: return '영'
    r = ''
    for u, w in ((10000, '만'), (1000, '천'), (100, '백'), (10, '십')):
        if n >= u:
            q = n // u; r += ('' if q == 1 else sino(q)) + w; n %= u
    return r + (D[n] if n else '')
N1 = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉']; N10 = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔']
def nat(n):
    n = int(n)
    if n == 20: return '스무'
    return N10[n // 10] + N1[n % 10]
CNT = '가지|바퀴|대(?=만큼|가 |를 |의 )|명|개|살|마리|잔|곳|군데|사람|시간|시(?![속소])|알|모금|걸음|달|장(?!소)|권|병|벌|줄|송이|채|쪽(?=으로 나)|배(?=[^터])'
def say(t):
    t = re.sub(r'[“”"‘’\']', '', t)
    for a, b in (('1331', '일삼삼일'), ('1577-0199', '일오칠칠에 공일구구'), ('DMZ', '디엠지'), ('BTS', '비티에스'), ('Wee', '위'), ('NGO', '엔지오'), ('AI', '에이아이'), ('1577-1391', '일오칠칠에 일삼구일'), ('1899-9988', '일팔구구에 구구팔팔'), ('0117', '공일일칠'), ('2-4-1', '이 사 일'), ('KF94', '케이에프 구사'), ('KF80', '케이에프 팔공'), ('VDT', '브이디티'), ('OX', '오엑스'), ('UCC', '유씨씨'), ('SOS', '에스오에스'), ('1388', '일삼팔팔'), ('1366', '일삼육육'), ('1336', '일삼삼육'), ('1339', '일삼삼구'), ('119', '일일구'), ('112', '일일이'), ('117', '일일칠'), ('111', '일일일'), ('182', '일팔이'), ('109', '일공구'),
                 ('AED', '에이이디'), ('KC', '케이씨'), ('PM', '피엠'), ('SNS', '에스엔에스'), ('CPR', '씨피알'), ('PC', '피씨'), ('LED', '엘이디'), ('LPG', '엘피지'), ('LNG', '엘엔지'), ('CCTV', '씨씨티비'), ('TV', '티비'), ('ABC', '에이비씨'), ('QR', '큐알'), ('℃', '도'), ('°C', '도'), ('㎝', '센티미터'), ('km/h', '킬로미터'), ('km', '킬로미터'), ('cm', '센티미터'), ('mg', '밀리그램'), ('mL', '밀리리터'), ('mm', '밀리미터'), ('kg', '킬로그램'), ('%', '퍼센트'), ('㎍', '마이크로그램')):
        t = t.replace(a, b)
    t = re.sub(r'(\d),(\d{3})', r'\1\2', t)
    t = re.sub(r'(?<!\d)6월', '유월', t); t = re.sub(r'(?<!\d)10월', '시월', t)
    t = re.sub(r'(\d+)\s*[~∼]\s*(\d+)(' + CNT + ')', lambda m: f'{nat(m[1])} {m[3]}에서 {nat(m[2])} {m[3]}' if int(m[2]) < 60 else m[0], t)
    t = re.sub(r'(\d+)\s*[~∼]\s*(\d+)', lambda m: f'{sino(m[1])}에서 {sino(m[2])}', t)
    t = re.sub(r'(\d+)\.(\d+)', lambda m: sino(m[1]) + ' 점 ' + ' '.join(D[int(x)] for x in m[2]), t)
    t = re.sub(r'(\d+) ?(' + CNT + ')', lambda m: (nat(m[1]) if 0 < int(m[1]) < 60 else sino(m[1])) + ' ' + m[2], t)
    t = re.sub(r'(?<!\d)(\d) ?번(?= |[^ ]*?(?:이상|씩|이나|만|을|은|정도|쯤|더))(?! ?(?:버튼|출구|전화|문제))', lambda m: N1[int(m[1])] + ' 번' if int(m[1]) else m[0], t)
    t = t.replace('29번, 다칠', '스물아홉 번, 다칠').replace('300번 있', '삼백 번 있')
    t = re.sub(r'(?<!\d)123(?= 콜)', '일이삼', t); t = re.sub(r'(?<!\d)129(?=로|에|번| )', '일이구', t); t = re.sub(r'(\d+) ?m(?![a-zA-Z])', r'\1미터', t)
    t = re.sub(r'\d+', lambda m: sino(m[0]), t)
    t = re.sub(r'(?<![A-Za-z])([ABCDK])(?![A-Za-z])', lambda m: {'A': '에이', 'B': '비', 'C': '씨', 'D': '디', 'K': '케이'}[m[1]], t)
    t = re.sub(r'\s*[·/]\s*', ', ', t); t = re.sub(r'[()\[\]○✕→]', ' ', t).replace('!', '!').replace('…', '.')
    return re.sub(r'\s+', ' ', t).strip()
def main():
    ids = sys.argv[1:]
    sets, _ = merge.load(ids or None, voice=False)
    vf = H / 'data' / 'voice.json'; V = json.loads(vf.read_text('utf-8')) if vf.exists() else {}
    T = st = None
    for s in sets:
        sid = merge.SID(s)
        for i, L in enumerate(s['lessons']):
            xs = [v['s'] for v in L['vid']]; old = V.get(sid, {}).get(str(i)); f = OUT / f'{sid}-{i+1}.mp3'
            if old and old['x'] == xs and f.exists(): continue
            pcm = []; ds = []
            for x in xs:
                y = say(x); k = C / (hashlib.sha1(y.encode()).hexdigest() + '.wav')
                if not k.exists():
                    if T is None:
                        from supertonic import TTS
                        T = TTS(model='supertonic-3'); st = T.get_voice_style('F1')
                    wav, _ = T.synthesize(y, voice_style=st, lang='ko', total_steps=8, speed=1.0, silence_duration=.2)
                    T.save_audio(wav, str(k))
                w = wave.open(str(k)); sr = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), np.int16); w.close()
                nz = np.where(np.abs(a) > 260)[0]
                if len(nz): a = a[max(0, nz[0] - int(.06 * sr)):nz[-1] + int(.12 * sr)]
                a = np.concatenate([np.zeros(int(.25 * sr), np.int16), a, np.zeros(int(.5 * sr), np.int16)])
                pcm.append(a); ds.append(round(len(a) / sr, 3))
            r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-17:TP=-1.5', '-ar', '24000', '-b:a', '32k', str(f)], input=np.concatenate(pcm).tobytes())
            assert r.returncode == 0
            V.setdefault(sid, {})[str(i)] = {'x': xs, 'd': ds}
            vf.write_text(json.dumps(V, ensure_ascii=False, separators=(',', ':')), 'utf-8')
        print(sid, round(sum(sum(l['d']) for l in V[sid].values())), '초', flush=True)
if __name__ == '__main__': main()
