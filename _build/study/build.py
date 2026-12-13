#!/usr/bin/env python3
"""기초 학습 › 일일학습 페이지 만들기 (2026-11-29)

    python3 _build/study/build.py          # common/study/g1.html ~ g6.html (먼저 자료 점검)
    python3 _build/study/build.py check    # 자료 점검만

학년마다 날짜별로 ① 수학 10문제 ② 교과 낱말과 뜻 ③ 속담 ④ 사자성어 ⑤ 영어 낱말 다섯.
- ① 일일수학과 같은 문제(기초연산 `_build/arith/skills.js`의 daily) — 화면 틀·그리기·채점도 기초연산(page.html·page.css·app.js의 window.ARX)
- ② 낱말은 타자 연습 교과 낱말 `_build/typing/data/subj_<과목>.txt`, 뜻은 `data/mean_<과목>.txt`(같은 차례 — 점검함)
     1·2학년 국어·수학·통합, 3~6학년 국어·수학·사회·과학 (하루에 과목마다 하나)
- ③ 속담 `_build/words/data/proverb.txt` · ④ 사자성어 `_build/words/data/saja.txt` — 쉬운 것부터 놓인 차례에서 학년마다 구간(`RANGE`)
- ⑤ 영어 낱말 `_build/typing/data/en_words.txt` 단계 + 뜻 `data/en_mean.txt`, 학년마다 단계(`EN`)
고르는 차례는 화면(`study.js`)이 학년·묶음마다 씨앗으로 섞어 날짜 순서로 돌림 — 같은 날 같은 학년이면 같은 내용.
목록 common/study/index.html은 메뉴 페이지(손으로 고치고 apply_theme.py). 고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py.
"""
import re, sys, json, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
AR = ROOT / '_build' / 'arith'
OG = ROOT / '_build' / 'origami'
TY = ROOT / '_build' / 'typing' / 'data'
WD = ROOT / '_build' / 'words' / 'data'
OUT = ROOT / 'common' / 'study'
NAME = {'korean': '국어', 'math': '수학', 'together': '통합', 'social': '사회', 'science': '과학'}
SUBJ = {g: (['korean', 'math', 'together'] if g <= 2 else ['korean', 'math', 'social', 'science']) for g in range(1, 7)}
SPACE = {   # 타자 연습 낱말은 붙여 쓰므로, 일일학습에 보일 때는 띄어 씀(한글 맞춤법 제2항·사전 표기 기준)
    '배경지식': '배경 지식', '장래희망': '장래 희망', '묶어세기': '묶어 세기',
    '예방접종': '예방 접종', '상태변화': '상태 변화', '생명과학': '생명 과학', '생물요소': '생물 요소', '비생물요소': '비생물 요소',
    '먹이사슬': '먹이 사슬', '먹이그물': '먹이 그물', '기후변화': '기후 변화', '탄소중립': '탄소 중립', '기상요소': '기상 요소',
    '재생에너지': '재생 에너지', '리트머스종이': '리트머스 종이', '이동거리': '이동 거리', '증산작용': '증산 작용', '태양고도': '태양 고도',
    '남중고도': '남중 고도', '태양에너지': '태양 에너지', '미래사회': '미래 사회', '완전탈바꿈': '완전 탈바꿈',
    '세시풍속': '세시 풍속', '정월대보름': '정월 대보름', '통신수단': '통신 수단', '인문환경': '인문 환경', '디지털영상지도': '디지털 영상 지도',
    '공공기관': '공공 기관', '지방자치': '지방 자치', '지방의회': '지방 의회', '경제활동': '경제 활동', '삼국통일': '삼국 통일',
    '금속활자': '금속 활자', '세종대왕': '세종 대왕', '광개토대왕': '광개토 대왕', '비파형동검': '비파형 동검', '국민주권': '국민 주권',
    '삼권분립': '삼권 분립', '경제성장': '경제 성장', '국제연합': '국제 연합', '세계시민': '세계 시민', '비정부기구': '비정부 기구',
    '지속가능성': '지속 가능성', '본초자오선': '본초 자오선'}
RANGE = {1: (0, 50), 2: (0, 75), 3: (25, 100), 4: (50, 125), 5: (75, 150), 6: (75, 150)}   # 속담·사자성어 150개 중
EN = {1: [], 2: [], 3: [2, 3], 4: [3, 4], 5: [4, 5], 6: [5, 6]}                           # 영어 낱말 단계(1·2학년은 영어 없음 — 2026-11-29 선생님)
SAJA = {g: g >= 5 for g in range(1, 7)}                                                     # 사자성어는 5·6학년만(1~4학년은 속담만)
ITEMS = {1: '① 수학 10문제 ② 교과 낱말과 뜻 따라 적기 ③ 속담', 3: '① 수학 10문제 ② 교과 낱말과 뜻 따라 적기 ③ 속담 ④ 영어 낱말 다섯',
         5: '① 수학 10문제 ② 교과 낱말과 뜻 따라 적기 ③ 속담 ④ 사자성어 ⑤ 영어 낱말 다섯'}
