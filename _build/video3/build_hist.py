#!/usr/bin/env python3
"""초등역사 영상 메뉴(common/history/index.html)를 만듭니다. (2026-12-23 선생님 요청 '초등교사 홍지희 사이트에 초등역사 메뉴')

    python3 _build/video3/build_hist.py          # 만들고 메뉴 디자인(apply_theme)까지
    python3 _build/video3/build_hist.py check    # 점검만

과학·사회 영상 메뉴(build_sci.py·build_soc.py)와 같은 모양·기능(위 고르기 → 단추 → 영상, 이어서 보기, 본 영상 표시)을 씁니다.
위 고르기는 학기 대신 시리즈(개념·사건·인물 돋보기, 쉬운 한국사, 세계사, 세계 문명문화), 단추는 시대·주제입니다.
영상 주소는 _build/youtube/channel.json에서 제목 맨 앞 대괄호(시리즈)와 번호·편 제목으로 저절로 찾습니다(띄어쓰기는 보지 않음).
아직 올리지 않은 편은 '곧 올라와요'(누를 수 없음)로 보이고, 올라오면 매일 아침 유튜브 가져오기 뒤에 저절로 열립니다.
2026-12-31 '유튜브에 업로드 된 동영상 연결해줘': 세계 문명문화 16편을 잇고, 만들어 드린 근현대(개념 26~35편)·쉬운 한국사 12편·세계사 24편은
목록만 넣어 둠 — 한 편도 안 올라온 시리즈·묶음은 화면에 나오지 않고, 한 편이라도 올라오면 다음 날 아침 저절로 나타납니다.
새 편을 만들면 아래 목록에 한 줄 더하세요. 메뉴 HTML을 직접 고치지 마세요.
들어가는 곳: 기초 학습(common/index.html '그 밖의 기초', 첫 화면 기초 학습 판 '그 밖에') · 5·6학년 사회방 카드 · 유튜브 영상 쪽(_build/youtube/build.py).
5·6학년 사회방·기초 학습 카드의 볼 수 있는 편 수도 이 빌드가 맞춥니다.
"""
import html, pathlib, re, subprocess, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
import build as B          # 영상 메뉴의 CSS·JS·주소 꼴
import build_sci as S      # 줄 모양(row)·CSS_MORE
import ch as CH

OUT = ROOT / 'common/history/index.html'

# 시리즈: (위 고르기 번호, 화면 이름, 유튜브 제목 맨 앞(빈칸 없이), 영상 줄의 시리즈 이름, 소개)
SERIES = [('1', '개념 돋보기', '[초등한국사개념돋보기]', '한국사 개념 돋보기', '시대 흐름을 따라가는 「개념 돋보기」'),
          ('2', '사건 돋보기', '[초등한국사사건돋보기]', '한국사 사건 돋보기', '중요한 사건의 원인과 결과를 살피는 「사건 돋보기」'),
          ('3', '인물 돋보기', '[초등한국사인물돋보기]', '한국사 인물 돋보기', '역사 속 인물을 만나는 「인물 돋보기」'),
          ('4', '쉬운 한국사', '[3~4학년쉬운한국사]', '3~4학년 쉬운 한국사', '처음 만나는 「쉬운 한국사」'),
          ('5', '세계사', '[초등세계사돋보기]', '세계사 돋보기', '세계 역사의 흐름을 짚는 「세계사」'),
          ('6', '세계 문명문화', '[초등세계문명문화돋보기]', '세계 문명문화 돋보기', '세계 문화를 견주어 보는 「세계 문명문화」')]
