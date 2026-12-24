"""게시할 때 사이트를 여럿으로 나눈다. (2026-12-24, 선생님 요청 — GitHub Pages 한 사이트는 1GB까지)

원본은 모두 이 저장소에 그대로 두고, 게시할 폴더만 갈라 만든다.
  python3 _build/split/export.py new [사이트] <이 저장소> <만들 폴더>   옮긴 폴더만 담은 새 사이트(사이트를 안 쓰면 hong_teacher2)
  python3 _build/split/export.py main <이 저장소의 복사본> --yes        그 자리에서 옮긴 폴더를 '새 주소로 넘기는 쪽'으로 바꿈
  python3 _build/split/export.py urls                                  살아 있어야 할 새 사이트 폴더 주소
main은 파일을 지우므로 작업 폴더에서 돌리지 말 것(Actions에서만 씀).
"""
import json, os, posixpath, re, shutil, sys
from pathlib import Path

HOST = 'https://hongjihee1005.github.io/'
MAIN = HOST + 'hong_teacher/'
SITES = {
    'hong_teacher2': ('craft', 'project/escape', 'project/changche'),
    'hong_teacher3': ('grade4', 'grade5', 'grade6'),
}
# 새 사이트가 실제로 열린 것을 확인한 뒤에 여기에 이름을 넣는다(넣어야 원래 사이트에서 빠지고 링크가 그쪽으로 감)
LIVE = tuple(x for x in os.environ.get('SPLIT_LIVE', 'hong_teacher2,hong_teacher3').split(',') if x)
# 게시하지 않는 폴더(제작용 원본)
SKIP = ('_build',) if 'hong_teacher3' in LIVE else ()
ROOT_JS = "root=location.origin+(i>=0?location.pathname.slice(0,i+13):'')+'/'"


def site_of(p, extra=None):
    """저장소 안 경로 → 그 자료를 게시하는 사이트 주소"""
    for n, ds in SITES.items():
        if (n in LIVE or n == extra) and any(p == d or p.startswith(d + '/') for d in ds):
            return HOST + n + '/'
    return MAIN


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


def fix_abs(s, extra=None):
    """원래 사이트 주소로 적어 둔 옮긴 자료 → 새 주소"""
    for n, ds in SITES.items():
        if n in LIVE or n == extra:
            for d in ds:
                s = s.replace(MAIN + d + '/', HOST + n + '/' + d + '/')
    return s


def for_new(s, rel, name):
    """옮긴 쪽: 그 사이트에 없는 곳으로 가는 '../…' 주소를 그 자료가 있는 사이트 주소로"""
    base = posixpath.dirname(rel)

    def f(m):
        r = resolve(base, m[2])
        t = r is not None and site_of(r, name)
        return m[0] if r is None or t == HOST + name + '/' else m[1] + absolute(t, base, m[2])
    s = re.sub(r'''(["'`(])((?:\.\./)+[^"'`)\s<>]*)''', f, s)
    # 학년 첫 화면에는 'korean/../../common/…'처럼 '../'로 시작하지 않고 밖으로 나가는 링크도 있음
    s = re.sub(r'''(\b(?:href|src)=["'])((?![a-z][a-z0-9+.-]*:|/|#)[^"'\s<>]*\.\./[^"'\s<>]*)''', f, s, flags=re.I)
    s = s.replace(ROOT_JS, "root='" + MAIN + "'")
    s = s.replace("location.pathname.split('/grade')[0]", "'" + MAIN[:-1] + "'")
    return fix_abs(s, name)


def for_main(s, rel):
    """남은 쪽: 옮긴 곳으로 가는 링크를 새 주소로(안내 쪽을 거치지 않게)"""
    base = posixpath.dirname(rel)

    def f(m):
        if re.match(r'[a-z][a-z0-9+.-]*:|//|#|/', m[2], re.I):
            return m[0]
        r = resolve(base, m[2])
        t = site_of(r) if r else MAIN
        return m[0] if t == MAIN else m[1] + absolute(t, base, m[2])
    s = re.sub(r'''(\bhref=["'])([^"'\s<>]+)''', f, s)
    return fix_abs(s)


