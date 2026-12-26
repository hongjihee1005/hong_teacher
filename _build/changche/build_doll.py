"""스티커 인형 project/changche/doll.html + doll/<학년>.json — 막대·손가락·세우는 인형과 붙이는 스티커(A4). 골라 만들기 + 역할놀이 카드의 '나'와 상대.
원본 doll/(page.html·doll.css·doll.js·cast.txt 역할과 그림이 저절로 맞지 않는 곳만 손으로 씀). python3 build_doll.py check 로 역할마다 어떤 그림인지 봄."""
import json, re, sys
import build_play, build_role
from build_bell import OUT, rd
KID = ('boy', 'girl', 'boy2', 'girl2', 'boy3', 'girl3')
WHO = set(re.findall(r"\b(\w+):\['\w+','#", rd('art/core.js')))
WEAR = {'wheelchair', 'cane', 'hearing', 'hanbok', 'glasses', 'mask', 'helmet', 'lifevest', 'vest', 'hardhat', 'labcoat', 'apron', 'sling', 'cast', 'sk1', 'sk2', 'sk3', 'sk4'}   # 인형에도 남기는 꾸밈
ADULT = [('할머니', 'grandma'), ('할아버지', 'grandpa'), ('엄마', 'mom'), ('아빠', 'dad'), ('이모부', 'dad'), ('이모', 'woman'), ('고모', 'woman'), ('삼촌', 'adult'), ('선생님', 'teacher'), ('119', 'medic'), ('기사님', 'driver'), ('역학조사관', 'doctor'), ('어른', 'adult'), ('아저씨', 'adult'), ('사람', 'stranger'), ('친척', 'adult'), ('이웃', 'woman'), ('분', 'adult'), ('가족', 'mom')]
SAD = {'worry', 'sad', 'cry', 'hurt', 'oops', 'angry', 'sick', 'dizzy'}
FACE = {'smile', 'happy', 'oops', 'worry', 'sad', 'cry', 'angry', 'hurt', 'calm', 'talk', 'wow', 'sick'}

def people(art):
    o = []
    for x in art.split(';')[1:]:
        m = re.match(r'\s*([a-z0-9]+)(?::([^@*<]*))?', x)
        if m and m[1] in WHO and m[1] not in [p['w'] for p in o]:
            v = (m[2] or 'stand').split('+'); pose, _, f = v[0].partition('/')
            o.append({'w': m[1], 'pose': pose, 'f': f, 'a': [a for a in v[1:] if a in WEAR]})
    return o

def cast(u, ov):
    P = people(u['art']); K = [p for p in P if p['w'] in KID]; A = [p for p in P if p['w'] not in KID]; a = u['a']; kid = bool(re.search('친구|동생|형$|아이|짝|언니|누나|오빠', a))
    ad = None if kid and '할머니' not in a else next((w for k, w in ADULT if k in a), None)
    new = lambda w, f='': {'w': w, 'pose': 'stand', 'f': f, 'a': []}
    if ov:
        def f(v): w, _, x = v.partition('/'); p = next((p for p in P if p['w'] == w), None) or new(w); return {**p, 'f': x or p['f']}
        me, *ot = [f(w) for w in ov.split()]
    elif ad:
        ot = [next((p for p in A if p['w'] == ad), None) or (A[0] if A else new(ad))]; me = K[0] if K else new('girl')
    else:
        wc = next((p for p in K if 'wheelchair' in p['a'] and '휠체어' in a), None); neg = re.search('운|우는|울|넘어|속상|다친|아픈|삔|상처|기침|감기|놀란|혼자|외로|무서|불안|놀림|야유|코피', a)
        t = wc or next((p for p in K if neg and p['f'] in SAD), None) or next((p for p in K if p['f'] in ('talk', 'mean')), None) or (K[0] if K else new('boy'))
        ot = [t]; me = next((p for p in K if p is not t), None) or new('girl' if t['w'][0] == 'b' else 'boy')
    def one(p, n, other):
        f = p['f'] if p['f'] in FACE else ''
        if not f: f = 'worry' if n == '나' and re.search('걱정|불안|무서|떨|당황|부끄', u['me']) else 'sad' if n == '나' and re.search('속상|슬|아파|서운|섭섭', u['me']) else 'angry' if n == '나' and '화가' in u['me'] else 'smile'
        return {'w': p['w'], 'a': '+'.join(p['a']), 'f': f, 'b': 'smile' if f in SAD else 'worry', 'n': n}
    two = re.search('두 친구|친구들', a) and len(ot) > 1
    return [one(me, '나', 0)] + [one(p, a if not two else f'친구 {i + 1}', 1) for i, p in enumerate(ot)]

def load(Y=None):
    Y = Y or build_role.load(); ov = {}; k = ''
    for ln in rd('doll/cast.txt').splitlines():
        if ln.startswith('## '): k = ln[3:].strip()
        elif ln.strip() and ln[0] != '#': a, b = ln.split('|'); ov[(k, a.strip())] = b.strip()
    for v in ov.values():
        if {w.split('/')[0] for w in v.split()} - WHO: raise SystemExit(f'[문제] 스티커 인형 cast.txt: 없는 사람 {v}')
    o = {}
    for g, y in Y.items():
        o[g] = []
        for u in y:
            c = cast(u, ov.pop((u['id'][:6], f"{u['i'] + 1}.{u['j']}"), ''))
            if len({p['w'] for p in c}) < len(c): raise SystemExit(f"[문제] 스티커 인형 같은 사람 {u['id']} {u['t']}")
            o[g].append({**{k: u[k] for k in ('id', 'i', 'j', 'sub', 't', 'a', 'tch')}, 'c': c})
    if ov: raise SystemExit(f'[문제] 스티커 인형 cast.txt: 없는 상황 {list(ov)}')
    return o

def main(Y=None):
    Y = load(Y); (OUT / 'doll').mkdir(exist_ok=True)
    for g, y in Y.items(): (OUT / 'doll' / f'{g}.json').write_text(json.dumps(y, ensure_ascii=False, separators=(',', ':')), 'utf-8')
    h = rd('doll/page.html')
    for k, v in (('FONT', build_play.TF[0]), ('CSS', rd('doll/doll.css')), ('ART', '\n'.join(rd('art/' + f) for f in ('core.js', 'bg.js', 'props.js', 'props2.js', 'look.js')).replace('</script', '<\\/script')), ('LOGO', build_play.logo_js()), ('JS', rd('doll/doll.js'))):
        assert h.count('{' + k + '}') == 1, k; h = h.replace('{' + k + '}', v)
    (OUT / 'doll.html').write_text(h, 'utf-8'); print('스티커 인형 doll.html —', sum(map(len, Y.values())))

if __name__ == '__main__':
    if sys.argv[1:] == ['check']:
        R = build_role.load(); D = load(R)
        for g in R:
            for u, d in zip(R[g], D[g]): print(u['id'][:6], f"{u['i'] + 1}.{u['j']}", ' / '.join(f"{c['n']}={c['w']}{'+' + c['a'] if c['a'] else ''}:{c['f']}" for c in d['c']), '|', u['s'][:60], '|', ' '.join(f"{p['w']}:{p['pose']}/{p['f']}" for p in people(u['art'])))
    else: main()
