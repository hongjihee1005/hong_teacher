#!/usr/bin/env python3
"""'📺 유튜브 영상' 페이지(youtube/index.html) 만들기 — 유튜브 채널 @hongjihee1005 연동

    python3 _build/youtube/fetch.py     # 채널에서 새 목록 받기(인터넷 필요, 실패하면 이전 목록 사용)
    python3 _build/youtube/build.py     # channel.json → youtube/index.html (+ 메뉴 디자인 apply_theme)

자료는 channel.json(fetch.py가 만듦). HTML을 직접 고치지 마세요.
화면(2026-12-31 '유튜브에 업로드 된 동영상 연결해줘'): 위에서 과목(새 영상·수학·과학·사회와 역사·그 밖)을 고르면 왼쪽에 묶음, 오른쪽에 영상.
묶음은 아래 LISTS의 제목 꼴로 나누고(재생목록에 없는 수업 영상 others도 함께), 어디에도 안 드는 학생용 재생목록은 그 이름 그대로 한 묶음.
같은 편을 두 번 올린 것은 한 번만, 번호가 있으면 번호 차례. 영상을 누르면 이 화면에서 바로 재생(youtube-nocookie 퍼가기).
학생이 보는 쪽이라 선생님·학부모용(ADULT)은 싣지 않고, '새 영상'에도 묶음에 든 수업 영상만 나옴 — 가족·학생 이름이 든 개인 영상이 저절로 실리지 않게.
"""
import html, json, pathlib, re, subprocess, sys

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / "youtube/index.html"
SHELL = ROOT / "_build/video3"
sys.path.insert(0, str(SHELL))
import build as B, build_hist as HS, ch as CHN   # 영상 메뉴 모양(vx-…) · 한국사 편 맞추기 · 채널 자료
CH = "https://www.youtube.com/@hongjihee1005"
STUDENT = ("수학", "과학", "분수", "학습자료", "엔트리", "이야기 만드는 선생님", "개념", "큐브", "한국사", "역사", "세계사", "지리", "사회", "국어", "음악")   # 재생목록 제목에 이 낱말이 있으면 학생용
ADULT = ("교사연수", "[교사", "학부모", "노동요", "[IB]", "아이와 함께", "[메타버스", "연포초", "교육활동")   # 어느 묶음에서든 뺌(선생님·학부모용, 개인)
SUBJ = [("m", "수학"), ("k", "과학"), ("s", "사회와 역사"), ("e", "그 밖")]
# (과목, 이름, 제목 꼴, 사이트 안 단원별 쪽) — 앞에서부터 맞는 것 하나에 들어감. 한 편도 없으면 안 보임
LISTS = [
    ("m", "개념 차근차근", r"개념\s*차근차근", ""),
    ("m", "3학년 수학", r"\d+화 ", "grade3/math/videos"),
    *[("m", f"{g}학년 수학", rf"{g}학년 ?\d+화", f"grade{g}/math/videos") for g in (4, 5, 6)],
    ("m", "분수 개념 익히기", r"(자연수이야기|분수준비|분수특별편)", "grade3/math/frac-videos"),
    *[("k", f"{g}학년 과학 교과 개념", rf"\[초{g} 과학 교과개념\]", f"grade{g}/science/videos") for g in (3, 4, 5, 6)],
    ("k", "3학년 과학 원리 돋보기", r"3학년 (\d+화|마인드맵)", "grade3/science/videos"),
    ("k", "과학 낱말 사전", r"\[?과학\s*낱말\s*사전", ""),
    ("s", "3학년 사회 교과 개념", r"\[교과 개념\]", "grade3/social/videos"),
    ("s", "4학년 사회 교과 개념", r"\[초4 사회 교과개념\]", "grade4/social/videos"),
    ("s", "3~4학년 사회 역사", r"\[3~4학년 사회 역사\]", "grade3/social/videos"),
    ("s", "3~4학년 우리 지리", r"\[3~4학년 우리 지리\]", "grade4/social/videos"),
    ("s", "3~4학년 쉬운 한국사", r"\[3~4학년 쉬운 한국사\]", "common/history"),
    ("s", "한국사 개념 돋보기", r"\[초등 한국사 개념 돋보기\]", "common/history"),
    ("s", "한국사 사건 돋보기", r"\[초등 한국사 사건 돋보기\]", "common/history"),
    ("s", "한국사 인물 돋보기", r"\[초등 한국사 인물 돋보기\]", "common/history"),
    ("s", "세계사 돋보기", r"\[초등 세계사 돋보기\]", "common/history"),
    ("s", "세계 문명문화 돋보기", r"\[초등 세계 문명문화 돋보기\]", "common/history"),
    ("s", "지리 돋보기", r"\[초등 지리 돋보기\]", "grade5/social/videos"),
    ("e", "이야기 만드는 선생님", r"\[이야기 만드는 선생님\]", ""),
]
ID = re.compile(r"^[\w-]{11}$")
PL = re.compile(r"^PL[\w-]{8,40}$")
e = html.escape


