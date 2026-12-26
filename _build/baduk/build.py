#!/usr/bin/env python3
"""교육 프로그램 › 바둑 학습관 (2026-12-07, 화면은 2026-12-26에 '돌 징검다리 정원'으로 새로 짬)

    python3 _build/baduk/build.py          # special/baduk/m1.html … m6.html + 선생님용 plan · print · league
    python3 _build/baduk/build.py check    # 점검만(node check.js)

규칙 go.js(window.GO) · 바둑판 goboard.js(window.GB) · 학습 틀 learn.js · 마당 내용 m1.js … · 틀 page.html·모양 room.css · 선생님용 모양 desk.css, league.js, print.js
그림은 art3d/(garden.js → shoot.js → pack.py) → special/baduk/img/, 정원에서 돌이 놓인 자리는 art3d/pts.json(그림을 다시 찍으면 같이 바뀜).
공통 덮개를 입히지 않는 자체 화면(hj-notheme, _build/break/kit.py). 메뉴는 menu.py. 고친 뒤 python3 -B _build/logo/logo.py special/baduk/{m1,m2,m3,m4,m5,m6,plan,print,league}.html
"""
import json, re, sys, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / 'special' / 'baduk'
sys.path.insert(0, str(ROOT / '_build' / 'break'))
import kit
kit.P.update(snd='<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>', mute='<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/>',
             gear='<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', stone='<circle cx="9" cy="14" r="5.500" fill="currentColor"/><circle cx="15.500" cy="9" r="5"/>',
             print='<path d="M7 9V4h10v5M7 17H4v-8h16v8h-3"/><path d="M7 14h10v6H7z"/>')
rd = lambda f: f.read_text(encoding='utf-8')

MADANG = [  # (번호, 파일, 제목, 설명) — 원본 파일이 있는 마당만 만듦
    (1, 'm1', '1마당 · 바둑판과 돌, 따내기', '바둑판의 점과 줄, 화점, 귀·변·중앙, 돌 놓는 약속, 활로·단수·따내기를 23걸음으로 차근차근 배우고, 인공지능과 따먹기 바둑을 둬요.'),
    (2, 'm2', '2마당 · 둘 수 없는 곳과 패', '착수 금지(자충), 따내면 놓을 수 있는 곳, 패와 팻감, 잇기와 끊기, 호구를 13걸음으로 배우고 패 규칙을 지키며 따먹기 바둑을 둬요.'),
    (3, 'm3', '3마당 · 돌을 잡는 기술', '양단수, 축과 축머리, 장문, 환격(먹여치기), 촉촉수, 단수 방향 고르기를 15걸음으로 배우고 9줄 판 따먹기 바둑을 둬요.'),
    (4, 'm4', '4마당 · 집과 삶과 죽음', '집과 집 세기, 두 집이면 삶, 옥집, 곧은 셋·굽은 셋의 급소 같은 사활 기초를 15걸음으로 배우고 세키를 맛봐요.'),
    (5, 'm5', '5마당 · 수상전과 끝내기', '활로 세기 경주인 수상전, 바깥 활로와 공배, 집을 늘리고 막는 끝내기와 선수를 15걸음으로 배우고 9줄 판 따먹기 바둑을 둬요.'),
    (6, 'm6', '6마당 · 9줄 판 대국', '귀 → 변 → 중앙 포석, 집 짓기, 계가와 덤, 대국 예절을 15걸음으로 배우고 인공지능과 9줄 대국, 19줄 판으로 넓혀 가요.'),
]
HOW = [
    '돌 하나가 한 걸음이에요. 1걸음부터 차례대로 배우면 좋고, 어느 돌이든 골라 들어갈 수 있어요.',
    '연습까지 마치면 돌 옆에 식물이 돋아요. 한 번에 많이 맞힐수록 여러 포기가 돋아요. 기록은 <b>이 기기</b>에만 남아요.',
    '틀리면 처음엔 실마리를, 두 번째엔 정답을 보여 주고 비슷한 문제를 하나 더 내요. 가만히 있으면 힌트가 저절로 나와요.',
    '힌트가 나오는 시간과 읽어 주기는 선생님 설정에서 바꿔요. 읽어 주는 목소리는 기기마다 달라요.',
    '확인 시험은 15문제이고 12문제 이상 맞히면 등급과 수료증(인쇄)을 받아요. 등급(새싹, 잎새, 꽃, 열매, 나무, 숲)은 이 학습관에서 정한 것이고 바둑 급수와는 달라요.',
    '주소 끝에 <code>#l5</code>를 붙이면 5걸음이 바로 열려요.',
]

