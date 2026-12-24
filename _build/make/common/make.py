"""만들기 공방 공용 빌드: build(폴더, 나갈 곳, own=[더할 js], ban=[범위 밖 낱말], water=물·유리·랩을 쓰면 True) — 쓰는 법은 README.md"""
import os, re, sys, json, subprocess
C = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'src'); ROOT = os.path.normpath(os.path.join(C, '..', '..', '..', '..'))
BAN = ['변인', '이(가)', '을(를)', '은(는)', '와(과)', '(으)로']
rd = lambda *a: open(os.path.join(*a), encoding='utf-8').read()
def node(js): return json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)
def build(d, out, own=(), ban=(), water=False):
    S = os.path.join(d, 'src'); c = lambda n: rd(C, n); s = lambda n: rd(S, n)
    mine = [s('data.js')] + [s(n) for n in own] + [s('flat.js'), s('scene.js')]
    js = '\n'.join([c('base.js'), mine[0], c('icons.js')] + mine[1:-2] + [c('flatkit.js'), mine[-2]] + ([c('wet.js')] if water else []) + [mine[-1], c('stage3d.js'), c('print.js'), c('app.js')])
    pg = node(mine[0] + ';console.log(JSON.stringify(WORK.page))'); ic = node(c('icons.js') + ';console.log(JSON.stringify(I))')
    li = lambda a: '<ul>' + ''.join('<li>%s</li>' % x for x in a) + '</ul>'
    css = c('app.css') + (s('own.css') if os.path.exists(os.path.join(S, 'own.css')) else '')
    rep = {'CSS': css, 'CONTACTCSS': c('contact-css.html'), 'CONTACT': c('contact.html'), 'TITLE': pg['title'], 'WHERE': pg['where'], 'DESC': pg['desc'], 'DLG': pg.get('dlg', ''),
           'PRINTS': '\n'.join('   <button type="button" class="gg-pi" data-pr="%s">%s<small>%s</small></button>' % tuple(x) for x in pg['prints']),
           'TEACH': '   %s\n   <h2>이 자료에서 정한 것</h2>\n   %s' % (li(pg['teach']), li(pg['ours'])),
           'FOOT': ' '.join('<span class="gg-ib">%s</span>' % x for x in pg['foot'])}
    rep.update(ic); page = c('page.html')
    page = re.sub(r'\{\{(\w+)\}\}', lambda m: rep[m.group(1)] if m.group(1) != 'JS' else m.group(0), page).replace('{{JS}}', js)
    emo = {x for x in page if 0x1F000 <= ord(x) <= 0x1FAFF or 0x2600 <= ord(x) <= 0x27BF}; assert not emo, ('이모지', emo)
    txt = re.sub(r'/\*.*?\*/', '', '\n'.join(mine), flags=re.S)
    for w in BAN + list(ban): assert w not in txt, ('쓰지 않는 말', w, txt[max(0, txt.index(w) - 30):txt.index(w) + 30] if w in txt else '')
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, out); os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    open(out, 'w', encoding='utf-8').write(page); print('wrote', os.path.normpath(out), len(page.encode()), 'bytes')
