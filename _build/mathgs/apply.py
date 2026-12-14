"""수학 앱 96개에 '구글 시트 연결'(주소만 넣으면 기록) 조각을 넣는다. 여러 번 돌려도 안전.
python3 _build/mathgs/apply.py [check]"""
import glob, json, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
D = os.path.join(R, '_build/mathgs')
code = open(os.path.join(D, 'Code.gs'), encoding='utf-8').read()
js = open(os.path.join(D, 'gs.js'), encoding='utf-8').read().replace("/*@CODE@*/''", json.dumps(code, ensure_ascii=False).replace('</', '<\\/'))
css = open(os.path.join(D, 'gs.css'), encoding='utf-8').read()
BLOCK = '<!--hj-gs--><style id="hj-gs-css">' + css + '</style><script id="hj-gs">' + js + '</script><!--/hj-gs-->'
PAT = re.compile(r'<!--hj-gs-->.*?<!--/hj-gs-->', re.S)
files = sorted(glob.glob(os.path.join(R, 'grade[3-6]/math/sem*/u*.html')))
check = 'check' in sys.argv
ch = bad = 0
for f in files:
    s = open(f, encoding='utf-8').read()
    if 'CONFIG.endpoint' not in s or 'class: "teacher"' not in s:
        bad += 1; print('[문제] 연결 자리를 못 찾음', f); continue
    t = PAT.sub(lambda m: BLOCK, s) if PAT.search(s) else s.replace('</body>', BLOCK + '\n</body>', 1)
    if t != s:
        ch += 1
        if not check: open(f, 'w', encoding='utf-8').write(t)
# Code.gs 파일도 공용 코드로
for g in sorted(glob.glob(os.path.join(R, 'grade[3-6]/math/sem*/Code.gs'))):
    if open(g, encoding='utf-8').read() != code:
        ch += 1
        if not check: open(g, 'w', encoding='utf-8').write(code)
print(f'수학 앱 {len(files)}개 · 바꿀 것 {ch}개 · 문제 {bad}개')
sys.exit(1 if bad or (check and ch) else 0)
