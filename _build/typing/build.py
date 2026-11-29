#!/usr/bin/env python3
"""기초 학습 › 타자 연습 페이지 만들기 (2026-11-29)

    python3 _build/typing/build.py          # common/typing/ko.html · en.html · game.html (먼저 자료 점검)
    python3 _build/typing/build.py check    # 자료 점검만

자료
  한글 낱말·짧은 글: 교과 자료 `data/subj_<korean|math|together|social|science>.txt`
                    ('## N학년 낱말' 40개 · '## N학년 문장' 20개 — 교과서 용어 + 교과 내용을 새로 지은 문장)
                    + 속담 `_build/words/data/proverb.txt` 150개(짧은 글) — 타자로 칠 수 없는 글자(…·“” 등)가 든 줄은 뺌
  한글 긴 글        `data/ko_long.txt`  (`## 제목|1-2` 다음 본문 줄들, 이 자료를 위해 새로 지은 글)
  영어              `data/en_words.txt`(30개씩 6단계) · `data/en_sentences.txt`(30개씩 3단계) · `data/en_long.txt`
  자리 익히기 단계는 아래 `KEYS`.
화면은 page.html + body_practice.html/body_game.html + page.css + hangul.js(두벌식 조합) + app.js.
아래쪽 '만든 사람'·홈 단추 조각은 _build/origami/의 것을 같이 씁니다. 목록 common/typing/index.html은 메뉴 페이지(손으로 고치고 apply_theme.py).
고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py (자동 보완 run_all.py에도 들어 있음).
"""
import re, sys, json, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OG = ROOT / '_build' / 'origami'
OUT = ROOT / 'common' / 'typing'

KO_PUNCT = set(' .,?!\'"():;-')
EN_OK = re.compile(r"^[A-Za-z .,?!'\"():;\-]+$")
KO_OK = re.compile(r"^[가-힣 .,?!'\"():;\-]+$")

