#!/usr/bin/env python3
"""키보드 그림 찍기: NODE_PATH=<three·esbuild가 있는 node_modules>:$(npm root -g) python3 _build/typing/kb3d/shoot.py → common/typing/img/kb/*.webp, kb3d/size.json(몸체 크기)"""
import base64, io, json, pathlib, subprocess, tempfile
from PIL import Image
H = pathlib.Path(__file__).resolve().parent; O = H.parents[2] / 'common/typing/img/kb'; O.mkdir(parents=True, exist_ok=True)
COL = {'5': '#FFA79C', '4': '#FFCB72', '3': '#9BDB90', 'l': '#97C1FC', 'r': '#C3ABF8', 't': '#F2EFE8', 'x': '#C9CDD6'}   # 손가락 색(page.css의 --f…와 같은 갈래)
NAMES = ['body', *(f'1_{c}' for c in '543lr'), '1_l_b', '1_r_b', '1.5_5', '1.75_5', '2_5', '2.25_5', '2.75_5', '6.25_t', '1.25_x']
JS = """const{chromium}=require('playwright'),es=require('esbuild'),fs=require('fs');(async()=>{const[,,d,src,names,col]=process.argv;es.buildSync({entryPoints:[src],bundle:true,format:'iife',outfile:d+'/r.js',nodePaths:process.env.NODE_PATH.split(':')});fs.writeFileSync(d+'/r.html','<body><script>window.COL='+col+'</script><script src="r.js"></script>');const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('pageerror',e=>console.error(e.message));await p.goto('file://'+d+'/r.html');const o={};for(const n of JSON.parse(names))o[n]=await p.evaluate(n=>shot(n),n);fs.writeFileSync(d+'/o.json',JSON.stringify(o));await b.close()})()"""
with tempfile.TemporaryDirectory() as d:
    (pathlib.Path(d) / 's.js').write_text(JS); subprocess.run(['node', d + '/s.js', d, str(H / 'kb.js'), json.dumps(NAMES), json.dumps(COL)], check=True); o = json.load(open(d + '/o.json'))
for n, v in o.items(): Image.open(io.BytesIO(base64.b64decode(v['url'].split(',')[1]))).save(O / f'{n}.webp', quality=90, method=6)
(H / 'size.json').write_text(json.dumps({k: round(x, 4) for k, x in o['body']['m'].items()})); print(o['body']['m'], sum(f.stat().st_size for f in O.glob('*.webp')) // 1024, 'KB')