KW = {1: '세', 3: '네', 5: '다섯'}
def intro(g):
    b = 1 if g <= 2 else 3 if g <= 4 else 5
    it = ' '.join('<span class="sd-nw">' + x.strip() + '</span>' for x in re.findall(r'[①-⑤][^①-⑤]+', ITEMS[b]))   # 항목이 줄 끝에서 갈라지지 않게, 문장마다 줄을 나눔(2026-11-29 선생님)
    return f'날마다 {KW[b]} 가지를 해요: {it}.<br>같은 날이면 우리 반 모두 같은 내용이고, 2쪽 학습지{"(따라 쓰기는 칸 공책)" if g <= 2 else ""}로 인쇄할 수 있어요.'


def sections(path, pat):
    out, cur = {}, None
    for line in path.read_text(encoding='utf-8').splitlines():
        s = line.strip()
        m = re.match(pat, s)
        if m: cur = out.setdefault(m.group(1), []); continue
        if s.startswith('#'): cur = None; continue   # 다른 머리줄이면 그 구역은 읽지 않음
        if s and cur is not None: cur.append(s)
    return out


def load():
    bad, W = [], {}
    for k in NAME:
        words = {int(g): L for g, L in sections(TY / f'subj_{k}.txt', r'##\s*(\d)학년\s*낱말').items()}
        mf = HERE / 'data' / f'mean_{k}.txt'
        if not mf.exists(): bad.append(f'{mf.name} 없음'); continue
        means = {int(g): [x.split('|') for x in L] for g, L in sections(mf, r'##\s*(\d)학년\s*$').items()}
        for g, L in words.items():
            M = means.get(g, [])
            if [x[0] for x in M] != L: bad.append(f'{k} {g}학년 낱말 차례가 다름({len(M)}/{len(L)})')
            for x in M:
                if len(x) != 2 or not x[1].strip(): bad.append(f'{k} {g}학년 칸 이상: {x}'); continue
                if not x[1].endswith('.') or not 6 <= len(x[1]) <= 40: bad.append(f'{k} {g}학년 뜻 모양: {x}')
                if re.search(r'[A-Za-z×÷=%°]', x[1]): bad.append(f'{k} {g}학년 뜻에 기호·영문: {x}')
            W[(k, g)] = [[a, b] for a, b in M]
    prov = []
    for line in (WD / 'proverb.txt').read_text(encoding='utf-8').splitlines():
        if line.strip() and not line.startswith('#'):
            p = line.split('|'); a, b = p[0].split('/', 1); prov.append([a.strip() + ' ' + b.strip(), p[1].strip()])
    saja = []
    for line in (WD / 'saja.txt').read_text(encoding='utf-8').splitlines():
        if line.strip() and not line.startswith('#'):
            p = [x.strip() for x in line.split('|')]; saja.append([p[0], p[1], p[2], p[4].replace('·', ', ')])
    ew = sections(TY / 'en_words.txt', r'#\s*(\d)단계')
    em = sections(HERE / 'data' / 'en_mean.txt', r'#\s*(\d)단계') if (HERE / 'data' / 'en_mean.txt').exists() else {}
    if not em: bad.append('en_mean.txt 없음')
    EW = {}
    for n, L in ew.items():
        M = [x.split('|') for x in em.get(n, [])]
        if [x[0] for x in M] != L: bad.append(f'영어 {n}단계 차례가 다름')
        for x in M:
            if len(x) != 2 or not x[1].strip() or re.search(r'[A-Za-z0-9]', x[1]): bad.append(f'영어 뜻 이상: {x}')
        EW[int(n)] = [[a, b] for a, b in M]
    allw = {x[0] for v in W.values() for x in v}
    bad += [f'SPACE에 없는 낱말: {k}' for k in SPACE if k not in allw]
    if len(prov) != 150 or len(saja) != 150: bad.append('속담·사자성어 수')
    enw = {'en:' + x[0] for v in EW.values() for x in v}
    for k, v in pics().items():   # 그림: 있는 낱말·한 글자(+FE0F)·쪽마다 넣는 이모지 글꼴에 있는 글자
        if k not in allw and k not in enw: bad.append(f'pics.txt에 없는 낱말: {k}')
        if not re.fullmatch('[^\ufe0f\u200d]\ufe0f?', v): bad.append(f'pics.txt 그림은 한 글자: {k}|{v}')
    return bad, W, prov, saja, EW


def clean(t):
    """따라 쓰는 글에서 꼭 필요하지 않은 문장 부호를 뺌(2026-11-30 선생님 요청) — 마침표·쉼표(수 사이의 소수점·자릿점은 둠). 물음표·느낌표·따옴표·괄호는 둠."""
    t = re.sub(r'(?<!\d)[.,]|[.,](?!\d)', '', t)
    return re.sub(r'\s+', ' ', t).strip()


