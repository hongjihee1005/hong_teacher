#!/usr/bin/env python3
"""교육 프로그램 › 세계시민교육(project/global/) 만들기: 내용 점검 + 화면(pages.py)

    python3 _build/gced/build.py [check] && python3 _build/theme/apply_theme.py project/global/index.html && python3 _build/logo/logo.py project/global/t*.html

틀: 유네스코 「세계시민교육: 주제와 학습 목표」(UNESCO, Global Citizenship Education: Topics and Learning Objectives, 2015)
    세 학습 영역(인지 · 사회정서 · 행동)과 9개 주제. 주제마다 un=[주제 번호], dom=[영역].
내용: topics_a.py(01~08) · topics_b.py(09~12) · topics_c.py(13~20). 화면과 메뉴: pages.py, 입체 그림: art3d/.
"""
import sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
from topics_a import T as A
from topics_b import T as B
from topics_c import T as C
TOPICS = A + B + C
DOMS = {'인지', '사회정서', '행동'}

def check():
    bad = 0
    for i, t in enumerate(TOPICS):
        if t['no'] != i + 1: print('번호 차례', t['no']); bad += 1
        for k in ('learn', 'act', 'quiz', 'media', 'sheet', 'sum', 'un', 'dom'):
            if not t.get(k): print(t['no'], k, '비어 있음'); bad += 1
        if not all(1 <= n <= 9 for n in t['un']): print(t['no'], '유네스코 주제 번호'); bad += 1
        if not set(t['dom']) <= DOMS: print(t['no'], '학습 영역 이름'); bad += 1
        for q in t['quiz']:
            if not 0 <= q['a'] < len(q['o']): print(t['no'], '정답 번호', q['q']); bad += 1
        for s in t['sheet']:
            if s['k'] == 'choice' and not 0 <= s['a'] < len(s['o']): print(t['no'], '활동지 정답', s['q']); bad += 1
            if s['k'] == 'match' and len(s['l']) != len(s['r']): print(t['no'], '잇기 개수', s['q']); bad += 1
        ids = []
        for c in t['learn'] + t['act']:
            w = c.get('w') or {}
            if w.get('w') == 'think': ids.append(w['id'])
            if w.get('w') == 'sort':
                for it in w['items']:
                    if not 0 <= it[1] < len(w['cats']): print(t['no'], '나누기 정답', it[0]); bad += 1
            if w.get('w') == 'pick' and not any(o[2] for o in w['o']): print(t['no'], '고르기에 좋은 답 없음', w['q']); bad += 1
        if len(ids) != len(set(ids)): print(t['no'], '생각 칸 id 겹침'); bad += 1
    if len({t['slug'] for t in TOPICS}) != len(TOPICS): print('slug 겹침'); bad += 1
    return bad

if __name__ == '__main__':
    if check(): sys.exit('세계시민교육 내용 점검 실패')
    if sys.argv[1:] == ['check']: print(f'세계시민교육 점검 통과 ({len(TOPICS)}개 주제)'); sys.exit()
    import pages; pages.main()
