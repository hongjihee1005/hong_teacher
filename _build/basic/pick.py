#!/usr/bin/env python3
"""학년만 고르는 메뉴 두 쪽(일일학습 common/study/index.html · 일일수학 project/daily/index.html) — 2026-12-26 재디자인: 왼쪽 그림, 오른쪽 학년 여섯.

    python3 _build/basic/pick.py && python3 _build/theme/apply_theme.py common/study/index.html project/daily/index.html

학년마다 하는 가지를 적고, 이 기기에서 이번 달에 한 날 수를 보임. 원래 카드는 .hj-gold로 숨겨 둠(지우지 말 것)."""
import json, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parents[2]
PG = {'common/study/index.html': dict(img='../img/study.webp', key='hj-study-v1', sub='하루 한 장, 같은 날이면 우리 반 모두 같은 내용', c='#1F5FB8', bg='#DCE9FA',
        t=['수학, 교과 낱말, 속담'] * 2 + ['수학, 교과 낱말, 속담, 영어'] * 2 + ['수학, 교과 낱말, 속담, 사자성어, 영어'] * 2),
      'project/daily/index.html': dict(img='../../common/img/daily.webp', key='hj-arith-v1', sub='하루 열 문제, 같은 날이면 우리 반 모두 같은 문제', c='#B4530B', bg='#FFE3C4',
        t=['덧셈, 뺄셈', '덧셈, 뺄셈, 곱셈구구', '곱셈, 나눗셈, 분수', '큰 수의 계산, 분수, 소수', '혼합 계산, 약분과 통분', '분수와 소수의 나눗셈'])}
Q = 'html:not(#a):not(#b):not(#c) body main '
def css(c): return f'''
{Q}h2.hj-gold{{display:none!important}}{Q}.pk{{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:0 clamp(24px,4vw,64px);margin:0 0 20px;color:#17213A}}
{Q}.pk>div{{display:grid;place-items:center;border-radius:16px;background:{c['bg']};min-height:min(54vh,520px)}}{Q}.pk img{{width:min(78%,400px);height:auto}}
{Q}.pk ul{{display:grid;grid-auto-rows:1fr;margin:0;padding:0;list-style:none}}{Q}.pk li{{margin:0;padding:0;border-bottom:1px solid #CBD3DD}}{Q}.pk li:first-child{{border-top:1px solid #CBD3DD}}
{Q}.pk a{{display:flex;align-items:center;gap:22px;height:100%;min-height:68px;padding:8px 6px;color:inherit;text-decoration:none}}{Q}.pk a:is(:hover,:focus-visible){{background:{c['bg']}}}
{Q}.pk b{{font-size:28px;font-weight:850;letter-spacing:-.05em;white-space:nowrap;color:{c['c']}}}{Q}.pk span{{flex:1;min-width:0;font-size:18px;font-weight:600;line-height:1.4;letter-spacing:-.02em}}{Q}.pk i{{font-style:normal;font-size:16px;font-weight:700;color:#13784A;white-space:nowrap}}
@media (max-width:760px){{{Q}.pk{{grid-template-columns:minmax(0,1fr)}}{Q}.pk>div{{min-height:0;padding:14px;margin-bottom:14px}}{Q}.pk img{{width:180px}}{Q}.pk b{{font-size:24px}}{Q}.pk span{{font-size:16.5px}}{Q}.pk a{{gap:14px}}}}
'''
JS = '''(function(){var o={};try{o=JSON.parse(localStorage.getItem('%s')||'null')||{}}catch(e){}if('%s'==='hj-arith-v1')o=o.d||{};var d=new Date(),m=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-';document.querySelectorAll('.pk li').forEach(function(l,i){var r=o[i+1]||{},n=Object.keys(r).filter(function(k){return k.indexOf(m)===0&&(typeof r[k]!=='object'||Object.keys(r[k]).length)}).length;if(n)l.querySelector('i').textContent='이번 달 '+n+'일'})})();'''
def main():
    for f, c in PG.items():
        p = ROOT / f; s = old = p.read_text(encoding='utf-8'); s = re.sub(r'<!--bs-pick-->.*?<!--/bs-pick-->\n?', '', s, flags=re.S)
        i = s.index('<!--/hj-hero-->') + len('<!--/hj-hero-->'); j = s.index('</main>', i); g = s[i:j]
        g = re.sub(r'<h2(?: class="[^"]*")?>', '<h2 class="hj-gold">', g); g = re.sub(r'<div class="grid(?! hj-gold)', '<div class="grid hj-gold', g); g = re.sub(r'<p(?: class="(?:gsub|note)")?>(?!만든|<)(?=[^<]*</p>\s*<footer)', '<p hidden>', g)
        li = ''.join(f'<li><a href="g{k}.html"><b>{k}학년</b><span>{c["t"][k - 1]}</span><i></i></a></li>' for k in range(1, 7))
        s = s[:i] + f'\n<!--bs-pick--><style>{css(c)}</style><div class="pk"><div><img src="{c["img"]}" alt="" width="400" height="300"></div><ul>{li}</ul></div><script>{JS % (c["key"], c["key"])}</script><!--/bs-pick-->\n' + g.lstrip('\n') + s[j:]
        s = re.sub(r'<p class="sub">.*?</p>', f'<p class="sub">{c["sub"]}</p>', s, count=1, flags=re.S)
        if s != old: p.write_text(s, encoding='utf-8')
        print(f, 'O' if s != old else '그대로')
if __name__ == '__main__': main()