PLAN = [
    ('1', '바둑판과 돌', '1~9걸음', '바둑판의 점·줄·화점, 귀·변·중앙, 흑 먼저 번갈아 두기', '실물 바둑판(또는 종이 바둑판)에 짝과 돌을 번갈아 놓아 보기'),
    ('2', '활로', '10~15걸음', '이어진 돌, 활로 세기, 단수', '짝 활로 퀴즈 — 한 사람이 돌을 놓고 다른 사람이 활로 수 말하기'),
    ('3', '따내기', '16~21걸음', '따내기, 단수 피하기(늘기), 여러 개 따내기', '짝과 단수·따내기 문제 내 주기'),
    ('4', '따먹기 바둑', '22~23걸음', '따먹기 바둑 규칙, 인공지능과 대국', '짝과 실물 따먹기 바둑(먼저 1개 → 3개 따내면 이김)'),
    ('5', '확인과 대회', '확인 시험', '확인 시험(15문제), 등급·수료증', '반 따먹기 대회 — 판 놀이 바둑 \'친구와 둘이\'로 해도 됨'),
    ('6', '2마당 둘 수 없는 곳', '2마당 1~4걸음', '착수 금지(자충), 따내면 놓을 수 있는 곳', '짝과 착수 금지 점 찾기 — 한 사람이 백돌로 둘러싸고 다른 사람이 놓을 수 있는지 말하기'),
    ('7', '2마당 패·잇기·호구', '2마당 5~13걸음', '패와 팻감, 잇기와 끊기, 호구, 따먹기 바둑(2점)', '실물 판에 패 모양을 놓고 팻감 쓰고 되따내기'),
    ('8', '3마당 잡는 기술 ①', '3마당 1~7걸음', '양단수, 축과 축머리, 장문', '실물 판에서 축 끝까지 몰아 보기, 축머리를 놓고 다시 해 보기'),
    ('9', '3마당 잡는 기술 ②', '3마당 8~15걸음', '환격, 촉촉수, 단수 방향, 9줄 따먹기 바둑(3점)', '짝과 잡는 기술 문제 내 주기'),
    ('10', '4마당 집', '4마당 1~9걸음', '집 세기, 두 집과 한 집, 옥집', '짝과 끝난 판의 집 세어 견주기'),
    ('11', '4마당 사활', '4마당 10~15걸음', '곧은 셋·굽은 셋의 급소, 넷은 살고 네모는 죽음, 세키 맛보기', '급소 차지하기 놀이(살리는 쪽·잡는 쪽 바꿔 가며)'),
    ('12', '5마당 수상전', '5마당 1~8걸음', '활로 세기 경주, 바깥 활로부터, 공배', '실물 판에서 수상전 메워 보기'),
    ('13', '5마당 끝내기', '5마당 9~15걸음', '공배와 집, 끝내기·선수, 9줄 따먹기 바둑(5점)', '짝과 끝내기 큰 곳 고르기'),
    ('14', '6마당 포석·계가', '6마당 1~10걸음', '귀 → 변 → 중앙, 집 짓기, 계가와 덤', '짝과 9줄 집 바둑 두고 함께 계가'),
    ('15', '6마당 대국', '6마당 11~15걸음', '대국 예절, 인공지능과 9줄 대국, 19줄 판 소개', '반 9줄 대회(반 대회 점수판)'),
]
PLAN_NOTE = [
    '시간은 40분 한 번을 어림한 것이에요. 학생마다 빠르기가 달라 먼저 마친 학생은 판 놀이 바둑에서 인공지능과 두게 해요.',
    '걸음 진도와 별은 학생 기기에만 저장돼요. 같은 기기를 여러 학생이 쓰면 선생님 설정의 기록 지우기를 써요.',
    '6~15차시는 2~6마당이에요. 마당마다 끝에 확인 시험을 보고 등급(잎새·꽃·열매·나무·숲)을 받아요. 학생 빠르기에 따라 마당 하나에 두세 번 걸릴 수 있어요.',
]


