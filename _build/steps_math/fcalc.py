"""차근차근 분수의 계산 — 차시 목록. 대본 frac1.py(5-1) · frac2.py(5-2) · frac3.py(6-1) · frac4.py(6-2), 도우미 frac.py, 그림판 draw_frac.js
만들기: DRY=1 python3 -B _build/steps_soc/build.py fcalc → voice.py <모델> fcalc → build.py fcalc (둘 다 _build/steps_soc/)"""
import json, importlib
from pathlib import Path
TITLE = '차근차근 분수의 계산'; KEY = 'fcalc'; OUT = 'grade5/math/fraccalc'; ROOM = '수학방'; IMG = 'fcalc'
NAMES = {'f1': '5학년 덧셈과 뺄셈', 'f2': '5학년 곱셈', 'f3': '6학년 나눗셈 (1)', 'f4': '6학년 나눗셈 (2)'}
LESSONS = {'f1': ['분모가 다르면 왜 통분할까', '진분수의 덧셈', '합이 1보다 큰 덧셈', '대분수의 덧셈', '진분수의 뺄셈', '대분수의 뺄셈', '받아내림이 있는 대분수의 뺄셈'],
 'f2': ['(진분수)×(자연수)', '(대분수)×(자연수)', '(자연수)×(진분수)', '(자연수)×(대분수)', '(진분수)×(진분수)', '(대분수)×(대분수)', '곱하면 커질까, 작아질까'],
 'f3': ['1÷(자연수)', '(자연수)÷(자연수)의 몫을 분수로', '(분수)÷(자연수)', '나눗셈을 곱셈으로', '(대분수)÷(자연수)'],
 'f4': ['분모가 같고 나누어떨어질 때', '분모가 같고 나누어떨어지지 않을 때', '분모가 다를 때', '(자연수)÷(분수)', '곱셈으로 바꾸는 까닭', '(대분수)÷(분수)', '몫이 더 커지는 까닭']}
PAL = "function pal(t){return /덧셈/.test(t)?['#f7a8b5','#fbd5dc','#d3546b']:/뺄셈/.test(t)?['#b9c8f5','#d9e1fa','#4a62b8']:/×|커질까/.test(t)?['#9fd8bb','#cfe9da','#2f7d5a']:/÷/.test(t)?['#ffd27a','#f6e2b3','#b07a12']:/까닭|왜|곱셈으로/.test(t)?['#ffc49a','#fbdfc8','#b5602a']:['#c9b5ef','#e4dafa','#6c4bb4']}"
def draw(base, H):
    """그림판: 차근차근 약분과 통분의 그림판(분수 막대 등) + draw_frac.js"""
    from PIL import Image
    s = (H.parent.parent / 'grade5/math/reduce/index.html').read_text(encoding='utf-8'); a = s[s.index('/* 소수 한 자리 띠'):s.index('/* ---- 배치 ---- */')]
    z = {f.stem: Image.open(f).size for f in sorted((H / 'img/fcalc').glob('*.webp'))}
    return a + (H / 'draw_frac.js').read_text(encoding='utf-8').replace('/*@FSZ@*/{}', json.dumps(z))
L = {}
for n in '1234':
    if (Path(__file__).parent / f'frac{n}.py').exists(): L.update(importlib.import_module(f'frac{n}').L)
