#!/usr/bin/env python3
"""탐구 실험관 · 감염병과 건강한 생활 — src/ 조각을 합쳐 HTML 한 장으로.
   python3 build.py [출력 경로]  (기본: 저장소 grade3/science/explore/germlab.html)"""
import os,sys,re
D=os.path.dirname(os.path.abspath(__file__));S=os.path.join(D,'src')
r=lambda n:open(os.path.join(S,n),encoding='utf-8').read()
out=sys.argv[1] if len(sys.argv)>1 else os.path.join(D,'..','..','..','grade3','science','explore','germlab.html')
ic=lambda body:'<svg class="lb-ic" viewBox="0 0 24 24" aria-hidden="true">'+body+'</svg>'
page=r('page.html')
C=lambda n:open(os.path.join(D,'..','common',n),encoding='utf-8').read()
js=r('data.js')+'\n'+r('draw.js')+'\n'+r('app_head.js')+r('scene3d.js')+'\n'+C('kit3d.js')+'\n'+r('app_body.js')
rep={'{{CSS}}':r('app.css')+C('design.css'),'{{CONTACTCSS}}':r('contact-css.html'),'{{CONTACT}}':r('contact.html'),'{{JS}}':js,
 '{{IC_HOME}}':ic('<path d="M3.5 10.5 12 3.8l8.5 6.7"/><path d="M5.5 9.2V20h13V9.2"/><path d="M10 20v-5.5h4V20"/>'),
 '{{IC_LIST}}':ic('<rect x="5.2" y="5" width="13.6" height="15.2" rx="2"/><path d="M9 3.8h6v2.6H9ZM8.8 11.2h6.4M8.8 14.8h4.4"/>'),
 '{{IC_GRID}}':ic('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
 '{{IC_LOCK}}':ic('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>')}
for k,v in rep.items():page=page.replace(k,v)
assert '{{' not in page
# 이모지·금지 글 점검
bad=[c for c in page if 0x1F000<=ord(c)<=0x1FAFF or 0x2600<=ord(c)<=0x27BF]
assert not bad,('emoji',set(bad))
for w in ['다음','다시 하기']:
    for m in re.finditer(r'<button[^>]*>([^<]*(?:<[^/][^>]*>[^<]*)*)</button>',page):
        assert w not in m.group(1),(w,m.group(0)[:80])
# 쓰지 않을 말(3학년 2학기 4단원 범위 밖 — 지도서 330쪽 단원 유의점: 병원체의 종류·면역반응은 다루지 않음,
# 세균·곰팡이·바이러스는 후속 단원 용어라 정의하지 않음, 감염병 이름·증상 암기 X, 배양 온도 수치 X, '변인 통제'라는 말은 쓰지 않음)
chk=page.replace(C('kit3d.js'),'')   # 공용 틀의 주석·물체 이름(온도계 등)은 화면에 나오지 않음
for w in ['세균','균','바이러스','곰팡이','미생물','대장균','포도상','살모넬라','콜로니','집락','배양','항생','면역','항체','백신','변인','조건 통제',
          '°C','℃','도씨','코로나','독감','이(가)','을(를)','은(는)','이라고(라고)']:
    assert w not in chk,('forbidden',w)
open(out,'w',encoding='utf-8').write(page)
print('wrote',out,len(page.encode()),'bytes')
