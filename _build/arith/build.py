#!/usr/bin/env python3
"""공통 › 기초연산 페이지 만들기 (2026-10-05)

    python3 _build/arith/build.py      # common/arith/add.html … dec.html(영역 8개) + rank.html(급수 시험) + g1~g6.html(학년별, 학년 수학방 '기초연산' 메뉴). 먼저 node check.js로 점검합니다.

화면은 2026-12-26 재디자인 '모눈 공책과 숫자판' — 틀 shell.py(일일수학·일일학습도 함께 씀), 모양 page.css(문제 모양·인쇄) + pad.css(화면). 메뉴 index.html의 단계 지도는 menu.py.
단계와 문제 생성기는 skills.js(같은 단계·같은 번호면 언제나 같은 문제), 본문은 area.html·rank.html, 동작은 app.js.
목록 common/arith/index.html은 메뉴 페이지(손으로 고치고 apply_theme.py). 영역을 더하면 목록에도 카드를 더하세요.
고친 뒤 루트에서 python3 -B _build/logo/logo.py common/arith/*.html (자동 보완 run_all.py에도 들어 있음). 여러 번 실행해도 안전합니다.
"""
import re, sys, json, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]

AREAS = {   # skills.js의 AREAS와 같은 차례·색
    'add': ('add.html', '덧셈', '➕', '#E0567A', '10까지의 덧셈부터 받아올림이 여러 번 있는 네 자리 수 덧셈까지 13단계예요.'),
    'sub': ('sub.html', '뺄셈', '➖', '#2F74E0', '10까지의 뺄셈부터 받아내림이 여러 번 있는 네 자리 수 뺄셈까지 13단계예요.'),
    'mul': ('mul.html', '곱셈', '✖️', '#D9731A', '곱셈구구 2단~9단부터 (세 자리 수)×(두 자리 수)까지 15단계예요.'),
    'div': ('div.html', '나눗셈', '➗', '#3E9A3E', '곱셈구구로 몫 구하기부터 (세 자리 수)÷(두 자리 수)까지 11단계예요. 나머지는 「몫 … 나머지」로 써요.'),
    'mix': ('mix.html', '혼합 계산', '🧮', '#8A55D6', '덧셈·뺄셈·곱셈·나눗셈이 섞인 식을 계산 순서에 맞게 풀어요. ( ) 안 → 곱셈·나눗셈 → 덧셈·뺄셈, 같은 것끼리는 앞에서부터.'),
    'factor': ('factor.html', '약수와 배수', '🧩', '#1C8C7A', '약수·배수·공약수, 최대공약수와 최소공배수, 약분과 통분을 연습해요.'),
    'frac': ('frac.html', '분수', '🍕', '#C0503A', '똑같이 나누기·분수로 나타내기(그림)부터 진분수·가분수·대분수, 크기 비교, 분수의 덧셈·뺄셈·곱셈·나눗셈까지 32단계예요. 분수는 자연수 칸·분자 칸·분모 칸에 나누어 써요.'),
    'dec': ('dec.html', '소수', '🔢', '#2B6FB8', '소수의 크기 비교, 분수를 소수로, 소수의 덧셈·뺄셈·곱셈·나눗셈 16단계예요.'),
    'more': ('more.html', '단위·도형·자료 계산', '📐', '#8A6D1F', '단위 바꾸기, 큰 수의 크기 비교, 각도, 둘레와 넓이, 어림하기, 평균, 백분율, 부피와 겉넓이, 비례식, 원주와 원의 넓이를 글 문제로 연습해요. 13단계예요.'),
}
sys.path.insert(0, str(HERE)); import shell  # noqa: E402  화면 틀
rd = shell.rd

def page(fname, title, name, acc, pg, desc, back=('index.html', '기초연산'), more=''):
    tools = '' if 'rank' not in pg else shell.KPT + shell.pop('인쇄', [('exPrint', '시험지 인쇄'), ('exPrintKey', '정답 인쇄')]) + shell.pop('시험 도구', [('exKey', '정답 보기'), ('exReset', '처음부터')], 'help')
    body = rd(HERE / ('rank.html' if 'rank' in pg else 'area.html')).replace('<!--more-->', more)
    return shell.page(ROOT / 'common/arith' / fname, title=title, tail='기초연산', desc=desc, kind='rank' if 'rank' in pg else 'area', acc=acc, name=name, back=back, nav='영역 고르기' if 'grade' not in pg else '학년 고르기',
                      tools=tools, body=body, scripts=shell.scripts(pg))

if __name__ == '__main__':
    r = subprocess.run(['node', str(HERE / 'check.js')], capture_output=True, text=True)
    if r.returncode: print((r.stdout + r.stderr)[-2000:]); sys.exit('기초연산 문제 점검 실패')
    print(r.stdout.strip())
    shell.small([rd(__file__)])
    n = 0; made = []
    for k, (f, nm, ico, acc, intro) in AREAS.items(): n += page(f, nm, '기초연산', acc, {'area': k}, f'초등 기초연산 {nm}: 단계별 연습(바로 확인), 학습지 30장과 정답 인쇄')
    n += page('rank.html', '급수 시험', '기초연산', '#B4530B', {'rank': 1}, '초등 기초연산 급수 시험: 12급~1급, 급마다 20회, 채점과 시험지 인쇄')
    # 학년 쪽 g1~g6 — 학년 수학방 '기초연산'과 기초 학습 메뉴가 가리킴 (2026-10-11)
    sk = rd(HERE / 'skills.js'); LVS = re.findall(r"\{ id: (\d+), nm: '([^']+)', lv: '(\d)학년 수준 ([①②][^']*)'", sk)
    for g in range(1, 7):
        cnt = len(re.findall(rf"ar: '\w+', g: {g},", sk))
        more = '<p class="ap-more">' + ''.join(f'<a href="rank.html#lv{i}">{nm} 시험</a>' for i, nm, gg, k in LVS if int(gg) == g) + f'<a href="../../project/daily/g{g}.html">{g}학년 일일수학</a></p>'
        n += page(f'g{g}.html', f'{g}학년 기초연산', '기초연산', '#B4530B', {'grade': g}, f'초등 {g}학년 기초연산: 학년별 계산 {cnt}단계 연습(바로 확인), 학습지와 정답 인쇄, 급수 시험', more=more)
    print(f'기초연산 {n}개 페이지 다시 만듦 (모두 {len(AREAS) + 7}개)')
