#!/usr/bin/env python3
"""모두 다시 적용 — 어디서 고치거나 덮어써도 사이트를 '지금 상태'로 맞춥니다 (2026-10-04)

  python3 _build/auto/run_all.py                 # 아직 올리지 않은 변경을 기준으로 전부 맞춤
  python3 _build/auto/run_all.py --since <커밋>   # 그 커밋 뒤에 올라온 변경을 기준으로(GitHub에서 씀)

GitHub에서는 main에 올라올 때마다 .github/workflows/auto-fix.yml이 이것을 돌리고, 바뀐 것이 있으면 '자동 보완' 커밋을 올립니다.
여러 번 돌려도 안전합니다(이미 맞으면 아무것도 바뀌지 않음).

하는 일(차례대로)
 1. 수학 단원 앱에 홈 단추 조각(#hj-home)이 없으면 다시 넣기
 3. 수학 이야기 버전: 사고 전략 예시(apply.py) → 글쓰기 도움(help.py) → 답(ans.py) → 나눗셈 그림(pics.py)
 4. 사회 홍지희 버전 예시·힌트(grade3/social/_ex/apply.py)
 5. 3-1 사회 프로젝트 판 → 메뉴 디자인(apply_theme.py) → 수업 자료 덮개(apply_content_theme.py)
 6. 안전장치: 원본에서 만드는 HTML(과학 3-1·3-2 홍지희 버전, 국어 3-2, 우리 반 교실, 오늘의 교실 산책, 쉬는 시간 종이접기·스도쿠·컬러링·미로찾기·틀린 그림 찾기, 공통 한자 급수·음악이론·기초연산·받아쓰기·속담, 프로젝트 세계시민교육·독서교육)을 원본으로 다시 빌드해
    지금 HTML과 견줌. 원본만 바뀌었으면 새로 만든 것으로 바꾸고, HTML에만 고친 내용이 있으면 HTML을 지키고 '원본에 반영 필요'로 알림
 7. 점검: 링크(href와 "f": 둘 다) / 할 일(내용이 필요한 새 칸, 원본에 반영 필요) → _build/auto/todo.md
문제가 있으면(스크립트 오류·깨진 링크·이번에 올라온 HTML 수정이 원본에 없음) 끝 코드가 1이 되어 GitHub가 실패 메일을 보냅니다.
"""
import os, re, sys, glob, subprocess, traceback
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PY = sys.executable
sys.dont_write_bytecode = True
os.environ['PYTHONDONTWRITEBYTECODE'] = '1'  # 저장소에 .pyc가 섞이거나 바뀌지 않게
os.environ.setdefault('WM_CACHE', os.path.join(ROOT, '_build/wmcache'))  # 과학 사진 캐시(저장소에 둠 → 어디서 빌드해도 같은 결과)
ERR, LOG = [], []


def run(cwd, *args):
    r = subprocess.run([PY, *args], cwd=os.path.join(ROOT, cwd), capture_output=True, text=True)
    tail = (r.stdout.strip().splitlines() or [''])[-1]
    LOG.append(f'{cwd}: {" ".join(args)} → {tail}')
    if r.returncode: ERR.append(f'{cwd}: {" ".join(args)} 실패\n{(r.stderr or r.stdout)[-1500:]}')
    return r


