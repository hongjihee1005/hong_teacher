#!/usr/bin/env python3
"""첫 화면 '앞이 열린 학교'(2026-12-26 재디자인). apply_theme.py의 put_gdir()가 index.html에 block()을 넣음 — 따로 돌릴 것은 없음.
방 아홉(1~6학년·기초 학습·교육 프로그램·교실 도구)과 운동장(쉬는 시간)이 메뉴. 학년 방을 누르면 불이 켜지고 오른쪽에 그 학년 수업이 나옴.
수업 링크는 학년 길잡이(gdir)에서, 아래 '모든 방'은 index.html의 원래 카드(.hj-bento, 숨김)에서 저절로 읽음."""
import sys, json, pathlib, re
HERE = pathlib.Path(__file__).resolve().parent
TINT = {1: ('#FDEAE3', '#B2472B'), 2: ('#FFF3D2', '#8F6100'), 3: ('#EAF5E1', '#3F7426'), 4: ('#E0F1FA', '#1F6590'), 5: ('#EFE8FB', '#6A48B4'), 6: ('#DFF2EE', '#17705F')}
SUB = {'korean': '국어', 'math': '수학', 'social': '사회', 'science': '과학'}
def links(h, cls): return re.findall(r'<a class="' + cls + r'"[^>]*?href="([^"]+)"([^>]*)>(.*?)</a>', h, re.S)
def units(u):
    """그 학기 목록 쪽에서 단원 이름을 차례대로 읽음(지어내지 않음)"""
    f = HERE.parents[1] / u
    if not f.exists(): return []
    t = f.read_text(encoding='utf-8'); t = t[t.find('<!--/hj-hero-->'):t.rfind('<footer')]; t = re.sub(r'<(style|script|svg)\b.*?</\1>', '', t, flags=re.S); d = {}
    for n, x in re.findall(r'>\s*[^\w<]*(\d)단원\s*[·.:]?\s*([^<]{1,40}?)\s*<', t):
        if '차시' not in x and x.strip(): d.setdefault(n, x.strip())
    return [(k, d[k]) for k in sorted(d)]
def panel(g, gd):
    """학년 하나(처음엔 숨김 — 처음 화면은 전체). 첫 화면은 고르는 곳, 그림은 학교 하나뿐(2026-12-26 선생님 '너무 조잡한 느낌'): 과목마다 이름과 바로 갈 곳 두 가지까지만(단원·연습·활동은 학년 쪽에). 다시 늘리지 말 것"""
    cell = lambda k, u, n, t, a: f'<div class="hm-c"><a class="hm-ci" href="{u}"><b>{n}</b></a>{t}</div>'
    rows = ''
    for k, b in re.findall(r'<section class="hd-col[^"]*" data-k="(\w+)"[^>]*>(.*?)</section>', gd, re.S):
        head = re.search(r'<a class="hd-head hd2-h" href="([^"]+)"', b)[1]; V = {}
        for v, c in re.findall(r'<div class="hd2-c" data-v="([^"]+)">(.*?)</div></div>', b, re.S):
            for u, _, t in links(c, 'hd-sem'): V.setdefault(t[0], []).append(f'<a href="{u}">' + (f'{t} 교과서' if v == '교과서' else '홍지희 선생님 버전') + '</a>')
        t = ''.join(f'<p data-m="{m}">{"".join(V[m])}</p>' for m in sorted(V)) or '<p>' + ''.join(f'<a href="{u}">{t}</a>' for u, x, t in links(b, 'hd-gl')[:2]) + '</p>'
        rows += cell(k, head, SUB[k], t, 0)
    if g < 3: rows += cell('daily', f'common/study/g{g}.html', '날마다', f'<p><a href="common/study/g{g}.html">일일학습</a><a href="project/daily/g{g}.html">일일수학</a></p>', 0) + cell('play', f'project/play3d/index.html#g{g}', '놀이', f'<p><a href="project/play3d/index.html#g{g}">3D 체험관</a><a href="break/origami/g{g}.html">종이접기</a></p>', 'class/img/dice.webp')
    return (f'<section class="hm-g" data-g="{g}" aria-label="{g}학년 수업" hidden><p class="hm-no"><b>{g}</b>학년 교실</p><div class="hm-cs">{rows}</div>'
            f'<a class="hm-in" href="grade{g}/index.html">{g}학년 교실로 들어가기</a></section>')
