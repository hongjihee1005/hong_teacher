#!/usr/bin/env python3
"""초등역사 영상 메뉴(common/history/index.html)를 만듭니다. (2026-12-23 선생님 요청 '초등교사 홍지희 사이트에 초등역사 메뉴')

    python3 _build/video3/build_hist.py          # 만들고 메뉴 디자인(apply_theme)까지
    python3 _build/video3/build_hist.py check    # 점검만

과학·사회 영상 메뉴(build_sci.py·build_soc.py)와 같은 모양·기능(위 고르기 → 단추 → 영상, 이어서 보기, 본 영상 표시)을 씁니다.
위 고르기는 학기 대신 시리즈 셋(개념 돋보기 25편 · 사건 돋보기 22편 · 인물 돋보기 50편), 단추는 시대 넷입니다.
영상 주소는 _build/youtube/channel.json에서 제목 '[초등 한국사 ○○ 돋보기] N.…'의 시리즈와 번호로 저절로 찾습니다
(띄어쓰기는 보지 않음). 아직 올리지 않은 편은 '곧 올라와요'(누를 수 없음)로 보이고, 올라오면 매일 아침 유튜브 가져오기 뒤에 저절로 열립니다.
새 편을 만들면 아래 목록에 한 줄 더하세요. 메뉴 HTML을 직접 고치지 마세요.
들어가는 곳: 기초 학습(common/index.html '그 밖의 기초', 첫 화면 기초 학습 판 '그 밖에') · 5·6학년 사회방 카드 · 유튜브 영상 쪽 위 단추(_build/youtube/build.py).
5·6학년 사회방 카드의 볼 수 있는 편 수도 이 빌드가 맞춥니다.
"""
import html, json, pathlib, re, subprocess, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
import build as B          # 영상 메뉴의 CSS·JS·주소 꼴
import build_sci as S      # 줄 모양(row)·CSS_MORE

OUT = ROOT / 'common/history/index.html'
CH = 'https://www.youtube.com/@hongjihee1005'

# 시리즈: (위 고르기 번호, 제목 속 이름, 화면 이름, 짧은 이름)
SERIES = [('1', '개념', '개념 돋보기', '개념'), ('2', '사건', '사건 돋보기', '사건'), ('3', '인물', '인물 돋보기', '인물')]
ERAS = [('1', '선사 시대~남북국'), ('2', '고려'), ('3', '조선'), ('4', '근대~광복')]

# 시리즈마다 (시대, [제목…]) — 제목은 선생님이 만든 영상 파일 이름 그대로(번호는 1부터 차례)
CONCEPT = [
    ('1', ['구석기 시대와 신석기 시대', '청동기 시대와 고조선', '여러 나라와 삼국의 등장', '삼국의 성장', '신라의 삼국 통일', '통일 신라와 발해']),
    ('2', ['고려의 건국과 후삼국 통일', '거란·여진과 맞선 고려', '몽골의 침입과 팔만대장경', '고려청자와 금속 활자', '고려 사람들의 생활']),
    ('3', ['조선의 건국과 한양', '세종 대 문화와 훈민정음', '유교와 조선 사람들의 생활', '임진왜란', '병자호란', '조선 후기의 변화', '조선 후기 서민 문화']),
    ('4', ['흥선 대원군과 개항', '근대 문물과 달라진 생활', '나라를 빼앗기기까지', '3·1 운동과 대한민국 임시 정부', '일제의 식민 통치와 달라진 생활',
           '독립을 위한 여러 노력', '8·15 광복']),
]
EVENT = [
    ('1', ['고조선의 멸망', '고구려의 평양 천도와 남진', '살수 대첩과 안시성 싸움', '삼국 통일과 나당 전쟁', '발해의 건국']),
    ('2', ['고려의 후삼국 통일', '거란의 침입', '무신 정변', '몽골의 침입과 삼별초']),
    ('3', ['위화도 회군과 조선 건국', '훈민정음 창제', '임진왜란', '병자호란', '탕평책과 수원 화성']),
    ('4', ['양요와 척화비', '강화도 조약', '갑신정변', '동학 농민 운동과 갑오개혁', '을미사변과 대한 제국', '을사늑약과 국권 피탈', '3·1 운동', '8·15 광복']),
]
PERSON = [
    ('1', ['단군왕검', '주몽', '근초고왕', '광개토 대왕과 장수왕', '진흥왕', '을지문덕', '계백', '김춘추와 김유신', '원효와 의상', '대조영', '장보고', '최치원']),
    ('2', ['견훤과 궁예', '왕건', '광종', '서희와 강감찬', '김부식과 일연', '김윤후와 삼별초', '공민왕', '최무선', '정몽주']),
    ('3', ['이성계와 정도전', '세종 대왕', '장영실', '신사임당', '이황과 이이', '이순신', '곽재우와 권율', '허준', '광해군', '영조와 정조', '정약용',
           '박지원과 박제가', '김홍도와 신윤복', '김정호']),
    ('4', ['흥선 대원군', '고종과 명성 황후', '김옥균', '전봉준', '서재필', '안중근', '주시경', '안창호', '신채호', '홍범도와 김좌진', '유관순', '방정환',
           '윤봉길과 이봉창', '윤동주와 이육사', '김구']),
]
LISTS = {'1': CONCEPT, '2': EVENT, '3': PERSON}
KEY = {'1': 'hk', '2': 'he', '3': 'hp'}   # 기록 키 앞글자(본 영상 표시)


