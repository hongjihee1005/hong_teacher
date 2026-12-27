"""수학 퀴즈쇼 메뉴(project/quizshow/index.html) 만들기 (2026-12-27)

    python3 -B _build/quizshow/menu.py     # build.py도 끝에 부름. <!--qs-menu--> 사이만 바꿈

방 하나에 서랍장(또는 가려진 그림 셋)과 열기구(또는 구슬 병). 고른 모양이 메뉴와 모든 판에 함께 쓰임.
원래 카드 묶음은 화면에서만 숨김 — 수학게임 메뉴·따로 사이트·모음이 읽으므로 지우지 말 것."""
import re, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
def main():
    from build import rd, grain, face
    p = ROOT / 'project/quizshow/index.html'; s = o = p.read_text(encoding='utf-8')
    css = re.sub(r'&(?=[ >.{:\[])', 'html:not(#z1):not(#z2):not(#z3) body main>#qs', rd('home.css')).replace('{GRAIN}', 'var(--gr)')
    G = [('low', '1~2학년', 'p013'), ('mid', '3~4학년', 'p016'), ('high', '5~6학년', 'p033')]; V = [('e', '쉬움'), ('', '보통'), ('h', '도전')]
    col = ''.join(f'<section class="k k{i}"><strong>{n}</strong><i class="fm" data-i="{pic}"></i>' + ''.join(f'<a href="{g}{v}.html" data-b="{g}{v}" aria-label="{n} {l}"><b>{l}</b><u></u></a>' for v, l in V) + '</section>' for i, (g, n, pic) in enumerate(G))
    block = (f'<!--qs-menu--><style>{face("qF", "su-h")}\n#qs{{--gr:{grain()}}}\n{css}\n</style>\n<div id="qs"><div class="l"><strong class="tl">수학 퀴즈쇼</strong><div class="sw" id="qsS"></div><div class="sb" id="qsV"></div></div>\n<div class="r"><div class="sw" id="qsB"></div><div class="ca">{col}<a class="my" href="my.html" data-b="my"><b>우리 반 문제 만들기</b><u></u></a></div></div></div>\n<script>\n{rd("look.js")}\n{rd("home.js")}\n</script><!--/qs-menu-->\n')
    s = re.sub(r'<!--qs-menu-->.*?<!--/qs-menu-->\n', '', s, flags=re.S)
    s = s.replace('<div class="grid g3 three"', '<div class="grid g3 three hj-gold"'); i = s.index('<!--/hj-hero-->\n') + len('<!--/hj-hero-->\n'); s = s[:i] + block + s[i:]
    if s != o: p.write_text(s, encoding='utf-8')
    print('수학 퀴즈쇼 메뉴', '바뀜' if s != o else '그대로')
if __name__ == '__main__': main()
