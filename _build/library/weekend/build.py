"""주말 과학 교실 모음 — 수업 자료 첫 화면에 준비 도구 넷을 한데 묶은 비공개 아티팩트 만들기.
사용: python3 -I -B _build/library/weekend/build.py <원본 폴더> <출력 폴더>
원본 폴더에는 비공개 아티팩트 다섯의 index.html을 받아 main(수업 자료) supply(준비물 표) letter(가정 안내문) stamp(도장판) record(기록지).html 로 둔다.
나온 다섯 파일을 아티팩트 '주말 과학 교실 모음'에 올린다. 활동 44개(project/…)는 '수업 자료' 아티팩트에서 copy_file로 그대로 옮긴다.
자료 내용은 이 저장소(공개)에 두지 않는다 — 여기에는 묶는 틀만."""
import re, sys
from pathlib import Path
S, O = Path(sys.argv[1]), Path(sys.argv[2])
def one(t, a, b):
    assert t.count(a) == 1, (a[:60], t.count(a)); return t.replace(a, b)
(O / 'tool').mkdir(parents=True, exist_ok=True)

P = lambda s: f'<svg viewBox="0 0 64 64" aria-hidden="true">{s}</svg>'
TOOLS = [
    ('supply', '월별 준비물 표', '반 인원으로 수 계산', P('<path d="M20 28c0-16 24-16 24 0" fill="none" stroke="#8A5A2B" stroke-width="4"/><rect x="24" y="14" width="7" height="20" rx="2" fill="#2F7FC1"/><path d="M36 32V17l4-5 4 5v15z" fill="#F2B632"/><path d="M8 28h48l-5 25a4 4 0 0 1-4 3H17a4 4 0 0 1-4-3z" fill="#D98F45"/><path d="M10 36h44M12 45h40M24 29l3 27M40 29l-3 27" stroke="#A9652A" stroke-width="2.4" fill="none"/>')),
    ('letter', '가정 안내문', '집에서 할 놀이와 약속', P('<rect x="14" y="8" width="36" height="34" rx="3" fill="#fff" stroke="#17304A" stroke-width="2.4"/><path d="M21 17h22M21 24h15" stroke="#9DB2C3" stroke-width="3" stroke-linecap="round"/><path d="M8 27l24 17 24-17v25a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#F2B632"/><path d="M9 54l17-14M55 54L38 40" stroke="#C78A12" stroke-width="2.4"/><path d="M32 42c-9-6-7-13-3-13 2 0 3 2 3 3 0-1 1-3 3-3 4 0 6 7-3 13z" fill="#E4573D"/>')),
    ('stamp', '도장판과 수료증', '도장 붙임딱지도 함께', P('<rect x="7" y="9" width="50" height="38" rx="5" fill="#fff" stroke="#17304A" stroke-width="2.4"/><circle cx="19" cy="21" r="6" fill="#E4573D"/><circle cx="34" cy="21" r="6" fill="#F2B632"/><circle cx="19" cy="36" r="6" fill="#2F9A63"/><circle cx="34" cy="36" r="5" fill="none" stroke="#B5C4D0" stroke-width="2" stroke-dasharray="3 3"/><path d="M42 44l-3 16 8-5 8 5-3-16z" fill="#2F7FC1"/><circle cx="47" cy="40" r="10" fill="#F2B632" stroke="#C78A12" stroke-width="2"/><path d="M43 40l3 3 5-6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>')),
    ('record', '관찰 기록지', '우리 반, 아이별 한 장', P('<rect x="11" y="10" width="38" height="48" rx="5" fill="#0E6F8C"/><rect x="16" y="17" width="28" height="36" rx="2" fill="#fff"/><rect x="22" y="6" width="16" height="9" rx="3" fill="#17304A"/><path d="M21 26l2.5 2.5 4-5M21 36l2.5 2.5 4-5M21 46l2.5 2.5 4-5" fill="none" stroke="#2F9A63" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 26h8M32 36h8M32 46h5" stroke="#9DB2C3" stroke-width="3" stroke-linecap="round"/><path d="M56 27l5 4-15 20-6 3 1-7z" fill="#F2B632" stroke="#C78A12" stroke-width="1.6"/>')),
]
CSS = '''
header{padding-bottom:4px}.tl{grid-column:1/-1;list-style:none;margin-top:24px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.tl a{display:grid;grid-template-columns:52px minmax(0,1fr);gap:12px;align-items:center;height:100%;min-height:80px;padding:12px 14px;border-radius:16px;background:#fff;box-shadow:0 14px 34px -28px #10304a;color:inherit;text-decoration:none}.tl svg{display:block;width:52px;height:52px}.tl b{display:block;font:400 21px/1.25 'Do Hyeon',sans-serif}.tl small{display:block;margin-top:3px;font-size:14px;line-height:1.4;color:var(--soft)}.tl a:hover b{text-decoration:underline;text-underline-offset:5px}
#tb{position:fixed;inset:0 0 auto;z-index:10;display:flex;align-items:center;gap:4px;height:58px;padding:0 20px;background:var(--ink);color:#fff}#tb[hidden]{display:none}#tb button,#tb a{display:flex;align-items:center;min-height:44px;padding:0 14px;border:0;border-radius:10px;background:none;color:#fff;font:400 19px/1 'Do Hyeon',sans-serif;text-decoration:none;white-space:nowrap;cursor:pointer}#tb button{margin-right:auto;padding-left:8px}#tb svg{width:22px;height:22px;margin-right:4px}#tb button:hover,#tb a:hover{background:#ffffff1f}#tb [aria-current]{background:#fff!important;color:var(--ink)}#tb :focus-visible{outline-color:#fff;outline-offset:-3px}#fr.t{top:58px;height:calc(100% - 58px)}
@media(max-width:1000px){.tl{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:720px){#tb{flex-wrap:nowrap;overflow:auto hidden;scrollbar-width:none;padding:0 8px}#tb::-webkit-scrollbar{display:none}#tb button,#tb a{flex:none;padding:0 11px;font-size:17px}}
@media(max-width:480px){.tl{gap:10px}.tl a{grid-template-columns:1fr;gap:6px;justify-items:start;align-content:start;padding:12px}.tl svg{width:42px;height:42px}.tl b{font-size:19px}}
'''
t = (S / 'main.html').read_text('utf8')
t = one(t, '<title>주말 과학 교실</title>', '<title>주말 과학 교실 모음</title>')
t = re.sub(r'(<meta name="claude:search" content=")[^"]*', r'\1주말 과학 교실 자료를 한곳에 모은 첫 화면. 유아 22개와 초등 22개 활동의 3D 체험, 회차별 수업 계획과 활동지가 그림 카드로 있고, 월별 준비물 표, 가정 안내문, 도장판과 수료증, 관찰 기록지를 바로 연다. 인쇄할 것은 파일로 받는다.', t, count=1)
i = t.index('#fr{'); j = t.index('</style>', i); t = t[:j] + CSS + t[j:]
tl = '<ul class="tl">' + ''.join(f'<li><a href="#{k}">{s}<span><b>{n}</b><small>{d}</small></span></a></li>' for k, n, d, s in TOOLS) + '</ul>'
t = one(t, '초등</button></div></header>', '초등</button></div>' + tl + '</header>')
bar = '<nav id="tb" aria-label="준비 도구" hidden><button type="button" id="hb"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>처음으로</button>' + ''.join(f'<a href="#{k}">{n}</a>' for k, n, _, _ in TOOLS) + '</nav>'
t = one(t, '<iframe id="fr"', bar + '<iframe id="fr"')
# 준비 도구는 주소 #이름으로 열고, 위 막대에서 서로 오간다. 활동은 예전처럼 화면을 가득 채운다.
t = one(t, "const shut=()=>{F.hidden=true;F.src='about:blank';H.style.overflow=''};", '''const B2=document.getElementById('tb');let now='',back=null;
const shut=()=>{F.hidden=true;F.src='about:blank';F.classList.remove('t');F.title='활동';B2.hidden=true;now='';H.style.overflow=''};
const route=()=>{const k=location.hash.slice(1),a=/^(supply|letter|stamp|record)$/.test(k)&&B2.querySelector('a[href="#'+k+'"]');
  if(!a){if(now){shut();back?.focus({preventScroll:true})}return}if(now===k)return;now=k;
  B2.querySelectorAll('a').forEach(x=>x===a?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
  F.title=a.textContent;F.classList.add('t');F.src='tool/'+k+'.html';F.hidden=B2.hidden=false;H.style.overflow='hidden';a.focus({preventScroll:true});a.scrollIntoView({block:'nearest',inline:'nearest'})};
document.querySelector('.tl').addEventListener('click',e=>{const a=e.target.closest('a');if(a)back=a});
document.getElementById('hb').onclick=()=>{location.hash='';route()};
addEventListener('hashchange',route);route();''')
(O / 'index.html').write_text(t, 'utf8')

