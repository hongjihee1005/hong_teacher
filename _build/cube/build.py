#!/usr/bin/env python3
"""교육 프로그램 › 루빅스 큐브 학습관 (2026-12-07, 방과후 한 학기 20차시 · 40분)

    python3 _build/cube/build.py          # special/cube/m1~m3.html · helper · timer · cards · mosaic
    python3 _build/cube/build.py check    # 점검만(node check.js)

큐브 모형 cube.js(window.CUBE) · 처음 맞추기 도우미 solver.js(CSOLVE) · 화면 속 큐브 view.js(CVIEW) · 20차시 내용 lessons.js(CB_COURSE)
· 함께 쓰는 도구 util.js(CBU) · 마당 화면 app.js · 도구 화면 tools.js · 모양 cube.css(+ 수학 교구실 page.css) · 틀 page.html.
메뉴 special/cube/index.html은 손으로 고치는 메뉴(apply_theme.py). 고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py special/cube/*.html
"""
import json, re, sys, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OG = ROOT / '_build' / 'origami'
MT = ROOT / '_build' / 'mathtools'
OUT = ROOT / 'special' / 'cube'
ACC = '#2B6FB8'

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
    '방과후 한 학기 20차시(차시마다 40분)로 짰어요: 1마당 3×3 처음 맞추기(1~11) · 2마당 더 빠르게(12~15, 5·6학년·빠른 학생) · 3마당 큐브 넓히기(16~20).',
    '차시마다 📖 새로 배우기(10분) → 👆 따라 하기·연습(25분) → ✅ 확인(5분) 차례예요. 빨리 끝낸 학생은 마무리 화면의 🚀 도전 과제를 해요.',
    '화면 속 큐브는 끌어서 둘러볼 수 있고, 아래 단추나 키보드(u d r l f b, Shift = ′, y)로 돌려요. 진짜 큐브를 함께 들고 하면 가장 좋아요.',
    '연습 문제는 할 때마다 새로 섞여요. 💡 힌트는 지금 단계와 다음 할 일을 배운 공식으로 알려 주고, ‘같이 돌리기’로 빛나는 단추를 따라 누를 수 있어요(힌트를 쓰면 별에는 세지 않아요).',
    '별은 연습·확인 문제를 한 번에(힌트 없이) 맞힌 비율로 줘요(90% 이상 ★3, 70% 이상 ★2). 마당마다 확인 시험 10문제 중 8문제 이상이면 통과 → 수료증(A4 가로) 인쇄.',
    '이 학습관은 <b>노란 면 위, 초록 면 앞</b>으로 들어요(흰 면 위·초록 면 앞이면 오른쪽이 빨강인 흔한 색 배치). 색 배치가 다른 큐브는 가운데 색 이름만 바꿔 읽으면 돼요.',
    '진도·별·기록은 <b>이 기기</b>(브라우저)에만 저장돼요. 주소 끝에 <code>#l5</code>를 붙이면 5차시, <code>#exam</code>은 확인 시험, <code>#cert</code>는 수료증이 바로 열려요.',
]
HOW_T = {
    'helper': ['진짜 큐브를 노란 면 위·초록 면 앞으로 들고 펼친 그림에 색을 칠해요. 색 수·없는 조각·나올 수 없는 배치(조각을 빼서 끼운 큐브 등)를 알려 줘요.', '‘보여 주기’로 그 단계를 화면 큐브가 돌려 보이고, 이어서 다음 단계를 알려 줘요. 진짜 큐브도 똑같이 돌리면 돼요.'],
    'timer': ['스페이스 바나 시계 칸을 꾹 누르고 있다가 초록색이 되면 떼면 시작, 다시 누르면 멈춰요. ‘15초 살펴보기’를 켜면 먼저 15초를 세요.', '다섯 번 평균은 가장 빠른·느린 기록을 빼고 남은 세 기록의 평균이에요(5·6학년 수학의 평균).', '대회 순위표·기록은 이 기기에만 저장돼요. 결과와 빈 기록지를 인쇄할 수 있어요.'],
    'cards': ['카드의 그림은 공식을 하기 전 모습이에요(위에서 본 그림은 노란 면과 옆면 윗줄). 미리 보기를 확인하고 인쇄해요.'],
    'mosaic': ['큐브 수(가로×세로)를 정하고 칸을 칠하거나 본보기·그림 파일로 채워요. 그림 파일은 이 기기 안에서만 읽어요(어디에도 보내지 않음).', '설계도 인쇄: 첫 쪽은 전체 그림과 큐브 번호, 다음 쪽부터 큐브마다 앞면 9칸 카드(색 글자)예요.'],
}

def build(fid, title, desc, ico, page, rec):
    rd = lambda f: f.read_text(encoding='utf-8')
    isM = lambda x: re.fullmatch(r'm\d', x) is not None
    same = [p for p in PAGES if isM(p[0]) == isM(fid)]  # 마당 쪽은 마당끼리, 도구 쪽은 도구끼리 (학습관 메뉴는 '자료 목록'과 겹쳐 뺌)
    gnav = ''.join(f'<a href="{p[0]}.html"' + (' aria-current="page"' if p[0] == fid else '') + f'>{p[1].split(" · ")[0]}</a>' for p in same)
    files = ['cube.js', 'solver.js', 'view.js', 'lessons.js', 'util.js'] + (['app.js'] if 'mid' in page else ['tools.js'])
    js = rd(ROOT / '_build/mark3d/flat.js') + '\n'.join(rd(HERE / f) for f in files)
    how = HOW_M if 'mid' in page else HOW_T[page['tool']]
    rep = {'TITLE': title, 'DESC': desc, 'ICO': ico, 'REC': rec, 'GNAV': gnav, 'PAGE': json.dumps(page),
           'HOW': '<ul>' + ''.join(f'<li>{x}</li>' for x in how) + '</ul>',
           'JS': js.replace('</script', '<\\/script'),
           'CSS': rd(MT / 'page.css').replace('{ACC}', ACC).replace('{TOOLCSS}', rd(HERE / 'cube.css')), 'HEADSNIP': rd(OG / 'head_snip.html'),
           'FOOT': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '조각과 기호부터 처음 완성까지, 화면 속 큐브와 함께 배우는 루빅스 큐브 학습관입니다.'),
           'HOMEFRAG': rd(OG / 'home.html').replace('{HOME}', '../../index.html')}
    s = re.sub(r'\{([A-Z]+)\}', lambda m: rep.get(m.group(1), m.group(0)), rd(HERE / 'page.html'))
    out = OUT / f'{fid}.html'; out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda x: re.sub(r'<!--hj-c(?:theme|icons)-->.*?<!--/hj-c(?:theme|icons)-->', '', x, flags=re.S)
    if strip(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    r = subprocess.run(['node', str(HERE / 'check.js')], capture_output=True, text=True)
    print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else '')
    if r.returncode: sys.exit('루빅스 큐브 학습관 점검 실패\n' + (r.stdout + r.stderr)[-3000:])
    if sys.argv[1:] == ['check']: sys.exit(0)
    n = sum(build(*p) for p in PAGES)
    print(f'루빅스 큐브 학습관 {n}쪽 다시 만듦 (모두 {len(PAGES)}쪽)')
