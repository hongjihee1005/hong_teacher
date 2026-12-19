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
  'm3': dict(title='3월 새 학년과 봄', ico='🏫', files=['mon_fonts.js', 'm3_mon.js'], intro='학년을 고르면 그 학년에 맞는 도안이 나와요. 1·2학년은 색칠하고 네모 선을 따라 오리고, 3학년은 모양을 따라 오려 붙이고, 4학년은 겹쳐 붙이기, 5학년은 세우고 튀어나오게, 6학년은 칼집 창문과 여러 재료로 만들어요.'),
  'm4': dict(title='4월 봄꽃과 식목일', ico='🌸', files=['mon_fonts.js', 'm4_mon.js'], intro='학년을 고르면 그 학년에 맞는 도안이 나와요. 1·2학년은 색칠하고 네모 선을 따라 오리고, 3학년은 모양을 따라 오려 붙이고, 4학년은 겹쳐 붙이기, 5학년은 세우고 튀어나오게, 6학년은 칼집 창문과 여러 재료로 만들어요.'),
  'm5': dict(title='5월 가정의 달', ico='🌟', files=['mon_fonts.js', 'm5_mon.js'], intro='학년을 고르면 그 학년에 맞는 도안이 나와요. 1·2학년은 색칠하고 네모 선을 따라 오리고, 3학년은 모양을 따라 오려 붙이고, 4학년은 겹쳐 붙이기, 5학년은 세우고 튀어나오게, 6학년은 칼집 창문과 여러 재료로 만들어요.'),
  'm6': dict(title='6월 여름 시작', ico='☀️', files=['mon_fonts.js', 'm6_mon.js'], intro='학년을 고르면 그 학년에 맞는 도안이 나와요. 1·2학년은 색칠하고 네모 선을 따라 오리고, 3학년은 모양을 따라 오려 붙이고, 4학년은 겹쳐 붙이기, 5학년은 세우고 튀어나오게, 6학년은 칼집 창문과 여러 재료로 만들어요.'),
  'm7': dict(title='7월 여름 방학', ico='⛵', files=['mon_fonts.js', 'm7_mon.js'], intro='학년을 고르면 그 학년에 맞는 도안이 나와요. 1·2학년은 색칠하고 네모 선을 따라 오리고, 3학년은 모양을 따라 오려 붙이고, 4학년은 겹쳐 붙이기, 5학년은 세우고 튀어나오게, 6학년은 칼집 창문과 여러 재료로 만들어요.'),
  'm9': dict(title='9월 가을', ico='🍎', files=['mon_fonts.js', 'm9_mon.js'], intro='학년을 고르면 그 학년에 맞는 도안이 나와요. 1·2학년은 색칠하고 네모 선을 따라 오리고, 3학년은 모양을 따라 오려 붙이고, 4학년은 겹쳐 붙이기, 5학년은 세우고 튀어나오게, 6학년은 칼집 창문과 여러 재료로 만들어요.'),
  'm10': dict(title='10월 추석과 한글날', ico='🌙', files=['mon_fonts.js', 'm10_mon.js'], intro='학년을 고르면 그 학년에 맞는 도안이 나와요. 1·2학년은 색칠하고 네모 선을 따라 오리고, 3학년은 모양을 따라 오려 붙이고, 4학년은 겹쳐 붙이기, 5학년은 세우고 튀어나오게, 6학년은 칼집 창문과 여러 재료로 만들어요.'),
  'm11': dict(title='11월 늦가을', ico='🍂', files=['mon_fonts.js', 'm11_mon.js'], intro='학년을 고르면 그 학년에 맞는 도안이 나와요. 1·2학년은 색칠하고 네모 선을 따라 오리고, 3학년은 모양을 따라 오려 붙이고, 4학년은 겹쳐 붙이기, 5학년은 세우고 튀어나오게, 6학년은 칼집 창문과 여러 재료로 만들어요.'),
  'm12': dict(title='12월 겨울과 크리스마스', ico='🎄', files=['m12_tree.js', 'm12_cute_svg.js', 'm12_cute.js', 'mon_fonts.js', 'm12_mon.js'],
              intro='학년을 고르면 그 학년에 맞는 도안이 나와요. 1·2학년은 색칠 중심, 3·4학년은 오리고 붙이기, 5·6학년은 여러 가지 오리기와 재료로 더 정교하게 만들어요. 귀여운 그림 판 트리 카드 두 가지(글자 모양이 달라요)와 크리스마스 오너먼트, 산타에게 보내는 편지 세트도 있어요.'),
  'm1': dict(title='1·2월 설날과 진급', ico='🐰', files=['mon_fonts.js', 'm1_mon.js'], intro='학년을 고르면 그 학년에 맞는 도안이 나와요. 1·2학년은 색칠하고 네모 선을 따라 오리고, 3학년은 모양을 따라 오려 붙이고, 4학년은 겹쳐 붙이기, 5학년은 세우고 튀어나오게, 6학년은 칼집 창문과 여러 재료로 만들어요.'),
}

def build(key):
    P = PAGES[key]
    designs = '\n'.join(rd(HERE / f) for f in P['files'])
    rep = {'{TITLE}': P['title'], '{ICO}': P['ico'], '{INTRO}': P['intro'], '{DESC}': P['title'] + ' 만들기 도안 — 1~6학년 단계별',
           '{CSS}': rd(HERE / 'page.css'), '{HEADSNIP}': rd(OG / 'head_snip.html'),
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
