#!/usr/bin/env python3
"""우리 반 교실(class/index.html)을 만듭니다: python3 _build/class/build.py"""
import pathlib,sys
H=pathlib.Path(__file__).resolve().parent; R=H.parents[1]
sys.path.insert(0,str(R/'_build/theme')); import apply_theme as T
P_={'back':'M15 5l-7 7 7 7','down':'M6 9l6 6 6-6','full':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'}
I=lambda n:f'<svg class="rm-i" viewBox="0 0 24 24" aria-hidden="true"><path d="{P_[n]}"/></svg>'
s=(H/'shell.html').read_text(encoding='utf-8')
# 메뉴 쪽과 같은 틀(2026-10-29): 위 머리 막대 · 남색 제목 띠 · 남색 꼬리말 — 모양은 theme.css의 '정돈된 사이트 틀'에서 그대로 가져옴
css=(R/'_build/theme/theme.css').read_text(encoding='utf-8')
def cut(a,b): i=css.index(a); return css[i:css.index(b,i)]
site=cut('/* ───────── 정돈된 사이트 틀','/* 묶음 제목 */')+cut('/* 남색 꼬리말 */','/* ───────── 판 안의 항목')
# 꼬리말도 메뉴 쪽과 같은 한 줄(2026-12-26 선생님 요청): 제목 띠·묶음 제목 규칙은 빼고 꼬리말 규칙만
site+='\n'.join(l for l in cut('/* 남색 띠·꼬리말 높이 줄이기','/* 첫 화면 학년 고르기(2026-12-12').split('\n') if '.hj-hero' not in l and ' h2' not in l and '.hj-sen' not in l)
E='@media (max-width:860px){html:not(#hjz) body main:has(>.hjfoot)'; site+=cut('/* 꼬리말 저작권 한 줄',E)+cut(E,'\n')+'\n'
s=s.replace('/*SITECSS*/',site,1).replace('<!--HJTOP-->',T.topbar('class/index.html'),1).replace('<!--HJFB-->',T.footbrand(),1)
i=s.index('<footer class="hjfoot">'); j=s.index('</footer>',i); s=s[:j]+T.copyline('class/index.html')+s[j:]  # 저작권 한 줄(업무 쪽도 같은 깊이)
TOPJS=(R/'_build/theme/theme.js').read_text(encoding='utf-8'); TOPJS=TOPJS[TOPJS.index('(function(){/* 위 머리 막대'):]; TOPJS=TOPJS[:TOPJS.index('/* 첫 화면 학년 단추')]  # 머리 막대 + 그 안의 교사 메뉴(2026-12-02)
s=s.replace('/*TOPJS*/',TOPJS,1)
# 첫 화면 앱 아이콘: 메뉴와 같은 선 아이콘(icons.js의 P)에서 app.js의 ICN이 쓰는 것만 window.HJ_P로
import re,json
ic=(R/'_build/theme/icons.js').read_text(encoding='utf-8').split('var P={',1)[1].split('\nvar E={}',1)[0]
PP=dict(re.findall(r"(\w+):'(.*?)'(?=,\s*\w+:'|\};)",ic,re.S))
appjs=(H/'app.js').read_text(encoding='utf-8')
need=re.findall(r"\w+:'(\w+)'",appjs.split('const ICN={',1)[1].split('};',1)[0])
miss=[k for k in need if k not in PP]
if miss: sys.exit('icons.js에 없는 아이콘: '+' '.join(miss))
HJP='window.HJ_P='+json.dumps({k:PP[k] for k in sorted(set(need))},ensure_ascii=False)+';\n'
s=s.replace('/*QRLIB*/',(H/'qr.min.js').read_text(encoding='utf-8')).replace('/*APPJS*/',HJP+(R/'_build/mark3d/flat.js').read_text(encoding='utf-8')+appjs)
# 창(도구 화면) 위 막대: 교실로 돌아가기 · 도구 이름 · 다른 도구(그림판) — 두 쪽이 함께 씀
i=s.index(' <div class="wbar">'); j=s.index(' <div class="wbody"',i)
s=s[:i]+' <div class="wbar"><button class="btn" id="wx" type="button">'+I('back')+'<span>돌아가기</span></button><h2 id="wt"></h2><details class="rm-more" id="wmore"><summary>다른 도구'+I('down')+'</summary><div id="wmoreP"></div></details><span class="sp"></span><span class="wclock" id="wclk"></span><button class="btn" id="wfs" type="button" aria-label="전체 화면">'+I('full')+'</button></div>\n'+s[j:]
s=s.replace('</head>','<style id="rm-css">'+(H/'room.css').read_text(encoding='utf-8')+'</style></head>',1)
# 우리 반 교실 첫 화면(2026-12-26 재디자인): 칠판 + 교탁. 업무 쪽은 예전 뼈대(s)에서 만듦
c=s; i=c.index(T.topbar('class/index.html')); j=c.index('<div id="groups"></div>',i)
c=c[:i]+(H/'room.html').read_text(encoding='utf-8').replace('{back}',I('back')).replace('{full}',I('full'))+c[j:]
c=c.replace('</head>','<style id="rm-split">'+(H/'split.css').read_text(encoding='utf-8')+(H/'stage.css').read_text(encoding='utf-8')+'</style></head>',1)
c=c.replace('</body>','<script>/* 학생 부르기 단추의 선 그림도 뺌(2026-12-27) */(function f(n){var w=[].filter.call(document.body.children,function(e){return e.shadowRoot&&/학생 부르기/.test(e.shadowRoot.textContent)})[0],r=w&&w.shadowRoot;if(!r){if(n<40)setTimeout(f,250,n+1);return}document.body.classList.add("rm-call");var s=document.createElement("style");s.textContent=".b svg{display:none!important}.b{width:auto!important;padding:0 14px!important}.b .t{display:inline!important}";r.appendChild(s)})(0)</script></body>',1)
c=re.sub(r'<p class="hj-contact">.*?</p>','',c,count=1,flags=re.S)  # 우리 반 교실에는 이메일·유튜브 줄을 넣지 않음(2026-12-27 선생님 요청)
c=c.replace('<html lang="ko">','<html lang="ko" data-theme="light">',1)  # 색 벽과 흰 방은 밝은 색만 — 어두운 모드에서 벽의 글이 흰색이 되던 것(2026-12-29)
c=c.replace(T.footbrand(),'',1).replace('<body class="mix">','<body class="mix rm">',1)
assert 'id="rmL"' in c and 'id="wmore"' in c
(R/'class').mkdir(exist_ok=True); (R/'class'/'index.html').write_text(c,encoding='utf-8'); print('class/index.html',len(s.encode()),'bytes')
# 업무 쪽(2026-12-02): 같은 화면·같은 기록을 body.pg-work로 — 오늘의 내 업무 · 학교 업무(app.js의 renderWorkDash)
w=s.replace(T.topbar('class/index.html'),T.topbar('work/index.html'),1).replace('<body class="mix">','<body class="mix pg-work">',1)
w=w.replace('<title>우리 반 교실</title>','<title>업무 · 우리 반 교실</title>',1)
w=w.replace('<h1 id="title">우리 반 교실</h1><p class="sub" id="hello">오늘도 반가워요!</p>','<h1 id="title">업무</h1><p class="sub" id="hello">오늘의 내 업무와 학교 업무</p>',1)
w=w.replace('<div id="groups"></div>','<section id="workdash" aria-label="오늘의 업무"></section><div id="groups"></div>',1)
# 업무 도구 목록은 모든 업무 쪽이 함께 쓰는 왼쪽 틀(_build/work/shell.py, 2026-12-26) — 도구를 더하면 그 파일의 TOOLS에
sys.path.insert(0,str(R/'_build/work')); import shell as WS
w=w.replace('<section id="workdash" aria-label="오늘의 업무"></section>','<section id="workdash" aria-label="오늘의 업무"></section>'+WS.home(),1)
w=w.replace('</head>',WS.head('today')+'<style id="w-today">'+(R/'_build/work/today.css').read_text(encoding='utf-8')+'</style></head>',1)
assert 'class="w-board"' in w and 'training/index.html' in w and 'budget/index.html' in w and 'private/index.html' in w
w=w.replace('<p>교실 화면과 학생 기기에서 함께 쓰는 우리 반 바탕화면입니다. 적은 내용은 이 기기에만 저장돼요.</p>','<p>선생님의 오늘 업무를 한눈에 보는 화면입니다. 적은 내용은 이 기기에만 저장돼요(우리 반 교실과 같은 기록).</p>',1)
assert 'pg-work' in w and 'id="workdash"' in w and 'is-on' in w
(R/'work').mkdir(exist_ok=True); (R/'work'/'index.html').write_text(w,encoding='utf-8'); print('work/index.html',len(w.encode()),'bytes')
import subprocess
for f in ('class','work'): subprocess.run([sys.executable,str(R/'_build/theme/apply_content_theme.py'),str(R/f/'index.html')],check=True)  # 메인과 같은 글꼴·단색 아이콘·색 덮개  # 메인과 같은 글꼴·단색 아이콘·색 덮개