PRINT_NOTE = ['A4 세로로, 인쇄 창에서 <b>배율 100%(실제 크기)</b>·여백 없음(또는 최소)으로 고르세요. 판 한 칸 크기는 위에 적혀 있어요.',
              '돌은 판 한 칸보다 조금 작은 네모 안에 그렸어요. 점선을 따라 곧게 자르면 판의 점 위에 놓아도 이웃 돌과 겹치지 않아요.',
              '두꺼운 종이(도화지)에 인쇄하거나 바둑알·단추·병뚜껑으로 대신해도 돼요. 13줄 판은 돌이 많아 진짜 바둑알을 권해요.',
              '돌 개수는 한 판에서 넉넉히 쓰는 어림이에요(5줄 13개·7줄 25개·9줄 41개·13줄 85개씩).']
LEAGUE_NOTE = ['리그전은 조 안에서 모두와 한 번씩 둬요. 사람 수가 홀수인 조는 판마다 한 명이 쉬어요. 이김 2점 · 비김 1점 · 짐 0점.',
               '점수가 같으면 ① 둘만 같을 때는 둘이 둔 판의 결과 ② 따낸 돌 − 따인 돌 ③ 따낸 돌 수로 정해요(이 점수판에서 정한 순서). 따낸 돌은 적지 않아도 돼요.',
               '대진은 흑과 백을 번갈아 맡게 짰어요. 위(왼쪽)에 적힌 사람이 흑으로 먼저 둬요.',
               '조가 둘 이상이면 조 1등끼리 결승 토너먼트를 만들 수 있어요. 토너먼트에서 비기면 다시 둬요.',
               '기록은 이 기기의 브라우저에만 남아요. 다른 컴퓨터로 옮기려면 파일로 저장, 파일 불러오기를 쓰세요.']

def save(out, s, old):
    if kit.bare(old) == s: return False
    out.parent.mkdir(parents=True, exist_ok=True); out.write_text(s, encoding='utf-8'); return True

def build(no, fid, title, desc):
    out = OUT / f'{fid}.html'; old = rd(out) if out.exists() else ''
    gnav = ''.join(f'<a href="{f}.html"' + (' aria-current="page"' if f == fid else '') + f'>{n}마당</a>' for n, f, *_ in MADANG)
    pts = json.loads(rd(HERE / 'art3d/pts.json')); pts = {k: v for k, v in pts.items() if k.startswith(fid)}
    js = kit.icons('\n'.join(rd(HERE / f) for f in ['go.js', 'goboard.js', f'{fid}.js', 'learn.js']))
    page = kit.icons(rd(HERE / 'page.html')); how = '<ul>' + ''.join(f'<li>{x}</li>' for x in HOW) + '</ul>'
    css = kit.font(page + js + title + how + kit.FOOT, old) + '\n' + rd(ROOT / '_build/break/base.css') + '\n' + rd(HERE / 'room.css')
    js = 'window.GBIMG = ' + rd(HERE / 'art3d/board.json') + ';\nwindow.BDPTS = ' + json.dumps(pts, separators=(',', ':')) + ';\n' + js
    rep = {'TITLE': title, 'DESC': desc, 'NO': str(no), 'GNAV': gnav, 'HOW': how, 'JS': js.replace('</script', '<\\/script'), 'BASEJS': rd(ROOT / '_build/break/base.js'), 'CSS': css, 'FOOT': kit.FOOT, 'WATCH': kit.watch()}
    return save(out, re.sub(r'\{([A-Z]+)\}', lambda x: rep.get(x.group(1), x.group(0)), page), old)

