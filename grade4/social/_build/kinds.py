"""활동 1(problems)·활동 2에 넣는 활동 만들기. 쓰는 법은 ACTIVITY.md, 화면은 act.js, 점검은 build.py의 act()."""
def _k(kind, e, t, p, c, **k): return dict(kind=kind, e=e, t=t, p=p, c=c, **k)
def order(e, t, p, c, items, **k): return _k('order', e, t, p, c, items=items, **k)                 # 차례대로 놓기. items는 바른 차례
def line(e, t, p, c, rows, **k): return _k('line', e, t, p, c, rows=rows, **k)                     # 연표·단계에 놓기. rows=[(때, 카드)]
def match(e, t, p, c, rows, **k): return _k('match', e, t, p, c, rows=rows, **k)                   # 짝 찾기. rows=[(설명, 낱말[, 그림 이름])]
def fill(e, t, p, c, lines, **k): return _k('fill', e, t, p, c, lines=lines, **k)                  # 빈칸 채우기. 글 속 {답}, extra=[아닌 낱말]
def spot(e, t, p, c, sc, hot, **k): return _k('spot', e, t, p, c, sc=sc, hot=hot, **k)             # 그림에서 찾기. hot=[(x, y, 반지름, 이름, 까닭)]
def chart(e, t, p, c, unit, rows, qs, **k): return _k('chart', e, t, p, c, unit=unit, rows=rows, qs=qs, **k)   # 막대그래프. qs=[(물음, 답 막대 번호 0부터, 풀이)]
def weigh(e, t, p, c, opts, crit, **k): return _k('weigh', e, t, p, c, opts=opts, crit=crit, **k)  # 기준마다 별 주고 견주기
def poll(e, t, p, c, opts, **k): return _k('poll', e, t, p, c, opts=opts, **k)                     # 손 들기 두 번
def tale(e, t, p, c, steps, **k): return _k('tale', e, t, p, c, steps=[dict(p=s[0], x=s[1], o=s[2]) for s in steps], **k)   # 고르는 이야기. steps=[(그림|None, 글, [(고를 말, 일어난 일)])]
def clue(e, t, p, c, sc, clues, o, **k): return _k('clue', e, t, p, c, sc=sc, clues=clues, o=o, **k)   # 가려진 그림. o의 첫째가 답