BUILDS = [  # (이름, 원본 폴더, 만들어지는 HTML(손대면 알아챌 곳), [(작업 폴더, 명령)…])
    ('과학 3-2 홍지희 버전', ('grade3/science/_build_hong2/', '_build/explore/hong_links.py'), ['grade3/science/sem2-hong/*.html'],
     [('grade3/science/_build_hong2', ['build.py']), ('grade3/science/_build_hong2', ['index_build.py'])]),
    ('과학 3-1 홍지희 버전', ('grade3/science/_build_hong/', '_build/explore/hong_links.py'), ['grade3/science/sem1-hong/u*.html'],
     [('grade3/science/_build_hong', ['build.py'])]),  # 3-1 목록(index.html)은 손본 HTML이라 index_build.py는 돌리지 않음
    ('사회 3학년', ('grade3/social/_build/', 'grade4/social/_build/', 'grade5/social/_build/props.js', 'grade6/social/_build/props.js', '_build/changche/art/', '_build/subjbook/props'), ['grade3/social/sem1/u[12]-l*.html', 'grade3/social/sem2/u[12]-l*.html'],
     [('grade3/social/_build', ['build.py'])]),
    ('사회 4학년', ('grade4/social/_build/', 'grade5/social/_build/props.js', 'grade6/social/_build/props.js', 'grade3/social/_build/', '_build/changche/art/', '_build/subjbook/props'), ['grade4/social/sem2/*.html'],
     [('grade4/social/_build', ['build.py']), ('grade4/social/_build', ['index_build.py'])]),
    ('사회 우리 지역 고르기', ('grade3/social/_build/', 'grade4/social/_build/'), ['grade3/social/region/index.html', 'grade4/social/region/index.html'],
     [('grade4/social/_build', ['region_menu.py'])]),
    ('사회 5학년', ('grade5/social/_build/', 'grade4/social/_build/', 'grade6/social/_build/props.js', 'grade3/social/_build/props', '_build/changche/art/', '_build/subjbook/props'), ['grade5/social/sem2/*.html'],
     [('grade5/social/_build', ['build.py']), ('grade5/social/_build', ['index_build.py'])]),
    ('사회 6학년', ('grade6/social/_build/', 'grade4/social/_build/', 'grade5/social/_build/props.js', 'grade3/social/_build/props', '_build/changche/art/', '_build/subjbook/props'), ['grade6/social/sem1/*.html', 'grade6/social/sem2/*.html'],
     [('grade6/social/_build', ['build.py']), ('grade6/social/_build', ['index_build.py'])]),
    ('과학 4학년 홍지희 버전', ('grade4/science/_build/', '_build/explore/hong_links.py'), ['grade4/science/sem1-hong/*.html', 'grade4/science/sem2-hong/*.html'],
     [('grade4/science/_build', ['build.py']), ('grade4/science/_build', ['index_build.py']),
      ('grade4/science/_build', ['build.py', 'sem2']), ('grade4/science/_build', ['index_build.py', 'sem2'])]),
    ('과학 5학년 홍지희 버전', ('grade5/science/_build/', '_build/explore/hong_links.py'), ['grade5/science/sem1-hong/*.html', 'grade5/science/sem2-hong/*.html'],
     [('grade5/science/_build', ['build.py']), ('grade5/science/_build', ['index_build.py']),
      ('grade5/science/_build', ['build.py', 'sem2']), ('grade5/science/_build', ['index_build.py', 'sem2'])]),
    ('과학 5학년 교과서 버전', 'grade5/science/_build_tb/', ['grade5/science/sem1/u?-?.html', 'grade5/science/sem2/u?-?.html'],
     [('grade5/science/_build_tb', ['build.py']), ('grade5/science/_build_tb', ['index_build.py'])]),
    ('과학 6학년 홍지희 버전', ('grade6/science/_build/', '_build/explore/hong_links.py'), ['grade6/science/sem1-hong/*.html', 'grade6/science/sem2-hong/*.html'],
     [('grade6/science/_build', ['build.py']), ('grade6/science/_build', ['index_build.py']),
      ('grade6/science/_build', ['build.py', 'sem2']), ('grade6/science/_build', ['index_build.py', 'sem2'])]),
    ('과학 6학년 교과서 버전', 'grade6/science/_build_tb/', ['grade6/science/sem1/u?-?.html', 'grade6/science/sem2/u?-?.html'],
     [('grade6/science/_build_tb', ['build.py']), ('grade6/science/_build_tb', ['index_build.py'])]),
    ('과학 4학년 교과서 버전', 'grade4/science/_build_tb/', ['grade4/science/sem1/u?-?.html', 'grade4/science/sem2/u?-?.html'],
     [('grade4/science/_build_tb', ['build.py']), ('grade4/science/_build_tb', ['index_build.py'])]),
    ('과학 실험 준비 길잡이', ('_build/labguide/', 'grade3/science/_build_hong/', 'grade3/science/_build_hong2/', 'grade4/science/_build/', 'grade5/science/_build/', 'grade6/science/_build/', 'grade4/science/_build_tb/src', 'grade5/science/_build_tb/src', 'grade6/science/_build_tb/src', 'grade4/science/_build_tb/units.py', 'grade5/science/_build_tb/units.py', 'grade6/science/_build_tb/units.py', '_build/explore/g4', '_build/explore/g5', '_build/explore/g6', '_build/origami/foot.html', '_build/origami/home.html', '_build/origami/head_snip.html'), ['grade3/science/labs.html', 'grade4/science/labs.html', 'grade5/science/labs.html', 'grade6/science/labs.html'], [('.', ['_build/labguide/build.py'])]),
    ('과학 탐구 실험관 · 힘과 우리 생활', ('_build/explore/force/', '_build/explore/common/'), ['grade3/science/explore/force.html'], [('.', ['_build/explore/force/build.py'])]),
    ('과학 탐구 실험관 · 물체와 물질', ('_build/explore/matter/', '_build/explore/common/'), ['grade3/science/explore/matter.html'], [('.', ['_build/explore/matter/build.py'])]),
    ('과학 탐구 실험관 · 지구와 바다', ('_build/explore/earth/', '_build/explore/common/'), ['grade3/science/explore/earth.html'], [('.', ['_build/explore/earth/build.py'])]),
    ('과학 탐구 실험관 · 동물의 생활', ('_build/explore/animal/', '_build/explore/common/'), ['grade3/science/explore/animal.html'], [('.', ['_build/explore/animal/build.py'])]),
    ('과학 탐구 실험관 · 식물의 생활', ('_build/explore/plant/', '_build/explore/common/'), ['grade3/science/explore/plant.html'], [('.', ['_build/explore/plant/build.py'])]),
    ('과학 탐구 실험관 · 보이지 않는 병원체의 여행', ('_build/explore/germ/',), ['grade3/science/explore/germ.html'], [('.', ['_build/explore/germ/build.py'])]),
    ('과학 탐구 실험관 · 감염병과 건강한 생활', ('_build/explore/germlab/', '_build/explore/common/'), ['grade3/science/explore/germlab.html'], [('.', ['_build/explore/germlab/build.py'])]),
    ('과학 4학년 탐구 실험관 · 자석의 이용', ('_build/explore/g4magnet/', '_build/explore/common/'), ['grade4/science/explore/magnet.html'], [('.', ['_build/explore/g4magnet/build.py'])]),
    ('과학 4학년 탐구 실험관 · 물의 상태 변화', ('_build/explore/g4water/', '_build/explore/common/'), ['grade4/science/explore/water.html'], [('.', ['_build/explore/g4water/build.py'])]),
    ('과학 4학년 탐구 실험관 · 땅의 변화', ('_build/explore/g4land/', '_build/explore/common/'), ['grade4/science/explore/land.html'], [('.', ['_build/explore/g4land/build.py'])]),
    ('과학 4학년 탐구 실험관 · 다양한 생물', ('_build/explore/g4micro/', '_build/explore/common/'), ['grade4/science/explore/micro.html'], [('.', ['_build/explore/g4micro/build.py'])]),
    ('과학 4학년 탐구 실험관 · 여러 가지 기체', ('_build/explore/g4gas/', '_build/explore/common/'), ['grade4/science/explore/gas.html'], [('.', ['_build/explore/g4gas/build.py'])]),
    ('과학 4학년 탐구 실험관 · 밤하늘 관찰', ('_build/explore/g4sky/', '_build/explore/common/'), ['grade4/science/explore/sky.html'], [('.', ['_build/explore/g4sky/build.py'])]),
    ('과학 4학년 탐구 실험관 · 생물과 환경', ('_build/explore/g4eco/', '_build/explore/common/'), ['grade4/science/explore/eco.html'], [('.', ['_build/explore/g4eco/build.py'])]),
    ('과학 4학년 탐구 실험관 · 기후변화', ('_build/explore/g4climate/', '_build/explore/common/'), ['grade4/science/explore/climate.html'], [('.', ['_build/explore/g4climate/build.py'])]),
    ('과학 5학년 탐구 실험관 · 지층과 화석', ('_build/explore/g5strata/', '_build/explore/common/'), ['grade5/science/explore/strata.html'], [('.', ['_build/explore/g5strata/build.py'])]),
    ('과학 5학년 탐구 실험관 · 빛의 성질', ('_build/explore/g5light/', '_build/explore/common/'), ['grade5/science/explore/light.html'], [('.', ['_build/explore/g5light/build.py'])]),
    ('과학 5학년 탐구 실험관 · 용해와 용액', ('_build/explore/g5solution/', '_build/explore/common/'), ['grade5/science/explore/solution.html'], [('.', ['_build/explore/g5solution/build.py'])]),
    ('과학 5학년 탐구 실험관 · 우리 몸', ('_build/explore/g5body/', '_build/explore/common/'), ['grade5/science/explore/body.html'], [('.', ['_build/explore/g5body/build.py'])]),
    ('과학 5학년 탐구 실험관 · 혼합물의 분리', ('_build/explore/g5mixture/', '_build/explore/common/'), ['grade5/science/explore/mixture.html'], [('.', ['_build/explore/g5mixture/build.py'])]),
    ('과학 5학년 탐구 실험관 · 날씨', ('_build/explore/g5weather/', '_build/explore/common/'), ['grade5/science/explore/weather.html'], [('.', ['_build/explore/g5weather/build.py'])]),
    ('과학 5학년 탐구 실험관 · 열과 우리 생활', ('_build/explore/g5heat/', '_build/explore/common/'), ['grade5/science/explore/heat.html'], [('.', ['_build/explore/g5heat/build.py'])]),
    ('과학 5학년 탐구 실험관 · 자원과 에너지', ('_build/explore/g5energy/', '_build/explore/common/'), ['grade5/science/explore/energy.html'], [('.', ['_build/explore/g5energy/build.py'])]),
    ('과학 6학년 탐구 실험관 · 산과 염기', ('_build/explore/g6acid/', '_build/explore/common/'), ['grade6/science/explore/acid.html'], [('.', ['_build/explore/g6acid/build.py'])]),
    ('과학 6학년 탐구 실험관 · 물체의 운동', ('_build/explore/g6motion/', '_build/explore/common/'), ['grade6/science/explore/motion.html'], [('.', ['_build/explore/g6motion/build.py'])]),
    ('과학 6학년 탐구 실험관 · 식물의 구조와 기능', ('_build/explore/g6plant/', '_build/explore/common/'), ['grade6/science/explore/plant.html'], [('.', ['_build/explore/g6plant/build.py'])]),
    ('과학 6학년 탐구 실험관 · 지구의 운동', ('_build/explore/g6earth/', '_build/explore/common/'), ['grade6/science/explore/earth.html'], [('.', ['_build/explore/g6earth/build.py'])]),
    ('과학 6학년 탐구 실험관 · 계절의 변화', ('_build/explore/g6season/', '_build/explore/common/'), ['grade6/science/explore/season.html'], [('.', ['_build/explore/g6season/build.py'])]),
    ('과학 6학년 탐구 실험관 · 전기의 이용', ('_build/explore/g6elec/', '_build/explore/common/'), ['grade6/science/explore/elec.html'], [('.', ['_build/explore/g6elec/build.py'])]),
    ('과학 6학년 탐구 실험관 · 물질의 연소', ('_build/explore/g6burn/', '_build/explore/common/'), ['grade6/science/explore/burn.html'], [('.', ['_build/explore/g6burn/build.py'])]),
    ('과학 3학년 만들기 공방 · 나를 소개하는 모빌', ('_build/make/g3mobile/', '_build/make/common/'), ['grade3/science/make/mobile.html'], [('.', ['_build/make/g3mobile/build.py'])]),
    ('과학 3학년 만들기 공방 · 동물의 특징을 이용한 생활용품', ('_build/make/g3animal/', '_build/make/common/', '_build/make/common3/'), ['grade3/science/make/animal.html'], [('.', ['_build/make/g3animal/build.py'])]),
    ('과학 3학년 만들기 공방 · 식물의 특징을 이용한 생활용품', ('_build/make/g3plant/', '_build/make/common/', '_build/make/common3/'), ['grade3/science/make/plant.html'], [('.', ['_build/make/g3plant/build.py'])]),
    ('과학 3학년 만들기 공방 · 알맞은 물질로 만든 물체', ('_build/make/g3matter/', '_build/make/common/', '_build/make/common3/'), ['grade3/science/make/matter.html'], [('.', ['_build/make/g3matter/build.py'])]),
    ('과학 3학년 만들기 공방 · 실 전화기', ('_build/make/g3phone/', '_build/make/common/'), ['grade3/science/make/phone.html'], [('.', ['_build/make/g3phone/build.py'])]),
    ('과학 4학년 만들기 공방 · 자석을 이용한 장치', ('_build/make/g4magnet/', '_build/make/common/'), ['grade4/science/make/magnet.html'], [('.', ['_build/make/g4magnet/build.py'])]),
    ('과학 4학년 만들기 공방 · 물을 얻는 장치', ('_build/make/g4water/', '_build/make/common/'), ['grade4/science/make/water.html'], [('.', ['_build/make/g4water/build.py'])]),
    ('과학 4학년 만들기 공방 · 태양계 행성 모형', ('_build/make/g4planet/', '_build/make/common/'), ['grade4/science/make/planet.html'], [('.', ['_build/make/g4planet/build.py'])]),
    ('과학 4학년 만들기 공방 · 기체로 움직이는 장치', ('_build/make/g4gas/', '_build/make/common/'), ['grade4/science/make/gas.html'], [('.', ['_build/make/g4gas/build.py'])]),
    ('과학 5학년 만들기 공방 · 거울과 렌즈 장치', ('_build/make/g5light/', '_build/make/common/'), ['grade5/science/make/light.html'], [('.', ['_build/make/g5light/build.py'])]),
    ('과학 5학년 만들기 공방 · 온도를 오래 유지하는 장치', ('_build/make/g5heat/', '_build/make/common/'), ['grade5/science/make/heat.html'], [('.', ['_build/make/g5heat/build.py'])]),
    ('과학 6학년 만들기 공방 · 지구의 운동 체험관', ('_build/make/g6earth/', '_build/make/common/'), ['grade6/science/make/earth.html'], [('.', ['_build/make/g6earth/build.py'])]),
    ('과학 6학년 만들기 공방 · 태양 고도 측정기', ('_build/make/g6sun/', '_build/make/common/'), ['grade6/science/make/sun.html'], [('.', ['_build/make/g6sun/build.py'])]),
    ('국어 3-2', 'grade3/korean/_build/', ['grade3/korean/sem2/u*.html'], [('grade3/korean/_build', ['build.py', '../sem2'])]),
    ('우리 반 교실', ('_build/class/', '_build/mark3d/flat.js'), ['class/index.html'], [('.', ['_build/class/build.py'])]),
    ('오늘의 교실 산책', '_build/today/', ['today/index.html', 'index.html'], [('.', ['_build/today/build.py'])]),
    ('쉬는 시간 종이접기', ('_build/origami/', '_build/break/'), ['break/origami/g*.html'], [('.', ['_build/origami/build.py'])]),
    ('쉬는 시간 스도쿠', ('_build/sudoku/', '_build/break/'), ['break/sudoku/g*.html'], [('.', ['_build/sudoku/build.py'])]),
    ('쉬는 시간 컬러링', ('_build/coloring/', '_build/break/'), ['break/coloring/g*.html'], [('.', ['_build/coloring/build.py'])]),
    ('쉬는 시간 미로찾기', ('_build/maze/', '_build/break/'), ['break/maze/g*.html'], [('.', ['_build/maze/build.py'])]),
    ('쉬는 시간 틀린 그림 찾기', ('_build/spot/', '_build/break/'), ['break/spot/g*.html'], [('.', ['_build/spot/build.py'])]),
    ('쉬는 시간 숨은 그림 찾기', ('_build/hidden/', '_build/break/'), ['break/hidden/g*.html'], [('.', ['_build/hidden/build.py'])]),
    ('학년 공통 한자 급수', ('_build/hanja/', '_build/break/'), ['common/hanja/lv*.html'], [('.', ['_build/hanja/build.py'])]),
    ('한자 급수 메뉴', ('_build/hanja/menu.py', '_build/hanja/build.py', '_build/hanja/data/hanja.csv'), ['common/hanja/index.html'], [('.', ['_build/hanja/menu.py'])]),
    ('기초 학습 음악이론', ('_build/music/', '_build/break/'), ['common/music/t*.html'], [('.', ['_build/music/build.py'])]),
    ('기초 학습 음악 감상실', ('_build/listen/', '_build/music/', '_build/break/'), ['common/listen/w*.html'], [('.', ['_build/listen/build.py'])]),
    ('음악이론 메뉴', ('_build/music/menu.py', '_build/music/build.py', '_build/music/topics_a.py', '_build/music/topics_b.py', '_build/music/topics_c.py'), ['common/music/index.html'], [('.', ['_build/music/menu.py'])]),
    ('음악 감상실 메뉴', ('_build/listen/',), ['common/listen/index.html'], [('.', ['_build/listen/menu.py'])]),
    ('공통 기초연산', '_build/arith/', ['common/arith/[!i]*.html'], [('.', ['_build/arith/build.py'])]),
    ('기초 학습 메뉴·단계 지도', ('_build/basic/', '_build/arith/skills.js', '_build/arith/menu.py'), ['common/index.html', 'common/arith/index.html', 'common/study/index.html', 'project/daily/index.html'], [('.', ['_build/basic/menu.py']), ('.', ['_build/arith/menu.py']), ('.', ['_build/basic/pick.py'])]),
    ('수학게임 메뉴 판', ('_build/mathmenu/', '_build/mathpeople/', '_build/mathboard/', '_build/lifemath/', '_build/mathplay/', '_build/estimate/', '_build/quizshow/', '_build/classgraph/'), ['project/math/index.html'], [('.', ['_build/mathmenu/menu.py'])]),
    ('공통 받아쓰기·맞춤법', ('_build/dictation/', '_build/break/', '_build/lvtab/'), ['common/dictation/g*.html', 'grade*/korean/dictation/index.html'], [('.', ['_build/dictation/build.py'])]),
    ('1·2학년 수학', ('_build/g1math/', '_build/break/'), ['grade1/math/sem1/u*.html', 'grade1/math/sem2/u*.html', 'grade2/math/sem1/u*.html', 'grade2/math/sem2/u*.html'], [('.', ['_build/g1math/build.py'])]),
    ('1·2학년 수학 목록', ('_build/g1math/',), ['grade1/math/sem1/index.html', 'grade1/math/sem2/index.html', 'grade2/math/sem1/index.html', 'grade2/math/sem2/index.html'], [('.', ['_build/g1math/menu.py'])]),
    ('공통 속담·관용어·사자성어', ('_build/words/', '_build/break/', '_build/hanja/fonts/', 'common/words/img/'), ['common/words/proverb.html', 'common/words/idiom.html', 'common/words/saja.html'], [('.', ['_build/words/build.py'])]),
    ('속담·관용어·사자성어 메뉴', ('_build/words/menu.py', '_build/words/build.py', '_build/words/data/'), ['common/words/index.html'], [('.', ['_build/words/menu.py'])]),
    ('타자 연습', ('_build/typing/', '_build/break/', '_build/words/data/proverb.txt'), ['common/typing/[!i]*.html'], [('.', ['_build/typing/build.py'])]),
    ('타자 연습 메뉴', ('_build/typing/', '_build/words/data/proverb.txt'), ['common/typing/index.html'], [('.', ['_build/typing/menu.py'])]),
    ('맞춤법 검사기', ('_build/speller/menu.py',), ['common/speller/index.html'], [('.', ['_build/speller/menu.py'])]),
    ('기초 학습 일일학습', ('_build/study/', '_build/arith/', '_build/typing/data/', '_build/words/data/proverb.txt', '_build/words/data/saja.txt', '_build/origami/foot.html', '_build/origami/home.html', '_build/origami/head_snip.html'), ['common/study/g*.html'], [('.', ['_build/study/build.py'])]),
    ('프로젝트 세계시민교육', '_build/gced/', ['project/global/t*.html'], [('.', ['_build/gced/build.py'])]),
    ('프로젝트 독서교육', '_build/reading/', ['project/reading/*.html'], [('.', ['_build/reading/build.py'])]),
    ('기타 교과수학게임', ('_build/mathgame/', '_build/arith/skills.js'), ['project/mathgame/g*.html', 'project/mathgame/index.html'], [('.', ['_build/mathgame/build.py']), ('.', ['_build/mathgame/menu.py'])]),
    ('기타 사고력 수학', ('_build/thinking/', '_build/break/', '_build/origami/foot.html'), ['project/thinking/pattern.html', 'project/thinking/blank.html', 'project/thinking/logic.html', 'project/thinking/count.html', 'project/thinking/shape.html', 'project/thinking/clock.html', 'project/thinking/strategy.html'], [('.', ['_build/thinking/build.py'])]),
    ('기타 수학자 이야기', ('_build/mathpeople/', '_build/break/'), ['project/mathpeople/index.html', 'project/mathpeople/thales.html', 'project/mathpeople/archimedes.html', 'project/mathpeople/eratosthenes.html', 'project/mathpeople/fibonacci.html', 'project/mathpeople/pascal.html', 'project/mathpeople/choi.html', 'project/mathpeople/euler.html', 'project/mathpeople/germain.html', 'project/mathpeople/gauss.html', 'project/mathpeople/lovelace.html', 'project/mathpeople/ramanujan.html', 'project/mathpeople/mirzakhani.html', 'project/mathpeople/huh.html'], [('.', ['_build/mathpeople/build.py'])]),
    ('기타 수학 교구실', ('_build/mathtools/', '_build/break/'), ['project/mathtools/index.html', 'project/mathtools/base10.html', 'project/mathtools/fracbar.html', 'project/mathtools/geoboard.html', 'project/mathtools/pattern.html', 'project/mathtools/angle.html', 'project/mathtools/clock.html', 'project/mathtools/numline.html', 'project/mathtools/dice.html'], [('.', ['_build/mathtools/build.py'])]),
    ('기타 우리 반 그래프', ('_build/classgraph/', '_build/break/base.css', '_build/break/base.js', '_build/break/kit.py'), ['project/classgraph/survey.html', 'project/classgraph/graph.html', 'project/classgraph/news.html', 'project/classgraph/sheet.html', 'project/classgraph/picto.html', 'project/classgraph/lab.html'], [('.', ['_build/classgraph/build.py']), ('.', ['_build/logo/logo.py', 'project/classgraph/survey.html', 'project/classgraph/graph.html', 'project/classgraph/news.html', 'project/classgraph/sheet.html', 'project/classgraph/picto.html', 'project/classgraph/lab.html'])]),
    ('기타 수학 마술', ('_build/magic/', '_build/break/', '_build/origami/foot.html'), ['project/magic/n1089.html', 'project/magic/cards.html', 'project/magic/three.html', 'project/magic/calendar.html', 'project/magic/nine.html', 'project/magic/dicetower.html', 'project/magic/eleven.html', 'project/magic/predict.html'], [('.', ['_build/magic/build.py'])]),
    ('기타 그림 수학 사전', ('_build/mathdict/', '_build/break/'), ['project/mathdict/index.html', 'project/mathdict/book.html', 'project/mathdict/quiz.html', 'project/mathdict/num.html', 'project/mathdict/shape.html', 'project/mathdict/reldata.html', 'project/mathdict/all.html'], [('.', ['_build/mathdict/build.py'])]),
    ('기타 교실 수학 놀이', ('_build/mathplay/', '_build/break/', '_build/mathdict/figs.js', '_build/mathdict/dict.css'), ['project/mathplay/index.html', 'project/mathplay/bingo.html', 'project/mathplay/bignum.html', 'project/mathplay/fracwar.html', 'project/mathplay/area.html', 'project/mathplay/race.html', 'project/mathplay/pairs.html', 'project/mathplay/domino.html'], [('.', ['_build/mathplay/build.py'])]),
    ('기타 수학 방탈출', ('_build/escape/', '_build/break/kit.py', '_build/break/base.css', '_build/break/base.js', '_build/mathtools/page.css', '_build/mathtools/shell.js', '_build/origami/foot.html', '_build/origami/home.html', '_build/origami/head_snip.html'), ['project/escape/toy.html', 'project/escape/space.html', 'project/escape/museum.html', 'project/escape/board.html'], [('.', ['_build/escape/build.py'])]),
    ('기타 수학 미술', ('_build/mathart/', '_build/break/'), ['project/mathart/index.html', 'project/mathart/mirror.html', 'project/mathart/mandala.html', 'project/mathart/tile.html', 'project/mathart/string.html'], [('.', ['_build/mathart/build.py'])]),
    ('기타 어림 왕', ('_build/estimate/', '_build/break/'), ['project/estimate/index.html', 'project/estimate/length.html', 'project/estimate/angle.html', 'project/estimate/count.html', 'project/estimate/time.html', 'project/estimate/calc.html'], [('.', ['_build/estimate/build.py'])]),
    ('기타 생활 속 수학', ('_build/lifemath/', '_build/break/'), ['project/lifemath/index.html', 'project/lifemath/shop.html', 'project/lifemath/change.html', 'project/lifemath/recipe.html', 'project/lifemath/time.html', 'project/lifemath/allow.html', 'project/lifemath/day.html'], [('.', ['_build/lifemath/build.py'])]),
    ('기타 수학 퀴즈쇼', ('_build/quizshow/', '_build/break/', '_build/words/data/proverb.txt'), ['project/quizshow/index.html', 'project/quizshow/lowe.html', 'project/quizshow/low.html', 'project/quizshow/lowh.html', 'project/quizshow/mide.html', 'project/quizshow/mid.html', 'project/quizshow/midh.html', 'project/quizshow/highe.html', 'project/quizshow/high.html', 'project/quizshow/highh.html', 'project/quizshow/my.html'], [('.', ['_build/quizshow/build.py'])]),
    ('기타 코딩', ('_build/coding/', '_build/break/'), ['project/coding/index.html', 'project/coding/missions.html', 'project/coding/free.html'], [('.', ['_build/coding/build.py'])]),
    ('쉬는 시간 판 놀이', ('_build/board/', '_build/break/'), ['break/board/omok.html', 'break/board/baduk.html', 'break/board/connect4.html', 'break/board/othello.html', 'break/board/janggi.html'], [('.', ['_build/board/build.py'])]),
    ('기타 수학 보드게임', ('_build/mathboard/', '_build/break/'), ['project/mathboard/index.html', 'project/mathboard/product.html', 'project/mathboard/fifteen.html', 'project/mathboard/dots.html'], [('.', ['_build/mathboard/build.py'])]),
    ('기타 일일수학', ('_build/daily/', '_build/arith/', '_build/origami/foot.html', '_build/origami/home.html', '_build/origami/head_snip.html'), ['project/daily/g1.html', 'project/daily/g2.html', 'project/daily/g3.html', 'project/daily/g4.html', 'project/daily/g5.html', 'project/daily/g6.html'], [('.', ['_build/daily/build.py'])]),
    ('기타 창의수학게임', ('_build/creative/', '_build/origami/foot.html', '_build/origami/home.html', '_build/origami/head_snip.html'), ['project/creative/magic.html', 'project/creative/tangram.html', 'project/creative/kenken.html', 'project/creative/hanoi.html', 'project/creative/nonogram.html', 'project/creative/make.html', 'project/creative/balance.html', 'project/creative/match.html', 'project/creative/pento.html', 'project/creative/nim.html', 'project/creative/blocks.html', 'project/creative/water.html', 'project/creative/baseball.html', 'project/creative/pizza.html', 'project/creative/frog.html', 'project/creative/kakuro.html', 'project/creative/pyramid.html', 'project/creative/path.html', 'project/creative/lights.html', 'project/creative/slide.html', 'project/creative/river.html', 'project/creative/mirror.html', 'project/creative/net.html', 'project/creative/laser.html'], [('.', ['_build/creative/build.py'])]),
    ('프로젝트 도서 활용 세계시민교육', '_build/gced-books/', ['project/gced-books/*.html', 'project/gced-books/*/*.html'], [('.', ['_build/gced-books/build.py'])]),
    ('특색교육 체스 학습관', ('_build/chess/', '_build/break/'), ['special/chess/m*.html'], [('.', ['_build/chess/build.py'])]),
    ('교육 프로그램 바둑 학습관', ('_build/baduk/', '_build/break/'), ['special/baduk/m*.html', 'special/baduk/plan.html', 'special/baduk/print.html', 'special/baduk/league.html'], [('.', ['_build/baduk/build.py'])]),
    ('교육 프로그램 루빅스 큐브 학습관', ('_build/cube/', '_build/mark3d/flat.js', '_build/break/'), ['special/cube/m*.html', 'special/cube/helper.html', 'special/cube/timer.html', 'special/cube/cards.html', 'special/cube/mosaic.html'], [('.', ['_build/cube/build.py'])]),
    ('수업 도구 화면 캡처·확대·띄워 두기', ('_build/lessontools/', '_build/linktools/page.css', '_build/origami/foot.html', '_build/origami/home.html', '_build/origami/head_snip.html'), ['lesson-tools/capture.html', 'lesson-tools/zoom.html', 'lesson-tools/pin.html', 'lesson-tools/spot.html', 'lesson-tools/postit.html'], [('.', ['_build/lessontools/build.py'])]),
    ('교실 도구 QR·주소 줄이기·PDF', ('_build/linktools/', '_build/class/qr.min.js', '_build/origami/foot.html', '_build/origami/home.html', '_build/origami/head_snip.html'), ['qr/index.html', 'shorturl/index.html', 'pdf/index.html'], [('.', ['_build/linktools/build.py'])]),
    ('교실 도구 서명 받기', ('_build/sign/', '_build/linktools/page.html', '_build/linktools/page.css', '_build/linktools/common.js', '_build/class/qr.min.js', '_build/origami/foot.html', '_build/origami/home.html', '_build/origami/head_snip.html'), ['sign/index.html'], [('.', ['_build/sign/build.py'])]),
    ('업무 감염병 코드 판별기', ('_build/disease/', '_build/work/'), ['work/disease-code/index.html'], [('.', ['_build/disease/build.py'])]),
    ('업무 연수 이력 계산기', ('_build/training/', '_build/work/'), ['work/training/index.html'], [('.', ['_build/training/build.py'])]),
    ('업무 T할일모아 안내', ('_build/todo/', '_build/work/'), ['work/todo/index.html'], [('.', ['_build/todo/build.py'])]),
    ('업무 개인 방', ('_build/private/', '_build/library/build.py', '_build/library/cover/', '_build/work/'), ['work/private/index.html'], [('.', ['_build/private/build.py'])]),
    ('업무 공통 틀(반편성·예산)', ('_build/work/',), ['work/class-assign/index.html', 'work/budget/index.html'], [('.', ['_build/work/shell.py'])]),
    ('교실 도구 이름표·라벨 인쇄', ('_build/label/', '_build/linktools/page.css', 'grade4/math/_build/sheets/base/', '_build/origami/foot.html', '_build/origami/home.html', '_build/origami/head_snip.html'), ['label/index.html'], [('.', ['_build/label/build.py'])]),
    ('교실 도구 상장·수료증 만들기', ('_build/cert/', '_build/linktools/page.css', 'grade4/math/_build/sheets/base/', '_build/origami/foot.html', '_build/origami/home.html', '_build/origami/head_snip.html'), ['cert/index.html'], [('.', ['_build/cert/build.py'])]),
    ('기초 학습 교과 책 만들기', ('_build/subjbook/', '_build/changche/art/', '_build/mathdict/figs.js'), ['common/subjbook/index.html', 'common/subjbook/*.json'], [('.', ['_build/subjbook/build.py'])]),
    ('교육 프로그램 창체 자료실', ('_build/changche/', '_build/origami/foot.html', '_build/origami/home.html', '_build/origami/head_snip.html'), ['project/changche/index.html', 'project/changche/plan.html', 'project/changche/log.html', 'project/changche/check.html', 'project/changche/guide.html', 'project/changche/bell.html', 'project/changche/bell/*.json', 'project/changche/morning.html', 'project/changche/morning/*.json', 'project/changche/poster.html', 'project/changche/poster/*.json', 'project/changche/letter.html', 'project/changche/letter/*.json', 'project/changche/role.html', 'project/changche/role/*.json', 'project/changche/doll.html', 'project/changche/doll/*.json', 'project/changche/book.html', 'project/changche/game.html', 'project/changche/game/*.json', 'project/changche/play/*.html', 'project/changche/deck/*.json'], [('.', ['_build/changche/build.py'])]),
    ('교실 도구 계절·행사 만들기', ('_build/craft/', '_build/origami/foot.html', '_build/origami/home.html', '_build/origami/head_snip.html'), ['craft/m*.html'], [('.', ['_build/craft/build.py'])]),
    ('기타 도장 만들기', ('_build/stamp/stamp.html', '_build/stamp/build.py', '_build/origami/foot.html', '_build/origami/home.html', '_build/origami/head_snip.html'), ['project/stamp/index.html'], [('.', ['_build/stamp/build.py'])]),
    ('1~6학년 수학 영상 메뉴', ('_build/video3/', '_build/youtube/channel.json'), ['grade1/math/videos/index.html', 'grade2/math/videos/index.html', 'grade3/math/videos/index.html', 'grade4/math/videos/index.html', 'grade5/math/videos/index.html', 'grade6/math/videos/index.html', *[f'grade{g}/math/index.html' for g in range(1, 7)]], [('.', ['_build/video3/build.py'])]),
    ('3~5학년 과학 영상 메뉴', ('_build/video3/', '_build/youtube/channel.json'), ['grade3/science/videos/index.html', 'grade3/science/index.html', 'grade4/science/videos/index.html', 'grade4/science/index.html', 'grade5/science/videos/index.html', 'grade5/science/index.html'], [('.', ['_build/video3/build_sci.py'])]),
    ('3~6학년 사회 영상 메뉴', ('_build/video3/', '_build/youtube/channel.json'), ['grade3/social/videos/index.html', 'grade3/social/index.html', 'grade4/social/videos/index.html', 'grade4/social/index.html'], [('.', ['_build/video3/build_soc.py'])]),
    ('초등역사 영상 메뉴', ('_build/video3/', '_build/youtube/channel.json'), ['common/history/index.html', 'grade5/social/index.html', 'grade6/social/index.html', 'common/index.html'], [('.', ['_build/video3/build_hist.py'])]),
    ('3학년 분수 개념 영상 메뉴', ('_build/video3/', '_build/youtube/channel.json'), ['grade3/math/frac-videos/index.html', 'grade3/math/index.html'], [('.', ['_build/video3/build_frac.py'])]),
    ('교육 프로그램 3D 체험관', ('_build/play3dhub/', '_build/library/games3d/games.txt', '_build/library/games3d/cover/', 'project/escape/index.html'), ['project/play3d/index.html'], [('.', ['_build/play3dhub/build.py'])]),
    ('온라인 수학 문화관', ('_build/online/museum/',), ['online/math-museum/index.html'], [('.', ['_build/online/museum/build.py'])]),
    ('온라인 배움터', ('_build/online/', '_build/play3dhub/page.html', 'common/steps/index.html'), ['online/index.html'], [('.', ['_build/online/build.py'])]),
    ('유튜브 영상', ('_build/youtube/', '_build/video3/'), ['youtube/index.html', 'special/cube/index.html'], [('.', ['_build/youtube/build.py'])]),
]


