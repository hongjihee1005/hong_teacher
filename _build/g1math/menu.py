#!/usr/bin/env python3
"""1·2학년 수학 목록 gradeN/math/sem1·sem2/index.html — 4학년 목록 쪽의 껍데기에 단원만 바꿔 넣고 apply_theme. 단원은 build.py의 UN과 u<단원>.js에서 읽음. python3 -B _build/g1math/menu.py"""
import re, json, subprocess, pathlib, sys
H = pathlib.Path(__file__).resolve().parent; ROOT = H.parents[1]; AR = sys.argv[1:]; sys.argv = ['x', 'none']
UN = eval(re.search(r'^UN = (\[.*?\])$', (H / 'build.py').read_text(encoding='utf-8'), re.M | re.S)[1])
DE = {'u1': '물건을 세고 읽고 따라 써요', 'u2': '상자·둥근기둥·공 모양을 모으고 굴리고 쌓아요', 'u3': '모으고 가르고, 오리 이야기를 식으로 나타내요', 'u4': '길이·높이·무게·넓이·담는 양을 견주어요', 'u5': '10개씩 묶어 50까지 세고 견주어요',
      'v1': '100까지 세고, 짝수와 홀수를 알아봐요', 'v2': '세 수를 셈하고 10을 만들어 더하고 빼요', 'v3': '네모·세모·동그라미로 꾸미고, 시계를 읽어요', 'v4': '10을 넘는 덧셈과 뺄셈을 10칸 상자로 해요', 'v5': '되풀이되는 규칙을 찾고 내 규칙을 만들어요', 'v6': '두 자리 수를 묶음과 낱개로 더하고 빼요',
      'p1': '100, 10, 1 모형으로 세 자리 수를 세고 견주어요', 'p2': '변과 꼭짓점을 찾고, 칠교와 쌓기나무로 만들어요', 'p3': '묶음을 만들고 풀며 두 자리 수를 셈해요', 'p4': '자를 대어 재고, 눈으로 어림해요', 'p5': '분명한 기준으로 나누고 세어 표에 적어요', 'p6': '묶어 세고 몇 배를 곱셈식으로 나타내요',
      'q1': '천부터 일까지 놓아 네 자리 수를 세고 견주어요', 'q2': '접시를 하나씩 더하며 2단부터 9단까지 익혀요', 'q3': '1미터를 알고, 길이를 재고 더하고 빼요', 'q4': '몇 시 몇 분을 읽고, 걸린 시간과 달력을 알아봐요', 'q5': '자료를 표와 그래프로 나타내고 읽어요', 'q6': '무늬, 쌓은 모양, 덧셈표와 곱셈표에서 규칙을 찾아요'}
# 차근차근 시각과 시간(2026-12-29, grade4/math/time/): 1-2 3단원·2-2 4단원에 '함께 보기' 카드
STEP = {u: f'<a class="card" style="border-top:0!important" href="../../../grade4/math/time/index.html#{h}"><span class="tag" style="background:#C2417A">함께 보기</span><span class="nm">차근차근 시각과 시간</span><span class="de">선생님·친구 목소리로 따라 하는 시계 설명 {n}차시 · 이 단원 공부와 이어져요</span></a>\n' for u, h, n in (('v3', '1-2', 4), ('q4', '2-2', 10))}
for GR, SEM, SN, NN in ((1, 'sem1', 1, '다섯'), (1, 'sem2', 2, '여섯'), (2, 'sem1', 1, '여섯'), (2, 'sem2', 2, '여섯')):
    if AR and f'{GR}-{SN}' not in AR: continue   # 2-1처럼 주면 그 목록만
    s = (ROOT / f'grade4/math/{SEM}/index.html').read_text(encoding='utf-8')
    s = re.sub(r'<!--hj-gdir-->.*?<!--/hj-gdir-->', '', s, flags=re.S)
    b = '<p class="gsub">단원을 누르면 바로 시작해요. 목소리로 물음을 들려줘요.</p>\n'
    for u, sem, slug, name in UN:
        if sem != ('g2' if GR > 1 else '') + SEM: continue
        L = json.loads(subprocess.run(['node', '-e', f"const fs=require('fs');process.stdout.write(JSON.stringify(new Function(fs.readFileSync('{H}/words.js','utf8')+fs.readFileSync('{H}/words2.js','utf8')+fs.readFileSync('{H}/words3.js','utf8')+('{u}'[0]==='q'?fs.readFileSync('{H}/words4.js','utf8'):'')+fs.readFileSync('{H}/{u}.js','utf8')+';return UNIT.L.map(l=>l.t)')()))"], capture_output=True, text=True, check=True).stdout)
        b += (f'<h2>{u[1]}단원 · {name}</h2>\n<div class="grid">\n<a class="card" href="{slug}.html"><span class="tag" style="background:#D9731A">수업</span><span class="nm">{name}</span><span class="de">{DE[u]} · {len(L)}차시</span></a>\n{STEP.get(u, '')}</div>\n'
              f'<details class="les"><summary>차시 목록 · {len(L)}차시</summary><ol class="les-l">' + ''.join(f'<li><a href="{slug}.html#{i}"><b>{i}</b>{t}</a></li>' for i, t in enumerate(L, 1)) + '</ol></details>\n')
    i, j = s.index('<!--/hj-hero-->'), s.index('<footer'); s = s[:i] + '<!--/hj-hero-->\n' + b + s[j:]
    i, j = s.index('<!--hj-hero-->'), s.index('<!--/hj-hero-->'); s = s[:i] + s[i:j].replace('4학년', f'{GR}학년') + s[j:]
    s = re.sub(r'<p class="sub">.*?</p>', f'<p class="sub">물건을 눌러 세고 견주며 배우는 {NN} 단원. 2022 개정 교육과정 성취기준을 바탕으로 만들었어요.</p>', s, count=1, flags=re.S)
    s = re.sub(r'<title>.*?</title>', f'<title>{GR}학년 {SN}학기 수학 · 초등교사 홍지희</title>', s, count=1, flags=re.S)
    s = re.sub(r'(<meta name="description" content=")[^"]*', rf'\g<1>{GR}학년 {SN}학기 수학: 물건을 눌러 세고 견주며 배우는 {NN} 단원', s)
    out = ROOT / f'grade{GR}/math/{SEM}/index.html'; old = out.read_text(encoding='utf-8') if out.exists() else ''
    out.write_text(s, encoding='utf-8'); subprocess.run([sys.executable, '-B', str(ROOT / '_build/theme/apply_theme.py'), str(out)], check=True, stdout=subprocess.DEVNULL)
