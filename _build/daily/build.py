#!/usr/bin/env python3
"""기타 › 수학게임 › 일일수학 페이지 만들기 (2026-10-07)

    python3 _build/daily/build.py     # project/daily/g1.html ~ g6.html

기초연산(_build/arith/)의 문제 생성기 skills.js(daily(학년, 날짜)), 화면 app.js(dailyPage)·page.css·pad.css·shell.py, 본문 daily.html을 그대로 씁니다.
메뉴 project/daily/index.html은 손으로 고치는 메뉴(apply_theme.py). 고친 뒤 루트에서 python3 -B _build/logo/logo.py project/daily/g*.html
"""
import sys, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
AR = ROOT / '_build' / 'arith'
OUT = ROOT / 'project' / 'daily'

sys.path.insert(0, str(AR)); import shell  # noqa: E402  기초연산과 같은 화면 틀

def page(g):
    tools = shell.KPT + shell.pop('인쇄', [('dyPrint', '오늘 학습지'), ('dyPrintKey', '오늘 정답'), ('dyWeek', '이번 주 학습지(월~금)'), ('dyWeekKey', '이번 주 정답')])
    return shell.page(OUT / f'g{g}.html', title=f'{g}학년 일일수학', tail='일일수학', desc=f'초등 {g}학년 일일수학: 날마다 계산 10문제, 채점·도장 달력·학습지 인쇄', kind='daily', acc='#C2500C', name='일일수학',
                      back=('../../common/index.html', '기초 학습'), nav='학년 고르기', tools=tools, body=shell.rd(AR / 'daily.html'), scripts=shell.scripts({'daily': g}))

if __name__ == '__main__':
    r = subprocess.run(['node', str(AR / 'check.js')], capture_output=True, text=True)
    if r.returncode: print((r.stdout + r.stderr)[-2000:]); sys.exit('일일수학(기초연산) 문제 점검 실패')
    shell.small([shell.rd(__file__)])
    n = sum(page(g) for g in range(1, 7))
    print(f'일일수학 {n}쪽 다시 만듦 (모두 6쪽)')
