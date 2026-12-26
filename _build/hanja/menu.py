#!/usr/bin/env python3
"""한자 급수 메뉴(common/hanja/index.html) — 2026-12-26 재디자인: 화선지 열세 장, 급마다 대표 글자 하나.

    python3 _build/hanja/menu.py && python3 _build/theme/apply_theme.py common/hanja/index.html

윗줄 일곱 급은 추천 학년(build.py의 GRADE)대로, 아랫줄 여섯은 도전하는 급. 글자를 누르면 익히기, 아래 두 글은 쓰기 연습지와 모의 시험.
대표 글자는 그 급의 새 한자에서 고른 것(CH, 없으면 멈춤). 원래 카드는 .hj-gold로 숨겨 둠(지우지 말 것). <!--hz-menu--> 사이는 직접 고치지 말 것."""
import pathlib, re
import build as B
import gen
OUT = B.ROOT / 'common/hanja/index.html'
CH = {'8급': '月', '7급Ⅱ': '家', '7급': '春', '6급Ⅱ': '光', '6급': '愛', '5급Ⅱ': '友', '5급': '魚', '4급Ⅱ': '星', '4급': '龍', '3급Ⅱ': '夢', '3급': '蝶', '2급': '熊', '1급': '鯨'}
Q = 'html:not(#a):not(#b):not(#c) body main '
CSS = f'''
{Q}h2.hj-gold{{display:none!important}}
{Q}.hm{{margin:0 0 20px;color:#1C1916;font-size:17px}}
{Q}.hm ul{{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:22px 14px;margin:0;padding:0;list-style:none}}{Q}.hm ul+ul{{grid-template-columns:repeat(6,minmax(0,1fr)) minmax(0,1fr);margin-top:26px}}
{Q}.hm li{{margin:0;padding:0;min-width:0}}{Q}.hm a{{color:inherit;text-decoration:none}}
{Q}.hm-p{{display:block;position:relative;padding:10px 0 12px;background:#FBF7EC;box-shadow:inset 0 0 0 1px #DDD0B6,0 18px 26px -24px #5b4520;text-align:center;transition:transform .16s}}{Q}.hm-p:is(:hover,:focus-visible){{transform:translateY(-6px)}}
{Q}.hm-p i{{display:block;font:500 clamp(70px,8vw,128px)/1.14 HZM,'Noto Serif KR',Batang,serif;font-style:normal}}
{Q}.hm-p b{{display:block;font-size:22px;font-weight:850;line-height:1.3;letter-spacing:-.04em}}{Q}.hm-p span{{display:block;font-size:15px;font-weight:600;color:#5E564D}}
{Q}.hm-l{{display:flex;justify-content:center;gap:0 14px;margin:0;padding:7px 0 0;font-size:15.5px;font-weight:650}}{Q}.hm-l a{{padding:5px 0;color:#5E564D}}{Q}.hm-l a:hover{{color:#B92B1C;text-decoration:underline;text-underline-offset:4px}}
{Q}.hm h3{{margin:0 0 10px;padding:0;border:0;font-size:18px;font-weight:750;color:#5E564D}}{Q}.hm h3::before{{content:none!important}}{Q}.hm ul+h3{{margin-top:28px}}
{Q}.hm .hard .hm-p{{background:#26221E;color:#F4EDDF;box-shadow:none}}{Q}.hm .hard .hm-p span{{color:#CBBFAB}}{Q}.hm ul.hard{{grid-template-columns:repeat(7,minmax(0,1fr));margin:0}}
{Q}.hm .play .hm-p{{display:flex;flex-direction:column;justify-content:center;height:calc(100% - 41px);background:#B92B1C!important;color:#fff}}{Q}.hm .play .hm-p span{{color:#fff!important}}{Q}.hm .play b{{font-size:21px}}
@media (max-width:1000px){{{Q}.hm ul,{Q}.hm ul.hard{{grid-template-columns:repeat(4,minmax(0,1fr))}}{Q}.hm-p i{{font-size:min(17vw,110px)}}}}
@media (max-width:560px){{{Q}.hm ul,{Q}.hm ul.hard{{grid-template-columns:repeat(2,minmax(0,1fr))}}{Q}.hm-p i{{font-size:96px}}{Q}.hm .play .hm-p{{min-height:150px}}}}
'''
def li(i, L):
    lid, nm = L[0], L[1]; d = gen.level(i); assert CH[nm] in {x[0] for x in d['learn']}, (nm, CH[nm]); f = B.fname(lid); g = B.GRADE.get(nm, '').replace('추천 ', '')
    return f'<li><a class="hm-p" href="{f}"><i lang="zh-Hant">{CH[nm]}</i><b>{nm}</b><span>{g + ", " if g else ""}{len(d["learn"])}자</span></a><p class="hm-l"><a href="{f}#sheet-1">쓰기</a><a href="{f}#exam">시험</a></p></li>'
def main():
    s = old = OUT.read_text(encoding='utf-8'); s = re.sub(r'<!--lv-->.*?<!--/lv-->\n?', '', s, flags=re.S); s = re.sub(r'<!--hz-menu-->.*?<!--/hz-menu-->\n?', '', s, flags=re.S)
    i = s.index('<!--/hj-hero-->') + len('<!--/hj-hero-->'); j = s.index('</main>', i); g = s[i:j]
    g = re.sub(r'<h2(?: class="[^"]*")?>', '<h2 class="hj-gold">', g); g = re.sub(r'<div class="grid(?![^"]*hj-gold)', '<div class="grid hj-gold', g)
    L = list(enumerate(gen.LEVELS)); E = [li(i, x) for i, x in L if x[1] in B.GRADE]; H = [li(i, x) for i, x in L if x[1] not in B.GRADE]; assert len(E) == 7 and len(H) == 6
    m = re.search(r'<!--hz-menu-->.*?<!--/hz-menu-->', old, re.S); font = B.serif(''.join(CH.values()), m[0] if m else '').replace('font-family:HZS', 'font-family:HZM')
    play = '<li class="play"><a class="hm-p" href="../../project/seodang/index.html"><b>한자 마법 서당</b><span>3D 놀이로 익히기</span></a></li>'
    blk = f'\n<!--hz-menu--><style>{font}{CSS}</style><div class="hm"><h3>차례차례 배우는 급</h3><ul>{"".join(E)}</ul><h3>도전하는 급</h3><ul class="hard">{"".join(H)}{play}</ul></div><!--/hz-menu-->\n'
    s = s[:i] + blk + g.lstrip('\n') + s[j:]
    s = re.sub(r'<p class="sub">.*?</p>', '<p class="sub">한국어문회 급수, 8급이 가장 쉽고 1급이 가장 어려워요.</p>', s, count=1, flags=re.S)
    if s != old: OUT.write_text(s, encoding='utf-8')
    print('한자 급수 메뉴', 'O' if s != old else '그대로')
if __name__ == '__main__': main()
