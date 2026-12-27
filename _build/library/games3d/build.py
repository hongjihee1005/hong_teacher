"""3D 게임을 모두 모은 아티팩트 파일 만들기(2026-12-25 선생님 요청, 개인 자료방의 '3D 게임 모음').
게임 원본은 고치지 않고 project/에서 복사하며 <head>에 shim.js만 넣음. 결과는 저장소에 두지 않음.
게임을 더하면 games.txt에 한 줄 + cover/<폴더>.webp(480x300 표지) → 다시 만들어 바뀐 파일만 아티팩트에 올림.
사용: python3 _build/library/games3d/build.py <폴더>"""
import base64, html, json, re, shutil, sys
from pathlib import Path
H = Path(__file__).resolve().parent; ROOT = H.parents[2]

def games():
    L = []
    for ln in (H / 'games.txt').read_text('utf-8').splitlines():
        if not ln.strip() or ln[0] == '#': continue
        i, n, k, g, w, d = [x.strip() for x in ln.split('|')]; a, z = map(int, g.split('-'))
        L.append(dict(i=i, n=n, k=k, a=a, z=z, w=w, d=d, p=f'project/{i}/index.html'))
    s = (ROOT / 'project/escape/index.html').read_text('utf-8'); E = []
    for m in re.finditer(r'<a class="card[^>]*href="([a-z-]+)-3d\.html"[^>]*>(.*?)</a>', s, re.S):
        i, b = m[1], m[2]
        n = re.sub('<[^>]+>', '', re.search(r'class="nm"[^>]*>(.*?)</span>', b, re.S)[1]).strip()
        t = [x.strip() for x in html.unescape(re.sub('<[^>]+>', '|', b)).split('|') if x.strip()]
        sub = next(x for x in t[t.index(n) + 1:] if x)
        g = re.search(r'추천 (\d)(?:~(\d))?학년', b); a = int(g[1]) if g else 5; z = int(g[2] or g[1]) if g else 6
        E.append(dict(i=i, n=n, k='방탈출', a=a, z=z, w='혼자, 모둠', d=sub.split(' · ')[0].replace('·', ', '), p=f'project/escape/{i}-3d.html'))
    ids = [x['i'] for x in L + E]; E = [dict(x, i='room-' + x['i']) if ids.count(x['i']) > 1 else x for x in E]
    return L + E

def main(out):
    out = Path(out); shutil.rmtree(out, ignore_errors=True) if (out / 'cover.js').exists() else None; G = games(); shim = (H / 'shim.js').read_text('utf-8')
    have = {f'project/{p.parent.name}/index.html' for p in (ROOT / 'project').glob('*/index.html') if 'HJRenderer' in p.read_text('utf-8', 'ignore')}
    print('[알림] 목록에 없는 3D 쪽:', sorted(have - {g['p'] for g in G}))
    CV = {}; q = 'project/guide3d/index.html'; o = out / q; o.parent.mkdir(parents=True, exist_ok=True); s = (ROOT / q).read_text('utf-8'); m = re.search(r'<head[^>]*>', s); o.write_text(s[:m.end()] + '<script>' + shim.replace('@PATH@', q) + '</script>' + s[m.end():], 'utf-8')   # 놀이 설명서
    for g in G:
        src = ROOT / g['p']; o = out / g['p']; o.parent.mkdir(parents=True, exist_ok=True); s = src.read_text('utf-8')
        m = re.search(r'<head[^>]*>', s); assert m, g['p']
        o.write_text(s[:m.end()] + '<script>' + (shim if 'guide3d/index.html' in s else re.sub(r'(?m)^ var gm=.*\n', '', shim)).replace('@PATH@', g['p']) + '</script>' + s[m.end():], 'utf-8')
        if src.name == 'index.html':
            for f in src.parent.iterdir():
                if f.is_dir(): shutil.copytree(f, o.parent / f.name, dirs_exist_ok=True)   # 목소리 v/ 따위
                elif f.name != 'index.html': shutil.copy(f, o.parent / f.name)
        c = g['i'] if g['k'] != '방탈출' else Path(g['p']).stem[:-3]
        f = H / 'cover' / (('escape-' if (H / 'cover' / f'escape-{c}.webp').exists() and g['k'] == '방탈출' else '') + c + '.webp')
        CV[g['i']] = 'data:image/webp;base64,' + base64.b64encode(f.read_bytes()).decode()
    (out / 'cover.js').write_text('window.CV=' + json.dumps(CV, indent=0), 'utf-8')
    # 맞춤법 빵집 목소리 210개는 학년마다 하나로 묶음(한 번에 올릴 수 있는 파일 수가 정해져 있음)
    b = out / 'project/bread'; h = b / 'index.html'; s = h.read_text('utf-8'); a = 'v/${i+1}-${e+1}.js'; assert s.count(a) == 1
    h.write_text(s.replace(a, 'v/${i+1}.js'), 'utf-8')
    for n in range(1, 7):
        L = sorted((b / 'v').glob(f'{n}-*.js')); assert len(L) == 30, (n, len(L))
        (b / f'v/{n}.js').write_text(';\n'.join(x.read_text('utf-8') for x in L), 'utf-8'); [x.unlink() for x in L]
    (out / 'common/lib').mkdir(parents=True, exist_ok=True); shutil.copy(ROOT / 'common/lib/three.min.js', out / 'common/lib'); shutil.copy(ROOT / '_build/logo/logo96.webp', out / 'logo.webp')
    s = (H / 'page.html').read_text('utf-8').replace('@N@', str(len(G))).replace('@DATA@', json.dumps(G, ensure_ascii=False).replace('<', '\\u003c'))
    (out / 'index.html').write_text(s, 'utf-8'); print(len(G), '가지', out)

if __name__ == '__main__': main(sys.argv[1])
