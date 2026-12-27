"""수학 마술 메뉴(project/magic/index.html)의 편지 여덟 통 만들기 (2026-12-26)

    python3 _build/magic/menu.py     # build.py도 끝에 부름. <!--ml-menu--> 사이만 바꿈

그림 art.py, 모양 menu.css, 동작 menu.js. 원래 카드 묶음은 화면에서만 숨김 — 수학게임 메뉴·따로 사이트·모음이 읽으므로 지우지 말 것."""
import re, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
NM = dict(n1089='마법의 수 1089', cards='생각한 수 맞히기', three='언제나 3', calendar='달력 마술', nine='사라진 숫자', dicetower='주사위 탑', eleven='11 곱하기 번개', predict='예언의 마방진')
RO = [-2, 1.5, -1, 2, 1.5, -1.5, 2, -2]
def main():
    import art
    from build import TRICKS, fnt
    rd = lambda n: (HERE / n).read_text(encoding='utf-8').strip()
    p = ROOT / 'project/magic/index.html'; s = o = p.read_text(encoding='utf-8')
    css = re.sub(r'&(?=[ .{:])', 'html:not(#z1):not(#z2):not(#z3) body main>#ml', rd('menu.css'))
    cells = ''.join(f'<a href="{t["id"]}.html" data-i="{t["id"]}" style="--r:{RO[k]}deg"><svg viewBox="-150 -140 300 258" aria-hidden="true">{art.letter(t["id"], k)}</svg><b>{NM[t["id"]]}</b></a>\n' for k, t in enumerate(TRICKS))
    block = (f'<!--ml-menu--><style>{fnt("mlF", "수학 마술" + "".join(NM.values()), "gb-b", o)}\n{css}\n</style>\n<div id="ml"><div class="t"><p aria-hidden="true">수학 마술</p><span role="status"></span><button type="button" hidden>모두 다시 봉하기</button></div>\n<div class="g">\n{cells}</div></div>\n<script>\n{rd("menu.js")}\n</script><!--/ml-menu-->\n')
    s = re.sub(r'<!--ml-menu-->.*?<!--/ml-menu-->\n', '', s, flags=re.S)
    i = s.index('<div class="grid g3'); j = s.index('>', i) + 1; s = s[:i] + block + '<div class="grid g3 hj-gold">' + s[j:]
    if s != o: p.write_text(s, encoding='utf-8')
    print('수학 마술 메뉴', '바뀜' if s != o else '그대로')
if __name__ == '__main__': main()
