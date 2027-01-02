"""온라인 수학 문화관(online/math-museum/index.html, 2027-01-02 선생님 요청 '온라인 배움터 안에 넣자'). python3 -B _build/online/museum/build.py
flat.html(평면 화면과 방마다의 활동) + src/(3D 전시관) → index.html 한 장. index.html을 직접 고치지 말 것.
online/math-museum/의 art/(명화 9)·games/(게임 12, HTML이 원본)·lib/(three.js 0.188 묶음, 작품 그림 pics.js)는 그 폴더의 파일이 원본. lib/mark.js(3D 그림 안의 로고)는 `build.py mark <esbuild>`로 다시 만듦."""
import base64, re, subprocess, sys
from pathlib import Path
H=Path(__file__).resolve().parent;ROOT=H.parents[2];D=ROOT/'online/math-museum';MK=ROOT/'_build/mark3d'
if sys.argv[1:2]==['mark']:
    U='data:image/webp;base64,'+base64.b64encode((MK/'logo.webp').read_bytes()).decode();k=7
    for c in U:k=(k*31+ord(c))%2**32
    t=MK/'_museum.mjs';t.write_text(f"import {{ make }} from './core.js';\nwindow.HJRenderer = make(THREE, '{U}', {k});\n",'utf-8')
    r=subprocess.run([sys.argv[2],str(t),'--bundle','--minify','--format=iife','--charset=utf8'],capture_output=True,text=True);t.unlink()
    if r.returncode:sys.exit(r.stderr)
    (D/'lib/mark.js').write_text('/* 초등교사 홍지희 로고 — _build/mark3d */\n'+r.stdout,'utf-8')
