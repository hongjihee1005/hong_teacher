"""받아쓰기·한자 급수 메뉴: 첫 화면 '학년별 수업'처럼 한 줄 탭 + 고른 학년·급의 표 (2026-12-25 선생님 요청).
원래 카드 묶음(.hj-gold, 화면에는 안 보임)의 링크·설명으로 만들므로 카드를 고치면 다시 돌릴 것: python3 _build/lvtab/apply.py → <!--lv--> 사이만 바꿈
표 모양 CSS는 학년 국어방 받아쓰기 메뉴(_build/dictation/build.py의 menu())도 함께 씀"""
import re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; B = 'html:not(#a):not(#b):not(#c):not(#d) body main '
CSS = f'''<style>
{B}.lt-tabs{{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));margin:4px 0 26px;border-bottom:1px solid var(--c-line,#E3E0D8)}}
{B}.lt-tabs a{{display:flex;align-items:center;justify-content:center;min-height:50px;margin:0 0 -1px;padding:0 4px;border:0;border-bottom:3px solid transparent;background:none;color:var(--c-mute,#6B7280);font-size:18px;font-weight:700;white-space:nowrap;text-decoration:none}}
{B}.lt-tabs a:hover{{color:var(--c-ink,#141A26)}}{B}.lt-tabs a.on{{color:var(--c-ink,#141A26);border-bottom-color:var(--c-ink,#141A26);font-weight:800}}
{B}.lt-p{{display:none;margin:0 0 30px;background:var(--c-panel,#fff);border:1px solid var(--c-line,#E3E0D8);border-radius:16px;overflow:hidden}}{B}.lt-p.on{{display:block}}
{B}.lt-r{{display:grid;grid-template-columns:130px minmax(0,1.5fr) minmax(0,1fr);align-items:center;column-gap:24px;padding:11px 22px;border-top:1px solid var(--c-line2,#EEECE6)}}
{B}.lt-r.h{{padding:12px 22px;border-top:0;background:color-mix(in srgb,var(--c-ink,#141A26) 3%,transparent);font-size:15px;font-weight:700;color:var(--c-mute,#6B7280)}}
{B}.lt-r>b{{font-size:18px;font-weight:800;color:var(--c-ink,#141A26)}}{B}.lt-r>p{{margin:0;max-width:none;font-size:15px;line-height:1.55;color:var(--c-ink2,var(--c-ink,#3a4252))}}
{B}.lt-s{{display:flex;flex-wrap:wrap;gap:0;margin-left:-10px}}{B}.lt-s a{{display:inline-grid;place-items:center;min-width:42px;min-height:42px;padding:0 10px;border-radius:8px;color:var(--c-ink,#141A26);font-size:18px;font-weight:600;text-decoration:none;white-space:nowrap}}{B}.lt-n{{display:grid;grid-template-columns:repeat(10,auto)}}{B}.lt-s a:hover{{background:color-mix(in srgb,var(--c-ink,#141A26) 7%,transparent);text-decoration:underline;text-underline-offset:4px}}
@media(max-width:860px){{{B}.lt-tabs{{grid-template-columns:repeat(var(--m),minmax(0,1fr));margin-bottom:18px}}{B}.lt-tabs a{{min-height:46px;font-size:16px;padding:0}}{B}.lt-n{{grid-template-columns:repeat(5,1fr);width:100%}}{B}.lt-r.h{{display:none}}{B}.lt-r{{display:block;padding:14px 16px}}{B}.lt-r+.lt-r.h+.lt-r{{border-top:0}}{B}.lt-r>p{{margin-top:2px}}{B}.lt-s{{margin-top:4px}}{B}.lt-s a{{min-width:44px;min-height:44px}}}}
</style>'''
JS = '''<script>(function(){var T=document.querySelectorAll('.lt-tabs a'),P=document.querySelectorAll('.lt-p'),K='KEY',v=null;function go(i,s){T.forEach(function(t,j){t.classList.toggle('on',i===j);t.setAttribute('aria-selected',i===j)});P.forEach(function(p,j){p.classList.toggle('on',i===j)});if(s)try{localStorage.setItem(K,i)}catch(e){}}
T.forEach(function(t,i){t.setAttribute('role','tab');t.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();go(i,1)})});try{v=localStorage.getItem(K);if(v===null&&GRADE){v=localStorage.getItem('hj-grade');v=v?v-1:null}}catch(e){}v=v===null?0:+v;go(T[v]?v:0)})()</script>'''
nums = lambda f, a, b, h='', w='': ''.join(f'<a href="{f}#{h}{i}" aria-label="{w}{i}">{i}</a>' for i in range(a, b + 1))
row = lambda n, s, p: f'<div class="lt-r"><b>{n}</b><div class="lt-s">{s}</div><p>{p}</p></div>'
def dictation(f, nm, mt, sm):
    learn = sm.split(' · 낱말·어절·문장')[0]; K = [('낱말', 1, 10, '낱말 하나를 바르게 써요.'), ('어절', 11, 20, '띄어 쓴 말 한 덩이를 바르게 써요.'), ('문장', 21, 30, '띄어쓰기까지 생각하며 써요.'), ('문장 부호', 31, 35, '알맞은 문장 부호를 넣어 써요.')]
    return ('', '단계', '하는 일'), ''.join(row(n, nums(f, a, b, '', f'{nm} {n} 단계 '), p) for n, a, b, p in K) + row('모두 보기', f'<a href="{f}">{nm} 35단계 모두 보기</a>', learn)