def episodes():
    """(시리즈, 시대, 번호, 기록 키, 제목)"""
    out = []
    for s, *_ in SERIES:
        n = 0
        for era, titles in LISTS[s]:
            for t in titles:
                n += 1
                out.append((s, era, n, f'{KEY[s]}{n:02d}', t))
    return out


EPISODES = episodes()
TITLE_RE = re.compile(r'^\[초등한국사(개념|사건|인물)돋보기\](\d+)[.)]?(.*)$')


def channel():
    f = ROOT / '_build/youtube/channel.json'
    return json.loads(f.read_text(encoding='utf-8')) if f.exists() else {}


def norm(t):
    return re.sub(r'\s+', '', t)


def bare(t):
    """제목 비교용: 빈칸·부호·'(확장)' 같은 괄호를 뺀 글자만"""
    t = re.sub(r'\([^)]*\)', '', t)
    return re.sub(r'[^0-9A-Za-z가-힣]', '', t)


def match(title):
    """영상 제목 → (시리즈 이름, 편 번호, 자세히 판인지). 번호는 그 편 제목이 영상 제목에 들어 있을 때만 믿음.
    (2026-12-24) 유튜브 제목 '1.6 병자호란'(16편을 잘못 적음)이 1편에 붙었던 일 — 번호 뒤 숫자를 이어 붙인 번호도 견줌."""
    m = TITLE_RE.match(norm(title))
    if not m: return None
    nm, num, rest = m.group(1), m.group(2), m.group(3)
    sid = {x[1]: x[0] for x in SERIES}[nm]
    tt = {n: bare(t) for s, _, n, _, t in EPISODES if s == sid}
    cands = [int(num)]
    d = re.match(r'(\d+)(.*)$', rest)
    if d: cands.insert(0, int(num + d.group(1)))
    for n in cands:
        r = rest[len(d.group(1)):] if (d and n == int(num + d.group(1))) else rest
        if n in tt and tt[n] and tt[n] in bare(r):
            return nm, n, '확장' in title
    return None


