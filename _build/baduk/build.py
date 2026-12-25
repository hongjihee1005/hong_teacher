#!/usr/bin/env python3
"""교육 프로그램 › 바둑 학습관 (2026-12-07)

    python3 _build/baduk/build.py          # special/baduk/m1.html … (마당마다 한 쪽) + plan.html(선생님용 수업 계획)
    python3 _build/baduk/build.py check    # 점검만(node check.js)

규칙 go.js(window.GO) · 바둑판 그리기 goboard.js(window.GB) · 학습 틀 learn.js(체스 학습관 learn.js를 바둑에 맞게 옮김) · 마당 내용 m1.js …
화면 틀 page.html, 모양 baduk.css + 체스 학습관 chess.css(cs- 화면 모양을 같이 씀) + 수학 교구실 page.css.
메뉴 special/baduk/index.html은 손으로 고치는 메뉴(apply_theme.py). 계획·현황은 PLAN.md. 고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py.
"""
import re, sys, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OG = ROOT / '_build' / 'origami'
MT = ROOT / '_build' / 'mathtools'
CHESS = ROOT / '_build' / 'chess'
OUT = ROOT / 'special' / 'baduk'
ACC = '#3F5E4A'

MADANG = [  # (번호, 파일, 제목, 설명) — 원본 파일이 있는 마당만 만듦
    (1, 'm1', '1마당 · 바둑판과 돌, 따내기', '바둑판의 점과 줄, 화점, 귀·변·중앙, 돌 놓는 약속, 활로·단수·따내기를 23걸음으로 차근차근 배우고, 인공지능과 따먹기 바둑을 둬요.'),
    (2, 'm2', '2마당 · 둘 수 없는 곳과 패', '착수 금지(자충), 따내면 놓을 수 있는 곳, 패와 팻감, 잇기와 끊기, 호구를 13걸음으로 배우고 패 규칙을 지키며 따먹기 바둑을 둬요.'),
    (3, 'm3', '3마당 · 돌을 잡는 기술', '양단수, 축과 축머리, 장문, 환격(먹여치기), 촉촉수, 단수 방향 고르기를 15걸음으로 배우고 9줄 판 따먹기 바둑을 둬요.'),
    (4, 'm4', '4마당 · 집과 삶과 죽음', '집과 집 세기, 두 집이면 삶, 옥집, 곧은 셋·굽은 셋의 급소 같은 사활 기초를 15걸음으로 배우고 세키를 맛봐요.'),
    (5, 'm5', '5마당 · 수상전과 끝내기', '활로 세기 경주인 수상전, 바깥 활로와 공배, 집을 늘리고 막는 끝내기와 선수를 15걸음으로 배우고 9줄 판 따먹기 바둑을 둬요.'),
    (6, 'm6', '6마당 · 9줄 판 대국', '귀 → 변 → 중앙 포석, 집 짓기, 계가와 덤, 대국 예절을 15걸음으로 배우고 인공지능과 9줄 대국, 19줄 판으로 넓혀 가요.'),
]
HOW = [
    '학생은 1걸음부터 차례대로 배우면 좋아요. 어느 걸음이든 골라 들어갈 수 있지만, 완료 표시(★)는 그 걸음의 연습까지 마쳐야 생겨요. 별과 진도는 <b>이 기기</b>에만 저장돼요(다른 기기와 나누지 않아요).',
    '작은 판(5·7줄)에서 규칙을 익히고 9줄 판으로 넓혀 가요. 19줄 정식 판은 소개만 해요.',
    '걸음마다 📖 설명 → 👀 예시(움직이는 보기) → 👆 따라 하기 → ✏️ 연습(할 때마다 새 문제) → ⭐ 마무리 차례예요. 연습을 한 번에 많이 맞힐수록 별이 많아요.',
    '틀리면 처음엔 실마리와 틀린 까닭을, 두 번째엔 정답을 보여 주고 비슷한 문제를 하나 더 내요.',
    '아무것도 누르지 않고 있으면 힌트가 저절로 나와요(쉬운 문제 10초씩, 한 수 생각 15초씩, 깊은 생각 20초씩). ⚙️ 선생님 설정에서 빠르게·느긋하게·끄기를 고를 수 있어요.',
    '🔊 읽어 주기는 브라우저의 한국어 음성이라 기기마다 목소리가 달라요.',
    '바둑 용어(활로·단수·따내기 …)는 처음 나올 때 쉬운 말로 풀어 줘요. 등급(새싹 → 잎새 → 꽃 → 열매 → 나무 → 숲)은 이 학습관에서 정한 것이고 바둑 급수와는 달라요.',
    '모든 걸음을 마치면 확인 시험(15문제, 힌트 없음)을 볼 수 있고, 12문제 이상 맞히면 등급과 수료증(인쇄)을 받아요. 따먹기 바둑은 시험에 넣지 않아요.',
    '주소 끝에 <code>#l5</code>처럼 붙이면 5걸음이 바로 열려요.',
]

