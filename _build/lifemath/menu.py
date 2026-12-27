"""생활 속 수학 메뉴(project/lifemath/index.html) 만들기 (2026-12-27)

    python3 -B _build/lifemath/menu.py     # build.py도 끝에 부름. <!--lf-menu--> 사이만 바꿈

아침에서 밤으로 흐르는 길에 다섯 곳(입체로 찍은 그림 img/h-*.webp). 원래 카드 묶음은 화면에서만 숨김 — 수학게임 메뉴·따로 사이트·모음이 읽으므로 지우지 말 것."""
import re, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
AT = dict(shop='오전 10시', change='오전 10시 30분', recipe='낮 12시', time='오후 2시', allow='저녁 8시')
def main():
    from build import rd, face, TOOLS
    p = ROOT / 'project/lifemath/index.html'; s = o = p.read_text(encoding='utf-8')
    css = re.sub(r'&(?=[ >.{:\[])', 'html:not(#z1):not(#z2):not(#z3) body main>#lf', rd('home.css'))
    it = ''.join(f'<a href="{t[0]}.html" data-g="{t[0]}"><span>{AT[t[0]]}</span><i><img src="img/h-{t[0]}.webp" width="1000" height="850" alt=""></i><b>{t[1]}</b></a>' for t in TOOLS if t[0] in AT)
    block = f'<!--lf-menu--><style>{face("lF", "su-h")}\n{css}\n</style>\n<div id="lf"><svg class="arc" viewBox="0 0 1366 430" preserveAspectRatio="none" aria-hidden="true"><path d="M40 430Q683 -150 1326 430" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="1 15" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg><i class="su"></i><i class="mo"></i><div class="hd"><strong class="tl">생활 속 수학</strong><a class="go" href="day.html">하루 이어서 하기</a></div><div class="ln">{it}</div><div class="rd"></div></div><!--/lf-menu-->\n'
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
