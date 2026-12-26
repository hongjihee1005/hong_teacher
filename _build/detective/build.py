#!/usr/bin/env python3
"""글 탐정 사무소(견본) → project/detective/index.html. fonttools·brotli 필요."""
import base64, io, json, pathlib, re
from fontTools import subset
from fontTools.ttLib import TTFont
H = pathlib.Path(__file__).resolve().parent; R = H.parents[1]
rd = lambda n: (H / n).read_text(encoding='utf-8')
page, css, js, case = rd('page.html'), rd('app.css'), rd('app.js'), rd('case1.js')
pic = rd('pic.svg')
chars = set(page + js + case + pic) | {chr(c) for c in range(32, 127)}
def font(name, key, w):
    f = TTFont(R / f'_build/play3d/fonts/{key}.woff2'); f.recalcTimestamp = False
    o = subset.Options(); o.layout_features = ['kern']; o.hinting = False
    s = subset.Subsetter(o); s.populate(text=''.join(sorted(chars))); s.subset(f)
    b = io.BytesIO(); f.flavor = 'woff2'; f.save(b)
    return f"@font-face{{font-family:'{name}';font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format('woff2')}}\n"
fonts = font('dtH', 'sm', 400) + font('dtB', 'gb-r', 400) + font('dtU', 'su-m', 500) + font('dtU', 'su-b', 700)
logo = 'data:image/webp;base64,' + base64.b64encode((R / '_build/logo/logo96.webp').read_bytes()).decode()
rep = {'CSS': fonts + css, 'LOGO': logo, 'SCENE': rd('scene.svg'), 'BLOT': rd('blot.svg'),
       'CASE': case + '\nwindow.PIC=' + json.dumps(pic, ensure_ascii=False) + ';', 'JS': js}
out = re.sub(r'\{\{([A-Z]+)\}\}', lambda m: rep[m[1]], page)
p = R / 'project/detective/index.html'; p.parent.mkdir(exist_ok=True); p.write_text(out, encoding='utf-8')
print(p, len(out) // 1024, 'KB')
