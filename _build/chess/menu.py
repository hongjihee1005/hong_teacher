#!/usr/bin/env python3
"""체스 학습관 메뉴(special/chess/index.html)의 '말 여섯' 그림판 — <!--cs-menu--> 사이만 바꿈(2026-12-26 재디자인).
원래 카드 두 묶음은 .hj-gold로 화면에서만 숨김(펼침 메뉴·개인 자료방이 읽으니 지우지 말 것). python3 _build/chess/menu.py → python3 _build/theme/apply_theme.py special/chess/index.html"""
import json, re, subprocess, pathlib
H = pathlib.Path(__file__).resolve().parent; F = H.parents[1] / 'special/chess/index.html'
NODE = """global.window=globalThis;const fs=require('fs'),vm=require('vm'),run=f=>vm.runInThisContext(fs.readFileSync(f,'utf8'));['rules.js','pieces.js','ai.js','m5_data.js'].forEach(run);globalThis.CSR={int:n=>0,pick:a=>a[0],shuffle:a=>a};
const o=[];for(let i=1;i<7;i++){run('m'+i+'.js');const M=MADANG,L=M.units.flatMap(u=>u.lessons);o.push({no:i,t:M.title,rank:M.rank,svg:PIECES.svg(M.rankPc),u:M.units.map(u=>u.title),l:L.map(x=>[x.id,x.title])})}console.log(JSON.stringify({m:o,css:PIECES.CSS}))"""
import sys; sys.path.insert(0, str(H)); import build as BD
D = json.loads(subprocess.run(['node', '-e', NODE], cwd=H, capture_output=True, text=True, check=True).stdout)
B = 'html:not(#a):not(#b):not(#c) body main '
CSS = D['css'] + f'''
{B}h2.sec-h.hj-gold{{display:none!important}}
{B}.cm{{--e:#4F7A38;--a:#F1F0D8;--b:#A6C78B;--t:#17261D;--go:#D54F35;margin:0 0 26px}}
{B}.cm-go{{display:flex;align-items:center;flex-wrap:wrap;gap:8px 20px;margin:0 0 18px}}{B}.cm-go p{{margin:0;font-size:18px;color:var(--c-ink2,var(--c-ink,#3a4252));max-width:none}}
{B}.cm-go a{{display:inline-flex;align-items:center;min-height:56px;padding:0 24px;border-radius:12px;background:var(--go);color:#fff;font-size:20px;font-weight:800;text-decoration:none}}{B}.cm-go a:hover{{background:#BC4129}}
{B}.cm ol{{list-style:none;margin:0;padding:5px;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));background:var(--e);border-radius:14px;overflow:hidden}}
{B}.cm li{{display:flex;flex-direction:column;background:var(--a);color:var(--t)}}{B}.cm li:nth-child(even){{background:var(--b)}}
{B}.cm-m{{position:relative;flex:1;display:flex;flex-direction:column;padding:16px 18px 14px;color:inherit;text-decoration:none}}{B}.cm-m:hover{{box-shadow:inset 0 0 0 4px var(--e)}}
{B}.cm-m b{{font-size:17px;font-weight:700}}{B}.cm-m svg{{display:block;width:min(100%,176px);margin:2px auto 8px}}
{B}.cm-m strong{{font-size:22px;font-weight:800;line-height:1.25;letter-spacing:-.02em}}{B}.cm-m span{{margin-top:6px;font-size:15px;line-height:1.5}}
{B}.cm-m em{{margin-top:auto;padding-top:12px;font-style:normal;font-size:15px;font-weight:700}}{B}.cm-m i{{display:block;height:6px;margin-top:5px;background:color-mix(in srgb,var(--t) 18%,transparent)}}{B}.cm-m i::before{{content:"";display:block;height:100%;width:var(--p,0%);background:var(--t)}}
{B}.cm-c{{display:flex;align-items:center;min-height:50px;padding:0 18px;border-top:1px solid color-mix(in srgb,var(--t) 22%,transparent);color:inherit;font-size:16px;font-weight:700;text-decoration:none}}{B}.cm-c:hover{{text-decoration:underline;text-underline-offset:4px}}
@media (max-width:1100px){{{B}.cm ol{{grid-template-columns:repeat(3,minmax(0,1fr))}}{B}.cm li:nth-child(n){{background:var(--a)}}{B}.cm li:nth-child(even){{background:var(--b)}}{B}.cm-m svg{{width:120px}}}}
@media (max-width:600px){{{B}.cm ol{{grid-template-columns:1fr 1fr}}{B}.cm li:nth-child(n){{background:var(--a)}}{B}.cm li:nth-child(4n+2),{B}.cm li:nth-child(4n+3){{background:var(--b)}}{B}.cm-m{{padding:12px}}{B}.cm-m svg{{width:92px}}{B}.cm-m strong{{font-size:19px}}{B}.cm-m span{{display:none}}{B}.cm-c{{padding:0 12px;font-size:15px}}{B}.cm-go a{{width:100%;justify-content:center;font-size:18px}}}}'''
li = ''.join(f'''<li><a class="cm-m" href="m{m['no']}.html" data-m="{m['no'] - 1}"><b>{m['no']}마당</b><svg viewBox="0 0 100 100" aria-hidden="true">{m['svg']}</svg><strong>{BD.MADANG[m['no'] - 1][2].split(' · ')[1]}</strong><span>{', '.join(m['u'])}</span><em>{len(m['l'])}차시</em><i></i></a><a class="cm-c" href="class/m{m['no']}.html" aria-label="{m['no']}마당 전자칠판 수업 판">칠판 수업 판</a></li>''' for m in D['m'])
JS = '''<script>(function(){var M=%s,d={},nx=null,any=0;try{d=JSON.parse(localStorage.getItem('hj-chess-v1')||'{}').l||{}}catch(e){}
M.forEach(function(L,i){var n=L.filter(function(x){return d[x[0]]}).length,a=document.querySelector('.cm-m[data-m="'+i+'"]');any+=n;if(n){a.querySelector('em').textContent=L.length+'차시 가운데 '+n+'차시 마침';a.style.setProperty('--p',n/L.length*100+'%%')}if(!nx)L.some(function(x,k){if(!d[x[0]]){nx=[i+1,k+1,x[1]];return true}})});
var g=document.getElementById('cmGo');if(nx&&any){g.href='m'+nx[0]+'.html#l'+nx[1];g.textContent=nx[0]+'마당 '+nx[1]+'차시 '+nx[2]+' 이어서 배우기'}})()</script>''' % json.dumps([m['l'] for m in D['m']], ensure_ascii=False, separators=(',', ':'))
blk = f'''<!--cs-menu--><style>{CSS}</style><section class="cm"><div class="cm-go"><a id="cmGo" href="m1.html#l1">1마당 1차시부터 배우기</a><p>마당마다 확인 시험을 통과하면 그 말의 등급을 받아요.</p></div><ol>{li}</ol></section>{JS}<!--/cs-menu-->\n'''
s = o = F.read_text(encoding='utf-8'); s = re.sub(r'<!--cs-menu-->.*?<!--/cs-menu-->\n', '', s, flags=re.S)
s = re.sub(r'<div class="grid g3 three(?: hj-gold)?">', '<div class="grid g3 three hj-gold">', s); s = re.sub(r'<h2 class="sec-h(?: hj-gold)?"(?: hidden)?>', '<h2 class="sec-h hj-gold">', s)
i = s.index('<div class="grid g3 three hj-gold">'); s = s[:i] + blk + s[i:]
if s != o: F.write_text(s, encoding='utf-8')
print('체스 메뉴', '바뀜' if s != o else '그대로')
