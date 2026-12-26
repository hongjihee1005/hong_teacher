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
화면(2026-12-26 새로 짬): 공통 덮개를 입히지 않는 자체 화면(_build/break/kit.py). page.html(한글·영어)·game.html + page.css + hangul.js(두벌식 조합) + app.js, 그림 pic3d/.
메뉴 common/typing/index.html은 menu.py가 만듦. 빌드 뒤 python3 _build/logo/logo.py common/typing/ko.html common/typing/en.html common/typing/game.html
"""
import re, sys, json, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / 'common' / 'typing'

KO_PUNCT = set(' .,?!\'"():;-')
EN_OK = re.compile(r"^[A-Za-z .,?!'\"():;\-]+$")
KO_OK = re.compile(r"^[가-힣 .,?!'\"():;\-]+$")

KEYS = {   # (id, 이름, 설명, 새 자리, 앞에서 배운 자리)
    'ko': [('k1', '1단계', '기본 자리 왼손', 'ㅁㄴㅇㄹ', ''), ('k2', '2단계', '기본 자리 오른손', 'ㅓㅏㅣ', 'ㅁㄴㅇㄹ'),
           ('k3', '3단계', '집게손가락 안쪽', 'ㅎㅗ', 'ㅁㄴㅇㄹㅓㅏㅣ'), ('k4', '4단계', '윗줄 왼손', 'ㅂㅈㄷㄱㅅ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ'),
           ('k5', '5단계', '윗줄 오른손', 'ㅛㅕㅑㅐㅔ', 'ㅂㅈㄷㄱㅅㅁㄴㅇㄹㅎㅗㅓㅏㅣ'), ('k6', '6단계', '아랫줄 왼손', 'ㅋㅌㅊㅍㅠ', 'ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔㅁㄴㅇㄹㅎㅗㅓㅏㅣ'),
           ('k7', '7단계', '아랫줄 오른손', 'ㅜㅡ,.', 'ㅋㅌㅊㅍㅠㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔㅁㄴㅇㄹㅎㅗㅓㅏㅣ'), ('k8', '8단계', 'Shift와 함께', 'ㅃㅉㄸㄲㅆㅒㅖ', 'ㅂㅈㄷㄱㅅㅐㅔ'),
           ('k9', '9단계', '모든 자리', 'ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔㅁㄴㅇㄹㅎㅗㅓㅏㅣㅋㅌㅊㅍㅠㅜㅡㅃㅉㄸㄲㅆ', '')],
    'en': [('k1', '1단계', '기본 자리 왼손', 'asdf', ''), ('k2', '2단계', '기본 자리 오른손', 'jkl;', 'asdf'),
           ('k3', '3단계', '집게손가락 안쪽', 'gh', 'asdfjkl;'), ('k4', '4단계', '윗줄 왼손', 'qwert', 'asdfghjkl'),
           ('k5', '5단계', '윗줄 오른손', 'yuiop', 'qwertasdfghjkl'), ('k6', '6단계', '아랫줄 왼손', 'zxcvb', 'qwertyuiopasdfghjkl'),
           ('k7', '7단계', '아랫줄 오른손', 'nm,./', 'zxcvbqwertyuiopasdfghjkl'), ('k8', '8단계', 'Shift와 대문자', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'),
           ('k9', '9단계', '모든 자리', 'abcdefghijklmnopqrstuvwxyz.,?', '')],
}
PAGES = [('ko', 'ko.html', '한글 타자', '한글', 'k'), ('en', 'en.html', '영어 타자', '영어', 'e'), ('game', 'game.html', '낙하산 선물', '', 'e')]
CREDIT = ('한글 낱말은 2022 개정 교육과정 국어·수학·사회·과학·통합 교과서에 나오는 학년별 용어이고, 짧은 글은 그 학년 교과 내용을 담아 새로 지은 문장이에요(교과서 문장을 그대로 옮기지 않았어요). 속담은 이 사이트의 속담 자료, 긴 글과 영어 글은 새로 지은 글이에요. '
          '타수는 1분 동안 정확하게 누른 글자판 수(한글은 자모 하나가 한 타, Shift는 세지 않음)이고, 정확도는 누른 글자판 가운데 맞게 누른 비율이에요. 기록은 이 기기에만 남아요.')
TIP = ('<ol><li>허리를 펴고 앉아요. 화면은 눈에서 40cm쯤 떨어지게 둬요.</li><li>집게손가락을 <b>F</b>와 <b>J</b>에 올려요. 작은 돌기가 있어 손으로 찾을 수 있어요.</li>'
       '<li>글자판을 내려다보지 말고 화면을 봐요. 색이 같은 손가락으로 눌러요.</li><li>빠르기보다 <b>정확하게</b>가 먼저예요.</li></ol>')
KB = '<div class="kz"><p id="tyHint">&nbsp;</p><div class="kw"><div class="hd" data-h="l" aria-hidden="true"></div><div class="ty-kb" id="tyKb" aria-hidden="true"></div><div class="hd" data-h="r" aria-hidden="true"></div></div></div>'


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
    names = {'ko': ['1, 2학년 교과 낱말', '3, 4학년 교과 낱말', '5, 6학년 교과 낱말'], 'en': ['쉬운 영어 낱말', '조금 긴 영어 낱말', '긴 영어 낱말']}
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


def half(text):
    """치는 도중에 잠깐 생기는 글자(문 → 무, 닭 → 달, 가+나 → 간)까지 모음 — 글꼴에 넣어 모양이 바뀌지 않게"""
    CHO, JONG = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'
    V, C = {9: 8, 10: 8, 11: 8, 14: 13, 15: 13, 16: 13, 19: 18}, {'ㄳ': 'ㄱ', 'ㄵ': 'ㄴ', 'ㄶ': 'ㄴ', 'ㄺ': 'ㄹ', 'ㄻ': 'ㄹ', 'ㄼ': 'ㄹ', 'ㄽ': 'ㄹ', 'ㄾ': 'ㄹ', 'ㄿ': 'ㄹ', 'ㅀ': 'ㄹ', 'ㅄ': 'ㅂ'}
    W = {a + b: x for x, a, b in ('ㄳㄱㅅ', 'ㄵㄴㅈ', 'ㄶㄴㅎ', 'ㄺㄹㄱ', 'ㄻㄹㅁ', 'ㄼㄹㅂ', 'ㄽㄹㅅ', 'ㄾㄹㅌ', 'ㄿㄹㅍ', 'ㅀㄹㅎ', 'ㅄㅂㅅ')}
    o = set(); mk = lambda c, j, t: o.add(chr(0xAC00 + (c * 21 + j) * 28 + t))
    for i, ch in enumerate(text):
        n = ord(ch) - 0xAC00
        if not 0 <= n < 11172: continue
        c, j, t = n // 588, n // 28 % 21, n % 28; mk(c, j, 0); mk(c, V.get(j, j), 0)
        if JONG[t] in C: mk(c, j, JONG.index(C[JONG[t]]))
        m = ord(text[i + 1]) - 0xAC00 if i + 1 < len(text) else -1
        if 0 <= m < 11172:
            nx = CHO[m // 588]
            if t == 0 and nx in JONG: mk(c, j, JONG.index(nx))
            elif t and JONG[t] + nx in W: mk(c, j, JONG.index(W[JONG[t] + nx]))
    return ''.join(sorted(o))


def build(D, pools, names):
    sys.path.insert(0, str(ROOT / '_build/break'))
    import kit
    kit.P['keys'] = '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6 10h.1M10 10h.1M14 10h.1M18 10h.1M7.5 14h9"/>'
    kit.P['pause'] = '<path d="M9 5v14M15 5v14"/>'
    rd = lambda p: p.read_text(encoding='utf-8')
    OUT.mkdir(parents=True, exist_ok=True); n = 0
    for pid, fname, name, lang, R in PAGES:
        game = pid == 'game'
        data = {'page': 'game', 'lang': 'ko', 'pools': pools, 'poolNames': names} if game else {'page': pid, 'lang': pid, 'sets': D[pid]}
        js = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
        body = rd(HERE / ('game.html' if game else 'page.html'))
        for k, v in {'{NAME}': name, '{LANG}': lang, '{R}': R, '{KB}': KB, '{SAYW}': '낱말을 다 치고 띄어쓰기나 Enter를 눌러요. 한 번에 스무 낱말이에요.', '{SAYS}': '교과서에 나오는 이야기를 한 문장씩 쳐요. 한 번에 열 문장이에요.' if pid == 'ko' else '쉬운 문장부터 한 줄씩 쳐요. 한 번에 열 문장이에요.'}.items(): body = body.replace(k, v)
        sw = ''.join(f'<a href="{f}"' + (' aria-current="page"' if k == pid else '') + f'>{nm}</a>' for k, f, nm, *_ in PAGES)
        st = ('<span>점수<b id="gmScore">0</b></span><span>단계<b id="gmLevel">1</b></span><span id="gmLife" role="img"></span>' if game else '<span>타수<b id="tyCpm">0</b></span><span>정확도<b id="tyAcc">100%</b></span><span>시간<b id="tyTime">0:00</b></span><span>진행<b id="tyProg">0</b></span>')
        mid = ('' if game else '<i class="on-play" aria-hidden="true"></i><button type="button" class="on-play" id="tyNow" data-a="pick" title="다른 단계 고르기"></button>')
        act = ('<button type="button" class="on-play" id="gmPause" data-a="pause" aria-pressed="false">{i:pause}<span class="bk-hide">멈춤</span></button>' if game else '<button type="button" class="on-play" data-a="again">{i:reset}<span class="bk-hide">처음부터</span></button>')
        top = (f'<header class="bk-top"><a href="index.html" aria-label="타자 연습 메뉴로">{{i:back}}<span class="bk-hide">타자 연습</span></a><i aria-hidden="true"></i><details class="bk-pop bk-sw"><summary>{name}{{i:down}}</summary><div>{sw}</div></details>{mid}<span class="bk-sp"></span>'
               f'<div class="st on-play">{st}</div>{act}<button type="button" class="on-play" id="tyKbT" aria-pressed="true">{{i:keys}}<span class="bk-hide">글자판</span></button><details class="bk-pop rt bk-how"><summary>{{i:help}}<span class="bk-hide">바른 자세</span></summary><div>{TIP}</div></details><button type="button" id="bkFull">{{i:full}}<span class="bk-hide">전체 화면</span></button></header>')
        top, body, app = kit.icons(top), kit.icons(body), rd(HERE / 'app.js'); src = f'<p class="ty-src">{CREDIT}</p>'
        out = OUT / fname; old = rd(out) if out.exists() else ''
        jamo = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎㅏㅐㅑㅒㅓㅔㅕㅖㅗㅛㅜㅠㅡㅣ'
        typed = '' if pid == 'en' else half(js)
        s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{name} · 타자 연습 · 초등교사 홍지희</title>\n<meta name="description" content="초등 {name}: {"낙하산 선물에 적힌 낱말 치기 놀이(한글, 영어)" if game else "자리, 낱말, 짧은 글, 긴 글, 타수와 정확도 기록"}">\n<meta name="hj-notheme" content="1">\n'
             f'<style>{kit.font(top + body + app + js + src + kit.FOOT + jamo + typed, old)}\n{rd(ROOT / "_build/break/base.css")}\n{rd(HERE / "page.css")}</style></head><body data-v="pick" data-p="{pid}">\n{top}\n<main>\n{body}</main>\n{kit.FOOT}\n{src}\n'
             f'<script>{rd(ROOT / "_build/break/base.js")}</script>\n<script>window.TY={js};\n{rd(HERE / "hangul.js")}\n{app}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
        if kit.bare(old) != s: out.write_text(s, encoding='utf-8'); n += 1
    return n


if __name__ == '__main__':
    D, pools, names = data()
    bad = check(D, pools)
    if bad: print('\n'.join(bad[:60])); sys.exit('타자 연습 자료 점검 실패')
    c = {k: {t: sum(len(s.get('items') or s.get('lines') or []) for s in v[t]) for t in ('words', 'short', 'long')} for k, v in D.items()}
    print(f'타자 연습 자료 점검 통과 — {c}')
    if sys.argv[1:] == ['check']: sys.exit(0)
    print(f'타자 연습 {build(D, pools, names)}개 페이지 다시 만듦')
