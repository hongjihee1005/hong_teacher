#!/usr/bin/env python3
"""claude.ai 아티팩트판(반편성 도우미 · 예산요구서 근거 찾기) — 사이트 쪽에서 위 막대의 링크만 실제 주소로 바꿈.
    python3 -B _build/work/artifact.py <폴더>     # <폴더>/assign/index.html · <폴더>/budget/index.html
두 쪽을 고치면 다시 만들어 같은 아티팩트에 index.html만 올릴 것(저절로 바뀌지 않음). 개인 방 그림판은 뺌."""
import pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
SITE = 'https://hongjihee1005.github.io/hong_teacher/work/'
def make(rel):
    s = (ROOT / 'work' / rel / 'index.html').read_text(encoding='utf-8')
    m = re.search(r'<!--w-bar-->.*?<!--/w-bar-->', s, re.S); b = m[0]
    b, n = re.subn(r'<a href="\.\./private/.*?</a>', '', b, flags=re.S)
    b = re.sub(r'href="\.\./([^"]*)"', lambda k: f'href="{SITE}{k[1]}" target="_blank" rel="noopener"', b)
    s = s[:m.start()] + b + s[m.end():]
    left = re.findall(r'(?:href|src)="(?!https?:|#|data:|\$)[^"]+"', re.sub(r'<script.*?</script>', '', s, flags=re.S))
    if n != 1 or left: sys.exit(f'[문제] {rel}: 개인 방 {n}, 남은 상대 주소 {left}')
    return s
if __name__ == '__main__':
    out = pathlib.Path(sys.argv[1])
    for name, rel in (('assign', 'class-assign'), ('budget', 'budget')):
        p = out / name / 'index.html'; p.parent.mkdir(parents=True, exist_ok=True); p.write_text(make(rel), encoding='utf-8'); print(p, p.stat().st_size)
