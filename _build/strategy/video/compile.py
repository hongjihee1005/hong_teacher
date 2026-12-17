#!/usr/bin/env python3
"""사고전략 묶음 영상(교사용·학생용) — Project Zero 공식 세 묶음(+ 책에 없는 네 가지)

    python3 _build/strategy/video/compile.py 출력폴더 [묶음 번호 …] [--teacher|--kid]

묶음은 Project Zero 사고 루틴 도구 모음의 '단원 중 언제 쓰나' 세 묶음
(Introducing and Exploring Ideas · Digging Deeper into Ideas · Synthesizing and Organizing Ideas)이고,
사고전략마다 어느 묶음인지는 Ritchhart·Church·Morrison, Making Thinking Visible(2011)을 따름(data_routines.py의 mtv).
책에 없는 루틴(mtv 0)은 네 번째 묶음 '더 알아보기'.

교사용·학생용 대본(make.py의 teacher_script·kid_script)을 그대로 쓰되, 위 이름표를 묶음 이름으로, 색을 묶음 색으로 바꾸고
사고전략마다 붙던 끝 장면은 빼고 영상 끝에 한 번만 넣음. 목소리는 make.py와 같은 캐시(_work/tts)를 씀.
학생용은 사고전략마다 하던 인사를 'N번째 생각 도구는 ~예요.'로 바꿈.
만드는 것: group-N-<id>-teacher|kid.mp4(챕터·표지 포함) · .srt · .md(대본) · -chapters.txt(유튜브 설명에 붙일 챕터) · -thumb.jpg
"""
import json, re, subprocess, sys, pathlib, shutil
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import make as M
from data_routines import R

GROUPS = [
    dict(n=1, id='explore', mtv=1, ico='🔍', acc='#E8913A', ko='생각 열고 탐색하기', en='Introducing and Exploring Ideas',
         de='배움을 시작할 때 학생이 자기 생각을 말로 꺼내고, 호기심과 궁금증을 일으키도록 돕는 루틴입니다.',
         kid='새로운 것을 배우기 시작할 때, 내 생각을 꺼내고 궁금한 점을 찾게 도와주는 도구예요.'),
    dict(n=2, id='deeper', mtv=3, ico='⚖️', acc='#3F86D6', ko='깊이 파고들기', en='Digging Deeper into Ideas',
         de='분석하고 평가하며, 복잡함을 찾고 서로 연결해 더 깊이 이해하도록 돕는 루틴입니다.',
         kid='왜 그런지 따져 보고, 여러 사람의 생각을 살펴보며 더 깊이 생각하게 도와주는 도구예요.'),
    dict(n=3, id='synthesize', mtv=2, ico='📑', acc='#2FA57F', ko='종합하고 정리하기', en='Synthesizing and Organizing Ideas',
         de='흩어진 생각에서 짜임을 찾고, 결론을 내리고, 주제나 경험의 핵심을 뽑아내도록 돕는 루틴입니다.',
         kid='배운 것을 모으고 정리해서 가장 중요한 것을 찾게 도와주는 도구예요.'),
    dict(n=4, id='more', mtv=0, ico='🧰', acc='#8A63D2', ko='더 알아보기', en='More Thinking Routines',
         de='이 네 가지는 위 세 묶음을 정리한 책에는 나오지 않는 루틴입니다. 미술 감상, 질문 만들기, 짝 활동, 사물 살펴보기 연구에서 나왔습니다.',
         kid='자세히 보기, 질문 만들기, 짝과 이야기하기, 물건 살펴보기를 도와주는 도구예요.'),
]
SRC = ('Project Zero, Harvard Graduate School of Education — PZ Thinking Routine Toolbox (pz.harvard.edu/thinking-routines)<br>'
       '묶음 배정: Ritchhart·Church·Morrison, Making Thinking Visible (2011) · 원문은 CC BY-NC-ND 4.0이라 번역하지 않고 새로 쓴 안내입니다<br>'
       '만든 사람: 초등교사 홍지희')


