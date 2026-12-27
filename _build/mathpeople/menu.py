"""수학자 이야기 메뉴(project/mathpeople/index.html) 만들기 (2026-12-27)

    python3 -B _build/mathpeople/menu.py     # build.py도 끝에 부름. <!--mp-menu--> 사이만 바꿈

옛날로 가는 길: 멀리 있을수록 옛날(입체 그림 art3d/land.js). 원래 카드 묶음은 화면에서만 숨김 — 수학게임 메뉴·따로 사이트·모음이 읽으므로 지우지 말 것."""
import re, sys, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
PTS = json.loads((HERE / 'art3d/pts.json').read_text())   # 장소마다 [바닥 가운데 왼쪽%, 바닥 위%, 꼭대기 위%, 너비%] — art3d/land.js가 그림과 함께 만듦
FLAG = '<svg class="fl" viewBox="0 0 32 46" aria-hidden="true"><path d="M4 44V4" stroke="#6b4a2a" stroke-width="4" stroke-linecap="round"/><path d="M5 4H30L23 13L30 22H5Z" fill="#C2503F"/></svg>'
def road(k, nm, w, h):
    s = f'<div class="ld {k}"><img src="img/{k}.webp" width="{w}" height="{h}" alt="" draggable="false">'
    for i, n in nm.items():
        x, y, t, q = PTS[k][i]; y += .5 if k == 'wide' else .25
        s += f'<a href="{i}.html" data-id="{i}" style="left:{x - q / 2 - 1:.2f}%;top:{t:.2f}%;width:{q + 2:.2f}%;height:{y - t:.2f}%">{FLAG}<b>{n}</b></a>'
    return s + '</div>'
def main():
    from build import rd, face, PEOPLE
    p = ROOT / 'project/mathpeople/index.html'; s = o = p.read_text(encoding='utf-8'); nm = {x['id']: x['name'] for x in PEOPLE}
    css = re.sub(r'&(?=[ >.{:\[])', 'html:not(#z1):not(#z2):not(#z3) body main>#ppl', rd('home.css')).replace('#fa)', '#ppl)')
    block = f'<!--mp-menu--><style>{face("hF", "su-h")}\n{css}\n</style>\n<div id="ppl"><strong class="tl">수학자 이야기</strong>{road('wide', nm, 2560, 1312)}{road('tall', nm, 1080, 2826)}</div>\n<script>\n{rd("home.js")}\n</script><!--/mp-menu-->\n'
    s = re.sub(r'<!--mp-menu-->.*?<!--/mp-menu-->\n', '', s, flags=re.S)
    s = re.sub(r'<div class="grid g3([^"]*?)(?: hj-gold)?"', r'<div class="grid g3\1 hj-gold"', s)
    i = s.index('<!--/hj-hero-->\n') + len('<!--/hj-hero-->\n'); s = s[:i] + block + s[i:]
    if s != o: p.write_text(s, encoding='utf-8')
    print('수학자 이야기 메뉴', '바뀜' if s != o else '그대로')
if __name__ == '__main__': main()
