#!/usr/bin/env python3
"""창체 자료실 (project/changche/index.html) — 로그인 없이 보고 내려받는 쪽.

원본
  app.html        claude.ai 아티팩트 '창체 자료실'과 같은 파일(그대로 복사해 둠).
                  window.HJ_SITE 가 있으면 사이트 판으로 움직임(만들기 없음, 저장소 자료를 씀).
  data/sets.json  아티팩트 자료실에 올린 자료를 내보낸 것({"v":1,"at":…,"sets":[…]}) — 고치지 않은 원본.
  plus/<id>.json  차시마다 고친 글(fix)·장면 그림(vid·ppt·ws)·학생용 놀이(play). 점검 node plus_check.js
  art/            그림 틀(글 한 줄 → SVG 장면)·영상 재생기. 문법은 art/README.md
  menu/           첫 화면(학년별 목차 + 찾기) menu.js·menu.css — 사이트 판에서만 app.html의 목록 자리에 끼움
  play/           학생용 인터랙티브 틀 → build_play.py → project/changche/play/<id>.html
  plan/           연간 계획표(달마다 저절로 나눔) → build_plan.py → project/changche/plan.html
  bell/           골든벨(반 전체가 TV로) → build_bell.py → project/changche/bell.html · bell/<학년>.json
  morning/        아침 5분 안전(날짜마다 이야기 하나) → build_morning.py → project/changche/morning.html · morning/<학년>.json
  poster/         교실 포스터(약속·상황·차례, A4~A2·색칠용) → build_poster.py → project/changche/poster.html · poster/<학년>.json
  check/          배움 확인지(문제지·답지 A4 한 장, 함께 풀어 보는 화면) → build_check.py → project/changche/check.html (문제는 bell/<학년>.json, 화면 틀은 letter/letter.css 앞부분)
  guide/          창체 자료실 사용법 한 장(언제 무엇을 쓸지, A4 인쇄) → build_guide.py → project/changche/guide.html
  letter/         가정 알림장(집에 보내는 A4 한 장) → build_letter.py → project/changche/letter.html · letter/<학년>.json
  doll/           스티커 인형(오려 쓰는 A4) → build_doll.py → project/changche/doll.html · doll/<학년>.json
  book/           약속 책 만들기(한 장 책·병풍책·도톰한 책·모양 책) → build_book.py → project/changche/book.html (약속은 poster/<학년>.json)
  log/            창체 수업 기록장(연간 계획표의 수업을 했는지 적고 남은 시간 셈, 기록은 그 기기에만) → build_log.py → project/changche/log.html (plan/core.js·plan.css를 함께 씀)
  game/           말판놀이(놀이판·문제 카드·말·주사위 + 교실 화면) → build_game.py → project/changche/game.html · game/<학년>.json
  role/           역할놀이 카드(A4 한 장 + 교실 화면) → build_role.py → project/changche/role.html · role/<학년>.json
  voice.py        영상 녹음(Supertonic 3) → project/changche/voice/, 시각은 data/voice.json (말이 바뀐 차시만 다시 만듦)

  python3 _build/changche/build.py          # 만들기
  python3 _build/changche/build.py check    # 점검만
"""
import json, os, re, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import build_bell, build_book, build_check, build_doll, build_game, build_guide, build_letter, build_log, build_morning, build_plan, build_play, build_poster, build_role, merge

ROOT = HERE.parent.parent
OG = ROOT / '_build' / 'origami'
OUT = ROOT / 'project' / 'changche' / 'index.html'
rd = lambda p: Path(p).read_text(encoding='utf-8')
MAKER = '제작: 초등교사 홍지희'