def changed(since):
    """올라온(또는 아직 올리지 않은) 변경 파일 목록. 알 수 없으면 None"""
    if since and set(since) != {'0'}:
        r = subprocess.run(['git', 'diff', '--name-only', since, 'HEAD'], cwd=ROOT, capture_output=True, text=True)
        return None if r.returncode else r.stdout.split()
    r = subprocess.run(['git', 'status', '--porcelain', '--untracked-files=all'], cwd=ROOT, capture_output=True, text=True)
    return None if r.returncode else [l[3:].split(' -> ')[-1].strip('"') for l in r.stdout.splitlines()]


def files_of(globs):
    return sorted({os.path.relpath(p, ROOT) for g in globs for p in glob.glob(os.path.join(ROOT, g))})


def sha(rel):
    import hashlib
    p = os.path.join(ROOT, rel)
    return hashlib.sha1(open(p, 'rb').read()).hexdigest() if os.path.exists(p) else None


def home_fragment():
    """수학 단원 앱(밖에서 빌드해 덮는 파일)에 홈 단추 조각이 없으면 넣음"""
    tpl = open(os.path.join(ROOT, '_build/auto/hj_home.html'), encoding='utf-8').read().strip()
    n = 0
    for p in sorted(glob.glob(os.path.join(ROOT, 'grade*/math/*/u*.html'))):
        s = open(p, encoding='utf-8').read()
        if 'id="hj-home"' in s or 'http-equiv="refresh"' in s or '</body>' not in s: continue
        href = os.path.relpath(os.path.join(ROOT, 'index.html'), os.path.dirname(p)).replace(os.sep, '/')
        frag = tpl.replace('{HREF}', href) + '\n'
        k = s.find('<!--hj-cicons-->')
        if k < 0: k = s.rfind('</body>')
        s = s[:k] + frag + s[k:]
        open(p, 'w', encoding='utf-8').write(s); n += 1
        LOG.append(f'홈 단추 조각 다시 넣음: {os.path.relpath(p, ROOT)}')
    return n


