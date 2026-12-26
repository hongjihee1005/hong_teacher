#!/usr/bin/env python3
"""루빅스 큐브 학습관 메뉴(special/cube/index.html)의 그림판 — <!--cb-menu--> 사이만 바꿈(2026-12-26 재디자인).
원래 카드 두 묶음은 .hj-gold로 화면에서만 숨김(펼침 메뉴·개인 자료방이 읽으니 지우지 말 것). python3 _build/cube/menu.py → python3 _build/theme/apply_theme.py special/cube/index.html"""
import json, re, subprocess, pathlib
H = pathlib.Path(__file__).resolve().parent; F = H.parents[1] / 'special/cube/index.html'
NODE = """global.window=globalThis;const fs=require('fs'),vm=require('vm');['cube.js','solver.js','view.js','lessons.js'].forEach(f=>vm.runInThisContext(fs.readFileSync(f,'utf8')));const V=CVIEW;
console.log(JSON.stringify({m:CB_COURSE.MAD.map((m,i)=>({id:m.id,t:m.title.replace(/^\\d마당 · /,''),svg:V.lesson(['l10','l12','l18'][i]),l:m.lessons.map(l=>[l.id,l.no,l.title.replace(/ · /g,', ').replace(' → ',', '),V.lesson(l.id)])}))}))"""
R = subprocess.run(['node', '-e', NODE], cwd=H, capture_output=True, text=True); D = json.loads(R.stdout or R.stderr)
B = 'html:not(#a):not(#b):not(#c) body main '
WHAT = {'m1': '섞인 큐브를 혼자 맞춰요', 'm2': '혼자 맞출 수 있으면 기록을 줄여요', 'm3': '2×2, 무늬, 모자이크, 우리 반 대회'}
TOOL = [('helper.html', '큐브 도우미', '막혔을 때 다음 할 일 찾기'), ('timer.html', '타이머', '기록 재기, 그래프, 우리 반 대회'), ('cards.html', '공식 카드와 활동지', 'A4로 여섯 가지 인쇄'), ('mosaic.html', '큐브 모자이크', '큐브 여러 개로 그림 만들기')]
CSS = f'''
{B}h2.sec-h.hj-gold,{B}h2.hj-gold{{display:none!important}}
{B}.cu{{--go:#FFD02E;margin:0 0 26px;padding:28px 34px 12px;border-radius:14px;background:#1D2128;color:#F3F5F8}}
{B}.cu-go{{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px 24px;margin:0 0 6px}}{B}.cu-go p{{margin:0;max-width:none;font-size:18px;color:#B3BBC8}}
{B}.cu-go a{{display:inline-flex;align-items:center;min-height:56px;padding:0 24px;border-radius:10px;background:var(--go);color:#17130A;font-size:20px;font-weight:800;text-decoration:none}}{B}.cu-go a:hover{{background:#FFDF6B}}
{B}.cu-r{{display:grid;grid-template-columns:230px minmax(0,1fr);gap:0 26px;align-items:end;padding:18px 0 22px;border-bottom:6px solid #0E1014;box-shadow:0 2px 0 #4B5463}}
{B}.cu-t{{align-self:center;color:inherit;text-decoration:none}}{B}.cu-t b{{display:block;font-size:16px;font-weight:700;color:var(--go)}}{B}.cu-t strong{{display:block;font-size:26px;font-weight:800;line-height:1.25;letter-spacing:-.02em}}{B}.cu-t span{{display:block;margin-top:6px;font-size:15px;line-height:1.45;color:#B3BBC8}}{B}.cu-t:hover strong{{text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:2px}}
{B}.cu-l{{display:grid;grid-template-columns:repeat(11,minmax(0,1fr));gap:4px;list-style:none;margin:0;padding:0}}
{B}.cu-l a{{position:relative;display:block;padding:4px 2px 0;border-radius:8px;color:#B3BBC8;font-size:16px;font-weight:700;text-align:center;text-decoration:none}}{B}.cu-l svg{{display:block;width:100%;max-width:92px;margin:0 auto 2px;transition:transform .2s}}{B}.cu-l a:hover,{B}.cu-l a:focus-visible{{color:#fff;z-index:2}}{B}.cu-l a:hover svg{{transform:translateY(-5px)}}
{B}.cu-l .cu-now{{color:var(--go)}}{B}.cu-l .cu-d::after{{content:"";position:absolute;left:30%;right:30%;bottom:-6px;height:4px;background:var(--go)}}
{B}.cu-l a>span{{position:absolute;z-index:3;left:50%;bottom:calc(100% + 2px);transform:translateX(-50%);display:none;padding:5px 11px;border-radius:7px;background:#fff;color:#14171C;font-size:15px;white-space:nowrap}}{B}.cu-l a:hover>span,{B}.cu-l a:focus-visible>span{{display:block}}{B}.cu-l li:nth-child(n+9) a>span{{left:auto;right:0;transform:none}}
{B}.cu-u{{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 26px;padding:14px 0 8px}}{B}.cu-u a{{display:block;padding:10px 0;color:inherit;text-decoration:none}}{B}.cu-u b{{display:block;font-size:19px;font-weight:800}}{B}.cu-u span{{font-size:15px;color:#B3BBC8}}{B}.cu-u a:hover b{{color:var(--go)}}
@media (max-width:1000px){{{B}.cu-r{{grid-template-columns:1fr;gap:12px}}{B}.cu-t span{{display:none}}{B}.cu-l{{grid-template-columns:repeat(6,minmax(0,1fr));gap:8px 4px}}{B}.cu-u{{grid-template-columns:1fr 1fr}}}}
@media (max-width:600px){{{B}.cu{{margin-inline:-6px;padding:18px 14px 6px}}{B}.cu-go a{{width:100%;justify-content:center;font-size:18px}}{B}.cu-l{{grid-template-columns:repeat(4,minmax(0,1fr))}}{B}.cu-l a>span{{display:none!important}}{B}.cu-u span{{display:none}}{B}.cu-u b{{font-size:17px}}}}'''
rows = ''.join(f'''<div class="cu-r"><a class="cu-t" href="{m['id']}.html"><b>{i + 1}마당</b><strong>{m['t']}</strong><span>{WHAT[m['id']]}</span></a><ol class="cu-l">''' + ''.join(f'''<li><a href="{m['id']}.html#{k}" data-k="{k}" aria-label="{n}차시 {t}">{v}{n}<span>{t}</span></a></li>''' for k, n, t, v in m['l']) + '</ol></div>' for i, m in enumerate(D['m']))
JS = '''<script>(function(){var d={},A=[].slice.call(document.querySelectorAll('.cu-l a')),n=0,x=null;try{d=JSON.parse(localStorage.getItem('hj-cube-v1')||'{}').l||{}}catch(e){}
A.forEach(function(a){if(d[a.dataset.k]){n++;a.classList.add('cu-d')}else if(!x)x=a});if(n&&x){x.classList.add('cu-now');var g=document.getElementById('cuGo');g.href=x.getAttribute('href');g.textContent=x.getAttribute('aria-label')+' 이어서 하기'}})()</script>'''
tools = ''.join(f'<a href="{h}"><b>{t}</b><span>{d}</span></a>' for h, t, d in TOOL)
blk = f'''<!--cb-menu--><style>{CSS}</style><section class="cu"><div class="cu-go"><p>큐브가 조금씩 맞춰지는 차례대로 배워요. 큐브를 누르면 그 차시가 열려요.</p><a id="cuGo" href="m1.html#l1">1차시부터 시작하기</a></div>{rows}<div class="cu-u">{tools}</div></section>{JS}<!--/cb-menu-->\n'''
s = o = F.read_text(encoding='utf-8'); s = re.sub(r'<!--cb-menu-->.*?<!--/cb-menu-->\n', '', s, flags=re.S)
s = re.sub(r'<div class="grid g3( three)?(?: hj-gold)?">', lambda m: f'<div class="grid g3{m[1] or ""} hj-gold">', s); s = re.sub(r'<h2(?: class="hj-gold")?>함께 쓰는 도구', '<h2 class="hj-gold">함께 쓰는 도구', s)
i = s.index('<div class="grid g3 three hj-gold">'); s = s[:i] + blk + s[i:]
if s != o: F.write_text(s, encoding='utf-8')
print('큐브 메뉴', '바뀜' if s != o else '그대로')
