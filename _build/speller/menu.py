#!/usr/bin/env python3
"""맞춤법 검사기 common/speller/index.html — 2026-12-26 재디자인: 링크 목록 대신 '글을 쓰고 → 검사기로 가져가기'와 '낱말 찾기'.

    python3 _build/speller/menu.py && python3 _build/theme/apply_theme.py common/speller/index.html

검사는 바깥 누리집이 함(이 쪽이 글을 보내지 않음 — 아이가 복사해 붙여 넣음). 쓰는 글은 저장하지 않고, 전화번호·이메일처럼 보이면 알려 줌.
낱말 찾기는 사전 검색 주소를 새 창으로. 바깥 주소가 바뀌면 GO·DIC만 고칠 것. 원래 카드는 .hj-gold로 숨겨 둠(지우지 말 것).
그림: DIR=_build/speller/pic3d node _build/words/pic3d/shoot.js <폴더> → 640×480 webp로 common/speller/img/"""
import json, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parents[2]; OUT = ROOT / 'common/speller/index.html'
GO = [('부산대 검사기', 'https://nara-speller.co.kr/speller/', '긴 글도 되고, 고칠 까닭을 알려 줘요'), ('네이버 검사기', 'https://search.naver.com/search.naver?query=%EB%A7%9E%EC%B6%A4%EB%B2%95%EA%B2%80%EC%82%AC%EA%B8%B0', '짧은 글을 빠르게 검사해요')]
DIC = [('표준국어대사전', 'https://stdict.korean.go.kr/search/searchResult.do?pageSize=10&searchKeyword=', 'https://stdict.korean.go.kr/main/main.do', '띄어 쓸지 붙여 쓸지 볼 때'), ('우리말샘', 'https://opendict.korean.go.kr/search/searchResult?query=', 'https://opendict.korean.go.kr/main', '새로 생긴 말까지 찾을 때'), ('네이버 국어사전', 'https://ko.dict.naver.com/#/search?query=', 'https://ko.dict.naver.com/', '뜻과 예문을 함께 볼 때')]
Q = 'html:not(#a):not(#b):not(#c) body main '
CSS = '''@h2.hj-gold,@.info.hj-gold{display:none!important}
@.sp{color:#1D2430;margin:-8px 0 26px;--c:#1C6E8C}@.sp h3{margin:0!important;padding:0;border:0;color:inherit;font-size:clamp(27px,2.3vw,40px)!important;font-weight:900!important;letter-spacing:-.05em;line-height:1.2}@.sp h3::before{content:none!important}@.sp p{margin:0}@.sp :is(button,input,textarea){font:inherit;color:inherit}
@.sp-w{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:0 clamp(24px,3.4vw,60px);align-items:center;background:#D6ECF4;border-radius:28px;padding:24px clamp(20px,2.4vw,42px) 26px}
@.sp-w img{display:block;width:100%;height:auto}
@.sp-w textarea{display:block;width:100%;height:clamp(176px,27vh,330px);margin:14px 0 6px;padding:0 18px;border:0;border-radius:6px;resize:vertical;font-size:clamp(20px,1.6vw,28px);font-weight:600;line-height:44px;letter-spacing:0;background:#fff repeating-linear-gradient(#0000 0 43px,#C3D5DE 43px 44px) local}@.sp-w textarea:focus{outline:4px solid var(--c)}@.sp-w textarea::placeholder{color:#66727E;opacity:1}
@.sp-m{display:flex;justify-content:space-between;gap:16px;min-height:26px;font-size:16px;font-weight:650;color:#3E4A56}@.sp-m .no{color:#A62B22;font-weight:800}
@.sp-b{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}@.sp-b button{min-height:76px;border:0;border-radius:16px;padding:9px 20px;background:var(--c);color:#fff;text-align:left;cursor:pointer}@.sp-b button:hover{background:#12546C}@.sp-b b{display:block;font-size:21px;font-weight:850;line-height:1.3}@.sp-b span{font-size:16px;font-weight:550;line-height:1.35}
@.sp-k{list-style:none;margin:6px 0 0;padding:0}@.sp-k li{margin:0;padding:7px 0;font-size:17px;font-weight:650;line-height:1.45;text-wrap:pretty}
@.sp-d{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:0 clamp(24px,3.4vw,60px);align-items:center;margin-top:18px;background:#FFE6BF;border-radius:28px;padding:18px clamp(20px,2.4vw,42px);--c:#94500A}@.sp-d img{display:block;width:100%;height:auto}
@.sp-d input{display:block;width:100%;height:62px;margin:12px 0;border:0;border-radius:14px;background:#fff;padding:0 20px;font-size:23px;font-weight:700}@.sp-d input:focus{outline:4px solid var(--c)}@.sp-d input::placeholder{color:#7A6A54;opacity:1}
@.sp-d .r{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}@.sp-d .r button{min-height:70px;border:0;border-radius:14px;background:var(--c);color:#fff;padding:8px 16px;text-align:left;cursor:pointer}@.sp-d .r button:hover{background:#733C05}@.sp-d .r b{display:block;font-size:19px;font-weight:850}@.sp-d .r span{font-size:15px;font-weight:550}
@.sp-p{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 18px;margin-top:20px!important;font-size:18px;font-weight:650}@.sp-p a{color:#A8351F;font-weight:800;text-underline-offset:5px}
@media (max-width:900px){@.sp-w,@.sp-d{grid-template-columns:minmax(0,1fr);border-radius:22px;padding:18px}@.sp-w img{display:none}@.sp-d img{width:180px;margin:0 auto}@.sp-b button{padding:9px 14px}}
@media (max-width:560px){@.sp-b,@.sp-d .r{grid-template-columns:minmax(0,1fr)}@.sp-b button,@.sp-d .r button{min-height:62px}}
'''.replace('@media', '\0').replace('@', Q).replace('\0', '@media')
JS = '''(function(){var R=document.querySelector('.sp'),q=function(s){return R.querySelector(s)},t=q('textarea'),n=q('.n'),m=q('.m'),w=q('input'),G=GO_,D=DIC_;
function say(x,no){m.textContent=x;m.className='m'+(no?' no':'')}
function look(){var v=t.value;n.textContent=v?'띄어쓰기를 넣어 '+v.length+'자':'';if(/01[016789][-. ]?\\d{3,4}[-. ]?\\d{4}/.test(v)||/0\\d{1,2}[-. ]\\d{3,4}[-. ]\\d{4}/.test(v))say('전화번호가 있는 것 같아요. 지우고 검사해요.',1);else if(/[\\w.]+@[\\w-]+\\.\\w/.test(v))say('이메일 주소가 있는 것 같아요. 지우고 검사해요.',1);else say('')}
t.addEventListener('input',look);
function copy(v){if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(v);return new Promise(function(ok,no){t.select();document.execCommand('copy')?ok():no()})}
R.querySelectorAll('.sp-b button').forEach(function(b,i){b.onclick=function(){var v=t.value.trim();if(!v){say('먼저 글을 써 주세요.',1);t.focus();return}
copy(t.value).then(function(){say('글을 복사했어요. 새 창의 검사 칸에 붙여 넣어요(Ctrl+V).')},function(){say('복사가 되지 않았어요. 글을 골라 직접 복사해 주세요.',1)});window.open(G[i],'_blank','noopener')}});
function find(i){var v=w.value.trim();window.open(v?D[i][0]+encodeURIComponent(v):D[i][1],'_blank','noopener')}
R.querySelectorAll('.r button').forEach(function(b,i){b.onclick=function(){find(i)}});w.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.isComposing&&w.value.trim())find(0)})})()'''
def main():
    s = old = OUT.read_text(encoding='utf-8'); s = re.sub(r'<!--sp-menu-->.*?<!--/sp-menu-->\n?', '', s, flags=re.S)
    i = s.index('<!--/hj-hero-->') + len('<!--/hj-hero-->'); f = s.find('<footer class="hjfoot"', i); j = f if f > 0 else s.index('</main>', i); g = s[i:j]
    g = re.sub(r'<h2(?: class="[^"]*")?>', '<h2 class="hj-gold">', g); g = re.sub(r'<div class="grid(?![^"]*hj-gold)', '<div class="grid hj-gold', g); g = g.replace('<div class="info">', '<div class="info hj-gold">')
    go = ''.join(f'<button type="button"><b>{n}로 가져가기</b><span>{d}</span></button>' for n, u, d in GO); dic = ''.join(f'<button type="button"><b>{n}</b><span>{d}</span></button>' for n, u, h, d in DIC)
    js = JS.replace('GO_', json.dumps([u for _, u, _ in GO])).replace('DIC_', json.dumps([[u, h] for _, u, h, _ in DIC]))
    b = (f'<div class="sp"><section class="sp-w"><div><h3>글을 써요</h3><textarea aria-label="검사할 글" placeholder="여기에 글을 쓰거나 붙여 넣어요." spellcheck="false"></textarea><div class="sp-m"><span class="m" aria-live="polite"></span><span class="n"></span></div><div class="sp-b">{go}</div></div>'
         '<div><img src="img/write.webp" alt="" width="640" height="480"><ul class="sp-k"><li>이름, 주소, 전화번호는 쓰지 않아요.</li><li>고쳐 준 까닭을 읽고 내 손으로 고쳐요.</li><li>검사기도 틀릴 수 있어요. 헷갈리면 사전을 찾아요.</li></ul></div></section>'
         f'<section class="sp-d"><img src="img/dict.webp" alt="" width="640" height="480"><div><h3>헷갈리는 낱말을 찾아요</h3><input type="text" aria-label="찾을 낱말" placeholder="예) 설거지" enterkeyhint="search" autocomplete="off"><div class="r">{dic}</div></div></section>'
         '<p class="sp-p">자주 틀리는 말은 연습해 두면 좋아요. <a href="../dictation/index.html">받아쓰기와 맞춤법 연습하기</a></p></div>')
    s = s[:i] + f'\n<!--sp-menu--><style>{CSS}</style>{b}<script>{js}</script><!--/sp-menu-->\n' + g.lstrip('\n') + s[j:]
    s = re.sub(r'<p class="sub">.*?</p>', '<p class="sub">글은 이 화면에 쓰고, 검사는 바깥 누리집이 새 창에서 해 줘요.</p>', s, count=1, flags=re.S)
    if s != old: OUT.write_text(s, encoding='utf-8')
    print('맞춤법 검사기', 'O' if s != old else '그대로')
if __name__ == '__main__': main()