def script(g, kind='teacher'):
    xs = [x for x in R if x['mtv'] == g['mtv']]
    acc, accs = g['acc'], M.soft(g['acc'])
    kid = kind == 'kid'
    brand = '<span class="em">🧰</span> 생각 도구 <b>학생용</b>' if kid else '<span class="em">💡</span> 사고전략 <b>교사용</b>'
    S, chap = [], []
    def add(slide, *lines, chip, cap=None):
        for ln in lines:
            S.append(dict(slide=dict(dict(acc=acc, accs=accs, brand=brand, chip=chip), **slide), say=M.say(ln), cap=cap if cap is not None else ln))
    chip0 = f'{g["n"]}묶음 {g["ko"]}'
    chap.append((0, '들어가며'))
    if kid:
        add(dict(t='title', ico=g['ico'], ko=g['ko'], en=g['en'], one=g['kid'], who=f'학생용 · 생각 도구 {len(xs)}가지'), chip=chip0, *(
            [f'안녕하세요! 생각 도구 모아 보기, {g["ko"]}예요.', g['kid']]))
    else:
      add(dict(t='title', ico=g['ico'], ko=g['ko'], en=g['en'], one=g['de'], who=f'교사용 묶음 영상 · {len(xs)}가지'), chip=chip0, *(
        [f'사고전략 교사용 묶음 영상, {g["ko"]}입니다.']
        + (['하버드 교육대학원 프로젝트 제로는 사고 루틴을 단원 수업 중 언제 쓰는지에 따라 세 묶음으로 나눕니다.',
            f'그중 {g["ko"]}는, {g["de"]}'] if g['mtv'] else
           ['프로젝트 제로는 사고 루틴을 단원 수업 중 언제 쓰는지에 따라 세 묶음으로 나눕니다.', g['de']])))
    lst = dict(t='list', ico='📋', h='이 영상에서 배울 생각 도구' if kid else '이 영상에서 살펴볼 사고전략', items=[[f'{i}.', x['ko']] for i, x in enumerate(xs, 1)])
    add(dict(lst, on=0), f'이 영상에서는 생각 도구 {len(xs)}가지를 하나씩 배워 봐요.' if kid else f'이 영상에서는 {len(xs)}가지 사고전략을 차례로 살펴봅니다.', chip=chip0)
    for i, x in enumerate(xs, 1):
        add(dict(lst, on=i), x['ko'], chip=chip0)
    for k, x in enumerate(xs, 1):
        chap.append((len(S), x['ko']))
        for j, s in enumerate((M.kid_script if kid else M.teacher_script)(x)):
            if s['slide']['t'] == 'end':
                continue
            if kid and j == 0:   # 영상마다 하던 인사 대신 차례 말하기
                nm = re.sub(r'\(.*\)$', '', x['ko']).replace('~라고 생각했는데, 이제는 ~', '~, 이제는 ~')
                last = re.sub(r'[^가-힣]', '', nm.replace('~', '무엇'))[-1:]
                cop = '이에요' if last and (ord(last) - 0xAC00) % 28 else '예요'
                od = '첫 두 세 네 다섯 여섯 일곱 여덟'.split()[k - 1]
                if re.search(r'[?~]', nm):   # 물음표·물결표로 끝나는 이름은 따옴표로, 읽을 때는 '라는 도구예요'
                    ln = f'{od} 번째 생각 도구는 ‘{nm}’{cop}.'; sy = M.say(f'{od} 번째 생각 도구는, ' + (f'{nm[:-1]}, 라는' if nm.endswith('?') else nm + ('이라는' if cop == '이에요' else '라는')) + ' 도구예요.')
                else:
                    ln = f'{od} 번째 생각 도구는 {nm}{cop}.'; sy = M.say(ln)
                s = dict(s, say=sy, cap=ln)
            sl = dict(s['slide'], acc=acc, accs=accs, chip=f'{chip0} · {k}/{len(xs)}')
            S.append(dict(s, slide=sl))
    chap.append((len(S), '마치며'))
    if kid:
        add(dict(t='end', big=f'<span class="em">{g["ico"]}</span> {g["ko"]}<br>생각이 눈에 보이게!',
                 src='하버드 대학교 Project Zero의 사고 루틴을 바탕으로 새로 쓴 설명입니다 · 만든 사람: 초등교사 홍지희'),
            '생각 도구를 쓰면 내 생각이 눈에 보여요. 친구들과 함께 해 봐요!',
            '이 영상은 하버드 대학교 프로젝트 제로의 사고 루틴을 바탕으로, 초등교사 홍지희가 만들었어요.', chip=chip0)
        return xs, S, chap
    add(dict(t='end', big=f'<span class="em">{g["ico"]}</span> {g["ko"]}<br><span style="font-size:52px">학생용 안내 · 활동지는 자료실 사고전략 메뉴에</span>', src=SRC),
        '이 안내는 하버드 교육대학원 프로젝트 제로의 사고 루틴을 바탕으로 새로 쓴 것입니다.',
        '학생용 안내와 활동지는 초등교사 홍지희 자료실의 사고전략 메뉴에 있습니다.', chip=chip0)
    return xs, S, chap


def hms(t):
    t = int(t); h, r = divmod(t, 3600); m, s = divmod(r, 60)
    return f'{h}:{m:02}:{s:02}' if h else f'{m}:{s:02}'


