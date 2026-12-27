"""수학 교구실 메뉴(project/mathtools/index.html) 만들기 (2026-12-26)

    python3 _build/mathtools/menu.py     # build.py도 끝에 부름. <!--mt-menu--> 사이만 바꿈

세 가지로 고름: 교구 꺼내기(책상) · 수업 장면(scenes.py) · 수 하나로. 원래 카드 묶음은 화면에서만 숨김 — 수학게임 메뉴·따로 사이트·모음이 읽으므로 지우지 말 것."""
import re, sys, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
def main():
    from build import T, ORDER, GR, SKIN, SC, fnt, hangul, rd
    p = ROOT / 'project/mathtools/index.html'; s = o = p.read_text(encoding='utf-8')
    css = re.sub(r'&(?=[ >.{:\[])', 'html:not(#z1):not(#z2):not(#z3) body main>#mt', rd('home.css'))
    ms = [dict(i=k, n=j + 1, t=n, g=g, q=q[0][0], s=q[0][1], k=T[k]['title'], m=SKIN[k][0], d=SKIN[k][1]) for k in ORDER for j, (n, g, q) in enumerate(SC[k])]
    dk = ''.join(f'<a href="{k}.html" data-t="{k}"><i></i><b>{T[k]["title"]}</b><span>{GR[k]}</span></a>' for k in ORDER)
    on = ''.join(f'<a href="{k}.html" data-o="{k}" style="--m:{SKIN[k][0]};--d:{SKIN[k][1]};order:{r}"><b>{T[k]["title"]}</b><span></span><i></i></a>' for k, r in (('base10', 1), ('clock', 3), ('angle', 4), ('numline', 5), ('fracbar', 6)))
    f = fnt('mtF', '교구를 꺼내요' + ''.join(T[k]['title'] for k in ORDER) + '앞뒤' + ''.join(map(chr, range(33, 127))) + ' ·−°', o)
    block = (f'<!--mt-menu--><style>{f}\n{css}\n</style>\n<div id="mt" data-t="desk"><div class="hd"><strong class="tl">교구를 꺼내요</strong><div class="tabs" role="group" aria-label="고르는 방법"><button type="button" data-tab="desk" aria-pressed="true">교구</button><button type="button" data-tab="scene" aria-pressed="false">수업 장면</button><button type="button" data-tab="one" aria-pressed="false">수 하나로</button></div></div>\n'
             f'<div class="pn dk">{dk}</div>\n<div class="pn sn"><div><div class="gr" role="group" aria-label="학년">{"".join(f"""<button type="button" data-g="{g}" aria-pressed="false">{g}학년</button>""" for g in range(1, 7))}</div><div class="sl"></div></div><div class="pv"><i></i><p></p><a href="base10.html">크게 펼치기</a></div></div>\n'
             f'<div class="pn ones"><div class="num"><b>30</b><div>{"".join(f"""<button type="button" data-v="{v}">{n}</button>""" for v, n in ((-10, "−10"), (-1, "−1"), (1, "+1"), (10, "+10")))}</div></div>{on}</div></div>\n<script>\n{rd("art.js")}\nwindow.MTM={json.dumps(ms, ensure_ascii=False, separators=(",", ":"))};\n{rd("home.js")}\n</script><!--/mt-menu-->\n')
    s = re.sub(r'<!--mt-menu-->.*?<!--/mt-menu-->\n', '', s, flags=re.S)
    s = re.sub(r'<div class="grid g3 three(?: hj-gold)?"', '<div class="grid g3 three hj-gold"', s); i = s.index('<h2 class="sec-h"'); s = s[:i] + block + s[i:]
    if s != o: p.write_text(s, encoding='utf-8')
    print('수학 교구실 메뉴', '바뀜' if s != o else '그대로')
if __name__ == '__main__': main()
