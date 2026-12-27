"""가정 알림장 project/changche/letter.html + letter/<학년>.json — 배운 내용을 집에 알리는 A4 한 장(배운 것·이야기·해 보기·약속표·가족 약속·서명).
원본 letter/(page.html·letter.css·letter.js·do.txt 집에서 해 볼 일 — 손으로 씀), 나머지는 차시 자료에서. python3 build_letter.py check 로 점검."""
import json, re, sys
import build_play, merge, quiz
from build_bell import OFF, OUT, rd
N, G = quiz.N, quiz.G
# 집안 형편이 드러나거나 부모를 겨냥한 질문으로 읽힐 수 있어 집으로 보내지 않는 상황
HOME = re.compile(r'며칠째 밥|자꾸 맞아|자꾸 때린|다칠 것 같은 말|가족이 담배를|아빠가 베란다|아빠가 어젯밤|부모님과 크게 다퉜|어머니 혼자 집안일')
# 위 때문에 질문이 남지 않는 차시에 새로 쓴 질문
ASK = {('g5-0-2', 4): ['요즘 말하고 싶은데 못 한 마음이 있나요?', '“저는 속상했어요.”처럼 내 마음을 말해요', '탓하지 않고 마음을 말하면 이야기가 이어져요.'],
       ('g6-0-2', 4): ['우리 가족이 더 즐겁게 지내려면 무엇을 해 보면 좋을까요?', '함께할 일을 하나 정하고 집안일도 나누어 맡아요', '모두의 의견을 듣고 정하면 오래 지킬 수 있어요.']}

def load(sets=None):
    sets = sets or merge.load()[0]; D = {}; k = ''; errs = []; Y = {g: [] for g in range(1, 7)}
    for ln in rd('letter/do.txt').splitlines():
        ln = ln.strip()
        if ln.startswith('## '): k = ln[3:]
        elif ln and ln[0] != '#':
            i, t = ln.split(' ', 1)
            if (k, int(i)) in D: errs.append(f'겹침 {k} {i}')
            D[k, int(i)] = t
    for s in sets:
        if not s['done']: continue
        for i, l in enumerate(s['lessons'], 1):
            d = D.pop((s['id'][:6], i), None)
            if OFF.search(l['t'] + l['g']):            # 집으로 보내기 조심스러운 차시(가정폭력·아동학대 등)는 만들지 않음
                if d: errs.append(f"{s['id']} {i}차시: 보내지 않는 차시인데 글이 있음")
                continue
            if not d: errs.append(f"{s['id']} {i}차시: letter/do.txt에 집에서 해 볼 일이 없음"); continue
            p = l['play']; ok = [t for t, a, w in p['ox'] if a == '○' and not OFF.search(t)]
            st = [[x['q'], c[0], c[2]] for x in p['story'] for c in x['ch'] if c[1] and not (OFF.search(json.dumps(x, ensure_ascii=False)) or HOME.search(x['q']))]
            if (s['id'][:6], i) in ASK: st.append(ASK[s['id'][:6], i])
            if not st: errs.append(f"{s['id']} {i}차시: 집에서 나눌 질문이 없음")
            Y[int(s['grade'])].append({'id': s['id'], 'i': i - 1, 'sub': {'생명존중 및 자살예방': '생명존중교육'}.get(s['sub'], s['sub']), 't': l['t'], 'g': l['g'], 'h': p['hero'], 'ok': ok[:3], 'st': st, 'do': d, 'pl': [t.rstrip('.') for t in p['pledge']]})
    errs += [f'없는 차시 {k}' for k in D]
    if errs: raise SystemExit('\n'.join('[문제] 가정 알림장 ' + e for e in errs))
    return Y

def main(sets=None):
    Y = load(sets); (OUT / 'letter').mkdir(exist_ok=True)
    for g, y in Y.items(): (OUT / 'letter' / f'{g}.json').write_text(json.dumps(y, ensure_ascii=False, separators=(',', ':')), 'utf-8')
    a = rd('app.html'); i = a.index('const CRC_T'); hw = a[i:a.index('/* ---------- 기본 ---------- */', i)]
    k = "const scale=W/cw.reduce"; assert hw.count(k) == 1   # 약속표는 칸 너비를 정해 줌
    hw = hw.replace(k, "if(c.cols&&c.cols.length===ncol){const q=c.cols.reduce((a,b)=>a+b,0);for(let i=0;i<ncol;i++)cw[i]=Math.floor(W*c.cols[i]/q)}" + k)
    h = rd('letter/page.html')
    for k, v in (('FONT', build_play.TF[0]), ('CSS', rd('letter/letter.css')), ('HWP', hw.replace('</script', '<\\/script')), ('ART', '\n'.join(rd('art/' + f) for f in ('core.js', 'bg.js', 'props.js', 'props2.js', 'look.js')).replace('</script', '<\\/script')), ('LOGO', build_play.logo_js()), ('JS', rd('letter/letter.js'))):
        assert h.count('{' + k + '}') == 1, k; h = h.replace('{' + k + '}', v)
    (OUT / 'letter.html').write_text(h, 'utf-8'); print('가정 알림장 letter.html — 차시', sum(map(len, Y.values())))

if __name__ == '__main__':
    if sys.argv[1:] == ['check']: print({g: (len(y), sum(not u['st'] for u in y)) for g, y in load().items()})
    else: main()
