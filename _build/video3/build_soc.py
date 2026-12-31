#!/usr/bin/env python3
"""3~6학년 사회 영상 메뉴(gradeN/social/videos/index.html)를 만듭니다. (2026-12-20 선생님 요청 '사이트와 유튜브에 올라가 있는 영상 연결',
2026-12-31 '유튜브에 업로드 된 동영상 연결해줘' — 4학년과 「3~4학년 사회 역사」를 더함)

    python3 _build/video3/build_soc.py          # 만들고 메뉴 디자인(apply_theme)까지
    python3 _build/video3/build_soc.py check    # 점검만

과학 영상 메뉴(build_sci.py)와 같은 모양·기능(학기·단원 고르기, 이어서 보기, 본 영상 표시)을 씁니다.
주소는 _build/youtube/channel.json에서 시리즈(제목 맨 앞 대괄호)와 편 제목으로 저절로 찾습니다. 아래 SERIES의 셋째 값이
True면 아직 올리지 않은 편도 '곧 올라와요'로 보이고, False면 올라온 편만 보입니다(올라오면 다음 날 아침 저절로 나타남).
한 학년에 볼 수 있는 영상이 하나도 없으면 그 학년 쪽은 만들지 않습니다. 새 편을 만들면 E에 한 줄 더하세요.
메뉴 HTML을 직접 고치지 마세요. 사회방(gradeN/social/index.html)의 '🎬 사회 개념 영상' 카드도 이 빌드가 넣고 편 수를 맞춥니다.
4학년 1학기 묶음 이름은 교과서 단원명이 아니라 영상 주제로 붙인 것입니다(사이트에 4학년 1학기 사회 수업이 아직 없음).
"""
import html, json, pathlib, re, subprocess, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
import build as B          # 수학 영상 메뉴의 CSS·JS·주소 꼴
import build_sci as S      # 줄 모양(row)·CSS_MORE
import ch as CH

# 시리즈: (유튜브 제목 맨 앞, 화면 이름, 안 올라온 편도 보일지, 번호 밑 글자)
SERIES = {'교과': ('[교과 개념]', '교과 개념', True, '화'), '초4': ('[초4 사회 교과개념]', '교과 개념', True, '화'),
          '역사': ('[3~4학년 사회 역사]', '3~4학년 사회 역사', False, '편'), '지리': ('[3~4학년 우리 지리]', '3~4학년 우리 지리', False, '편'),
          '돋보기': ('[초등 지리 돋보기]', '지리 돋보기', False, '편')}

UNITS = {
    3: [('1-1', '우리가 사는 곳'), ('1-2', '일상에서 만나는 과거'), ('2-1', '사회 변화와 다양한 문화'), ('2-2', '옛날과 오늘날의 생활 모습')],
    4: [('1-1', '지도로 보는 우리 지역'), ('1-2', '우리 지역의 국가유산'), ('1-3', '경제활동과 교류'),
        ('2-1', '민주주의와 자치'), ('2-2', '지역문제를 해결하고 지역을 알리는 노력'), ('2-3', '다양한 환경과 삶의 모습')],
    5: [('1-1', '지도와 우리 지역'), ('1-2', '우리나라의 땅과 기후, 인구')],
    6: [('2-1', '지구본과 세계 지도'), ('2-2', '세계의 자연과 사람들')],
}