# 선생님용 수업 계획(2026-12-07, 메뉴 '선생님용' 묶음 — 선생님 모드에서만 보임, apply_theme.py TONLY). 40분 수업 다섯 번 어림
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
    '걸음 진도와 별은 학생 기기에만 저장돼요. 같은 기기를 여러 학생이 쓰면 ⚙️ 설정의 기록 지우기를 써요.',
    '6~15차시는 2~6마당이에요. 마당마다 끝에 확인 시험을 보고 등급(잎새·꽃·열매·나무·숲)을 받아요. 학생 빠르기에 따라 마당 하나에 두세 번 걸릴 수 있어요.',
]

def build_plan():
    rd = lambda f: f.read_text(encoding='utf-8')
    rows = ''.join(f'<tr><th scope="row">{a}차시</th><td><b>{b}</b><br><small>{c}</small></td><td>{d}</td><td>{e}</td></tr>' for a, b, c, d, e in PLAN)
    body = ('<table class="bk-plan"><thead><tr><th scope="col">수업</th><th scope="col">학습관에서</th><th scope="col">배우는 것</th><th scope="col">함께 하는 활동</th></tr></thead>'
            f'<tbody>{rows}</tbody></table><ul class="bk-pnote">' + ''.join(f'<li>{x}</li>' for x in PLAN_NOTE) + '</ul>'
            '<p class="bk-plinks">' + ''.join(f'<a href="{f}.html">{"⚫⚪"[(k-1)%2]} {k}마당 열기</a> ' for k, f, *_ in MADANG) + '<a href="../../break/board/baduk.html">⚪ 판 놀이 바둑 열기</a></p>')
    css = rd(MT / 'page.css').replace('{ACC}', ACC).replace('{TOOLCSS}', PLAN_CSS)
    s = (rd(HERE / 'plan.html').replace('{CSS}', css).replace('{HEADSNIP}', rd(OG / 'head_snip.html'))
         .replace('{BODY}', body).replace('{FOOT}', rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '바둑판과 돌부터 차근차근, 혼자서도 배우는 바둑 학습관입니다.'))
         .replace('{HOMEFRAG}', rd(OG / 'home.html').replace('{HOME}', '../../index.html')))
    out = OUT / 'plan.html'
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda x: re.sub(r'<!--hj-c(?:theme|icons)-->.*?<!--/hj-c(?:theme|icons)-->', '', x, flags=re.S)
    if strip(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

def opt(k, pairs):
    return '<div class="bkp-opt" role="group"><span class="bkp-lb">' + k[0] + '</span>' + ''.join(f'<button type="button" data-k="{k[1]}" data-v="{v}">{t}</button>' for v, t in pairs) + '</div>'

def build_print():
    rd = lambda f: f.read_text(encoding='utf-8')
    body = ('<section class="bkp-ctl" aria-label="고르기">'
            + opt(('판 크기', 'n'), [(5, '5줄'), (7, '7줄'), (9, '9줄'), (13, '13줄')])
            + opt(('바둑판', 'boards'), [(1, '1장'), (2, '2장'), (4, '4장'), (6, '6장'), (12, '12장')])
            + opt(('좌표', 'coord'), [(1, '보이기'), (0, '숨기기')])
            + opt(('돌', 'sets'), [(1, '1벌'), (2, '2벌'), (3, '3벌')])
            + opt(('흑돌', 'black'), [('fill', '검게 칠함'), ('gray', '회색(잉크 아낌)'), ('line', '테두리만')])
            + '<p class="bkp-info" id="bkInfo" aria-live="polite"></p>'
            '<div class="bkp-btns"><button type="button" class="bkp-go" data-print="all">🖨️ 모두 인쇄</button>'
            '<button type="button" data-print="board">바둑판만</button><button type="button" data-print="stone">돌만</button></div></section>'
            '<ul class="bk-pnote">' + ''.join(f'<li>{x}</li>' for x in PRINT_NOTE) + '</ul>'
            '<div class="bkp-prev" id="bkPrev"></div>')
    css = rd(MT / 'page.css').replace('{ACC}', ACC).replace('{TOOLCSS}', PLAN_CSS + PRINT_CSS)
    rep = {'CSS': css, 'HEADSNIP': rd(OG / 'head_snip.html'), 'BODY': body,
           'FOOT': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '바둑판과 돌부터 차근차근, 혼자서도 배우는 바둑 학습관입니다.'),
           'HOMEFRAG': rd(OG / 'home.html').replace('{HOME}', '../../index.html'),
           'JS': (rd(HERE / 'go.js') + '\n' + rd(HERE / 'print.js')).replace('</script', '<\\/script')}
    s = re.sub(r'\{([A-Z]+)\}', lambda m: rep.get(m.group(1), m.group(0)), rd(HERE / 'print.html'))
    out = OUT / 'print.html'
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda x: re.sub(r'<!--hj-c(?:theme|icons)-->.*?<!--/hj-c(?:theme|icons)-->', '', x, flags=re.S)
    if strip(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

def lopt(k, label, pairs, on):
    return ('<div class="bkp-opt" role="group" aria-label="' + label + '"><span class="bkp-lb">' + label + '</span>'
            + ''.join(f'<button type="button" data-set="{k}" data-v="{v}"' + (' class="lg-on" aria-pressed="true"' if v == on else ' aria-pressed="false"') + f'>{t}</button>' for v, t in pairs) + '</div>')

def build_league():
    rd = lambda f: f.read_text(encoding='utf-8')
    body = ('<section id="lgSetup" class="bkp-ctl lg-setup" aria-label="새 대회 만들기"><h2>새 대회 만들기</h2>'
            '<label class="lg-lab">대회 이름 <input id="lgTitle" maxlength="30" placeholder="우리 반 바둑 대회"></label>'
            + lopt('rule', '규칙', [('5-1', '5줄 · 1개 따내기'), ('7-3', '7줄 · 3개'), ('9-5', '9줄 · 5개'), ('9-0', '9줄 바둑(집 세기)')], '7-3')
            + lopt('fmt', '방식', [('league', '리그전(조마다 모두와 한 번씩)'), ('cup', '토너먼트(지면 끝)')], 'league')
            + '<div id="lgSizeRow">' + lopt('size', '한 조', [('3', '3명쯤'), ('4', '4명쯤'), ('5', '5명쯤'), ('6', '6명쯤')], '4') + '</div>'
            + lopt('order', '조·대진', [('mix', '무작위로 섞기'), ('list', '적은 차례대로')], 'mix')
            + '<label class="lg-lab" for="lgNames">참가하는 사람 <small>한 줄에 한 명(쉼표도 돼요), 40명까지</small></label>'
            '<textarea id="lgNames" rows="8" placeholder="김바둑&#10;이흑돌&#10;박백돌"></textarea>'
            '<p class="bkp-info" id="lgCount" aria-live="polite"></p>'
            '<div class="bkp-btns"><button type="button" id="lgClass">🍎 우리 반 교실 명단 가져오기</button>'
            '<button type="button" class="bkp-go" id="lgStart">🏆 대진 만들기</button></div>'
            '<ul class="bk-pnote">' + ''.join(f'<li>{x}</li>' for x in LEAGUE_NOTE) + '</ul></section>'
            '<section id="lgBoard" class="lg-board" hidden aria-label="대회 점수판">'
            '<div class="bkp-btns lg-tools"><button type="button" data-act="big">🔍 크게 보기</button><button type="button" data-act="print">🖨️ 대진표·순위 인쇄</button>'
            '<button type="button" data-act="save">💾 파일로 저장</button><button type="button" data-act="load">📂 파일 불러오기</button>'
            '<button type="button" data-act="edit">✏️ 새 대회 만들기</button><button type="button" data-act="reset">🗑️ 기록 지우기</button>'
            '<input type="file" id="lgFile" accept=".json,application/json" hidden></div>'
            '<div class="lg-out" aria-live="polite"></div></section>')
    css = rd(MT / 'page.css').replace('{ACC}', ACC).replace('{TOOLCSS}', PLAN_CSS + PRINT_CSS.split('.bkp-print{display:none}')[0] + LEAGUE_CSS)
    rep = {'CSS': css, 'HEADSNIP': rd(OG / 'head_snip.html'), 'BODY': body,
           'FOOT': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '바둑판과 돌부터 차근차근, 혼자서도 배우는 바둑 학습관입니다.'),
           'HOMEFRAG': rd(OG / 'home.html').replace('{HOME}', '../../index.html'),
           'JS': rd(HERE / 'league.js').replace('</script', '<\\/script')}
    s = re.sub(r'\{([A-Z]+)\}', lambda m: rep.get(m.group(1), m.group(0)), rd(HERE / 'league.html'))
    out = OUT / 'league.html'
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda x: re.sub(r'<!--hj-c(?:theme|icons)-->.*?<!--/hj-c(?:theme|icons)-->', '', x, flags=re.S)
    if strip(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

LEAGUE_NOTE = ['리그전은 조 안에서 모두와 한 번씩 둬요. 사람 수가 홀수인 조는 판마다 한 명이 쉬어요. 이김 2점 · 비김 1점 · 짐 0점.',
               '점수가 같으면 ① 둘만 같을 때는 둘이 둔 판의 결과 ② 따낸 돌 − 따인 돌 ③ 따낸 돌 수로 정해요(이 점수판에서 정한 순서). 따낸 돌은 적지 않아도 돼요.',
               '대진은 흑과 백을 번갈아 맡게 짰어요. 위(왼쪽)에 적힌 사람이 흑으로 먼저 둬요.',
               '조가 둘 이상이면 조 1등끼리 결승 토너먼트를 만들 수 있어요. 토너먼트에서 비기면 다시 둬요.',
               '기록은 이 기기의 브라우저에만 남아요. 다른 컴퓨터로 옮기려면 💾 파일로 저장 → 📂 파일 불러오기를 쓰세요.']

LEAGUE_CSS = """.lg-setup h2{margin:0;font-size:clamp(18px,1.6vw,21px)}
.lg-lab{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-weight:700}
.lg-lab small{font-weight:400;color:var(--soft)}
.lg-lab input,#lgNames{font:inherit;border:1.5px solid var(--line);border-radius:10px;padding:8px 10px;background:var(--paper);color:inherit}
.lg-lab input{flex:1;min-width:12em}
#lgNames{width:100%;box-sizing:border-box;resize:vertical}
.bkp-opt button.lg-on{background:var(--acc);border-color:var(--acc);color:#fff}
.lg-tools{margin:8px 0}
.lg-tools button{border:1.5px solid var(--line);background:var(--paper);color:inherit;border-radius:999px;padding:6px 14px;font:inherit;cursor:pointer}
.lg-head h2{margin:10px 0 2px;font-size:clamp(20px,2vw,26px)}
.lg-head p,.lg-prog{margin:0 0 8px;color:var(--soft)}
.lg-groups{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,460px),1fr));gap:14px}
.lg-group,.lg-cup{border:1.5px solid var(--line);border-radius:14px;padding:10px 12px;background:var(--paper)}
.lg-group h3,.lg-cup h3{margin:2px 0 8px;font-size:clamp(17px,1.5vw,20px)}
.lg-tab{width:100%;border-collapse:collapse;margin-bottom:8px}
.lg-tab th,.lg-tab td{border-bottom:1px solid var(--line);padding:5px 4px;text-align:center}
.lg-tab tbody th{text-align:left;font-weight:700}
.lg-tab small{color:var(--soft)}
.lg-tab .lg-pt{font-weight:800}
.lg-tab tr.lg-top{background:color-mix(in srgb,var(--acc) 14%,transparent)}
.lg-round h4{margin:10px 0 4px;font-size:1em;color:var(--soft)}
.lg-match{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:4px 8px;padding:6px 0;border-top:1px dashed var(--line)}
.lg-pl{display:flex;align-items:center;gap:6px;font-weight:700;min-width:0;overflow-wrap:anywhere}
.lg-w{justify-content:flex-end;text-align:right;flex-direction:row-reverse}
.lg-pl i{flex:none;width:.95em;height:.95em;border-radius:50%;border:1.5px solid #222}
.lg-b i{background:#222}.lg-w i{background:#fff}
.lg-rs{display:flex;gap:3px}
.lg-rs button,.lg-cp{border:1.5px solid var(--line);background:var(--paper);color:inherit;border-radius:8px;padding:4px 8px;font:inherit;font-size:.9em;cursor:pointer}
.lg-rs button.lg-on{background:var(--acc);border-color:var(--acc);color:#fff}
.lg-cap{grid-column:1/-1;font-size:.88em;color:var(--soft);text-align:center}
.lg-cap input{width:3.4em;font:inherit;border:1px solid var(--line);border-radius:6px;padding:2px 4px;text-align:center;background:var(--paper);color:inherit}
.lg-done .lg-pl{opacity:.95}
.lg-rest{margin:4px 0 0;font-size:.9em;color:var(--soft)}
.lg-final{margin:14px 0;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.lg-final button{border:1.5px solid var(--acc);background:var(--acc);color:#fff;border-radius:999px;padding:8px 16px;font:inherit;font-weight:700;cursor:pointer}
.lg-final small{color:var(--soft)}
.lg-cup{margin-top:14px}
.lg-note{margin:0 0 8px;color:var(--soft)}
.lg-bracket{display:flex;gap:14px;overflow-x:auto;padding-bottom:6px}
.lg-col{display:flex;flex-direction:column;gap:8px;min-width:150px}
.lg-cms{flex:1;display:flex;flex-direction:column;justify-content:space-around;gap:10px}
.lg-col h4{margin:0;text-align:center;color:var(--soft)}
.lg-cm{display:flex;flex-direction:column;gap:3px;border:1px solid var(--line);border-radius:10px;padding:5px}
.lg-cm.lg-empty{visibility:hidden}
.lg-cp{text-align:left;display:block;width:100%;box-sizing:border-box}
.lg-cp.lg-on{background:var(--acc);border-color:var(--acc);color:#fff;font-weight:700}
.lg-cp.lg-lose{opacity:.5;text-decoration:line-through}
.lg-cp.lg-tbd,.lg-cp.lg-bye{cursor:default;color:var(--soft);border-style:dashed}
.lg-cp:disabled{cursor:default}
.lg-win{font-weight:800;font-size:1.15em;padding:6px}
body.lg-big .tl-gnav,body.lg-big .tl-head,body.lg-big .creditbar,body.lg-big #hj-home{display:none!important}
body.lg-big main{max-width:none!important}
body.lg-big .lg-out{font-size:clamp(18px,1.6vw,30px)}
body.lg-big .lg-groups{grid-template-columns:repeat(auto-fill,minmax(min(100%,560px),1fr))}
@media (max-width:520px){.lg-rs button{padding:4px 5px}.lg-match{grid-template-columns:1fr}.lg-w{justify-content:flex-start;flex-direction:row;text-align:left}.lg-rs{justify-content:center}}
@media print{body>*:not(main),.tl-gnav,.tl-head,.creditbar,.lg-tools,.lg-final,#lgSetup,#hj-home{display:none!important}
@page{size:A4;margin:12mm}
.lg-out{font-size:10.5pt;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.lg-groups{display:block}
.lg-group,.lg-cup{border-color:#888;margin-bottom:5mm;padding:2mm 3mm}
.lg-tab{break-inside:avoid}
.lg-round{break-inside:avoid}
.lg-match{grid-template-columns:1fr auto 1fr auto;padding:2px 0}
.lg-cap{grid-column:auto}
.lg-cap input{border:none;border-bottom:1px solid #888;border-radius:0;width:2.4em}
.lg-rs button{padding:1px 5px;color:#999;background:#fff}
.lg-rs button.lg-on{color:#000;background:#fff;border:2px solid #000;font-weight:800}
.lg-cp.lg-on{color:#000;background:#fff;border:2px solid #000}
.lg-cup{break-inside:avoid}
.lg-bracket{overflow:visible}}
"""

PRINT_NOTE = ['A4 세로로, 인쇄 창에서 <b>배율 100%(실제 크기)</b>·여백 없음(또는 최소)으로 고르세요. 판 한 칸 크기는 위에 적혀 있어요.',
              '돌은 판 한 칸보다 조금 작은 네모 안에 그렸어요. 점선을 따라 곧게 자르면 판의 점 위에 놓아도 이웃 돌과 겹치지 않아요.',
              '두꺼운 종이(도화지)에 인쇄하거나 바둑알·단추·병뚜껑으로 대신해도 돼요. 13줄 판은 돌이 많아 진짜 바둑알을 권해요.',
              '돌 개수는 한 판에서 넉넉히 쓰는 어림이에요(5줄 13개·7줄 25개·9줄 41개·13줄 85개씩).']

PRINT_CSS = """.bkp-ctl{border:1.5px solid var(--line);border-radius:14px;padding:12px 14px;margin:8px 0 12px;display:grid;gap:8px}
.bkp-opt{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.bkp-lb{min-width:5.5em;font-weight:700}
.bkp-opt button,.bkp-btns button{border:1.5px solid var(--line);background:var(--paper);color:inherit;border-radius:999px;padding:6px 14px;font:inherit;cursor:pointer}
.bkp-opt button.bkp-on{background:var(--acc);border-color:var(--acc);color:#fff}
.bkp-btns{display:flex;flex-wrap:wrap;gap:8px}
.bkp-btns .bkp-go{background:var(--acc);border-color:var(--acc);color:#fff;font-weight:700}
.bkp-info{margin:0;color:var(--soft)}
.bkp-grp h3{margin:14px 0 6px;font-size:clamp(16px,1.4vw,18px)}
.bkp-row{display:flex;flex-wrap:wrap;gap:12px}
.bkp-row .bkp-page{width:min(230px,44vw);height:auto;border:1px solid var(--line);box-shadow:0 2px 6px rgba(0,0,0,.12);background:#fff}
.bkp-print{display:none}
@media print{
 @page{size:A4;margin:0}
 body>*:not(.bkp-print){display:none!important}
 .bkp-print{display:block!important}
 .bkp-print .bkp-page{display:block;width:210mm;height:296.5mm;break-after:page;page-break-after:always}
 .bkp-print .bkp-page:last-child{break-after:auto;page-break-after:auto}
 html,body{margin:0!important;padding:0!important;background:#fff!important}
}
"""

PLAN_CSS = """.bk-plan{width:100%;border-collapse:collapse;margin:8px 0 18px;font-size:clamp(16px,1.4vw,18px)}
.bk-plan th,.bk-plan td{border:1px solid var(--line);padding:10px 12px;text-align:left;vertical-align:top;word-break:keep-all}
.bk-plan thead th{background:color-mix(in srgb,var(--acc) 14%,var(--paper))}
.bk-plan tbody th{white-space:nowrap}
.bk-plan small{color:var(--soft)}
@media screen and (max-width:640px){.bk-plan,.bk-plan tbody,.bk-plan tr,.bk-plan :is(td,tbody th){display:block}.bk-plan thead{display:none}.bk-plan tr{border:1px solid var(--line);border-radius:10px;padding:8px 14px;margin:0 0 12px}.bk-plan :is(td,tbody th){border:0;padding:4px 0}}
.bk-pnote{color:var(--soft);font-size:clamp(15px,1.3vw,17px);line-height:1.7}
.bk-plinks{display:flex;flex-wrap:wrap;gap:10px}
.bk-plinks a{border:1.5px solid var(--line);border-radius:999px;padding:6px 14px;text-decoration:none;color:inherit}
@media print{.bk-plinks{display:none}}
"""

def build(no, fid, title, desc):
    rd = lambda f: f.read_text(encoding='utf-8')
    gnav = '<a href="index.html">⚫ 바둑 학습관</a>' + ''.join(f'<a href="{f}.html"' + (' aria-current="page"' if f == fid else '') + f'>{n}마당</a>' for n, f, *_ in MADANG)
    js = '\n'.join(rd(HERE / f) for f in ['go.js', 'goboard.js', f'{fid}.js', 'learn.js'])
    rep = {'TITLE': title, 'DESC': desc, 'GNAV': gnav, 'HOW': '<ul>' + ''.join(f'<li>{x}</li>' for x in HOW) + '</ul>',
           'JS': js.replace('</script', '<\\/script'),
           'CSS': rd(MT / 'page.css').replace('{ACC}', ACC).replace('{TOOLCSS}', rd(CHESS / 'chess.css') + '\n' + rd(HERE / 'baduk.css')), 'HEADSNIP': rd(OG / 'head_snip.html'),
           'FOOT': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '바둑판과 돌부터 차근차근, 혼자서도 배우는 바둑 학습관입니다.'),
           'HOMEFRAG': rd(OG / 'home.html').replace('{HOME}', '../../index.html')}
    s = re.sub(r'\{([A-Z]+)\}', lambda m: rep.get(m.group(1), m.group(0)), rd(HERE / 'page.html'))
    out = OUT / f'{fid}.html'; out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda x: re.sub(r'<!--hj-c(?:theme|icons)-->.*?<!--/hj-c(?:theme|icons)-->', '', x, flags=re.S)
    if strip(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    r = subprocess.run(['node', str(HERE / 'check.js')], capture_output=True, text=True)
    print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else '')
    if r.returncode: sys.exit('바둑 학습관 점검 실패\n' + (r.stdout + r.stderr)[-3000:])
    if sys.argv[1:] == ['check']: sys.exit(0)
    n = sum(build(*m) for m in MADANG) + build_plan() + build_print() + build_league()
    print(f'바둑 학습관 {n}쪽 다시 만듦 (모두 {len(MADANG) + 1}쪽)')
