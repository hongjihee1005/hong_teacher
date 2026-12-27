#!/usr/bin/env python3
"""교실 도구 › 계절·행사 만들기 (2026-12-01)

    python3 _build/craft/build.py          # craft/m12.html …

도안은 모두 JS로 그림(SVG, mm 단위): lib.js(선·그림 도구) + 작품 파일 mNN_<이름>.js(1~6학년 L[1]~L[6]) + app.js(화면·인쇄).
고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py (자동 보완 run_all.py에도 넣을 것).
"""
import re, pathlib, subprocess, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OG = ROOT / '_build' / 'origami'
rd = lambda p: pathlib.Path(p).read_text(encoding='utf-8')

PAGES = {
  'm3': dict(title='3월 새 학년과 봄', ico='🏫', files=['mon_fonts.js', 'm3_mon.js'], intro='작품마다 1~6학년 도안이 있어요. 반 아이들에게 맞는 학년을 고르세요.'),
  'm4': dict(title='4월 봄꽃과 식목일', ico='🌸', files=['mon_fonts.js', 'm4_mon.js'], intro='작품마다 1~6학년 도안이 있어요. 반 아이들에게 맞는 학년을 고르세요.'),
  'm5': dict(title='5월 가정의 달', ico='🌟', files=['mon_fonts.js', 'm5_mon.js'], intro='작품마다 1~6학년 도안이 있어요. 반 아이들에게 맞는 학년을 고르세요.'),
  'm6': dict(title='6월 여름 시작', ico='☀️', files=['mon_fonts.js', 'm6_mon.js'], intro='작품마다 1~6학년 도안이 있어요. 반 아이들에게 맞는 학년을 고르세요.'),
  'm7': dict(title='7월 여름 방학', ico='⛵', files=['mon_fonts.js', 'm7_mon.js'], intro='작품마다 1~6학년 도안이 있어요. 반 아이들에게 맞는 학년을 고르세요.'),
  'm9': dict(title='9월 가을', ico='🍎', files=['mon_fonts.js', 'm9_mon.js'], intro='작품마다 1~6학년 도안이 있어요. 반 아이들에게 맞는 학년을 고르세요.'),
  'm10': dict(title='10월 추석과 한글날', ico='🌙', files=['mon_fonts.js', 'm10_mon.js'], intro='작품마다 1~6학년 도안이 있어요. 반 아이들에게 맞는 학년을 고르세요.'),
  'm11': dict(title='11월 늦가을', ico='🍂', files=['mon_fonts.js', 'm11_mon.js'], intro='작품마다 1~6학년 도안이 있어요. 반 아이들에게 맞는 학년을 고르세요.'),
  'm12': dict(title='12월 겨울과 크리스마스', ico='🎄', files=['m12_tree.js', 'm12_cute_svg.js', 'm12_cute.js', 'mon_fonts.js', 'm12_mon.js'],
              intro='작품마다 1~6학년 도안이 있어요. 반 아이들에게 맞는 학년을 고르세요.'),
  'm1': dict(title='1~2월 설날과 진급', ico='🐰', files=['mon_fonts.js', 'm1_mon.js'], intro='작품마다 1~6학년 도안이 있어요. 반 아이들에게 맞는 학년을 고르세요.'),
}

MONTHS = [('m3', '3월'), ('m4', '4월'), ('m5', '5월'), ('m6', '6월'), ('m7', '7월'), ('m9', '9월'), ('m10', '10월'), ('m11', '11월'), ('m12', '12월'), ('m1', '1~2월'), ('jeolgi', '24절기')]
def monnav(cur):
    # 다른 달로 바로 가는 단추 줄 (2026-12-20 선생님 요청)
    a = ''.join(f'<a href="{k}.html"' + (' aria-current="page"' if k == cur else '') + f'>{t}</a>' for k, t in MONTHS)
    return f'<nav class="cr-mnav" aria-label="다른 달 도안">{a}</nav>'

def css(*more):
    # room.css = 화면 모양(2026-12-27). '§'는 공통 덮개보다 뒤에 서게 하는 선택자 앞머리
    pre = 'html' + ''.join(f':not(#k{i})' for i in range(16)) + ' body'
    return ''.join(rd(p) for p in (HERE / 'page.css', *more)) + '@media screen{' + rd(HERE / 'room.css').replace('§', pre) + '}'

def build(key):
    P = PAGES[key]
    designs = '\n'.join(rd(HERE / f) for f in P['files'])
    rep = {'{KEY}': key, '{MON}': dict(MONTHS)[key], '{MONNAV}': monnav(key), '{TITLE}': P['title'], '{ICO}': P['ico'], '{INTRO}': P['intro'], '{DESC}': P['title'] + ' 만들기 도안 — 1~6학년 단계별',
           '{CSS}': css(), '{HEADSNIP}': rd(OG / 'head_snip.html'),
           '{FOOT}': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '계절과 행사에 맞춰 오리고 접어 만드는 미술 활동 도안입니다.'),
           '{HOMEFRAG}': rd(OG / 'home.html').replace('{HOME}', '../index.html')}
    s = rd(HERE / 'page.html')
    for k, v in rep.items(): s = s.replace(k, v)
    s = s.replace('{LIB}', rd(HERE / 'lib.js')).replace('{DESIGNS}', designs).replace('{APP}', rd(HERE / 'app.js'))
    out = ROOT / 'craft' / f'{key}.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda t: re.sub(r'<!--hj-c(?:theme|icons|emfont)-->.*?<!--/hj-c(?:theme|icons|emfont)-->|<!--hj-emfont-->.*?<!--/hj-emfont-->', '', t, flags=re.S)
    if strip(old) == strip(s): return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    print(f'계절·행사 만들기 {sum(build(k) for k in PAGES)}쪽 다시 만듦')