def auto_links(d):
    """채널 자료에서 (시리즈 이름, 번호) → 영상 주소. 재생목록 주소는 시리즈별로.
    같은 편이 둘이면 '(확장)'이 붙은 자세히 판을 고름."""
    vids = [v for p in d.get('playlists', []) for v in p.get('videos', [])] + list(d.get('recent', [])) + list(d.get('latest', []))
    found, big = {}, set()
    for v in vids:
        r = match(v.get('title', ''))
        if not r: continue
        key = r[:2]
        if key not in found or (r[2] and key not in big):
            found[key] = v['id']
            if r[2]: big.add(key)
    name = {s: nm for s, nm, _, _ in SERIES}
    links = {}
    for s, _, n, key, _ in EPISODES:
        vid = found.get((name[s], n))
        if vid: links[key] = 'https://youtu.be/' + vid
    pls = {}
    for p in d.get('playlists', []):
        t = norm(p['title'])
        for s, nm, _, _ in SERIES:
            if '한국사' in t and nm in t and s not in pls:
                pls[s] = 'https://www.youtube.com/playlist?list=' + p['id']
    return links, pls, found


def check(links, found):
    err = []
    keys = [e[3] for e in EPISODES]
    if len(set(keys)) != len(keys): err.append('기록 키가 겹침')
    count = {s: sum(1 for e in EPISODES if e[0] == s) for s, *_ in SERIES}
    if [count[s] for s in '123'] != [25, 22, 50]: err.append(f'편 수가 25·22·50이 아님: {count}')
    for k, u in links.items():
        if not B.YT.match(u): err.append(f'{k}: 유튜브 주소 꼴이 아님 {u}')
    # 채널에 있는데 목록에 없는 편 알리기(새로 만든 편)
    name = {nm: s for s, nm, _, _ in SERIES}
    for (nm, n) in sorted(found):
        if n > count[name[nm]]:
            print(f'[알림] 목록에 없는 한국사 {nm} 돋보기 {n}편 — build_hist.py 목록에 더하세요')
    # 한국사 돋보기 제목인데 편 목록과 맞지 않는 영상 알리기(제목 오타 등)
    d = channel()
    seen = set()
    for v in [v for p in d.get('playlists', []) for v in p.get('videos', [])] + list(d.get('recent', [])) + list(d.get('latest', [])):
        if TITLE_RE.match(norm(v.get('title', ''))) and not match(v['title']) and v['id'] not in seen:
            seen.add(v['id'])
            print(f"[알림] 편 목록과 맞지 않는 한국사 영상 — 제목을 확인하세요: {v['title']}")
    for x in err: print('[문제]', x)
    return not err


CSS_HIST = ('<style id="vx-hist-css">.vx-seg button small{font-size:13.5px;font-weight:700;color:var(--soft);margin-left:4px}'
            '.vx-pls{display:flex;flex-wrap:wrap;gap:6px 4px;margin-left:auto}.vx-pls .vx-pl{margin-left:0}</style>')


