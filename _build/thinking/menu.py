"""사고력 수학 메뉴(project/thinking/index.html)의 연습장 만들기 (2026-12-26)

    python3 _build/thinking/menu.py     # build.py도 끝에 부름. <!--th-menu--> 사이만 바꿈

그림은 art.py, 모양 menu.css, 동작 menu.js. 원래 카드 묶음은 화면에서만 숨김 — 수학게임 메뉴·따로 사이트·모음이 읽으므로 지우지 말 것."""
import re, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
def block(old):
    import art
    from build import AREAS, LV, ACC, PAPER, fnt
    rd = lambda n: (HERE / n).read_text(encoding='utf-8').strip()
    cells = ''.join(f'<a href="{A["id"]}.html" data-a="{A["id"]}" style="--c:{ACC[A["id"]]}"><svg viewBox="0 0 250 170" aria-hidden="true">{getattr(art, A["id"])(ACC[A["id"]])}</svg><b>{A["title"]}</b><i aria-hidden="true">{"<u></u>" * 5}</i></a>\n' for A in AREAS)
    cells += f'<a class="td" href="pattern.html"><svg viewBox="0 0 250 170" aria-hidden="true">{art.PENCIL}</svg><b>오늘의 한 문제</b><small></small></a>\n'
    css = re.sub(r'&(?=[ .{:])', 'html:not(#z1):not(#z2):not(#z3) body main>#tb', rd('menu.css')).replace('{GRID}', PAPER['GRID']).replace('{SPIRAL}', PAPER['SPIRAL'])
    lv = ''.join(f'<button type="button" data-l="{i}" aria-pressed="false">{nm}<small>{r}</small></button>' for i, nm, r in LV)
    return (f'<!--th-menu--><style>{fnt("tbF", "사고력 수학 오늘의 한 문제" + "".join(A["title"] for A in AREAS), "gb-b", old)}{fnt("tbN", "0123456789+?□ ", "su-b", old)}\n{css}\n</style>\n'
            f'<div id="tb"><div class="sh"><div class="t"><p aria-hidden="true">사고력 수학</p><div class="lv" role="group" aria-label="단계 고르기">{lv}</div></div>\n<div class="g">\n{cells}</div></div></div>\n<script>\n{rd("menu.js")}\n</script><!--/th-menu-->\n')
def main():
    p = ROOT / 'project/thinking/index.html'; s = o = p.read_text(encoding='utf-8')
    s = re.sub(r'<!--th-menu-->.*?<!--/th-menu-->\n', '', s, flags=re.S)
    i = s.index('<div class="grid g3'); j = s.index('>', i) + 1
    s = s[:i] + block(o) + '<div class="grid g3 hj-gold">' + s[j:]
    if s != o: p.write_text(s, encoding='utf-8')
    print('사고력 수학 메뉴', '바뀜' if s != o else '그대로')
if __name__ == '__main__': main()
