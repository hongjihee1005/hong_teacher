"""어림 왕 메뉴(project/estimate/index.html) 만들기 (2026-12-27)

    python3 -B _build/estimate/menu.py     # build.py도 끝에 부름. <!--es-menu--> 사이만 바꿈

시장 좌판이나 들판에 놓인 다섯 가지가 곧 메뉴, 아래로 줄자가 지나감. 원래 카드 묶음은 화면에서만 숨김 — 수학게임 메뉴·따로 사이트·모음이 읽으므로 지우지 말 것."""
import re, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
def main():
    from build import rd, face, TOOLS
    p = ROOT / 'project/estimate/index.html'; s = o = p.read_text(encoding='utf-8')
    css = re.sub(r'&(?=[ >.{:\[])', 'html:not(#z1):not(#z2):not(#z3) body main>#es', rd('home.css'))
    it = ''.join(f'<a href="{t[0]}.html" data-g="{t[0]}"><i></i><b>{t[1].replace(" 어림", "")}</b><small></small></a>' for t in TOOLS)
    block = f'<!--es-menu--><style>{face("eF", "su-h")}\n{css}\n</style>\n<div id="es"><div class="hd"><strong class="tl">어림 왕</strong><div id="esP"></div></div><div class="ln">{it}</div><div class="tp"><i id="esC"></i></div></div>\n<script>\n{rd("art.js")}\n{rd("home.js")}\n</script><!--/es-menu-->\n'
    s = re.sub(r'<!--es-menu-->.*?<!--/es-menu-->\n', '', s, flags=re.S)
    s = re.sub(r'<div class="grid g3([^"]*?)(?: hj-gold)?"', r'<div class="grid g3\1 hj-gold"', s); i = s.index('<!--/hj-hero-->\n') + len('<!--/hj-hero-->\n'); s = s[:i] + block + s[i:]
    if s != o: p.write_text(s, encoding='utf-8')
    print('어림 왕 메뉴', '바뀜' if s != o else '그대로')
if __name__ == '__main__': main()