def pics():
    """낱말 옆 그림(이모지 한 글자) `data/pics.txt` — `낱말|이모지`, 영어는 `en:낱말|이모지`."""
    f = HERE / 'data' / 'pics.txt'
    if not f.exists(): return {}
    out = {}
    for line in f.read_text(encoding='utf-8').splitlines():
        if line.strip() and not line.startswith('#'):
            k, v = line.split('|', 1); out[k.strip()] = v.strip()
    return out


MD = ROOT / '_build' / 'mathdict'


def mdfigs():
    """수학 낱말 그림: 그림 수학 사전(terms.py)에 같은 낱말이 있으면 그 그림(figs.js의 FIG[키]) — 2026-12-01 선생님 '교과 낱말에도 넣을 수 있는 거 넣어 줘'."""
    ns = {}; exec((MD / 'terms.py').read_text(encoding='utf-8'), ns)
    return {t['w']: t['fig'] for t in ns['TERMS'] if t['fig']}


def picfor(k, w, P, F):
    if k == 'math' and w in F: return 'fig:' + F[w]
    return P.get(w, '')


def page(g, W, prov, saja, EW):
    rd = lambda p: p.read_text(encoding='utf-8')
    a, b = RANGE[g]; P = pics(); F = mdfigs()
    sd = {'subj': [[k, [[SPACE.get(w, w), clean(m), picfor(k, w, P, F)] for w, m in W[(k, g)]]] for k in SUBJ[g]], 'name': NAME,
          'prov': [[clean(x), clean(y)] for x, y in prov[a:b]], 'saja': [[x[0], x[1], clean(x[2]), x[3]] for x in saja[a:b]] if SAJA[g] else [],
          'en': [[w, m, P.get('en:' + w, '')] for n in EN[g] for w, m in EW[n]]}
    data = json.dumps(sd, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    rep = {'TITLE': f'{g}학년 일일학습', 'ICO': '📝', 'INTRO': '',  'DESC': f'초등 {g}학년 일일학습: 날마다 ' + '·'.join(re.split(r' ?[①-⑤] ', ITEMS[1 if g <= 2 else 3 if g <= 4 else 5])[1:]) + ', 학습지 인쇄', 'MAIN': rd(HERE / 'study.html').replace('<!--sd-help-->', '<details class="sd-help"><summary>일일학습 쓰는 법</summary><p>' + intro(g) + '<br>같은 날 같은 학년이면 누구나 같은 내용이에요. 차례대로 하고, 학습지로 인쇄해도 돼요.</p></details>'),
           'CSS': rd(AR / 'page.css').replace('{ACC}', '#2B6FB8') + '\n' + rd(HERE / 'study.css') + '\n' + ''.join(l + '\n' for l in rd(MD / 'dict.css').splitlines() if l.startswith('.fd-')), 'HEADSNIP': rd(OG / 'head_snip.html'),
           'FOOT': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '날마다 조금씩 익히는 일일학습 자료입니다.'),
           'SKILLS': rd(AR / 'skills.js') + '\n' + rd(MD / 'figs.js') + '\nwindow.SD=' + data + ';\n' + rd(HERE / 'study.js'), 'PAGE': json.dumps({'study': g}), 'APP': rd(AR / 'app.js'),
           'HOMEFRAG': rd(OG / 'home.html').replace('{HOME}', '../../index.html')}
    s = re.sub(r'\{([A-Z]+)\}', lambda m: rep.get(m.group(1), m.group(0)), rd(AR / 'page.html'))
    s = s.replace(' · 기초연산 · 공통 · 초등교사 홍지희', ' · 기초 학습 · 초등교사 홍지희').replace('aria-label="기초연산 영역"', 'aria-label="학년 고르기"')
    s = s.replace('<link rel="preconnect"', '<link rel="preconnect"', 1)
    if 'Noto+Serif+KR' not in s:
        s = s.replace('</head>', '<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@500&family=Noto+Serif+JP:wght@500&display=swap" rel="stylesheet">\n</head>', 1)
    out = OUT / f'g{g}.html'; out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda t: re.sub(r'<!--hj-c(?:theme|icons)-->.*?<!--/hj-c(?:theme|icons)-->', '', t, flags=re.S)
    if strip(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True


if __name__ == '__main__':
    bad, W, prov, saja, EW = load()
    if bad: print('\n'.join(bad[:60])); sys.exit('일일학습 자료 점검 실패')
    print(f'일일학습 자료 점검 통과 — 교과 낱말 {sum(len(v) for v in W.values())}개 · 속담 {len(prov)} · 사자성어 {len(saja)} · 영어 {sum(len(v) for v in EW.values())}')
    if sys.argv[1:] == ['check']: sys.exit(0)
    r = subprocess.run(['node', str(AR / 'check.js')], capture_output=True, text=True)
    if r.returncode: print((r.stdout + r.stderr)[-2000:]); sys.exit('일일학습(기초연산) 문제 점검 실패')
    print(f'일일학습 {sum(page(g, W, prov, saja, EW) for g in range(1, 7))}쪽 다시 만듦 (모두 6쪽)')