def check(sets):
    errs = []
    ids = set()
    for s in sets:
        sid = s.get('id', '')
        if not re.fullmatch(r'[A-Za-z0-9\-]+', sid or ''): errs.append(f'id 모양: {sid!r}')
        if sid in ids: errs.append(f'id 겹침: {sid}')
        ids.add(sid)
        if s.get('grade') not in range(1, 7): errs.append(f'{sid}: 학년')
        for k in ('area', 'sub'):
            if not s.get(k): errs.append(f'{sid}: {k} 비어 있음')
        L = s.get('lessons') or []
        if not L: errs.append(f'{sid}: 차시 없음')
        src = s.get('src') or {}
        for v in src.values():
            if v.get('u') and not str(v['u']).startswith('https://'): errs.append(f'{sid}: 출처 주소가 https가 아님 {v.get("u")}')
        for i, l in enumerate(L, 1):
            for t in ('ws', 'ppt', 'vid'):
                if not isinstance(l.get(t), list) or not l[t]: errs.append(f'{sid} {i}차시: {t} 없음')
                for x in l.get(t) or []:
                    for k in x.get('src') or []:
                        if k not in src: errs.append(f'{sid} {i}차시 {t}: 근거 {k}가 출처 목록에 없음')
    return errs


def fonts(sets):
    """첫 화면과 차시 머리에 쓰는 SUIT(play3d/fonts, SIL OFL) — 쓰는 글자만. 글꼴 도구가 없으면 있던 것을 그대로"""
    import base64, hashlib, io
    old = rd(OUT) if OUT.exists() else ''
    ch = ''.join(sorted(set(''.join(x['sub'] + ''.join(l['t'] + (l.get('g') or '') for l in x['lessons']) for x in sets) + rd(HERE / 'menu/menu.js') + rd(HERE / 'art/tools.js') + '영상학습지내려받기이어서하기수업안내학생용화면이전다음차시PPT0123456789')))
    tag = hashlib.md5(ch.encode()).hexdigest()[:10]; m = re.search(r'/\*ccf:(\w+)\*/.*?/\*ccf\*/', old, re.S)
    if m and m[1] == tag: return m[0]
    try:
        from fontTools import subset
        import brotli  # noqa: F401
    except ImportError: return m[0] if m else ''
    css = ''
    for f, w in (('su-m', 500), ('su-b', 700), ('su-h', 900)):
        o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern']; o.notdef_outline = True
        ft = subset.load_font(str(ROOT / f'_build/play3d/fonts/{f}.woff2'), o); ft['head'].modified = 3800000000; ft.recalcTimestamp = False
        s = subset.Subsetter(o); s.populate(text=ch); s.subset(ft); b = io.BytesIO(); subset.save_font(ft, b, o)
        css += f'@font-face{{font-family:CCS;font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format("woff2")}}'
    return f'/*ccf:{tag}*/{css}/*ccf*/'