LIGHT = "<script>document.documentElement.dataset.theme='light'</script>"   # 두 쪽은 밝은 그림이 주인공이라 어두운 설정에서도 밝게
PICK = {'선생님 컴퓨터': ('화면 캡처', '포스트잇', 'PDF', '서명 받기', '상장'), '온라인 배움터': ('유튜브 영상', '3D 체험관', '온라인 수학 문화관', '차근차근 시리즈')}   # 처음 화면(전체)에 보이는 것. 여기 없는 방은 자료가 모두 나옴(교육 프로그램은 2026-12-27 선생님 '홈에서 안 보이니까 찾기 힘들다' — 다시 줄이지 말 것), 줄인 방에는 '더 보기'. 방을 누르면 그 방의 자료가 모두 나옴
RID = {'기초 학습': 'basic', '교육 프로그램': 'program', '선생님 컴퓨터': 'tools', '온라인 배움터': 'online', '배움터': 'online', '교실 산책': 'today', '쉬는 시간': 'break', '업무': 'work', '오늘의 교실 산책': 'today'}
SCH = [('c', '국제학교'), ('a', '색 블록 학교'), ('b', '벽돌 학교'), ('d', '미래학교'), ('e', '숲속 나무 학교'), ('f', '한옥 학교')]
# 이름을 앉힐 자리(2026-12-31 선생님 '글자와 이미지가 어울리는지, 위치나 크기는 적당한지'): 이름판 한가운데가 pts의 기준점보다 아래로 얼마나 내려와 있는지(그림 높이 1500점 가운데 몇 점). 1층·2층·3층·마당 팻말 차례. 글자 크기와 글꼴마다 다른 높낮이는 home.css의 --fs·--fb·--dy
SEAT = {'a': (6, 6, 6, -3), 'b': (-1.5, -1.5, -1.5, -3), 'c': (7, 1.5, 1.5, -3), 'd': (10, 10, 10, -3), 'e': (6, 6, 6, -3), 'f': (5, 5, 5, -2.5)}
PCF = [[65.39, 27.77], [71.59, 27.71], [71.56, 32.31], [65.38, 32.37]]   # 한옥은 컴퓨터를 옮겨 놓아서(touch.py의 refit) 잠금 화면 자리도 따로 — 새로 찍어도 그대로
def places(k):
    """학교 그림에서 방 아홉·운동장·시계의 자리(퍼센트). 원본 art3d/pts/<k>.json은 그림을 찍을 때 함께 나옴"""
    P = json.loads((HERE / f'art3d/pts/{k}.json').read_text(encoding='utf-8')); R = []
    for i, q in [*enumerate(P['rooms']), (9, P['yl']), (9, P['tl']), (9, P['ol'])]: q['l'][1] += SEAT[k][i // 3] / 15
    def box(pts): xs, ys = zip(*pts); return min(xs), min(ys), max(xs) - min(xs), max(ys) - min(ys)
    def lit(x, y, w, h): return f'left:{x:.2f}%;top:{y:.2f}%;width:{w:.2f}%;height:{h:.2f}%;--bs:{10000 / w:.1f}% {10000 / h:.1f}%;--bp:{x / (100 - w) * 100:.2f}% {y / (100 - h) * 100:.2f}%'
    for q in P['rooms']:
        x, y, w, h = box(q['p'] + q['p2']); cp = ','.join(f'{(a - x) / w * 100:.1f}% {(b - y) / h * 100:.1f}%' for a, b in q['p'])
        R.append([f'{lit(x, y, w, h)};--cp:polygon({cp})', f'left:{(q["l"][0] - x) / w * 100:.1f}%;top:{(q["l"][1] - y) / h * 100:.1f}%;--r:{q["rot"]}deg'])
    # 선생님 컴퓨터(여덟째 방) 화면의 네 귀: 잠겼을 때 이 자리에 잠금 화면을 덮음(2026-12-27 선생님 요청)
    q = P['rooms'][8]; x, y, w, h = box(q['p'] + q['p2']); P['pc'] = PCF if k == 'f' else P['pc']; px, py, pw, ph = box(P['pc'])
    R[8][0] += f';--px:{(px - x) / w * 100:.2f}%;--py:{(py - y) / h * 100:.2f}%;--pw:{pw / w * 100:.2f}%;--ph:{ph / h * 100:.2f}%;--pp:polygon({",".join(f"{(a - px) / pw * 100:.1f}% {(b - py) / ph * 100:.1f}%" for a, b in P["pc"])})'
    a, b = P['yard']; q = P['yl']; w, h = min(b[0], 99.5) - a[0], q['l'][1] + 3.4 - a[1]
    R.append([f'{lit(a[0], a[1], w, h)};--cp:none', f'left:{(q["l"][0] - a[0]) / w * 100:.1f}%;top:{(q["l"][1] - a[1]) / h * 100:.1f}%;--r:{q["rot"]}deg'])
    # 왼쪽 마당 팻말 '오늘의 교실 산책'(2026-12-27 선생님 요청) — 아래 흰 띠 대신 그림 속 팻말과 오른쪽 칸
    for a, b, q in ((*P['tw'], P['tl']), (*P['ow'], P['ol'])):
        x, y = max(a[0], .5), a[1]; w, h = b[0] + .6 - x, b[1] + 7 - y
        R.append([f'{lit(x, y, w, h)};--cp:none', f'left:{(q["l"][0] - x) / w * 100:.1f}%;top:{(q["l"][1] - y) / h * 100:.1f}%;--r:{q["rot"]}deg'])
    c, r = P['clock']; cr = r[0] - c[0]
    return dict(r=R, c=f'left:{c[0] - cr:.2f}%;top:{c[1] - cr * 16 / 15:.2f}%;width:{cr * 2:.2f}%', z=f'{min(P["hz"], 74)}%')
# 첫 화면 목록의 줄: 줄 앞에 파란 작은 이름(2026-12-27 선생님이 두 모습 가운데 고름, '나열이 그냥 막 된 것 같다'). 여기 없는 방은 세 칸으로 줄만 맞춤.
# 교육 프로그램은 모두 보여야 하므로 새 방을 더하면 여기에도 넣을 것(빠지면 빌드가 멈춤). 기초 학습은 고른 것만, 나머지는 '더 보기'
LINE = {'기초 학습': [('날마다', '일일학습', '일일수학'), ('국어', '받아쓰기', '한자 급수', '속담'), ('영어', '영어 소리', '영어 책방'), ('수학', '기초연산', '수학 교구실', '차근차근'), ('사회', '초등사회', '초등역사'), ('음악', '음악이론', '음악 감상실')],
        '교육 프로그램': [('게임', '수학게임', '3D 체험관', '타자 연습'), ('두뇌', '체스', '바둑', '루빅스 큐브'), ('책', '독서교육', '독서골든벨', '글 탐정'), ('생각', '사고전략', '세계시민교육', '창체 자료실')]}
SHORT = {'온라인 수학 문화관': '수학 문화관', '차근차근 시리즈': '차근차근', '받아쓰기·맞춤법': '받아쓰기', '초등사회 활동': '사회 활동', '속담·관용어·사자성어': '속담', '영어 소리 마을': '소리 마을', '예산요구서 근거 찾기': '예산 근거', '감염병 코드 판별기': '감염병 코드', '연수 이력 계산기': '연수 이력', '반편성 도우미': '반편성', '상장·수료증 만들기': '상장·수료증', 'PDF 자르기·합치기': 'PDF 합치기'}   # 칸에 맞게 첫 화면에서만 짧게
def block(gdir, page):
    N = [(f'{g}학년', f'grade{g}/index.html') for g in range(1, 7)] + [('기초 학습', 'common/index.html'), ('교육 프로그램', 'project/index.html'), ('선생님 컴퓨터', '#tools'), ('쉬는 시간', 'break/index.html'), ('교실 산책', 'today/index.html'), ('배움터', 'online/index.html')]
    PL = {k: places(k) for k, _ in SCH}; A = PL['c']
    rooms = ''.join(f'<a class="hm-rm{" hm-yd" if i > 8 else ""}" href="{u}"' + f' data-g="{i + 1 if i < 6 else RID[n]}"' + f' style="{A["r"][i][0]}"><b style="{A["r"][i][1]}">{n}</b></a>' for i, (n, u) in enumerate(N))
    import importlib.util as U; sp = U.spec_from_file_location('hj_sky', HERE / 'sky.py'); sky = U.module_from_spec(sp); sp.loader.exec_module(sky)
    clock = (f'<svg class="hm-ck" viewBox="-50 -50 100 100" aria-hidden="true" style="{A["c"]}">'
             '<g stroke="#2A3550" stroke-linecap="round"><path id="hmH" d="M0 5V-20" stroke-width="6"/><path id="hmM" d="M0 6V-31" stroke-width="4"/></g><circle r="4" fill="#D9483B"/></svg>')
    ar = lambda d: f'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="{d}"/></svg>'
    pick = (f'<div class="hm-pk"><button type="button" data-d="-1" aria-label="앞 학교">{ar("M15 5l-7 7 7 7")}</button><button type="button" class="hm-nm" aria-expanded="false" aria-controls="hmPk" title="학교 고르기">국제학교</button><button type="button" data-d="1" aria-label="뒤 학교">{ar("M9 5l7 7-7 7")}</button>'
            '<div class="hm-ls" id="hmPk" role="group" aria-label="학교 고르기" hidden>' + ''.join(f'<button type="button" data-s="{k}"><i></i><span>{n}</span></button>' for k, n in SCH) + '</div></div>')
    import base64
    ff = ''.join(f'@font-face{{font-family:hms{k};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode((HERE / f"fonts/{k}.woff2").read_bytes()).decode()}) format("woff2")}}' for k, _ in SCH)
    pans = ''.join(panel(g, gdir(g, f'grade{g}/')) for g in range(1, 7))
    tabs = ''.join(f'<button type="button" data-g="{g}" aria-label="{g}학년"' + '' + f'>{g}</button>' for g in range(1, 7))
    # 방(기초 학습·교육 프로그램·교실 도구·쉬는 시간·업무)도 학년처럼 오른쪽에 — 자료는 숨긴 .hj-bento에서 읽음(2026-12-26 선생님 '교실 자료보다 다른 자료가 더 많은데')
    al = '<div class="hm-o"><h3>학년별 수업</h3><p class="hm-og">' + ''.join(f'<a href="grade{g}/index.html" data-g="{g}" aria-label="{g}학년">{g}</a>' for g in range(1, 7)) + '</p></div>'; rm = ''
    for cls, body in re.findall(r'<section class="bn (bn-\w[^"]*)">(.*?)</section>', page, re.S):
        nm = re.search(r'<h2 class="sec-h">([^<]+)', body)[1]; url = re.search(r'<a class="(?:hj-tonly )?bn-all" href="([^"]+)"', body)[1]; k = RID[nm]; to = ' hj-tonly' if 'hj-tonly' in cls else ''; lk = k == 'tools'   # 선생님 컴퓨터는 학생에게 잠긴 화면으로 보임(2026-12-27 선생님 요청)
        parts = re.split(r'<span class="bn-gl">(.*?)</span>', body); parts = [('', parts[0])] if len(parts) == 1 else list(zip(parts[1::2], parts[2::2])); L = []; gr = ''
        for lab, h in parts:
            q = re.findall(r'<a class="[^"]*card room[^"]*"[^>]*?href="([^"]+)"((?: target="_blank" rel="noopener")?)>.*?<span class="nm">(.*?)</span></a>', h, re.S); L += q
            hd = lab
            if lab and q and q[0][2] == lab: hd = f'<a href="{q[0][0]}">{SHORT.get(lab, lab)}</a>'; q = q[1:]   # 묶음 이름과 같은 첫 카드는 줄 이름이 되어 그 방으로 감(온라인 배움터: 방 이름 | 방 안의 갈래)
            gr += f'<div class="hm-l">{lab and f"<h3>{hd}</h3>"}<p>' + ''.join(f'<a href="{u}"{x}>{t}</a>' for u, x, t in q) + '</p></div>'
        pk = [next(x for x in L if x[2].startswith(w)) for w in PICK[nm]] if nm in PICK else L; at = lambda x: f'<a href="{x[0]}"{x[1]}>{SHORT.get(x[2], x[2])}</a>'
        if nm in LINE:
            G = [(q[0], [next(x for x in L if x[2].startswith(w)) for w in q[1:]]) for q in LINE[nm]]; pk = [x for _, q in G for x in q]; miss = [x[2] for x in L if x not in pk]
            if nm == '교육 프로그램' and miss: sys.exit(f'첫 화면: LINE에 없는 교육 프로그램 {miss}')
        more = f'<a class="hm-mo" href="{url}" data-g="{k}">{len(L) - len(pk)}개 더 보기</a>' if len(L) > len(pk) and k != 'online' else ''
        al += f'<div class="hm-o{to}"><h3><a href="{url}" data-g="{k}">{nm}</a></h3>{more}' + ('<p class="hm-k">' + ''.join(f'<span><i>{n}</i>' + ''.join(map(at, q)) + '</span>' for n, q in G) if nm in LINE else '<p>' + ''.join(map(at, pk))) + '</p></div>'
        rm += ('<section class="hm-g hm-r hm-lkd" data-g="tools" aria-label="잠긴 선생님 컴퓨터" hidden><h2 class="sec-h">선생님 컴퓨터</h2><div class="hm-lk"><p>잠겨 있어요. 선생님만 여는 컴퓨터예요.</p><button type="button" class="hm-lb">선생님 모드 켜기</button></div></section>' if lk else '') + f'<section class="hm-g hm-r{to}" data-g="{k}" aria-label="{nm}" hidden><h2 class="sec-h">{nm}</h2><div class="hm-ls2">{gr}</div><a class="hm-in" href="{url}">{nm} 메뉴 열기</a></section>'
    # 오늘의 교실 산책: 글은 숨긴 .today-strip(_build/today)에서 home.js가 옮겨 적음
    al = '<div class="hm-o hm-td"><h3><a href="today/index.html" data-g="today">오늘의 산책</a></h3><p><a href="today/index.html" data-g="today" data-td="hjtq"></a></p></div>' + al
    rm += ('<section class="hm-g hm-r hm-tr" data-g="today" aria-label="오늘의 교실 산책" hidden><h2 class="sec-h">오늘의 교실 산책</h2><p class="hm-tq" data-td="hjtq"></p><div class="hm-ls2">'
           + ''.join(f'<div class="hm-l"><h3>{n}</h3><p><a href="today/index.html#{h}" data-td="{i}"></a></p></div>' for n, h, i in (('오늘의 사건', 'event', 'hjte'), ('명화', 'art', 'hjta'), ('명곡', 'music', 'hjtm'), ('좋은 책', 'book', 'hjtb')))
           + '</div><a class="hm-in" href="today/index.html">교실 산책 하러 가기</a></section>')
    pans = f'<section class="hm-g hm-w" data-g="0" aria-label="자료실 전체">{al}</section>' + pans + rm
    css, js = ((HERE / f).read_text(encoding='utf-8') for f in ('home.css', 'home.js'))
    st = ''.join(f'.hm[data-g="{g}"]{{--tint:{a};--ink:{b}}}' for g, (a, b) in TINT.items())
    return (f'<!--hj-gdir-->{LIGHT}<style id="hm-css">{ff}{css}{st}{sky.css()}</style><div class="hm" data-g="0" data-s="c"><div class="hm-pic" style="--hz:{A["z"]}"><nav class="hm-sc" aria-label="학교 안 둘러보기">'
            f'<img width="1600" height="1500" alt="앞이 열린 3층 학교. 1층은 1~3학년, 2층은 4~6학년 교실, 3층은 기초 학습, 교육 프로그램, 선생님 컴퓨터, 마당 오른쪽은 쉬는 시간, 왼쪽은 오늘의 교실 산책과 온라인 배움터">{clock}{rooms}</nav>{pick}</div><script>window.HMS={json.dumps(PL, ensure_ascii=False, separators=(",", ":"))};{(HERE / "pick.js").read_text(encoding="utf-8")}</script><noscript><style>.hm-sc>img{{content:url(img/home/school-c.webp)}}</style></noscript>'
            f'<div class="hm-pan"><h2 class="sec-h">학년별 수업</h2><div class="hm-tb" role="group" aria-label="학년 고르기">{tabs}<span>학년</span></div><button type="button" class="hm-bk" data-g="0">전체 자료</button>{pans}</div></div>'
            f'<script>{js}</script><!--/hj-gdir-->')

GRJS = "<script>(function(){try{var s=localStorage.getItem('hj-school');if(/^[a-f]$/.test(s))document.querySelector('.gr').dataset.s=s}catch(e){}})()</script>"   # 첫 화면에서 고른 학교의 글자체
WHAT = {'math': '우리 학교 이야기로 배우기', 'social': '질문하고 자료로 답 찾기', 'science': '실험하고 근거로 결론 짓기'}   # 과목방 카드의 소개를 줄인 말
SEMJS = '''<script>(function(){var g=document.querySelector('.gr'),m=new Date().getMonth()+1;function s(t,k){g.dataset.m=t;if(k)try{sessionStorage.setItem('hj-sem',t)}catch(e){}g.querySelectorAll('.gr-t2 button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t==t)})}var v;try{v=sessionStorage.getItem('hj-sem')}catch(e){}s(v=='1'||v=='2'?v:m>2&&m<9?'1':'2');g.addEventListener('click',function(e){var b=e.target.closest('button[data-t]');if(b)s(b.dataset.t,1)})})()</script>'''
HJ = {1: 'lv8', 2: 'lv7-2', 3: 'lv7', 4: 'lv6', 5: 'lv5-2', 6: 'lv5'}   # 한자 급수 추천 급(_build/basic/menu.py와 같게)
def also(g):
    """학년 쪽 맨 아래 줄(2026-12-27 선생님 요청 '학년 쪽에 빠진 방 잇기'): 과목 밖의 방을 갈래마다 둘까지만 — 더 늘어놓지 말 것. '자료 찾기'에도 들어감."""
    c, p = '../common/', '../project/'
    L = [('날마다', [('일일학습', f'{c}study/g{g}.html'), ('일일수학', f'{p}daily/g{g}.html')])] if g > 2 else []
    L += [('말과 한자', [('속담, 사자성어', c + 'words/index.html'), ('한자 급수', f'{c}hanja/{HJ[g]}.html')])]
    if g > 2: L += [('영어', ([('영어 소리 마을', p + 'soundtown/index.html')] if g < 5 else []) + [('영어 책방', p + 'bookroom/index.html')] + ([('영어 마을 심부름', f'{p}town/index.html#g{g}')] if g > 4 else [])),
                    ('음악', [('음악이론', c + 'music/index.html'), ('음악 감상실', c + 'listen/index.html')])]
    L += [('안전과 마음', [('안전, 인성 수업', f'{p}changche/index.html#m/{g}')] + ([('세계시민교육', p + 'global/index.html')] if g > 2 else [])),
          ('책 읽기', [('추천도서', f'{p}reading/g{g}.html'), ('세계시민 책', p + 'gced-books/index.html')])]
    return L

def grade(g, gd, find):
    """학년 쪽 '교실 책상'(2026-12-26): 과목마다 책상 하나(그림 img/home/g<학년>-<과목>.webp), 책상 아래에 수업과 연습·활동·영상."""
    a, b = TINT[g]; W = {1: '#F8CDBE', 2: '#FCE09A', 3: '#CFE6BF', 4: '#BFE1F2', 5: '#D9CCF4', 6: '#BCE3DA'}[g]; cols = ''
    img = lambda k, n: f'<img src="../img/home/i{g}-{k}.webp" width="600" height="440" alt="" loading="eager">'
    subs = re.findall(r'<section class="hd-col[^"]*" data-k="(\w+)"[^>]*>(.*?)</section>', gd, re.S)
    more = [(u, re.sub(r'^[1-6]학년 ', '', n)) for u, n in re.findall(r'<a class="hd-ext hd-wide" href="([^"]+)">.*?<span class="hd-wnm">(.*?)</span>', gd, re.S)]
    for k, h in subs:
        head = re.search(r'<a class="hd-head hd2-h" href="([^"]+)"', h)[1]; sem = ''; V = {}
        for v, c in re.findall(r'<div class="hd2-c" data-v="([^"]+)">(.*?)</div></div>', h, re.S):
            for u, _, t in links(c, 'hd-sem'): V.setdefault(t[0], {})[v == '교과서'] = u
        for m in '12' if V else '':
            q = V.get(m); o = '21'[m == '2']
            if not q: sem += f'<div class="gr-m" data-m="{m}"><p class="gr-w">{m}학기 자료는 아직 없어요.<button type="button" data-t="{o}">{o}학기 보기</button></p></div>'; continue
            U = units(f'grade{g}/{q[True]}') if True in q else []
            sem += f'<div class="gr-m" data-m="{m}"><ol class="gr-u" aria-label="{m}학기 단원">' + ''.join(f'<li><a href="{q[True]}#unit-{n}"><b>{n}</b>{x}</a></li>' for n, x in U) + '</ol><p class="gr-v">' + (f'<a href="{q[True]}">{m}학기 교과서</a>' if True in q else '') + (f'<a href="{q[False]}">홍지희 선생님 버전<small>{WHAT[k]}</small></a>' if False in q else '') + '</p></div>'
        ext = ''
        for lab, c in re.findall(r'<div class="hd2-g"><i>(.*?)</i><span>(.*?)</span></div>', h, re.S):
            ext += f'<p class="gr-x"><i>{lab}</i><span>' + ''.join(f'<a href="{u}"{" target=_blank rel=noopener" if u.startswith("http") else ""}>{t}</a>' for u, _, t in links(c, 'hd-gl')) + '</span></p>'
        cols += f'<section class="gr-c" data-k="{k}"><a class="gr-h" href="{head}">{img(k, SUB[k])}<h2>{SUB[k]}</h2></a><div class="gr-b">{sem}{ext}</div></section>'
    if g < 3:
        cols += f'<section class="gr-c"><a class="gr-h" href="{more[0][0]}">{img("daily", "")}<h2>날마다</h2></a><div class="gr-b"><p class="gr-x gr-big"><span>' + ''.join(f'<a href="{u}">{n}</a>' for u, n in more[:1] + [(f'../project/daily/g{g}.html', '일일수학')] + more[1:]) + '</span></p></div></section>'
    A = also(g); tail = f'<div class="gr-t" style="--k:{len(A)}">' + ''.join(f'<p><i>{k}</i>' + ''.join(f'<a href="{u}">{n}</a>' for n, u in L) + '</p>' for k, L in A) + '</div>'
    two = '<div class="gr-t2" role="group" aria-label="학기 고르기"><button type="button" data-t="1">1학기</button><button type="button" data-t="2">2학기</button></div>' if 'class="gr-m"' in cols else ''
    nav = ''.join(f'<a href="../grade{n}/index.html"' + (' aria-current="page"' if n == g else '') + f' aria-label="{n}학년">{n}</a>' for n in range(1, 7))
    css = (HERE / 'grade.css').read_text(encoding='utf-8')
    return (f'{LIGHT}<style id="gr-css">{css}</style><div class="gr" data-s="c" style="--wall:{W};--tint:{a};--ink:{b};--n:{len(subs) + (g < 3)}"><div class="gr-top"><div class="gr-l"><p class="gr-no"><b>{g}</b>학년 교실</p>{two}</div>'
            f'<div class="gr-r"><nav class="gr-n" aria-label="다른 학년">{nav}<span>학년</span></nav>{find}<a class="gr-sh hj-tonly" href="../share/index.html#g{g}">학생에게 보일 메뉴 골라 주소 보내기</a></div></div><div class="gr-row">{cols}</div>{tail}</div>{GRJS}{SEMJS}')
