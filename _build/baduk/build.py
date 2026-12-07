#!/usr/bin/env python3
"""교육 프로그램 › 바둑 학습관 (2026-12-07)

    python3 _build/baduk/build.py          # special/baduk/m1.html … (마당마다 한 쪽)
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
    (1, 'm1', '1마당 · 바둑판과 돌, 따내기', '바둑판의 점과 줄, 화점, 귀·변·중앙, 돌 놓는 약속, 활로·단수·따내기를 23차시로 차근차근 배우고, 인공지능과 따먹기 바둑을 둬요.'),
]
HOW = [
    '학생은 1차시부터 차례대로 배우면 좋아요. 어느 차시든 골라 들어갈 수 있지만, 완료 표시(★)는 그 차시의 연습까지 마쳐야 생겨요. 별과 진도는 <b>이 기기</b>에만 저장돼요(다른 기기와 나누지 않아요).',
    '작은 판(5·7줄)에서 규칙을 익히고 9줄 판으로 넓혀 가요. 19줄 정식 판은 소개만 해요.',
    '차시마다 📖 설명 → 👀 예시(움직이는 보기) → 👆 따라 하기 → ✏️ 연습(할 때마다 새 문제) → ⭐ 마무리 차례예요. 연습을 한 번에 많이 맞힐수록 별이 많아요.',
    '틀리면 처음엔 실마리와 틀린 까닭을, 두 번째엔 정답을 보여 주고 비슷한 문제를 하나 더 내요.',
    '아무것도 누르지 않고 있으면 힌트가 저절로 나와요(쉬운 문제 10초씩, 한 수 생각 15초씩, 깊은 생각 20초씩). ⚙️ 선생님 설정에서 빠르게·느긋하게·끄기를 고를 수 있어요.',
    '🔊 읽어 주기는 브라우저의 한국어 음성이라 기기마다 목소리가 달라요.',
    '바둑 용어(활로·단수·따내기 …)는 처음 나올 때 쉬운 말로 풀어 줘요. 등급(새싹 → 잎새 → 꽃 → 열매 → 나무 → 숲)은 이 학습관에서 정한 것이고 바둑 급수와는 달라요.',
    '모든 차시를 마치면 확인 시험(15문제, 힌트 없음)을 볼 수 있고, 12문제 이상 맞히면 등급과 수료증(인쇄)을 받아요. 따먹기 바둑은 시험에 넣지 않아요.',
    '주소 끝에 <code>#l5</code>처럼 붙이면 5차시가 바로 열려요.',
]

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
    n = sum(build(*m) for m in MADANG)
    print(f'바둑 학습관 {n}쪽 다시 만듦 (모두 {len(MADANG)}쪽)')
