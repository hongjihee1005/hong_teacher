#!/usr/bin/env python3
"""월별 도안 글꼴 만들기: gen_site.js가 적은 glyphs.txt의 글자만 남긴 부분 글꼴을 _build/craft/mon_fonts.js로.
    python3 _build/craft/monthly/make_fonts.py /tmp/site/glyphs.txt
원본 글꼴(주아 Jua, 나눔고딕 NanumGothic, SIL OFL 1.1)은 google/fonts 저장소에서 /tmp에 받아 씀.
OFL의 예약 이름 규칙에 맞게 부분 글꼴의 이름을 'HJ Mon Jua'·'HJ Mon Gothic'으로 바꿈. 필요: pip install fonttools brotli"""
import sys, json, base64, pathlib, urllib.request, subprocess
from fontTools.ttLib import TTFont
HERE = pathlib.Path(__file__).resolve().parent
glyphs = sys.argv[1]
FAM = [('HJ Mon Jua', 'jua/Jua-Regular.ttf', 400, 'Regular'), ('HJ Mon Gothic', 'nanumgothic/NanumGothic-Regular.ttf', 400, 'Regular'),
       ('HJ Mon Gothic', 'nanumgothic/NanumGothic-Bold.ttf', 700, 'Bold'), ('HJ Mon Gothic', 'nanumgothic/NanumGothic-ExtraBold.ttf', 800, 'ExtraBold')]
css = ''
for n, src, w, sty in FAM:
    ttf = pathlib.Path('/tmp') / src.split('/')[1]
    if not ttf.exists(): urllib.request.urlretrieve('https://raw.githubusercontent.com/google/fonts/main/ofl/' + src, ttf)
    sub = ttf.with_suffix('.sub.woff2')
    subprocess.run(['pyftsubset', str(ttf), '--text-file=' + glyphs, '--flavor=woff2', '--output-file=' + str(sub), '--layout-features=*'], check=True)
    t = TTFont(str(sub)); nm = t['name']
    for r in list(nm.names):
        if r.nameID in (1, 16, 21): nm.setName(n, r.nameID, r.platformID, r.platEncID, r.langID)
        elif r.nameID == 4: nm.setName(f'{n} {sty}', r.nameID, r.platformID, r.platEncID, r.langID)
        elif r.nameID == 6: nm.setName((n + '-' + sty).replace(' ', ''), r.nameID, r.platformID, r.platEncID, r.langID)
        elif r.nameID == 3: nm.setName(f'{n} {sty} subset', r.nameID, r.platformID, r.platEncID, r.langID)
    t.flavor = 'woff2'; t.save(str(sub))
    css += "@font-face{font-family:'%s';src:url(data:font/woff2;base64,%s) format('woff2');font-weight:%d;font-display:block}" % (n, base64.b64encode(sub.read_bytes()).decode(), w)
js = "/* 월별 도안 글꼴 — 쓰는 글자만 남기고 이름을 바꾼 부분 글꼴(원본 주아 Jua·나눔고딕 NanumGothic, 둘 다 SIL OFL 1.1 — monthly/OFL_jua.txt·OFL_nanumgothic.txt). 자동으로 만든 파일, 직접 고치지 마세요. */\n(function(){var s=document.createElement('style');s.textContent=" + json.dumps(css) + ";document.head.appendChild(s);})();\n"
(HERE.parent / 'mon_fonts.js').write_text(js, encoding='utf-8')
print('mon_fonts.js', len(js))
