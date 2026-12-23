#!/usr/bin/env python3
"""python3 mux.py <out폴더> <이름> <저장 mp4> — 녹화 프레임 + 효과음 + 로고 → mp4"""
import json, subprocess, sys, pathlib
OUT, NAME, DST = pathlib.Path(sys.argv[1]), sys.argv[2], sys.argv[3]
REPO = pathlib.Path('/home/user/hong_teacher')
D = OUT / NAME
M = json.loads((D / 'meta.json').read_text())
SND = OUT / 'snd'; SND.mkdir(exist_ok=True)
run = lambda *a: subprocess.run(a, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)

# 효과음 만들기(한 번)
P = REPO / 'common/lib/piano'
if not (SND / 'chime.wav').exists():
    run('ffmpeg', '-y', '-i', P / 'C5.mp3', '-i', P / 'Ds5.mp3', '-i', P / 'A5.mp3', '-filter_complex',
        '[0]atrim=0:1.6,volume=0.55[a];[1]atrim=0:1.4,adelay=110|110,volume=0.45[b];[2]atrim=0:1.3,adelay=230|230,volume=0.4[c];'
        '[a][b][c]amix=3:normalize=0,afade=t=out:st=1.1:d=0.6,aresample=44100,pan=stereo|c0=c0|c1=c0', '-t', '1.8', SND / 'chime.wav')
    run('ffmpeg', '-y', '-f', 'lavfi', '-i', "aevalsrc='0.5*sin(2*PI*2200*t)*exp(-t*160)+0.25*(random(0)-0.5)*exp(-t*300)':s=44100:d=0.06",
        '-ac', '2', SND / 'click.wav')
    run('ffmpeg', '-y', '-f', 'lavfi', '-i', "aevalsrc='0.5*(random(0)-0.5)*exp(-t*70)+0.35*(random(0)-0.5)*exp(-(t-0.09)*90)*gte(t,0.09)':s=44100:d=0.22",
        '-af', 'highpass=f=900,lowpass=f=7000', '-ac', '2', SND / 'shutter.wav')
    run('ffmpeg', '-y', '-f', 'lavfi', '-i', "aevalsrc='0.45*sin(2*PI*(420*t+1500*t*t))*exp(-t*22)':s=44100:d=0.18",
        '-ac', '2', SND / 'pop.wav')

t0 = M['frames'][0]
end = M['tend'] - t0
fr = M['frames']
# 처음 0.35초(제목 카드가 뜨기 전)는 자름
CUT = 0.35
lst = []
for i, t in enumerate(fr):
    nt = fr[i + 1] if i + 1 < len(fr) else M['tend']
    lst.append(f"file 'f/{i:05d}.jpg'\nduration {max(nt - t, 0.001):.4f}")
lst.append(f"file 'f/{len(fr) - 1:05d}.jpg'")
(D / 'list.txt').write_text('\n'.join(lst) + '\n')

vol = {'click': 0.6, 'shutter': 1.0, 'pop': 0.7, 'chime': 0.8, 'vo': 1.0}
ins, fl = [], []
for i, s in enumerate(M['sounds']):
    ms = int(max(0, s['t'] - t0 - CUT) * 1000)
    ins += ['-i', s.get('f') or str(SND / (s['k'] + '.wav'))]
    fl.append(f"[{i + 2}:a]aresample=44100,aformat=channel_layouts=stereo,volume={vol[s['k']]},adelay={ms}|{ms}[s{i}]")
n = len(M['sounds'])
logo = REPO / 'work/class-assign/logo.png'
fc = (f"[0:v]trim=start={CUT},setpts=PTS-STARTPTS,fps=30,format=yuv420p[bg];"
      f"[1:v]scale=62:62,format=rgba,colorchannelmixer=aa=0.95[lg];[bg][lg]overlay=W-w-18:16,format=yuv420p[v];"
      + ';'.join(fl) + ';' + ''.join(f'[s{i}]' for i in range(n)) +
      f"amix={n}:normalize=0:dropout_transition=0,alimiter=limit=0.9,apad,atrim=0:{end - CUT:.2f}[a]")
cmd = ['ffmpeg', '-y', '-f', 'concat', '-safe', '0', '-i', str(D / 'list.txt'), '-i', str(logo)] + ins + [
    '-filter_complex', fc, '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'slow', '-crf', '21',
    '-c:a', 'aac', '-b:a', '128k', '-t', f'{end - CUT:.2f}', '-movflags', '+faststart', DST]
r = subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, text=True)
if r.returncode: print(r.stderr[-3000:]); sys.exit(1)
print('ok', DST)
