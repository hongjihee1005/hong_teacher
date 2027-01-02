#!/usr/bin/env python3
"""수업 자료(메뉴가 아닌 페이지)에 공통 글꼴·색 덮개를 씌웁니다. 여러 번 실행해도 안전합니다.

    python3 _build/theme/apply_content_theme.py            # 모든 자료 페이지
    python3 _build/theme/apply_content_theme.py a.html     # 지정한 파일만

원본: _build/theme/content.css (Jua·Gowun Dodum 이름에 Pretendard 글꼴을 연결하고, 바탕·글자색 변수를 밝고 따뜻하게 덮어씀)
"""
import pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
ROOT = pathlib.Path(__file__).resolve().parents[2]
CSS = (pathlib.Path(__file__).with_name('content.css')).read_text(encoding='utf-8')
# 수업 스튜디오 껍데기 v4(2026-10-27): 덮개 뒤에 붙여 덮개보다 우선
CSS += '\n' + (pathlib.Path(__file__).with_name('shell.css')).read_text(encoding='utf-8')
BLOCK = f'<!--hj-ctheme--><style id="hj-ctheme">{CSS}</style><!--/hj-ctheme-->'
# 교실 도구·업무 도구 쪽의 글자 크기(2026-12-25): 이 쪽들에만 덮개 끝에 붙임
TOOLCSS = (pathlib.Path(__file__).with_name('tools.css')).read_text(encoding='utf-8')
TOOLS = ('share/', 'lesson-tools/', 'pdf/', 'sign/', 'qr/', 'shorturl/', 'label/', 'cert/', 'craft/', 'project/stamp/', 'work/disease-code/', 'work/training/')
JS = (pathlib.Path(__file__).with_name('content.js')).read_text(encoding='utf-8')
# 이모지 자리 선 아이콘(content.js hj-eicons): 메뉴 icons.js의 길 가운데 지도에 쓰인 것만 넣음(2026-10-27)
import emfont as _emfont  # 이모지 한 가지 색 글꼴을 쪽마다 잘라 넣음
import json as _json
_ICONS = (pathlib.Path(__file__).with_name('icons.js')).read_text(encoding='utf-8')
_PBLK = _ICONS.split('var P={', 1)[1].split('\nvar E={}', 1)[0]   # P 객체 안만 읽음(뒤쪽 m() 지도의 같은 이름이 덮어쓰지 않게)
_PATHS = dict(re.findall(r"(\w+):'(.*?)'(?=,\s*\w+:'|\};)", _PBLK, re.S))
_map = JS.split('/*HJ_EI_MAP*/')[1].split('/*/HJ_EI_MAP*/')[0]
_used = sorted(set(re.findall(r"m\('(\w+)'", _map)))
assert all(k in _PATHS for k in _used), [k for k in _used if k not in _PATHS]
JS = JS.replace('/*HJ_ICONS*/{}', _json.dumps({k: _PATHS[k] for k in _used}, ensure_ascii=False))
JS += '\n' + (pathlib.Path(__file__).with_name('shell.js')).read_text(encoding='utf-8')
JS += '\n' + (pathlib.Path(__file__).with_name('foot.js')).read_text(encoding='utf-8')   # 꼬리말·학생 부르기는 언제나 화면 맨 아래(2026-12-25)
# 선생님 로고(2026-12-25): 화면 위 막대와 인쇄 종이 아래 여백에 작게
import importlib.util as _iu
_sp = _iu.spec_from_file_location('hj_logo', ROOT / '_build/logo/logo.py'); _logo = _iu.module_from_spec(_sp); _sp.loader.exec_module(_logo)
JS += '\n' + _logo.js('c')
JBLOCK = f'<!--hj-cicons--><script>{JS}</script><!--/hj-cicons-->'

EMO = re.compile(r'[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\u2300-\u23FF\uFE0F\u200D]+')
_NEXT = {}
_LIST = {}
import html as _html, json as _json
def list_of(f):
    d = f.parent
    if d not in _LIST:
        idx = d / 'index.html'; out = []
        if idx.exists():
            t = idx.read_text(encoding='utf-8')
            clean = lambda x: EMO.sub('', re.sub(r'<[^>]+>', '', x)).strip()
            for h, body in re.findall(r'<a class="card[^"]*" href="([\w\-]+\.html)"[^>]*>(.*?)</a>', t, re.S):
                if h in [o[0] for o in out] or not (d / h).exists(): continue
                nm = re.search(r'<span class="nm">(.*?)</span>', body, re.S)
                tg = re.search(r'<span class="tag"[^>]*>(.*?)</span>', body, re.S)
                out.append([h, clean(nm.group(1)) if nm else h, clean(tg.group(1)) if tg else ''])
        _LIST[d] = out
    return _LIST[d]
