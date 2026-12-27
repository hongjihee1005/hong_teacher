"""수학 보드게임 메뉴(project/mathboard/index.html) 만들기 (2026-12-27)

    python3 -B _build/mathboard/menu.py     # build.py도 끝에 부름. <!--mb2-menu--> 사이만 바꿈

위에서 본 농장: 꽃밭·사과 상자·울타리 목장. 원래 카드 묶음은 화면에서만 숨김 — 수학게임 메뉴·따로 사이트·모음이 읽으므로 지우지 말 것."""
import re, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
def main():
    from build import rd, face, GAMES
    p = ROOT / 'project/mathboard/index.html'; s = o = p.read_text(encoding='utf-8')
    css = re.sub(r'&(?=[ >.{:\[])', 'html:not(#z1):not(#z2):not(#z3) body main>#fa', rd('home.css')).replace('#fa', '#fam')
    a = lambda t: f'<a href="{t["id"]}.html" data-g="{t["id"]}"><b>{t["title"]}</b><i></i><em></em></a>'
    block = f'<!--mb2-menu--><style>{face("bF", "su-h")}\n{css}\n</style>\n<div id="fam"><strong class="tl">수학 보드게임</strong><div class="gs">{"".join(map(a, GAMES))}</div></div>\n<script>\n{rd("art.js")}\n{rd("home.js")}\n</script><!--/mb2-menu-->\n'
    s = re.sub(r'<!--mb2-menu-->.*?<!--/mb2-menu-->\n', '', s, flags=re.S)
    s = re.sub(r'<div class="grid g3([^"]*?)(?: hj-gold)?"', r'<div class="grid g3\1 hj-gold"', s)
    for t in GAMES: s = re.sub(rf'(href="{t["id"]}\.html"><span class="ico">[^<]*</span><span class="nm">)[^<]*(</span><small>).*?(</small>)', lambda m: m[1] + t['title'] + m[2] + t['desc'].rstrip('.') + ' · ' + t['rec'].replace(', ', ' · ', 1) + m[3], s)
    i = s.index('<!--/hj-hero-->\n') + len('<!--/hj-hero-->\n'); s = s[:i] + block + s[i:]
    if s != o: p.write_text(s, encoding='utf-8')
    print('수학 보드게임 메뉴', '바뀜' if s != o else '그대로')
if __name__ == '__main__': main()
