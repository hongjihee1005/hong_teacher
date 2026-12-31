#!/usr/bin/env python3
"""3·4학년 과학 영상 메뉴(gradeN/science/videos/index.html)를 만듭니다. (2026-11-29 선생님 요청, 4학년·낱말 사전 2026-12-03)

    python3 _build/video3/build_sci.py          # 만들고 메뉴 디자인(apply_theme)까지
    python3 _build/video3/build_sci.py check    # 점검만

수학 영상 메뉴(build.py)와 같은 모양·기능(학기·단원 고르기, 이어서 보기, 본 영상 표시)을 씁니다.
영상 주소는 _build/youtube/channel.json의 '… N학년 과학' 재생목록에서 저절로 넣습니다:
  제목 'N학년 M화 · …' → 과학 원리 돋보기 M화(sNepMM), 'N학년 마인드맵 M · …' → 마인드맵 M(sNmmMM).
단원마다 「과학 낱말 사전」 한 편(폴더 wNuSU)도 단원 끝에 붙입니다: 채널의 모든 재생목록·최근 영상에서
  제목에 '낱말'·'사전'·'N학년'·단원 이름이 함께 든 영상을 찾고, 없으면 아래 WORD_LINKS(손으로 적은 영상 ID)를 씁니다.
단원 맨 앞에는 「과학 교과 개념」(제목 '[초N 과학 교과개념] NN 단원 이름', 폴더 cNuSU)을 올라온 단원에만 붙입니다(2026-12-31).
유튜브에 아직 올리지 않은 편은 '곧 올라와요'(누를 수 없음)로 보이고, 올라오면 매일 아침 유튜브 가져오기 뒤에 저절로 열립니다.
메뉴 HTML을 직접 고치지 마세요. 영상 목록은 아래 EPISODES3·EPISODES4(만드는 곳: 비공개 저장소 hong_video_science의 _build/scivideo/episodes.py).
"""
import html, json, pathlib, re, subprocess, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
import build as B   # 수학 영상 메뉴의 CSS·JS·주소 꼴
import ch as CH

CHANNEL = 'https://www.youtube.com/@hongjihee1005'
UNITS3 = [('1-1', '힘과 우리 생활'), ('1-2', '동물의 생활'), ('1-3', '식물의 생활'), ('1-4', '생물의 한살이'),
         ('2-1', '물체와 물질'), ('2-2', '지구와 바다'), ('2-3', '소리의 성질'), ('2-4', '감염병과 건강한 생활')]