KR = [('1', '선사 시대~남북국'), ('2', '고려'), ('3', '조선'), ('4', '근대~광복')]
ERAS = {'1': KR + [('5', '대한민국')], '2': KR, '3': KR, '4': [('1', '옛 나라들'), ('2', '고려'), ('3', '조선'), ('4', '근대~오늘날')],
        '5': [('1', '문명의 시작'), ('2', '고대 제국과 종교'), ('3', '중세와 교류'), ('4', '근대로 가는 길'), ('5', '세계 대전과 오늘날')],
        '6': [('1', '문명과 기록'), ('2', '종교와 사상'), ('3', '건축, 길, 생활'), ('4', '오늘날로 이어지는 문화')]}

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
CONCEPT.append(('5', ['대한민국 정부 수립', '6·25 전쟁의 시작과 과정', '6·25 전쟁이 바꾼 생활', '4·19 혁명', '경제 성장과 산업화', '5·18 민주화 운동',
                      '6월 민주 항쟁과 민주주의의 발전', '산업화·민주화로 달라진 생활 문화', '분단으로 생긴 문제와 평화의 장소', '평화 통일을 위한 노력']))
EASY = [('1', ['돌로 도구를 만든 사람들', '첫 나라 고조선', '고구려·백제·신라와 가야', '신라의 통일과 발해']), ('2', ['고려', '고려의 자랑']),
        ('3', ['조선과 세종 대왕', '나라를 지킨 싸움', '조선 후기 달라진 생활']), ('4', ['나라를 빼앗긴 아픔', '독립을 위한 노력과 광복', '대한민국의 오늘까지'])]
WORLD = [('1', ['인류의 등장과 농사의 시작', '메소포타미아 문명', '이집트 문명', '인더스 문명과 중국 문명']),
         ('2', ['그리스와 민주 정치', '알렉산드로스와 헬레니즘', '진·한의 통일과 비단길', '로마 제국', '불교와 크리스트교의 전파']),
         ('3', ['수·당과 동아시아 문화권', '이슬람 세계의 성장', '중세 유럽', '십자군 전쟁', '몽골 제국', '명·청과 에도 막부']),
         ('4', ['르네상스와 종교 개혁', '신항로 개척', '과학 혁명과 계몽사상', '미국 혁명과 프랑스 혁명', '산업 혁명', '제국주의와 동아시아의 개항']),
         ('5', ['제1차 세계 대전', '대공황과 제2차 세계 대전', '국제 연합과 오늘날의 세계'])]
CULTURE = [('1', ['문명이란 무엇일까', '문자의 탄생', '종이와 인쇄']), ('2', ['세계의 종교① 힌두교와 불교', '세계의 종교② 유대교·크리스트교·이슬람교', '유교와 동아시아']),
           ('3', ['세계의 큰 건축물', '세계를 잇는 길', '세계의 음식 문화', '기후와 옷·집', '세계의 축제와 새해']),
           ('4', ['숫자와 과학 발명', '올림픽과 스포츠', '시장과 화폐', '세계 유산', '문화 다양성과 세계 시민'])]
LISTS = {'1': CONCEPT, '2': EVENT, '3': PERSON, '4': EASY, '5': WORLD, '6': CULTURE}
COUNT = {'1': 35, '2': 22, '3': 50, '4': 12, '5': 24, '6': 16}
KEY = {'1': 'hk', '2': 'he', '3': 'hp', '4': 'hz', '5': 'hw', '6': 'hc'}   # 기록 키 앞글자(본 영상 표시)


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


def bare(t):
    """제목 비교용: 빈칸·부호·'(확장)' 같은 괄호를 뺀 글자만"""
    t = re.sub(r'\([^)]*\)', '', t)
    return re.sub(r'[^0-9A-Za-z가-힣]', '', t)


def head_of(title):
    """영상 제목 → (시리즈 번호, 편 번호 글자, 나머지) — 이 쪽 시리즈가 아니면 None"""
    t = re.sub(r'\s+', '', title)
    for s in SERIES:
        m = re.match(r'(\d+)[.)]?(.*)$', t[len(s[2]):]) if t.startswith(s[2]) else None
        if m: return s[0], m[1], m[2]
    return None


