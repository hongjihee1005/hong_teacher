#!/usr/bin/env python3
"""선생님 로고를 사이트 자료에 작게 넣습니다(2026-12-25 선생님 요청). 여러 번 실행해도 안전합니다.

    python3 _build/logo/logo.py            # 자체 디자인 쪽(공통 덮개를 입히지 않는 곳) 모두
    python3 _build/logo/logo.py a.html     # 지정한 파일만

- 덮개를 입힌 수업 자료: apply_content_theme.py가 js('c')를 덮개 스크립트 끝에 붙임
- 메뉴 쪽: theme.css의 .hj-mark에 그림이 글자로 들어 있음(그림을 바꾸면 그 줄도 바꿀 것)
- 모든 쪽: 로고를 지우거나 숨기면 되돌리는 keep.js를 <!--hj-keep--> 조각으로 넣음
- 가로로 긴 화면용 가운데 무대: <!--hj-wide--> 조각(_build/wide/wide.js)을 활동 화면(WIDE_IN)의 <body> 바로 뒤에
- 3D 쪽의 인쇄물(배움 노트·종이접기 등): <!--hj-lgprint--> 조각(종이 아래 여백에만)
- 자체 디자인 쪽: 이 파일이 <!--hj-logo--> 조각을 </body> 앞에 넣음(자동 보완 run_all.py가 돌림)
"""
import base64, pathlib, re, sys
from urllib.parse import quote
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
URI = 'data:image/webp;base64,' + base64.b64encode((HERE / 'logo96.webp').read_bytes()).decode()
def js(mode):
    return (HERE / 'logo.js').read_text(encoding='utf-8').replace('{WEBP}', URI).replace('{MODE}', mode)
FOOT = (ROOT / '_build/theme/foot.js').read_text(encoding='utf-8')   # 꼬리말은 언제나 화면 맨 아래
CRN = '<!--hj-crn--><script>' + FOOT.split('/*CRN*/')[1].strip() + '</script><!--/hj-crn-->'   # 저작권 안내 링크만(꼬리말 조각이 없는 쪽: 초등사회·차근차근·3D 놀이 등, 2026-12-26)
# 이미 로고가 있거나(창체 자료실·초등사회·차근차근 시리즈·반편성 도우미·체스 수업 판) 쪽
SKIP = ('online/math-museum/', 'project/changche/', 'common/social/', 'grade3/math/fraction/', 'grade3/math/multiply/', 'grade3/math/divide/', 'grade4/math/decimal/', 'grade4/math/time/', 'grade5/math/reduce/', 'grade5/math/fraccalc/', 'grade4/social/map/', 'grade6/social/economy/', 'grade6/social/democracy/', 'grade6/science/sky/', 'grade6/science/force/', 'grade6/science/light/', 'grade6/science/life/', 'grade6/science/land/', 'grade6/science/matter/', 'grade6/science/solution/', 'grade6/science/elec/', 'grade6/science/heat/', 'grade6/science/wild/', 'special/chess/class/', 'project/detective/', 'project/writing/', 'project/soundtown/', 'project/bookroom/')
# 로고 지킴이(keep.js, 2026-12-25 선생님 '로고 되돌아오게'): 지우거나 숨기거나 바꾼 로고를 되돌림. 3D 그림 안의 로고(mark3d)만 있는 쪽은 필요 없음
KEEP_Q = 'img.hj-lg,img.hj-lgt,.hj-top .hj-mark,img.ccl,img.cclg,img#logo,img[alt*="홍지희 로고"]'
KEEP = '<!--hj-keep--><script>' + (HERE / 'keep.js').read_text(encoding='utf-8').strip().replace('{Q}', KEEP_Q) + '</script><!--/hj-keep-->'
CT = '<!--hj-ct--><script>' + (ROOT / '_build/theme/contact.js').read_text(encoding='utf-8').strip() + '</script><!--/hj-ct-->'   # 이메일·카카오 작은 창(2027-01-01 선생님 '교사가 메인으로 쓸 만한 곳과 메뉴들에만'): 첫 화면·큰 메뉴 첫 쪽에만. 단원·차시 목록과 수업 화면에는 넣지 말 것
CT_IN = ('index.html', 'tools/index.html', 'lesson-tools/index.html', 'craft/index.html', 'work/index.html', 'common/index.html', 'project/index.html', 'online/index.html', 'break/index.html', *(f'grade{g}/index.html' for g in range(1, 7)))
def keeps(f, s):
    rel = f.relative_to(ROOT).as_posix()
    if rel.startswith(('_', '.git')) or '/_' in rel or 'http-equiv="refresh"' in s or '</body>' not in s: return False
    return 'hj-lgcss' in s or 'class="hj-mark"' in s or not ('WebGLRenderer' in s or 'HJRenderer' in s)
