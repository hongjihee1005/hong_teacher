#!/usr/bin/env python3
"""1·2학년 수학 단원 화면 만들기(2026-12-27). python3 -B _build/g1math/build.py [check] [단원 u1 …] → grade1/math/sem1/u1-nine.html, 그 뒤 logo.py
내용 u<단원>.js · 화면 app.js·app.css · 물건 그림 art3d/(shoot.js → pack.py) · 목소리 say.py. 공통 덮개를 입히지 않는 자체 화면(hj-notheme)."""
import re, sys, json, hashlib, subprocess, pathlib, importlib.util as U
H = pathlib.Path(__file__).resolve().parent; ROOT = H.parents[1]; rd = lambda p: (H / p).read_text(encoding='utf-8')
sp = U.spec_from_file_location('bk_kit', ROOT / '_build/break/kit.py'); kit = U.module_from_spec(sp); sp.loader.exec_module(kit)
UN = [('u1', 'sem1', 'u1-nine', '9까지의 수'), ('u2', 'sem1', 'u2-shape', '여러 가지 모양'), ('u3', 'sem1', 'u3-addsub', '덧셈과 뺄셈'), ('u4', 'sem1', 'u4-compare', '비교하기'), ('u5', 'sem1', 'u5-fifty', '50까지의 수'), ('v1', 'sem2', 'u1-hundred', '100까지의 수'), ('v2', 'sem2', 'u2-ten', '덧셈과 뺄셈(1)'), ('v3', 'sem2', 'u3-shape', '모양과 시각'), ('v4', 'sem2', 'u4-over', '덧셈과 뺄셈(2)'), ('v5', 'sem2', 'u5-pattern', '규칙 찾기'), ('v6', 'sem2', 'u6-two', '덧셈과 뺄셈(3)'),
      ('p1', 'g2sem1', 'u1-three', '세 자리 수'), ('p2', 'g2sem1', 'u2-figure', '여러 가지 도형'), ('p3', 'g2sem1', 'u3-carry', '덧셈과 뺄셈'), ('p4', 'g2sem1', 'u4-length', '길이 재기'), ('p5', 'g2sem1', 'u5-sort', '분류하기'), ('p6', 'g2sem1', 'u6-times', '곱셈'),
      ('q1', 'g2sem2', 'u1-thousand', '네 자리 수'), ('q2', 'g2sem2', 'u2-gugu', '곱셈구구'), ('q3', 'g2sem2', 'u3-meter', '길이 재기'), ('q4', 'g2sem2', 'u4-time', '시각과 시간'), ('q5', 'g2sem2', 'u5-graph', '표와 그래프'), ('q6', 'g2sem2', 'u6-rule', '규칙 찾기')]
kit.P.update(snd='<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>', mut='<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>')
def main():
    O = [a for a in sys.argv[1:] if a != 'check']
    for u, sem, slug, name in UN:
        if O and u not in O: continue
        L = json.loads(subprocess.run(['node', str(H / 'voice.js'), u], capture_output=True, text=True, check=True).stdout)
        V = {t: hashlib.md5(t.encode()).hexdigest()[:10] for t in L}; miss = [t for t, h in V.items() if not (ROOT / f'grade1/math/voice/{h}.mp3').exists()]
        if miss: print(f'[알림] 녹음이 없는 말 {len(miss)}: {miss[:5]}')
        if 'check' in sys.argv: continue
        g = 2 if sem[0] == 'g' else 1; sem = sem[-4:]; T2 = sem == 'sem2' or g > 1; sn = sem[3]; out = ROOT / f'grade{g}/math/{sem}/{slug}.html'; old = out.read_text(encoding='utf-8') if out.exists() else ''; out.parent.mkdir(parents=True, exist_ok=True); i = kit.ic
        C = re.search(r"c: \['(#\w+)', '(#\w+)', '(#\w+)'\]", rd(u + '.js')).groups()
        body = (f'<header class="top"><a href="index.html" id="bk">{i("back")}<span id="hm"></span><span id="up">{g}학년 수학</span></a><span id="nm"></span><span id="pg"></span><button type="button" id="mu" aria-label="목소리 켜고 끄기"><span class="so">{i("snd")}</span><span class="sx">{i("mut")}</span></button><button type="button" id="fu" aria-label="전체 화면">{i("full")}</button></header>'
                f'<section class="home"><h1><small>{g}학년 {sn}학기 수학 {u[1]}단원</small>{name}</h1><ol id="ls"></ol></section>'
                f'<main><div class="qr"><button type="button" id="sp" aria-label="다시 듣기">{i("snd")}</button><h2 id="q" aria-live="polite"></h2></div><div id="box"><div id="st"></div></div><button type="button" id="nx" hidden><span>이어서</span>{i("next")}</button></main>')
        js = f'var VO={json.dumps(V, ensure_ascii=False, separators=(",", ":"))},PIC={rd("pic.json").strip()};\n{rd("words.js")}{rd("words2.js") if T2 else ""}{rd("words3.js") if g > 1 else ""}{rd("words4.js") if u[0] == "q" else ""}\n{rd(u + ".js")}\n{rd("app.js").replace("/*@ACTS@*/", rd("acts.js") + (rd("acts2.js") if T2 else "") + (rd("acts3.js") if g > 1 else "") + (rd("acts4.js") if u[0] == "q" else ""))}'.replace("$('nx').firstChild", "$('nx').firstElementChild")
        if g > 1: js = js.replace('../img/', '../../../grade1/math/img/').replace('../voice/', '../../../grade1/math/voice/').replace('hj-g1math-v1', 'hj-g2math-v1')   # 그림과 녹음은 1학년 것과 한 폴더
        f = kit.font(body + js + kit.FOOT, old)
        s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{name} · {g}학년 {sn}학기 수학 · 초등교사 홍지희</title>\n<meta name="description" content="{g}학년 {sn}학기 수학 {u[1]}단원 {name}: 물건을 눌러 보고 목소리를 들으며 배우는 수업.">\n<meta name="hj-notheme" content="1">\n'
             f'<style>{f}\n{rd("app.css")}{rd("app3.css") if g > 1 else ""}{rd("app4.css") if u[0] == "q" else ""}</style></head><body data-v="home" style="--c1:{C[0]};--c2:{C[1]};--c3:{C[2]}">\n{body}\n{kit.FOOT}\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
        if kit.bare(old) != s: out.write_text(s, encoding='utf-8'); print('만듦', out.relative_to(ROOT), len(s) // 1024, 'KB')
if __name__ == '__main__': main()
