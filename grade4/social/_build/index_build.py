#!/usr/bin/env python3
"""4학년 사회 학기 목록(../semN/index.html). 3학년 사회 목록의 머리(CSS)를 빌려 차시 카드만 넣습니다. 끝에 apply_theme을 입힘."""
import os, sys, re, html, importlib
sys.dont_write_bytecode = True
D = os.path.dirname(os.path.abspath(__file__)); R = os.path.normpath(D + '/../../..'); sys.path[:0] = [D, R + '/_build/theme']
import build, apply_theme as T
UNITS = {2: [('1', '민주주의와 자치'), ('2', '지역문제를 해결하고 지역을 알리는 노력'), ('3', '다양한 환경과 삶의 모습')]}
def main(sem, G=4, UNITS=UNITS, FILES=build.FILES):
    out = f'{R}/grade{G}/social/sem{sem}/index.html'; by = {}
    for f in FILES:
        if not f.startswith(f'lessons{sem}_'): continue
        for k, L in importlib.import_module(f).LESSONS.items():
            by.setdefault(k[1:].split('-')[0], []).append((k, L))
    s = T.unchrome(open(R + '/grade3/social/sem2/index.html', encoding='utf-8').read())
    s = re.sub(r'<!--hj-theme-js-->.*?<!--/hj-theme-js-->', '', s, flags=re.S)
    s = re.sub(r'<title>[^<]*</title>', f'<title>{G}학년 {sem}학기 사회</title>', s)
    a, b = s.index('<main'), s.index('<footer'); m = s[a:s.index('>', a) + 1]
    body = f'''{m}
<nav class="crumb" aria-label="현재 위치"><a class="back" href="../../../index.html">🏠 초등교사 홍지희</a><a class="back" href="../../index.html">🚀 {G}학년</a><a class="back" href="../index.html">🗺️ 사회방</a><span class="cur" aria-current="page">{sem}학기</span></nav>
<h1>{G}학년 {sem}학기 사회</h1>
<p class="sub">차시에 맞는 수업을 눌러 보세요.</p>
'''
    for u, n in UNITS[sem]:
        body += f'<h2>{u}단원 {n}</h2>\n'
        if u not in by: body += '<p class="sub">곧 열려요.</p>\n'; continue
        body += '<div class="grid">\n' + ''.join(f'<a class="card" href="{k}.html"><span class="tag">{u}단원 {L["sub"].split(" · ")[1]}</span><span class="nm">{html.escape(L["title"])}</span></a>\n' for k, L in by[u]) + '</div>\n'
    open(out, 'w', encoding='utf-8').write(s[:a] + body + s[b:]); T.apply(__import__("pathlib").Path(out)); print(out, sum(map(len, by.values())))
if __name__ == '__main__':
    for x in UNITS: main(x)
