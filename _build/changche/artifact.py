#!/usr/bin/env python3
"""claude.ai 아티팩트 '창체 자료실'(선생님만 보는 판) 만들기 — 사이트 판을 그대로 쓰고 '만들기' 탭을 더함.

  CC_DEV=1 python3 -B build.py                 # 먼저 사이트 판을 최신으로
  python3 -B artifact.py 출력폴더               # index.html · data/deck.json · lib/ · voice/<묶음>.mp3 를 담음
  그다음 아티팩트에 publish_files 로 올림(한 번에 64MB까지라 voice는 나누어 올림).

사이트 판과 다른 점
  · 내려받기는 claude.ai 의 저장 창(downloads), '만들기' 탭은 db·sample·tts 를 씀(예전 아티팩트와 같음)
  · 학생용 화면과 도구(포스터·골든벨 …)는 사이트 주소로 새 창에서 엶
"""
import json, re, shutil, sys
from pathlib import Path
H = Path(__file__).resolve().parent
R = H.parent.parent
P = R / 'project' / 'changche'
BASE = 'https://hongjihee1005.github.io/hong_teacher2/project/changche/'


def main(out):
    out = Path(out); out.mkdir(parents=True, exist_ok=True)
    s = (P / 'index.html').read_text('utf-8')
    def rep(a, b, n=1):
        nonlocal s
        assert s.count(a) == n, (s.count(a), a[:90])
        s = s.replace(a, b)
    # 이름과 찾기 글
    s, k = re.subn(r'<title>.*?</title>', '<title>창체 자료실</title><meta name="claude:search" content="초등 1~6학년 창의적 체험활동(범교과) 수업 자료실. 학년과 분야로 차시를 찾아 영상, 수업용 PPT, 학습지를 보고 한글·워드·파워포인트로 내려받고, 만들기 탭에서 새 묶음을 만든다. 흰 판에 차시 제목이 목차처럼 놓인 화면.">', s, count=1); assert k == 1
    # 사이트로 가는 줄
    rep('<a class="back" href="../index.html">← 교육 프로그램</a>', '')
    rep('</head>', '<style id="cc-art">.top .tabsTop{display:flex;gap:4px}.top .tabsTop button{border:0;border-radius:0;background:none;border-bottom:3px solid transparent;padding:8px 12px}.top .tabsTop button.on{background:none;border-bottom-color:#F6F1E8}#hj-home,a.tolist{display:none!important}</style></head>')
    # 학생용 화면·도구는 사이트 주소로
    rep("const PLAY=SITE?'':'https://hongjihee1005.github.io/hong_teacher/project/changche/';", f"const PLAY='{BASE}';")
    s, k = re.subn(r"const play=\(\)=>[^;]+;", f"const play=()=>'{BASE}';", s); assert k == 1, k
    rep('<a class="cm-plan" href="${u}">', f'<a class="cm-plan" href="{BASE}${{u}}" target="_blank" rel="noopener">')
    rep('<a href="${esc(u)}" target="_blank" rel="noopener">${n}</a>', f'<a href="{BASE}${{esc(u)}}" target="_blank" rel="noopener">${{n}}</a>')
    rep('${SITE?`<details class="vdd vr"><summary>이어서 하기', '${SITE&&!set.own?`<details class="vdd vr"><summary>이어서 하기')
    rep("'../../common/lib/", "'lib/", 2)
    # 만들기 탭과 자료실(db) 잇기
    rep("const m=!S.cur&&S.ready;document.body.classList.toggle('cc-menu',m);document.body.classList.toggle('cc-view',!!S.cur)",
        "const lt=S.tab!=='make',m=lt&&!S.cur&&S.ready;document.body.classList.toggle('cc-menu',m);document.body.classList.toggle('cc-view',lt&&!!S.cur)")
    rep("S.tab=d.tab;S.les=0;S.slide=0;S.kind='ws';", "S.tab=d.tab;S.cur=null;S.les=0;S.slide=0;S.kind='ws';")
    rep("history.replaceState(null,'',location.pathname)", "history.replaceState(null,'','#')")
    a, b = s.index("  S.dl={save:async({filename,data})=>{/* 한글 파일 이름은"), s.index("  const [h,hn]=location.hash.slice(1).split('/')")
    s = s[:a] + s[b:]
    rep("S.ready=true;render();return}\n const C=window.claude;", "S.ready=true;render()}\n const C=window.claude;")
    rep("S.sets=sn.docs.map(d=>d.data()).filter(x=>x&&Array.isArray(x.lessons));if(!(",
        "{const own=sn.docs.map(d=>({...d.data(),own:1})).filter(x=>Array.isArray(x.lessons)),ids=new Set(own.map(x=>x.id));S.sets=[...SITE.sets.filter(x=>!ids.has(x.id)),...own]}if(!own0(sn)&&!(")
    rep("const dpath=()=>", "let first0=1;const own0=sn=>{const f=first0&&!sn.docs.length;first0=0;return f};/* 자료실에 더 올린 것이 없으면 화면을 다시 그리지 않음 */\nconst dpath=()=>")
    rep("if(S.owner)S.tab='make';", "")
    # 녹음은 묶음마다 한 파일로 합치고(582개 → 100개) 볼 때 그 차시만 잘라 씀, 찾기·상황·OX는 한 파일로
    for d in ('voice', 'data'): shutil.rmtree(out / d, ignore_errors=True); (out / d).mkdir()
    off = {}
    for f in sorted((P / 'voice').glob('*.mp3'), key=lambda f: (f.stem.rsplit('-', 1)[0], int(f.stem.rsplit('-', 1)[1]))):
        sid, n = f.stem.rsplit('-', 1); o = out / 'voice' / f'{sid}.mp3'; b0 = o.stat().st_size if o.exists() else 0
        with o.open('ab') as w: w.write(f.read_bytes())
        off.setdefault(sid, {})[n] = [b0, o.stat().st_size]
    decks = {f.stem: json.loads(f.read_text('utf-8')) for f in (P / 'deck').glob('*.json')}
    (out / 'data' / 'deck.json').write_text(json.dumps(decks, ensure_ascii=False, separators=(',', ':')), 'utf-8')
    rep("fetch(`deck/${sidOf(set)}.json`).then(r=>{if(!r.ok)throw 0;return r.json()})", "DECKS().then(o=>{const r=o[sidOf(set)];if(!r)throw 0;return r})")
    rep("const FULL=new Map();", "let DK=null;const DECKS=()=>DK||(DK=fetch('data/deck.json').then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{DK=null;throw e}));\nconst VOFF=" + json.dumps(off, separators=(',', ':')) + ",VB=new Map();const vget=async(sid,n)=>{const k=sid+'-'+n;if(VB.has(k))return VB.get(k);const o=VOFF[sid]&&VOFF[sid][n];if(!o)throw new Error('녹음 없음');const r=await fetch(`voice/${sid}.mp3`);if(!r.ok)throw new Error('녹음 '+r.status);const b=await r.blob();for(const m in VOFF[sid])VB.set(sid+'-'+m,URL.createObjectURL(b.slice(...VOFF[sid][m],'audio/mpeg')));return VB.get(k)};\nconst FULL=new Map();")
    rep("src:v?`voice/${sidOf(set)}-${S.les+1}.mp3`:'',", "src:v?'v':'',get:v?((a,b)=>()=>vget(a,b))(sidOf(set),S.les+1):null,")
    rep("await fetch(`voice/${sidOf(set)}-${S.les+1}.mp3`)", "await fetch(await vget(sidOf(set),S.les+1))")
    rep("if(!au){au=new Audio(o.src)", "if(o.get&&!au){let u='';try{u=await o.get()}catch(e){}if(!play||au)return;if(u)o.src=u}if(!au){au=new Audio(o.src)")
    (out / 'index.html').write_text(s, 'utf-8')
    (out / 'lib').mkdir(exist_ok=True)
    for f in ('jszip.min.js', 'pptxgen.bundle.js'): shutil.copy(R / 'common' / 'lib' / f, out / 'lib' / f)
    print(out, len(s))


if __name__ == '__main__': main(sys.argv[1])