def math_inject(todo):
    sys.path.insert(0, os.path.join(ROOT, 'grade3/math/_ex'))
    here = os.getcwd(); os.chdir(os.path.join(ROOT, 'grade3/math/_ex'))
    try:
        import importlib
        for name in ('apply', 'help', 'ans'):
            M = importlib.import_module(name)
            pat = {'apply': 'ex_*.py', 'help': 'help_*.py', 'ans': 'ans_*.py'}[name]
            for f in sorted(glob.glob(pat)):
                try:
                    D = importlib.import_module(f[:-3])
                    path = os.path.join(ROOT, 'grade3/math', D.FILE)
                    if not os.path.exists(path): continue
                    if name == 'apply': M.patch(path, D.EX, D.T, getattr(D, 'SIG', None))
                    else: M.patch(path, D)
                except Exception:
                    ERR.append(f'수학 {name}.py — {f}\n' + traceback.format_exc()[-1200:])
            todo += M.TODO
            LOG.append(f'수학 {name}.py 적용')
        P = importlib.import_module('pics')
        try: P.main(); todo += P.TODO
        except Exception: ERR.append('수학 pics.py\n' + traceback.format_exc()[-1200:])
        try:
            r = subprocess.run([sys.executable, os.path.join(ROOT, '_build/mathgs/apply.py')], capture_output=True, text=True)
            if r.returncode: ERR.append('수학 구글 시트 연결(mathgs/apply.py)\n' + (r.stdout + r.stderr)[-1200:])
            else: LOG.append('수학 앱 구글 시트 연결 조각 확인')
        except Exception: ERR.append('수학 mathgs/apply.py\n' + traceback.format_exc()[-1200:])
    finally:
        os.chdir(here)


