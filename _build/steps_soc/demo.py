"""차근차근 민주주의 — 차시 목록(대본은 demo1.py 4학년 · demo2.py 선거와 국가기관 · demo3.py 미디어)
성취기준 [4사08-01]·[4사08-02]·[4사09-01]·[6사08-01]~[6사08-03]. 내용과 용어는 사이트의 4학년 2학기 1·2단원, 6학년 1학기 2단원 사회 수업에 맞춤.
후보·공약·마을·표의 수·기사는 모두 지어낸 연습용이고 실제 정당·정치인·언론사 이름은 쓰지 않음. 가족이 누구를 뽑았는지 묻지 않음. 우리나라 법원은 의사봉을 쓰지 않으므로 법정에 넣지 않음"""
from sci import mk
TITLE = '차근차근 민주주의'; KEY = 'demo'; OUT = 'grade6/social/democracy'; IMG = 'demo'
NAMES = {'d1': '4학년 민주주의와 우리 지역', 'd2': '6학년 선거와 국가기관', 'd3': '6학년 미디어와 민주주의'}
LESSONS = {'d1': ['민주주의란', '함께 결정하는 방법', '주민 자치와 주민 참여', '지역문제를 푸는 차례'], 'd2': ['선거란', '선거의 네 가지 원칙', '국회가 하는 일', '행정부가 하는 일', '법원이 하는 일', '권력을 나누는 까닭'], 'd3': ['미디어가 하는 일', '미디어 따져 보기']}
PAL = "function pal(t){return /민주주의란|선거란|행정부/.test(t)?['#ffd27a','#f6e2b3','#b07a12']:/결정하는|원칙|따져/.test(t)?['#f7a8b5','#fbd5dc','#d3546b']:/주민|국회|미디어가/.test(t)?['#9fd8bb','#cfe9da','#2f7d5a']:/지역문제|법원/.test(t)?['#b9c8f5','#d9e1fa','#4a62b8']:['#9fd8d8','#cfecec','#2b7d80']}"
def draw(base, H):
    return mk('demo', 'draw_bio.js', src=H.parent / 'steps_sci')(base, H).replace('/*@PC@*/{}', '{}') + (H / 'draw_econ.js').read_text(encoding='utf-8')
import demo1, demo2, demo3
L = {**demo1.L, **demo2.L, **demo3.L}
L = {k: L[k] for k in sorted(L, key=lambda k: (k[:2], int(k[3:])))}
