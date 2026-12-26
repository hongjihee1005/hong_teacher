"""코딩 메뉴(project/coding/index.html) 만들기 (2026-12-26)

    python3 _build/coding/menu.py     # build.py도 끝에 부름. <!--cd-menu--> 사이만 바꿈

장소 그림 place.js, 메뉴 home.js·home.css. 원래 카드 묶음은 화면에서만 숨김 — 수학게임 메뉴·따로 사이트·모음이 읽으므로 지우지 말 것."""
import re, sys, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
def main():
    from build import MISSIONS, PLACES, fnt
    rd = lambda n: (HERE / n).read_text(encoding='utf-8').strip()
    p = ROOT / 'project/coding/index.html'; s = o = p.read_text(encoding='utf-8')
    css = re.sub(r'&(?=[ >.{:\[])', 'html:not(#z1):not(#z2):not(#z3) body main>#cd', rd('home.css'))
    g = ''.join(f'<a href="missions.html#m{i+1}"><u></u><b>{m["title"]}</b><i></i></a>' for i, m in enumerate(MISSIONS))
    pl = ''.join(f'<button type="button" data-pl="{k}" aria-pressed="false">{n}</button>' for k, n in PLACES)
    ms = json.dumps([dict(title=m['title'], sol=m['sol'], start=m['start']) for m in MISSIONS], ensure_ascii=False, separators=(',', ':'))
    block = (f'<!--cd-menu--><style>{fnt("cdF", "".join(n for _, n in PLACES) + " 그림", o)}\n{css}\n</style>\n<div id="cd"><canvas aria-hidden="true"></canvas>\n<div class="hd"><div><strong class="tl">모래밭 그림</strong><p>명령을 이으면 지나간 자리가 그림이 돼요</p></div><div class="pl" role="group" aria-label="어디에 그릴까요">{pl}</div></div>\n'
             f'<div class="g">{g}</div><a class="fr" href="free.html">마음대로 그리기</a></div>\n<script>\n{rd("place.js")}\n{rd("core.js")}\nwindow.CDM={ms};\n{rd("home.js")}\n</script><!--/cd-menu-->\n')
    s = re.sub(r'<!--cd-menu-->.*?<!--/cd-menu-->\n', '', s, flags=re.S)
    i = s.index('<div class="grid g3'); j = s.index('>', i) + 1; s = s[:i] + block + '<div class="grid g3 hj-gold">' + s[j:]
    s = s.replace('<span class="ico">🐢</span><span class="nm">거북이 미션</span>', '<span class="ico">🎯</span><span class="nm">그림 미션</span>').replace('<span class="h-ico" aria-hidden="true">🐢</span>코딩', '<span class="h-ico" aria-hidden="true">💻</span>코딩').replace('블록으로 거북이에게 명령을 내려 도형을 그려요.', '명령을 이어 도형을 그려요.')
    if s != o: p.write_text(s, encoding='utf-8')
    print('코딩 메뉴', '바뀜' if s != o else '그대로')
if __name__ == '__main__': main()