def match(title):
    """영상 제목 → (시리즈 번호, 편 번호, 자세히 판인지). 번호는 그 편 제목이 영상 제목에 들어 있을 때만 믿음.
    (2026-12-24) 유튜브 제목 '1.6 병자호란'(16편을 잘못 적음)이 1편에 붙었던 일 — 번호 뒤 숫자를 이어 붙인 번호도 견줌."""
    h = head_of(title)
    if not h: return None
    sid, num, rest = h
    tt = {n: bare(t) for s, _, n, _, t in EPISODES if s == sid}
    cands = [int(num)]
    d = re.match(r'(\d+)(.*)$', rest)
    if d: cands.insert(0, int(num + d.group(1)))
    for n in cands:
        r = rest[len(d.group(1)):] if (d and n == int(num + d.group(1))) else rest
        if n in tt and tt[n] and tt[n] in bare(r):
            return sid, n, '확장' in title
    return None


def auto_links(d):
    """채널 자료에서 (시리즈 번호, 편 번호) → 영상 주소. 같은 편이 둘이면 '(확장)'이 붙은 자세히 판을 고름."""
    found, big, odd = {}, set(), []
    for v in CH.videos(d):
        r = match(v.get('title', ''))
        if not r:
            if head_of(v.get('title', '')): odd.append(v['title'])
            continue
        key = r[:2]
        if key not in found or (r[2] and key not in big):
            found[key] = v['id']
            if r[2]: big.add(key)
    links = {key: 'https://youtu.be/' + found[(s, n)] for s, _, n, key, _ in EPISODES if (s, n) in found}
    pl = next(('https://www.youtube.com/playlist?list=' + p['id'] for p in d.get('playlists', []) if '한국사' in p['title']), None)
    return links, pl, odd


def check(links, odd):
    err = []
    keys = [e[3] for e in EPISODES]
    if len(set(keys)) != len(keys): err.append('기록 키가 겹침')
    count = {s[0]: sum(1 for e in EPISODES if e[0] == s[0]) for s in SERIES}
    if count != COUNT: err.append(f'편 수가 {COUNT}이 아님: {count}')
    for k, u in links.items():
        if not B.YT.match(u): err.append(f'{k}: 유튜브 주소 꼴이 아님 {u}')
    # 이 시리즈 제목인데 편 목록과 맞지 않는 영상(새 편·제목 오타) 알리기
    for t in odd: print(f'[알림] 편 목록과 맞지 않는 역사 영상 — 제목을 확인하거나 build_hist.py 목록에 더하세요: {t}')
    for x in err: print('[문제]', x)
    return not err


CSS_HIST = '<style id="vx-hist-css">.vx-seg button small{font-size:13.5px;font-weight:700;color:var(--soft);margin-left:4px}</style>'


