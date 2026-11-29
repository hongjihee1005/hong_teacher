#!/usr/bin/env python3
"""3학년 과학 영상 메뉴(grade3/science/videos/index.html)를 만듭니다. (2026-11-29 선생님 요청)

    python3 _build/video3/build_sci.py          # 만들고 메뉴 디자인(apply_theme)까지
    python3 _build/video3/build_sci.py check    # 점검만

수학 영상 메뉴(build.py)와 같은 모양·기능(학기·단원 고르기, 이어서 보기, 본 영상 표시)을 씁니다.
영상 주소는 _build/youtube/channel.json의 '… 3학년 과학' 재생목록에서 저절로 넣습니다:
  제목 '3학년 N화 · …' → 과학 원리 돋보기 N화(s3epNN), '3학년 마인드맵 N · …' → 마인드맵 N(s3mmNN).
유튜브에 아직 올리지 않은 편은 '곧 올라와요'(누를 수 없음)로 보이고, 올라오면 매일 아침 유튜브 가져오기 뒤에 저절로 열립니다.
메뉴 HTML을 직접 고치지 마세요. 영상 목록은 아래 EPISODES(만드는 곳: 영상 작업 브랜치의 _build/scivideo/episodes.py).
"""
import html, json, pathlib, re, subprocess, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
import build as B   # 수학 영상 메뉴의 CSS·JS·주소 꼴

OUT = ROOT / 'grade3/science/videos/index.html'
CHANNEL = 'https://www.youtube.com/@hongjihee1005'
UNITS = [('1-1', '힘과 우리 생활'), ('1-2', '동물의 생활'), ('1-3', '식물의 생활'), ('1-4', '생물의 한살이'),
         ('2-1', '물체와 물질'), ('2-2', '지구와 바다'), ('2-3', '소리의 성질'), ('2-4', '감염병과 건강한 생활')]

# (화 코드, 폴더, 차시 앱, 제목) — 단원 코드는 '3-학기-단원-…'
EPISODES = [
    ('3-1-1-a', 's3ep01', 'u1-1', '무거운 물체를 밀 때 힘이 더 들까?'),
    ('3-1-1-b', 's3ep02', 'u1-2', '수평 잡기로 무게를 비교해요'),
    ('3-1-1-c', 's3ep03', 'u1-3·4', '무게를 정확히 비교하려면? 용수철저울'),
    ('3-1-1-d', 's3ep04', 'u1-5', '작은 힘으로 들어 올리는 도구의 비밀'),
    ('3-1-1-M', 's3mm01', '단원', '힘과 우리 생활 마인드맵'),
    ('3-1-2-a', 's3ep05', 'u2-1', '동물을 어떻게 분류할까?'),
    ('3-1-2-b', 's3ep06', 'u2-2', '우리 주변·땅속에 사는 동물'),
    ('3-1-2-c', 's3ep07', 'u2-3', '물에 사는 동물과 물갈퀴'),
    ('3-1-2-d', 's3ep08', 'u2-4', '극지방과 사막에 사는 동물'),
    ('3-1-2-e', 's3ep09', 'u2-5', '동물의 특징을 본뜬 생활용품'),
    ('3-1-2-M', 's3mm02', '단원', '동물의 생활 마인드맵'),
    ('3-1-3-a', 's3ep10', 'u3-1', '잎으로 식물을 분류해요'),
    ('3-1-3-b', 's3ep11', 'u3-2', '우리 주변에 사는 식물'),
    ('3-1-3-c', 's3ep12', 'u3-3', '물에 사는 식물과 부레옥잠'),
    ('3-1-3-d', 's3ep13', 'u3-4', '사막과 높은 산의 식물'),
    ('3-1-3-e', 's3ep14', 'u3-6', '식물의 특징을 본뜬 생활용품'),
    ('3-1-3-M', 's3mm03', '단원', '식물의 생활 마인드맵'),
    ('3-1-4-a', 's3ep15', 'u4-1~3', '배추흰나비의 한살이'),
    ('3-1-4-b', 's3ep16', 'u4-4', '씨가 싹 트려면?'),
    ('3-1-4-c', 's3ep17', 'u4-5', '식물이 잘 자라려면?'),
    ('3-1-4-d', 's3ep18', 'u4-6', '여러 동물의 한살이'),
    ('3-1-4-e', 's3ep19', 'u4-7', '한해살이 식물과 여러해살이 식물'),
    ('3-1-4-M', 's3mm04', '단원', '생물의 한살이 마인드맵'),
    ('3-2-1-a', 's3ep20', 'u1-1', '물체와 물질은 무엇이 다를까?'),
    ('3-2-1-b', 's3ep21', 'u1-2', '같은 물질로 된 물체를 찾아라'),
    ('3-2-1-c', 's3ep22', 'u1-3', '물질의 세 가지 상태'),
    ('3-2-1-d', 's3ep23', 'u1-4', '고체·액체·기체는 어떻게 다를까?'),
    ('3-2-1-M', 's3mm05', '단원', '물체와 물질 마인드맵'),
    ('3-2-2-a', 's3ep24', 'u2-1', '지구를 둘러싼 기체, 대기'),
    ('3-2-2-b', 's3ep25', 'u2-2', '지구 표면은 어떤 모습일까?'),
    ('3-2-2-c', 's3ep26', 'u2-3', '바닷물은 육지의 물과 어떻게 다를까?'),
    ('3-2-2-d', 's3ep27', 'u2-4', '바닷가에는 어떤 지형이 있을까?'),
    ('3-2-2-e', 's3ep28', 'u2-5', '밀물과 썰물'),
    ('3-2-2-f', 's3ep29', 'u2-6', '살아 숨 쉬는 갯벌'),
    ('3-2-2-M', 's3mm06', '단원', '지구와 바다 마인드맵'),
    ('3-2-3-a', 's3ep30', 'u3-1', '소리는 어떻게 날까?'),
    ('3-2-3-b', 's3ep31', 'u3-2', '큰 소리와 작은 소리'),
    ('3-2-3-c', 's3ep32', 'u3-3', '높은 소리와 낮은 소리'),
    ('3-2-3-d', 's3ep33', 'u3-5', '소리는 무엇을 통해 전달될까?'),
    ('3-2-3-e', 's3ep34', 'u3-6', '소음을 줄이려면?'),
    ('3-2-3-M', 's3mm07', '단원', '소리의 성질 마인드맵'),
    ('3-2-4-a', 's3ep35', 'u4-1', '감염병이란 무엇일까?'),
    ('3-2-4-b', 's3ep36', 'u4-2', '감염병은 왜 위험할까?'),
    ('3-2-4-c', 's3ep37', 'u4-3', '감염병에는 어떻게 걸릴까?'),
    ('3-2-4-d', 's3ep38', 'u4-5', '감염병 예방 수칙'),
    ('3-2-4-M', 's3mm08', '단원', '감염병과 건강한 생활 마인드맵'),
]
LINKS = {}   # 손으로 적는 주소(폴더: 주소) — 있으면 채널 자료보다 먼저