def hanja(f, nm, mt, sm):
    S = sm.split(' · '); n = S[0]; tot = next((x for x in S if x.startswith('모두')), ''); ex = ' · '.join(x for x in S[1:] if x != tot)
    return ('', '바로 가기', f'추천 {mt}' if mt != '도전' else '도전하는 급'), row('한자 익히기', f'<a href="{f}">{n} 익히기</a>', ' · '.join(x for x in (ex, f'이 급까지 {tot}' if tot else '', '뜻과 소리, 획순, 낱말') if x)) + row('쓰기 연습지', f'<a href="{f}#sheet-1">연습지 열기</a>', '한 쪽에 여덟 자씩 쓰고 인쇄해요.') + row('모의 시험', '<span class="lt-n">' + nums(f, 1, 20, 'exam-', f'{nm} 모의 시험 ') + '</span>', '화면에서 풀고 채점하거나, 시험지로 인쇄해요.')
def main():
    for f, fn, n, m, g, a in (('common/dictation/index.html', dictation, 6, 6, 1, '학년 고르기'), ('common/hanja/index.html', hanja, 13, 5, 0, '급 고르기')):
        p = R / f; s = o = p.read_text(encoding='utf-8'); s = re.sub(r'<!--lv-->.*?<!--/lv-->\n', '', s, flags=re.S)
        i = s.index('<div class="grid g3 hj-gold">'); C = [(h, nm, (re.search(r'hj-mt">([^<]*)', x) or [0, ''])[1], re.search(r'<small>(.*?)</small>', x)[1]) for h, x, nm in re.findall(r'<a class="card room"[^>]*href="([^"]+)">((?:(?!</a>).)*?class="nm">([^<]+)(?:(?!</a>).)*)</a>', s[i:s.index('</div>', i)])]
        assert len(C) == n, (f, len(C)); P = ''
        for j, c in enumerate(C): h, b = fn(*c); P += f'<section class="lt-p{" on" if not j else ""}" aria-label="{c[1]}"><div class="lt-r h">' + ''.join(f'<span>{x}</span>' for x in h) + f'</div>{b}</section>\n'
        T = f'<div class="lt-tabs" role="tablist" aria-label="{a}" style="--n:{n};--m:{m}">' + ''.join(f'<a href="{c[0]}"{" class=on" if not j else ""}>{c[1]}</a>' for j, c in enumerate(C)) + '</div>\n'
        s = s[:i] + '<!--lv-->' + T + P + CSS + JS.replace('KEY', 'hj-lvtab-' + f.split('/')[1]).replace('GRADE', str(g)) + '<!--/lv-->\n' + s[i:]
        if s != o: p.write_text(s, encoding='utf-8')
        print(f, '바뀜' if s != o else '그대로')
if __name__ == '__main__': main()
