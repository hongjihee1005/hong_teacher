#!/usr/bin/env python3
"""기초연산 메뉴(common/arith/index.html) — 2026-12-27 재디자인: 학년마다 그 학년 계산 하나만 크게(번호 125개 표는 조잡하다고 하셔서 없앰).

    python3 _build/arith/menu.py && python3 _build/theme/apply_theme.py common/arith/index.html

누르면 그 학년 쪽(g1~g6.html), 아래 줄은 영역 쪽과 급수 시험.
단계는 skills.js에서 읽음. 원래 카드는 .hj-gold로 숨겨 둠(지우지 말 것). <!--ar-map--> 사이는 직접 고치지 말 것."""
import json, pathlib, re, subprocess
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; OUT = ROOT / 'common/arith/index.html'
Q = 'html:not(#a):not(#b):not(#c) body main '
EQ = {1: ('8 + 7', '#C2355B'), 2: ('6 × 7', '#B4530B'), 3: ('84 ÷ 4', '#2D7A2D'), 4: ('0.7 + 1.5', '#2457B8'), 5: ('1/2 + 1/3', '#7A45C8'), 6: ('3/4 ÷ 2/5', '#0F7C6C')}  # 학년마다 그 학년에서 배우는 계산 하나
CSS = f'''
{Q}h2.hj-gold{{display:none!important}}
{Q}.am{{width:100vw;margin:0 calc(50% - 50vw);color:#17213A;flex:1 0 auto;display:flex;flex-direction:column}}
{Q}.am-g{{flex:1;display:grid;grid-template-columns:repeat(3,auto);justify-content:space-between;align-content:center;gap:clamp(30px,3.6vw,100px) clamp(24px,3vw,64px);padding:clamp(34px,3.6vw,72px) var(--am);background:linear-gradient(#E3EAF4 1px,transparent 1px) 0 -1px/100% 32px,linear-gradient(90deg,#E3EAF4 1px,transparent 1px) -1px 0/32px 100%,#fff}}
{Q}.am{{--am:max(24px,calc(50vw - min(1600px,max(1180px,90vw)) / 2 + clamp(16px,3vw,40px)))}}
{Q}.am a{{color:inherit;text-decoration:none}}
{Q}.am-g a{{display:block;min-width:0;border-radius:8px}}{Q}.am-g b{{display:block;font-size:clamp(19px,1.45vw,27px);font-weight:750;letter-spacing:-.03em;color:var(--c)}}
{Q}.am-g span{{display:flex;align-items:center;gap:.2em;min-height:2em;font-size:clamp(38px,3.8vw,88px);font-weight:800;letter-spacing:-.02em;line-height:1.05;white-space:nowrap;font-variant-numeric:tabular-nums}}
{Q}.am-g span>i{{width:1.25em;height:1.02em;border-bottom:.055em solid var(--c);background:color-mix(in srgb,var(--c) 15%,#fff);transition:background .15s}}{Q}.am-g u{{display:inline-grid;text-decoration:none;font-size:.62em;text-align:center;line-height:1.12}}{Q}.am-g u em{{font-style:normal}}{Q}.am-g u em:first-child{{border-bottom:.075em solid;padding-bottom:.05em}}
{Q}.am-g a:is(:hover,:focus-visible) span>i{{background:var(--c)}}{Q}.am-g a:is(:hover,:focus-visible) b{{text-decoration:underline;text-underline-offset:6px}}{Q}.am-g a[data-on] b::after{{content:"지난번";margin-left:.6em;font-size:.72em;font-weight:650;color:#4F5B70}}
{Q}.am-b{{display:flex;flex-wrap:wrap;align-items:center;gap:6px clamp(18px,1.7vw,34px);padding:clamp(18px,1.6vw,30px) var(--am) clamp(26px,2.4vw,46px);font-size:clamp(17px,1.15vw,22px)}}{Q}.am-b>b{{font-weight:750}}{Q}.am-b a{{padding:8px 0;color:#35425A;font-weight:550}}{Q}.am-b a:hover{{text-decoration:underline;text-underline-offset:5px}}{Q}.am-b a:last-child{{margin-left:auto;color:#17213A;font-weight:800}}
@media (max-width:900px){{{Q}.am-g{{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 18px}}{Q}.am-g span{{font-size:clamp(23px,6.3vw,56px)}}{Q}.am-b a:last-child{{margin-left:0}}}}
'''
JS = '''(function(){try{var g=localStorage.getItem('hj-grade'),a=g&&document.querySelector('.am-g a[data-g="'+g+'"]');if(a)a.dataset.on=1}catch(e){}})();'''
E = lambda t: t.replace('&', '&amp;').replace('"', '&quot;').replace('<', '&lt;')
def main():
    d = json.loads(subprocess.run(['node', '-e', f"const A=require({json.dumps(str(HERE / 'skills.js'))});console.log(JSON.stringify([A.AREAS,A.S.map(s=>[s.id,s.ar,s.g,s.nm,s.de||''])]))"], capture_output=True, text=True, check=True).stdout)
    s = old = OUT.read_text(encoding='utf-8'); s = re.sub(r'<!--ar-map-->.*?<!--/ar-map-->\n?', '', s, flags=re.S)
    i = s.index('<!--/hj-hero-->') + len('<!--/hj-hero-->'); j = s.index('</main>', i); g = s[i:j]
    g = re.sub(r'<h2(?: class="[^"]*")?>', '<h2 class="hj-gold">', g); g = re.sub(r'<div class="grid(?! hj-gold)', '<div class="grid hj-gold', g)
    def eq(t): return ''.join(f'<u><em>{x.split("/")[0]}</em><em>{x.split("/")[1]}</em></u>' if '/' in x else f'<s style="text-decoration:none;color:{"#5B6780" if x in "+×÷" else "inherit"}">{x}</s>' for x in t.split())
    say = lambda t: re.sub(r'(\d)/(\d)', r'\2분의 \1', t).replace('+', '더하기').replace('×', '곱하기').replace('÷', '나누기')
    gr = ''.join(f'<a href="g{k}.html" data-g="{k}" style="--c:{c}" aria-label="{k}학년, {say(t)}"><b>{k}학년</b><span aria-hidden="true">{eq(t)}<s style="text-decoration:none;color:#5B6780">=</s><i></i></span></a>' for k, (t, c) in EQ.items())
    ar = ''.join(f'<a href="{a["file"]}">{"단위·도형" if a["id"] == "more" else a["name"]}</a>' for a in d[0])
    blk = f'\n<!--ar-map--><style>{CSS}</style><div class="am"><div class="am-g">{gr}</div><div class="am-b"><b>영역으로 찾기</b>{ar}<a href="rank.html">급수 시험</a></div></div><script>{JS}</script><!--/ar-map-->\n'
    s = s[:i] + blk + g.lstrip('\n') + s[j:]
    s = re.sub(r'<p class="sub">.*?</p>', f'<p class="sub">덧셈부터 자료 계산까지 {len(d[1])}단계</p>', s, count=1, flags=re.S)
    if s != old: OUT.write_text(s, encoding='utf-8')
    print('기초연산 단계 지도', len(d[1]), 'O' if s != old else '그대로')
if __name__ == '__main__': main()
