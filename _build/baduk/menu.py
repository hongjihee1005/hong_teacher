#!/usr/bin/env python3
"""바둑 학습관 메뉴(special/baduk/index.html)의 '판 위 정원 여섯' — <!--bd-menu--> 사이만 바꿈(2026-12-26 재디자인).
원래 카드 묶음은 .hj-gold로 화면에서만 숨김(펼침 메뉴·개인 자료방이 읽으니 지우지 말 것). python3 -B _build/baduk/menu.py → python3 -B _build/theme/apply_theme.py special/baduk/index.html"""
import json, re, subprocess, pathlib, sys
H = pathlib.Path(__file__).resolve().parent; F = H.parents[1] / 'special/baduk/index.html'
sys.path.insert(0, str(H)); import build as BD
NODE = "global.window=globalThis;const vm=require('vm'),fs=require('fs'),run=f=>vm.runInThisContext(fs.readFileSync(f,'utf8'));run('go.js');const o=[];for(let i=1;i<7;i++){run('m'+i+'.js');o.push({r:MADANG.rank,u:MADANG.units.map(u=>u.title),l:MADANG.units.flatMap(u=>u.lessons).map(x=>[x.id,x.title])})}console.log(JSON.stringify(o))"
D = json.loads(subprocess.run(['node', '-e', NODE], cwd=H, capture_output=True, text=True, check=True).stdout)
B = 'html:not(#a):not(#b):not(#c) body main '
CSS = '''
@h2.sec-h.hj-gold{display:none!important}
@.bm{--ink:#22301F;--soft:#4E5E47;--deep:#2F5B3A;--go:#B8452B;color:var(--ink);margin:0 0 26px;padding:22px 26px 26px;border-radius:18px;background:linear-gradient(#E4F0BE,#D3E6A6)}
@.bm-go{display:flex;align-items:center;flex-wrap:wrap;gap:8px 22px}@.bm-go p{margin:0;max-width:none;font-size:18px!important;font-weight:600;color:var(--soft)}
@.bm-go a{display:inline-flex;align-items:center;min-height:56px;padding:0 24px;border-radius:12px;background:var(--go);color:#fff;font-size:20px!important;font-weight:800;text-decoration:none}@.bm-go a:hover{background:#9C3821}
@.bm ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px 28px}
@.bm li a{position:relative;display:block;text-align:center;color:inherit;text-decoration:none;padding:0 0 14px}
@.bm li img{display:block;width:min(100%,290px);height:auto!important;aspect-ratio:900/840;object-fit:cover;object-position:50% 50%;margin:0 auto;transition:transform .25s}@.bm li a:hover img{transform:translateY(-8px)}
@.bm li b{display:block;font-size:16px!important;font-weight:700;color:var(--deep)}@.bm li strong{display:block;font-size:24px!important;font-weight:800;line-height:1.25;letter-spacing:-.03em}@.bm li a:hover strong{text-decoration:underline;text-underline-offset:5px}
@.bm li span{display:block;margin-top:4px;font-size:16px!important;line-height:1.45;color:var(--soft);font-weight:600}
@.bm li em{display:block;margin-top:4px;font-style:normal;font-size:15.5px!important;font-weight:700;color:var(--deep)}
@.bm-x{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px 24px;margin-top:18px;padding-top:18px;border-top:2px solid rgba(47,91,58,.22)}
@.bm-x a{display:flex;align-items:center;gap:14px;color:inherit;text-decoration:none;min-height:84px}@.bm-x img{width:112px;height:auto!important;flex:none}@.bm-x b{display:block;font-size:19px!important;font-weight:800;line-height:1.3}@.bm-x small{display:block;font-size:15.5px!important;font-weight:600;color:var(--soft);line-height:1.4}@.bm-x a:hover b{text-decoration:underline;text-underline-offset:4px}
@media (min-width:1500px){@.bm ol{grid-template-columns:repeat(6,minmax(0,1fr));gap:4px 14px}@.bm li strong{font-size:21px!important}}
@media (max-width:760px){@.bm{padding:16px 14px 18px}@.bm ol{grid-template-columns:1fr 1fr;gap:4px 10px}@.bm li strong{font-size:19px!important}@.bm li span{display:none}@.bm-go a{width:100%;justify-content:center}@.bm-x img{width:88px}}
@media (prefers-reduced-motion:reduce){@.bm li img{transition:none}}
'''.replace('@media', '\0').replace('@', B).replace('\0', '@media')
CSS = re.sub(r'\}(html:not)', r'}\n\1', CSS)
li = ''.join(f'<li><a href="m{i + 1}.html" data-m="{i}"><img src="img/g{i + 1}.webp" alt="" width="900" height="860"><b>{i + 1}마당</b><strong>{BD.MADANG[i][2].split(" · ")[1]}</strong><span>{", ".join(u for u in m["u"] if u != BD.MADANG[i][2])}</span><em>{len(m["l"])}걸음</em></a></li>' for i, m in enumerate(D))
X = [('../../break/board/baduk.html', 'play', '바둑 두기', '친구와 둘이, 인공지능과 10단계', ''), ('plan.html', 'plan', '수업 계획', '40분 수업 열다섯 번', 1), ('print.html', 'print', '종이 바둑판', '판과 오려 쓰는 돌 인쇄', 1), ('league.html', 'league', '반 대회 점수판', '리그전, 토너먼트', 1)]
x = ''.join(f'<a href="{u}"{" class=hj-tonly" if t else ""}><img src="img/{p}.webp" alt=""><span><b>{n}</b><small>{d}</small></span></a>' for u, p, n, d, t in X)
JS = '''<script>(function(){var M=%s,D={},d,nx=null,any=0;try{D=JSON.parse(localStorage.getItem('hj-baduk-v1')||'{}')||{}}catch(e){}d=D.l||{};
M.forEach(function(L,i){var n=L.filter(function(x){return d[x[0]]}).length,e=document.querySelector('.bm [data-m="'+i+'"] em');any+=n;if(D.pass&&D.pass['m'+(i+1)])e.textContent='확인 시험 통과';else if(n)e.textContent=L.length+'걸음 가운데 '+n+'걸음 마침';if(!nx)L.some(function(x,k){if(!d[x[0]]){nx=[i+1,k+1,x[1]];return true}})});
var g=document.getElementById('bmGo');if(nx&&any){g.href='m'+nx[0]+'.html#l'+nx[1];g.textContent=nx[0]+'마당 '+nx[1]+'걸음 '+nx[2]+' 이어서 배우기'}})()</script>''' % json.dumps([m['l'] for m in D], ensure_ascii=False, separators=(',', ':'))
blk = f'<!--bd-menu--><style>{CSS}</style><section class="bm"><div class="bm-go"><a id="bmGo" href="m1.html#l1">1마당 1걸음부터 배우기</a><p>마당을 마칠 때마다 새싹이 자라 숲이 돼요.</p></div><ol>{li}</ol><div class="bm-x">{x}</div></section>{JS}<!--/bd-menu-->\n'
s = o = F.read_text(encoding='utf-8'); s = re.sub(r'<!--bd-menu-->.*?<!--/bd-menu-->\n', '', s, flags=re.S)
s = re.sub(r'<div class="grid g3 three((?: hj-tonly)?)(?: hj-gold)?">', r'<div class="grid g3 three\1 hj-gold">', s); s = re.sub(r'<h2 class="sec-h((?: hj-tonly)?)(?: hj-gold)?"(?: hidden)?>', r'<h2 class="sec-h\1 hj-gold">', s)
i = s.index('<h2 class="sec-h hj-gold">'); s = s[:i] + blk + s[i:]
if s != o: F.write_text(s, encoding='utf-8')
print('바둑 메뉴', '바뀜' if s != o else '그대로')