def build(links, pls):
    up = sum(1 for e in EPISODES if e[3] in links)
    b = ['<nav class="crumb"><a class="back" href="../../index.html">🏠 초등교사 홍지희</a> '
         '<a class="back" href="../index.html">기초 학습</a></nav>',
         '<h1>📜 초등역사</h1>',
         '<p class="sub">우리 역사를 그림과 이야기로 차근차근 짚어 주는 「초등 한국사 돋보기」 영상이에요. '
         '시대 흐름을 따라가는 「개념 돋보기」, 중요한 사건의 원인과 결과를 살피는 「사건 돋보기」, '
         '역사 속 인물을 만나는 「인물 돋보기」가 있어요. 시리즈와 시대를 고르면 차례대로 나와요. '
         f'지금 {up}편을 볼 수 있고, 나머지는 유튜브에 올라오는 대로 열려요.</p>',
         '<div class="vx-cont" id="vxCont" aria-label="이어서 보기"></div>',
         '<div class="vx-top"><div class="vx-seg" role="tablist" aria-label="시리즈">'
         + ''.join(f'<button type="button" role="tab" data-sem="{s}">{lab}<small>{sum(1 for e in EPISODES if e[0] == s)}</small></button>'
                   for s, _, lab, _ in SERIES) + '</div>'
         + '<div class="vx-pls">' + ''.join(f'<a class="vx-pl" href="{html.escape(pls[s])}" target="_blank" rel="noopener">{lab} 재생목록 ↗</a>'
                                           for s, _, lab, _ in SERIES if s in pls)
         + f'<a class="vx-pl" href="{CH}/playlists" target="_blank" rel="noopener">유튜브 채널 ↗</a></div></div>']
    ub, secs = [], []
    for s, _, lab, short in SERIES:
        for era, ename in ERAS:
            eps = [e for e in EPISODES if e[0] == s and e[1] == era]
            if not eps: continue
            u = f'{s}-{era}'
            n_up = sum(1 for e in eps if e[3] in links)
            cnt = f'{n_up}편' if n_up == len(eps) else f'{n_up}/{len(eps)}편'
            none = '' if n_up else ' class="vx-none"'
            ub.append(f'<button type="button" data-u="{u}"{none}><i>{era}</i>{html.escape(ename)} <small>{cnt}</small></button>')
            rows = ''.join(S.row(key, links.get(key), str(n), '편', t, '한국사 ' + lab) for _, _, n, key, t in eps)
            secs.append(f'<section class="vx-unit" data-u="{u}"><h3 class="vx-uh">{lab} · {html.escape(ename)} <small>{cnt}</small></h3>'
                        f'<ol class="vx-eps">{rows}</ol></section>')
    b.append('<div class="vx-units" aria-label="시대">' + ''.join(ub) + '</div>')
    b.append('<div class="vx-list">' + ''.join(secs) + '</div>')
    head = ((HERE / 'head.html').read_text(encoding='utf-8')
            .replace('{TITLE}', '초등역사 · 기초 학습 · 초등교사 홍지희')
            .replace('</head>', B.CSS + B.CSS_FLAT + S.CSS_MORE + CSS_HIST + '</head>', 1))
    js = B.JS.replace('__KEY__', 'hj-histvideo').replace("'.vx-list .vx-ep'", "'.vx-list a.vx-ep'")
    js = js.replace('ubtn[0].dataset.u', "(ubtn.filter(function(b){return !b.classList.contains('vx-none')})[0]||ubtn[0]).dataset.u")   # 처음엔 볼 수 있는 시대부터
    # 시리즈를 바꾸면 그 시리즈에서 볼 수 있는 첫 시대부터
    js = js.replace("var f=ubtn.filter(function(x){return x.dataset.u.charAt(0)===b.dataset.sem})[0];",
                    "var g=ubtn.filter(function(x){return x.dataset.u.charAt(0)===b.dataset.sem}),f=g.filter(function(x){return !x.classList.contains('vx-none')})[0]||g[0];")
    foot = ((HERE / 'foot.html').read_text(encoding='utf-8')
            .replace('{FOOT}', '초등 한국사 개념·사건·인물을 설명하는 영상 모음입니다. 영상은 유튜브 @hongjihee1005 채널에 있습니다.')
            .replace('</main>', '</main>' + js, 1))
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(head + '\n'.join(b) + '\n' + foot, encoding='utf-8')
    subprocess.run([sys.executable, str(ROOT / '_build/theme/apply_theme.py'), str(OUT)], check=True)
    print(f'{OUT.relative_to(ROOT)}: {len(EPISODES)}편 중 영상 주소 {up}편')
    # 5·6학년 사회방·기초 학습의 초등역사 카드 편 수도 맞춤(볼 수 있는 편)
    for room in (ROOT / 'grade5/social/index.html', ROOT / 'grade6/social/index.html', ROOT / 'common/index.html'):
        r = room.read_text(encoding='utf-8')
        r2 = re.sub(r'(href="(?:\.\./)*(?:common/)?history/index\.html">.*?<span class="cnt-b">)\d+편', rf'\g<1>{up}편', r, count=1, flags=re.S)
        if r2 != r:
            room.write_text(r2, encoding='utf-8')
            subprocess.run([sys.executable, str(ROOT / '_build/theme/apply_theme.py'), str(room)], check=True)


if __name__ == '__main__':
    links, pls, found = auto_links(channel())
    if not check(links, found): sys.exit(1)
    if sys.argv[1:] != ['check']:
        build(links, pls)
