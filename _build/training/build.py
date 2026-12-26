#!/usr/bin/env python3
"""업무 › 연수 이력 계산기 (2026-12-22 선생님 요청: '매년 받았던 연수들 관리하면서 내가 어떤 연수를 받아야 하는지 알려주는 프로그램', 업무 방에)

    python3 _build/training/build.py        # → work/training/index.html

원본: page.html · training.css · training.js(기록은 브라우저 localStorage 'hj-training-v1'에만, 서버로 보내지 않음).
기본 목표(training.js GOALS)는 부산광역시교육청어린이창의교육관 「2027학년도 부산광역시교육청초등영재교육원 지도(담임)강사 모집 계획」(2026. 11.)
'3. 지원 자격'·'9. 선정 기준 1. 연수 실적'에서 옮김. 공고가 바뀌면 GOALS를 고치거나 선생님이 화면 '목표 기준 고치기'에서 고침.
공통 덮개는 입히지 않음(업무 틀 _build/work). 자동 보완 run_all.py에도 들어 있음.
"""
import pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT / '_build/work')); import shell   # 업무 공통 틀(2026-12-26)
rd = lambda p: pathlib.Path(p).read_text(encoding='utf-8')


def build():
    s = rd(HERE / 'page.html')
    rep = {'{CSS}': shell.base() + '\n' + rd(HERE / 'training.css'),
           '{APP}': rd(HERE / 'training.js')}
    for k, v in rep.items(): s = s.replace(k, v)
    assert '{APP}' not in s and 'hj-training-v1' in s
    return shell.write('work/training/index.html', shell.wrap(s, 'training'))


if __name__ == '__main__':
    print('연수 이력 계산기', '다시 만듦' if build() else '바뀐 것 없음')
