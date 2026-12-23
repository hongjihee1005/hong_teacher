#!/usr/bin/env python3
"""실험관 하나에 새 디자인(design.css)과 입체 틀(kit3d.js)을 붙임. 여러 번 실행해도 안전.
   python3 common/adopt.py force   → src/scene3d.js(LAB3)를 쓴 뒤 build.py"""
import sys,os,re
D=os.path.dirname(os.path.abspath(__file__))
def adopt(n):
    L=os.path.join(D,'..',n);miss=[]
    p=os.path.join(L,'build.py');s=open(p,encoding='utf-8').read()
    if 'kit3d.js' not in s:
        a=re.search(r"js=r\('data.js'\).*?r\('app_body.js'\)[^\n]*",s,re.S)
        j=a.group(0);assert "r('app_head.js')" in j,j
        j2=j.replace("r('app_head.js')","r('app_head.js')+r('scene3d.js')+'\\n'+C('kit3d.js')+'\\n'",1).replace("+'\\n'++","+'\\n'+").replace("'\\n'+'\\n'+","'\\n'+")
        s=s.replace(j,"C=lambda n:open(os.path.join(D,'..','common',n),encoding='utf-8').read()\n"+j2,1)
        c=re.search(r"'\{\{CSS\}\}'\s*:\s*r\('app.css'\)",s);assert c,'css'
        s=s.replace(c.group(0),c.group(0)+"+C('design.css')",1)
        open(p,'w',encoding='utf-8').write(s)
    F={f:open(os.path.join(L,'src',f),encoding='utf-8').read() for f in ('app_body.js','draw.js')}
    def rep(name,rx,new,need=1):
        if any(new.split('%%')[0] and m in F[f] for f in F for m in [name]):return
        k=0
        for f in F:
            F[f],c=re.subn(rx,new,F[f],count=1);k+=c
            if c:break
        if not k and need:miss.append(name)
    rep('lb-mex',r"('단계 목록</button></div>';)",r"""\1
 {const m=GROUPS.map((t,q)=>{const L=v.steps.map((id,i)=>i).filter(i=>stepOf(i).g===q);return L.length?'<span class="lb-mg'+(stepOf(r.step).g===q?' lb-now':'')+'">'+t+'<span aria-hidden="true">'+L.map(i=>'<i class="'+(i===r.step?'lb-n':i<r.step||isDone(i)\&\&canGo(i)?'lb-d':'')+'"></i>').join('')+'</span></span>':''}).join('');h=h.replace('<div class="lb-mtop">','<div class="lb-mtop"><span class="lb-mex">실험 '+v.no+'</span>'+m)}""".replace(r'\&','&'))
    rep('S3.sync()',r"set\(el,over\+sv\);",r"set(el,over+sv);S3.sync();")
    rep('S3.intro(',r"function introPic\(no,k\)\{",r"function introPic(no,k){const p3=S3.intro(no,k);if(p3)return p3;")
    rep('S3.home(',r"function homeArt\(no\)\{",r"function homeArt(no){const p3=S3.home(no,'실험 '+no+' 처음 모습');if(p3)return p3;")
    rep('S3.sheet(',r"L\.push\(\[svg\(g,(cap|al\|\|cap),vb\),cap\]\)",r"L.push([S3.sheet(no,cap)||svg(g,\1,vb),cap])")
    F['app_body.js']=F['app_body.js'].replace('UI.fx={id,n:++UI.nonce};render','UI.fx={id,n:++UI.nonce,ms};render')
    for f in F:
        F[f]=re.sub(r"\(narrow\(\)\?'위의':'왼쪽의'\)","'위의'",F[f])
        open(os.path.join(L,'src',f),'w',encoding='utf-8').write(F[f])
    for f in ('app_body.js','data.js','draw.js'):
        for i,l in enumerate(open(os.path.join(L,'src',f),encoding='utf-8'),1):
            for m in re.finditer(r"[^'\"<>]*(왼쪽|오른쪽)( 위| 아래)?(의|에|에서)? ?(내 기록|그림|카드|기록|화면|단추)[^'\"<>]*",l):print('살펴볼 글',f,i,m.group(0)[:70])
    print(n,'빠진 곳:',miss or '없음')
for n in sys.argv[1:]:adopt(n)
