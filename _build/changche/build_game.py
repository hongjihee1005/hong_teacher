"""말판놀이 project/changche/game.html + game/<학년>.json — 모둠이 하는 놀이판·문제 카드·말·주사위(A4)와 교실 TV로 하는 말판.
원본 game/(page.html·game.css·game.js). 문제는 골든벨 자료(bell/<학년>.json)를 화면에서 읽고, 여기서는 약속과 그림만 모음. python3 build_game.py check 로 점검."""
import json, sys
import build_bell, build_play, build_poster, merge
from build_bell import OFF, OUT, rd

def load(sets=None):
    sets = sets or merge.load()[0]; B = {s['id']: s for D in build_bell.load(sets).values() for s in D}; Y = {g: [] for g in range(1, 7)}; errs = []; at = {}
    for g, y in build_poster.load(sets).items():
        for u in y:
            if u['id'] not in B or not B[u['id']]['l'][u['i']][1]: continue      # 골든벨에서 뺀 차시(생명존중·성폭력·가정폭력·아동학대)는 여기서도 뺌
            if u['id'] not in at: at[u['id']] = {'id': u['id'], 'sub': u['sub'], 'area': B[u['id']]['area'], 'l': []}; Y[g].append(at[u['id']])
            p = [[t, a] for t, a in zip(u['pl'], u['pa']) if not OFF.search(t)]
            at[u['id']]['l'].append([u['i'], u['t'], p])
    for y in Y.values():
        for s in y:
            n = sum(len(B[s['id']]['l'][i][1]) for i, _, _ in s['l'])
            if n < 16 or sum(len(p) for _, _, p in s['l']) < 4: errs.append(f"{s['id']}: 문제 {n}개, 약속이 모자람")
    if errs: raise SystemExit('\n'.join('[문제] 말판놀이 ' + e for e in errs))
    return Y

def main(sets=None):
    Y = load(sets); (OUT / 'game').mkdir(exist_ok=True)
    for g, y in Y.items(): (OUT / 'game' / f'{g}.json').write_text(json.dumps(y, ensure_ascii=False, separators=(',', ':')), 'utf-8')
    h = rd('game/page.html')
    for k, v in (('FONT', build_play.TF[0]), ('CSS', rd('game/game.css')), ('ART', '\n'.join(rd('art/' + f) for f in ('core.js', 'bg.js', 'props.js', 'props2.js', 'look.js')).replace('</script', '<\\/script')), ('LOGO', build_play.logo_js()), ('JS', rd('game/game.js'))):
        assert h.count('{' + k + '}') == 1, k; h = h.replace('{' + k + '}', v)
    (OUT / 'game.html').write_text(h, 'utf-8'); print('말판놀이 game.html — 묶음', sum(map(len, Y.values())), '· 차시', sum(len(s['l']) for y in Y.values() for s in y))
    return {(s['id'], i) for y in Y.values() for s in y for i, _, _ in s['l']}

if __name__ == '__main__':
    if sys.argv[1:] == ['check']: print({g: (len(y), sum(len(s['l']) for s in y)) for g, y in load().items()})
    else: main()