# 학년 → (단원, 시리즈, 번호, 기록 키, 제목)
E = {
    3: [
        ('1-1', '교과', '01', 'c3s01', '장소마다 느낌이 달라요'),
        ('1-1', '교과', '02', 'c3s02', '더 살기 좋은 우리 동네 만들기'),
        ('1-2', '교과', '03', 'c3s03', '시간은 어떻게 흐를까'),
        ('1-2', '교과', '04', 'c3s04', '오래된 물건이 들려주는 이야기'),
        ('1-2', '교과', '05', 'c3s05', '옛 사진으로 보는 우리 지역의 변화'),
        ('1-2', '역사', '1', 'sh01', '시간의 흐름과 연표'),
        ('1-2', '역사', '2', 'sh02', '옛 물건과 자료로 과거 알기'),
        ('1-2', '역사', '3', 'sh03', '우리 지역은 어떻게 변했을까'),
        ('2-1', '교과', '+', 'c3s05b', '저출산이 뭘까요'),
        ('2-1', '교과', '06', 'c3s06', '고령화가 뭘까요'),
        ('2-1', '교과', '07', 'c3s07', '정보화로 달라진 생활'),
        ('2-1', '교과', '08', 'c3s08', '세계화, 우리 곁의 세계'),
        ('2-1', '교과', '09', 'c3s09', '다양한 문화와 함께 살아가기'),
        ('2-1', '교과', '10', 'c3s10', '편견과 차별을 넘어서'),
        ('2-2', '교과', '11', 'c3s11', '세시 풍속 알아보기'),
        ('2-2', '교과', '12', 'c3s12', '옛날 결혼식과 오늘날 결혼식'),
        ('2-2', '교과', '13', 'c3s13', '옛날 사람들은 어떻게 이동했을까'),
        ('2-2', '교과', '14', 'c3s14', '옛날 사람들은 어떻게 연락했을까'),
        ('2-2', '역사', '4', 'sh04', '옛날의 세시 풍속'),
        ('2-2', '역사', '5', 'sh05', '옛날의 혼례와 생활 의례'),
        ('2-2', '역사', '6', 'sh06', '교통의 변화'),
        ('2-2', '역사', '7', 'sh07', '통신의 변화'),
    ],
    4: [
        ('1-1', '초4', '01', 'c4s01', '지도의 약속: 방위, 기호, 범례'),
        ('1-1', '초4', '02', 'c4s02', '축척, 지도를 줄여 그리는 약속'),
        ('1-1', '초4', '03', 'c4s03', '등고선으로 산 높이 읽기'),
        ('1-1', '초4', '04', 'c4s04', '디지털 지도로 우리 지역 탐색하기'),
        ('1-1', '지리', '13', 'gg13', '지도로 우리 지역 읽기'),
        ('1-2', '초4', '05', 'c4s05', '문화유산이 뭘까요'),
        ('1-2', '초4', '06', 'c4s06', '박물관과 유적지에서 배우는 지역의 역사'),
        ('1-2', '역사', '8', 'sh08', '국가유산이란 무엇일까'),
        ('1-2', '역사', '9', 'sh09', '박물관·기념관·유적지 체험하기'),
        ('1-3', '초4', '07', 'c4s07', '희소성과 현명한 선택'),
        ('1-3', '초4', '08', 'c4s08', '생산과 소비'),
        ('1-3', '초4', '09', 'c4s09', '지역끼리 서로 도와요'),
        ('1-3', '지리', '11', 'gg11', '지역마다 다른 특산물과 교류'),
        ('2-1', '초4', '10', 'c4s10', '우리 반에서 배우는 민주주의'),
        ('2-1', '초4', '11', 'c4s11', '주민 자치와 주민 참여'),
        ('2-2', '초4', '12', 'c4s12', '생활 속 문제를 해결하는 방법'),
        ('2-2', '초4', '13', 'c4s13', '우리 지역을 알려요'),
        ('2-2', '지리', '12', 'gg12', '우리 지역을 알리는 노력'),
        ('2-3', '초4', '14', 'c4s14', '자연환경과 인문환경'),
        ('2-3', '초4', '15', 'c4s15', '도시는 어떤 곳일까'),
        ('2-3', '지리', '1', 'gg01', '우리나라는 어디에 있을까'),
        ('2-3', '지리', '2', 'gg02', '우리나라 땅의 모양'),
        ('2-3', '지리', '3', 'gg03', '산이 많은 우리나라'),
        ('2-3', '지리', '4', 'gg04', '큰 강과 넓은 들'),
        ('2-3', '지리', '5', 'gg05', '동해, 서해, 남해'),
        ('2-3', '지리', '6', 'gg06', '섬과 독도'),
        ('2-3', '지리', '7', 'gg07', '우리나라의 사계절'),
        ('2-3', '지리', '8', 'gg08', '시·도 알아보기'),
        ('2-3', '지리', '9', 'gg09', '산, 들, 바다 마을의 생활'),
        ('2-3', '지리', '10', 'gg10', '도시에 사는 사람들'),
    ],
    5: [('1-1' if n < 9 else '1-2', '돋보기', str(n), f'gz{n:02d}', t) for n, t in enumerate(
        ['장소와 장소감', '지도의 약속 ①', '지도의 약속 ②', '우리 지역 찾기와 디지털 지도', '자연환경과 인문환경', '환경의 이용과 개발', '도시의 인구, 교통, 산업',
         '지역 간 교류', '산지 지형', '하천 지형', '해안 지형', '우리 땅 독도', '계절별 기후', '기후 변화와 자연재해', '인구 분포와 인구 문제'], 1)],
    6: [('2-1' if n < 19 else '2-2', '돋보기', str(n), f'gz{n:02d}', t) for n, t in enumerate(
        ['지구본, 세계 지도, 위도와 경도', '대륙과 대양', '세계 여러 나라의 위치와 영토', '세계의 지형과 삶', '세계의 기후① 열대와 건조',
         '세계의 기후② 온대, 냉대, 한대', '세계의 인구 분포'], 16)],
}


