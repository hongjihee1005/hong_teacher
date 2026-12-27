"""생활 속 수학 메뉴(project/lifemath/index.html) 만들기 (2026-12-27)

    python3 -B _build/lifemath/menu.py     # build.py도 끝에 부름. <!--lf-menu--> 사이만 바꿈

아침에서 밤으로 이어지는 거리: 길 하나를 사이에 두고 뒤에 둘, 앞에 셋 다섯 곳(입체로 찍은 그림 img/h-*.webp — 곳마다 생김새가 다름). 원래 카드 묶음은 화면에서만 숨김 — 수학게임 메뉴·따로 사이트·모음이 읽으므로 지우지 말 것."""
import re, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
AT = dict(shop='오전 10시', change='오전 10시 30분', recipe='낮 12시', time='오후 2시', allow='저녁 8시')
PATH = 'M-60 652C260 612 520 634 760 640C1060 648 1280 628 1500 630C1720 632 1880 652 2060 640'
GR = ('<svg class="gr" viewBox="0 0 2000 1000" preserveAspectRatio="none" aria-hidden="true"><defs>'
      '<linearGradient id="lfs"><stop offset="0" stop-color="#FBE3BE"/><stop offset=".25" stop-color="#CDE7F2"/><stop offset=".52" stop-color="#A9D5EA"/><stop offset=".72" stop-color="#E3C3B6"/><stop offset=".84" stop-color="#8F83AC"/><stop offset="1" stop-color="#3A4A78"/></linearGradient>'
      '<linearGradient id="lfa"><stop offset="0" stop-color="#C9DDA0"/><stop offset=".55" stop-color="#A9D08F"/><stop offset=".74" stop-color="#B5B78B"/><stop offset=".86" stop-color="#5E6E88"/><stop offset="1" stop-color="#33456B"/></linearGradient>'
      '<linearGradient id="lfb"><stop offset="0" stop-color="#DCE8B0"/><stop offset=".55" stop-color="#BFDD9C"/><stop offset=".74" stop-color="#CBC79A"/><stop offset=".86" stop-color="#6F7D96"/><stop offset="1" stop-color="#3C4F78"/></linearGradient>'
      '<linearGradient id="lfr"><stop offset="0" stop-color="#FFF4D8"/><stop offset=".72" stop-color="#FBE8CB"/><stop offset=".88" stop-color="#C3C3D6"/><stop offset="1" stop-color="#8E9BC0"/></linearGradient><linearGradient id="lfe"><stop offset="0" stop-color="#E9D5A8"/><stop offset=".72" stop-color="#DCC39C"/><stop offset=".88" stop-color="#8D90B0"/><stop offset="1" stop-color="#66749F"/></linearGradient></defs>'
      '<rect width="2000" height="1000" fill="url(#lfs)"/><ellipse cx="120" cy="318" rx="46" ry="46" fill="#FFD25E"/><path d="M1862 150a44 44 0 1 0 34 74a50 50 0 0 1-34-74z" fill="#FFF3C9"/>'
      + ''.join(f'<circle cx="{x}" cy="{y}" r="{q}" fill="#fff"/>' for x, y, q in ((1690, 70, 3), (1770, 130, 2.4), (1955, 90, 3), (1930, 300, 2.6), (1800, 52, 2.2), (1720, 210, 2.2))) +
      '<path d="M0 470C200 400 420 360 660 400C900 440 1000 380 1240 366C1480 352 1720 400 2000 380V1000H0z" fill="url(#lfa)"/><path d="M0 690C260 560 520 700 820 640C1100 584 1360 720 1640 640C1800 596 1920 610 2000 630V1000H0z" fill="url(#lfb)"/>'
      f'<path d="{PATH}" fill="none" stroke="url(#lfe)" stroke-width="136"/><path d="{PATH}" fill="none" stroke="url(#lfr)" stroke-width="116"/></svg>')
def main():
    from build import rd, face, TOOLS
    p = ROOT / 'project/lifemath/index.html'; s = o = p.read_text(encoding='utf-8')
    css = re.sub(r'&(?=[ >.{:\[])', 'html:not(#z1):not(#z2):not(#z3) body main>#lf', rd('home.css'))
    it = ''.join(f'<a href="{t[0]}.html" data-g="{t[0]}"><i><img src="img/h-{t[0]}.webp" width="1000" height="900" alt=""></i><span class="n"><span>{AT[t[0]]}</span><b>{t[1]}</b></span></a>' for t in TOOLS if t[0] in AT)
    block = f'<!--lf-menu--><style>{face("lF", "su-h")}\n{css}\n</style>\n<div id="lf">{GR}<div class="hd"><strong class="tl">생활 속 수학</strong><a class="go" href="day.html">하루 이어서 하기</a></div><div class="ln">{it}</div></div><!--/lf-menu-->\n'
    s = re.sub(r'<!--lf-menu-->.*?<!--/lf-menu-->\n', '', s, flags=re.S)
    s = re.sub(r'<div class="grid g3([^"]*?)(?: hj-gold)?"', r'<div class="grid g3\1 hj-gold"', s)
    if 'href="day.html"><span class="ico">' not in s:   # 숨긴 카드에도 한 장(펼침 메뉴·모음이 읽음)
        a = s.index('<a class="card room" style="--acc:#2B6FB8" href="time.html">'); b = s.index('</a>', a) + 4
        s = s[:b] + '\n<a class="card room" style="--acc:#C75B4C" href="day.html"><span class="ico">🌞</span><span class="nm">하루 이어서</span><small>가게, 계산대, 부엌, 영화관, 내 방에서 두 문제씩 풀며 하루를 보내요. · 추천 3~6학년 · 다섯 활동 이어서</small></a>' + s[b:]
    s = s.replace('활동 5가지예요', '활동 여섯 가지예요')
    i = s.index('<!--/hj-hero-->\n') + len('<!--/hj-hero-->\n'); s = s[:i] + block + s[i:]
    if s != o: p.write_text(s, encoding='utf-8')
    print('생활 속 수학 메뉴', '바뀜' if s != o else '그대로')
if __name__ == '__main__': main()
