#!/usr/bin/env python3
"""만들기 공방 · 태양계 행성 모형(4학년 2학기 1단원 5~6차시) — src/ 조각을 합쳐 HTML 한 장으로.
   python3 build.py [출력 경로]  (기본: 저장소 grade4/science/make/planet.html). 그다음 apply_content_theme.py grade4/science/make/planet.html"""
import os, sys, re, subprocess, json
D = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(D, 'src')
r = lambda n: open(os.path.join(S, n), encoding='utf-8').read()
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(D, '..', '..', '..', 'grade4', 'science', 'make', 'planet.html')
js = '\n'.join(r(n) for n in ['data.js', 'icons.js', 'skin.js', 'flat.js', 'scene3d.js', 'app.js']).replace("G3.init({canvas", r('print.js') + "\nG3.init({canvas", 1)
page = r('page.html')
ic = json.loads(subprocess.run(['node', '-e', r('icons.js') + ';console.log(JSON.stringify(I))'], capture_output=True, text=True, check=True).stdout)
rep = {'{{CSS}}': r('app.css'), '{{CONTACTCSS}}': r('contact-css.html'), '{{CONTACT}}': r('contact.html'), '{{JS}}': js}
rep.update({'{{%s}}' % k: v for k, v in ic.items()})
for k, v in rep.items(): page = page.replace(k, v)
assert not re.search(r'\{\{\w+\}\}', page)
bad = [c for c in page if 0x1F000 <= ord(c) <= 0x1FAFF or 0x2600 <= ord(c) <= 0x27BF]
assert not bad, ('emoji', set(bad))
# 이 차시에서 다루지 않는 말(실제 크기·대기·온도 등, 지도서 130·138쪽)
for w in ['반지름은 약', '대기', '질량', '자전', '공전', '수소', '헬륨', '이산화', '지구형', '목성형', '대암점', '변인', '이(가)', '을(를)', '은(는)']:
    assert w not in re.sub(r'/\*.*?\*/|<style.*?</style>', '', js, flags=re.S), ('forbidden', w)
os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, 'w', encoding='utf-8').write(page)
print('wrote', os.path.normpath(out), len(page.encode()), 'bytes')