def label(folder):
    n = int(folder[4:])
    return (f'{n}화', '과학 원리 돋보기') if folder[2:4] == 'ep' else (f'{n}', '과학 마인드맵')


def auto_links():
    f = ROOT / '_build/youtube/channel.json'
    if not f.exists(): return {}, None
    d = json.loads(f.read_text(encoding='utf-8'))
    pl = [p for p in d.get('playlists', []) if '3학년' in p['title'] and '과학' in p['title']]
    if not pl: return {}, None
    links = {}
    for v in pl[0]['videos']:
        m = re.match(r'(?:3학년\s*)?(마인드맵\s*)?0*(\d+)\s*화?\s*[·:.\-]', v['title'])
        if m: links.setdefault(f"s3{'mm' if m.group(1) else 'ep'}{int(m.group(2)):02d}", 'https://youtu.be/' + v['id'])
    return links, 'https://www.youtube.com/playlist?list=' + pl[0]['id']


def check(links):
    err = []
    fs = [e[1] for e in EPISODES]
    if len(set(fs)) != len(fs): err.append('폴더 이름이 겹침')
    us = {u for u, _ in UNITS}
    for e in EPISODES:
        if e[0][2:5] not in us: err.append(f'{e[1]}: 모르는 단원')
    for k, u in links.items():
        if k not in fs: err.append(f'유튜브 {k}: 목록에 없는 편(EPISODES에 더하세요)')
        if not B.YT.match(u): err.append(f'{k}: 유튜브 주소 꼴이 아님 {u}')
    for x in err: print('[문제]', x)
    return not err


def ep_html(e, links):
    code, folder, ch, title = e
    no, series = label(folder)
    ch = '정리' if ch == '단원' else re.sub(r'^u\d-', '', ch)
    small = '차시' if ch != '정리' else '단원'
    u = links.get(folder)
    inner = (f'<span class="vx-no">{html.escape(ch)}<small>{small}</small></span>'
             f'<span class="vx-tt"><b>{html.escape(title)}</b><small>{series} {no} · '
             + ('유튜브에서 보기' if u else '곧 올라와요') + '</small></span>')
    if not u:
        return f'<li><div class="vx-ep vx-wait">{inner}</div></li>'
    return (f'<li><a class="vx-ep" data-c="{folder}" href="{html.escape(u)}" target="_blank" rel="noopener">{inner}'
            f'<span class="vx-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg></span>'
            f'<i class="vx-seen" title="본 영상">본 영상</i></a></li>')


