"""방 자료에서 목소리로 읽을 말을 모음. 쓰는 법: python3 lines.py 방 → 아직 녹음하지 않은 말만 lines.json으로"""
import sys, re, json
from pathlib import Path
E = Path(__file__).resolve().parents[2] / 'escape'
josa = lambda w, a, b: w + (a if (ord(w[-1]) - 0xAC00) % 28 else b)
def ro(w): c = (ord(w[-1]) - 0xAC00) % 28; return w + ('으로' if c and c != 8 else '로')
key = lambda w, t: w + ':' + re.sub(r'[^가-힣A-Za-z0-9]', '', t)
def lines(r):
    L = []; add = lambda w, t: L.append((w, re.sub(r'\*\*|<[^>]+>', '', t))); js = (E / 'escape.js').read_text(encoding='utf-8')
    for w, t in list(r['dialog']) + list(r['outro_dialog']): add(w, t)
    b = js[js.index('LINES = {'):]; b = b[:b.index('\n  };')]
    for w, t in re.findall(r"\['(tori|momo)', '([^']+)'\]", b): add(w, t)
    add('tori', '좋아, 같이 둘러보자!'); add('momo', '힌트 보기를 눌러 봐도 돼.')
    for s in r['scenes'][1:]: add('tori', f"새로운 곳이 열렸어! {s['nm']}에 가 보자!")
    O = {o['id']: o for s in r['scenes'] for o in s['objs']}
    for s in r['scenes']:
        add('momo', ro(s['nm']) + ' 가 보자.')
        for o in s['objs']:
            if o.get('say'): add(*o['say'])
            if o.get('in'): add('momo', josa(O[o['in']]['nm'], '을', '를') + ' 크게 보고, 그림 속 작은 곳을 구석구석 눌러 봐.')
            elif o.get('guide'): add('momo', '여기를 봐! ' + o['guide'])
    I = r['items']
    for c in r['combine']: add('momo', f"가방의 {josa(I[c['a']]['nm'], '과', '와')} {josa(I[c['b']]['nm'], '을', '를')} 차례로 눌러서 합쳐 봐.")
    return {key(w, t): t for w, t in L}
if __name__ == '__main__':
    import importlib.util; H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path.insert(0, str(E)); import rooms
    sp = importlib.util.spec_from_file_location('r', H.parent / 'rooms' / (sys.argv[1] + '.py')); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    have = {json.loads(f.read_text(encoding='utf-8'))[0] for f in H.glob('*.json') if f.name != 'lines.json'}; D = {k: t for k, t in lines(m.R).items() if k not in have}
    json.dump(D, open(sys.argv[2] if len(sys.argv) > 2 else 'lines.json', 'w'), ensure_ascii=False, indent=0); print('새로 녹음할 말', len(D), '글자', sum(map(len, D.values())), '숫자·기호가 든 말', [t for t in D.values() if re.search(r'[0-9×÷=/:]', t)])
