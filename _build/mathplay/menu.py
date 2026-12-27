"""교실 수학 놀이 메뉴(project/mathplay/index.html) 만들기 (2026-12-27)

    python3 -B _build/mathplay/menu.py     # build.py도 끝에 부름. <!--mp-menu--> 사이만 바꿈

위에서 본 교실: 칠판(반 전체)·둘이 앉은 책상·모둠 책상. 원래 카드 묶음은 화면에서만 숨김 — 수학게임 메뉴·따로 사이트·모음이 읽으므로 지우지 말 것."""
import re, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
def main():
    from build import rd, face, GAMES
    p = ROOT / 'project/mathplay/index.html'; s = o = p.read_text(encoding='utf-8'); N = {t[0]: t[1] for t in GAMES}
    css = re.sub(r'&(?=[ >.{:\[])', 'html:not(#z1):not(#z2):not(#z3) body main>#mp', rd('home.css'))
    a = lambda k: f'<a href="{k}.html" data-g="{k}"><i></i><b>{N[k]}</b></a>'
    block = f'<!--mp-menu--><style>{face("pF", "su-h")}\n{css}\n</style>\n<div id="mp"><div class="fw"></div><div class="wl"><div class="ti"><strong class="tl">교실 수학 놀이</strong><em>반 전체가 함께</em></div>{a("bingo")}{a("bignum")}</div><div class="fr"><section class="s2"><em>둘이서</em><div>{a("fracwar")}{a("area")}</div></section><section class="s3"><em>모둠이서</em><div>{a("race")}{a("pairs")}{a("domino")}</div></section></div></div>\n<script>\n{rd("art.js")}\n{rd("home.js")}\n</script><!--/mp-menu-->\n'
    s = re.sub(r'<!--mp-menu-->.*?<!--/mp-menu-->\n', '', s, flags=re.S)
    s = re.sub(r'<div class="grid g3([^"]*?)(?: hj-gold)?"', r'<div class="grid g3\1 hj-gold"', s)
    i = s.index('<!--/hj-hero-->\n') + len('<!--/hj-hero-->\n'); s = s[:i] + block + s[i:]
    if s != o: p.write_text(s, encoding='utf-8')
    print('교실 수학 놀이 메뉴', '바뀜' if s != o else '그대로')
if __name__ == '__main__': main()