CSS_MORE = ('<style id="vx-sci-css">.vx-wait{opacity:.55}.vx-wait .vx-tt small{font-weight:700}'
            '.vx-units button.vx-none{opacity:.6}</style>')


def build(links, pl):
    up = sum(1 for e in EPISODES if e[1] in links)
    b = ['<nav class="crumb"><a class="back" href="../../../index.html">🏠 초등교사 홍지희</a> '
         '<a class="back" href="../../index.html">3학년</a> <a class="back" href="../index.html">과학</a></nav>',
         '<h1>🎬 3학년 과학 영상</h1>',
         f'<p class="sub">과학 원리를 움직이는 그림으로 설명하는 「과학 원리 돋보기」와 단원을 한눈에 정리하는 「과학 마인드맵」이에요. '
         f'단원을 고르면 차시 차례로 나와요. 지금 {up}편을 볼 수 있고, 나머지는 유튜브에 올라오는 대로 열려요.</p>',
         '<div class="vx-cont" id="vxCont" aria-label="이어서 보기"></div>',
         '<div class="vx-top"><div class="vx-seg" role="tablist" aria-label="학기">'
         '<button type="button" role="tab" data-sem="1">1학기</button><button type="button" role="tab" data-sem="2">2학기</button></div>'
         + (f'<a class="vx-pl" href="{html.escape(pl)}" target="_blank" rel="noopener">재생목록 전체 보기 ↗</a>' if pl else '') + '</div>']
    ub, secs = [], []
    for u, name in UNITS:
        eps = [e for e in EPISODES if e[0][2:5] == u]
        n_up = sum(1 for e in eps if e[1] in links)
        cnt = f'{n_up}편' if n_up == len(eps) else f'{n_up}/{len(eps)}편'
        none = '' if n_up else ' class="vx-none"'
        ub.append(f'<button type="button" data-u="{u}"{none}><i>{u[2]}</i>{html.escape(name)} <small>{cnt}</small></button>')
        secs.append(f'<section class="vx-unit" data-u="{u}"><h3 class="vx-uh">{u[0]}학기 {u[2]}단원 · {html.escape(name)} <small>{cnt}</small></h3>'
                    '<ol class="vx-eps">' + ''.join(ep_html(e, links) for e in eps) + '</ol></section>')
    b.append('<div class="vx-units" aria-label="단원">' + ''.join(ub) + '</div>')
    b.append('<div class="vx-list">' + ''.join(secs) + '</div>')
    head = ((HERE / 'head.html').read_text(encoding='utf-8')
            .replace('{TITLE}', '3학년 과학 영상 · 3학년 과학 · 초등교사 홍지희')
            .replace('</head>', B.CSS + CSS_MORE + '</head>', 1))
    js = B.JS.replace('__KEY__', 'hj-scivideo3').replace("'.vx-list .vx-ep'", "'.vx-list a.vx-ep'")
    foot = ((HERE / 'foot.html').read_text(encoding='utf-8')
            .replace('{FOOT}', '3학년 과학 개념을 설명하는 영상 모음입니다. 영상은 유튜브 @hongjihee1005 채널에 있습니다.')
            .replace('</main>', '</main>' + js, 1))
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(head + '\n'.join(b) + '\n' + foot, encoding='utf-8')
    subprocess.run([sys.executable, str(ROOT / '_build/theme/apply_theme.py'), str(OUT)], check=True)
    print(f'{OUT.relative_to(ROOT)}: {len(EPISODES)}편 중 영상 주소 {up}편')
    # 과학방 카드의 편 수도 맞춤(볼 수 있는 편 수)
    room = ROOT / 'grade3/science/index.html'
    r = room.read_text(encoding='utf-8')
    r2 = re.sub(r'(href="videos/index\.html">.*?<span class="cnt-b">)\d+편', rf'\g<1>{up}편', r, count=1, flags=re.S)
    if r2 != r:
        room.write_text(r2, encoding='utf-8')
        subprocess.run([sys.executable, str(ROOT / '_build/theme/apply_theme.py'), str(room)], check=True)


if __name__ == '__main__':
    links, pl = auto_links()
    links = {**links, **LINKS}
    if not check(links): sys.exit(1)
    if sys.argv[1:] != ['check']:
        build(links, pl)