def check(d):
    err = []
    for v in CHN.videos(d):
        if not ID.match(v["id"]): err.append(f"영상 id 꼴이 아님: {v['id']}")
        if not v["title"]: err.append(f"제목 없음: {v['id']}")
    for p in d["playlists"]:
        if not PL.match(p["id"]): err.append(f"재생목록 id 꼴이 아님: {p['id']}")
    for x in err: print("[문제]", x)
    return not err


def nums(t):
    """차례를 정할 번호: 시리즈 대괄호를 뗀 제목 앞쪽의 숫자들(마인드맵은 뒤로)"""
    t = re.sub(r"^\[[^\]]*(개념|돋보기|역사|한국사|지리)\]", "", t)
    h = re.match(r"\D{0,12}\d+(\D{0,4}\d+)?(\D{0,4}\d+)?", t) if re.match(r"\D{0,12}\d+\s*(화|학년|차시|\.|\s|마인드맵)", t) else None
    return ("마인드맵" in t, [int(x) for x in re.findall(r"\d+", re.split(r"화|단원", h[0] + t[h.end():h.end() + 2])[0])] if h else [999])


def tidy(vids, name):
    """같은 편은 하나만(한국사 등은 편 맞추기로, '(확장)' 판을 고름), 번호 차례로. [(영상, 화면 번호)]"""
    got, order = {}, {}
    for i, v in enumerate(vids):
        r = HS.match(v["title"])
        k = r[:2] if r else re.sub(r"[\W_]|(?<!\d)0+(?=\d)", "", v["title"])
        if k in got and not (r and r[2] and "확장" not in got[k]["title"]): continue
        got[k] = v; order[k] = (False, [r[1]]) if r else nums(v["title"])
    if name == "과학 낱말 사전":                          # 학년, 학기(안 적혀 있으면 1학기), 단원
        f = lambda t, w, z: int((re.search(rf"(\d)\s*{w}", t) or [0, z])[1])
        order = {k: (False, [f(got[k]["title"], w, z) for w, z in (("학년", 9), ("학기", 1), ("단원", 9))]) for k in got}
    if name == "분수 개념 익히기":
        rank = ["자연수이야기", "분수준비", "분수특별편"]
        order = {k: (False, [next(i for i, x in enumerate(rank) if got[k]["title"].startswith(x)), int(re.search(r"\d+", got[k]["title"])[0])]) for k in got}
    return [got[k] for k in sorted(got, key=lambda k: order[k])]


