"""창체 자료실 사용법 project/changche/guide.html — 무엇을 언제 쓰면 좋은지 알려 주는 한 장(화면에서 바로 열기, A4 한 장 인쇄).
원본 guide/(page.html·guide.css·guide.js). 도구를 더하면 guide.js의 G에 한 줄 더할 것. python3 build_guide.py check 로 점검."""
import re, sys
import build_play, merge
from build_bell import OUT, rd
MENU = lambda: set(re.findall(r'cm-plan" href="(\w+\.html)"', rd('menu/menu.js'))) - {'guide.html'}

def check():
    a, b = MENU(), set(re.findall(r"\['(\w+\.html)'", rd('guide/guide.js')))
    if a - b: raise SystemExit(f'[문제] 사용법 guide.js에 없는 도구 {sorted(a - b)}')
    return a

def main(sets=None):
    n = len(check()); h = rd('guide/page.html'); js = lambda s: s.replace('</script', '<\\/script')
    c = sum(len(s['lessons']) for s in (sets or merge.load()[0]) if s['done'])
    for k, v in (('FONT', build_play.TF[0]), ('CSS', rd('guide/guide.css')), ('N', str(c)), ('ART', js('\n'.join(rd('art/' + f) for f in ('core.js', 'bg.js', 'props.js', 'props2.js')))), ('QR', js(rd('../class/qr.min.js'))), ('WEBP', build_play.LOGO), ('LOGO', build_play.logo_js()), ('JS', rd('guide/guide.js'))):
        assert h.count('{' + k + '}') == 1, k; h = h.replace('{' + k + '}', v)
    (OUT / 'guide.html').write_text(h, 'utf-8'); print('사용법 guide.html — 도구', n, '· 차시', c)

if __name__ == '__main__':
    if sys.argv[1:] == ['check']: print(sorted(check()))
    else: main()
