#!/usr/bin/env python3
"""종이접기 교실(break/origami/class.html)의 화면 모양과 글꼴. 글이나 그림은 그 HTML에서 고치고, 모양을 바꾸거나 글자를 더했으면 이것을 다시 돌림(인쇄는 그대로)
    python3 _build/origami/class_room.py"""
import re,sys,pathlib
R=pathlib.Path(__file__).resolve().parents[2]
sys.dont_write_bytecode=True; sys.path.insert(0,str(R/'_build/break')); import kit
p=R/'break/origami/class.html';s=p.read_text(encoding='utf-8')
s=re.sub(r'<style id="cls-room">.*?</style>\n?','',s,flags=re.S)
s=s.replace('수준별 자료</p>','수준별 자료예요.</p>').replace('>← 종이접기 방으로<','>종이접기 방으로<')
CSS='''@media screen{:root{--bg:light-dark(#E8EFF6,#151B25);--soft:light-dark(#fff,#1f2836);--line:light-dark(#C9D4E0,#3a4556);--ink:light-dark(#1B2434,#eef0f5);--blue:light-dark(#22375C,#8FB2EA);--mut:light-dark(#4E5768,#b7c1d0)}
body,body :is(h1,h2,h3,button,.stepno){font-family:BK,"Pretendard Variable",Pretendard,"Apple SD Gothic Neo","Malgun Gothic",sans-serif}body{word-break:keep-all;letter-spacing:-.01em}body :is(h1,h2,h3){font-weight:800;letter-spacing:-.035em}
.wrap{max-width:none;padding:0 clamp(18px,4.2vw,84px)}
.sitebar{background:light-dark(#fff,#1a212d);font-size:16px}.sitebar .wrap{min-height:56px;gap:2px 24px}.sitebar a{color:var(--mut);font-weight:600}.sitebar a:is(:hover,:focus-visible){color:var(--ink)}
header{background:none;color:var(--ink);padding:clamp(18px,1.8vw,32px) 0 0}header h1{font-size:clamp(32px,3.1vw,54px);line-height:1.15}header p{margin:8px 0 14px;max-width:none;color:var(--mut);font-size:clamp(17px,1.2vw,20px)}
nav{gap:0 26px;border-bottom:1px solid var(--line)}nav button{padding:0;min-height:50px;border-radius:0;color:var(--mut);font-size:clamp(18px,1.35vw,22px);font-weight:650;border-bottom:4px solid transparent}nav button:hover{color:var(--ink)}nav button[aria-selected=true]{background:none;color:var(--blue);font-weight:800;border-color:var(--blue)}
section.view{padding:14px clamp(18px,4.2vw,84px) 40px}
.chips{gap:0 20px;margin-bottom:10px}.chip{border:0;border-radius:0;background:none;padding:0;color:var(--mut);font-weight:600;font-size:17px}.chip:hover{color:var(--ink)}.chip[aria-pressed=true]{background:none;color:var(--blue);font-weight:800;text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:8px}
.cards{display:flex;flex-wrap:wrap;gap:12px clamp(4px,.6vw,14px);margin-bottom:clamp(14px,1.6vw,28px)}.card{flex:1 1 84px;max-width:140px;border:0;border-radius:0;background:none;padding:0 2px 8px;gap:6px;text-align:center;align-content:start;border-bottom:5px solid transparent}.card svg{background:light-dark(#0000,#fff);height:clamp(66px,5.4vw,100px);transition:transform .2s}.card:hover svg{transform:translateY(-4px)}.card .an{display:none}.card :is(.lv,small){display:none}.card b{font-size:15px;font-weight:650;line-height:1.35;text-wrap:balance}.card[aria-current=true]{box-shadow:none;border-color:var(--blue)}.card[aria-current=true] b{font-weight:800}
.viewer{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:clamp(24px,3.6vw,72px)}.stage{border:0;border-radius:6px;background:#fff;max-height:calc(100dvh - 90px);width:min(100%,calc(100dvh - 90px));justify-self:center;box-shadow:0 1px 2px #1b243422,0 26px 44px -28px #1b243477}@media(max-width:760px){.viewer{grid-template-columns:minmax(0,1fr)}}
.stepno{top:16px;left:20px;background:none;color:#1B2434;padding:0;font-size:24px;font-weight:800}
.side .lv{background:none!important;color:var(--mut);padding:0;font-size:17px;font-weight:700}.side h2{margin:0 0 6px;font-size:clamp(30px,2.7vw,46px)}.meta{opacity:1;color:var(--mut);font-size:16.5px;margin-bottom:18px}
.say{background:none;padding:0;border-radius:0;font-size:clamp(23px,2vw,34px);font-weight:750;line-height:1.45;letter-spacing:-.03em;min-height:3em;text-wrap:pretty}
.warn{margin:0 0 16px;padding:0;background:none;font-size:17px;line-height:1.55;color:var(--ink)}.warn::before{color:light-dark(#9A4B12,#f0b27a)}.res{background:none;padding:0;font-size:16.5px}.res svg{border:0;border-radius:4px}
.ctrl{margin-top:20px}.ctrl button{min-height:62px;font-size:20px;font-weight:750}.prev{background:none}.prev:hover{background:light-dark(#1b243412,#ffffff14)}.next{background:light-dark(#22375C,#8FB2EA);color:light-dark(#fff,#10151E);border-radius:12px!important}
.dots{gap:0 4px}.dots button{flex:1 1 30px;max-width:64px;width:auto;height:44px;border:0;border-bottom:5px solid var(--line);border-radius:0;background:none;font-size:16px;font-weight:650;color:var(--mut)}.dots button[aria-current=true]{background:none;border-color:var(--blue);color:var(--blue);font-weight:800}.legend{font-size:15.5px;color:var(--mut)}
#v-learn .box{border:0;border-top:1px solid var(--line);border-radius:0;background:none;padding:16px 0 0;margin-top:16px;font-size:17px;line-height:1.6}#v-learn .box h3{font-size:18px}
.page,.sheet{border:0;box-shadow:0 1px 2px #1b243422,0 26px 44px -28px #1b243477}.pctl{background:none;padding:0;gap:6px}
footer{opacity:1!important;color:var(--mut)}footer a{color:inherit}}'''
t=re.sub(r'data:[^"\')]+','',s); f=kit.font(t+CSS)
i=s.rfind('<footer style=')
s=s[:i]+f'<style id="cls-room">{f}\n{CSS}</style>\n'+s[i:]
p.write_text(s,encoding='utf-8')