def main():
    sets, at = merge.load()
    errs = check(sets)
    try: r = subprocess.run(['node', str(HERE / 'plus_check.js')], capture_output=True, text=True)
    except FileNotFoundError: r = None  # node가 없으면 이 점검만 건너뜀
    if r and r.returncode and not os.environ.get('CC_DEV'): errs.append(r.stdout[-3000:] + r.stderr[-2000:])
    for s in sets:
        for i, l in enumerate(s['lessons'], 1):
            if l.get('voice') and not (OUT.parent / 'voice' / f'{merge.SID(s)}-{i}.mp3').exists(): errs.append(f"{s['id']} {i}차시: 녹음 파일 없음")
    if errs:
        print('\n'.join('[문제] ' + e for e in errs)); sys.exit(1)
    if sys.argv[1:] == ['check']:
        print(f'자료 {len(sets)}개, 문제 없음'); return
    build_play.main()
    build_log.main(dz=build_plan.main(sets))   # 연간 계획표와 수업 기록장
    build_bell.main(sets)
    build_morning.main(sets)
    build_poster.main(sets)
    ck = build_check.main(sets)   # 배움 확인지가 있는 차시
    build_guide.main(sets)   # 사용법 한 장
    build_letter.main(sets)
    build_doll.main(build_role.load(sets))   # 스티커 인형
    bo = build_book.main(sets)   # 약속 책을 만들지 않는 차시
    gm = build_game.main(sets)   # 말판놀이에 문제가 나오는 차시
    rp = build_role.main(sets)   # 역할놀이 카드가 있는 차시
    deck = OUT.parent / 'deck'; deck.mkdir(exist_ok=True)  # PPT를 자세히 만들 때 쓰는 찾기·상황·OX(자료실 쪽이 PPT를 열 때만 받음)
    for x in deck.glob('*.json'): x.unlink()
    for x in sets: (deck / f'{merge.SID(x)}.json').write_text(json.dumps([l.get('play') for l in x['lessons']], ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    for x in sets:  # 자료실 쪽에는 놀이 내용이 필요 없음(그림과 체험이 있는지만)
        for l in x['lessons']:
            if l.get('play'): l['play'] = {'hero': l['play']['hero'], 'sim': 1 if l['play'].get('sim') else 0}
    s = rd(HERE / 'app.html')
    s = re.sub(r'<title>.*?</title>', '<title>창체 자료실 · 초등교사 홍지희</title>', s, count=1)
    for x in sets:
        for n, l in enumerate(x['lessons']):
            if (x['id'], n) in rp: l['role'] = 1   # 역할놀이 카드가 있는 차시
            if (x['id'], n) in gm: l['game'] = 1
            if (x['id'], n) in ck: l['check'] = 1
            if f"{x['id']}/{n}" in bo: l['nobook'] = 1
            if build_letter.OFF.search(l['t'] + l['g']): l['noletter'] = 1   # 가정 알림장을 만들지 않는 차시
    js = json.dumps({'sets': sets, 'at': at or ''}, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    head = rd(OG / 'head_snip.html') + '<style>.cclg{width:34px;height:34px;object-fit:contain;flex:none}.top .back{color:#F6F1E8;text-decoration:none;padding:6px 4px;font-size:15px;white-space:nowrap}.hjfoot{text-align:center;color:var(--sub);font-size:14px;margin-top:18px}.hjfoot p{margin:4px 0}.tabsTop{display:none}</style>'
    assert s.count('</head>') == 1
    head += '<style id="cc-menu-css">' + fonts(sets) + rd(HERE / 'menu' / 'menu.css') + '</style>'
    for k in ('TART', 'TD'):
     tart = re.search(r'const ' + k + r'=\{(.*?)\};', rd(HERE / 'menu' / 'menu.js'), re.S)[1]
     for u in re.findall(r"\['(\w+\.html)'", rd(HERE / 'art' / 'tools.js')): assert f"'{u}':" in tart, f'menu.js의 {k}에 {u}가 없음'
    s = s.replace('</head>', head + '</head>')
    a = '<header class="top"><div class="logo">홍</div>'
    assert s.count(a) == 1
    s = s.replace(a, a.replace('<div class="logo">홍</div>', f'<img class="cclg" src="{build_play.LOGO}" alt="">').replace('<img class="cclg"', '<a class="back" href="../index.html">← 교육 프로그램</a><img class="cclg"'))
    t = '<script id="ccart"></script>'
    assert s.count(t) == 1
    s = s.replace(t, '<style>' + rd(HERE / 'art' / 'player.css') + '</style><script id="ccart">' + build_play.art().replace('</script', '<\\/script') + '</script>')
    t = '<script id="ccdeck"></script>'
    assert s.count(t) == 1
    s = s.replace(t, '<script id="ccdeck">' + rd(HERE / 'deck.js') + '</script>')
    b = '<script>\n{'
    assert s.count(b) == 1
    s = s.replace(b, '<script>' + rd(HERE / 'art' / 'tools.js') + rd(HERE / 'menu' / 'menu.js') + f'</script>\n<script>window.HJ_SITE={js};</script>\n' + b)
    foot = rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '창의적 체험활동(범교과) 수업 자료를 학년·영역별로 모은 자료실입니다. 로그인 없이 보고 내려받을 수 있습니다.')
    c = '</main>'
    assert s.count(c) == 1
    s = s.replace(c, foot + '<p style="text-align:center"><a class="tolist" href="../index.html">📋 자료 목록으로</a></p>' + c + rd(OG / 'home.html').replace('{HOME}', '../../index.html'))
    assert MAKER in s
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(s, encoding='utf-8')
    print(f'{OUT.relative_to(ROOT)} — 자료 {len(sets)}개')


if __name__ == '__main__':
    main()
