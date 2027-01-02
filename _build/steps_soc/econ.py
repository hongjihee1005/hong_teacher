"""차근차근 경제 — 차시 목록(대본은 econ1.py 4학년 · econ2.py 시장경제 · econ3.py 경제성장과 무역, 그림판 draw_econ.js)
성취기준 [4사07-01]·[4사07-02]·[6사11-01]~[6사11-03]. 6학년은 사이트의 6학년 2학기 사회 2단원 차시와 용어를 맞춤.
가게·가격·기업 이야기는 지어낸 연습용이고 실제 회사 이름은 쓰지 않음. 수요·공급·담합 같은 말은 쓰지 않음"""
from pathlib import Path
from sci import mk
TITLE = '차근차근 경제'; KEY = 'econ'; OUT = 'grade6/social/economy'; IMG = 'econ'
NAMES = {'e1': '4학년 경제활동과 교류', 'e2': '6학년 시장경제', 'e3': '6학년 경제성장과 무역'}
LESSONS = {'e1': ['왜 골라야 할까', '현명하게 고르기', '생산과 소비', '지역끼리 주고받기'], 'e2': ['시장경제', '가계와 기업', '근로자의 권리', '기업의 자유와 책임'], 'e3': ['경제성장과 달라진 생활', '경제성장의 문제와 해결', '무역을 하는 까닭', '서로 기대고 겨루는 나라들']}
PAL = "function pal(t){return /골라야|시장경제|무역을/.test(t)?['#ffd27a','#f6e2b3','#b07a12']:/현명|권리|문제/.test(t)?['#f7a8b5','#fbd5dc','#d3546b']:/생산|가계/.test(t)?['#9fd8bb','#cfe9da','#2f7d5a']:/지역|겨루는/.test(t)?['#b9c8f5','#d9e1fa','#4a62b8']:['#9fd8d8','#cfecec','#2b7d80']}"
def draw(base, H):
    return mk('econ', 'draw_bio.js', src=H.parent / 'steps_sci')(base, H).replace('/*@PC@*/{}', '{}') + (H / 'draw_econ.js').read_text(encoding='utf-8')
import econ1, econ2, econ3
L = {**econ1.L, **econ2.L, **econ3.L}
L = {k: L[k] for k in sorted(L, key=lambda k: (k[:2], int(k[3:])))}
