"""업무 › 창체 자료 만들기(work/changche/index.html)를 비밀번호로 잠근 한 파일 페이지로 만든다. (2026-12-15, 선생님 요청 '나만 접속하는 곳')
사용: LOCK_PW='비밀번호' MAKER_URL='claude.ai 창체 자료실 주소' python3 _build/lock/lock_changche.py
- 비밀번호와 주소는 저장소에 적지 않는다(파일 안에는 암호문만 남음). 바꾸려면 두 값을 다시 넣어 이 스크립트를 다시 돌린다.
- 로그인 없이 보는 공개 자료실(project/changche/)과 달리, 자료를 만들고 검토해 올리는 편집 화면으로 가는 길.
- PBKDF2-SHA256 600,000회 → AES-GCM 256 (과학방 교과연계 계획 lock.py와 같은 방식, 한/영 자판 잘못 둔 비밀번호도 열림).
- 공통 덮개를 입히지 않는다(apply_content_theme.py의 target()이 work/changche/을 뺌)."""
import os, sys, base64, html, unicodedata
from pathlib import Path
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'work' / 'changche' / 'index.html'
try:
    pw = unicodedata.normalize('NFC', os.environ['LOCK_PW'].strip())
    maker = os.environ['MAKER_URL'].strip()
except KeyError as e:
    sys.exit(f'환경변수 {e}가 없어요. 맨 위 사용법을 보세요.')
for u in (maker,):
    if not u.startswith('https://'): sys.exit('주소는 https:// 로 시작해야 해요: ' + u)

CHO='rRseEfaqQtTdwWczxvg'; JUNG=['k','o','i','O','j','p','u','P','h','hk','ho','hl','y','n','nj','np','nl','b','m','ml','l']
JONG=['','r','R','rt','s','sw','sg','e','f','fr','fa','fq','ft','fx','fv','fg','a','q','qt','t','T','d','w','c','z','x','v','g']
def eng(t):  # 한글 2벌식 자판에서 같은 키를 영문 상태로 눌렀을 때의 글자
    o=''
    for ch in t:
        c=ord(ch)-0xAC00
        o += CHO[c//588]+JUNG[(c%588)//28]+JONG[c%28] if 0<=c<11172 else ch
    return o

# 잠금이 풀리면 보이는 화면(이 글은 암호화되어 파일에 들어감)
q = lambda s: html.escape(s, quote=True)
PLAIN = '''<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="robots" content="noindex">
<title>창체 자료 만들기 · 업무</title>
<style>__CSS__
.go{display:flex;flex-direction:column;gap:4px;padding:20px 22px;border-radius:18px;background:var(--acc);color:#fff;text-decoration:none;margin-top:14px}
.go b{font-size:1.15em}.go small{opacity:.9;font-size:.8em}
.go.sub{background:var(--bg);color:var(--ink);border:3px solid var(--line)}
.lock{margin-top:16px;font-size:.8em}.lock button{font-size:.9em;padding:6px 14px}
</style></head><body><main>
<a class="back" href="../index.html">← 업무</a>
<div class="box">
<h1>📗 창체 자료 만들기</h1>
<p class="soft">창체(범교과) 자료를 만들고, 초안을 검토해 자료실에 올리는 편집 화면입니다. 누르면 새 창으로 열려요.</p>
<a class="go" href="__MAKER__" target="_blank" rel="noopener"><b>창체 자료실 (편집) 열기</b><small>claude.ai 계정으로 로그인한 상태에서 열려요 · 초안 가져오기·검토·자료실에 올리기</small></a>
<a class="go sub" href="../../project/changche/index.html" target="_blank" rel="noopener"><b>공개 창체 자료실 보기</b><small>다른 선생님들이 로그인 없이 보는 곳</small></a>
<p class="soft lock">다른 사람이 함께 쓰는 컴퓨터라면 다 쓴 뒤 <button type="button" onclick="try{sessionStorage.removeItem('hj-changche-pw')}catch(e){};location.reload()">🔒 다시 잠그기</button>를 눌러 주세요.</p>
</div>
<footer><p>만든 사람: 초등교사 홍지희</p></footer>
</main></body></html>'''

UNIFY = '''<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"><style id="hj-unify">body{font-family:'Pretendard Variable',Pretendard,'Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR',sans-serif!important;font-size:17px!important;line-height:1.6!important;letter-spacing:-.005em}h1{font-size:clamp(28px,3vw,34px)!important;font-weight:800!important;letter-spacing:-.025em;line-height:1.3!important}p{font-size:17px}.soft{font-size:17px!important}.back{font-size:15px!important;font-weight:600;border-width:1px!important;padding:6px 16px!important}.box{border-width:1px!important;border-radius:18px!important;box-shadow:0 1px 3px rgba(15,28,51,.06)}.go{border-width:1px!important}.go b{font-size:19px!important;font-weight:700!important}.go small{font-size:14.5px!important;opacity:.85}.lock{font-size:15px!important}.lock button{font-size:14px!important;font-weight:700!important;padding:5px 12px!important}input,button{font-family:inherit!important}button{font-size:16px!important}input{font-size:17px!important;border-width:1px!important}button.ghost{border-width:1px!important}footer{font-size:14px!important}</style>'''

CSS = ''':root{--bg:#F2F5FA;--paper:#fff;--ink:#1F2A44;--soft:#4F5B75;--line:#D3DCEB;--acc:#2B4A7C;--bad:#C0392B}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0F1726;--paper:#18223A;--ink:#EEF2F9;--soft:#AEB9CF;--line:#2B3A5A;--acc:#3D5F96;--bad:#FF8A7A}}
:root[data-theme="dark"]{--bg:#0F1726;--paper:#18223A;--ink:#EEF2F9;--soft:#AEB9CF;--line:#2B3A5A;--acc:#3D5F96;--bad:#FF8A7A}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:'Apple SD Gothic Neo','Malgun Gothic',sans-serif;font-size:clamp(19px,2.1vw,22px);line-height:1.55;word-break:keep-all}
main{max-width:640px;margin:0 auto;padding:clamp(20px,6vh,72px) 16px}
.back{display:inline-block;color:var(--ink);text-decoration:none;background:var(--paper);border:3px solid var(--line);border-radius:999px;padding:4px 18px;font-size:.85em}
.box{background:var(--paper);border:3px solid var(--line);border-radius:22px;padding:24px;margin-top:18px}
h1{font-size:clamp(26px,3.6vw,36px);margin:0 0 6px}
p{margin:8px 0}.soft{color:var(--soft)}
.row{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
input{flex:1 1 12rem;min-width:0;font:inherit;padding:10px 14px;border:3px solid var(--line);border-radius:14px;background:var(--bg);color:var(--ink)}
input:focus{outline:none;border-color:var(--acc)}
button{font:inherit;font-weight:700;padding:10px 22px;border:0;border-radius:14px;background:var(--acc);color:#fff;cursor:pointer}
button:disabled{opacity:.6}
.mask{-webkit-text-security:disc;text-security:disc}
button.ghost{background:var(--bg);color:var(--ink);border:3px solid var(--line);font-weight:600;padding:10px 14px}
#msg{min-height:1.6em;color:var(--bad)}
footer{color:var(--soft);font-size:.8em;text-align:center;margin-top:28px}'''

plain = PLAIN.replace('__CSS__', CSS).replace('__MAKER__', q(maker)).encode('utf-8')
pws = [pw] + ([eng(pw)] if eng(pw) != pw else [])
salt, it = os.urandom(16), 600000
blobs = []
for p_ in pws:
    iv = os.urandom(12)
    key = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=it).derive(p_.encode('utf-8'))
    blobs.append(base64.b64encode(iv + AESGCM(key).encrypt(iv, plain, None)).decode())
