"""영어 마을 심부름 3D(3~6학년 영어 부탁 60가지, 혼자, 2026-12-24 선생님 요청). 원본: town.txt(자료) · town.js(마을·물건) · main.js(놀이) · page.html · town.css(+ shop·mine·seodang·bread·look.css) · lines.json(한국어 말소리) · voice/(영어 녹음, 이름은 '목소리 번호:글'의 md5 앞 10자, 만들기 voice/rec.py) · match.js(말하기·쓰기 채점, 점검 test.mjs) · speak.js(마이크)
쓰는 법: NODE_PATH=<node_modules> python3 _build/town3d/build.py <esbuild> → project/town/index.html + v/3~6.js(학년마다 영어 목소리)
python3 _build/town3d/build.py lines 파일 → 아직 녹음하지 않은 한국어 말만 파일로"""
import sys, json, re, base64, subprocess, os
from pathlib import Path
H = Path(__file__).resolve().parent; ROOT = H.parent.parent; E = H.parent / 'escape3d'; rd = lambda f: Path(f).read_text(encoding='utf-8')
L = json.loads(rd(H / 'lines.json')); key = lambda w, t: w + ':' + re.sub(r'[^가-힣A-Za-z0-9]', '', t); WANT = {key(w, t): t for v in L.values() for w, t in v}
HAVE = {json.loads(rd(f.with_suffix('.json')))[0]: f for f in sorted((E / 'voice').glob('*.mp3'))}
if sys.argv[1:2] == ['lines']: D = {k: t for k, t in WANT.items() if k not in HAVE}; Path(sys.argv[2]).write_text(json.dumps(D, ensure_ascii=False, indent=0), encoding='utf-8'); sys.exit(print('새로 녹음할 말', len(D)))
print('말소리', len(WANT), '빠짐', [t for k, t in WANT.items() if k not in HAVE])
s = rd(E / 'sound3d.js')
def sub(a, b):
    global s
    assert s.count(a) == 1, a[:60]; s = s.replace(a, b)
# 배경음악: 산책하는 밝은 가락
i = s.index('var CH = [['); j = s.index('PT = [0, 2, 1, 3, 2, 1];', i)
s = s[:i] + "var CH = [[48, 55, 60, 64], [45, 52, 57, 60], [41, 53, 57, 60], [43, 50, 55, 59], [48, 55, 60, 64], [40, 52, 55, 59], [41, 53, 57, 60], [43, 50, 55, 59]], ME = [79, 0, 76, 0, 72, 0, 74, 76, 0, 0, 77, 0, 74, 0, 71, 0, 72, 0, 0, 0, 76, 0, 77, 79, 0, 81, 79, 0, 76, 0, 74, 0, 76, 74, 72, 0, 0, 0, 0, 0], " + s[j:]
sub('var BT = .29;', 'var BT = .33;')
import hashlib
VD = H / 'voice'; hv = lambda s, t: VD / (hashlib.md5(f'{s}:{t}'.encode()).hexdigest()[:10] + '.mp3')
WHO = {0: 'Mia', 1: 'Ben', 2: 'Luna', 4: 'Coco', 5: 'Max', 9: 'Leo', 11: 'Dolly', 12: 'Ella'}; SID = {0: 1, 1: 6, 2: 3, 4: 0, 5: 7, 9: 9, 11: 2, 12: 4}   # 사람 → 목소리 번호
CL = dict(fruit=8, bakery=0, toy=7, school=2, flower=1, library=4, clothes=3, post=9); NM = dict(bakery='bakery', fruit='fruit shop', flower='flower shop', toy='toy shop', school='stationery store', library='library', clothes='clothing store', post='post office')
Q = []; g = 0
for l in rd(H / 'town.txt').splitlines():
    if l.startswith('= '): g = int(l[2:]); continue
    if not l.strip() or l[0] == '#': continue
    w, e, k, sh, b, x, c, ck, r, rk, y = l.split('|'); Q.append(dict(g=g, w=int(w), e=e, k=k, s=sh, b=b, x=x.split(','), c=c, ck=ck, r=r, rk=rk, y=[z.split('=')[0] for z in y.split('/')], yw=[z.split('=')[1] for z in y.split('/')]))
OR = json.loads(subprocess.run(['node', '--experimental-default-type=module', '--input-type=module', '-e', f"import {{ ask, vary }} from '{(H / 'match.js').as_uri()}'; console.log(JSON.stringify({json.dumps([[q['b'], q['g'], q['s']] for q in Q])}.map(x => [ask(...x), vary(x[0], x[2])])))"], capture_output=True, text=True, check=True).stdout)   # 말하기·쓰기에서 쓰는 주문하는 말
AL = {}
for l in rd(H / 'alt.txt').splitlines():
    if ' | ' in l and l[0] != '#': c = l.split(' | '); AL[c[0].strip()] = [[y.strip() for y in x.split(' = ')] for x in c[1:]]
