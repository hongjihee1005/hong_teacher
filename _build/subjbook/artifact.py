"""교과 책 만들기를 claude.ai 아티팩트로 낼 파일로 바꿈. (2026-12-25 선생님 요청: 아티팩트로도 만들어 개인 자료방에)
common/subjbook/(먼저 build.py로 만든 것)을 읽어 받은 폴더에 index.html과 1~6.json을 씀 — 이 저장소에는 두지 않음.
다른 점 둘: ① 아티팩트에서는 인쇄 창이 막혀 있어 '인쇄하기'가 열면 바로 인쇄되는 파일을 내려받음 ② 위쪽 링크는 사이트의 온전한 주소.
사용: python3 _build/subjbook/artifact.py <폴더>   → 그 폴더의 일곱 파일을 아티팩트에 올림(쓰는 기능: downloads)"""
import shutil, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]; SRC = ROOT / 'common/subjbook'
SITE = 'https://hongjihee1005.github.io/hong_teacher/'

JS = r'''
/* ---- 아티팩트 : 인쇄 창 대신 인쇄용 파일을 내려받음 ---- */
let DL=null;try{window.claude&&window.claude.use&&window.claude.use('downloads').then(d=>{DL=d},()=>{})}catch(e){}
const say2=t=>{toast(t)};
async function saveP(){sheet();const te=!!$('.ov .tp'),nm=(te?cur.u+' 선생님용':ttl()+' '+KD[P.k].n).replace(/[\\/:*?"<>|]/g,' ').trim();
 if(!DL)return say2("여기에서는 파일을 받을 수 없어요. 위쪽 '사이트에서 열기'에서 인쇄해 주세요.");
 const css=[...document.querySelectorAll('style')].filter(s=>s.id!=='hj-lgcss').map(s=>s.textContent).join('\n');
 const doc='<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(nm)+'</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gowun+Dodum&display=swap"><style>'+css+'\n@media screen{body{background:#E9EDF2}#sheet{display:block;padding:76px 12px 24px}.pg{width:210mm;height:297mm;overflow:hidden;position:relative;background:#fff;margin:0 auto 18px;box-shadow:0 4px 16px #1F3A5C2b}.pg svg{display:block}.pg.p>svg{width:210mm;height:297mm}.pg.l>svg{position:absolute;left:0;top:0;width:297mm;height:210mm;transform-origin:0 0;transform:translate(210mm,0) rotate(90deg)}#pb{position:fixed;inset:0 0 auto;z-index:2;display:flex;gap:16px;align-items:center;justify-content:center;padding:8px;background:#fff;box-shadow:0 2px 10px #1F3A5C26}}@media print{#pb{display:none}}</style></head><body><div id="pb"><button type="button" class="go" onclick="print()">인쇄하기</button><span>A4, 여백 없음으로 인쇄해 주세요.</span></div><div id="sheet">'+$('#sheet').innerHTML+'</div><scr'+'ipt>addEventListener("load",()=>document.fonts.ready.then(()=>setTimeout(print,300)))</scr'+'ipt></body></html>';
 try{await DL.save({filename:nm+'.html',data:new Blob([doc],{type:'text/html'})});say2('받은 파일을 열면 인쇄 창이 떠요')}
 catch(e){const c=e&&e.code;if(c==='declined')return;say2(c==='rate_limited'?'잠시 뒤에 다시 눌러 주세요':"파일을 받지 못했어요. 위쪽 '사이트에서 열기'에서 인쇄해 주세요.")}}
'''

def one(s, a, b):
    assert s.count(a) == 1, (a, s.count(a)); return s.replace(a, b)

def main(out):
    out = Path(out); out.mkdir(parents=True, exist_ok=True); s = (SRC / 'index.html').read_text('utf-8')
    s = one(s, '<title>교과 책 만들기 · 초등교사 홍지희</title>', '<title>교과 책 만들기</title>\n<meta name="claude:search" content="초등 1~6학년 국어, 사회, 수학, 과학, 영어, 통합에서 배운 낱말로 작은 책을 만드는 도구. 단원과 낱말, 책 종류(한 장 책, 병풍책, 도톰한 책, 모양 책, 우리 반 책)와 활동을 고르면 A4 활동지가 나오고, 인쇄용 파일로 받아 색칠하고 쓰고 접는다. 교과서 낱말 책, 미니북, 북아트 활동지.">')
    s = one(s, '<a href="../index.html">기초 학습</a><a class="hm" href="../../index.html">', f'<a class="hm" href="{SITE}common/subjbook/index.html" target="_blank" rel="noopener">')
    i = s.index(f'<a class="hm" href="{SITE}'); i = s.index('>', i); j = s.index('홈</a>', i); s = s[:i] + ' style="margin-left:auto">사이트에서 열기</a>' + s[j + len('홈</a>'):]
    s = one(s, 'ready(sheets).then(()=>document.fonts.ready).then(()=>print())', 'ready(sheets).then(saveP)')
    s = one(s, "else if(d.tpr!==undefined)document.fonts.ready.then(()=>print())", 'else if(d.tpr!==undefined)saveP()')
    s = one(s, 'window.BKTEST=', JS + 'window.BKTEST=')
    (out / 'index.html').write_text(s, 'utf-8')
    for g in range(1, 7): shutil.copy(SRC / f'{g}.json', out / f'{g}.json')
    print('아티팩트용 파일:', out, len(s) // 1024, 'KB')

if __name__ == '__main__': main(sys.argv[1])