# (화 코드, 폴더, 차시 앱, 제목) — 단원 코드는 '3-학기-단원-…'
EPISODES3 = [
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
UNITS4 = [('1-1', '자석의 이용'), ('1-2', '물의 상태 변화'), ('1-3', '땅의 변화'), ('1-4', '다양한 생물과 우리 생활'),
          ('2-2', '생물과 환경'), ('2-3', '여러 가지 기체'), ('2-4', '기후변화와 우리 생활')]   # 2학기 1단원은 앱·영상이 아직 없음

EPISODES4 = [
    ('4-1-1-a', 's4ep01', 'u1-1', '자석에 붙는 물체는 무엇으로 만들어졌을까?'),
    ('4-1-1-b', 's4ep02', 'u1-2', '자석과 철 사이의 힘'),
    ('4-1-1-c', 's4ep03', 'u1-3', '자석의 극'),
    ('4-1-1-d', 's4ep04', 'u1-4', '자석과 자석이 만나면?'),
    ('4-1-1-e', 's4ep05', 'u1-5', '나침반과 자석'),
    ('4-1-1-M', 's4mm01', '단원', '자석의 이용 마인드맵'),
    ('4-1-2-a', 's4ep06', 'u2-1', '물의 세 가지 상태와 상태 변화'),
    ('4-1-2-b', 's4ep07', 'u2-2', '물이 얼 때와 얼음이 녹을 때'),
    ('4-1-2-c', 's4ep08', 'u2-3', '증발과 끓음은 어떻게 다를까?'),
    ('4-1-2-d', 's4ep09', 'u2-4', '차가운 컵 표면의 물방울'),
    ('4-1-2-M', 's4mm02', '단원', '물의 상태 변화 마인드맵'),
    ('4-1-3-a', 's4ep10', 'u3-1', '흐르는 물은 땅을 어떻게 바꿀까?'),
    ('4-1-3-b', 's4ep11', 'u3-2', '강 주변 지형'),
    ('4-1-3-c', 's4ep12', 'u3-3', '화산이 궁금해!'),
    ('4-1-3-d', 's4ep13', 'u3-5', '화강암과 현무암'),
    ('4-1-3-e', 's4ep14', 'u3-6', '화산 활동은 해로울까, 이로울까?'),
    ('4-1-3-f', 's4ep15', 'u3-7', '지진은 어떤 영향을 줄까?'),
    ('4-1-3-g', 's4ep16', 'u3-8', '화산 활동과 지진이 일어나면'),
    ('4-1-3-M', 's4mm03', '단원', '땅의 변화 마인드맵'),
    ('4-1-4-a', 's4ep17', 'u4-1', '버섯과 곰팡이는 어떤 생물일까?'),
    ('4-1-4-b', 's4ep18', 'u4-2', '해캄과 짚신벌레'),
    ('4-1-4-c', 's4ep19', 'u4-3', '세균이 궁금해!'),
    ('4-1-4-d', 's4ep20', 'u4-4', '다양한 생물이 우리 생활에 주는 영향'),
    ('4-1-4-e', 's4ep21', 'u4-6', '생명 과학이 우리 생활에 이용되는 예'),
    ('4-1-4-M', 's4mm04', '단원', '다양한 생물과 우리 생활 마인드맵'),
    ('4-2-2-a', 's4ep22', 'u2-1', '생태계란 무엇일까?'),
    ('4-2-2-b', 's4ep23', 'u2-2', '생물 요소를 분류해 볼까?'),
    ('4-2-2-c', 's4ep24', 'u2-3', '먹고 먹히는 관계'),
    ('4-2-2-d', 's4ep25', 'u2-4', '인간 활동은 생태계에 어떤 영향을 줄까?'),
    ('4-2-2-e', 's4ep26', 'u2-5', '생태계를 보전하려면?'),
    ('4-2-2-M', 's4mm05', '단원', '생물과 환경 마인드맵'),
    ('4-2-3-a', 's4ep27', 'u3-1', '보이지 않는 기체도 무게가 있을까?'),
    ('4-2-3-b', 's4ep28', 'u3-2', '온도와 기체의 부피'),
    ('4-2-3-c', 's4ep29', 'u3-3', '압력과 기체의 부피'),
    ('4-2-3-d', 's4ep30', 'u3-4·5', '생활 속 여러 가지 기체'),
    ('4-2-3-M', 's4mm06', '단원', '여러 가지 기체 마인드맵'),
    ('4-2-4-a', 's4ep31', 'u4-1', '기후변화 현상의 예'),
    ('4-2-4-b', 's4ep32', 'u4-2', '우리는 기후변화에 어떤 영향을 줄까?'),
    ('4-2-4-c', 's4ep33', 'u4-3', '기후변화가 생활과 환경에 주는 영향'),
    ('4-2-4-d', 's4ep34', 'u4-4', '기후변화에 어떻게 대응할까?'),
    ('4-2-4-M', 's4mm07', '단원', '기후변화와 우리 생활 마인드맵'),
]

# 5학년은 아직 「과학 원리 돋보기」가 없고 「과학 낱말 사전」만 있음(2026-12-20 선생님 요청 '유튜브 영상 연결' — 2학기 4편이 채널에 있음)
UNITS5 = [('1-1', '지층과 화석'), ('1-2', '빛의 성질'), ('1-3', '용해와 용액'), ('1-4', '우리 몸의 구조와 기능'),
          ('2-1', '혼합물의 분리'), ('2-2', '날씨와 우리 생활'), ('2-3', '열과 우리 생활'), ('2-4', '자원과 에너지')]
EPISODES5 = []

GRADES = {3: (UNITS3, EPISODES3), 4: (UNITS4, EPISODES4), 5: (UNITS5, EPISODES5)}

LINKS = {}   # 손으로 적는 주소(폴더: 주소) — 있으면 채널 자료보다 먼저

# 과학 낱말 사전(단원마다 한 편) 영상 ID — 2026-12-03 채널에서 제목으로 찾아 적음. 채널 자료에 있으면 그쪽이 먼저.
WORD_LINKS = {
    'w3u11': 'NBv_Q-f-AwI', 'w3u12': 'IPj5Y3clT3c', 'w3u13': 'nmkREdmQ79M', 'w3u14': '1JhV-aZI7KA',
    'w3u21': 'SGJTK0nWEqE', 'w3u22': 'rVU7DTqy7eU', 'w3u23': 'IBC0VtDQy1Y', 'w3u24': 'TAdQ1F0O0xg',
    'w4u11': 'x5NRKeW9Juc', 'w4u12': 'LENHvoxkkfk', 'w4u13': '2RHilqFiX1M', 'w4u14': 'wEM7T2AmVwY',
    'w4u22': 'DIdtwbg2oIs', 'w4u23': '9n4Tiso79io', 'w4u24': 'KBZPX4i9b9E',
}


def label(folder):
    n = int(folder[4:])
    return (f'{n}화', '과학 원리 돋보기') if folder[2:4] == 'ep' else (f'{n}', '과학 마인드맵')


def channel():
    f = ROOT / '_build/youtube/channel.json'
    return json.loads(f.read_text(encoding='utf-8')) if f.exists() else {}


def auto_links(g, d):
    pl = [p for p in d.get('playlists', []) if f'{g}학년' in p['title'] and '과학' in p['title'] and '낱말' not in p['title']]
    if not pl: return {}, None
    links = {}
    for v in pl[0]['videos']:
        m = re.match(rf'(?:{g}학년\s*)?(마인드맵\s*)?0*(\d+)\s*화?\s*[·:.\-]', v['title'])
        if m: links.setdefault(f"s{g}{'mm' if m.group(1) else 'ep'}{int(m.group(2)):02d}", 'https://youtu.be/' + v['id'])
    return links, 'https://www.youtube.com/playlist?list=' + pl[0]['id']


def word_links(g, units, d):
    """과학 낱말 사전: 단원마다 한 편(폴더 wNuSU). 채널 자료에서 찾고, 없으면 WORD_LINKS."""
    vids = CH.videos(d)
    out = {}
    for u, name in units:
        key = f'w{g}u{u[0]}{u[2]}'
        for v in vids:
            t = re.sub(r'\s+', '', v.get('title', ''))
            if '낱말' in t and '사전' in t and f'{g}학년' in t and re.sub(r'\s+', '', name) in t:
                out[key] = 'https://youtu.be/' + v['id']; break
        if key not in out and key in WORD_LINKS:
            out[key] = 'https://youtu.be/' + WORD_LINKS[key]
    return out


def concept_links(g, units, d):
    """과학 교과 개념: 단원마다 한 편(폴더 cNuSU). 올라온 단원만."""
    out = {}
    for v in CH.videos(d):
        t = re.sub(r'\s+', '', v.get('title', '')); m = re.match(rf'\[초{g}과학교과개념\]0*\d+[.]?(.+)$', t)
        for u, name in units:
            if m and re.sub(r'\s+', '', name) == m[1]: out.setdefault(f'c{g}u{u[0]}{u[2]}', CH.url(v))
    for v in CH.videos(d):
        if re.match(rf'\[초{g}과학교과개념\]', re.sub(r'\s+', '', v.get('title', ''))) and CH.url(v) not in out.values() \
           and not any(re.sub(r'\s+', '', n) in re.sub(r'\s+', '', v['title']) for _, n in units):
            print(f"[알림] 단원 이름과 맞지 않는 과학 교과 개념: {v['title']}")
    return out


def check(g, units, episodes, links, words):
    err = []
    fs = [e[1] for e in episodes]
    if len(set(fs)) != len(fs): err.append(f'{g}학년: 폴더 이름이 겹침')
    us = {u for u, _ in units}
    for e in episodes:
        if not e[0].startswith(f'{g}-') or e[0][2:5] not in us: err.append(f'{e[1]}: 모르는 단원')
    for k, u in links.items():
        if k not in fs: err.append(f'유튜브 {k}: 목록에 없는 편(EPISODES에 더하세요)')
        if not B.YT.match(u): err.append(f'{k}: 유튜브 주소 꼴이 아님 {u}')
    for k, u in words.items():
        if not B.YT.match(u): err.append(f'{k}: 유튜브 주소 꼴이 아님 {u}')
    for k in WORD_LINKS:
        if k[1] == str(g) and f'{k[3]}-{k[4]}' not in us: err.append(f'WORD_LINKS {k}: 모르는 단원')
    for x in err: print('[문제]', x)
    return not err


def ep_html(e, links):
    code, folder, ch, title = e
    no, series = label(folder)
    ch = '정리' if ch == '단원' else re.sub(r'^u\d-', '', ch)
    small = '차시' if ch != '정리' else '단원'
    return row(folder, links.get(folder), ch, small, title, f'{series} {no}')


def word_html(key, name, words):
    return row(key, words.get(key), '낱말', '사전', f'{name} 낱말 사전', '과학 낱말 사전')


def row(key, u, no, small, title, series):
    inner = (f'<span class="vx-no">{html.escape(no)}<small>{small}</small></span>'
             f'<span class="vx-tt"><b>{html.escape(title)}</b><small>{series} · '
             + ('유튜브에서 보기' if u else '곧 올라와요') + '</small></span>')
    if not u:
        return f'<li><div class="vx-ep vx-wait">{inner}</div></li>'
    return (f'<li><a class="vx-ep" data-c="{key}" href="{html.escape(u)}" target="_blank" rel="noopener">{inner}'
            f'<span class="vx-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg></span>'
            f'<i class="vx-seen" title="본 영상">본 영상</i></a></li>')


CSS_MORE = ('<style id="vx-sci-css">.vx-wait{opacity:.55}.vx-wait .vx-tt small{font-weight:700}'
            '.vx-units button.vx-none{opacity:.6}</style>')


def build(g, units, episodes, links, pl, words, concepts):
    out = ROOT / f'grade{g}/science/videos/index.html'
    up = sum(1 for e in episodes if e[1] in links) + len(words) + len(concepts)
    b = ['<nav class="crumb"><a class="back" href="../../../index.html">🏠 초등교사 홍지희</a> '
         f'<a class="back" href="../../index.html">{g}학년</a> <a class="back" href="../index.html">과학</a></nav>',
         f'<h1>🎬 {g}학년 과학 영상</h1>',
         (f'<p class="sub">과학 원리를 움직이는 그림으로 설명하는 「과학 원리 돋보기」, 단원을 한눈에 정리하는 「과학 마인드맵」, '
          f'단원의 중요한 낱말을 짚어 주는 「과학 낱말 사전」' + (', 단원의 핵심을 2분 안팎으로 묶은 「교과 개념」' if concepts else '') + '이에요. '
          f'단원을 고르면 차시 차례로 나와요. 지금 {up}편을 볼 수 있고, 나머지는 유튜브에 올라오는 대로 열려요.</p>' if episodes else
          f'<p class="sub">단원의 중요한 낱말을 그림으로 짚어 주는 「과학 낱말 사전」이에요. '
          f'지금 {up}편을 볼 수 있고, 나머지 단원은 유튜브에 올라오는 대로 열려요.</p>'),
         '<div class="vx-cont" id="vxCont" aria-label="이어서 보기"></div>',
         '<div class="vx-top"><div class="vx-seg" role="tablist" aria-label="학기">'
         '<button type="button" role="tab" data-sem="1">1학기</button><button type="button" role="tab" data-sem="2">2학기</button></div>'
         + (f'<a class="vx-pl" href="{html.escape(pl)}" target="_blank" rel="noopener">재생목록 전체 보기 ↗</a>' if pl else '') + '</div>']
    ub, secs = [], []
    for u, name in units:
        eps = [e for e in episodes if e[0][2:5] == u]
        wk = f'w{g}u{u[0]}{u[2]}'; ck = 'c' + wk[1:]
        n_up = sum(1 for e in eps if e[1] in links) + (wk in words) + (ck in concepts)
        n_all = len(eps) + 1 + (ck in concepts)
        cnt = f'{n_up}편' if n_up == n_all else f'{n_up}/{n_all}편'
        none = '' if n_up else ' class="vx-none"'
        ub.append(f'<button type="button" data-u="{u}"{none}><i>{u[2]}</i>{html.escape(name)} <small>{cnt}</small></button>')
        secs.append(f'<section class="vx-unit" data-u="{u}"><h3 class="vx-uh">{u[0]}학기 {u[2]}단원 · {html.escape(name)} <small>{cnt}</small></h3>'
                    '<ol class="vx-eps">' + (row(ck, concepts[ck], '개념', '단원', name, '과학 교과 개념') if ck in concepts else '') + ''.join(ep_html(e, links) for e in eps) + word_html(wk, name, words) + '</ol></section>')
    b.append('<div class="vx-units" aria-label="단원">' + ''.join(ub) + '</div>')
    b.append('<div class="vx-list">' + ''.join(secs) + '</div>')
    head = ((HERE / 'head.html').read_text(encoding='utf-8')
            .replace('{TITLE}', f'{g}학년 과학 영상 · {g}학년 과학 · 초등교사 홍지희')
            .replace('</head>', B.CSS + B.CSS_FLAT + CSS_MORE + '</head>', 1))
    js = B.JS.replace('__KEY__', f'hj-scivideo{g}').replace("'.vx-list .vx-ep'", "'.vx-list a.vx-ep'")
    js = js.replace('ubtn[0].dataset.u', "(ubtn.filter(function(b){return !b.classList.contains('vx-none')})[0]||ubtn[0]).dataset.u")   # 처음엔 볼 수 있는 단원부터
    foot = ((HERE / 'foot.html').read_text(encoding='utf-8')
            .replace('{FOOT}', f'{g}학년 과학 개념을 설명하는 영상 모음입니다. 영상은 유튜브 @hongjihee1005 채널에 있습니다.')
            .replace('</main>', '</main>' + js, 1))
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(head + '\n'.join(b) + '\n' + foot, encoding='utf-8')
    subprocess.run([sys.executable, str(ROOT / '_build/theme/apply_theme.py'), str(out)], check=True)
    print(f'{out.relative_to(ROOT)}: {len(episodes) + len(units) + len(concepts)}편 중 영상 주소 {up}편')
    # 과학방 카드의 편 수도 맞춤(볼 수 있는 편 수)
    room = ROOT / f'grade{g}/science/index.html'
    r = room.read_text(encoding='utf-8')
    r2 = re.sub(r'(href="videos/index\.html">.*?<span class="cnt-b">)\d+편', rf'\g<1>{up}편', r, count=1, flags=re.S)
    if r2 != r:
        room.write_text(r2, encoding='utf-8')
        subprocess.run([sys.executable, str(ROOT / '_build/theme/apply_theme.py'), str(room)], check=True)


if __name__ == '__main__':
    d = channel()
    jobs = []
    for g, (units, episodes) in GRADES.items():
        links, pl = auto_links(g, d)
        links = {**links, **{k: v for k, v in LINKS.items() if k[1] == str(g)}}
        words = word_links(g, units, d)
        if not check(g, units, episodes, links, words): sys.exit(1)
        jobs.append((g, units, episodes, links, pl, words, concept_links(g, units, d)))
    if sys.argv[1:] != ['check']:
        for j in jobs: build(*j)
