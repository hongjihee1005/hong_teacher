#!/usr/bin/env python3
"""창체 자료실 (project/changche/index.html) — 로그인 없이 보고 내려받는 쪽.

원본
  app.html        claude.ai 아티팩트 '창체 자료실'과 같은 파일(그대로 복사해 둠).
                  window.HJ_SITE 가 있으면 사이트 판으로 움직임(만들기 없음, 저장소 자료를 씀).
  data/sets.json  아티팩트 자료실에 올린 자료를 내보낸 것({"v":1,"at":…,"sets":[…]}).
                  아티팩트의 '사이트용 파일 저장' 단추로 받은 파일을 그대로 덮어씀.

  python3 _build/changche/build.py          # 만들기
  python3 _build/changche/build.py check    # 점검만
"""
import json, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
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


def main():
    data = json.loads(rd(HERE / 'data' / 'sets.json'))
    sets = data.get('sets') or []
    errs = check(sets)
    if errs:
        print('\n'.join('[문제] ' + e for e in errs)); sys.exit(1)
    if sys.argv[1:] == ['check']:
        print(f'자료 {len(sets)}개, 문제 없음'); return
    s = rd(HERE / 'app.html')
    s = re.sub(r'<title>.*?</title>', '<title>창체 자료실 · 초등교사 홍지희</title>', s, count=1)
    js = json.dumps({'sets': sets, 'at': data.get('at', '')}, ensure_ascii=False).replace('</', '<\\/')
    head = rd(OG / 'head_snip.html') + '<style>.top .back{color:#F6F1E8;text-decoration:none;border:1px solid #5A6064;border-radius:999px;padding:6px 12px;font-size:14px;white-space:nowrap}.hjfoot{text-align:center;color:var(--sub);font-size:14px;margin-top:18px}.hjfoot p{margin:4px 0}.tabsTop{display:none}</style>'
    assert s.count('</head>') == 1
    s = s.replace('</head>', head + '</head>')
    a = '<header class="top"><div class="logo">홍</div>'
    assert s.count(a) == 1
    s = s.replace(a, a.replace('<div class="logo">', '<a class="back" href="../index.html">← 교육 프로그램</a><div class="logo">'))
    b = '<script>\n{'
    assert s.count(b) == 1
    s = s.replace(b, f'<script>window.HJ_SITE={js};</script>\n' + b)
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
