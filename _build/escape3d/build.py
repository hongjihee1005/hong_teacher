"""수학 방탈출 3D판 만들기: 2D 원본(_build/escape)의 문제·엔진을 그대로 읽어 화면 부분만 3D로 바꿔 끼움.
방마다 rooms/<방>.py(자료·CFG) · rooms/<방>.js(3D 장면) · rooms/<방>_art.js(크게 보기 그림).
쓰는 법: python3 _build/escape3d/build.py 방[,방…|all] [esbuild 실행 파일] → project/escape/<CFG out>.html"""
import sys, json, re, base64, subprocess, os, importlib.util
from pathlib import Path
H = Path(__file__).resolve().parent; E = H.parent / 'escape'; ROOT = H.parent.parent; sys.dont_write_bytecode = True; sys.path.insert(0, str(E))
from rooms import ROOMS, ORDER
rd = lambda f: Path(f).read_text(encoding='utf-8')
sys.path.insert(0, str(H)); sys.path.insert(0, str(H / 'voice')); import more as more_, steps; import wrapko, check3d, lines, start3d, fonts3d, play3d, card3d, story3d
IDS = [f.stem for f in sorted((H / 'rooms').glob('*.py'))] if sys.argv[1] == 'all' else sys.argv[1].split(',')
if len(IDS) > 1: sys.exit(max(subprocess.run([sys.executable, __file__, i, *sys.argv[2:]]).returncode for i in IDS))
ID = IDS[0]; sp = importlib.util.spec_from_file_location('room3d', H / 'rooms' / (ID + '.py')); room3d = importlib.util.module_from_spec(sp); sp.loader.exec_module(room3d)
r, K = room3d.R, room3d.CFG; bad = [m['k'] for m in more_.load()[ID] if m['k'] not in {o['id'] for s in r['scenes'] for o in s['objs'] if o.get('lock')}]; assert not bad, ('more.txt 자물쇠 없음', ID, bad); steps.attach(ID, [o for s in r['scenes'] for o in s['objs']]); print(ID, '자물쇠·장치', check3d.check(r)[0])
def strip(o):
    o = dict(o)
    if 'lock' in o: o['lock'] = {k: v for k, v in o['lock'].items() if k != 'chk'}
    return o
