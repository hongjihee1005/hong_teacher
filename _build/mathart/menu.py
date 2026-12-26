"""수학 미술 메뉴(project/mathart/index.html) 만들기 (2026-12-26)

    python3 _build/mathart/menu.py     # build.py도 끝에 부름. <!--ma-menu--> 사이만 바꿈

그림 도구 studio.js, 메뉴 home.js·home.css. 원래 카드 묶음은 화면에서만 숨김 — 수학게임 메뉴·따로 사이트·모음이 읽으므로 지우지 말 것."""
import re, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
def main():
    from build import TOOLS, MATS, fnt
    rd = lambda n: (HERE / n).read_text(encoding='utf-8').strip()
    p = ROOT / 'project/mathart/index.html'; s = o = p.read_text(encoding='utf-8')
    css = re.sub(r'&(?=[ >.{:])', 'html:not(#z1):not(#z2):not(#z3) body main>#ma', rd('home.css'))
    q = ''.join(f'<a class="q q{k}" href="{t["id"]}.html" data-go="{t["id"]}" style="--c:{t["d"]};--f:{t["fl"]}"><span><b>{t["nm"]}</b><span>{t["title"]}</span></span></a>\n' for k, t in enumerate(TOOLS))
    m = ''.join(f'<button type="button" data-m="{i}" aria-pressed="false">{svg}{n}</button>' for i, n, svg in MATS)
    block = (f'<!--ma-menu--><style>{fnt("maF", "".join(t["nm"] for t in TOOLS), "su-h", o)}\n{css}\n</style>\n<div id="ma"><canvas aria-hidden="true"></canvas>\n{q}<div class="pad"><canvas role="img" aria-label="그리는 자리. 여기에 그으면 네 가지 규칙으로 나타나요"></canvas><p class="say" role="status"></p></div>\n'
             f'<div class="mm" role="group" aria-label="재료 고르기">{m}</div><div class="ac"><button type="button" class="un">되돌리기</button><button type="button" class="cl">모두 지우기</button></div></div>\n<script>\n{rd("studio.js")}\n{rd("home.js")}\n</script><!--/ma-menu-->\n')
    s = re.sub(r'<!--ma-menu-->.*?<!--/ma-menu-->\n', '', s, flags=re.S)
    i = s.index('<div class="grid g3'); j = s.index('>', i) + 1; s = s[:i] + block + '<div class="grid g3 hj-gold">' + s[j:]
    if s != o: p.write_text(s, encoding='utf-8')
    print('수학 미술 메뉴', '바뀜' if s != o else '그대로')
if __name__ == '__main__': main()
