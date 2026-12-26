#!/usr/bin/env python3
"""특색교육 › 체스 학습관 (2026-10-11)

    python3 _build/chess/build.py          # special/chess/m1.html … (마당마다 한 쪽)
    python3 _build/chess/build.py check    # 점검만(node check.js)

규칙 rules.js(window.CH, perft 점검) · 말 그림 pieces.js · 판 그리기 board.js · 학습 틀 learn.js · 마당 내용 m1.js …
화면 틀 page.html, 모양 room.css(2026-12-26 재디자인 — 옛 chess.css는 바둑 학습관만 씀). 메뉴 special/chess/index.html의 말 여섯 그림판은 menu.py.
계획·현황은 PLAN.md. 고친 뒤 루트에서 python3 _build/logo/logo.py special/chess/m*.html.
"""
import json, re, sys, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / 'special' / 'chess'

MADANG = [  # (번호, 파일, 제목, 설명) — 원본 파일이 있는 마당만 만듦
    (1, 'm1', '1마당 · 체스판과 체스말', '체스판의 칸과 줄, 칸 이름, 여섯 가지 체스말의 이름과 모양, 처음 배치를 23차시로 차근차근 배워요.'),
    (2, 'm2', '2마당 · 말이 움직이는 법', '룩·비숍·퀸·킹·나이트·폰이 움직이는 길과 막히는 곳을 34차시로 배우고, 별 모으기와 폰 전쟁으로 연습해요.'),
    (3, 'm3', '3마당 · 잡기와 지키기', '말로 상대 말을 잡는 법, 공격과 지킴, 말의 값과 교환, 위험한 말 구하기를 29차시로 배우고, 인공지능과 작은 대결을 해요.'),
    (4, 'm4', '4마당 · 체크와 체크메이트', '체크와 체크 벗어나기, 체크메이트와 스테일메이트, 캐슬링·프로모션·앙파상, 기본 메이트를 40차시로 배우고, 인공지능과 첫 정식 대국을 해요.'),
    (5, 'm5', '5마당 · 전술', '포크·핀·스큐어·디스커버드 공격·더블 체크·지키는 말 없애기·유인·과부하·백랭크·스머더드 메이트, 2수 메이트를 22차시로 풀고, 인공지능 4~6단계와 대국해요.'),
    (6, 'm6', '6마당 · 경기 운영', '기보 읽고 쓰기, 오프닝 원칙과 이름난 오프닝, 중반 계획, 엔드게임(정사각형 규칙·오포지션·패스트 폰), 비기는 규칙, 대국 예절을 27차시로 배우고, 인공지능 7~10단계와 대국해요.'),
]
HOW = [
    '한 칸이 한 차시예요. 1차시부터 차례대로 배우면 좋고, 어느 칸이든 골라 들어갈 수 있어요. 별은 그 차시의 연습까지 마쳐야 생기고 <b>이 기기</b>에만 저장돼요.',
    '차시마다 설명, 예시, 따라 하기, 연습, 마무리 차례예요. 연습 문제는 할 때마다 새로 나오고, 한 번에 많이 맞힐수록 별이 많아요.',
    '틀리면 처음엔 실마리를, 두 번째엔 정답을 보여 주고 비슷한 문제를 하나 더 내요. 가만히 있으면 힌트가 저절로 나와요.',
    '힌트가 나오는 시간과 읽어 주기는 선생님 설정에서 바꿔요. 읽어 주는 목소리는 기기마다 달라요.',
    '확인 시험을 통과하면 등급과 수료증(인쇄)을 받아요.',
    '주소 끝에 <code>#l5</code>를 붙이면 5차시가 바로 열려요.',
]

sys.path.insert(0, str(ROOT / '_build' / 'break'))
import kit   # 위 막대·글꼴·꼬리말·'학생 부르기'는 쉬는 시간 공통 틀을 함께 씀(공통 덮개는 입히지 않음)
kit.P.update(snd='<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>', mute='<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/>',
             tv='<rect x="3" y="4.500" width="18" height="12" rx="2"/><path d="M8 20h8M12 16.500V20"/>', gear='<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
             warn='<path d="M12 4L21 19.500H3zM12 10v4.500M12 17v.1"/>', no='<path d="M6 6l12 12M18 6L6 18"/>', ok='<circle cx="12" cy="12" r="7.500"/>')
EMO = {'⚠️': '{i:warn}', '⚠': '{i:warn}', '❌': '{i:no}', '⭕': '{i:ok}', '🔄 ': '{i:reset}', '🤖 ': '', '💡 ': '', ' 🎉': '', '🎉 ': '', '🎉': '', '👑 ': '', '👑': ''}

def build(no, fid, title, desc):
    rd = lambda f: f.read_text(encoding='utf-8'); out = OUT / f'{fid}.html'; old = out.read_text(encoding='utf-8') if out.exists() else ''
    gnav = ''.join(f'<a href="{f}.html"' + (' aria-current="page"' if f == fid else '') + f'>{n}마당</a>' for n, f, *_ in MADANG)
    m = rd(HERE / f'{fid}.js')
    for a, c in EMO.items(): m = m.replace(a, c)
    raw = lambda f: rd(HERE / f)
    js = '\n'.join([raw(f) for f in ['rules.js', 'pieces.js', 'board.js'] + (['ai.js'] if no >= 4 else []) + ([f'{fid}_data.js'] if (HERE / f'{fid}_data.js').exists() else [])] + [kit.icons(m), kit.icons(raw('learn.js'))])  # ai.js: 정식 대국 인공지능(4마당부터)
    if no >= 4:  # 정식 대국 인공지능을 웹 워커에서 돌릴 수 있게 규칙·인공지능 원본을 글로 넣음(learn.js의 aiWorker)
        js = 'window.CS_AI_SRC = ' + json.dumps(rd(HERE / 'rules.js') + '\n' + rd(HERE / 'ai.js'), ensure_ascii=False) + ';\n' + js
    page = kit.icons(rd(HERE / 'page.html')); how = '<ul>' + ''.join(f'<li>{x}</li>' for x in HOW) + '</ul>'
    css = kit.font(page + js + title + how + kit.FOOT, old) + '\n' + rd(ROOT / '_build/break/base.css') + '\n' + rd(HERE / 'room.css')
    rep = {'TITLE': title, 'DESC': desc, 'GNAV': gnav, 'FID': fid, 'HOW': how, 'JS': js.replace('</script', '<\\/script'), 'BASEJS': rd(ROOT / '_build/break/base.js'), 'CSS': css, 'FOOT': kit.FOOT, 'WATCH': kit.watch()}
    s = re.sub(r'\{([A-Z]+)\}', lambda x: rep.get(x.group(1), x.group(0)), page)
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    r = subprocess.run(['node', str(HERE / 'check.js')], capture_output=True, text=True)
    print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else '')
    if r.returncode: sys.exit('체스 학습관 점검 실패\n' + (r.stdout + r.stderr)[-3000:])
    if sys.argv[1:] == ['check']: sys.exit(0)
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(3) as ex: n = sum(ex.map(build, *zip(*MADANG)))   # 글꼴 자르기가 쪽마다 십몇 초
    print(f'체스 학습관 {n}쪽 다시 만듦 (모두 {len(MADANG)}쪽)')
