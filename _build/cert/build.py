#!/usr/bin/env python3
"""교실 도구 › 상장·수료증 만들기 (2026-12-13 선생님 요청, _build/LATER.md 후보 '상장·수료증 만들기')

    python3 _build/cert/build.py        # cert/index.html

명단(번호·이름)을 넣으면 상장 · 수료증 · 임명장을 학생마다 한 장씩 A4(세로·가로) 또는 A5(A4 한 장에 두 장)로 만듦.
상장은 학생마다 다른 상 이름·까닭(예시 상 이름 목록에서 골고루 나눠 주기), 임명장은 1인 1역 역할, 수료증은 과정 이름.
테두리·무늬·색·글꼴·선생님 도장(이름을 붉은 네모 안에)을 고를 수 있음. 학교장 직인은 그리지 않음(공식 상장은 학교 직인).
명단은 그 기기 localStorage(hj-cert-v1)에만. 우리 반 교실(hj-class-v1) 명단을 가져올 수 있음.
화면 틀은 교실 도구 _build/linktools/page.css, 인쇄·PDF·한글(HWPX) 저장 방식은 이름표·라벨 인쇄(_build/label/)와 같음.
고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py cert/index.html (자동 보완 run_all.py에도 들어 있음).
"""
import re, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OG = ROOT / '_build' / 'origami'
rd = lambda p: pathlib.Path(p).read_text(encoding='utf-8')

TITLE = '상장·수료증 만들기'
INTRO = '명단을 한 번 넣으면 상장, 수료증, 임명장을 학생마다 한 장씩 만들어 인쇄해요.'
FOOT = '학급 명단으로 상장과 수료증을 한꺼번에 만드는 교실 도구입니다.'

BASE = ROOT / 'grade4' / 'math' / '_build' / 'sheets' / 'base'   # 수학 활동지가 쓰는 한글 틀


def hwpx_base():
    d = dict(header=rd(BASE / 'header.xml'), section=rd(BASE / 'section0_head.xml'), hpf=rd(BASE / 'content.hpf'),
             settings=rd(BASE / 'settings.xml'), version=rd(BASE / 'version.xml'), mimetype=rd(BASE / 'mimetype').strip(),
             meta={m: rd(BASE / 'META-INF' / m) for m in ('container.rdf', 'container.xml', 'manifest.xml')})
    return 'window.CFHWPX=' + json.dumps(d, ensure_ascii=False).replace('</', '<\\/') + ';'


def check():
    js = rd(HERE / 'cert.js')
    # 예시 상 이름: 이름이 겹치지 않고, 까닭 글이 이어 주는 꼴(-여/-며/-어/-아/-고)로 끝나는지
    m = re.search(r'const AWARDS=\[(.*?)\];', js, re.S)
    assert m, 'AWARDS를 찾지 못함'
    pairs = re.findall(r"\['([^']+)','([^']+)'\]", m.group(1))
    names = [a for a, _ in pairs]
    assert len(pairs) >= 30, f'예시 상이 {len(pairs)}개뿐'
    assert len(set(names)) == len(names), '예시 상 이름이 겹침'
    def connective(w):   # 끝 글자가 받침 없는 ㅏ·ㅓ·ㅕ·ㅘ·ㅝ·ㅐ(…해·…여·…어) 또는 '며'
        c = ord(w[-1]) - 0xAC00
        return w.endswith('며') or (0 <= c < 11172 and c % 28 == 0 and (c // 28) % 21 in (0, 1, 4, 6, 9, 14))
    bad = [r for _, r in pairs if not connective(r)]
    assert not bad, f'까닭 글 끝이 어색함: {bad}'
    m = re.search(r'const ROLES=\[(.*?)\];', js, re.S)
    roles = re.findall(r"'([^']+)'", m.group(1))
    assert len(set(roles)) == len(roles) and len(roles) >= 20, '역할 목록'
    # 본문 예시: 자리 글자가 아는 것뿐인지, 종류마다 넉넉한지, 이름이 겹치지 않는지
    m = re.search(r'const BODIES=\{(.*?)\n\}\s*;', js, re.S) or re.search(r'const BODIES=\{(.*?)\]\]\};', js, re.S)
    assert m, 'BODIES를 찾지 못함'
    keys = set('이름 상 까닭 역할 과정 학년 반 학교 우리반 날짜 선생님'.split())
    nb = 0
    for kind in ('award', 'done', 'appoint'):
        seg = re.search(kind + r':\[(.*?)\]\](?:,\n|\})', m.group(0), re.S)
        assert seg, kind
        rows = re.findall(r"\['([^']+)','([^']+)',('(?:[^'\\]|\\.)*'|BODY\.\w+)", seg.group(1))
        names = [r[1] for r in rows]
        assert len(rows) >= 12, f'{kind} 본문 예시가 {len(rows)}개뿐'
        assert len(set(names)) == len(names), f'{kind} 본문 예시 이름이 겹침'
        for g, nm, txt in rows:
            for k in re.findall(r'\{([^}]*)\}', txt):
                base = re.sub(r'(을|를|이라|이|가|은|는|으로|로|과|와|라|아|야)$', '', k)
                assert k in keys or base in keys, f'{kind} {nm}: 모르는 자리 {{{k}}}'
            assert '{까닭}.' not in txt and '{까닭},' not in txt, f'{nm}: 까닭 뒤가 어색함'
        nb += len(rows)
    return len(pairs), len(roles), nb


def build():
    check()
    s = rd(HERE / 'page.html')
    rep = {'{TITLE}': TITLE, '{INTRO}': INTRO,
           '{CSS}': rd(ROOT / '_build' / 'linktools' / 'page.css') + '\n' + rd(HERE / 'cert.css'),
           '{HEADSNIP}': rd(OG / 'head_snip.html'),
           '{FOOT}': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', FOOT)
                     + rd(OG / 'home.html').replace('{HOME}', '../index.html'),
           '{HWPX}': hwpx_base(), '{APP}': rd(HERE / 'cert.js')}
    for k, v in rep.items():
        s = s.replace(k, v)
    assert '쉬는 시간에 친구와 함께 즐기는 종이접기' not in s
    out = ROOT / 'cert' / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda t: re.sub(r'<!--hj-c(?:theme|icons|emfont)-->.*?<!--/hj-c(?:theme|icons|emfont)-->|<!--hj-emfont-->.*?<!--/hj-emfont-->', '', t, flags=re.S)
    if strip(old) == strip(s):
        return False
    out.write_text(s, encoding='utf-8')
    return True


if __name__ == '__main__':
    import sys
    if sys.argv[1:] == ['check']:
        print('점검 통과: 예시 상 %d개, 역할 %d개, 본문 예시 %d개' % check())
    else:
        print('상장·수료증 만들기', '다시 만듦' if build() else '바뀐 것 없음')