def next_of(f):
    """같은 폴더 자료 목록(index.html)의 차시 순서에서 다음 차시(주소, 제목)."""
    d = f.parent
    if d not in _NEXT:
        idx = d / 'index.html'; m = {}
        if idx.exists():
            t = idx.read_text(encoding='utf-8'); order = []
            for h, body in re.findall(r'<a class="card[^"]*" href="(u\d+-l?\d+\.html)"[^>]*>(.*?)</a>', t, re.S):
                if h in [o[0] for o in order] or not (d / h).exists(): continue
                nm = re.search(r'<span class="nm">(.*?)</span>', body, re.S)
                tg = re.search(r'<span class="tag"[^>]*>(.*?)</span>', body, re.S)
                clean = lambda x: EMO.sub('', re.sub(r'<[^>]+>', '', x)).strip()
                order.append((h, clean(nm.group(1)) if nm else h, clean(tg.group(1)) if tg else ''))
            for a, b in zip(order, order[1:]): m[a[0]] = b
            for a in order: m.setdefault(a[0], None)
        _NEXT[d] = m
    return _NEXT[d].get(f.name, False)

def target(f, s):
    rel = f.relative_to(ROOT).as_posix()
    if rel.startswith(('_', '.git')) or '/_' in rel: return False
    if rel.startswith('class/') and rel != 'class/index.html': return False
    if rel.startswith(('work/class-assign/', 'work/budget/', 'work/curriculum/', 'work/changche/', 'work/private/', 'work/library/', 'project/changche/', 'grade3/math/fraction/', 'grade3/math/multiply/', 'grade3/math/divide/', 'grade4/math/decimal/', 'grade4/math/time/', 'grade5/math/reduce/', 'grade5/math/fraccalc/', 'grade4/social/map/', 'grade6/social/economy/', 'grade6/social/democracy/', 'grade6/science/sky/', 'grade6/science/force/', 'grade6/science/light/', 'grade6/science/life/', 'grade6/science/land/', 'grade6/science/matter/', 'grade6/science/solution/', 'grade6/science/elec/', 'grade6/science/heat/', 'grade6/science/wild/', 'common/social/', 'common/subjbook/', 'break/origami/class.html')): return False   # 반편성 도우미·예산요구서 근거 찾기(2026-12-11): 자체 디자인·글꼴이라 덮개를 입히지 않음, 창체 자료실(2026-12-12)도 같음
    if rel.startswith('project/escape/') and rel.endswith('-3d.html'): return False   # 3D 방탈출(2026-12-23): 자체 화면이라 덮개를 입히지 않음
    if rel.startswith('project/mine/'): return False   # 보석 광산 3D(2026-12-24): 자체 화면
    if rel.startswith(('project/marble/', 'project/drop/', 'project/news/', 'project/garden/', 'project/cannon/', 'project/fossil/', 'project/builder/', 'project/rhythm/', 'project/station/', 'project/rescue/', 'project/tower/', 'project/temple/', 'project/robot/', 'project/balloon/', 'project/hide/', 'project/crane/', 'project/bee/', 'project/bridge/', 'project/paint/', 'project/shadow/', 'project/pottery/', 'project/lander/', 'project/switch/', 'project/gear/', 'project/cake/', 'project/hill/', 'project/stars/', 'project/bead/', 'project/fold/', 'project/hedge/', 'project/capsule/', 'project/village/', 'project/tale/', 'project/orgel/', 'project/sculpt/', 'project/pond/', 'project/council/')): return False   # 3D 놀이 서른 가지(2026-12-25, _build/play3d): 자체 화면
    if rel.startswith('project/race/'): return False   # 연산 자동차 경주 3D(2026-12-25): 자체 화면
    if rel.startswith('project/bread/'): return False   # 맞춤법 빵집 3D(2026-12-24): 자체 화면
    if rel.startswith('project/saja/'): return False   # 사자성어 두루마리 3D(2026-12-24): 자체 화면
    if rel.startswith('project/town/'): return False   # 영어 마을 심부름 3D(2026-12-24): 자체 화면
    if rel.startswith('project/trip/'): return False   # 말판 여행 3D(2026-12-25): 자체 화면
    if rel.startswith('project/body/'): return False   # 몸속 탐험 3D(2026-12-25): 자체 화면
    if rel.startswith('project/world/'): return False   # 세계 일주 3D(2026-12-25): 자체 화면
    if rel.startswith('project/timetrip/'): return False   # 시간 여행 말판 3D(2026-12-25): 자체 화면
    if rel.startswith('project/market/'): return False   # 수학 장터 3D(2026-12-25): 자체 화면
    if rel.startswith('project/forest/'): return False   # 다 함께 숲 살리기 3D(2026-12-25): 자체 화면
    if rel.startswith('project/korea/'): return False   # 우리나라 한 바퀴 3D(2026-12-25): 자체 화면
    if rel.startswith('project/seodang/'): return False   # 한자 마법 서당 3D(2026-12-24): 자체 화면
    if rel.startswith('project/ocean/'): return False   # 나만의 바다 3D(2026-12-24): 자체 화면
    if rel.startswith('project/shop/'): return False   # 우리 마을 가게 놀이 3D(2026-12-24): 자체 화면
    if 'http-equiv="refresh"' in s or 'id="hj-theme"' in s: return False   # 옛 주소 안내, 메뉴 페이지
    if 'name="hj-notheme"' in s: return False   # 덮개를 씌우지 않는 쪽(체스 전자칠판 수업 판: 화면 전체를 쓰는 1920×1080 무대)
    return '</head>' in s

