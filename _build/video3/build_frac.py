#!/usr/bin/env python3
"""3학년 수학 '분수 개념 익히기' 영상 메뉴(grade3/math/frac-videos/index.html)를 만듭니다.
(2026-12-20 선생님 요청 '분수 개념은 수학과 연결해야 하는데')

    python3 _build/video3/build_frac.py          # 만들고 메뉴 디자인(apply_theme)까지
    python3 _build/video3/build_frac.py check    # 점검만

영상은 유튜브 재생목록 「초등학교 분수 개념 익히기」 27편(자연수 이야기 3 · 분수 준비 11 · 분수 특별편 13)이고,
제목 '분수준비 05화 …'처럼 묶음 이름 + 화 번호로 _build/youtube/channel.json에서 주소를 저절로 찾습니다.
모양·기능(묶음 고르기, 이어서 보기, 본 영상 표시)은 수학·과학 영상 메뉴(build.py·build_sci.py)와 같습니다.
아직 올리지 않은 편은 '곧 올라와요'. 새 편을 만들면 EPISODES에 한 줄 더하세요.
메뉴 HTML을 직접 고치지 마세요. 수학방(grade3/math/index.html)의 '분수 개념 익히기' 카드 편 수도 이 빌드가 맞춥니다.
"""
import html, json, pathlib, re, subprocess, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
import build as B          # 수학 영상 메뉴의 CSS·JS·주소 꼴
import build_sci as S      # 줄 모양(row)·CSS_MORE

# (코드, 묶음 이름, 유튜브 제목 앞 낱말, 짧은 설명) — 코드는 메뉴 JS가 '첫 글자 = 학기'로 읽으므로 모두 1로 둠
UNITS = [('1-1', '자연수 이야기', '자연수이야기', '수를 세는 데서 시작해요'),
         ('1-2', '분수 준비', '분수준비', '곱셈·나눗셈으로 똑같이 나누기'),
         ('1-3', '분수 특별편', '분수특별편', '3학년 분수 단원을 차근차근')]

T = {
    '1-1': ['자연수란 무엇일까', '사람들은 언제부터 수를 세었을까', '자연수는 끝이 없어요, 그럼 0은?'],
    '1-2': ['같은 수씩 묶어 세기', '곱셈은 몇씩 몇 묶음', '줄 맞춰 놓으면 곱셈이 보여요', '곱셈구구가 생각나지 않을 때',
            '나눗셈 ① 똑같이 나누어 주기', '나눗셈 ② 몇 개씩 묶기', '곱셈으로 나눗셈 답 찾기', '하나를 똑같이 나누기',
            '조각에 이름 붙이기 (2분의 1, 4분의 1)', '조각이 많을수록 한 조각은 작아져요', '12개의 3분의 1은 몇 개'],
    '1-3': ['분수는 똑같이 나누는 데서 시작해요', '부분을 분수로 나타내는 3단계', '헷갈리는 그림도 3단계로',
            '칸 크기가 다르면 어떻게 할까', '분수만큼 색칠하기', '여러 개 중의 부분도 분수로', '몇 개가 모이면 1이 될까',
            '진분수: 1보다 작은 분수', '가분수: 1과 같거나 큰 분수', '대분수: 자연수와 진분수를 함께',
            '가분수 ↔ 대분수 바꾸기 한눈에 정리', '분수 이야기 ① 분수는 어디에서 왔을까',
            '분수 이야기 ② 분수를 쓰는 모양은 어떻게 바뀌었을까'],
}
# (묶음 코드, 화 번호 두 자리, 폴더(기록 키), 화면 제목)
EPISODES = [(u, f'{i:02d}', f'f3{u[2]}{i:02d}', t) for u in ('1-1', '1-2', '1-3') for i, t in enumerate(T[u], 1)]
PREFIX = {u: p for u, _, p, _ in UNITS}


def channel():
    f = ROOT / '_build/youtube/channel.json'
    return json.loads(f.read_text(encoding='utf-8')) if f.exists() else {}


def auto_links(d):
    pls = [p for p in d.get('playlists', []) if '분수' in p['title'] and '개념' in p['title']]
    vids = [v for p in d.get('playlists', []) for v in p.get('videos', [])] + list(d.get('recent', []))
    found = {}
    for v in vids:
        m = re.match(r'\s*(자연수이야기|분수준비|분수특별편)\s*(\d+)\s*화', v.get('title', ''))
        if m:
            found.setdefault((m.group(1), int(m.group(2))), v['id'])
    links = {}
    for u, no, folder, _ in EPISODES:
        vid = found.get((PREFIX[u], int(no)))
        if vid:
            links[folder] = 'https://youtu.be/' + vid
    extra = sorted(k for k in found if not any(PREFIX[u] == k[0] and int(no) == k[1] for u, no, _, _ in EPISODES))
    return links, ('https://www.youtube.com/playlist?list=' + pls[0]['id']) if pls else None, extra


