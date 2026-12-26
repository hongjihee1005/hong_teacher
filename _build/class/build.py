#!/usr/bin/env python3
"""우리 반 교실(class/index.html)을 만듭니다: python3 _build/class/build.py"""
import pathlib,sys
H=pathlib.Path(__file__).resolve().parent; R=H.parents[1]
sys.path.insert(0,str(R/'_build/theme')); import apply_theme as T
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
(R/'class').mkdir(exist_ok=True); (R/'class'/'index.html').write_text(s,encoding='utf-8'); print('class/index.html',len(s.encode()),'bytes')
# 업무 쪽(2026-12-02): 같은 화면·같은 기록을 body.pg-work로 — 오늘의 내 업무 · 학교 업무(app.js의 renderWorkDash)
w=s.replace(T.topbar('class/index.html'),T.topbar('work/index.html'),1).replace('<body class="mix">','<body class="mix pg-work">',1)
w=w.replace('<title>우리 반 교실</title>','<title>업무 · 우리 반 교실</title>',1)
w=w.replace('<h1 id="title">우리 반 교실</h1><p class="sub" id="hello">오늘도 반가워요!</p>','<h1 id="title">업무</h1><p class="sub" id="hello">오늘의 내 업무와 학교 업무</p>',1)
w=w.replace('<div id="groups"></div>','<section id="workdash" aria-label="오늘의 업무"></section><div id="groups"></div>',1)
# 업무 도구(2026-12-11 선생님 요청: 반편성 도우미를 업무 메뉴에) — 도구를 더하면 이 줄에 링크를 더함
w=w.replace('<section id="workdash" aria-label="오늘의 업무"></section>','<section id="workdash" aria-label="오늘의 업무"></section><nav class="wk-tools" aria-label="업무 도구"><a href="class-assign/index.html"><b>🧮 반편성 도우미</b><small>새 학년 반 나누기 · 명단은 이 기기 안에서만</small></a><a href="budget/index.html"><b>💰 예산요구서 근거 찾기</b><small>작년 요구서 → 2027 지침 근거·초안 · 파일은 이 기기 안에서만</small></a><a href="disease-code/index.html"><b>🔎 법정감염병 코드 판별기</b><small>질병코드·병명으로 등급 찾기 · 이 기기 안에서만</small></a><a href="training/index.html"><b>📚 연수 이력 계산기</b><small>받은 연수 모으기 · 목표별 더 받을 연수 · 이 기기 안에서만</small></a><a href="private/index.html"><b>🔐 개인 업무방</b><small>교육과정 길잡이·창체 자료 만들기 · 비밀번호로 열기</small></a><a href="library/index.html"><b>🗂️ 개인 자료방</b><small>내가 만든 아티팩트 모음 · 비밀번호로 열기</small></a></nav><p class="wk-vid">▶ <a href="https://youtu.be/os7ehOByldM" target="_blank" rel="noopener">반편성 도우미 사용법 영상</a>(8분)</p>',1)
w=w.replace('</head>','<style>.wk-tools{display:flex;flex-wrap:wrap;gap:12px;margin:0 0 1.4rem}.wk-tools a{display:flex;flex-direction:column;gap:2px;padding:14px 18px;border-radius:14px;background:var(--card,#fff);border:1px solid rgba(43,74,124,.18);color:inherit;text-decoration:none;min-width:240px}.wk-tools a:hover{border-color:#2B4A7C}.wk-tools b{font-size:1.05em}.wk-tools small{opacity:.7}.wk-vid{margin:-.6rem 0 1.4rem;font-size:.95em}.wk-vid a{font-weight:700;color:inherit;text-decoration:underline;text-underline-offset:3px}</style></head>',1)
assert 'training/index.html' in w and 'disease-code/index.html' in w and 'class-assign/index.html' in w and 'budget/index.html' in w and 'private/index.html' in w
w=w.replace('<p>교실 화면과 학생 기기에서 함께 쓰는 우리 반 바탕화면입니다. 적은 내용은 이 기기에만 저장돼요.</p>','<p>선생님의 오늘 업무를 한눈에 보는 화면입니다. 적은 내용은 이 기기에만 저장돼요(우리 반 교실과 같은 기록).</p>',1)
assert 'pg-work' in w and 'id="workdash"' in w and 'is-on' in w
(R/'work').mkdir(exist_ok=True); (R/'work'/'index.html').write_text(w,encoding='utf-8'); print('work/index.html',len(w.encode()),'bytes')
import subprocess
for f in ('class','work'): subprocess.run([sys.executable,str(R/'_build/theme/apply_content_theme.py'),str(R/f/'index.html')],check=True)  # 메인과 같은 글꼴·단색 아이콘·색 덮개  # 메인과 같은 글꼴·단색 아이콘·색 덮개
