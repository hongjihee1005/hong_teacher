"""교실 안 선생님 지킴이(2027-01-02) — python3 -B _build/keeper/build.py → lesson-tools/keeper.html + lesson-tools/keeper/*.webp + lesson-tools/font/.
words.txt 때마다의 말 / page.html·page.css·app.js 화면 / img 장면 일곱(원본 art/room.html, `node art/shoot.js <장면…>`). 공통 덮개를 입히지 않음(hj-notheme). `check`는 점검만."""
import json, sys, shutil, pathlib, re
H = pathlib.Path(__file__).resolve().parent; R = H.parent.parent; O = R / 'lesson-tools'
W = [l.split('|') for l in (H / 'words.txt').read_text('utf-8').splitlines() if l.strip() and l[0] != '#']
W = [[a, b, c, d.split('/')] for a, b, c, d in W]
for a, b, c, d in W:
    assert (H / 'img' / (a + '.webp')).exists(), '그림 없음 ' + a
    assert len(d) == len(set(d)), '같은 말 두 번 ' + b
    for t in d: assert re.search(r'(요|세요)$', t), '끝맺음을 볼 것: ' + t
V = {k: json.loads((H / f'voice-{k}.json').read_text('utf-8')) for k in 'abc'}; no = [k + ' ' + t for k in V for x in W for t in x[3] if t not in V[k]]
assert not no, '녹음 없음(rec.py로 만들 것): ' + ', '.join(no)
if 'check' in sys.argv: print('괜찮음', sum(len(x[3]) for x in W), '가지'); sys.exit()
s = (H / 'page.html').read_text('utf-8').replace('{CSS}', (H / 'page.css').read_text('utf-8')).replace('{JS}', (H / 'app.js').read_text('utf-8').replace('{WORDS}', json.dumps(W, ensure_ascii=False)).replace('{VOICE}', json.dumps(V, ensure_ascii=False, separators=(',', ':'))))
import base64
s = s.replace('{LOGO}', 'data:image/webp;base64,' + base64.b64encode((H.parent / 'logo/logo96.webp').read_bytes()).decode()).replace('../font/', 'font/').replace('../../tools/', '../tools/')
(O / 'keeper.html').write_text(s, 'utf-8'); shutil.copytree(H / 'img', O / 'keeper', dirs_exist_ok=True); [shutil.copy(H / f'voice-{k}.mp3', O / 'keeper') for k in V]; (O / 'font').mkdir(exist_ok=True)
for f in ('su-m', 'su-b', 'su-h'): shutil.copy(H.parent / 'play3d/fonts' / (f + '.woff2'), O / 'font')
print('lesson-tools/keeper.html', len(s), sum(len(x[3]) for x in W), '가지')