# ---------- 선생님용 세 쪽 ----------
DESK = [('plan', '수업 계획'), ('print', '종이 바둑판'), ('league', '반 대회 점수판')]
def desk(fid, title, desc, body, js):
    out = OUT / f'{fid}.html'; old = rd(out) if out.exists() else ''
    top = ('<header class="bk-top"><a href="index.html">{i:back}<span class="bk-hide">바둑 학습관</span></a><i aria-hidden="true"></i><nav class="bk-gr" aria-label="선생님용">'
           + ''.join(f'<a href="{f}.html"' + (' aria-current="page"' if f == fid else '') + f'>{n}</a>' for f, n in DESK) + '</nav><span class="bk-sp"></span><a href="../../index.html" aria-label="홈으로">{i:home}</a></header>')
    h = kit.icons(top + f'<main class="dk dk-{fid}">{body}</main>'); js = kit.icons(js)
    css = kit.font(h + js + title + kit.FOOT, old) + '\n' + rd(ROOT / '_build/break/base.css') + '\n' + rd(HERE / 'desk.css').split(f'/*@{fid}*/')[0].split('/*@')[0] + rd(HERE / 'desk.css').split(f'/*@{fid}*/')[1].split('/*@')[0]
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{title} · 바둑 학습관 · 초등교사 홍지희</title>\n<meta name="description" content="{desc}">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{css}</style></head><body>\n{h}\n{kit.FOOT}\n' + (f'<script>{rd(ROOT / "_build/break/base.js")}\n{js.replace("</script", "<" + chr(92) + "/script")}</script>\n' if js else '') + f'<script>{kit.watch()}</script>\n</body></html>\n')
    return save(out, s, old)

def build_plan():
    G = {}
    for no, name, rng, learn, act in PLAN:
        m = re.match(r'(\d)마당', rng); k = int(m[1]) if m else 1; name = re.sub(r'^\d마당 ', '', name); rng = re.sub(r'^\d마당 ', '', rng); a = re.match(r'\d+', rng)
        G.setdefault(k, []).append((no, name, rng, f'm{k}.html#' + (f'l{a[0]}' if a else 'exam'), learn, act))
    body = '<div class="dk-hd"><h1>수업 계획</h1><p>40분 수업 열다섯 번으로 나누었어요. 걸음을 누르면 그 걸음이 바로 열려요.</p><button type="button" class="dk-tx" onclick="print()">{i:print}인쇄</button></div>'
    for k, L in G.items():
        body += (f'<section class="pl"><a class="pl-m" href="m{k}.html"><img src="img/g{k}.webp" alt=""><b>{k}마당</b><span>{MADANG[k - 1][2].split(" · ")[1]}</span></a><ol>'
                 + ''.join(f'<li><i>{n}</i><div class="pl-a"><h2>{nm}</h2><a href="{u}">{r}</a></div><p>{le}</p><p class="pl-t"><b>함께 하기</b>{ac}</p></li>' for n, nm, r, u, le, ac in L) + '</ol></section>')
    body += '<ul class="dk-note">' + ''.join(f'<li>{x}</li>' for x in PLAN_NOTE) + '</ul>'
    return desk('plan', '수업 계획', '바둑 학습관 여섯 마당을 40분 수업 열다섯 번으로 나눈 선생님용 수업 계획', body, '')

def opt(name, key, pairs, attr='k', on=None):
    return (f'<div class="dk-opt" role="group" aria-label="{name}"><span>{name}</span><div>' + ''.join(f'<button type="button" ' + (f'data-k="{key}"' if attr == 'k' else f'data-set="{key}"') + f' data-v="{v}"' + ('' if attr == 'k' else f' aria-pressed="{"true" if v == on else "false"}"' + (' class="lg-on"' if v == on else '')) + f'>{t}</button>' for v, t in pairs) + '</div></div>')

def build_print():
    body = ('<section class="pr-l"><h1>종이 바둑판</h1><p class="dk-sub">바둑판과 오려 쓰는 돌을 A4로 인쇄해요.</p>'
            + opt('판 크기', 'n', [(5, '5줄'), (7, '7줄'), (9, '9줄'), (13, '13줄')]) + opt('바둑판', 'boards', [(1, '1장'), (2, '2장'), (4, '4장'), (6, '6장'), (12, '12장')])
            + opt('좌표', 'coord', [(1, '보이기'), (0, '숨기기')]) + opt('돌', 'sets', [(1, '1벌'), (2, '2벌'), (3, '3벌')]) + opt('흑돌', 'black', [('fill', '검게'), ('gray', '회색'), ('line', '테두리만')])
            + '<p class="pr-i" id="bkInfo" aria-live="polite"></p><button type="button" class="dk-go" data-print="all">{i:print}모두 인쇄</button><div class="pr-b"><button type="button" class="dk-tx" data-print="board">바둑판만 인쇄</button><button type="button" class="dk-tx" data-print="stone">돌만 인쇄</button></div>'
            '<details class="dk-more"><summary>인쇄할 때 볼 것</summary><ul class="dk-note">' + ''.join(f'<li>{x}</li>' for x in PRINT_NOTE) + '</ul></details></section><div class="pr-r" id="bkPrev"></div>')
    s = desk('print', '종이 바둑판 인쇄', '5·7·9·13줄 바둑판과 오려 쓰는 흑돌·백돌을 A4로 인쇄하는 선생님용 쪽', body + '<div class="bkp-print" id="bkPrint" aria-hidden="true"></div>', rd(HERE / 'go.js') + '\n' + rd(HERE / 'print.js'))
    return s