# 안쪽 창에서는 파일 저장이 막혀 있어 껍데기에 건네준다. 혼자 열면 예전 그대로.
DL = '''<script>const WSD=()=>parent===window?Promise.resolve(window.claude?.use?.('downloads')):Promise.resolve({save:({filename,data})=>new Promise((ok,no)=>{const h=e=>{if(e.source!==parent||e.data?.ws!=='saved')return;removeEventListener('message',h);e.data.ok?ok():no(new Error('save'))};addEventListener('message',h);parent.postMessage({ws:'save',name:filename,html:data},'*')})})</script>'''
for k in ('letter', 'stamp', 'record'):
    s = (S / (k + '.html')).read_text('utf8')
    s = one(s, "window.claude?.use?.('downloads')", 'WSD()')
    s = s.replace('<body>', '<body>' + DL, 1)
    (O / 'tool' / (k + '.html')).write_text(s, 'utf8')
s = (S / 'supply.html').read_text('utf8')
s = one(s, '<button type="button" id="pr">인쇄하기</button>', '<button type="button" id="pr">인쇄용 파일 받기</button>')
s = s.replace('<body>', '<body>' + DL, 1)
s = one(s, "$('pr').onclick=()=>print();", '''const say=s=>{const b=$('pr');b.textContent=s;clearTimeout(b.w);b.w=setTimeout(()=>b.textContent='인쇄용 파일 받기',2600)};
window.paper=()=>{document.querySelectorAll('input').forEach(i=>i.type==='checkbox'?i.toggleAttribute('checked',i.checked):i.setAttribute('value',i.value));const d=document.documentElement.cloneNode(true);d.querySelectorAll('script,nav,.set,#pr').forEach(x=>x.remove());
return'<!DOCTYPE html>'+d.outerHTML.replace('</body>','<script>onload=()=>document.fonts.ready.then(()=>print())<\\/script></body>')};
$('pr').onclick=async()=>{try{const d=await WSD();await d.save({filename:S.m+'월_준비물_'+(S.v?'수업용':'만들기')+'.html',data:paper()});say('파일을 열어 인쇄하세요')}catch(e){say('받지 않았어요')}};''')
(O / 'tool' / 'supply.html').write_text(s, 'utf8')
print('파일', [(p.relative_to(O).as_posix(), p.stat().st_size) for p in sorted(O.rglob('*.html'))])
