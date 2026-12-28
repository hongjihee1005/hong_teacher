"""우리 반 그래프 메뉴(project/classgraph/index.html) 만들기 (2026-12-27)

    python3 -B _build/classgraph/menu.py     # build.py도 끝에 부름. <!--cg-menu--> 사이만 바꿈

묻기 → 나타내기 → 알리기 → 그려 보기 네 자리에 이 기기의 우리 반 자료(없으면 예시)가 그대로 보임.
원래 카드 묶음은 화면에서만 숨김 — 수학게임 메뉴·따로 사이트·모음이 읽으므로 지우지 말 것."""
import re, sys, base64, pathlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
def main():
    from build import STEP, rd, floor, face
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    p = ROOT / 'project/classgraph/index.html'; s = o = p.read_text(encoding='utf-8')
    css = re.sub(r'&(?=[ >.{:\[])', 'html:not(#z1):not(#z2):not(#z3) body main>#cg', rd('home.css')).replace('{FLOOR}', floor())
    W = dict(survey='친구들에게 물어보고 하나씩 놓아요', graph='줄을 세우면 그래프가 돼요', news='신문으로 만들어 붙여요', sheet='빈 활동지에 손으로 그려요')
    pic = lambda n, z: f'<img src="data:image/webp;base64,{base64.b64encode((HERE / f"pic/{n}.webp").read_bytes()).decode()}" alt="" style="--z:{z}">'
    f = face('cgF', 'su-h')   # 우리 반 자료의 이름도 그림에 나와서 글꼴을 통째로
    block = (f'<!--cg-menu--><style>{f}\n{css}\n</style>\n<div id="cg"><div class="hd"><strong class="tl"></strong><div class="mk" role="group" aria-label="세는 물건"><button type="button" data-mk="dot" aria-label="붙임딱지"></button><button type="button" data-mk="shoe" aria-label="실내화"></button></div><a class="pg" href="picto.html"><i>{pic("straw", 1)}{pic("straw", 1)}{pic("straw", .6)}{pic("straw", .6)}{pic("straw", .6)}</i><b>그림그래프 만들기</b></a></div>\n<div class="ln">'
             + ''.join(f'<a href="{a}.html" data-s="{a}"><i></i><b>{b}</b><span>{W[a]}</span></a>' for a, b, c in STEP) + f'</div></div>\n<script>\n{rd("core.js")}\n{rd("home.js")}\n</script><!--/cg-menu-->\n')
    s = re.sub(r'<!--cg-menu-->.*?<!--/cg-menu-->\n', '', s, flags=re.S)
    s = re.sub(r'<div class="grid g3 three(?: hj-gold)?"', '<div class="grid g3 three hj-gold"', s, count=1); i = s.index('<div class="grid g3 three hj-gold"'); s = s[:i] + block + s[i:]
    if s != o: p.write_text(s, encoding='utf-8')
    print('우리 반 그래프 메뉴', '바뀜' if s != o else '그대로')
if __name__ == '__main__': main()