def links():
    bad = []
    for p in glob.glob(os.path.join(ROOT, '**/*.html'), recursive=True):
        rel = os.path.relpath(p, ROOT)
        if rel.startswith('_') or '/_' in rel: continue
        s = open(p, encoding='utf-8', errors='ignore').read(); d = os.path.dirname(p)
        refs = set(re.findall(r'href=["\']([^"\'#?:]+\.html)["\']', s))
        refs |= set(re.findall(r'["\']f["\']\s*:\s*["\']([\w\-./]+\.html)["\']', s))
        refs |= set(re.findall(r'url=([^"\'>:]+\.html)', s))
        for r in refs:
            if not os.path.exists(os.path.normpath(os.path.join(d, r))): bad.append(f'{rel} → {r}')
        if '종이접기 자료입니다' in s and not rel.startswith('break/origami/'): bad.append(f'{rel} → 꼬리말이 "종이접기 자료"로 되어 있음(다른 자료에서 복사한 꼬리말)')
    return bad


def main():
    a = sys.argv[1:]
    since = a[a.index('--since') + 1] if '--since' in a else None
    ch = changed(since) or []
    todo = []

    def inject():  # 넣기·덮개(여러 번 돌려도 같은 결과)
        home_fragment()
        run('grade3/math/_ex', 'sigmake.py')  # 새 데이터 파일(SIG 없음)에 칸 이름표 적기
        del todo[:]; math_inject(todo)
        run('grade3/social/_ex', 'apply.py')
        run('.', '_build/project/apply.py')    # 3-1 사회 프로젝트 판
        run('.', '_build/theme/apply_theme.py')          # 메뉴 먼저(오늘의 교실 산책처럼 새로 빌드한 메뉴에 표시가 붙어야 덮개가 건너뜀)
        run('.', '_build/share/build.py')         # 학생 화면 만들기: 덮개까지 입힌 메뉴에서 목록을 읽으므로 여기서(BUILDS에 넣으면 메뉴를 다시 만드는 도중에 읽게 됨)
        run('.', '_build/theme/apply_content_theme.py')
        run('.', '_build/logo/logo.py')          # 덮개를 입히지 않는 자체 디자인 쪽에 선생님 로고

    # A. 올라온 HTML 그대로 넣기·덮개 → 이것이 '지금 HTML'
    inject()
    # B. 원본에서 다시 빌드해 보고, '지금 HTML'과 견줌 (안전장치)
    #    원본만 바뀌었으면 → 새로 만든 것으로 바꿈(원래 뜻)
    #    HTML에 손댄 흔적이 있는데 원본으로 만든 것과 다르면 → HTML을 그대로 두고 '원본에 반영 필요'로 알림(고친 내용이 사라지지 않게)
    import shutil, tempfile
    keep = tempfile.mkdtemp(); before = {}; plan = []
    for name, src, outs, cmds in BUILDS:
        fs = files_of(outs)
        for f in fs:
            before[f] = sha(f); os.makedirs(os.path.dirname(os.path.join(keep, f)) or keep, exist_ok=True); shutil.copy2(os.path.join(ROOT, f), os.path.join(keep, f))
        plan.append((name, src, fs, any(c.startswith(src) for c in ch)))
        for cwd, args in cmds: run(cwd, *args)
    inject()
    restored, src_todo = [], []
    for name, src, fs, src_changed in plan:
        for f in fs:
            if sha(f) == before[f]: continue
            if src_changed and f not in ch: continue  # 원본을 고친 결과 — 그대로 받아들임
            shutil.copy2(os.path.join(keep, f), os.path.join(ROOT, f)); restored.append(f)
            msg = f'원본에 반영 필요 — {name}: {f} (HTML에 원본에 없는 내용이 있어 HTML을 그대로 두었습니다. 원본 {src}에 같은 수정을 넣어 주세요)'
            src_todo.append(msg)
            if f in ch: ERR.append(msg)  # 이번에 올라온 수정이면 실패 메일로 알림(예전 것은 todo.md에만)
    shutil.rmtree(keep, ignore_errors=True)
    if restored: inject()  # 되돌린 HTML 기준으로 메뉴·덮개를 다시 맞춤
    todo += src_todo
    # 6. 점검
    for b in links(): ERR.append('깨진 링크: ' + b)
    mt = tempfile.mkdtemp(); run('.', '_build/mathsite/export.py', mt); shutil.rmtree(mt, ignore_errors=True)  # 따로 사이트 '초등 수학 게임'이 만들어지는지
    r = run('grade3/social/_ex', 'apply.py', 'check')
    if re.search(r'문제 [1-9]', r.stdout): todo.append('사회 예시: ' + ' / '.join(l for l in r.stdout.splitlines() if '문제 0' not in l)[:400])
    head = ('# 할 일 (자동 점검, 손으로 고치지 마세요)\n\n'
            '- 내용이 필요한 새 칸: 앱이 바뀌어 예시·도움·답이 아직 없는 칸입니다.\n'
            '- 원본에 반영 필요: 원본에서 만드는 HTML만 고쳐져 있는 곳입니다(그대로 두면 다음 빌드 때 사라질 수 있음).\n'
            'Claude에게 "todo.md 채워 줘"라고 하면 처리합니다.\n'
            '(채운 뒤 grade3/math/_ex/sigmake.py 그 파일.py 로 이름표를 새로 적습니다.)\n\n')
    body = ''.join(f'- {t}\n' for t in sorted(set(todo))) or '- 없음\n'
    tp = os.path.join(ROOT, '_build/auto/todo.md')
    old = open(tp, encoding='utf-8').read() if os.path.exists(tp) else ''
    if old != head + body: open(tp, 'w', encoding='utf-8').write(head + body)
    print('\n'.join(LOG))
    print(f'\n새 칸(내용 필요) {len(set(todo))}개 · 문제 {len(ERR)}개')
    for e in ERR: print('\n[문제] ' + e)
    out = os.environ.get('GITHUB_STEP_SUMMARY')
    if out:
        with open(out, 'a', encoding='utf-8') as f:
            f.write(f'## 자동 보완\n- 내용이 필요한 새 칸: {len(set(todo))}개\n- 문제: {len(ERR)}개\n')
            for e in ERR: f.write(f'\n```\n{e}\n```\n')
            if todo: f.write('\n' + body)
    sys.exit(1 if ERR else 0)


if __name__ == '__main__':
    main()
