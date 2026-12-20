#!/usr/bin/env python3
"""3학년 사회 영상 메뉴(grade3/social/videos/index.html)를 만듭니다. (2026-12-20 선생님 요청 '사이트와 유튜브에 올라가 있는 영상 연결')

    python3 _build/video3/build_soc.py          # 만들고 메뉴 디자인(apply_theme)까지
    python3 _build/video3/build_soc.py check    # 점검만

과학 영상 메뉴(build_sci.py)와 같은 모양·기능(학기·단원 고르기, 이어서 보기, 본 영상 표시)을 씁니다.
영상은 유튜브 재생목록 '초등 3학년 개념'의 「교과 개념」(제목 '[교과 개념] NN …')이고, 주소는 _build/youtube/channel.json에서
아래 EPISODES의 제목 낱말로 저절로 찾습니다. 아직 올리지 않은 편은 '곧 올라와요'(누를 수 없음)로 보이고,
올라오면 매일 아침 유튜브 가져오기 뒤에 저절로 열립니다. 새 편을 만들면 EPISODES에 한 줄 더하세요.
메뉴 HTML을 직접 고치지 마세요. 사회방(grade3/social/index.html)의 '🎬 사회 개념 영상' 카드 편 수도 이 빌드가 맞춥니다.
"""
import html, json, pathlib, re, subprocess, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
import build as B          # 수학 영상 메뉴의 CSS·JS·주소 꼴
import build_sci as S      # 줄 모양(row)·CSS_MORE

UNITS = [('1-1', '우리가 사는 곳'), ('1-2', '일상에서 만나는 과거'),
         ('2-1', '사회 변화와 다양한 문화'), ('2-2', '옛날과 오늘날의 생활 모습')]

# (단원, 화 표시, 폴더(기록 키), 찾을 제목 낱말, 화면 제목) — 2026-12-20 채널의 '[교과 개념]' 15편을 2022 개정 3학년 사회 단원에 맞춤
EPISODES = [
    ('1-1', '01', 'c3s01', '장소마다느낌이달라요', '장소마다 느낌이 달라요'),
    ('1-1', '02', 'c3s02', '더살기좋은우리동네만들기', '더 살기 좋은 우리 동네 만들기'),
    ('1-2', '03', 'c3s03', '시간은어떻게흐를까', '시간은 어떻게 흐를까'),
    ('1-2', '04', 'c3s04', '오래된물건이들려주는이야기', '오래된 물건이 들려주는 이야기'),
    ('1-2', '05', 'c3s05', '옛사진으로보는우리지역의변화', '옛 사진으로 보는 우리 지역의 변화'),
    ('2-1', '+', 'c3s05b', '저출산이뭘까요', '저출산이 뭘까요'),
    ('2-1', '06', 'c3s06', '고령화가뭘까요', '고령화가 뭘까요'),
    ('2-1', '07', 'c3s07', '정보화로달라진생활', '정보화로 달라진 생활'),
    ('2-1', '08', 'c3s08', '세계화우리곁의세계', '세계화, 우리 곁의 세계'),
    ('2-1', '09', 'c3s09', '다양한문화와함께살아가기', '다양한 문화와 함께 살아가기'),
    ('2-1', '10', 'c3s10', '편견과차별을넘어서', '편견과 차별을 넘어서'),
    ('2-2', '11', 'c3s11', '세시풍속알아보기', '세시 풍속 알아보기'),
    ('2-2', '12', 'c3s12', '옛날결혼식과오늘날결혼식', '옛날 결혼식과 오늘날 결혼식'),
    ('2-2', '13', 'c3s13', '옛날사람들은어떻게이동했을까', '옛날 사람들은 어떻게 이동했을까'),
    ('2-2', '14', 'c3s14', '옛날사람들은어떻게연락했을까', '옛날 사람들은 어떻게 연락했을까'),
]


def channel():
    f = ROOT / '_build/youtube/channel.json'
    return json.loads(f.read_text(encoding='utf-8')) if f.exists() else {}


def auto_links(d):
    pls = [p for p in d.get('playlists', []) if '3학년' in p['title'] and '개념' in p['title'] and '수학' not in p['title']]
    vids = [v for p in d.get('playlists', []) for v in p.get('videos', [])] + list(d.get('recent', []))
    vids = [v for v in vids if v.get('title', '').startswith('[교과 개념]')]
    links = {}
    for _, _, folder, key, _ in EPISODES:
        for v in vids:
            if key in re.sub(r'[\s,·]+', '', v['title']):
                links[folder] = 'https://youtu.be/' + v['id']; break
    return links, ('https://www.youtube.com/playlist?list=' + pls[0]['id']) if pls else None


