"""3D 놀이 설명서 project/guide3d/index.html — 자료 edu.txt(목적·성취기준·활동마다 배우는 것과 물어볼 말). build.py가 부름."""
import json, re
from html import escape as X
from pathlib import Path
H = Path(__file__).resolve().parent; ROOT = H.parents[1]
CSS = '''
:root{--bg:#F6F5F1;--paper:#fff;--ink:#141A26;--muted:#4B5465;--line:#D9D5CB;--pt:#1A5C78}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.65 Pretendard,"Noto Sans KR",sans-serif;word-break:keep-all}main{max-width:1060px;margin:0 auto;padding:26px 20px 60px}
.g-lead{color:var(--muted);margin:0 0 22px}.g-find{display:flex;flex-wrap:wrap;gap:14px 26px;align-items:end;padding:14px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.g-find label{display:grid;gap:4px;font-size:15px;color:var(--muted)}.g-find select{font:inherit;font-size:17px;min-height:44px;min-width:9em;padding:0 10px;border:1px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink)}.g-find output{margin-left:auto;color:var(--muted);min-height:44px;display:flex;align-items:center}
.g-it{border-bottom:1px solid var(--line);scroll-margin-top:90px}.g-it summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:15em 1fr auto;gap:4px 22px;align-items:baseline;padding:16px 6px}.g-it summary::-webkit-details-marker{display:none}.g-it summary b{font-size:19px}.g-it summary span{color:var(--muted)}.g-it summary em{font-style:normal;font-size:15px;color:var(--pt);font-weight:600}.g-it[open] summary{border-bottom:0}.g-it summary:focus-visible{outline:3px solid var(--pt);outline-offset:-3px}
.g-bd{padding:2px 6px 28px;display:grid;gap:20px}.g-ab{display:grid;grid-template-columns:7.5em 1fr;gap:9px 18px;margin:0}.g-ab dt{font-weight:700}.g-ab dd{margin:0}.g-ab ul{margin:0;padding:0;list-style:none}.g-ab li span{color:var(--muted);font-size:15px;margin-right:.5em}
.g-t{width:100%;border-collapse:collapse;font-size:16px}.g-t th,.g-t td{text-align:left;vertical-align:top;padding:10px 12px 10px 0;border-top:1px solid var(--line)}.g-t thead th{font-size:15px;color:var(--muted);font-weight:600;border-top:2px solid var(--ink)}.g-t tbody th{width:11.5em;font-weight:700}.g-t td:last-child{width:44%}
.g-pl summary{cursor:pointer;font-weight:700;min-height:44px;display:flex;align-items:center}.g-pl summary::before{content:'＋';width:1.4em}.g-pl[open] summary::before{content:'−'}.g-pl ul{margin:0;padding:0;list-style:none;display:grid;gap:8px}
.g-nb p{margin:0 0 12px}.g-nb li span{color:var(--muted);font-size:15px}
.g-go{display:flex;gap:10px 22px;flex-wrap:wrap}.g-go a,.g-go button{font:inherit;font-weight:600;min-height:44px;display:inline-flex;align-items:center;background:none;border:0;padding:0;color:var(--pt);cursor:pointer;text-decoration:underline;text-underline-offset:4px}.g-nt{margin-top:34px;color:var(--muted);font-size:15.5px}.g-nt p{margin:0 0 6px}.tolist{color:var(--pt)}
@media(max-width:760px){.g-it summary{grid-template-columns:1fr auto}.g-it summary span{grid-column:1/-1;grid-row:2}.g-ab{grid-template-columns:1fr;gap:2px}.g-ab dd{margin-bottom:10px}.g-t thead{display:none}.g-t tr{display:block;border-top:1px solid var(--line);padding:10px 0}.g-t th,.g-t td,.g-t tbody th,.g-t td:last-child{display:block;width:auto;border:0;padding:1px 0}.g-find output{margin-left:0}}
/* 2026-12-27: 놀이 그림과 함께 보는 목록, 흰 바탕 */
@media screen{html:not(#g1):not(#g2):not(#g3):not(#g4),html:not(#g1):not(#g2):not(#g3):not(#g4) body{background:#fff!important;color:#141A26!important}html:not(#g1):not(#g2):not(#g3):not(#g4) main{max-width:1240px!important;padding:34px clamp(20px,4vw,48px) 70px!important}html:not(#g1):not(#g2):not(#g3):not(#g4) main>h1{font-size:clamp(34px,3.3vw,54px)!important;font-weight:800!important;letter-spacing:-.045em}html:not(#g1):not(#g2):not(#g3):not(#g4) .g-find{border-top:0;padding-top:0}html:not(#g1):not(#g2):not(#g3):not(#g4) .g-it summary{grid-template-columns:152px minmax(0,1fr) auto;gap:2px 26px;padding:14px 0;align-items:center}.g-it summary img{grid-row:1/3;width:152px;height:auto;border-radius:8px;display:block}.g-it summary b{align-self:end;letter-spacing:-.03em}html:not(#g1):not(#g2):not(#g3):not(#g4) .g-it summary b{font-size:22px!important}.g-it summary span{grid-column:2;grid-row:2;align-self:start}.g-it summary em{grid-column:3;grid-row:1/3}.g-it summary:hover b{text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:2px}html:not(#g1):not(#g2):not(#g3):not(#g4) .g-bd{padding:8px 0 40px 178px}}
@media screen and (max-width:760px){html:not(#g1):not(#g2):not(#g3):not(#g4) .g-it summary{grid-template-columns:104px minmax(0,1fr);gap:1px 16px}.g-it summary img{grid-row:1/4;width:104px}.g-it summary em{grid-column:2;grid-row:3}html:not(#g1):not(#g2):not(#g3):not(#g4) .g-it summary b{font-size:19px!important}html:not(#g1):not(#g2):not(#g3):not(#g4) .g-bd{padding-left:0}}
@media print{.g-it summary img{display:none}}
@page{size:A4;margin:15mm 14mm}@media print{body{background:#fff;color:#000;font-size:10.5pt}.g-find,.g-lead,.g-go,.g-nt,.tolist,h1,.hs-ebar{display:none!important}.g-it{border:0}.g-it:not([open]),.g-pl{display:none}.g-it[open]~.g-it[open]{break-before:page}.g-t{font-size:10pt}main{padding:0;max-width:none}.g-t tr{break-inside:avoid}}
'''
JS = '''
(function(){var a=document.getElementById('gs'),b=document.getElementById('gg'),L=[].slice.call(document.querySelectorAll('.g-it')),o=document.getElementById('gn');
function f(){var n=0;L.forEach(function(e){var g=e.dataset.g.split('-'),v=(!a.value||e.dataset.s.split(' ').indexOf(a.value)>=0)&&(!b.value||+b.value>=+g[0]&&+b.value<=+g[1]);e.hidden=!v;if(v)n++});o.textContent='놀이 '+n+'가지'}
function h(){var e=location.hash.length>1&&document.getElementById(location.hash.slice(1));if(e&&e.tagName==='DETAILS'){a.value=b.value='';f();e.open=true;e.scrollIntoView()}}
a.onchange=b.onchange=f;f();h();addEventListener('hashchange',h);addEventListener('load',function(){setTimeout(h,250)});
document.addEventListener('click',function(e){var p=e.target.closest('[data-pr]');if(!p)return;var me=p.closest('details'),was=L.filter(function(x){return x.open});L.forEach(function(x){x.open=x===me});addEventListener('afterprint',function(){was.forEach(function(x){x.open=true})},{once:true});print()})})();
'''
def old(E, edu):
    '''play3d 밖에서 따로 만든 열다섯: 글은 edu2.txt, 배움 노트는 trip3d/lnote.js의 LTXT'''
    E2 = edu('edu2.txt'); js = (H.parent / 'trip3d/lnote.js').read_text(encoding='utf-8'); js = js[js.index('LTXT = {'):js.index('export function')]; N2 = {}
    for b in re.split(r'\n  (?=[a-z]+: \[)', js)[1:]:
        t = [m[1] or m[2] for m in re.finditer(r"'((?:[^'\\\n]|\\.)*)'|\"([^\"\n]*)\"", b)]; assert len(t) % 3 == 0, b[:40]; N2[b.split(':')[0]] = dict(a={f'물음 {i // 3 + 1}': t[i:i + 3] for i in range(0, len(t), 3)})
    if set(E2) != set(N2): raise SystemExit(f'edu2.txt와 lnote.js가 다름: {set(E2) ^ set(N2)}')
    return E2, N2
