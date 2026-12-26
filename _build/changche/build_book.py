"""약속 책 만들기 project/changche/book.html — 배운 약속으로 아이마다 만드는 작은 책 네 가지(한 장 책·병풍책·도톰한 책·모양 책, A4).
원본 book/(page.html·book.css·book.js). 약속과 그림은 교실 포스터 자료(poster/<학년>.json)를 화면에서 그대로 읽음 — 이 파일은 build_poster 다음에. python3 build_book.py check 로 점검."""
import json, sys
import build_play, build_poster, merge
from build_bell import OFF, OUT, rd

def load(sets=None):
    sets = sets or merge.load()[0]; Y = build_poster.load(sets); js = rd('book/book.js'); errs = []; n = {}
    # 집으로 가져가는 책이라 가정 알림장과 같은 차시(성폭력·가정폭력·아동학대)를 뺌
    no = {f"{s['id']}/{i}" for s in sets if s['done'] for i, l in enumerate(s['lessons']) if OFF.search(l['t'] + l['g'])}
    for y in Y.values():
        for u in y:
            if f"{u['id']}/{u['i']}" in no: continue
            if OFF.search(' '.join(u['pl'])): errs.append(f"{u['id']} {u['i']}: 책에 넣지 않을 약속이 있음")
            n.setdefault(u['id'], set()).update(u['pl'])
            if f"'{u['sub']}':[" not in js: errs.append(f"{u['sub']}: book.js의 C에 색과 책 이름이 없음")
            if len(u['pl']) != len(u['pa']): errs.append(f"{u['id']} {u['i']}: 약속과 그림 수가 다름")
    errs += [f'{k}: 약속이 {len(v)}개뿐' for k, v in n.items() if len(v) < 6]
    if errs: raise SystemExit('\n'.join('[문제] 약속 책 ' + e for e in sorted(set(errs))))
    return n, no

def main(sets=None):
    n, no = load(sets); h = rd('book/page.html')
    for k, v in (('FONT', build_play.TF[0]), ('CSS', rd('book/book.css')), ('ART', '\n'.join(rd('art/' + f) for f in ('core.js', 'bg.js', 'props.js', 'props2.js', 'look.js')).replace('</script', '<\\/script')), ('LOGO', build_play.logo_js()), ('JS', rd('book/book.js').replace('new Set({NO})', 'new Set(' + json.dumps(sorted(no)) + ')'))):
        assert h.count('{' + k + '}') == 1, k; h = h.replace('{' + k + '}', v)
    (OUT / 'book.html').write_text(h, 'utf-8'); print('약속 책 book.html — 묶음', len(n), '· 약속', sum(map(len, n.values())), '· 뺀 차시', len(no))
    return no

if __name__ == '__main__':
    if sys.argv[1:] == ['check']: n, no = load(); print(len(n), len(no), sorted(no))
    else: main()