def check(links):
    err = []
    fs = [e[2] for e in EPISODES]
    if len(set(fs)) != len(fs): err.append('폴더 이름이 겹침')
    us = {u for u, _ in UNITS}
    for e in EPISODES:
        if e[0] not in us: err.append(f'{e[2]}: 모르는 단원')
    for k, u in links.items():
        if not B.YT.match(u): err.append(f'{k}: 유튜브 주소 꼴이 아님 {u}')
    # 채널에 있는데 목록에 없는 [교과 개념] 영상 알리기(새로 올린 편)
    d = channel()
    known = {e[3] for e in EPISODES}
    for p in d.get('playlists', []):
        for v in p.get('videos', []):
            t = re.sub(r'[\s,·]+', '', v['title'])
            if t.startswith('[교과개념]') and not any(k in t for k in known):
                print(f'[알림] 목록에 없는 교과 개념 영상: {v["title"]} — EPISODES에 단원을 정해 더하세요')
    for x in err: print('[문제]', x)
    return not err


def build(links, pl):
    out = ROOT / 'grade3/social/videos/index.html'
    up = sum(1 for e in EPISODES if e[2] in links)
    b = ['<nav class="crumb"><a class="back" href="../../../index.html">🏠 초등교사 홍지희</a> '
         '<a class="back" href="../../index.html">3학년</a> <a class="back" href="../index.html">사회</a></nav>',
         '<h1>🎬 3학년 사회 개념 영상</h1>',
         '<p class="sub">사회 시간에 배우는 개념을 그림과 이야기로 짚어 주는 「교과 개념」 영상이에요. '
         f'단원을 고르면 차례대로 나와요. 지금 {up}편을 볼 수 있어요.</p>',
         '<div class="vx-cont" id="vxCont" aria-label="이어서 보기"></div>',
         '<div class="vx-top"><div class="vx-seg" role="tablist" aria-label="학기">'
         '<button type="button" role="tab" data-sem="1">1학기</button><button type="button" role="tab" data-sem="2">2학기</button></div>'
         + (f'<a class="vx-pl" href="{html.escape(pl)}" target="_blank" rel="noopener">재생목록 전체 보기 ↗</a>' if pl else '') + '</div>']
    ub, secs = [], []
    for u, name in UNITS:
        eps = [e for e in EPISODES if e[0] == u]
        n_up = sum(1 for e in eps if e[2] in links)
        cnt = f'{n_up}편' if n_up == len(eps) else f'{n_up}/{len(eps)}편'
        none = '' if n_up else ' class="vx-none"'
        ub.append(f'<button type="button" data-u="{u}"{none}><i>{u[2]}</i>{html.escape(name)} <small>{cnt}</small></button>')
        rows = ''.join(S.row(f, links.get(f), no, '화' if no != '+' else '더', t, '교과 개념') for _, no, f, _, t in eps)
        secs.append(f'<section class="vx-unit" data-u="{u}"><h3 class="vx-uh">{u[0]}학기 {u[2]}단원 · {html.escape(name)} <small>{cnt}</small></h3>'
                    f'<ol class="vx-eps">{rows}</ol></section>')
    b.append('<div class="vx-units" aria-label="단원">' + ''.join(ub) + '</div>')
    b.append('<div class="vx-list">' + ''.join(secs) + '</div>')
    head = ((HERE / 'head.html').read_text(encoding='utf-8')
            .replace('{TITLE}', '3학년 사회 개념 영상 · 3학년 사회 · 초등교사 홍지희')
            .replace('</head>', B.CSS + B.CSS_FLAT + S.CSS_MORE + '</head>', 1))
    js = B.JS.replace('__KEY__', 'hj-socvideo3').replace("'.vx-list .vx-ep'", "'.vx-list a.vx-ep'")
    js = js.replace('ubtn[0].dataset.u', "(ubtn.filter(function(b){return !b.classList.contains('vx-none')})[0]||ubtn[0]).dataset.u")
    foot = ((HERE / 'foot.html').read_text(encoding='utf-8')
            .replace('{FOOT}', '3학년 사회 개념을 설명하는 영상 모음입니다. 영상은 유튜브 @hongjihee1005 채널에 있습니다.')
            .replace('</main>', '</main>' + js, 1))
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(head + '\n'.join(b) + '\n' + foot, encoding='utf-8')
    subprocess.run([sys.executable, str(ROOT / '_build/theme/apply_theme.py'), str(out)], check=True)
    print(f'{out.relative_to(ROOT)}: {len(EPISODES)}편 중 영상 주소 {up}편')
    # 사회방 카드의 편 수도 맞춤
    room = ROOT / 'grade3/social/index.html'
    r = room.read_text(encoding='utf-8')
    r2 = re.sub(r'(href="videos/index\.html">.*?<span class="cnt-b">)\d+편', rf'\g<1>{up}편', r, count=1, flags=re.S)
    if r2 != r:
        room.write_text(r2, encoding='utf-8')
        subprocess.run([sys.executable, str(ROOT / '_build/theme/apply_theme.py'), str(room)], check=True)


if __name__ == '__main__':
    links, pl = auto_links(channel())
    if not check(links): sys.exit(1)
    if sys.argv[1:] != ['check']:
        build(links, pl)