def groups(d):
    """[(과목, 열쇠, 이름, 영상들, 사이트 안 쪽)]"""
    out, used = [], set()
    student = [p for p in d["playlists"] if any(w in p["title"] for w in STUDENT) and not any(w in p["title"] for w in ADULT)]
    adult = {v["id"] for p in d["playlists"] if p not in student for v in p["videos"]}
    ok = lambda v: v["id"] not in adult and not any(w in v["title"] for w in ADULT)
    guide = lambda v: v["title"].startswith("[초등교사 홍지희]")       # 사이트 사용법(선생님용) — 큐브처럼 학생용 재생목록에 든 것만 실음
    pool = [v for v in [v for p in student for v in p["videos"]] + [v for v in d.get("others", []) + d["recent"] + d["latest"] if not guide(v)] if ok(v)]
    for i, (g, name, pat, to) in enumerate(LISTS):
        vs = []
        for v in pool:
            if v["id"] not in used and re.match(pat, v["title"]): used.add(v["id"]); vs.append(v)
        if vs: out.append((g, f"a{i}", name, tidy(vs, name), to))
    few = []
    for p in student:                                     # 제목 꼴이 없는 학생용 재생목록은 그 이름 그대로
        vs = [v for v in p["videos"] if ok(v) and v["id"] not in used]
        if not vs: continue
        used |= {v["id"] for v in vs}
        g = next((k for k, ws in (("m", ("수학", "분수")), ("k", ("과학",)), ("s", ("사회", "역사", "한국사", "지리"))) if any(w in p["title"] for w in ws)), "e")
        if len(vs) < 3: few += vs; continue               # 몇 편 안 남은 것은 아래 '학습자료'로
        out.append((g, "p" + p["id"], re.sub(r"2022개정교육과정_|_", " ", p["title"]).strip(), tidy(vs, ""), ""))
    if few:
        i = next((i for i, x in enumerate(out) if x[2] == "학습자료"), None)
        if i is None: out.append(("e", "etc", "학습자료", few, ""))
        else: out[i] = (*out[i][:3], out[i][3] + few, "")
    return out, used


def short(t):
    """화면 제목: 맨 앞 시리즈 대괄호를 떼고 (시리즈, 나머지)"""
    m = re.match(r"^\[([^\]]+)\]\s*(.+)$", t)
    if m and not re.search(r"\d+차시", m[1]): return m[1], re.sub(r"^0+(?=\d)", "", re.sub(r"\s*\(확장\)", "", m[2]))
    return "", re.sub(r"\s*\(확장\)", "", t)


def num(t):
    """맨 앞 편 번호는 옅은 색으로 띄어 보이게"""
    m = re.match(r"((?:[^\W\d]+ )?\d+(?:화|차시)?)[.\s·]+(.+)$", t)
    return f'<i class="yt-n">{e(m[1])}</i>{e(m[2])}' if m and not re.match(r"\d+[ .]+\d", t) else e(t)


def card(v, name="", date=""):
    s, t = short(v["title"])
    if name:
        s = ""; t = re.sub(r"^(개념\s*차근차근|\d학년(?= ?\d+화))\s*", "", t); t = re.sub(r"(^|\s)0+(?=\d+\s*화)", r"\1", t)
    meta = " · ".join(x for x in (v.get("len", ""), date) if x)
    return (f'<li><a class="yt-v" href="https://youtu.be/{v["id"]}" data-id="{v["id"]}" data-t="{e(v["title"])}" target="_blank" rel="noopener">'
            f'<span class="yt-th"><img src="https://i.ytimg.com/vi/{v["id"]}/mqdefault.jpg" alt="" loading="lazy" width="320" height="180" onerror="this.style.visibility=\'hidden\'">'
            + (f'<i class="yt-ln">{e(v["len"])}</i>' if v.get("len") else "") + '</span>'
            + (f'<small class="yt-sr">{e(s)}</small>' if s else "") + f'<span class="yt-tt">{num(t)}</span>'
            + (f'<small>{e(date)}</small>' if date else "") + '</a></li>')


def section(g, key, name, vs, to):
    site = f'<a class="yt-to" href="../{to}/index.html">{"시대별" if "history" in to else "단원별"}로 골라 보기</a>' if to and (ROOT / to / "index.html").exists() else ""
    ids = [v["id"] for v in vs[:50]]
    play = (f'<a class="yt-all" href="https://www.youtube.com/watch_videos?video_ids={",".join(ids)}" data-ids="{",".join(ids)}" target="_blank" rel="noopener">처음부터 이어 보기</a>'
            if len(vs) > 1 else "")
    return (f'<section class="vx-unit yt-pl" data-u="{g}-{key}"><h3 class="vx-uh">{e(name)} <small>{len(vs)}편</small><span class="yt-lk">{site}{play}</span></h3>'
            f'<ol class="yt-grid">' + "".join(card(v, name) for v in vs) + '</ol></section>')