keys = 'title intro outro items flow story mission dialog outro_dialog combine'.split()
data = dict(id=K['id'], idx=0 if K.get('solo') else ORDER.index(K['base']), g=K['g'], more=more_.load()[ID], pool=more_.pool(ID, more_.mates(ID)), **{k: r[k] for k in keys}, scenes=[dict(s, objs=[strip(o) for o in s['objs']]) for s in r['scenes']])
data['st'] = dict({'nm': '이름 또는 모둠', 'tm': '시간 제한', 'lk': '자물쇠', 'd': '', 'd2': ''}, **{k: (v.replace('{g}', str(K.get('gl', K['g']))) if isinstance(v, str) else v) for k, v in start3d.ST[ID].items() if k != 'f'})
s = rd(E / 'fig.js') + rd(E / 'escape.js')
def sub(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
def cut(a, z, b):
    """a로 시작해 z 바로 앞까지를 b로"""
    global s
    assert s.count(a) == 1, a[:80]; i = s.index(a); j = s.index(z, i); s = s[:i] + b + s[j:]
# 놀이 화면: SVG 방 → 3D 칸 + 누를 수 있는 표시
cut("<svg class=\"es-scene\" viewBox=\"0 0 1000 560\"", "<p class=\"es-say\"", """<div class="es-scene es-3d" role="group" aria-label="' + esc(S.nm) + '">' + S.objs.filter(function (o) { return !o.in && vis(o) }).map(function (o) {
      var c = st.shown[o.id] || first ? '' : ' es-appear'; st.shown[o.id] = 1; return '<div class="es-obj v3-pin' + c + (ok(o) && (o.lock || o.need) ? ' es-done' : '') + '" data-o="' + o.id + '" tabindex="0" role="button" aria-label="' + esc(o.nm) + '"><i></i><span>' + esc(o.nm) + '</span></div>' }).join('') + '</div>""")
sub("host.innerHTML = h; api.bar(top); timer();", "host.innerHTML = h; api.bar(top); timer(); V3.attach(host.querySelector('.es-3d'), 'play'); V3.sync(st.scene, function (id) { var o = OBJ[id]; return !!(o.lock || o.need) && ok(o) }, function (id) { return vis(OBJ[id]) }); if (!st.open) V3.home();")
# 물건 누르기: 다가간 뒤 크게 보기
sub("sfx('tap'); openObj(o.id); return }\n    if (!b)", "sfx('tap'); if (V3.wait) return; V3.wait = 1; V3.focus(o.id, function () { V3.wait = 0; if (st.t0 && !st.done && OBJ[o.id].scene === st.scene) openObj(o.id) }); return }\n    if (!b)")
sub("m.innerHTML = '' } st.open = null; draw() }", "m.innerHTML = '' } st.open = null; V3.home(); draw() }")
# 열림·이동
sub("fx('unlock', jo(o.nm, '이', '가') + ' 열렸어요!', function () { st.fresh = k;", "V3.opened(k, jo(o.nm, '이', '가') + ' 열렸어요!', true, function () { st.fresh = k;")
sub("fx('unlock', jo(it.nm, '을', '를') + ' 썼어요!', function () {", "V3.opened(k, jo(it.nm, '을', '를') + ' 썼어요!', ok(o), function () {")
sub("return fx('door', '밖으로!', win)", "return V3.travel('exit', '밖으로!', true, win)")
sub("return fx('door', SCN[to].nm, function () { st.scene = to; st.open = null; draw() })", "return V3.travel(st.open, SCN[to].nm, false, function () { st.scene = to; st.open = null; draw() })")
sub("if (b.dataset.sc) { st.scene = b.dataset.sc; st.open = null; st.sel = null; return draw() }", "if (b.dataset.sc) { var ts = b.dataset.sc; if (ts === st.scene || V3.wait) return; V3.wait = 1; sfx('door'); return V3.travel(null, SCN[ts].nm, false, function () { V3.wait = 0; st.scene = ts; st.open = null; st.sel = null; draw() }) }")
# 이야기·시작·탈출 화면
cut("host.innerHTML = '<div class=\"es-story\">", "      + '<div class=\"es-sub\"", "host.innerHTML = '<div class=\"es-story\"><div class=\"es-stg\"><div class=\"es-3d\"></div><svg class=\"es-stsv\"></svg>'\n")
sub("api.bar('');\n    IN = {", "api.bar(''); V3.attach(host.querySelector('.es-3d'), 'story');\n    IN = {")
sub("{ IN.slammed = 1; sv.classList.add('es-slammed'); sfx('slam') }", "{ IN.slammed = 1; sfx('slam'); V3.talk('nar', ''); V3.slam() } else V3.talk(ln.w, ln.t);")
sub("quiet = function () {", "quiet = function () { V3.quiet();")
cut("host.innerHTML = '<div class=\"es-start\">'", "  /* 이야기 장면:", rd(H / 'start/view.js'))
sub("""<div class="es-whead"><span class="es-wc es-wc-tori">' + CAST.full('tori', 'joy') + '</span>""", """<div class="v3-winh"><div class="es-3d"></div>""")
sub("""</p></div><span class="es-wc es-wc-momo">' + CAST.full('momo', 'joy') + '</span></div>'""", "</p></div></div>'")
# 탈출 글을 한 묶음으로(.es-wtx) — 방마다 다른 짜임에 쓰임
sub("+ (OD.length ? '<div class=\"es-wlines\">'", "+ '<div class=\"es-wtx\">' + (OD.length ? '<div class=\"es-wlines\">'")
sub("data-a=\"again\">처음부터 다시 하기</button></div>'", "data-a=\"again\">처음부터 다시 하기</button></div></div>'")
sub("api.bar(''); sfx('win'); if (!re) confetti();", "api.bar(''); V3.attach(host.querySelector('.es-3d'), 'win'); sfx('win');")
# 친구가 말할 때 3D 고개 움직임
sub("function paintBud() {", "function paintBud() { V3.say(BUD && BUD.talk ? BUD.w : null);")
# confirm() 대신 화면 안 물음
sub("if (confirm('처음부터 다시 할까요? 지금 결과 화면은 사라져요.')) reset(); return", "return ask('처음부터 다시 할까요? 지금 결과 화면은 사라져요.', function () { reset() })")
sub("if (!st.ans[o2.id] && !confirm('정답을 볼까요? 정답을 보면 힌트 3번으로 세어요.')) return;\n", "if (!st.ans[o2.id] && !b.dataset.sure) return ask('정답을 볼까요? 정답을 보면 힌트 3번으로 세어요.', function () { b.dataset.sure = 1; b.click() });\n")
sub("  /* 누르기 */\n", """  function ask(t, yes) { var d = document.createElement('div'); d.className = 'v3-ask'; d.setAttribute('role', 'dialog'); d.innerHTML = '<div><p>' + t + '</p><div class="tl-row"><button type="button" class="tl-btn tl-go">네</button><button type="button" class="tl-btn">아니요</button></div></div>'; root.appendChild(d); var B = d.querySelectorAll('button'); B[0].focus(); d.onclick = function (e) { e.stopPropagation(); if (e.target === B[0]) { d.remove(); yes() } else if (e.target === B[1] || e.target === d) d.remove() } }
  /* 누르기 */
""")
assert 'confirm(' not in s and 'CAST.full' not in s, [m.group(0) for m in re.finditer(r'.{40}(confirm\(|CAST\.full).{30}', s)]
s = re.sub(r"document\.getElementById\('esPrint'\)\.onclick", "(document.getElementById('esPrint') || {}).onclick", s)
# 2D 원본이 없는 3D 전용 방(solo): 점수판에 없으므로 결과 코드를 보이지 않음
if K.get('solo'): sub("(code ? '<div class=\"es-code\">", "(0 ? '<div class=\"es-code\">")
# 소리: 공통 출구로 모아 키우고, 목소리가 없으면 또르르 말소리
sub("g.connect(a.destination)", "g.connect(SND3.bus(a))", 2)
sub("if (AC.state === 'suspended') AC.resume(); return AC", "if (AC.state !== 'running') AC.resume(); SND3.bus(AC); return AC")
sub("snd = !snd; try", "snd = !snd; if (snd) ac(); SND3.set(snd); try")
sub("function hush() {", "function hush() { SND3.hush();")
sub("    if (spoke) IN.to2 = setTimeout(go, (len * .25 + 6) * 1000);", "    if (spoke) IN.to2 = setTimeout(go, (len * .25 + 6) * 1000); else if (snd) SND3.say(ln.w, Math.round(len * 34 / 88));")
sub("    if (!spoke) setTimeout(end,", "    if (!spoke && snd) SND3.say(who, Math.min(9, Math.round(len / 3)));\n    if (!spoke) setTimeout(end,")
sub("reset(true);\n};", "SND3.set(snd); reset(true);\n};")
sub("lim = (R.g || 3) <= 2 ? 30 : 20,", f"lim = {K.get('lim', 40)},"); sub("[0, 15, 20, 25, 30, 40].map", "[0, 20, 30, 40, 50, 60].map")
s, nu = re.subn(r"u\.lang = 'ko-KR';", "u.lang = 'ko-KR'; u.volume = SND3.tts(); u.addEventListener('start', function () { SND3.duck(1) }); ['end', 'error'].forEach(function (k) { u.addEventListener(k, function () { SND3.duck(0) }) });", s); assert nu == 2, nu
# 친구·해설 목소리: 녹음이 있으면 녹음, 없으면 기기 음성, 그것도 없으면 또르르
sub("    if (!snd || !SS || !KOV || (UREAD && SS.speaking) || (game && !fv)) return false;", "    if (!snd || (UREAD && SS && SS.speaking) || (game && !fv)) return false;\n    if (SND3.play(who, plainTxt(html), cb)) return true;\n    if (!SS || !KOV) return false;")
sub("fv = false; try { fv = localStorage.getItem(FVK) === '1' }", "fv = true; try { fv = localStorage.getItem(FVK) !== '0' }")
sub("(KOV ? fvBtn() : '')", "fvBtn()")
# 놀이 화면 메뉴: 소리 단추는 따로 묶어 '설정'으로, 연 자물쇠는 방마다 다른 그림 여러 개로, 시간은 이름과 숫자를 나눔
sub("sndBtn() + fvBtn() + '</span></span>'", "'<span class=\"es-snds\">' + sndBtn(1) + fvBtn() + '</span></span></span>'")
sub("<i class=\"es-pbar\"><i style=\"width:' + Math.round(dn[0] / Math.max(1, dn[1]) * 100) + '%\"></i></i>", "<i class=\"es-pbar\" aria-hidden=\"true\">' + new Array(dn[1] + 1).join('<i></i>').replace(/<i>/g, function (m, i) { return i / 7 < dn[0] ? '<i class=\"on\">' : m }) + '</i>")
sub("el.textContent = limit ? '남은 시간 ' + mmss(limit * 60 - s) : '걸린 시간 ' + mmss(s)", "el.innerHTML = '<small>' + (limit ? '남은 시간' : '걸린 시간') + '</small><b>' + mmss(limit ? limit * 60 - s : s) + '</b>'")
VOICE = {}
for f in sorted((H / 'voice').glob('*.mp3')): VOICE[json.loads(f.with_suffix('.json').read_text(encoding='utf-8'))[0]] = f
WANT = lines.lines(r); miss = [t for k, t in WANT.items() if k not in VOICE]; print('목소리', len(WANT) - len(miss), '빠짐', len(miss), miss[:3]); VOICE = {k: base64.b64encode(f.read_bytes()).decode() for k, f in VOICE.items() if k in WANT}
# 모양 글자 뒤의 조사·괄호가 떨어지지 않게, '힌트 1'은 따로 한 줄
sub("i + 4))) ? v : shp(v) });", r"""i + 4))) ? v : shp(v) }).replace(/([("“]*)(<svg class="es-shp"[\s\S]*?<\/svg>)([^\s<]*)/g, '<span class="es-nw">$1$2$3</span>');""")
sub("'<p>힌트 ' + (i + 1) + '. ' + frac(t)", "'<p><b class=\"v3-hn\">힌트 ' + (i + 1) + '</b>' + frac(t)")
# 자물쇠: 방마다 다른 모양·여는 방법(lock3.js, play/lock.css)
cut("""h += '<div class="es-dials">' + e.map(""", "      /* 다이얼 쓰는 법", "h += LK3.num(e);\n")
sub("▲▼를 눌러 숫자를 맞춰요</p>'", "' + LK3.help + '</p>'")
sub("'.es-dial button, .es-it, .es-x'", "'.es-dials button, .es-it, .es-x'")
sub("b.parentNode.querySelector('b').textContent = en[i]; sfx('tap'); return }", "LK3.draw(b, en); sfx('tap'); return }\n    if (b.dataset.cur != null) { LK3.pick(b); sfx('tap'); return }")
sub("""(v == null && (free || i === e.length) ? ' es-cur' : '') + '">' + (v == null""", """(v == null && (free || i === e.length) ? ' es-cur' : '') + (LK3.slot ? ' lk-s' : '') + (v == null ? '' : ' lk-f') + '">' + LK3.slot + (v == null""")
sub("""</div><div class="es-keys">'""", """</div><div class="es-keys' + (L.t === 'dir' ? ' lk-cross' : '') + '">'""")
# 설정 단추는 켜짐·꺼짐을 네모 표시로만(글은 짧게)
sub("'<span>' + (snd ? '켜짐' : '꺼짐') + '</span>'", "'<span>소리</span>'")
sub("친구 목소리 ' + (fv ? '켜짐' : '꺼짐') + '</button>'", "친구 목소리</button>'")
# 단추 줄이기: '한 칸 지우기'는 넣은 칸을 누르면 지워지게, 힌트는 '열어 보기' 옆에, 정답 보기는 설정에서 켤 때만(page.html plTch)
sub("""'<span class="es-slot' + (v == null""", """'<' + (v == null ? 'span' : 'button type="button" data-rm="' + i + '" aria-label="' + (i + 1) + '번째 칸 지우기, 지금 ' + esc(SHN[v] || DIRN[v] || v) + '"') + ' class="es-slot' + (v == null""")
sub("' lk-f') + '\">' + LK3.slot", "' lk-f') + (v != null && i === e.length - 1 ? ' lk-del' : '') + '\">' + LK3.slot")
sub("sym(L.t, v, 22)) + '</span>'", "sym(L.t, v, 22)) + (v == null ? '</span>' : '</button>')")
sub("""<button type="button" class="es-key es-del" data-a="del">한 칸 지우기</button>""", "")
sub("""data-a="try">열어 보기</button></div>""", """data-a="try">열어 보기</button>' + ((st.lh[o.id] || 0) < L.hints.length ? '<button type="button" class="tl-btn lk-hint" data-a="lhint">힌트 ' + (L.hints.length - (st.lh[o.id] || 0)) + '</button>' : '') + '</div>""")
sub("""(n < L.hints.length ? '<button type="button" class="tl-btn" data-a="lhint">힌트 보기 (' + (L.hints.length - n) + ')</button>' : '') + """, "")
sub("    if (a === 'del') { en.pop()", "    if (b.dataset.rm != null) { en.splice(+b.dataset.rm, 1); sfx('tap'); refreshLock(o2); return }\n    if (a === 'del') { en.pop()")
# 줄바꿈: 말덩이 묶기는 wrapko.py가 하므로 '마지막 낱말 붙이기'는 끔
wrapko.room(data)
sub("  function nob(root) {\n", "  function nob(root) { return;\n")
sub("function glue(t) { t = String(t);", "function glue(t) { return String(t);")
# 크게 보기: 평면 그림 대신 방 안의 3D 물건을 가까이서 비춤(core3d.js의 big). 다른 그림(지도·판)은 책상 위 종이로
sub("function fig(f) { if (!f) return ''; var w = f.w || 300, h = f.h || 200; return '<svg", """function at3(o) { return esc(JSON.stringify(o)).replace(/'/g, '&#39;') }
  function sheet3(o) { return { f: { art: o.art, w: o.w || 300, h: o.h || 200, p: o.p || {}, open: o.open } } }
  function kid3(k) { var o = OBJ[k.in]; return { id: k.id, x: k.x, y: k.y, w: k.w, h: k.h, pw: o.w, ph: o.h } }
  function cam3(o) { return !o.in ? { id: o.id } : o.art === 'scrap' ? sheet3({ art: o.art, w: o.w, h: o.h, p: o.p }) : { id: o.in, kid: kid3(o) } }
  function pic3(c) { return '<img class="es-fig v3-ph" alt="단서 그림" data-c="' + at3(c) + '">' }
  function fig(f) { return f ? pic3(sheet3(f)) : ''; var w = f.w || 300, h = f.h || 200; return '<svg""")
cut("""<svg viewBox="-20 -30 ' + (BW + 40)""", """</div>' + (kids.length ? '<p class="es-peek">""", """<div class="v3-big" role="group" aria-label="' + esc(o.nm) + ' 크게 보기" data-c="' + at3(cam3(o)) + '"><canvas width="8" height="6"></canvas>' + kids.map(function (k) { return '<div class="es-obj es-spot v3-kid' + (st.seen[k.id] ? '' : ' es-new') + '" data-o="' + k.id + '" data-k="' + at3(kid3(k)) + '" tabindex="0" role="button" aria-label="' + esc(k.nm) + '"><i></i></div>' }).join('') + '</div>""")
sub("bigArt = bf ? A[bf.art](BW, BH, bf.p || {}, bf.open) : A[o.art](o.w, o.h, o.p || {}, op);", "bigArt;")
# ?·° 뒤의 조사만 다음 줄로 넘어가지 않게 붙임
sub("    return esc(s).replace(/([^\\s<>*]*?)(", "    return esc(s).replace(/몇 (?=(?:[ckm]?m²|[ckm]?m|k?g|m?L)(?![A-Za-z]))/g, '몇\\u00a0').replace(/([?°]\\*{0,2})( ?)(?=(?:으?로|에서|에|를|을|는|은|가|이|와|과|예요|이에요)(?![가-힣]))/g, function (m, a, b) { return a + (b ? '\\u00a0' : '\\u2060') }).replace(/([^\\s<>*]*?)(")
sub("note(o.nm, '<p>' + frac(o.look) + '</p>' + fig(o.lookFig)) }", "note(o.nm, '<p>' + frac(o.look) + '</p>' + (o.lookFig && o.lookFig.art !== o.art ? fig(o.lookFig) : pic3(cam3(o)))) }")
# 3D 코드 묶기
es = sys.argv[2] if len(sys.argv) > 2 else 'esbuild'
view = subprocess.run([es, str(H / 'rooms' / (ID + '.js')), '--bundle', '--minify', '--format=iife', '--charset=utf8', '--define:__LKID__=' + json.dumps(ID), '--legal-comments=inline'], capture_output=True, text=True, env=dict(os.environ))
if view.returncode: sys.exit(view.stderr)
vjs, vfont = fonts3d.view(view.stdout, ID)
rep = {'SIGNF': json.dumps([vfont, fonts3d.chars(view.stdout, *re.findall(r'"nm": ?"([^"]*)"', json.dumps(data, ensure_ascii=False)))], ensure_ascii=False), 'VOICE': json.dumps(VOICE, ensure_ascii=False), 'CSS': fonts3d.page(rd(H.parent / 'mathtools/page.css'), ID).replace('{ACC}', r['acc']).replace('{TOOLCSS}', rd(E / 'escape.css')), 'CSS3': rd(H / 'view3d.css') + K.get('css', '') + start3d.css(ID) + play3d.css(ID) + card3d.css(ID)+ story3d.css(ID) + fonts3d.body(ID) + card3d.lock(ID), 'MD': card3d.CARD3[ID][0], 'PL': play3d.PL[ID]['l'], 'N': str(sum(1 for sc in r['scenes'] for o in sc['objs'] if o.get('lock') or o.get('need'))),
       'DATA': json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'), 'ART': rd(E / 'art.js') + ''.join(rd(E / f) for f in K.get('arts', [])) + rd(H / 'rooms' / (ID + '_art.js')), 'CAST': rd(H / 'sound3d.js') + rd(H / 'cast3d.js') + rd(H / 'brk.js') + rd(H / 'lock3.js').replace('{LK3ID}', ID), 'TOOL': s, 'VIEW': vjs.replace('</script', '<\\/script'),
       'ASSETS': json.dumps({n: base64.b64encode((H / 'assets' / (f + '.glb')).read_bytes()).decode() for n, f in [('env', K['env'])] + [(c, c) for c in K['chars']]})}
out = ROOT / 'project/escape' / (K['out'] + '.html')
pg = rd(H / 'page.html')
pg = pg.replace('&display=swap', start3d.fonts(ID) + '&display=swap', 1)
if K.get('solo'):
    for a, b in [("2D '{TITLE}'보다 어려운 판이에요. 자물쇠와", "자물쇠와"), ("처음 시간 제한은 40분", f"처음 시간 제한은 {K.get('lim', 40)}분"), (' 느린 기기에서 하거나 더 쉬운 판이 필요하면 <a href="https://hongjihee1005.github.io/hong_teacher/project/escape/{BASE}.html">2D판</a>을 쓰세요.', ''), (' <a href="https://hongjihee1005.github.io/hong_teacher/project/escape/{BASE}.html">2D판으로 하기</a>', ' 다른 기기에서 열어 주세요.')]:
        assert pg.count(a) == 1, a; pg = pg.replace(a, b)
    pg, n = re.subn(r'<li>결과 코드는 2D판과.*?</li>\n', ''.join(f'<li>{x}</li>\n' for x in K.get('notes', [])), pg); assert n == 1
for a, b in dict(TITLE=K['title'], DESC=K['desc'], G=str(K.get('gl', K['g'])), LOAD=K['load'], BASE=K['base'], BOARD=K['board']).items(): pg = pg.replace('{' + a + '}', b)
out.write_text(re.sub(r'\{([A-Z0-9]+)\}', lambda m: rep.get(m.group(1), m.group(0)), wrapko.page(pg)), encoding='utf-8'); print(out, out.stat().st_size // 1024, 'KB')