def build(g, out, kind='teacher'):
    kid = kind == 'kid'; W = '학생용' if kid else '교사용'
    xs, segs, chap = script(g, kind)
    for i, s in enumerate(segs):
        s['slide']['cap'] = s['cap']; s['slide']['prog'] = (i + 1) / len(segs)
    name = f'group-{g["n"]}-{g["id"]}-{kind}'
    work = out / '_work' / name; cache = out / '_work' / 'tts'
    shutil.rmtree(work, ignore_errors=True); work.mkdir(parents=True); cache.mkdir(parents=True, exist_ok=True)
    # 썸네일
    th = dict(t='thumb', acc=g['acc'], accs=M.soft(g['acc'], .32), brand='', chip='', cap='', prog=0, ico=g['ico'], nm=g['ko'], sub=g['en'],
              kicker=(f'<span class="em">🧰</span> 생각 도구' if kid else f'<span class="em">💡</span> 사고전략') + f' · {g["n"]}묶음', who=f'{W} · {len(xs)}가지 모아 보기')
    (work / 'th.json').write_text(json.dumps([dict(slide=th)], ensure_ascii=False), encoding='utf-8')
    subprocess.run(['node', str(HERE / 'render.js'), str(work / 'th.json'), str(work / 'th')], check=True)
    thumb = out / f'{name}-thumb.jpg'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(work / 'th' / '000.png'), '-vf', 'scale=1280:720:flags=lanczos', '-q:v', '2', str(thumb)], check=True)
    # 장면
    (work / 'segs.json').write_text(json.dumps(segs, ensure_ascii=False), encoding='utf-8')
    subprocess.run(['node', str(HERE / 'render.js'), str(work / 'segs.json'), str(work / 'img')], check=True)
    voice, rate = M.VOICE[kind]
    imgs, wavs, srt, starts, t = [], [], [], [], 0.0
    firsts = {i for i, _ in chap}
    for i, s in enumerate(segs):
        starts.append(t)
        a = M.tts(s['say'], voice, rate, cache)
        pad = M.PAUSE + (0.5 if i in firsts or s['slide']['t'] in ('end', 'title') else 0)
        w = work / f'{i:03}.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(a), '-af', f'apad=pad_dur={pad}', '-ar', '24000', '-ac', '1', str(w)], check=True)
        d = M.dur(w); wavs.append(w); imgs.append((work / 'img' / f'{i:03}.png', d))
        srt.append(f'{i + 1}\n{M.srt_t(t)} --> {M.srt_t(t + d - M.PAUSE / 2)}\n{s["cap"]}\n'); t += d
    total = t
    (work / 'a.txt').write_text(''.join(f"file '{w}'\n" for w in wavs))
    (work / 'v.txt').write_text(''.join(f"file '{p}'\nduration {d:.3f}\n" for p, d in imgs) + f"file '{imgs[-1][0]}'\n")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(work / 'a.txt'), str(work / 'a.wav')], check=True)
    # 챕터(mp4 안 + 유튜브 설명용 글)
    cs = [(starts[i], nm) for i, nm in chap]
    meta = ';FFMETADATA1\ntitle=사고전략 ' + g['ko'] + f' ({W} 묶음)\n'
    for k, (st, nm) in enumerate(cs):
        en = cs[k + 1][0] if k + 1 < len(cs) else total
        meta += f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={int(st * 1000)}\nEND={int(en * 1000)}\ntitle={nm}\n'
    (work / 'meta.txt').write_text(meta, encoding='utf-8')
    mp4 = out / f'{name}.mp4'
    raw = work / 'raw.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(work / 'v.txt'), '-i', str(work / 'a.wav'),
                    '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-tune', 'stillimage', '-crf', '22', '-preset', 'medium',
                    '-c:a', 'aac', '-b:a', '128k', '-shortest', str(raw)], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-i', str(work / 'meta.txt'), '-i', str(thumb),
                    '-map', '0', '-map', '2', '-map_metadata', '1', '-map_chapters', '1', '-c', 'copy',
                    '-disposition:v:1', 'attached_pic', '-movflags', '+faststart', str(mp4)], check=True)
    (out / f'{name}.srt').write_text('\n'.join(srt), encoding='utf-8')
    (out / f'{name}-chapters.txt').write_text(
        f'사고전략 {g["n"]}묶음 · {g["ko"]} ({g["en"]}) — {W}\n\n' + ''.join(f'{hms(st)} {nm}\n' for st, nm in cs)
        + '\n출처: Project Zero, Harvard Graduate School of Education — PZ Thinking Routine Toolbox (https://pz.harvard.edu/thinking-routines)\n'
          '묶음 배정: Ritchhart, Church, Morrison, Making Thinking Visible (2011)\n'
          '원문 자료는 CC BY-NC-ND 4.0이라 번역하지 않고 생각을 바탕으로 새로 쓴 안내입니다. 만든 사람: 초등교사 홍지희\n', encoding='utf-8')
    (out / f'{name}.md').write_text(f'# 사고전략 {g["n"]}묶음 {g["ko"]} — {W} 묶음 영상 대본\n\n길이 {hms(total)} · 목소리 {voice}\n\n'
                                    + ''.join(f'{i + 1}. {s["cap"]}\n' for i, s in enumerate(segs)), encoding='utf-8')
    print(f'{mp4.name}: {hms(total)}, 장면 {len(segs)}개, 챕터 {len(cs)}개')


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not args:
        raise SystemExit(__doc__)
    out = pathlib.Path(args[0]).expanduser().resolve(); out.mkdir(parents=True, exist_ok=True)
    ns = [int(a) for a in args[1:]] or [g['n'] for g in GROUPS]
    for g in GROUPS:
        if g['n'] in ns:
            for k in (['kid'] if '--kid' in sys.argv else ['teacher'] if '--teacher' in sys.argv else ['teacher', 'kid']):
                build(g, out, k)