def apply(f):
    s = f.read_text(encoding='utf-8'); o = s
    if not target(f, s): return False
    s = re.sub(r'<!--hj-ctheme-->.*?<!--/hj-ctheme-->', '', s, flags=re.S)
    # 진짜 Jua·Gowun Dodum 글꼴은 받지 않음(같은 이름에 Pretendard를 연결해 두었으므로, 섞여 보이지 않게)
    s = re.sub(r'<link href="https://fonts\.googleapis\.com/css2\?family=Jua&(?:amp;)?family=Gowun\+Dodum&(?:amp;)?display=swap" rel="stylesheet">', '', s)
    nx = next_of(f); meta = ''
    if nx: meta = f'<meta name="hj-next" content="{nx[0]}" data-t="{nx[1]}" data-tag="{nx[2]}">'
    elif nx is None: meta = '<meta name="hj-next" content="">'
    lst = list_of(f)
    if lst: meta += '<meta name="hj-list" content="' + _html.escape(_json.dumps(lst, ensure_ascii=False), quote=True) + '">'
    blk = BLOCK.replace('<!--/hj-ctheme-->', meta + '<!--/hj-ctheme-->')
    if f.resolve().relative_to(ROOT).as_posix().startswith(TOOLS): blk = blk.replace('</style>', '\n' + TOOLCSS + '</style>', 1)
    # 이모지 글꼴: 덮개를 걷은 본문에 쓰인 글자만(글꼴 도구가 없는 곳에서는 있던 블록을 그대로 둠)
    bare = re.sub(r'<!--hj-(emfont|cicons)-->.*?<!--/hj-\1-->', '', s, flags=re.S)
    eb = _emfont.block(bare)
    if eb is not None:
        s = re.sub(r'<!--hj-emfont-->.*?<!--/hj-emfont-->', '', s, flags=re.S); blk += eb
    else:
        m = re.search(r'<!--hj-emfont-->.*?<!--/hj-emfont-->', s, flags=re.S)
        if m: s = s.replace(m.group(0), ''); blk += m.group(0)
    i = s.find('</head>'); s = s[:i] + blk + s[i:]
    s = re.sub(r'<!--hj-cicons-->.*?<!--/hj-cicons-->', '', s, flags=re.S)
    j = s.rfind('</body>')
    tj = '<script>' + (pathlib.Path(__file__).with_name('tools.js')).read_text(encoding='utf-8') + '</script><!--/hj-cicons-->' if f.resolve().relative_to(ROOT).as_posix().startswith(TOOLS[:8] + ('project/stamp/',)) else ''   # '다른 도구'
    if j > 0: s = s[:j] + (JBLOCK.replace('<!--/hj-cicons-->', tj) if tj else JBLOCK) + s[j:]
    if s != o: f.write_text(s, encoding='utf-8'); return True
    return False

if __name__ == '__main__':
    files = [pathlib.Path(a).resolve() for a in sys.argv[1:]] or sorted(ROOT.rglob('*.html'))
    print(f'{sum(apply(f) for f in files)}개 자료 페이지에 적용')
