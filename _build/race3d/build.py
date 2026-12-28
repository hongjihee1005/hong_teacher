#!/usr/bin/env python3
"""연산 자동차 경주 3D(3~6학년 연산, 2026-12-25 선생님 요청 '레이싱 게임') → project/race/index.html
원본: quiz.js(문제 고르기·생각할 시간 SEC) · why.js(틀린 까닭과 풀이) · theme.js(경주로 세 곳의 하늘·빛·땅) · tex.js(무늬 묶음과 재질) · props.js(집·나무·건물 같은 길가 물건과 간판) · season.js(때마다 다른 버전 — 날짜표와 내용)·sprops.js(그때의 물건·태극기) · cars.js(자동차 셋) · world.js(경주로·하늘·먼 풍경·문, three.js) · main.js(진행·화면) · snd.js · race.css · page.html.
문제는 기초연산 _build/arith/skills.js + 교과수학게임 choices.js(보기 셋)·units.json을 그대로 씀. 글꼴은 fonts/(Black Han Sans·Pretendard, SIL OFL)에서 쓰는 글자만 잘라 넣음(fonttools·brotli 필요).
    python3 -B _build/race3d/build.py"""
import base64, io, json, re, sys
from pathlib import Path
H = Path(__file__).resolve().parent; ROOT = H.parents[1]; B = ROOT / '_build'; rd = lambda f: Path(f).read_text(encoding='utf-8')
from fontTools import subset; from fontTools.ttLib import TTFont
units = json.loads(rd(B / 'mathgame/units.json')); js = rd(B / 'trip3d/lnote.js').replace('export ', '') + '\n' + '\n'.join(rd(H / f) for f in ('quiz.js', 'why.js', 'snd.js', 'theme.js', 'season.js', 'tex.js', 'props.js', 'sprops.js', 'cars.js', 'world.js', 'main.js'))
skills, choices = rd(B / 'arith/skills.js'), rd(B / 'mathgame/choices.js')
txt = ''.join(chr(c) for c in range(32, 127)) + '×÷−…·○□°²³₩' + ''.join(set(re.findall(r'[가-힣ㄱ-ㅎ①-⑤\u2010-\u2027\u3000-\u303f]', skills + js + rd(H / 'page.html') + json.dumps(units, ensure_ascii=False))))
def face(name, f, w):
    ft = TTFont(H / 'fonts' / f); ft['head'].modified = ft['head'].created; o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern', 'tnum', 'ccmp']; o.recalc_timestamp = False
    s = subset.Subsetter(o); s.populate(text=txt); s.subset(ft); ft.flavor = 'woff2'; b = io.BytesIO(); ft.save(b); return f"@font-face{{font-family:{name};font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format('woff2')}}"
fonts = face('RaceNum', 'black-han-sans.woff2', 400) + face('RaceText', 'Pretendard-Medium.woff2', 500) + face('RaceText', 'Pretendard-SemiBold.woff2', 600)
rep = dict(FONTS=fonts, CSS=rd(H / 'race.css'), SKILLS=skills, CHOICES=choices, UNITS=json.dumps(units, ensure_ascii=False, separators=(',', ':')), JS=js)
s = re.sub(r'\{(FONTS|CSS|SKILLS|CHOICES|UNITS|JS)\}', lambda m: rep[m[1]], rd(H / 'page.html')); out = ROOT / 'project/race/index.html'; out.parent.mkdir(exist_ok=True)
if not out.exists() or rd(out) != s: out.write_text(s, encoding='utf-8')
print(out, len(s) // 1024, 'KB')