CSS = r"""<style id="yt-css">
.vx-top{align-items:flex-end}
.lf-n a{color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:5px;white-space:nowrap}
.yt-find{margin:0 0 8px auto;width:min(300px,100%);min-height:44px;padding:0 14px;border:1px solid transparent;border-radius:8px;background:#F1F3F6;color:var(--ink);font:inherit;font-size:17px}
.yt-find:focus{outline:none;border-color:var(--ink);background:var(--paper)}
.yt-n{font-style:normal;color:#6B7588;margin-right:7px}
.vx-uh{flex-wrap:wrap}
.yt-lk{margin-left:auto;display:flex;flex-wrap:wrap;gap:4px 20px}
.yt-lk a{font-size:16px;font-weight:700;letter-spacing:0;color:var(--soft);text-decoration:underline;text-underline-offset:5px;text-decoration-color:var(--line);padding:4px 0}
.yt-lk a:hover{color:var(--ink);text-decoration-color:currentColor}
.yt-grid{list-style:none;margin:20px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:26px 22px}
.yt-v{display:flex;flex-direction:column;gap:4px;height:100%;text-decoration:none;color:var(--ink)}
.yt-th{position:relative;display:block;aspect-ratio:16/9;border-radius:8px;overflow:hidden;background:#E3E7EC;margin:0 0 6px}
.yt-th img{display:block;width:100%;height:100%;object-fit:cover}
.yt-ln{position:absolute;right:6px;bottom:6px;font-style:normal;font-size:13px;font-weight:700;line-height:1;color:#fff;background:rgba(15,20,30,.82);border-radius:4px;padding:4px 5px}
.yt-tt{font-weight:700;font-size:17px;line-height:1.42;word-break:keep-all;overflow-wrap:anywhere}
.yt-v:hover .yt-tt,.yt-v:focus-visible .yt-tt{text-decoration:underline;text-underline-offset:4px}
.yt-v small{font-size:14px;color:var(--soft);font-weight:600}
.yt-v.seen .yt-tt::after{content:" ✓ 봤어요";color:#1F7A4D;font-weight:700;font-size:14px;white-space:nowrap}
@media(max-width:899px){.vx-units button{width:100%}.vx-units button small{margin-left:auto}}
.yt-none{display:none;padding:28px 0;color:var(--soft);font-size:17px}
.vx-js .vx-units:has(button[data-u="n-0"]:not([hidden])){display:none!important}
@media(min-width:900px){html:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5) body main .vx-units:has(button[data-u="n-0"]:not([hidden]))~.vx-list,html:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5).yt-q body main .vx-list{margin-left:0!important}}
html.yt-q .vx-units,html.yt-q .vx-seg{display:none!important}
html:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5).yt-js.yt-q body main .vx-unit{display:block!important;margin:0 0 44px!important}
html.yt-q .yt-lk,html.yt-q .vx-uh small{display:none}
html:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5).yt-js.yt-q body main :is(.vx-unit,li).off{display:none!important}
.yt-dlg{position:fixed;inset:0;z-index:1000;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(10,16,28,.72)}
.yt-dlg.on{display:flex}
.yt-pop{width:min(1100px,100%);background:var(--paper);border-radius:14px;overflow:hidden;box-shadow:0 30px 80px -20px rgba(0,0,0,.5)}
.yt-frame{position:relative;aspect-ratio:16/9;max-height:calc(100vh - 120px);width:100%;background:#000}
.yt-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.yt-foot{display:flex;flex-wrap:wrap;align-items:center;gap:10px 22px;padding:12px 18px}
.yt-foot b{flex:1 1 240px;font-size:17px;word-break:keep-all}
.yt-foot a,.yt-foot button{min-height:42px;padding:0;border:0;background:none;color:var(--ink);font:inherit;font-weight:700;font-size:16px;text-decoration:underline;text-underline-offset:5px;display:inline-flex;align-items:center;cursor:pointer}
@media (max-width:640px){.yt-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 12px}.yt-tt{font-size:16px}.vx-seg{width:100%}.vx-seg button{flex:1 0 auto;padding:10px 6px 11px!important;font-size:16px!important;white-space:nowrap}.yt-lk{margin-left:0;flex-basis:100%}.yt-find{margin-left:0;width:100%}}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .yt-v.seen .yt-tt::after{color:#7FD3A6}}
:root[data-theme="dark"] .yt-v.seen .yt-tt::after{color:#7FD3A6}
</style>"""