def build(links, pl):
    up = sum(1 for e in EPISODES if e[3] in links)
    live = {(e[0], e[1]) for e in EPISODES if e[3] in links}          # 한 편이라도 올라온 묶음만 화면에
    shown = [e for e in EPISODES if (e[0], e[1]) in live]
    ser = [x for x in SERIES if any(k[0] == x[0] for k in live)]
    b = ['<nav class="crumb"><a class="back" href="../../index.html">🏠 초등교사 홍지희</a> '
         '<a class="back" href="../index.html">기초 학습</a></nav>',
         '<h1>📜 초등역사</h1>',
         '<p class="sub">우리 역사와 세계의 문화를 그림과 이야기로 차근차근 짚어 주는 영상이에요. '
         + ', '.join(x[4] for x in ser) + '가 있어요. '
         f'시리즈와 시대를 고르면 차례대로 나와요. 지금 {up}편을 볼 수 있' + ('어요.' if up == len(shown) else '고, 나머지는 유튜브에 올라오는 대로 열려요.') + '</p>',
         '<div class="vx-cont" id="vxCont" aria-label="이어서 보기"></div>',
         '<div class="vx-top"><div class="vx-seg" role="tablist" aria-label="시리즈">'
         + ''.join(f'<button type="button" role="tab" data-sem="{x[0]}">{x[1]}<small>{sum(1 for e in shown if e[0] == x[0])}</small></button>' for x in ser) + '</div>'
         + (f'<a class="vx-pl" href="{html.escape(pl)}" target="_blank" rel="noopener">재생목록 전체 보기 ↗</a>' if pl else '') + '</div>']
    ub, secs = [], []
    for s, lab, _, line, _ in ser:
        for era, ename in ERAS[s]:
            eps = [e for e in shown if e[0] == s and e[1] == era]
            if not eps: continue
            u = f'{s}-{era}'
            n_up = sum(1 for e in eps if e[3] in links)
            cnt = f'{n_up}편' if n_up == len(eps) else f'{n_up}/{len(eps)}편'
            ub.append(f'<button type="button" data-u="{u}"><i>{era}</i>{html.escape(ename)} <small>{cnt}</small></button>')
            rows = ''.join(S.row(key, links.get(key), str(n), '편', t, line) for _, _, n, key, t in eps)
            secs.append(f'<section class="vx-unit" data-u="{u}"><h3 class="vx-uh">{lab} · {html.escape(ename)} <small>{cnt}</small></h3>'
                        f'<ol class="vx-eps">{rows}</ol></section>')
    b.append('<div class="vx-units" aria-label="시대">' + ''.join(ub) + '</div>')
    b.append('<div class="vx-list">' + ''.join(secs) + '</div>')
    head = ((HERE / 'head.html').read_text(encoding='utf-8')
            .replace('{TITLE}', '초등역사 · 기초 학습 · 초등교사 홍지희')
            .replace('</head>', B.CSS + B.CSS_FLAT + S.CSS_MORE + CSS_HIST + '</head>', 1))
    js = B.JS.replace('__KEY__', 'hj-histvideo').replace("'.vx-list .vx-ep'", "'.vx-list a.vx-ep'")
    foot = ((HERE / 'foot.html').read_text(encoding='utf-8')
            .replace('{FOOT}', '우리 역사와 세계 문화를 설명하는 영상 모음입니다. 영상은 유튜브 @hongjihee1005 채널에 있습니다.')
            .replace('</main>', '</main>' + js, 1))
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(head + '\n'.join(b) + '\n' + foot, encoding='utf-8')
    subprocess.run([sys.executable, str(ROOT / '_build/theme/apply_theme.py'), str(OUT)], check=True)
    print(f'{OUT.relative_to(ROOT)}: 화면에 {len(shown)}편, 영상 주소 {up}편(목록 {len(EPISODES)}편)')
    # 5·6학년 사회방·기초 학습의 초등역사 카드 글과 편 수도 맞춤(볼 수 있는 편)
    n = {x[0]: sum(1 for e in EPISODES if e[0] == x[0] and e[3] in links) for x in SERIES}
    kinds = ' · '.join(f'{x[1].replace(" 돋보기", "")} {n[x[0]]}편' for x in ser)
    for f in ('grade5/social/index.html', 'grade6/social/index.html', 'common/index.html'):
        room = ROOT / f; r = room.read_text(encoding='utf-8')
        def fix(m):
            t = re.sub(r'(<span class="cnt-b">|영상 )\d+편(?=</span>)', rf'\g<1>{up}편', m[0], count=1)
            t = re.sub(r'<small>.*?</small>', f'<small>우리 역사와 세계 문화 영상 — {kinds}, 시리즈와 시대별로 골라 보기</small>', t, count=1)
            return re.sub(r'<span class="sum">.*?</span>', '<span class="sum">우리 역사와 세계 문화를 그림과 이야기로 — ' + ', '.join(x[1] for x in ser) + ' · 시리즈와 시대별로 골라 보기</span>', t, count=1)
        r2 = re.sub(r'<a class="card room[^>]*href="(?:\.\./)*(?:common/)?history/index\.html">.*?</a>', fix, r, count=1, flags=re.S)
        if r2 != r:
            room.write_text(r2, encoding='utf-8')
            subprocess.run([sys.executable, str(ROOT / '_build/theme/apply_theme.py'), str(room)], check=True)


if __name__ == '__main__':
    links, pl, odd = auto_links(CH.data())
    if not check(links, odd): sys.exit(1)
    if sys.argv[1:] != ['check']:
        build(links, pl)
