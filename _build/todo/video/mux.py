#!/usr/bin/env python3
"""python3 mux.py <출력 폴더> <저장 mp4> — 장마다 프레임 → 영상, 말소리·효과음·로고를 얹어 하나로(1920×1080). 같은 이름 .srt와 장 시작 시각도 만듦"""
import json, re, subprocess, sys, pathlib
from concurrent.futures import ThreadPoolExecutor
H = pathlib.Path(__file__).resolve().parent; R = H.parents[2]; O, DST = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
N = ['intro', 'week', 'add', 'edit', 'view', 'share', 'set', 'phone', 'end']; L = json.loads((H / 'lines.json').read_text()); MAN = json.loads((O / 'vo/man.json').read_text())
def run(*a): subprocess.run([str(x) for x in a], check=True, stdout=subprocess.DEVNULL)
ff = lambda *a: run('ffmpeg', '-y', '-loglevel', 'error', *a)
S = O / 'snd'; S.mkdir(exist_ok=True); P = R / 'common/lib/piano'
ff('-i', P / 'C5.mp3', '-i', P / 'Ds5.mp3', '-i', P / 'A5.mp3', '-filter_complex', '[0]atrim=0:1.6,volume=.5[a];[1]atrim=0:1.4,asetrate=46724,aresample=44100,adelay=110|110,volume=.4[b];[2]atrim=0:1.3,asetrate=39289,aresample=44100,adelay=230|230,volume=.35[c];[a][b][c]amix=3:normalize=0,afade=t=out:st=1.1:d=0.6', '-t', '1.8', '-ar', '44100', '-ac', '2', S / 'chime.wav')
ff('-f', 'lavfi', '-i', "aevalsrc='0.5*sin(2*PI*2200*t)*exp(-t*160)+0.25*(random(0)-0.5)*exp(-t*300)':s=44100:d=0.06", '-ac', '2', S / 'click.wav')
M = {n: json.loads((O / n / 'meta.json').read_text()) for n in N}; logo = R / 'work/class-assign/logo.png'
def seg(n):
    m = M[n]; f = m['frames']; a = m['tbeg']; d = m['tend'] - a; i0 = max(i for i, t in enumerate(f) if t <= a or i == 0); T = []
    for i in range(i0, len(f)): s = max(f[i], a); e = f[i + 1] if i + 1 < len(f) else m['tend']; T.append(f"file '{O}/{n}/f/{i:05d}.jpg'\nduration {max(e - s, .001):.4f}")
    (O / n / 'l.txt').write_text('\n'.join(T + [T[-1].split('\n')[0]]) + '\n')
    fade = '' if n == 'intro' else ',fade=t=in:d=0.25:color=0x17402f'
    ff('-f', 'concat', '-safe', '0', '-i', O / n / 'l.txt', '-i', logo, '-filter_complex', f'[0:v]fps=30,scale=1920:1080,tpad=stop_mode=clone:stop_duration=1{fade},fade=t=out:st={d - .2:.3f}:d=0.2:color=0x17402f[b];[1:v]scale=93:93:flags=lanczos,format=rgba,colorchannelmixer=aa=.95[g];[b][g]overlay=W-w-34:12,format=yuv420p[v]', '-map', '[v]', '-t', f'{round(d * 30) / 30:.4f}', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-threads', '2', '-r', '30', '-video_track_timescale', '30000', O / f'{n}.mp4')
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(O / f'{n}.mp4')]))
with ThreadPoolExecutor(2) as ex: D = list(ex.map(seg, N))
ins, fl, srt, at, ch = [], [], [], 0, []
tc = lambda t: f'{int(t // 3600):02d}:{int(t // 60 % 60):02d}:{int(t % 60):02d},{int(t % 1 * 1000):03d}'
for n, d in zip(N, D):
    ch.append((at, n))
    for s in M[n]['sounds']:
        t = max(0, at + s['t'] - M[n]['tbeg']); ms = int(t * 1000); i = len(fl); ins += ['-i', s.get('f') or S / f"{s['k']}.wav"]; fl.append(f"[{i}:a]aresample=44100,aformat=channel_layouts=stereo,volume={dict(vo=1, click=.35, chime=.6)[s['k']]},adelay={ms}|{ms}[s{i}]")
        if s['k'] == 'vo': k = pathlib.Path(s['f']).stem.split('_')[1]; srt.append((t, t + MAN[f'{n}_{k}'] + .2, L[n][k][1].replace('티 할일모아', 'T할일모아')))
    at += d
ff(*ins, '-filter_complex', ';'.join(fl) + ';' + ''.join(f'[s{i}]' for i in range(len(fl))) + f'amix={len(fl)}:normalize=0:dropout_transition=0,loudnorm=I=-16:TP=-1.5:LRA=11,apad,atrim=0:{at:.3f}[a]', '-map', '[a]', '-ar', '48000', O / 'a.wav')
(O / 'all.txt').write_text(''.join(f"file '{O}/{n}.mp4'\n" for n in N))
ff('-f', 'concat', '-safe', '0', '-i', O / 'all.txt', '-i', O / 'a.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', DST)
DST.with_suffix('.srt').write_text('\n'.join(f'{i}\n{tc(a)} --> {tc(b)}\n{t}\n' for i, (a, b, t) in enumerate(srt, 1)))
print(f'{at:.1f}초', [(f'{int(t // 60)}:{int(t % 60):02d}', n) for t, n in ch])