s=(H/'flat.html').read_text('utf-8');rd=lambda f:(H/'src'/f).read_text('utf-8')
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
IC=dict(x='<path d="M6 6l12 12M18 6L6 18"/>',back='<path d="M15 5l-7 7 7 7"/>',next='<path d="M9 5l7 7-7 7"/>',map='<path d="M9 4L3 6.500v13.500l6-2.500 6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20"/>',
hand='<path d="M8 13V5.500a1.500 1.500 0 013 0V11V4a1.500 1.500 0 013 0v7V6a1.500 1.500 0 013 0v8c0 4-2.500 7-6 7-3 0-4.500-1.500-6-4l-2-3.500c-.8-1.500 1-2.700 2.200-1.500z"/>',
book='<path d="M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500V20"/>',flat='<rect x="3.500" y="5" width="17" height="12" rx="2"/><path d="M9 20.500h6"/>',
eye='<path d="M2.500 12C5 7.500 8.300 5.500 12 5.500s7 2 9.500 6.500c-2.500 4.500-5.800 6.500-9.500 6.500S5 16.500 2.500 12z"/><circle cx="12" cy="12" r="3"/>',lap='<path d="M20 12a8 8 0 11-2.500-5.800M20 3.500v4.500h-4.500"/>',stop='<rect x="6.500" y="6.500" width="11" height="11" rx="2"/>',
check='<path d="M5 12.500l4.500 4.500L19 7.500"/>',dice='<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01"/>',reset='<path d="M4 12a8 8 0 102.500-5.800M4 3.500v4.500h4.500"/>',
bulb='<path d="M9 17c0-2-3-3.500-3-7.500a6 6 0 0112 0c0 4-3 5.500-3 7.500zM10 20.500h4"/>',turn='<path d="M4 9c2-3 5-4.500 8-4.500 4.500 0 8 3 8 7.500s-3.500 7.500-8 7.500c-3 0-5.500-1-7-3M4 4v5h5"/>',flip='<path d="M12 3.500v17M9 7l-5.500 10H9zM15 7l5.500 10H15z"/>',
undo='<path d="M8.500 5L4 9.500 8.500 14M4 9.500h10a5.500 5.500 0 010 11h-3"/>',image='<rect x="3.500" y="4.500" width="17" height="15" rx="2.500"/><path d="M4 17l5-5 4 4 2.500-2.500 4.500 4.500M15.500 9h.01"/>',split='<path d="M12 3.500L3.500 19.500h17zM7.800 11.500h8.400L12 19.500z"/>',
join='<path d="M3 12h6M21 12h-6M6 8.500L9.500 12 6 15.500M18 8.500L14.500 12l3.500 3.500"/>',open='<path d="M13.500 4.500h6v6M19 5l-8.500 8.500M10 5.500H5.500v13h13V14"/>',play='<path d="M8 5l11 7-11 7z"/>')
def icons():
    from urllib.parse import quote
    return ''.join('[data-i=%s]{--i:url("data:image/svg+xml,%s")}'%(k,quote('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+v+'</svg>',safe="/ =:'")) for k,v in IC.items()).replace('[data-i=stop]','#lap[aria-pressed=true]')
R('<div id="bar"><button id="bh" hidden>복도</button><button id="bp" class="sq" aria-label="이전 방" hidden>‹</button><b id="bn">온라인 수학 문화관</b><button id="bx" class="sq" aria-label="다음 방" hidden>›</button><button id="mapb" class="r">안내도</button></div>','<div id="bar"><button id="bh" data-i="back" hidden>복도</button><div class="cap"><button id="bp" class="sq" data-i="back" aria-label="이전 방" hidden></button><b id="bn">온라인 수학 문화관</b><button id="bx" class="sq" data-i="next" aria-label="다음 방" hidden></button></div><button id="mapb" class="r">안내도</button></div>')
R("$('mapb').textContent=`안내도 ${cnt()}/15`","$('mapb').innerHTML=`안내도 <i>${cnt()}/15</i>`")
R('</style></head>',rd('tour3.css')+rd('menu.css')+rd('map.css')+rd('room.css')+icons()+'</style></head>');s=re.sub(r'<title>.*?</title>','<title>온라인 수학 문화관 | 초등교사 홍지희</title>',s,count=1)
s=re.sub(r'<meta name="claude:search"[^>]*>','<meta name="description" content="초등학생이 3D 공간을 걸으며 구경하는 온라인 수학 문화관. 방마다 커다란 입체 작품과 만져 보는 활동이 있고, 놀이방에는 게임 열두 가지가 있어요."><meta name="hj-notheme" content="1">',s,count=1);assert 'hj-notheme' in s
R('<div id="walk"','<canvas id="scene" tabindex="0" role="application" aria-label="3D 전시관. 방향키로 걷고 엔터로 들어갑니다. 안내도에서 방을 바로 고를 수도 있습니다."></canvas><div id="fade"></div><div id="pad" aria-hidden="true"><i></i></div><button id="eye" data-i="eye" aria-pressed="false">내 눈으로</button><div id="intro"></div><div id="cap3"><h2 id="c3h"></h2><p id="c3p" aria-live="polite"></p><div class="stp" id="c3d" role="group" aria-label="보는 자리"><button data-i="check"><b>1</b></button><button data-i="check"><b>2</b></button><button data-i="check"><b>3</b></button></div><button class="inf" id="c3i" data-i="book">자세한 설명</button></div><section id="play" aria-labelledby="ph"><h2 id="ph" tabindex="-1"></h2><div class="tl"><button id="phow" data-i="hand" aria-expanded="true" aria-controls="pd">하는 방법</button><button id="phi" data-i="book">자세한 설명</button><button id="pfl" data-i="flat">평면 화면</button></div><p id="pd"></p><div id="pc"></div><div class="msg" id="pm2" role="status"></div></section><dialog id="info" aria-labelledby="ih"><div class="hd"><h2 id="ih"></h2><button id="ix">닫기</button></div><div id="ib"></div></dialog>\n<div id="walk"')
R('<dialog id="md" aria-label="안내도"><div class="hd"><h2>안내도</h2><b id="count"></b><button id="reset">도장 지우기</button><a href="#teacher">선생님께</a><button id="mx">닫기</button></div><nav class="house" id="house" aria-label="전시실"></nav></dialog>','<dialog id="md" aria-labelledby="map_mt"><div class="hd"><h2 id="map_mt" tabindex="-1" autofocus>안내도</h2><div class="pr"><div><i id="map_cbar"></i></div><span id="count"></span></div><button id="map_x" data-i="x" aria-label="닫기"></button></div><div class="mb"><div class="ring"><svg id="map_rg" viewBox="-201 -201 402 402" aria-hidden="true"></svg><div class="hub"><span id="map_hs"></span><b id="map_hn"></b><a id="map_hg"></a></div></div><nav id="house" aria-label="전시실"></nav><div class="ft"><a href="#teacher" data-i="book">선생님께</a><button id="map_rs" data-i="reset">도장 지우기</button><div id="map_rq" hidden><span>정말 지울까요?</span><button id="reset">지우기</button><button id="map_rn">그대로 두기</button></div></div></div></dialog>')
R("$('mx').onclick=()=>$('md').close()","$('map_x').onclick=()=>$('md').close()");m1=s.index('const house=()=>{');m2=s.index('\n',m1);assert s[m1:m2].endswith('관람 도장 ${n} / 15`};');s=s[:m1]+rd('map.js')+s[m2:]
R('<body class="hallon">','<body class="hallon load">');s=re.sub(r'복도에서 화면을 밀거나.*?바로 고르게 하세요\.','전시관에서 양쪽 화살표나 방향키로 걷고, 화면을 밀면 둘러봅니다. 오른쪽 아래 둥근 손잡이를 밀면 마음대로 걸을 수 있고, 문 안으로 걸어 들어가거나 문을 누르면 방으로 들어갑니다. ‘내 눈으로’를 누르면 아이 눈높이에서 보입니다. 방에서는 화면을 밀거나 1, 2, 3 단추를 눌러 작품 둘레를 돌며 봅니다. 두 손가락으로 벌리면 가까이 보입니다. 다 본 다음 ‘만져 보기’를 누르면 그 자리에서 입체를 누르고 끌고 던지며 활동합니다. 방마다 ‘자세한 설명’에 유래, 원리, 생활 속 예, 낱말 풀이가 있습니다. 키보드만 쓰거나 3D가 어려운 학생은 ‘평면 화면’을 누르면 됩니다. 시간이 짧으면 안내도에서 바로 고르게 하세요. 3D를 켤 수 없는 기기에서는 평면 복도로 열립니다.',s,count=1)
R('aria-label="왼쪽으로 걷기">‹<','data-i="back" aria-label="왼쪽으로 걷기"><');R('aria-label="오른쪽으로 걷기">›<','data-i="next" aria-label="오른쪽으로 걷기"><')
R('<button id="ent"></button>','<button id="ent"></button><button id="lap" data-i="lap" aria-pressed="false">한 바퀴</button>')
R("const views=[...ids,'teacher']","let G3=0,move3;const views=[...ids,...ids.flatMap(i=>[i+'-do',i+'-flat']),'teacher']")
R("views.forEach(v=>$(v).classList","[...ids,'teacher'].forEach(v=>$(v).classList");R("const move=async to=>{","const move=async to=>{if(G3)return move3(to);")
R("addEventListener('keydown',e=>{if(at||","addEventListener('keydown',e=>{if(G3||at||")
R("who();paint();at=goal=want()","who();paint();G3=start3();if(G3){document.body.classList.add('g3');goal=want();size3();move3(goal);return}at=goal=want()")
R('\nconst body=(k,c,s)=>','\n'+rd('people.js')+'const body=(k,c,s)=>')
s=s.replace('// ---- 걸어 다니는 문화관',rd('info.js')+'\n'+rd('kr.js')+'\n// ---- 걸어 다니는 문화관',1)
assert s.count('G3=start3();if(G3){')==1;s=s.replace('G3=start3();if(G3){','G3=start3();if(G3){$("ent").before($("eye"));$("c3i").onclick=$("phi").onclick=()=>openInfo(goal.replace(/-(do|flat)$/,""));')
i=s.index("who();paint();G3=start3()");j=s.index('}</script>',i)
tail=s[i:j].rstrip();assert tail.endswith('}');tail=tail[:-1]  # 함수로 감싸 return 을 쓸 수 있게
pre="let size3;function start3(){if(!window.THREE||!window.PICS)return 0;try{\n"+rd('pieces.js')+rd('person.js')+rd('bake.js')+rd('tour3.js').replace('/*PLAY*/',rd('play.js')).replace("const move3=async","move3=async").replace("const size=()","const size=size3=()")+"\nreturn 1}catch(e){console.warn('3D를 켜지 못해 평면 복도로 보여 줍니다.',e);return 0}}\nconst boot=()=>{document.body.classList.remove('load');"
s=s[:i]+pre+tail+"};\nPromise.race([document.fonts?.load('700 40px \"IBM Plex Sans KR\"','가온라인 수학'),new Promise(r=>setTimeout(r,1500))]).catch(()=>0).then(boot)}\n"+s[j:]
k=s.rindex('<script>\n{') if '<script>\n{' in s else None
m=s.index('<script>\n{');s=s[:m]+'<script src="lib/three.js"></script><script src="lib/pics.js"></script>'+s[m:]
# 누리집에 맞추기: 배움터로 돌아가는 단추 · 3D 그림 안의 로고 · 만든 사람과 연락처
R('<div id="bar"><button id="bh"','<div id="bar"><a id="ol" data-i="back" href="../index.html">온라인 배움터</a><button id="bh"')
R("new V.WebGLRenderer({canvas:cv,antialias:true})","new HJRenderer({canvas:cv,antialias:true})")
R('<script src="lib/three.js"></script>','<script src="lib/three.js"></script><script src="lib/mark.js"></script>')
R('</style></head>',(H/'src/site.css').read_text('utf-8')+'</style></head>')
LG='<img class="hj-lg" src="data:image/webp;base64,'+base64.b64encode((ROOT/'_build/logo/logo96.webp').read_bytes()).decode()+'" alt="" width="26" height="26" style="display:block;flex:none;border-radius:50%">'
def logo(t):
    """화면 글자 로고('홍' 네모)를 선생님 얼굴 로고로"""
    t,n=re.subn(r"I='<svg viewBox=\"0 0 40 40\".*?</svg>'",lambda m:"I='"+LG+"'",t,flags=re.S);t=t.replace("textContent==='홍'+T","textContent===T").replace("querySelector('svg rect')","querySelector('img.hj-lg')").replace('height:24px!important','height:26px!important');return t,n
s,n=logo(s);assert n==1,n
for g in(D/'games').glob('*.html'):   # 게임은 그 파일이 원본. 로고와 만든 곳 표시만 맞춤
    o=t=g.read_text('utf-8');t,_=logo(t);t=re.sub(r'<meta name="claude:search"[^>]*>\n?','<meta name="hj-notheme" content="1">',t)
    if t!=o:g.write_text(t,'utf-8')
i=s.index('<section class="band" id="teacher">');i=s.index('</section>',i)
s=s[:i]+'<div class="mkr"><p>만든 사람: 초등교사 홍지희</p><p class="hj-contact"><a href="mailto:hongjihee1005@gmail.com">hongjihee1005@gmail.com</a> <a href="https://www.youtube.com/@hongjihee1005" target="_blank" rel="noopener">유튜브 @hongjihee1005</a> <a href="../../copyright.html">저작권 안내</a></p></div>'+s[i:]
for u in re.findall(r'(?:src|href)="((?!https?:|#|data:|mailto:|\$)[^"$+]+)"',s):assert(D/u).resolve().exists(),u
(D/'index.html').write_text(s,'utf-8');print('온라인 수학 문화관',len(s)//1024,'KB')
