#!/usr/bin/env python3
"""탐구 체험관 · 보이지 않는 병원체의 여행 — src/ 조각을 합쳐 HTML 한 장으로.
   python3 build.py [출력 경로] → 그다음 저장소 루트에서 python3 _build/theme/apply_content_theme.py grade3/science/explore/germ.html
   app.js = 내용·장면 차례·모형·미션(원래 그림 포함), stage3d.js = 입체 종이 인형 무대, stage.css = '실험 무대' 화면"""
import os,sys
D=os.path.dirname(os.path.abspath(__file__));r=lambda n:open(os.path.join(D,'src',n),encoding='utf-8').read()
out=sys.argv[1] if len(sys.argv)>1 else os.path.join(D,'..','..','..','grade3','science','explore','germ.html')
js=r('app.js');mark='buildScenes();loadScene(0);'
assert js.count(mark)==1
js=js.replace(mark,r('stage3d.js').replace('/*ROOMS*/',r('rooms3d.js')+'\n'+r('rooms_more.js'))+'\n'+mark)
page=r('page.html').replace('{{CSS}}',r('app.css')+'\n'+r('stage.css')).replace('{{JS}}',js)
assert '{{' not in page
open(out,'w',encoding='utf-8').write(page);print('wrote',len(page.encode()))