for q, (o, v) in zip(Q, OR): q.update(o=o, ov=v, rv=AL[q['r']])
assert not set(AL) - {q['r'] for q in Q}
import phrase; PH = phrase.load(); PV = [1, 6, 3, 9, 4, 7]   # 표현 모음(phrase.txt)과 목소리(상황마다 돌아가며)
from ban import stop; stop([x for g in PH for s in g[1] for r in s[2] for e in r[1] for x in e if x]); stop([t for q in Q for t in [q['e'], q['c'], q['r'], q['o'], *q['y'], *(x[0] for x in q['ov'] + q['rv'])]])   # 절대 넣지 않는 말이 있으면 멈춤
# 인사·감사·건네는 말·가게 주인의 환영을 부탁마다 돌려 씀(2026-12-26 선생님 '표현을 더 다양하고 풍성하게')
HI = ['Hello! Can you help me?', 'Hi there! Are you busy?', 'Excuse me. Can I ask you something?', 'Hey! I need your help.']; TH = [('Thank you so much!', '정말 고마워!'), ("Thanks a lot! You're the best.", '정말 고마워! 네가 최고야.'), ('Perfect! You did a great job.', '딱 좋아! 정말 잘했어.'), ('Wow, that was fast! Thanks.', '와, 정말 빠르다! 고마워.')]; GV = ['Here you are.', 'Here you go.']; WE = ['Welcome to the {}!', 'Hi! Come on in.', 'Good to see you!']
for i, q in enumerate(Q): q.update(hi=HI[i % 4], th=TH[(i * 3 + 1) % 4][0], tk=TH[(i * 3 + 1) % 4][1], gv=GV[i % 2], we=WE[i % 3].format(NM[q['s']]))
assert len(Q) == 60 and all(sum(q['g'] == g for q in Q) == 15 for g in range(3, 7))
assert len(Q) == 60 and all(len(q['x']) == 2 and len(q['y']) == 2 and q['s'] in NM and q['w'] in WHO for q in Q)
es = next((a for a in sys.argv[1:]), 'esbuild'); v = subprocess.run([es, str(H / 'main.js'), '--bundle', '--minify', '--format=iife', '--charset=utf8', '--legal-comments=inline'], capture_output=True, text=True, env=dict(os.environ))
if v.returncode: sys.exit(v.stderr)
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')); ky = lambda s, t: f'e{s}:' + re.sub(r'[^가-힣A-Za-z0-9]', '', t); b64 = lambda f: base64.b64encode(f.read_bytes()).decode()
rep = dict(BRK=rd(E / 'brk.js').replace("var SEL = '", "var SEL = '.sh-panel h2,.sh-panel p:not(.tw-en),.sh-how li," + '', 1), CSS=''.join(rd(H.parent / f) for f in ('shop3d/shop.css', 'mine3d/mine.css', 'seodang3d/seodang.css', 'bread3d/bread.css', 'shop3d/look.css', 'town3d/town.css')), SOUND=s, LINES=json.dumps(L, ensure_ascii=False), VOICE=json.dumps({k: b64(HAVE[k]) for k in WANT if k in HAVE}, ensure_ascii=False), DATA=J(dict(PH=PH, PV=PV, Q=Q, WHO=WHO, SID=SID, CL=CL, NM=NM)), VIEW=v.stdout.replace('</script', '<\\/script'))
out = ROOT / 'project/town/index.html'; (out.parent / 'v').mkdir(parents=True, exist_ok=True); out.write_text(re.sub(r'\{(CSS|SOUND|LINES|VOICE|VIEW|DATA|BRK)\}', lambda m: rep[m.group(1)], rd(H / 'page.html')), encoding='utf-8'); print(out, out.stat().st_size // 1024, 'KB')
CO = [x for k, n in NM.items() for x in ((CL[k], f'Sorry, this is the {n}.'),)]; miss = []
for g in range(3, 7):
    T = list(dict.fromkeys(CO + [x for q in Q if q['g'] == g for x in ((SID[q['w']], q['e']), (CL[q['s']], q['c']), (5, q['r']), (5, q['o']), (SID[q['w']], q['hi']), (SID[q['w']], q['th']), (5, q['gv']), (CL[q['s']], q['we']))])); miss += [t for t in T if not hv(*t).exists()]
    for nm, T in ((f'{g}', T), (f'a{g}', list(dict.fromkeys((5, x[0]) for q in Q if q['g'] == g for x in q['ov'] + q['rv'])))):   # a학년 = 이렇게도 말해요(누를 때만 받음)
        if nm[0] == 'a': miss += [t for t in T if not hv(*t).exists()]
        (out.parent / f'v/{nm}.js').write_text('Object.assign(window.V3V,' + J({ky(*t): b64(hv(*t)) for t in T if hv(*t).exists()}) + ');', encoding='utf-8')
for i, g in enumerate(PH):   # 표현 모음 소리: 묶음마다 한 파일
    T = list(dict.fromkeys((PV[j % len(PV)], x) for j, s in enumerate(g[1]) for r in s[2] for e in r[1] for x in e if x)); miss += [t for t in T if not hv(*t).exists()]
    (out.parent / f'v/p{i}.js').write_text('Object.assign(window.V3V,' + J({ky(*t): b64(hv(*t)) for t in T if hv(*t).exists()}) + ');', encoding='utf-8')
print('영어 녹음 빠짐', len(miss), miss[:5])
if miss: Path(H / 'voice/miss.json').write_text(json.dumps(miss, ensure_ascii=False), encoding='utf-8')   # voice/rec.py가 읽어 녹음하고 지움