# 3D 쪽(놀이·방탈출·종이접기)과 영어 책방은 화면 로고가 그림 안에 있으므로 인쇄에만: 종이 아래 여백 오른쪽 6.5mm(2026-12-31). 인쇄물에 로고를 스스로 넣는 놀이(play3d의 LN.logo)는 뺌
PRN = '<!--hj-lgprint--><style>@page{@bottom-right{content:url("data:image/svg+xml,' + quote(f'<svg xmlns="http://www.w3.org/2000/svg" width="6.5mm" height="6.5mm" viewBox="0 0 96 96"><image width="96" height="96" href="{URI}"/></svg>', safe='') + '");vertical-align:middle}}</style><!--/hj-lgprint-->'
def prints(f, s):
    rel = f.relative_to(ROOT).as_posix()
    return (not rel.startswith(('_', '.git') + SKIP) or rel == 'project/bookroom/index.html') and '/_' not in rel and 'print()' in s and ('WebGLRenderer' in s or 'HJRenderer' in s or rel == 'project/bookroom/index.html') and 'LN.logo' not in s and '@bottom-right' not in s and 'http-equiv="refresh"' not in s and '</body>' in s
def target(f, s):
    rel = f.relative_to(ROOT).as_posix()
    if rel.startswith(('_', '.git') + SKIP) or '/_' in rel: return False
    if 'http-equiv="refresh"' in s or 'id="hj-theme"' in s or 'id="hj-ctheme"' in s: return False
    if ('WebGLRenderer' in s or 'HJRenderer' in s) and not rel.startswith(('common/music/', 'common/listen/')): return False   # 3D 쪽은 로고가 3D 그림 안에 이미 있음(_build/mark3d)
    return '</body>' in s
# 가로로 긴 화면에서 활동 화면을 가운데 1760px 무대로 모음(2026-12-27 선생님: '양 끝으로 붙으니 한눈에 보기 힘들다' — 그림이 가득한 메뉴는 그대로). 원본 _build/wide/wide.js
WIDE = '<!--hj-wide--><script>' + (ROOT / '_build/wide/wide.js').read_text(encoding='utf-8').strip() + '</script><!--/hj-wide-->'
WIDE_IN = tuple(f'common/{x}/' for x in 'arith hanja words dictation music listen typing study'.split()) + tuple(f'project/{x}/' for x in 'daily thinking mathpeople mathplay coding estimate lifemath quizshow mathboard magic mathtools mathart classgraph mathdict creative mathgame global gced-books reading bookroom detective'.split()) + ('break/', 'special/baduk/', 'special/chess/m', 'special/cube/', 'thinking/', 'grade1/math/', 'grade2/math/')
def wide(f, s):
    rel = f.relative_to(ROOT).as_posix()
    if not rel.startswith(WIDE_IN) or 'http-equiv="refresh"' in s or 'id="hj-theme"' in s or 'id="hj-ctheme"' in s: return False
    return f.name != 'index.html' or rel.startswith(('project/reading/', 'project/bookroom/', 'project/detective/'))
def apply(f):
    s = f.read_text(encoding='utf-8'); o = s
    s = re.sub(r'<!--hj-wide-->.*?<!--/hj-wide-->', '', s, flags=re.S)
    if wide(f, s): s = re.sub(r'<body[^>]*>', lambda m: m[0] + WIDE, s, count=1)
    s = re.sub(r'<!--hj-logo-->.*?<!--/hj-logo-->', '', s, flags=re.S)
    if target(f, s):
        j = s.rfind('</body>'); s = s[:j] + f'<!--hj-logo--><script>{js("s")}\n{FOOT}</script><!--/hj-logo-->' + s[j:]
    s = re.sub(r'<!--hj-lgprint-->.*?<!--/hj-lgprint-->', '', s, flags=re.S)
    if prints(f, s): j = s.rfind('</body>'); s = s[:j] + PRN + s[j:]
    s = re.sub(r'<!--hj-keep-->.*?<!--/hj-keep-->', '', s, flags=re.S)
    if keeps(f, s): j = s.rfind('</body>'); s = s[:j] + KEEP + s[j:]
    s = re.sub(r'<!--hj-ct-->.*?<!--/hj-ct-->', '', s, flags=re.S)
    if f.relative_to(ROOT).as_posix() in CT_IN: j = s.rfind('</body>'); s = s[:j] + CT + s[j:]
    s = re.sub(r'<!--hj-crn-->.*?<!--/hj-crn-->', '', s, flags=re.S)
    rel = f.relative_to(ROOT).as_posix()
    if rel.startswith(('craft/', 'lesson-tools/', 'thinking/', 'project/stamp/', 'project/guide3d/')) and '/*CRN*/' not in s and (re.search(r'만든\s사람', s) or 'class="hj-top"' in s and '<footer' not in s or re.search(r'id="menu" class="menu"|class="menu" id="menu"', s)) and 'copyright.html' not in s and 'http-equiv="refresh"' not in s and '</body>' in s and not (rel.startswith(('_', '.git')) or '/_' in rel): j = s.rfind('</body>'); s = s[:j] + CRN + s[j:]
    if s != o: f.write_text(s, encoding='utf-8'); return True
    return False
if __name__ == '__main__':
    files = [pathlib.Path(a).resolve() for a in sys.argv[1:]] or sorted(p for p in ROOT.rglob('*.html') if '.git' not in p.parts)
    print(f'{sum(apply(f) for f in files)}개 쪽에 로고·로고 지킴이')
