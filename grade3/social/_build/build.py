#!/usr/bin/env python3
"""3학년 사회 차시 수업(교과서 버전). 틀·그리기·점검은 4학년(grade4/social/_build)과 함께 씀. python3 build.py [키…] · check는 점검만.
여기 원본이 있는 차시의 HTML(../sem2/uN-lM.html)은 직접 고치지 마세요. 원본이 없는 차시는 예전 HTML이 원본입니다."""
import os, sys, importlib.util
sys.dont_write_bytecode = True
D = os.path.dirname(os.path.abspath(__file__)); G4 = os.path.normpath(D + '/../../../grade4/social/_build'); sys.path[:0] = [D, G4]
sp = importlib.util.spec_from_file_location('soc4build', G4 + '/build.py'); B = importlib.util.module_from_spec(sp); sp.loader.exec_module(B)
sys.path.insert(0, D)
FILES = sorted(f[:-3] for f in os.listdir(D) if f.startswith('lessons') and f.endswith('.py'))          # lessons<학기>_u<단원><묶음>.py. 'build.py lessons1_u1a'처럼 파일 하나만 만들 수도 있음
# 표지의 '자료실' 단추: 단원 → [(이 차시부터, 자료실, 이름)]
TOPIC = {'1u1': [(2, 'u1-place-data', '🏡 여러 장소 자료실'), (11, 'u1-help-data', '🏥 도움을 주는 장소 자료실')],
         '1u2': [(2, 'u2-time-data', '⏳ 시간의 흐름 자료실'), (10, 'u2-past-data', '🏺 옛 물건과 자료 자료실'), (18, 'u2-region-data', '🏘️ 우리 지역 자료실')],
         '2u1': [(2, 'u1-change-data', '👶 저출산·고령화 자료실'), (9, 'u1-culture-data', '🌈 다양한 문화 자료실')],
         '2u2': [(2, 'u2-custom-data', '🧧 풍습 자료실'), (12, 'u2-transport-data', '🚄 교통 자료실'), (21, 'u2-comm-data', '🔥 통신 자료실')]}
def more(sem, k):
    n = k.split('-l')[1]; first = int(n[:2] if len(n) == 4 or n[0] in '12' and len(n) == 2 else n[0])          # 'l45' → 4, 'l12' → 12, 'l1011' → 10
    f, t = [x[1:] for x in TOPIC[sem + k[:2]] if x[0] <= first][-1]
    return f'<a class="tolist" data-topic href="{f}.html" title="{t[2:].strip()}">📊 자료실</a>'
def main(a): B.main(a, FILES, D, more)
if __name__ == '__main__': main(sys.argv[1:])
