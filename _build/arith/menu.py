#!/usr/bin/env python3
"""기초연산 메뉴(common/arith/index.html)의 단계 지도 — 2026-12-26 재디자인: 영역 아홉 × 학년 여섯 표에 125단계의 번호를 모두 놓음.

    python3 _build/arith/menu.py && python3 _build/theme/apply_theme.py common/arith/index.html

번호를 누르면 바로 그 단계 연습이 열리고, 연습한 단계는 초록(hj-arith-v1). 영역 이름은 그 영역의 단계 목록으로, 학년 이름은 그 학년 단계만 모은 쪽으로.
단계는 skills.js에서 읽음. 원래 카드는 .hj-gold로 숨겨 둠(지우지 말 것). <!--ar-map--> 사이는 직접 고치지 말 것."""
import json, pathlib, re, subprocess
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; OUT = ROOT / 'common/arith/index.html'
Q = 'html:not(#a):not(#b):not(#c) body main '
CSS = f'''
{Q}h2.hj-gold{{display:none!important}}
{Q}.am{{margin:0 0 20px;color:#17213A;font-size:17px}}
{Q}.am table{{width:100%;border-collapse:collapse;table-layout:fixed;border:0;background:none}}{Q}.am :is(th,td){{padding:0;border:0;border-bottom:1px solid #CBD3DD;background:none;text-align:left;vertical-align:middle}}
{Q}.am col:first-child{{width:8.6em}}{Q}.am col.g1{{width:13.5%}}{Q}.am col.g2{{width:15.5%}}{Q}.am col.g3{{width:20%}}{Q}.am col.g4{{width:11.5%}}{Q}.am col.g5{{width:15.5%}}
{Q}.am thead th{{padding:0 4px 8px;border-bottom:2px solid #17213A}}
{Q}.am a{{color:inherit;text-decoration:none}}{Q}.am thead a{{font-size:18px;font-weight:750;letter-spacing:-.03em}}{Q}.am :is(thead,tbody th) a:hover{{text-decoration:underline;text-underline-offset:5px}}
{Q}.am tbody th a{{display:block;padding:7px 0;font-size:18.5px;font-weight:800;letter-spacing:-.04em;color:var(--c)}}
{Q}.am td>div{{display:flex;flex-wrap:wrap;padding:2px 0}}
{Q}.am td a{{display:grid;place-items:center;min-width:24px;height:36px;border-radius:7px;font-size:17px;font-weight:650;font-variant-numeric:tabular-nums}}{Q}.am td a:is(:hover,:focus-visible){{background:var(--c);color:#fff}}{Q}.am td a.ok{{color:#13784A;font-weight:850;box-shadow:inset 0 -3px 0 #2FA36B}}{Q}.am td a.ok:hover{{color:#fff}}
{Q}.am-b{{display:flex;align-items:center;gap:0 34px;min-height:64px;padding:12px 0 0;font-size:17px}}{Q}.am-b p{{flex:1;margin:0;min-width:0;color:#46536A}}{Q}.am-b p b{{color:#17213A;font-weight:800}}
{Q}.am-b>a{{padding:13px 24px;border-radius:12px;background:#B4530B;color:#fff;font-size:18px;font-weight:800;white-space:nowrap}}{Q}.am-b>a:hover{{background:#944306}}
@media (max-width:900px){{{Q}.am table,{Q}.am tbody,{Q}.am tr,{Q}.am td,{Q}.am tbody th{{display:block;width:auto}}{Q}.am thead tr{{display:flex;flex-wrap:wrap;gap:0 18px}}{Q}.am thead th{{border:0}}{Q}.am tbody tr{{border-bottom:1px solid #CBD3DD;padding:4px 0 8px}}{Q}.am :is(tbody th,td){{border:0}}{Q}.am tbody th a{{padding:6px 0 2px}}{Q}.am td:empty{{display:none}}{Q}.am td>div{{padding:0}}{Q}.am td>div::before{{content:attr(data-g);flex:none;width:3.4em;align-self:center;color:#46536A;font-size:15.5px}}{Q}.am-b{{flex-direction:column;align-items:stretch;gap:12px;text-align:center}}}}
'''
JS = '''(function(){var s={};try{s=(JSON.parse(localStorage.getItem('hj-arith-v1')||'null')||{}).s||{}}catch(e){}var p=document.getElementById('amT'),t0=p.innerHTML,n=0;
document.querySelectorAll('.am td a').forEach(function(a){if(s[a.dataset.i]){a.classList.add('ok');n++}var f=function(){p.innerHTML='<b></b> ';p.firstChild.textContent=a.dataset.n;p.appendChild(document.createTextNode(a.dataset.d))},o=function(){p.innerHTML=t0};a.onmouseenter=a.onfocus=f;a.onmouseleave=a.onblur=o});
if(n){t0='<b>'+n+'단계</b> 연습했어요. 초록 번호가 연습한 단계예요.';p.innerHTML=t0}})();'''
E = lambda t: t.replace('&', '&amp;').replace('"', '&quot;').replace('<', '&lt;')
def main():
    d = json.loads(subprocess.run(['node', '-e', f"const A=require({json.dumps(str(HERE / 'skills.js'))});console.log(JSON.stringify([A.AREAS,A.S.map(s=>[s.id,s.ar,s.g,s.nm,s.de||''])]))"], capture_output=True, text=True, check=True).stdout)
    s = old = OUT.read_text(encoding='utf-8'); s = re.sub(r'<!--ar-map-->.*?<!--/ar-map-->\n?', '', s, flags=re.S)
    i = s.index('<!--/hj-hero-->') + len('<!--/hj-hero-->'); j = s.index('</main>', i); g = s[i:j]
    g = re.sub(r'<h2(?: class="[^"]*")?>', '<h2 class="hj-gold">', g); g = re.sub(r'<div class="grid(?! hj-gold)', '<div class="grid hj-gold', g)
    rows = ''
    for a in d[0]:
        L = [x for x in d[1] if x[1] == a['id']]; rows += f'<tr style="--c:{ {"#E0567A": "#C2355B", "#D9731A": "#B4530B", "#3E9A3E": "#2D7A2D"}.get(a["acc"], a["acc"]) }"><th scope="row"><a href="{a["file"]}">{"단위, 도형, 자료" if a["id"] == "more" else a["name"]}</a></th>'
        for k in range(1, 7):
            c = ''.join(f'<a href="{a["file"]}#{x[0]}" data-i="{x[0]}" data-n="{E(x[3])}" data-d="{E(x[4])}" aria-label="{a["name"]} {n}단계 {E(x[3])}">{n}</a>' for n, x in enumerate(L, 1) if x[2] == k)
            rows += f'<td>{f"<div data-g={chr(34)}{k}학년{chr(34)}>{c}</div>" if c else ""}</td>'
        rows += '</tr>'
    blk = (f'\n<!--ar-map--><style>{CSS}</style><div class="am"><table><colgroup><col>' + ''.join(f'<col class="g{k}">' for k in range(1, 7)) + '</colgroup><thead><tr><th></th>' + ''.join(f'<th scope="col"><a href="g{k}.html">{k}학년</a></th>' for k in range(1, 7)) + f'</tr></thead><tbody>{rows}</tbody></table>'
           f'<div class="am-b"><p id="amT">번호를 누르면 바로 연습해요. 학년은 교과서에서 주로 배우는 때예요.</p><a href="rank.html">급수 시험 보기</a></div></div><script>{JS}</script><!--/ar-map-->\n')
    s = s[:i] + blk + g.lstrip('\n') + s[j:]
    s = re.sub(r'<p class="sub">.*?</p>', f'<p class="sub">덧셈부터 자료 계산까지 {len(d[1])}단계</p>', s, count=1, flags=re.S)
    if s != old: OUT.write_text(s, encoding='utf-8')
    print('기초연산 단계 지도', len(d[1]), 'O' if s != old else '그대로')
if __name__ == '__main__': main()