def bare(t):
    return re.sub(r'[^0-9A-Za-z가-힣①-⑳]', '', t)


def split(title):
    """영상 제목 → (시리즈, 번호, 나머지) — 시리즈가 아니면 None"""
    for s, (head, *_) in SERIES.items():
        if re.sub(r'\s', '', title).startswith(re.sub(r'\s', '', head)):
            rest = title[title.index(']') + 1:].strip(); m = re.match(r'0*(\d+)[.\s]*(.*)', rest)
            return (s, int(m[1]), m[2]) if m else (s, 0, rest)
    return None


def auto_links(vids):
    links, extra = {}, []
    eps = {e[3]: e for g in E for e in E[g]}
    for v in vids:
        r = split(v.get('title', ''))
        if not r: continue
        hit = [k for k, e in eps.items() if e[1] == r[0] and bare(e[4]) in bare(r[2]) and (e[2] == '+' or not r[1] or int(e[2]) == r[1])]
        for k in hit: links.setdefault(k, CH.url(v))
        if not hit: extra.append(v['title'])
    return links, extra


def check(links, extra):
    err = []
    keys = [e[3] for g in E for e in E[g]]
    if len(set(keys)) != len(keys): err.append('기록 키가 겹침')
    for g in E:
        us = {u for u, _ in UNITS[g]}
        for e in E[g]:
            if e[0] not in us or e[1] not in SERIES: err.append(f'{e[3]}: 모르는 단원·시리즈')
    for k, u in links.items():
        if not B.YT.match(u): err.append(f'{k}: 유튜브 주소 꼴이 아님 {u}')
    for t in extra: print(f'[알림] 사회 영상 목록에 없음: {t} — build_soc.py의 E에 단원을 정해 더하세요')
    for x in err: print('[문제]', x)
    return not err


CARD = {3: '장소, 옛 물건, 저출산·고령화, 세계화, 세시 풍속처럼 사회 개념을 그림과 이야기로 · 단원별로 골라 보기',
        4: '지도, 국가유산, 경제활동, 주민 자치, 도시처럼 사회 개념을 그림과 이야기로 · 단원별로 골라 보기',
        5: '지도 읽기, 우리나라의 땅과 기후, 인구를 그림과 이야기로 · 단원별로 골라 보기',
        6: '지구본과 세계 지도, 세계의 자연과 사람들을 그림과 이야기로 · 단원별로 골라 보기'}


def room_card(g, up):
    """사회방의 '🎬 사회 개념 영상' 카드: 없으면 넣고(🎬 영상 묶음 맨 앞), 볼 수 있는 편 수를 맞춤"""
    room = ROOT / f'grade{g}/social/index.html'
    o = s = room.read_text(encoding='utf-8')
    if 'href="videos/index.html"><span class="head">' not in s:
        card = ('<a class="card room wide" href="videos/index.html"><span class="head"><span class="ico">🎬</span><span class="nm">사회 개념 영상</span>'
                f'<span class="cnt-b">{up}편</span></span><span class="sum">교과 개념 — {CARD[g]}</span></a>\n')
        m = re.search(r'<h2 class="sec-h">(?:(?!</h2>).)*영상</h2>\s*<div class="grid list">\n?', s)
        if m: s = s[:m.end()] + card + s[m.end():]
        else:
            k = s.index('<footer class="hjfoot">')
            s = s[:k] + '<h2 class="sec-h">🎬 영상</h2>\n<div class="grid list">\n' + card + '</div>\n' + s[k:]
    s = re.sub(r'(href="videos/index\.html"><span class="head">.*?<span class="cnt-b">)\d+편', rf'\g<1>{up}편', s, count=1, flags=re.S)
    if s != o:
        room.write_text(s, encoding='utf-8')
        subprocess.run([sys.executable, str(ROOT / '_build/theme/apply_theme.py'), str(room)], check=True)