def stub(url):
    return ('<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="robots" content="noindex">'
            '<meta name="viewport" content="width=device-width,initial-scale=1"><title>자료를 옮겼어요</title>'
            f'<link rel="canonical" href="{url}"><script>location.replace({json.dumps(url)}+location.search+location.hash)</script>'
            f'<meta http-equiv="refresh" content="2; url={url}"></head>'
            f'<body style="font-family:sans-serif;padding:40px;text-align:center"><p>자료를 새 주소로 옮겼어요.</p><p><a href="{url}">새 주소로 가기</a></p></body></html>\n')


def p404(here):
    """없는 주소: 다른 사이트에 있을 자료면 그쪽으로(그림·한글 파일 같은 옛 주소도)"""
    name = here[len(HOST) - 1:]
    m = {d: HOST + n + '/' for n in LIVE for d in SITES[n]}
    js = ('(function(){var b=%s,M=%s,o=%s,p=location.pathname;if(p.indexOf(b)!==0)return;p=p.slice(b.length);'
          'for(var d in M)if(p===d||p.indexOf(d+"/")===0)o=M[d];'
          'if(o.indexOf(b)<0)location.replace(o+p+location.search+location.hash)})()' % (json.dumps(name), json.dumps(m), json.dumps(MAIN)))
    return ('<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>찾는 자료가 없어요</title><script>' + js +
            '</script></head><body style="font-family:sans-serif;padding:40px;text-align:center"><h1 style="font-size:24px">찾는 자료가 없어요</h1>'
            f'<p><a href="{MAIN}">초등교사 홍지희 자료실 첫 화면으로</a></p></body></html>\n')


def make_new(name, src, out):
    n = 0
    for d in SITES[name]:
        for p in sorted((src / d).rglob('*')):
            if not p.is_file():
                continue
            rel = p.relative_to(src).as_posix()
            q = out / rel
            q.parent.mkdir(parents=True, exist_ok=True)
            if p.suffix == '.html':
                q.write_bytes(for_new(p.read_bytes().decode('utf-8', 'surrogateescape'), rel, name).encode('utf-8', 'surrogateescape'))
            else:
                shutil.copyfile(p, q)
            n += 1
        if not (out / d / 'index.html').exists():
            sys.exit(f'[문제] {d}/index.html이 없습니다.')
    (out / 'index.html').write_text(stub(MAIN), encoding='utf-8')
    (out / '404.html').write_text(p404(HOST + name + '/'), encoding='utf-8')
    (out / '.nojekyll').write_text('')
    print(f'{name}: 파일 {n}개')


def make_main(root):
    pages = files = links = 0
    for cur, dirs, names in os.walk(root):
        rc = Path(cur).relative_to(root).as_posix()
        if rc == '.':
            for d in SKIP:
                shutil.rmtree(root / d, ignore_errors=True)
            dirs[:] = [d for d in dirs if d not in ('.git', '_build')]
        for n in names:
            p = Path(cur) / n
            rel = p.relative_to(root).as_posix()
            site = site_of(rel)
            if site != MAIN:
                if p.suffix == '.html':
                    p.write_text(stub(site + rel), encoding='utf-8')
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
    (root / '404.html').write_text(p404(MAIN), encoding='utf-8')
    print(f'원래 사이트: 안내 쪽 {pages}개, 뺀 파일 {files}개, 링크 고친 쪽 {links}개')


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['new'] and len(a) in (3, 4):
        name = a[1] if len(a) == 4 else 'hong_teacher2'
        make_new(name, Path(a[-2]).resolve(), Path(a[-1]).resolve())
    elif len(a) == 3 and a[0] == 'main' and a[2] == '--yes':
        make_main(Path(a[1]).resolve())
    elif a == ['urls']:
        print('\n'.join(HOST + n + '/' + d + '/index.html' for n in LIVE for d in SITES[n]))
    else:
        sys.exit(__doc__)
