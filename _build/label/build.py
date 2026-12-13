#!/usr/bin/env python3
"""교실 도구 › 이름표·라벨 인쇄 (2026-12-13 선생님 요청, _build/LATER.md '이름표·라벨 일괄 인쇄')

    python3 _build/label/build.py        # label/index.html

명렬(번호·이름)을 한 번 넣으면 책상 이름표 · 사물함·신발장 라벨 · 공책·교과서 라벨 · 작은 이름 스티커를 A4로 한꺼번에 인쇄.
번호 넣기·그림(동물·과일·자연·탈것) 넣기는 고를 수 있음(선생님 요청). 그림은 한 가지 색 이모지 글꼴(HJ Emoji, 덮개가 그 쪽에
쓰인 글자만 잘라 넣음)을 SVG 글자로 그림 — content.js가 svg 안은 건드리지 않아 선 아이콘으로 바뀌지 않음.
명단은 그 기기 localStorage(hj-label-v1)에만. 우리 반 교실(hj-class-v1) 명단을 가져올 수 있음.
화면 틀은 교실 도구 _build/linktools/page.css를 같이 씀.
라벨지 목록은 make_sheets.py → sheets.js. PDF는 jsPDF, 한글은 JSZip(cdnjs, 누를 때만 받음)으로 쪽마다 그림 한 장.
글꼴은 구글 글꼴에서 쓰는 글자만(text=) 받아 이름을 'hjl-…'로 바꿔 넣음(덮개가 Jua 등 이름을 바꾸므로).
고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py label/index.html (자동 보완 run_all.py에도 들어 있음).
"""
import re, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OG = ROOT / '_build' / 'origami'
rd = lambda p: pathlib.Path(p).read_text(encoding='utf-8')

TITLE = '이름표·라벨 인쇄'
INTRO = '명단을 한 번 넣으면 책상 이름표, 사물함 라벨, 공책 라벨, 이름 스티커를 한꺼번에 인쇄해요.'
FOOT = '학급 명단으로 이름표와 라벨을 한꺼번에 인쇄하는 교실 도구입니다.'


BASE = ROOT / 'grade4' / 'math' / '_build' / 'sheets' / 'base'   # 수학 활동지가 쓰는 한글 틀(실제로 한글에서 열리는 것)
def hwpx_base():
    import json
    d = dict(header=rd(BASE / 'header.xml'), section=rd(BASE / 'section0_head.xml'), hpf=rd(BASE / 'content.hpf'),
             settings=rd(BASE / 'settings.xml'), version=rd(BASE / 'version.xml'), mimetype=rd(BASE / 'mimetype').strip(),
             meta={m: rd(BASE / 'META-INF' / m) for m in ('container.rdf', 'container.xml', 'manifest.xml')})
    return 'window.LBHWPX=' + json.dumps(d, ensure_ascii=False).replace('</', '<\\/') + ';'


def build():
    s = rd(HERE / 'page.html')
    rep = {'{TITLE}': TITLE, '{INTRO}': INTRO,
           '{CSS}': rd(ROOT / '_build' / 'linktools' / 'page.css') + '\n' + rd(HERE / 'label.css'),
           '{HEADSNIP}': rd(OG / 'head_snip.html'),
           '{FOOT}': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', FOOT)
                     + rd(OG / 'home.html').replace('{HOME}', '../index.html'),
           '{SHEETS}': rd(HERE / 'sheets.js'), '{HWPX}': hwpx_base(), '{APP}': rd(HERE / 'label.js')}
    for k, v in rep.items():
        s = s.replace(k, v)
    assert '쉬는 시간에 친구와 함께 즐기는 종이접기' not in s
    out = ROOT / 'label' / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda t: re.sub(r'<!--hj-c(?:theme|icons|emfont)-->.*?<!--/hj-c(?:theme|icons|emfont)-->|<!--hj-emfont-->.*?<!--/hj-emfont-->', '', t, flags=re.S)
    if strip(old) == strip(s):
        return False
    out.write_text(s, encoding='utf-8')
    return True


if __name__ == '__main__':
    print('이름표·라벨 인쇄', '다시 만듦' if build() else '바뀐 것 없음')
