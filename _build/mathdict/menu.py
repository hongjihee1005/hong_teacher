"""그림 수학 사전 메뉴(project/mathdict/index.html) 만들기 (2026-12-27)

    python3 -B _build/mathdict/menu.py     # build.py도 끝에 부름. <!--mp-menu--> 사이만 바꿈

책상 위에 펼친 책의 차례: 장소 스물두 곳(누르면 그 장소가 펼쳐짐)과 가나다 낱말. 오른쪽 색인표로 학년을 고름. 원래 카드 묶음은 화면에서만 숨김 — 수학게임 메뉴와 모음이 읽으므로 지우지 말 것."""
import re, sys, html, pathlib
from urllib.parse import quote
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
CHO = 'ㄱㄱㄴㄷㄷㄹㅁㅂㅂㅅㅅㅇㅈㅈㅊㅋㅌㅍㅎ'
def main():
    from build import rd, face, PLACES, TERMS
    from PIL import Image
    p = ROOT / 'project/mathdict/index.html'; s = o = p.read_text(encoding='utf-8'); G = {t['w']: t['g'] for t in TERMS}; e = html.escape; u = lambda w: 'book.html#' + quote(w)
    css = re.sub(r'&(?=[ >.{:\[])', 'html:not(#z1):not(#z2):not(#z3) body main>#dic', rd('home.css')).replace('#fa)', '#dic)')
    tab = '<nav class="gt" aria-label="학년 고르기">' + ''.join(f'<button type="button" data-g="{g}" aria-pressed="{"false" if g else "true"}">{g or "모두"}</button>' for g in range(7)) + '</nav>'
    pl = ''
    for i, n, W in PLACES:
        w, h = Image.open(ROOT / f'project/mathdict/img/t-{i}.webp').size
        pl += f'<li data-g="{"".join(sorted({str(G[x]) for x in W}))}"><a class="im" href="book.html#{i}"><img src="img/t-{i}.webp" width="{w}" height="{h}" alt="" draggable="false"><b>{n}</b></a><p>' + ''.join(f'<a href="{u(x)}" data-g="{G[x]}">{e(x)}</a>' for x in W) + '</p></li>'
    ab = {}
    for t in sorted(TERMS, key=lambda t: t['w']): ab.setdefault(CHO[(ord(t['w'][0]) - 0xAC00) // 588], []).append(t)
    ix = ''.join(f'<div><h3>{c}</h3><p>' + ''.join(f'<a href="{u(t["w"])}" data-g="{t["g"]}">{e(t["w"])}</a>' for t in L) + '</p></div>' for c, L in ab.items())
    block = f'''<!--mp-menu--><style>{face("hF", "su-h")}\n{css}\n</style>
<div id="dic"><div class="bk"><div class="hd"><strong class="tl">그림 수학 사전</strong><a class="qz" href="quiz.html">낱말 맞히기</a></div>{tab}<ul class="pl">{pl}</ul><div class="ix"><h2>가나다로 찾기</h2>{ix}</div></div></div>
<script>\n{rd("home.js")}\n</script><!--/mp-menu-->\n'''
    s = re.sub(r'<!--mp-menu-->.*?<!--/mp-menu-->\n', '', s, flags=re.S)
    s = re.sub(r'<div class="grid g3([^"]*?)(?: hj-gold)?"', r'<div class="grid g3\1 hj-gold"', s)
    i = s.index('<!--/hj-hero-->\n') + len('<!--/hj-hero-->\n'); s = s[:i] + block + s[i:]
    if s != o: p.write_text(s, encoding='utf-8')
    print('그림 수학 사전 메뉴', '바뀜' if s != o else '그대로')
if __name__ == '__main__': main()
