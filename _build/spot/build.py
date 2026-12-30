#!/usr/bin/env python3
"""쉬는 시간 › 틀린 그림 찾기 학년 페이지 만들기 (2026-10-04)

    python3 _build/spot/build.py        # break/spot/g1.html ~ g6.html (+ node가 있으면 check.js로 540개 점검)

그림: spot.js(생성기, 2026-12-26 새로 그림 — 물건 OBJ 90여 가지, 장면 THEMES 8가지와 장면 안의 자리 z, 학년·단계별 90개 specs). 페이지 안에서 두 그림을 만들어 그립니다.
화면: 아래 BODY + page.css + app.js, 위 막대·글꼴·공통 도구는 _build/break/. 공통 덮개는 입히지 않습니다.
고친 뒤 루트에서 python3 _build/logo/logo.py (자동 보완 run_all.py에도 들어 있음). 여러 번 실행해도 안전합니다.
"""
import re, sys, shutil, subprocess, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.dont_write_bytecode = True
sys.path.insert(0, str(ROOT / '_build' / 'break'))
import kit

GRADES = {
  1: '사계절 풍경과 농장, 거실, 부엌 그림이에요. 색이 바뀌거나 사라진 곳을 찾아봐요.',
  2: '보통부터는 크기와 자리가 달라진 곳도 있어요.',
  3: '다른 곳이 조금 더 많아졌어요. 그림을 나누어 차근차근 견주어 봐요.',
  4: '작은 그림이 많아지고 한 부분만 없어진 곳도 있어요.',
  5: '방향이 반대로 바뀐 그림까지 찾아야 해요. 꼼꼼히 견주어 봐요.',
  6: '가장 많고 가장 작은 차이들이에요. 끝까지 도전해 봐요.',
}
HOW = '<ul><li>두 그림에서 다른 곳을 찾아 눌러요. 왼쪽과 오른쪽 어느 그림을 눌러도 돼요.</li><li>찾으면 두 그림에 동그라미가 생기고, 무엇이 달라졌는지 아래에 적혀요.</li><li>막히면 힌트를 눌러요. 노란 동그라미 안에 다른 곳이 하나 있어요.</li><li>왼쪽 위부터 한 줄씩 견주면 빠뜨리지 않아요.</li></ul>'
BODY = """<section id="sdPick"><div class="sp-hd"><div><h1>{G}학년 틀린 그림 찾기</h1><p>{INTRO}</p></div><div class="bk-lv" id="spLv" role="tablist" aria-label="단계"></div></div><div class="sp-grid" id="sdList"></div></section>
<section id="sdPlay" hidden><div class="sp-stage">
<div class="sp-top"><h2 id="sdAsk"></h2><div class="sp-dots" id="sdDots" aria-hidden="true"></div><b id="sdCnt" aria-live="polite"></b></div>
<div class="sp-pics"><div class="sp-pic" id="sdL"></div><div class="sp-pic" id="sdR"></div></div>
<div class="sp-low"><div class="sp-say"><p class="sp-msg" id="sdMsg" aria-live="polite"></p><ul class="sp-what" id="sdWhat"></ul>
<div class="sp-done" id="sdDone" hidden><b>모두 찾았어요!</b><span id="sdDoneT"></span><button type="button" class="bk-btn go" id="sdNext">이어서 찾기{i:next}</button></div></div>
<div class="bk-tools"><button type="button" id="sdHint">{i:hint}힌트</button><button type="button" id="sdReset">{i:reset}처음부터</button><button type="button" id="sdPrint">{i:print}인쇄</button><button type="button" id="sdAns" aria-pressed="false">{i:key}정답 보기</button></div></div>
</div></section>
<div id="sdSheet" aria-hidden="true"></div>"""

NODE = re.compile(r"^if \(typeof module !== 'undefined'\).*$", re.M)
# 캔바 그림 장면: 봄 동산(art_spring.py)과, scene_<이름>.js · art_<이름>.js 가 있는 장면(art_more.py). 번호는 spot.js 의 SD.MORE 차례
MORE = [n for n in ('beach', 'field', 'snow', 'balcony', 'farm', 'living', 'kitchen') if (HERE / f'scene_{n}.js').exists() and (HERE / f'art_{n}.js').exists()]

def gen():
    fs = ['spot.js', 'art_scene.js', 'scene_spring.js', 'art_spring.js'] + [f'{k}_{n}.js' for n in MORE for k in ('scene', 'art')]
    return NODE.sub('', ''.join(kit.rd(HERE / f) for f in fs)) + '\nSD.scene(0, SDSPRING(SD.tool, SDSCENE, { A: SDART, C: SDCOL }));' + ''.join(f"SD.scene(SD.MORE.indexOf('{n}') + 1, SDSCENE_{n}(SD.tool, SDSCENE, {{ A: SDART_{n}, C: SDCOL }}));" for n in MORE)

def build(g):
    return kit.page(ROOT / 'break' / 'spot' / f'g{g}.html', room='spot', grade=g, title=f'{g}학년 틀린 그림 찾기', desc=f'{g}학년 쉬는 시간 틀린 그림 찾기 90개(쉬움·보통·도전)',
                    css=kit.rd(HERE / 'page.css'), body=BODY.replace('{G}', str(g)).replace('{INTRO}', GRADES[g]),
                    js=gen() + f'\nwindow.SDG={g};\n' + kit.rd(HERE / 'app.js'), how=HOW)

if __name__ == '__main__':
    if shutil.which('node'):
        r = subprocess.run(['node', str(HERE / 'check.js')], capture_output=True, text=True)
        if r.returncode: print(r.stdout[-1500:]); sys.exit('틀린 그림 점검 실패')
    print(f'틀린 그림 찾기 {sum(build(g) for g in GRADES)}개 페이지 다시 만듦')
