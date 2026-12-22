#!/usr/bin/env python3
"""업무 › 연수 이력 계산기 (2026-12-22 선생님 요청: '매년 받았던 연수들 관리하면서 내가 어떤 연수를 받아야 하는지 알려주는 프로그램', 업무 방에)

    python3 _build/training/build.py        # → work/training/index.html

원본: page.html · training.css · training.js(기록은 브라우저 localStorage 'hj-training-v1'에만, 서버로 보내지 않음).
기본 목표(training.js GOALS)는 부산광역시교육청어린이창의교육관 「2027학년도 부산광역시교육청초등영재교육원 지도(담임)강사 모집 계획」(2026. 11.)
'3. 지원 자격'·'9. 선정 기준 1. 연수 실적'에서 옮김. 공고가 바뀌면 GOALS를 고치거나 선생님이 화면 '목표 기준 고치기'에서 고침.
고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py work/training/index.html (자동 보완 run_all.py에도 들어 있음).
"""
import pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OG = ROOT / '_build' / 'origami'
rd = lambda p: pathlib.Path(p).read_text(encoding='utf-8')


def build():
    s = rd(HERE / 'page.html')
    rep = {'{CSS}': rd(ROOT / '_build/linktools/page.css') + '\n' + rd(HERE / 'training.css'), '{HEADSNIP}': rd(OG / 'head_snip.html'),
           '{FOOT}': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '받은 연수를 모아 목표에 맞춰 더 받을 연수를 알려 주는 업무 도구입니다.')
                     + rd(OG / 'home.html').replace('{HOME}', '../../index.html'),
           '{APP}': rd(HERE / 'training.js')}
    for k, v in rep.items(): s = s.replace(k, v)
    assert '종이접기 자료' not in s and '{APP}' not in s and 'hj-training-v1' in s
    out = ROOT / 'work' / 'training' / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda t: re.sub(r'<!--hj-c(?:theme|icons|emfont)-->.*?<!--/hj-c(?:theme|icons|emfont)-->|<!--hj-emfont-->.*?<!--/hj-emfont-->', '', t, flags=re.S)
    if strip(old) == strip(s): return False
    out.write_text(s, encoding='utf-8'); return True


if __name__ == '__main__':
    print('연수 이력 계산기', '다시 만듦' if build() else '바뀐 것 없음')