def main(E, N, edu):
    names = {d.name for d in (H / 'games').iterdir() if (d / 'game.js').exists()}
    if names != set(E): raise SystemExit(f'edu.txt와 게임 폴더가 다름: {names ^ set(E)}')
    M = {n: json.loads((H / 'games' / n / 'meta.json').read_text(encoding='utf-8')) for n in E}; E2, N2 = old(E, edu); E = {**E, **E2}; N = {**N, **N2}; M.update({n: dict(title=e['name'], how=[]) for n, e in E2.items()}); subs = []; out = []
    key = lambda n: (int(re.match(r'\d', E[n]['gr'])[0]), M[n]['title'])
    for n in sorted(E, key=key):
        e = E[n]; S = [re.sub(r'\(.*?\)', '', s) for s in e['sub'].split('·')]; [subs.append(s) for s in S if s not in subs]; note = next((v for k, v in M[n]['how'] if k == '선생님께'), ''); play = ''.join(f'<li><b>{X(k)}</b> {X(v)}</li>' for k, v in M[n]['how'] if k != '선생님께')
        rows = ''.join(f'<tr><th scope="row">{X(a[0])}</th><td>{X(a[1])}</td><td>{X(a[2]) if len(a) > 2 else ""}</td></tr>' for a in e['act'])
        out.append(f'''<details class="g-it" id="{n}" data-s="{' '.join(S)}" data-g="{e['gr'].replace('학년', '').replace('~', '-')}"><summary><img src="../play3d/cover/{n}.webp" alt="" width="480" height="300" loading="lazy"><b>{X(M[n]['title'])}</b><span>{X(e['what'])}</span><em>{X(e['sub'])} {e['gr']}</em></summary><div class="g-bd"><dl class="g-ab"><dt>교육 목적</dt><dd>{X(e['goal'])}</dd><dt>기대하는 점</dt><dd>{X(e['hope'])}</dd><dt>수업에서</dt><dd>{X(e['use'])}</dd><dt>성취기준</dt><dd><ul>{''.join(f"<li><span>[{c}]</span>{X(t)}</li>" for c, t in e['std'])}</ul></dd>{f"<dt>알아 두기</dt><dd>{X(note)}</dd>" if note else ''}</dl><table class="g-t"><thead><tr><th scope="col">활동</th><th scope="col">배우는 것</th><th scope="col">이렇게 물어보세요</th></tr></thead><tbody>{rows}</tbody></table>{f'<details class="g-pl"><summary>놀이 방법 자세히</summary><ul>{play}</ul></details>' if play else ''}<details class="g-pl g-nb"><summary>배움 노트 물음과 본보기 답</summary><p>활동을 마치면 아이가 새 상황의 물음에 제 생각을 먼저 쓰고, 본보기와 견주어 고쳐요. {"첫 화면의 &#39;배움 노트&#39;에서 모아 보고 인쇄할 수 있어요." if play else "끝 화면에서 쓰고 인쇄할 수 있어요."} 처음 쓴 글과 고친 글을 견주면 무엇을 알게 되었는지 보여요. 말이 달라도 까닭이 통하면 알맞은 답이에요.</p><ul>{''.join(f'<li><b>{X(k)}</b> {X(v[1])}<br><span>본보기</span> {X(v[2])}</li>' for k, v in N[n]['a'].items())}</ul></details><div class="g-go"><a href="../{n}/index.html">놀이 열기</a><button type="button" data-pr>이 설명서 인쇄</button></div></div></details>''')
    opt = ''.join(f'<option>{s}</option>' for s in subs)
    s = f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>3D 놀이 설명서</title><meta name="description" content="3D 놀이마다 교과, 학년, 배우는 내용, 교육 목적과 수업에서 쓰는 방법을 정리한 설명서."><style>{CSS}</style><script>document.documentElement.dataset.theme='light'</script></head><body><main>