KEYS = {   # (id, 이름, 설명, 새 자리, 앞에서 배운 자리)
    'ko': [('k1', '1단계', '기본 자리 왼손', 'ㅁㄴㅇㄹ', ''), ('k2', '2단계', '기본 자리 오른손', 'ㅓㅏㅣ', 'ㅁㄴㅇㄹ'),
           ('k3', '3단계', '집게손가락 안쪽', 'ㅎㅗ', 'ㅁㄴㅇㄹㅓㅏㅣ'), ('k4', '4단계', '윗줄 왼손', 'ㅂㅈㄷㄱㅅ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ'),
           ('k5', '5단계', '윗줄 오른손', 'ㅛㅕㅑㅐㅔ', 'ㅂㅈㄷㄱㅅㅁㄴㅇㄹㅎㅗㅓㅏㅣ'), ('k6', '6단계', '아랫줄 왼손', 'ㅋㅌㅊㅍㅠ', 'ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔㅁㄴㅇㄹㅎㅗㅓㅏㅣ'),
           ('k7', '7단계', '아랫줄 오른손', 'ㅜㅡ,.', 'ㅋㅌㅊㅍㅠㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔㅁㄴㅇㄹㅎㅗㅓㅏㅣ'), ('k8', '8단계', 'Shift: 쌍자음·ㅒㅖ', 'ㅃㅉㄸㄲㅆㅒㅖ', 'ㅂㅈㄷㄱㅅㅐㅔ'),
           ('k9', '9단계', '모든 자리', 'ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔㅁㄴㅇㄹㅎㅗㅓㅏㅣㅋㅌㅊㅍㅠㅜㅡㅃㅉㄸㄲㅆ', '')],
    'en': [('k1', '1단계', '기본 자리 왼손', 'asdf', ''), ('k2', '2단계', '기본 자리 오른손', 'jkl;', 'asdf'),
           ('k3', '3단계', '집게손가락 안쪽', 'gh', 'asdfjkl;'), ('k4', '4단계', '윗줄 왼손', 'qwert', 'asdfghjkl'),
           ('k5', '5단계', '윗줄 오른손', 'yuiop', 'qwertasdfghjkl'), ('k6', '6단계', '아랫줄 왼손', 'zxcvb', 'qwertyuiopasdfghjkl'),
           ('k7', '7단계', '아랫줄 오른손', 'nm,./', 'zxcvbqwertyuiopasdfghjkl'), ('k8', '8단계', 'Shift: 대문자', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'),
           ('k9', '9단계', '모든 자리', 'abcdefghijklmnopqrstuvwxyz.,?', '')],
}
TABS = [['keys', '⌨️ 자리 익히기'], ['words', '🔤 낱말'], ['short', '📝 짧은 글'], ['long', '📄 긴 글']]
PAGES = [  # (id, 파일, 이름, 아이콘, 소개)
    ('ko', 'ko.html', '한글 타자', '가', '두벌식 글자판의 자리를 손가락별로 익히고, 낱말 → 짧은 글 → 긴 글 차례로 연습해요. 한/영 키를 누르지 않아도 한글로 쳐져요.'),
    ('en', 'en.html', '영어 타자', 'A', '영어 글자판 자리를 익히고, 쉬운 영어 낱말 → 문장 → 긴 글을 연습해요. 한/영 키를 누르지 않아도 영어로 쳐져요.'),
    ('game', 'game.html', '타자 게임', '🎮', '하늘에서 떨어지는 낱말을 바닥에 닿기 전에 쳐서 없애요. 한글·영어, 쉬움·보통·어려움 중에서 골라요.'),
]
CREDIT = ('한글 낱말은 2022 개정 교육과정 국어·수학·사회·과학·통합 교과서에 나오는 학년별 용어이고, 짧은 글은 그 학년 교과 내용을 담아 새로 지은 문장이에요(교과서 문장을 그대로 옮기지 않았어요). 속담은 이 사이트의 속담 자료, 긴 글과 영어 글은 새로 지은 글이에요. '
          '타수는 1분 동안 정확하게 누른 글자판 수(한글은 자모 하나가 한 타, Shift는 세지 않음)이고, 정확도는 누른 글자판 가운데 맞게 누른 비율이에요. 기록은 이 기기에만 저장돼요.')
TIP = ('<ul><li>허리를 펴고 의자 깊숙이 앉아요. 화면과 눈은 40cm쯤 떨어뜨려요.</li>'
       '<li>왼손 집게손가락은 <b>ㄹ(F)</b>, 오른손 집게손가락은 <b>ㅓ(J)</b>에 올려요. 이 두 자리에는 작은 돌기가 있어 손으로 찾을 수 있어요.</li>'
       '<li>글자판을 보지 말고 화면을 보며 쳐요. 화면 글자판의 색이 그 자리를 맡은 손가락이에요.</li>'
       '<li>빠르기보다 <b>정확하게</b>가 먼저예요. 정확도 95% 넘게 치면 빠르기는 저절로 늘어요.</li></ul>')
LEGEND = ''.join(f'<span><i style="background:var({v})"></i>{n}</span>' for n, v in
                 [('새끼', '--f1'), ('약지', '--f2'), ('중지', '--f4'), ('왼 검지', '--f6'), ('오른 검지', '--f7'), ('엄지', '--ft')])


def proverbs():
    L = []
    for line in (ROOT / '_build/words/data/proverb.txt').read_text(encoding='utf-8').splitlines():
        if line.strip() and not line.startswith('#'):
            a, b = line.split('|')[0].split('/', 1)
            t = a.strip() + ' ' + b.strip()
            if KO_OK.match(t): L.append(t)
    return L


SUBJ = [('korean', '국어', range(1, 7)), ('math', '수학', range(1, 7)), ('together', '통합', range(1, 3)), ('social', '사회', range(3, 7)), ('science', '과학', range(3, 7))]


def subj(key):
    """data/subj_<과목>.txt: '## N학년 낱말' · '## N학년 문장' 구역"""
    out, cur = {}, None
    for line in (HERE / 'data' / f'subj_{key}.txt').read_text(encoding='utf-8').splitlines():
        s = line.strip()
        m = re.match(r'##\s*(\d)학년\s*(낱말|문장)', s)
        if m: cur = out.setdefault((int(m.group(1)), m.group(2)), []); continue
        if s and not s.startswith('#') and cur is not None: cur.append(s)
    return out


def long_texts(name):
    out, cur = [], None
    for line in (HERE / 'data' / name).read_text(encoding='utf-8').splitlines():
        s = line.rstrip()
        if s.startswith('## '):
            t, g = s[3:].split('|'); cur = {'t': t.strip(), 'g': g.strip(), 'lines': []}; out.append(cur)
        elif s.strip() and cur is not None and not s.startswith('#'):
            cur['lines'].append(s.strip())
    return out


def stages(name):
    out, cur = [], None
    for line in (HERE / 'data' / name).read_text(encoding='utf-8').splitlines():
        s = line.strip()
        if s.startswith('#'):
            m = re.match(r'#\s*(\d+)단계\s*(.*)', s); cur = {'n': m.group(1), 'sub': m.group(2), 'items': []}; out.append(cur)
        elif s: cur['items'].append(s)
    return out


def data():
    P = proverbs()
    D = {}
    for lang in ('ko', 'en'):
        keys = [{'id': i, 'name': n, 'sub': d, 'keys': k, 'old': o} for i, n, d, k, o in KEYS[lang]]
        if lang == 'ko':
            words, short = [], []
            for key, nm, grs in SUBJ:
                d = subj(key)
                for g in grs:
                    w, t = d.get((g, '낱말'), []), d.get((g, '문장'), [])
                    words.append({'id': f'{key}{g}', 'grp': nm, 'name': f'{g}학년', 'sub': '', 'items': w})
                    short.append({'id': f'{key}{g}', 'grp': nm, 'name': f'{g}학년', 'sub': '', 'items': t})
            short += [{'id': 'p1', 'grp': '속담', 'name': '속담 1', 'sub': '', 'items': P[:75]}, {'id': 'p2', 'grp': '속담', 'name': '속담 2', 'sub': '', 'items': P[75:]}]
            lt = long_texts('ko_long.txt')
        else:
            ew, es = stages('en_words.txt'), stages('en_sentences.txt')
            words = [{'id': f'w{s["n"]}', 'name': f'{s["n"]}단계 낱말', 'sub': s['sub'], 'items': s['items']} for s in ew]
            short = [{'id': f's{s["n"]}', 'name': f'{s["n"]}단계 문장', 'sub': s['sub'], 'items': s['items']} for s in es]
            lt = long_texts('en_long.txt')
        lng = [{'id': f'l{i + 1}', 'name': x['t'], 'sub': x['g'] + '학년', 'lines': x['lines']} for i, x in enumerate(lt)]
        D[lang] = {'keys': keys, 'words': words, 'short': short, 'long': lng}
    ew = stages('en_words.txt')
    short_ok = lambda L: [w for w in L if len(w) <= 7]
    kw = lambda gs: short_ok(list(dict.fromkeys(x for s in D['ko']['words'] for x in s['items'] if int(s['name'][0]) in gs)))
    pools = {'ko': [kw((1, 2)), kw((3, 4)), kw((5, 6))],
             'en': [ew[0]['items'] + ew[1]['items'], ew[2]['items'] + ew[3]['items'], ew[4]['items'] + ew[5]['items']]}
    names = {'ko': ['1·2학년 교과 낱말(국어·수학·통합)', '3·4학년 교과 낱말(국어·수학·사회·과학)', '5·6학년 교과 낱말(국어·수학·사회·과학)'], 'en': ['영어 1·2단계 낱말', '영어 3·4단계 낱말', '영어 5·6단계 낱말']}
    return D, pools, names


def check(D, pools):
    bad, texts = [], []
    for lang, d in D.items():
        ok = KO_OK if lang == 'ko' else EN_OK
        for t in ('words', 'short', 'long'):
            for s in d[t]:
                L = s.get('items') or s.get('lines')
                if not L: bad.append(f'{lang} {t} {s["name"]} 비어 있음')
                if len(set(L)) != len(L) and t != 'long': bad.append(f'{lang} {t} {s["name"]} 겹침')
                if t == 'words' and any(' ' in x for x in L): bad.append(f'{lang} 낱말에 띄어쓰기: {s.get("grp","")} {s["name"]}')
                if lang == 'ko' and t != 'long' and len(L) < (20 if t == 'words' else 10): bad.append(f'ko {t} {s.get("grp","")} {s["name"]} {len(L)}개(모자람)')
                for x in L:
                    if not ok.match(x): bad.append(f'{lang} {t} 칠 수 없는 글자: {x}')
                    if x != x.strip() or '  ' in x: bad.append(f'{lang} {t} 띄어쓰기 이상: {x!r}')
                    if lang == 'ko': texts.append(x)
        for s in d['keys']:
            if lang == 'ko' and re.search(r'[A-Za-z]', s['keys']): bad.append(f'ko 자리 단계에 영문: {s["name"]}')
    if len(D['ko']['long']) < 12 or len(D['en']['long']) < 6: bad.append('긴 글 편 수가 모자람')
    for p in pools['ko'] + pools['en']:
        if len(p) < 40: bad.append(f'게임 낱말이 모자람({len(p)})')
    # 한글 글이 화면의 조합기로 똑같이 만들어지는지(hangul.js)
    r = subprocess.run(['node', '-e', 'const H=require(process.argv[1]);let b=[];for(const s of JSON.parse(require("fs").readFileSync(0,"utf8")))if(H.compose(H.decompose(s))!==s)b.push(s);console.log(JSON.stringify(b))', str(HERE / 'hangul.js')],
                       input=json.dumps(texts, ensure_ascii=False), capture_output=True, text=True)
    if r.returncode: bad.append('node 점검 실패: ' + r.stderr[:200])
    else: bad += ['조합이 다름: ' + s for s in json.loads(r.stdout or '[]')]
    return bad


def build(D, pools, names):
    rd = lambda p: p.read_text(encoding='utf-8')
    OUT.mkdir(parents=True, exist_ok=True)
    n = 0
    for pid, fname, name, ico, intro in PAGES:
        nav = ''.join(f'<a href="{f}"' + (' aria-current="page"' if k == pid else '') + f'>{nm}</a>' for k, f, nm, *_ in PAGES)
        if pid == 'game':
            data = {'page': 'game', 'lang': 'ko', 'pools': pools, 'poolNames': {k: ['낱말: ' + x for x in v] for k, v in names.items()}}
            body = rd(HERE / 'body_game.html')
        else:
            data = {'page': pid, 'lang': pid, 'tabs': TABS, 'sets': D[pid]}
            body = rd(HERE / 'body_practice.html').replace('{LEGEND}', LEGEND).replace('{TIP}', TIP)
        js = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
        rep = {'NAME': name, 'ICO': ico if pid == 'game' else '⌨️', 'INTRO': intro, 'NAV': nav, 'BODY': body, 'CREDIT': CREDIT,
               'DESC': f'초등 {name}: ' + ('자리 익히기, 낱말, 짧은 글, 긴 글, 타수·정확도 기록' if pid != 'game' else '떨어지는 낱말 치기 게임(한글·영어)'),
               'CSS': rd(HERE / 'page.css'), 'HEADSNIP': rd(OG / 'head_snip.html'),
               'FOOT': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '초등학생 타자 연습 자료입니다.'),
               'DATA': js, 'HG': rd(HERE / 'hangul.js'), 'APP': rd(HERE / 'app.js'), 'HOMEFRAG': rd(OG / 'home.html').replace('{HOME}', '../../index.html')}
        s = rd(HERE / 'page.html')
        for _ in range(2):   # BODY 안의 자리표도 바꿈
            s = re.sub(r'\{([A-Z]+)\}', lambda m: rep.get(m.group(1), m.group(0)), s)
        out = OUT / fname
        old = out.read_text(encoding='utf-8') if out.exists() else ''
        strip = lambda t: re.sub(r'<!--hj-c(?:theme|icons)-->.*?<!--/hj-c(?:theme|icons)-->', '', t, flags=re.S)
        if strip(old) != s:
            out.write_text(s, encoding='utf-8'); n += 1
    return n


if __name__ == '__main__':
    D, pools, names = data()
    bad = check(D, pools)
    if bad: print('\n'.join(bad[:60])); sys.exit('타자 연습 자료 점검 실패')
    c = {k: {t: sum(len(s.get('items') or s.get('lines') or []) for s in v[t]) for t in ('words', 'short', 'long')} for k, v in D.items()}
    print(f'타자 연습 자료 점검 통과 — {c}')
    if sys.argv[1:] == ['check']: sys.exit(0)
    print(f'타자 연습 {build(D, pools, names)}개 페이지 다시 만듦')
