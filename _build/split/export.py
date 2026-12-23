"""게시할 때 사이트를 둘로 나눈다. (2026-12-24, 선생님 요청 — GitHub Pages 한 사이트는 1GB까지)

원본은 모두 이 저장소에 그대로 두고, 게시할 폴더만 갈라 만든다.
  python3 _build/split/export.py new  <이 저장소> <만들 폴더>   옮긴 폴더만 담은 새 사이트(hong_teacher2)
  python3 _build/split/export.py main <이 저장소의 복사본>       그 자리에서 옮긴 폴더를 '새 주소로 넘기는 쪽'으로 바꿈
main은 파일을 지우므로 작업 폴더에서 돌리지 말 것(--yes가 있어야 돈다, Actions에서만 씀).
"""
import json, os, posixpath, re, shutil, sys
from pathlib import Path

HOST = 'https://hongjihee1005.github.io/'
MAIN, NEW = HOST + 'hong_teacher/', HOST + 'hong_teacher2/'
MOVED = ('craft', 'project/escape', 'project/changche')
ROOT_JS = "root=location.origin+(i>=0?location.pathname.slice(0,i+13):'')+'/'"


def moved(p):
    return any(p == m or p.startswith(m + '/') for m in MOVED)


def resolve(base, ref):
    """base 폴더에서 본 상대 주소 → 저장소 안 경로(밖으로 나가면 None)"""
    path = re.split(r'[?#]', ref, maxsplit=1)[0]
    r = posixpath.normpath(posixpath.join(base, path))
    return None if r.startswith('..') else r


def absolute(site, base, ref):
    path = re.split(r'[?#]', ref, maxsplit=1)[0]
    r = resolve(base, ref)
    r = '' if r == '.' else r
    return site + r + ('/' if path.endswith('/') and r else '') + ref[len(path):]


def for_new(s, rel):
    """옮긴 쪽: 새 사이트에 없는 곳으로 가는 '../…' 주소를 원래 사이트 주소로"""
    base = posixpath.dirname(rel)

    def f(m):
        r = resolve(base, m[2])
        return m[0] if r is None or moved(r) else m[1] + absolute(MAIN, base, m[2])
    s = re.sub(r'''(["'`(])((?:\.\./)+[^"'`)\s<>]*)''', f, s)
    for d in MOVED:
        s = s.replace(MAIN + d + '/', NEW + d + '/')
    return s.replace(ROOT_JS, "root='" + MAIN + "'")


def for_main(s, rel):
    """남은 쪽: 옮긴 곳으로 가는 링크를 새 주소로(안내 쪽을 거치지 않게)"""
    base = posixpath.dirname(rel)

    def f(m):
        if re.match(r'[a-z][a-z0-9+.-]*:|//|#|/', m[2], re.I):
            return m[0]
        r = resolve(base, m[2])
        return m[1] + absolute(NEW, base, m[2]) if r and moved(r) else m[0]
    s = re.sub(r'''(\bhref=["'])([^"'\s<>]+)''', f, s)
    for d in MOVED:
        s = s.replace(MAIN + d + '/', NEW + d + '/')
    return s


def stub(url):
    return ('<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="robots" content="noindex">'
            '<meta name="viewport" content="width=device-width,initial-scale=1"><title>자료를 옮겼어요</title>'
            f'<link rel="canonical" href="{url}"><script>location.replace({json.dumps(url)}+location.search+location.hash)</script>'
            f'<meta http-equiv="refresh" content="2; url={url}"></head>'
            f'<body style="font-family:sans-serif;padding:40px;text-align:center"><p>자료를 새 주소로 옮겼어요.</p><p><a href="{url}">새 주소로 가기</a></p></body></html>\n')


def p404(here, other, to_other):
    """없는 주소: 다른 사이트에 있을 자료면 그쪽으로. to_other = 옮긴 폴더일 때 넘길지(main) 아닐 때 넘길지(new)"""
    name = here[len(HOST) - 1:]
    return ('<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>찾는 자료가 없어요</title><script>'
            f'(function(){{var b={json.dumps(name)},p=location.pathname;if(p.indexOf(b)!==0)return;p=p.slice(b.length);'
            f'var m=/^({"|".join(MOVED).replace("/", chr(92) + "/")})(\\/|$)/.test(p);if(m==={"true" if to_other else "false"})location.replace({json.dumps(other)}+p+location.search+location.hash)}})()'
            '</script></head><body style="font-family:sans-serif;padding:40px;text-align:center"><h1 style="font-size:24px">찾는 자료가 없어요</h1>'
            f'<p><a href="{MAIN}">초등교사 홍지희 자료실 첫 화면으로</a></p></body></html>\n')


def make_new(src, out):
    n = 0
    for d in MOVED:
        for p in sorted((src / d).rglob('*')):
            if not p.is_file():
                continue
            rel = p.relative_to(src).as_posix()
            q = out / rel
            q.parent.mkdir(parents=True, exist_ok=True)
            if p.suffix == '.html':
                q.write_bytes(for_new(p.read_bytes().decode('utf-8'), rel).encode('utf-8'))
            else:
                shutil.copyfile(p, q)
            n += 1
        if not (out / d / 'index.html').exists():
            sys.exit(f'[문제] {d}/index.html이 없습니다.')
    (out / 'index.html').write_text(stub(MAIN), encoding='utf-8')
    (out / '404.html').write_text(p404(NEW, MAIN, False), encoding='utf-8')
    (out / '.nojekyll').write_text('')
    print(f'새 사이트: 파일 {n}개')


def make_main(root):
    pages = files = links = 0
    for cur, dirs, names in os.walk(root):
        rc = Path(cur).relative_to(root).as_posix()
        if rc == '.':
            dirs[:] = [d for d in dirs if d != '.git' and d != '_build']
        for n in names:
            p = Path(cur) / n
            rel = p.relative_to(root).as_posix()
            if moved(rel):
                if p.suffix == '.html':
                    p.write_text(stub(NEW + rel), encoding='utf-8')
                    pages += 1
                else:
                    p.unlink()
                    files += 1
            elif p.suffix == '.html':
                s = p.read_bytes().decode('utf-8', 'surrogateescape')
                t = for_main(s, rel)
                if t != s:
                    p.write_bytes(t.encode('utf-8', 'surrogateescape'))
                    links += 1
    if not pages:
        sys.exit('[문제] 옮긴 폴더를 찾지 못했습니다.')
    (root / '404.html').write_text(p404(MAIN, NEW, True), encoding='utf-8')
    print(f'원래 사이트: 안내 쪽 {pages}개, 뺀 파일 {files}개, 링크 고친 쪽 {links}개')


if __name__ == '__main__':
    a = sys.argv[1:]
    if len(a) == 3 and a[0] == 'new':
        make_new(Path(a[1]).resolve(), Path(a[2]).resolve())
    elif len(a) == 3 and a[0] == 'main' and a[2] == '--yes':
        make_main(Path(a[1]).resolve())
    else:
        sys.exit(__doc__)
