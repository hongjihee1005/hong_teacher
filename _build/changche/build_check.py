"""배움 확인지 project/changche/check.html — 수업을 마치고 배운 내용을 확인하는 A4 한 장(문제지·답지)과 함께 풀어 보는 화면.
원본 check/(page.html·check.css·check.js). 문제는 골든벨 자료(bell/<학년>.json)를 화면에서 읽어 고름. 화면 틀 모양은 letter/letter.css 앞부분을 함께 씀. python3 build_check.py check 로 점검."""
import sys
import build_bell, build_play
from build_bell import OUT, rd

def load(sets=None):
    errs, ok = [], set()
    for g, D in build_bell.load(sets).items():
        for s in D:
            for i, (t, q) in enumerate(s['l']):
                if not q: continue            # 골든벨에서 뺀 차시(성폭력·가정폭력·아동학대)는 여기서도 뺌(생명존중은 묶음째 빠짐)
                n = {k: sum(x['k'] == k for x in q) for k in 'sowp'}
                if n['s'] < 1 or n['o'] < 3 or sum(n.values()) < 5: errs.append(f"{s['id']} {i + 1}차시: 문제가 모자람 {n}")
                ok.add((s['id'], i))
    if errs: raise SystemExit('\n'.join('[문제] 배움 확인지 ' + e for e in errs))
    return ok

def main(sets=None):
    ok = load(sets); a = rd('app.html'); i = a.index('const CRC_T'); hw = a[i:a.index('/* ---------- 기본 ---------- */', i)]
    k = "const scale=W/cw.reduce"; assert hw.count(k) == 1
    hw = hw.replace(k, "if(c.cols&&c.cols.length===ncol){const q=c.cols.reduce((a,b)=>a+b,0);for(let i=0;i<ncol;i++)cw[i]=Math.floor(W*c.cols[i]/q)}" + k)
    css = rd('letter/letter.css'); assert css.count('/* ---- 종이') == 1
    js = lambda s: s.replace('</script', '<\\/script'); h = rd('check/page.html')
    for k, v in (('FONT', build_play.TF[0]), ('CSS', css.split('/* ---- 종이')[0] + rd('check/check.css')), ('HWP', js(hw)), ('ART', js('\n'.join(rd('art/' + f) for f in ('core.js', 'bg.js', 'props.js', 'props2.js', 'look.js')))), ('LOGO', build_play.logo_js()), ('JS', rd('check/check.js'))):
        assert h.count('{' + k + '}') == 1, k; h = h.replace('{' + k + '}', v)
    (OUT / 'check.html').write_text(h, 'utf-8'); print('배움 확인지 check.html — 차시', len(ok)); return ok

if __name__ == '__main__':
    if sys.argv[1:] == ['check']: print(len(load()))
    else: main()