JS = r"""<script>(function(){var H=document.documentElement,K='hj-youtube-v1',S={};try{S=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}S.seen=S.seen||{};
 function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
 var A=function(q){return [].slice.call(document.querySelectorAll(q))},secs=A('.vx-unit'),seg=A('.vx-seg button'),ub=A('.vx-units button'),vids=A('.yt-v');
 if(!secs.length)return;H.classList.add('vx-js','yt-js');
 function mark(){vids.forEach(function(a){a.classList.toggle('seen',!!S.seen[a.dataset.id])})}
 function show(u,keep){var g=u.charAt(0);seg.forEach(function(b){b.setAttribute('aria-selected',b.dataset.sem===g?'true':'false')});
  ub.forEach(function(b){b.hidden=b.dataset.u.charAt(0)!==g;b.setAttribute('aria-pressed',b.dataset.u===u?'true':'false')});
  secs.forEach(function(s){s.classList.toggle('on',s.dataset.u===u)});if(keep!==false){S.u=u;save()}}
 seg.forEach(function(b){b.onclick=function(){var f=ub.filter(function(x){return x.dataset.u.charAt(0)===b.dataset.sem})[0];if(f)show(f.dataset.u)}});
 ub.forEach(function(b){b.onclick=function(){show(b.dataset.u)}});
 var q=document.querySelector('.yt-find'),none=document.querySelector('.yt-none'),pk=function(t){return t.toLowerCase().replace(/[\s·,.]+/g,'')};
 if(q)q.addEventListener('input',function(){var t=pk(q.value);H.classList.toggle('yt-q',!!t);var n=0;
  secs.forEach(function(s){var m=0,nm=pk(s.querySelector('.vx-uh').firstChild.textContent);[].forEach.call(s.querySelectorAll('li'),function(li){var ok=!t||s.dataset.u!=='n-0'&&(pk(li.firstChild.dataset.t).indexOf(t)>=0||nm.indexOf(t)>=0);li.classList.toggle('off',!ok);if(ok)m++});s.classList.toggle('off',!m);n+=m});
  none.style.display=t&&!n?'block':'none'});
 var dlg=document.querySelector('.yt-dlg'),fr=dlg.querySelector('.yt-frame'),tt=dlg.querySelector('.yt-foot b'),op=dlg.querySelector('.yt-open'),last=null;
 function play(src,title,href){fr.innerHTML='<iframe src="'+src+'" title="'+title.replace(/"/g,'&quot;')+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
  tt.textContent=title;op.href=href;dlg.classList.add('on');last=document.activeElement;dlg.querySelector('.yt-close').focus()}
 function close(){dlg.classList.remove('on');fr.innerHTML='';if(last)last.focus()}
 vids.forEach(function(a){a.addEventListener('click',function(ev){if(ev.ctrlKey||ev.metaKey||ev.shiftKey)return;ev.preventDefault();S.seen[a.dataset.id]=1;save();mark();
  play('https://www.youtube-nocookie.com/embed/'+a.dataset.id+'?autoplay=1&rel=0',a.dataset.t,a.href)})});
 A('.yt-all').forEach(function(a){a.addEventListener('click',function(ev){if(ev.ctrlKey||ev.metaKey)return;ev.preventDefault();var i=a.dataset.ids.split(',');
  play('https://www.youtube-nocookie.com/embed/'+i[0]+'?playlist='+i.slice(1).join(',')+'&autoplay=1&rel=0',a.closest('.vx-unit').querySelector('h3').firstChild.textContent.trim(),a.href)})});
 dlg.querySelector('.yt-close').onclick=close;dlg.addEventListener('click',function(ev){if(ev.target===dlg)close()});
 document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&dlg.classList.contains('on'))close()});
 var h=decodeURIComponent(location.hash.slice(1)),f=function(u){return u&&ub.filter(function(b){return b.dataset.u===u||b.dataset.u.charAt(0)===u})[0]},b0=f(h)||f(S.u)||ub[0];
 mark();show(b0.dataset.u,false);
})();</script>"""