<h1>3D 놀이 설명서</h1><p class="g-lead">놀이마다 어떤 교과의 무엇을 배우는지, 수업에서 어떻게 쓰면 좋은지 적었어요. 이름을 누르면 활동별 설명이 열려요.</p>
<div class="g-find"><label>교과<select id="gs"><option value="">모든 교과</option>{opt}</select></label><label>학년<select id="gg"><option value="">모든 학년</option>{''.join(f'<option value="{i}">{i}학년</option>' for i in range(1, 7))}</select></label><output id="gn"></output></div>
{chr(10).join(out)}
<div class="g-nt"><p>'기대하는 점'은 이 놀이로 이루고 싶은 바를 적은 것이고, 연구로 효과를 확인한 결과는 아니에요.</p><p>성취기준은 2022 개정 교육과정의 번호와 글이에요. 놀이가 그 성취기준을 모두 다루는 것은 아니고, 이어지는 것을 골라 적었어요. 학년은 대강 맞춘 것이에요.</p><p>만든 사람: 초등교사 홍지희</p></div>
<p><a id="hj-home" href="../../index.html">🏠 홈</a> <a class="tolist" href="../play3d/index.html">3D 체험관으로</a></p></main><script>{JS}</script></body></html>'''
    p = ROOT / 'project/guide3d/index.html'; p.parent.mkdir(exist_ok=True); p.write_text(s, encoding='utf-8'); print('project/guide3d/index.html', len(out), '가지')