def check(links, extra):
    err = []
    fs = [e[2] for e in EPISODES]
    if len(set(fs)) != len(fs): err.append('폴더 이름이 겹침')
    for k, u in links.items():
        if not B.YT.match(u): err.append(f'{k}: 유튜브 주소 꼴이 아님 {u}')
    for s, n in extra:
        print(f'[알림] 목록에 없는 영상: {s} {n}화 — EPISODES(T)에 더하세요')
    for x in err: print('[문제]', x)
    return not err


def build(links, pl):
    out = ROOT / 'grade3/math/frac-videos/index.html'
    up = sum(1 for e in EPISODES if e[2] in links)
    b = ['<nav class="crumb"><a class="back" href="../../../index.html">🏠 초등교사 홍지희</a> '
         '<a class="back" href="../../index.html">3학년</a> <a class="back" href="../index.html">수학</a></nav>',
         '<h1>🍕 분수 개념 익히기 · 영상</h1>',
         '<p class="sub">3학년 분수를 처음 배울 때 보는 영상이에요. 수를 세는 이야기에서 시작해 곱셈·나눗셈으로 '
         '똑같이 나누기를 다지고, 분수를 차근차근 배워요. 1학기 6단원 「분수와 소수」, 2학기 4단원 「분수」와 이어져요. '
         f'지금 {up}편을 볼 수 있어요.</p>',
         '<div class="vx-cont" id="vxCont" aria-label="이어서 보기"></div>',
         '<div class="vx-top">'
         + (f'<a class="vx-pl" href="{html.escape(pl)}" target="_blank" rel="noopener">재생목록 전체 보기 ↗</a>' if pl else '') + '</div>']
    ub, secs = [], []
    for u, name, _, desc in UNITS:
        eps = [e for e in EPISODES if e[0] == u]
        n_up = sum(1 for e in eps if e[2] in links)
        cnt = f'{n_up}편' if n_up == len(eps) else f'{n_up}/{len(eps)}편'
        none = '' if n_up else ' class="vx-none"'
        ub.append(f'<button type="button" data-u="{u}"{none}><i>{u[2]}</i>{html.escape(name)} <small>{cnt}</small></button>')
        rows = ''.join(S.row(f, links.get(f), no, '화', t, name) for _, no, f, t in eps)
        secs.append(f'<section class="vx-unit" data-u="{u}"><h3 class="vx-uh">{u[2]}. {html.escape(name)} · {html.escape(desc)} <small>{cnt}</small></h3>'
                    f'<ol class="vx-eps">{rows}</ol></section>')
    b.append('<div class="vx-units" aria-label="묶음">' + ''.join(ub) + '</div>')
    b.append('<div class="vx-list">' + ''.join(secs) + '</div>')
    head = ((HERE / 'head.html').read_text(encoding='utf-8')
            .replace('{TITLE}', '분수 개념 익히기 영상 · 3학년 수학 · 초등교사 홍지희')
            .replace('</head>', B.CSS + B.CSS_FLAT + S.CSS_MORE + '</head>', 1))
    js = B.JS.replace('__KEY__', 'hj-fracvideo3').replace("'.vx-list .vx-ep'", "'.vx-list a.vx-ep'")
    js = js.replace('ubtn[0].dataset.u', "(ubtn.filter(function(b){return !b.classList.contains('vx-none')})[0]||ubtn[0]).dataset.u")
    foot = ((HERE / 'foot.html').read_text(encoding='utf-8')
            .replace('{FOOT}', '3학년 분수 개념을 차근차근 설명하는 영상 모음입니다. 영상은 유튜브 @hongjihee1005 채널에 있습니다.')
            .replace('</main>', '</main>' + js, 1))
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(head + '\n'.join(b) + '\n' + foot, encoding='utf-8')
    subprocess.run([sys.executable, str(ROOT / '_build/theme/apply_theme.py'), str(out)], check=True)
    print(f'{out.relative_to(ROOT)}: {len(EPISODES)}편 중 영상 주소 {up}편')
    # 수학방 카드의 편 수도 맞춤
    room = ROOT / 'grade3/math/index.html'
    r = room.read_text(encoding='utf-8')
    r2 = re.sub(r'(href="frac-videos/index\.html">.*?<span class="cnt-b">)\d+편', rf'\g<1>{up}편', r, count=1, flags=re.S)
    if r2 != r:
        room.write_text(r2, encoding='utf-8')
        subprocess.run([sys.executable, str(ROOT / '_build/theme/apply_theme.py'), str(room)], check=True)


if __name__ == '__main__':
    links, pl, extra = auto_links(channel())
    if not check(links, extra): sys.exit(1)
    if sys.argv[1:] != ['check']:
        build(links, pl)