def build_league():
    body = ('<section id="lgSetup" class="st" aria-label="새 대회 만들기"><div class="st-l"><label for="lgNames">참가하는 사람</label><p class="dk-sub">한 줄에 한 명씩, 40명까지 적어요.</p>'
            '<textarea id="lgNames" placeholder="김바둑&#10;이흑돌&#10;박백돌"></textarea><button type="button" class="dk-tx" id="lgClass">우리 반 교실 명단 가져오기</button></div>'
            '<div class="st-r"><h1>반 대회 점수판</h1><label class="st-t">대회 이름<input id="lgTitle" maxlength="30" placeholder="우리 반 바둑 대회"></label>'
            + opt('규칙', 'rule', [('5-1', '5줄, 1개 따내기'), ('7-3', '7줄, 3개'), ('9-5', '9줄, 5개'), ('9-0', '9줄, 집 세기')], 's', '7-3') + opt('방식', 'fmt', [('league', '리그전'), ('cup', '토너먼트')], 's', 'league')
            + '<div id="lgSizeRow">' + opt('한 조', 'size', [('3', '3명쯤'), ('4', '4명쯤'), ('5', '5명쯤'), ('6', '6명쯤')], 's', '4') + '</div>' + opt('대진', 'order', [('mix', '무작위로 섞기'), ('list', '적은 차례대로')], 's', 'mix')
            + '<p class="pr-i" id="lgCount" aria-live="polite"></p><button type="button" class="dk-go" id="lgStart">대진 만들기</button>'
            '<details class="dk-more"><summary>순위를 정하는 방법</summary><ul class="dk-note">' + ''.join(f'<li>{x}</li>' for x in LEAGUE_NOTE) + '</ul></details></div></section>'
            '<section id="lgBoard" class="lg-board" hidden aria-label="대회 점수판"><div class="lg-tools"><button type="button" data-act="big">크게 보기</button><button type="button" data-act="print">인쇄</button><button type="button" data-act="save">파일로 저장</button>'
            '<button type="button" data-act="load">파일 불러오기</button><button type="button" data-act="edit">새 대회 만들기</button><button type="button" data-act="reset">기록 지우기</button><input type="file" id="lgFile" accept=".json,application/json" hidden></div><div class="lg-out" aria-live="polite"></div></section>')
    return desk('league', '반 대회 점수판', '따먹기 바둑 반 대회의 조 나누기·대진·결과·순위와 토너먼트를 적는 선생님용 점수판', body, rd(HERE / 'league.js'))

def job(a): return build(*a) if isinstance(a, tuple) else {'plan': build_plan, 'print': build_print, 'league': build_league}[a]()

if __name__ == '__main__':
    only = [a for a in sys.argv[1:] if a != 'check']   # build.py m1 plan → 그 쪽만(점검은 건너뜀)
    if only:
        from concurrent.futures import ProcessPoolExecutor
        with ProcessPoolExecutor(4) as ex: print(sum(ex.map(job, [m for m in [*MADANG, 'plan', 'print', 'league'] if (m if isinstance(m, str) else m[1]) in only])), '쪽'); sys.exit(0)
    r = subprocess.run(['node', str(HERE / 'check.js')], capture_output=True, text=True)
    print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else '')
    if r.returncode: sys.exit('바둑 학습관 점검 실패\n' + (r.stdout + r.stderr)[-3000:])
    if sys.argv[1:] == ['check']: sys.exit(0)
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(3) as ex: n = sum(ex.map(job, [*MADANG, 'plan', 'print', 'league']))
    print(f'바둑 학습관 {n}쪽 다시 만듦 (모두 {len(MADANG) + 3}쪽)')
