#!/usr/bin/env python3
"""교육 프로그램 › 루빅스 큐브 학습관 (2026-12-07, 방과후 한 학기 20차시 · 40분)

    python3 _build/cube/build.py          # special/cube/m1~m3.html · helper · timer · cards · mosaic
    python3 _build/cube/build.py check    # 점검만(node check.js)

큐브 모형 cube.js(window.CUBE) · 처음 맞추기 도우미 solver.js(CSOLVE) · 화면 속 큐브 view.js(CVIEW) · 20차시 내용 lessons.js(CB_COURSE)
· 함께 쓰는 도구 util.js(CBU) · 마당 화면 app.js · 도구 화면 tools.js · 모양 cube.css · 틀 page.html(공통 덮개를 입히지 않는 자체 화면, 2026-12-26 재디자인).
메뉴 special/cube/index.html의 그림판은 menu.py → apply_theme.py. 고친 뒤 루트에서 python3 _build/logo/logo.py special/cube/*.html
"""
import json, re, sys, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / 'special' / 'cube'

PAGES = [  # (파일, 제목, 설명, 아이콘, 쪽 설정, 추천 줄)
    ('m1', '1마당 · 3×3 처음 맞추기', '큐브의 조각과 기호부터 흰 십자 → 1층 → 2층 → 노란 십자 → 노란 면 → 3층까지, 처음 맞추기 방법 7단계를 11차시로 배워 혼자 완성해요.', '🧊', {'mid': 'm1'}, '1~11차시 · 40분 수업 · 새로 배우기 10분 · 따라 하기·연습 25분 · 확인 5분'),
    ('m2', '2마당 · 더 빠르게', '손가락 돌리기와 기록 그래프, 꽃 없이 흰 십자, 노란 면·3층을 공식 몇 가지로 더 빨리 끝내기를 4차시로 배워요(5·6학년·빠른 학생).', '⚡', {'mid': 'm2'}, '12~15차시 · 처음 맞추기를 혼자 할 수 있으면'),
    ('m3', '3마당 · 큐브 넓히기', '2×2 큐브, 큐브 속 수학(경우의 수·신의 수 20·되풀이와 거꾸로), 큐브 무늬, 큐브 모자이크, 우리 반 큐브 대회와 수료증까지 5차시예요.', '🧩', {'mid': 'm3'}, '16~20차시 · 모든 학생'),
    ('helper', '큐브 도우미', '내 큐브 색을 펼친 그림에 칠하거나 섞기 기호를 넣으면, 지금 어느 단계인지와 다음에 할 일을 배운 공식으로 알려 줘요.', '🧭', {'tool': 'helper'}, '막혔을 때 · 1마당 7단계 방법으로 안내'),
    ('timer', '타이머 · 기록표 · 대회', '꾹 눌렀다 떼면 시작하는 큐브 타이머, 다섯 번 평균, 기록 그래프, 우리 반 큐브 대회 순위표를 한곳에서 써요.', '⏱️', {'tool': 'timer'}, '2마당부터 · 기록은 이 기기에만 저장'),
    ('cards', '공식 카드 · 활동지', '처음 맞추기·더 빠르게 공식 카드, 기호 카드, 기록표, 막힘 진단표, 펼친 그림 활동지를 A4로 인쇄해요.', '🖨️', {'tool': 'cards'}, '인쇄해서 큐브 옆에 두기'),
    ('mosaic', '큐브 모자이크', '큐브 여러 개의 앞면을 점으로 써서 그릴 그림을 설계하고, 큐브마다 앞면 9칸 카드를 인쇄해요.', '🎨', {'tool': 'mosaic'}, '19차시 · 모둠·학급 협동'),
]
HOW_M = [
    '차시마다 새로 배우기(10분), 따라 하기와 연습(25분), 확인(5분) 차례예요. 방과후 한 학기 20차시로 짰어요. 2마당은 처음 맞추기를 혼자 할 수 있을 때 해요.',
    '큐브는 끌어서 둘러보고, 아래 단추로 돌려요. 키보드는 u d r l f b이고 Shift를 누르고 치면 반대로 돌아요. 진짜 큐브를 함께 들고 하면 가장 좋아요.',
    '큐브는 <b>노란 면 위, 초록 면 앞</b>으로 들어요. 색 자리가 다른 큐브는 가운데 색 이름만 바꿔 읽으면 돼요.',
    '연습 문제는 할 때마다 새로 섞여요. 힌트를 쓰면 그 문제는 별에 세지 않아요.',
    '별은 한 번에 맞힌 비율로 줘요(90% 넘으면 셋, 70% 넘으면 둘). 확인 시험 10문제 중 8문제를 맞히면 수료증을 만들 수 있어요.',
    '기록은 <b>이 기기</b>에만 저장돼요. 주소 끝에 <code>#l5</code>를 붙이면 5차시가 바로 열려요.',
]
HOW_T = {
    'helper': ['진짜 큐브를 노란 면 위, 초록 면 앞으로 들고 펼친 그림에 색을 칠해요. 색 수, 없는 조각, 나올 수 없는 배치(조각을 빼서 끼운 큐브 등)를 알려 줘요.', '‘보여 주기’로 그 단계를 화면 큐브가 돌려 보이고, 이어서 다음 단계를 알려 줘요. 진짜 큐브도 똑같이 돌리면 돼요.'],
    'timer': ['스페이스 바나 시계 칸을 꾹 누르고 있다가 초록색이 되면 떼면 시작, 다시 누르면 멈춰요. ‘15초 살펴보기’를 켜면 먼저 15초를 세요.', '다섯 번 평균은 가장 빠른·느린 기록을 빼고 남은 세 기록의 평균이에요(5·6학년 수학의 평균).', '대회 순위표·기록은 이 기기에만 저장돼요. 결과와 빈 기록지를 인쇄할 수 있어요.'],
    'cards': ['카드의 그림은 공식을 하기 전 모습이에요(위에서 본 그림은 노란 면과 옆면 윗줄). 미리 보기를 확인하고 인쇄해요.'],
    'mosaic': ['큐브 수(가로×세로)를 정하고 칸을 칠하거나 본보기·그림 파일로 채워요. 그림 파일은 이 기기 안에서만 읽어요(어디에도 보내지 않음).', '설계도 인쇄: 첫 쪽은 전체 그림과 큐브 번호, 다음 쪽부터 큐브마다 앞면 9칸 카드(색 글자)예요.'],
}

