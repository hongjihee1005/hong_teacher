#!/usr/bin/env python3
"""1학년 1학기 수학 목록 grade1/math/sem1/index.html — 4학년 목록 쪽의 껍데기에 단원만 바꿔 넣고 apply_theme. 단원은 build.py의 UN과 u<단원>.js에서 읽음. python3 -B _build/g1math/menu.py"""
import re, json, subprocess, pathlib, sys
H = pathlib.Path(__file__).resolve().parent; ROOT = H.parents[1]; sys.argv = ['x', 'none']
UN = eval(re.search(r'^UN = (\[.*\])$', (H / 'build.py').read_text(encoding='utf-8'), re.M)[1])
DE = {'u1': '물건을 세고 읽고 따라 써요', 'u2': '상자·둥근기둥·공 모양을 모으고 굴리고 쌓아요', 'u3': '모으고 가르고, 오리 이야기를 식으로 나타내요', 'u4': '길이·높이·무게·넓이·담는 양을 견주어요', 'u5': '10개씩 묶어 50까지 세고 견주어요'}
s = (ROOT / 'grade4/math/sem1/index.html').read_text(encoding='utf-8')
s = re.sub(r'<!--hj-gdir-->.*?<!--/hj-gdir-->', '', s, flags=re.S)
b = '<p class="gsub">단원을 누르면 바로 시작해요. 목소리로 물음을 들려줘요.</p>\n'
for u, sem, slug, name in UN:
    L = json.loads(subprocess.run(['node', '-e', f"const fs=require('fs');process.stdout.write(JSON.stringify(new Function(fs.readFileSync('{H}/words.js','utf8')+fs.readFileSync('{H}/{u}.js','utf8')+';return UNIT.L.map(l=>l.t)')()))"], capture_output=True, text=True, check=True).stdout)
    b += (f'<h2>{u[1]}단원 · {name}</h2>\n<div class="grid">\n<a class="card" href="{slug}.html"><span class="tag" style="background:#D9731A">수업</span><span class="nm">{name}</span><span class="de">{DE[u]} · {len(L)}차시</span></a>\n</div>\n'
          f'<details class="les"><summary>차시 목록 · {len(L)}차시</summary><ol class="les-l">' + ''.join(f'<li><a href="{slug}.html#{i}"><b>{i}</b>{t}</a></li>' for i, t in enumerate(L, 1)) + '</ol></details>\n')
i, j = s.index('<!--/hj-hero-->'), s.index('<footer'); s = s[:i] + '<!--/hj-hero-->\n' + b + s[j:]
i, j = s.index('<!--hj-hero-->'), s.index('<!--/hj-hero-->'); s = s[:i] + s[i:j].replace('4학년', '1학년') + s[j:]
s = re.sub(r'<p class="sub">.*?</p>', '<p class="sub">물건을 눌러 세고 견주며 배우는 다섯 단원. 2022 개정 교육과정 성취기준을 바탕으로 만들었어요.</p>', s, count=1, flags=re.S)
s = re.sub(r'<title>.*?</title>', '<title>1학년 1학기 수학 · 초등교사 홍지희</title>', s, count=1, flags=re.S)
s = re.sub(r'(<meta name="description" content=")[^"]*', r'\g<1>1학년 1학기 수학: 물건을 눌러 세고 견주며 배우는 다섯 단원', s)
out = ROOT / 'grade1/math/sem1/index.html'; old = out.read_text(encoding='utf-8') if out.exists() else ''
out.write_text(s, encoding='utf-8'); subprocess.run([sys.executable, '-B', str(ROOT / '_build/theme/apply_theme.py'), str(out)], check=True, stdout=subprocess.DEVNULL)