def build(g, links, d):
    out = ROOT / f'grade{g}/social/videos/index.html'
    show = [e for e in E[g] if e[3] in links or SERIES[e[1]][2]]
    up = sum(1 for e in show if e[3] in links)
    if not up:
        print(f'{g}학년 사회 영상: 아직 올라온 편이 없어 만들지 않음'); return
    names = list(dict.fromkeys(SERIES[e[1]][1] for e in show))
    pls = [p for p in d.get('playlists', []) if f'{g}학년' in p['title'] and '개념' in p['title'] and '수학' not in p['title']]
    sems = sorted({e[0][0] for e in show})
    b = ['<nav class="crumb"><a class="back" href="../../../index.html">🏠 초등교사 홍지희</a> '
         f'<a class="back" href="../../index.html">{g}학년</a> <a class="back" href="../index.html">사회</a></nav>',
         f'<h1>🎬 {g}학년 사회 개념 영상</h1>',
         '<p class="sub">사회 시간에 배우는 개념을 그림과 이야기로 짚어 주는 ' + ', '.join(f'「{n}」' for n in names) + ' 영상이에요. '
         f'단원을 고르면 차례대로 나와요. 지금 {up}편을 볼 수 있어요.</p>',
         '<div class="vx-cont" id="vxCont" aria-label="이어서 보기"></div>',
         '<div class="vx-top"><div class="vx-seg" role="tablist" aria-label="학기">'
         + ''.join(f'<button type="button" role="tab" data-sem="{s}">{s}학기</button>' for s in sems) + '</div>'
         + (f'<a class="vx-pl" href="https://www.youtube.com/playlist?list={pls[0]["id"]}" target="_blank" rel="noopener">재생목록 전체 보기 ↗</a>' if pls else '') + '</div>']
    ub, secs = [], []
    for u, name in UNITS[g]:
        eps = [e for e in show if e[0] == u]
        if not eps: continue
        n_up = sum(1 for e in eps if e[3] in links)
        cnt = f'{n_up}편' if n_up == len(eps) else f'{n_up}/{len(eps)}편'
        none = '' if n_up else ' class="vx-none"'
        ub.append(f'<button type="button" data-u="{u}"{none}><i>{u[2]}</i>{html.escape(name)} <small>{cnt}</small></button>')
        rows = ''.join(S.row(k, links.get(k), no, SERIES[s][3] if no != '+' else '더', t, SERIES[s][1]) for _, s, no, k, t in eps)
        secs.append(f'<section class="vx-unit" data-u="{u}"><h3 class="vx-uh">{u[0]}학기 · {html.escape(name)} <small>{cnt}</small></h3>'
                    f'<ol class="vx-eps">{rows}</ol></section>')
    b.append('<div class="vx-units" aria-label="단원">' + ''.join(ub) + '</div>')
    b.append('<div class="vx-list">' + ''.join(secs) + '</div>')
    head = ((HERE / 'head.html').read_text(encoding='utf-8')
            .replace('{TITLE}', f'{g}학년 사회 개념 영상 · {g}학년 사회 · 초등교사 홍지희')
            .replace('</head>', B.CSS + B.CSS_FLAT + S.CSS_MORE + '</head>', 1))
    js = B.JS.replace('__KEY__', f'hj-socvideo{g}').replace("'.vx-list .vx-ep'", "'.vx-list a.vx-ep'")
    js = js.replace('ubtn[0].dataset.u', "(ubtn.filter(function(b){return !b.classList.contains('vx-none')})[0]||ubtn[0]).dataset.u")
    foot = ((HERE / 'foot.html').read_text(encoding='utf-8')
            .replace('{FOOT}', f'{g}학년 사회 개념을 설명하는 영상 모음입니다. 영상은 유튜브 @hongjihee1005 채널에 있습니다.')
            .replace('</main>', '</main>' + js, 1))
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(head + '\n'.join(b) + '\n' + foot, encoding='utf-8')
    subprocess.run([sys.executable, str(ROOT / '_build/theme/apply_theme.py'), str(out)], check=True)
    print(f'{out.relative_to(ROOT)}: {len(show)}편 중 영상 주소 {up}편')
    room_card(g, up)


if __name__ == '__main__':
    d = CH.data()
    links, extra = auto_links(CH.videos(d))
    if not check(links, extra): sys.exit(1)
    if sys.argv[1:] != ['check']:
        for g in E: build(g, links, d)