sys.path.insert(0, str(ROOT / '_build' / 'break'))
import kit   # 위 막대·글꼴·꼬리말·'학생 부르기'는 쉬는 시간 공통 틀을 함께 씀(공통 덮개는 입히지 않음)
kit.P.update(snd='<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>')
NAV = [('m1', '1마당'), ('m2', '2마당'), ('m3', '3마당'), ('helper', '도우미'), ('timer', '타이머'), ('cards', '공식 카드'), ('mosaic', '모자이크')]

def build(fid, title, desc, ico, page, rec):
    rd = lambda f: f.read_text(encoding='utf-8'); out = OUT / f'{fid}.html'; old = out.read_text(encoding='utf-8') if out.exists() else ''
    gnav = ''.join(('<i aria-hidden="true"></i>' if f == 'helper' else '') + f'<a href="{f}.html"' + (' aria-current="page"' if f == fid else '') + f'>{n}</a>' for f, n in NAV)
    files = ['cube.js', 'solver.js', 'view.js', 'lessons.js', 'util.js'] + (['app.js'] if 'mid' in page else ['tools.js'])
    js = rd(ROOT / '_build/mark3d/flat.js') + kit.icons('\n'.join(rd(HERE / f) for f in files))
    how = '<ul>' + ''.join(f'<li>{x}</li>' for x in (HOW_M if 'mid' in page else HOW_T[page['tool']])) + '</ul>'
    page = dict(page, name=dict(helper='큐브 도우미', timer='타이머', cards='공식 카드와 활동지', mosaic='큐브 모자이크').get(fid, ''))
    tpl = kit.icons(rd(HERE / 'page.html'))
    css = kit.font(tpl + js + title + how + gnav + kit.FOOT + page['name'], old) + '\n' + rd(ROOT / '_build/break/base.css') + '\n' + rd(HERE / 'cube.css')
    rep = {'TITLE': title, 'DESC': desc, 'GNAV': gnav, 'PAGE': json.dumps(page, ensure_ascii=False), 'HOW': how, 'JS': js.replace('</script', '<\\/script'), 'BASEJS': rd(ROOT / '_build/break/base.js'), 'CSS': css, 'FOOT': kit.FOOT, 'WATCH': kit.watch()}
    s = re.sub(r'\{([A-Z]+)\}', lambda m: rep.get(m.group(1), m.group(0)), tpl)
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    r = subprocess.run(['node', str(HERE / 'check.js')], capture_output=True, text=True)
    print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else '')
    if r.returncode: sys.exit('루빅스 큐브 학습관 점검 실패\n' + (r.stdout + r.stderr)[-3000:])
    if sys.argv[1:] == ['check']: sys.exit(0)
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(3) as ex: n = sum(ex.map(build, *zip(*PAGES)))   # 글꼴 자르기가 쪽마다 십몇 초
    print(f'루빅스 큐브 학습관 {n}쪽 다시 만듦 (모두 {len(PAGES)}쪽)')