def build():
    d = json.loads((HERE / "channel.json").read_text(encoding="utf-8"))
    if not check(d): sys.exit(1)
    G, used = groups(d)
    where = {v["id"]: name for _, _, name, vs, _ in G for v in vs}
    when = {v["id"]: v["date"] for v in d["latest"]}
    new = [v for v in tidy_new(d["recent"] or d["latest"]) if v["id"] in where][:20]
    total = sum(len(x[3]) for x in G)
    b = ['<nav class="crumb"><a class="back" href="../index.html">🏠 초등교사 홍지희</a></nav>',
         '<h1>📺 유튜브 영상</h1>',
         f'<p class="sub">초등교사 홍지희 유튜브 채널의 수업 영상 {total}편을 과목별로 모았어요. 영상을 누르면 이 화면에서 바로 볼 수 있어요. '
         f'{int(d["fetched"][5:7])}월 {int(d["fetched"][8:])}일까지 올라온 영상이고, 날마다 새로 가져와요. <a href="{CH}" target="_blank" rel="noopener">유튜브 채널 가기</a></p>',
         '<div class="vx-top"><div class="vx-seg" role="tablist" aria-label="과목"><button type="button" role="tab" data-sem="n">새 영상</button>'
         + ''.join(f'<button type="button" role="tab" data-sem="{g}">{n}</button>' for g, n in SUBJ if any(x[0] == g for x in G))
         + '</div><input class="yt-find" type="search" placeholder="영상 제목 찾기" aria-label="영상 제목 찾기"></div>']
    ub, secs = ['<button type="button" data-u="n-0">새 영상</button>'], [
        f'<section class="vx-unit yt-new" data-u="n-0"><h3 class="vx-uh">새로 올린 영상 <small>{len(new)}편</small></h3><ol class="yt-grid">'
        + ''.join(card(v, "", when.get(v["id"], "").replace("-", ".")) for v in new) + '</ol></section>']
    for g, _ in SUBJ:
        i = 0
        for x in G:
            if x[0] != g: continue
            i += 1
            ub.append(f'<button type="button" data-u="{g}-{x[1]}"><i>{i}</i>{e(x[2])} <small>{len(x[3])}편</small></button>')
            secs.append(section(*x))
    b.append('<div class="vx-units" aria-label="묶음">' + ''.join(ub) + '</div>')
    b.append('<div class="vx-list">' + ''.join(secs) + f'<p class="yt-none">찾는 영상이 없어요. 다른 낱말로 찾아보세요.</p></div>')
    b.append('<div class="yt-dlg" role="dialog" aria-modal="true" aria-label="영상 보기"><div class="yt-pop"><div class="yt-frame"></div>'
             '<div class="yt-foot"><b></b><a class="yt-open" href="#" target="_blank" rel="noopener">유튜브에서 보기</a>'
             '<button type="button" class="yt-close">닫기</button></div></div></div>')
    head = (SHELL / "head.html").read_text(encoding="utf-8").replace("{TITLE}", "유튜브 영상 · 초등교사 홍지희").replace("</head>", B.CSS + B.CSS_FLAT + CSS + "</head>", 1)
    foot = (SHELL / "foot.html").read_text(encoding="utf-8").replace(
        "{FOOT}", "초등교사 홍지희 유튜브 채널의 영상 모음입니다. 영상은 유튜브에서 재생됩니다.").replace("</main>", "</main>" + JS, 1)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(head + "\n".join(b) + "\n" + foot, encoding="utf-8")
    subprocess.run([sys.executable, str(ROOT / "_build/theme/apply_theme.py"), str(OUT)], check=True)
    print(f"{OUT.relative_to(ROOT)}: 새 영상 {len(new)}편 · 묶음 {len(G)}개(영상 {total}편)")
    left = [v["title"] for v in d.get("others", []) if v["id"] not in used and not any(w in v["title"] for w in ADULT)]
    for t in left: print("[알림] 어느 묶음에도 들지 않은 영상:", t)


def tidy_new(vs):
    """새 영상: 올린 차례 그대로, 같은 제목은 하나만"""
    seen, out = set(), []
    for v in vs:
        k = re.sub(r"\W", "", v["title"])
        if k not in seen: seen.add(k); out.append(v)
    return out


if __name__ == "__main__":
    if sys.argv[1:] == ["check"]:
        sys.exit(0 if check(json.loads((HERE / "channel.json").read_text(encoding="utf-8"))) else 1)
    build()
    subprocess.run([sys.executable, str(HERE / "rooms.py")], check=True)   # 교육 프로그램 쪽 영상 단추(2026-12-20)