b = lambda x: base64.b64encode(x).decode()

PAGE = '''<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>창체 자료 만들기 · 업무 (잠금)</title>
<style>__CSS__</style>__UNIFY__</head><body><main>
<a class="back" href="../index.html">← 업무</a>
<div class="box">
<h1>🔒 창체 자료 만들기</h1>
<p class="soft">선생님 본인만 쓰는 업무 자료입니다. 비밀번호를 넣으면 열려요. 안 열리면 👁 보기를 눌러 입력한 글자를 확인해 보세요.</p>
<form class="row" id="f"><input id="pw" type="text" class="mask" autocomplete="off" autocapitalize="off" spellcheck="false" lang="ko" placeholder="비밀번호" aria-label="비밀번호"><button type="button" id="eye" class="ghost">👁 보기</button><button id="go">열기</button></form>
<p id="msg" role="status"></p>
<p class="soft" style="font-size:.8em">이 페이지의 내용은 비밀번호로 암호화되어 있어, 비밀번호를 모르면 파일을 내려받아도 읽을 수 없어요.</p>
</div>
<footer><p>만든 사람: 초등교사 홍지희</p></footer>
</main>
<script>
const UNIFY=__UNIFYJS__;
const SALT="__SALT__", IT=__IT__, BLOBS="__BLOB__", SK="hj-changche-pw";
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function open_(pw){
  const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw.trim().normalize('NFC')),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(SALT),iterations:IT,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
  for(const B of BLOBS){ const buf=b64(B);
    try{ const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},key,buf.slice(12)); return new TextDecoder().decode(plain); }catch(e){} }
  throw new Error('bad');
}
async function go(pw,quiet){
  const m=document.getElementById('msg'), b=document.getElementById('go');
  if(!(window.crypto&&crypto.subtle)){ m.textContent='이 화면에서는 잠금을 풀 수 없어요. 크롬 브라우저에서 https:// 주소로 열어 주세요.'; return; }
  b.disabled=true; m.style.color='var(--soft)'; m.textContent='여는 중이에요…';
  try{ const h=await open_(pw); try{sessionStorage.setItem(SK,pw)}catch(e){}
       document.open(); document.write(h.replace('</head>',UNIFY+'</head>')); document.close(); }
  catch(e){ try{sessionStorage.removeItem(SK)}catch(_){}
       m.style.color=''; m.textContent=quiet?'':'비밀번호가 맞지 않아요. (입력한 글자: '+pw.length+'글자) 👁 보기로 확인해 보세요.'; b.disabled=false; document.getElementById('pw').select(); }
}
document.getElementById('eye').onclick=()=>{ const i=document.getElementById('pw'); const on=i.classList.toggle('mask'); document.getElementById('eye').textContent=on?'👁 보기':'🙈 숨기기'; i.focus(); };
document.getElementById('f').addEventListener('submit',e=>{e.preventDefault(); setTimeout(()=>{ const pw=document.getElementById('pw').value; if(pw) go(pw); },30);});
let saved=null; try{saved=sessionStorage.getItem(SK)}catch(e){}
if(saved) go(saved,true); else document.getElementById('pw').focus();
</script></body></html>
'''
page = (PAGE.replace('__CSS__', CSS).replace('__UNIFY__', UNIFY).replace('__UNIFYJS__', __import__('json').dumps(UNIFY)).replace('__SALT__', b(salt)).replace('__IT__', str(it))
        .replace('"__BLOB__"', '[' + ','.join('"' + x + '"' for x in blobs) + ']'))
assert maker not in page and pw not in page
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(page, encoding='utf-8')
print('ok', OUT.relative_to(ROOT), len(page))
