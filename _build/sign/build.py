#!/usr/bin/env python3
"""교실 도구 › 서명 받기 (2026-12-09 선생님 요청: 전자서명(그림)을 모으는 웹앱)

    python3 _build/sign/build.py      # sign/index.html

화면은 교실 도구(QR·주소 줄이기)의 page.html·page.css·common.js를 같이 쓰고, 서명 저장은 선생님이 만드는
Apps Script 웹 앱(Code.gs — 화면에서 복사해 감)이 선생님 드라이브에 함. 주소에 ?k=(배포 ID)&f=(서명 받기 ID)가 있으면 서명하는 화면.
고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py sign/index.html (자동 보완 run_all.py에도 들어 있음).
"""
import re, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
LT = ROOT / '_build' / 'linktools'
OG = ROOT / '_build' / 'origami'
rd = lambda p: pathlib.Path(p).read_text(encoding='utf-8')

BODY = '''<div id="tcWrap">
<details class="lt-card" id="tcSetup" open><summary><h2 style="display:inline">1. 처음 한 번: 구글 Apps Script 준비 (10분쯤)</h2></summary>
<p class="lt-msg" style="margin:6px 0 10px">받은 서명은 <b>선생님 구글 드라이브</b>에 저장돼요. 이를 위해 처음 한 번만 선생님 구글 계정에서 아래 순서대로 준비해 주세요(Apps Script 사용).</p>
<ol class="sg-steps">
<li><a href="https://script.google.com/home/projects/create" target="_blank" rel="noopener">script.google.com</a>에서 <b>새 프로젝트</b>를 만들고, 이름을 '전자서명 모으기'로 바꿔요.</li>
<li>원래 있던 글을 모두 지우고, 아래 코드를 <b>복사해 붙여 넣어요</b>.</li>
<li>맨 위 <code>KEY = '여기에-관리-비밀번호'</code>의 글자를 <b>선생님만 아는 관리 비밀번호</b>(8자 넘게, 다른 곳에 쓰지 않는 것)로 바꾸고 💾 저장해요.</li>
<li>위 함수 고르는 칸에서 <b>setup</b>을 고르고 <b>▶ 실행</b> → '권한 검토' → 내 계정 → (확인되지 않은 앱 화면이 나오면 '고급' → '이동') → <b>허용</b>. 드라이브에 '전자서명 모음' 폴더와 '전자서명 기록' 시트가 생겨요.</li>
<li>오른쪽 위 <b>배포 → 새 배포</b> → 톱니에서 <b>웹 앱</b> → 다음 사용자로 실행: <b>나</b>, 액세스 권한이 있는 사용자: <b>모든 사용자</b> → 배포.</li>
<li>나온 <b>웹 앱 URL</b>(…/exec로 끝남)을 복사해 아래 '2. 연결'에 붙여 넣어요.</li></ol>
<div class="lt-row" style="margin:12px 0 8px"><button class="lt-btn go" type="button" id="tcCopy">📋 코드 복사</button><span class="lt-msg" style="margin:0">Code.gs · 약 240줄</span></div>
<textarea class="sg-code" id="tcCode" readonly spellcheck="false" aria-label="Apps Script 코드"></textarea>
<p class="lt-msg">학교 구글 계정(@○○.go.kr 등)은 관리자가 '모든 사용자' 배포를 막아 두었을 수 있어요. 그럴 땐 개인 구글 계정으로 만들어 주세요. 코드를 고친 뒤에는 '배포 관리 → 연필 → 새 버전'으로 다시 배포해야 바뀐 것이 적용돼요.</p>
</details>
<section class="lt-card"><h2>2. 연결</h2>
<label class="lt-lab" for="tcUrl">웹 앱 URL</label>
<input class="lt-in" id="tcUrl" type="url" inputmode="url" placeholder="https://script.google.com/macros/s/…/exec" autocomplete="off" style="width:100%">
<label class="lt-lab" for="tcKey">관리 비밀번호 (Code.gs 맨 위 KEY)</label>
<div class="lt-row"><input class="lt-in" id="tcKey" type="password" autocomplete="off"><button class="lt-btn go" type="button" id="tcGo">연결하기</button></div>
<label class="lt-opts"><input type="checkbox" id="tcRem"> 이 기기에 비밀번호 기억하기 (내 컴퓨터일 때만)</label>
<p class="lt-msg" id="tcMsg"></p>
<p class="lt-msg bad" id="tcV2" hidden>Apps Script 코드가 옛것이에요. 구글 시트 연결·시트에서 서명 그림 보기·'칸 고르기'(해당하는 날짜 칸에 서명) 양식을 쓰려면 1번에서 <b>코드 복사</b> → Apps Script에 붙여 넣기(맨 위 KEY는 원래 비밀번호로 다시) → 저장 → <b>배포 → 배포 관리 → 연필 → 버전: 새 버전 → 배포</b>를 해 주세요. 웹 앱 주소는 그대로예요.</p>
<div class="lt-row" id="tcOut" hidden style="margin-top:8px"><a class="lt-btn" id="tcFolder" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;text-decoration:none">📁 서명 폴더</a><a class="lt-btn" id="tcSheet" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;text-decoration:none">📊 기록 시트</a><button class="lt-btn" type="button" id="tcOff">연결 끊기</button></div>
</section>
<div id="tcMain" hidden>
<section class="lt-card" id="tcMake"><h2>3. 서명 받기 만들기</h2>
<div id="tpStep">
<p class="sg-tpq"><b>① 서명을 받아야 하는 양식을 먼저 연결해요.</b> 어디에, 몇 개의 서명이 필요한지 찾아서 보여 드리고, 맞는지 확인한 뒤에 만들어요.</p>
<div class="sg-tpw">
<label class="sg-tpc go"><input type="file" id="tpFile" accept=".hwpx,.pdf,.xlsx,.hwp,.xls" hidden><b>📂 양식 파일</b><small>한글(HWPX) · PDF · 엑셀(XLSX)<br>이 기기 안에서만 읽어요</small></label>
<div class="sg-tpc"><b>📊 구글 시트</b><input class="lt-in" id="tpUrl" type="url" placeholder="https://docs.google.com/spreadsheets/d/…" autocomplete="off"><button class="lt-btn" type="button" id="tpGs">시트 불러오기</button><small>선생님 드라이브의 시트(공유하지 않아도 돼요)</small></div>
<button class="sg-tpc" type="button" id="tpNone"><b>양식 없이</b><small>서명만 모아 인쇄하거나<br>엑셀 표로 받아요</small></button></div>
<p class="lt-msg" id="tpMsg" aria-live="polite"></p>
<div id="tpRes" hidden><h3 class="sg-tph">② 찾은 것 — 맞는지 확인해 주세요</h3>
<div class="sg-tptabs" id="tpTabs" hidden></div>
<div id="tpSum"></div>
<details class="sg-tpfix" id="tpFix"><summary>미리 보기 · 자리 바로잡기</summary><div id="tpPrev"></div></details></div>
</div>
<div id="tcFields" hidden>
<h3 class="sg-tph" id="tpH3">③ 서명 받기 내용</h3>
<label class="lt-lab" for="fT">제목</label><input class="lt-in" id="fT" maxlength="60" placeholder="예: 현장 체험 학습 참가 동의서" style="width:100%">
<label class="lt-lab" for="fBody">안내 글 (서명하는 분이 읽을 내용)</label>
<textarea class="lt-in" id="fBody" maxlength="3000" placeholder="예: 11월 20일(목) 3학년 현장 체험 학습(○○ 과학관)에 자녀가 참가하는 것에 동의하시면 아래에 서명해 주세요."></textarea>
<div class="sg-grid" style="margin-top:4px">
<div><label class="lt-lab" for="fAud">서명하는 분</label><select class="lt-in" id="fAud"><option value="">학생·보호자 (번호·이름)</option><option value="staff">동료 교사·어른 (이름만)</option></select></div>
<div><label class="lt-lab" for="fChS">고르는 칸</label><select class="lt-in" id="fChS"><option value="">없음 (서명만)</option><option value="동의, 동의하지 않음">동의 / 동의하지 않음</option><option value="참석, 불참">참석 / 불참</option><option value="x">직접 쓰기</option></select>
<input class="lt-in" id="fCh" placeholder="쉼표로 나눠요: 예) 신청, 신청 안 함" hidden style="margin-top:6px">
<label class="sg-tpck" id="fMultiL" style="margin-top:6px"><input type="checkbox" id="fMulti"> 여러 개 고를 수 있게 (예: 해당하는 날짜 모두)</label></div>
<div id="fWhoBox"><label class="lt-lab" for="fWhoS">서명하는 분 이름 칸</label><select class="lt-in" id="fWhoS"><option value="보호자 이름">보호자 이름</option><option value="">없음 (학생이 직접 서명)</option><option value="x">직접 쓰기</option></select>
<input class="lt-in" id="fWho" placeholder="예: 보호자 이름(관계)" hidden style="margin-top:6px"></div>
<div><label class="lt-lab" for="fN" id="fNL">우리 반 학생 수</label><input class="lt-in" id="fN" type="number" min="0" max="99" inputmode="numeric" placeholder="예: 25"></div></div>
<label class="sg-tpck sg-gridck" id="fGridL" hidden><input type="checkbox" id="fGrid"> <span>서명하는 화면에 <b>양식의 표</b>를 보여 주고, 서명하는 분이 <b>자기 칸을 눌러</b> 고르게 하기<small id="fGridT"></small></span></label>
<label class="lt-lab" for="fKeep">개인 정보 안내 (서명 칸 위에 보여요)</label>
<textarea class="lt-in" id="fKeep" maxlength="300" style="min-height:60px"></textarea>
<label class="lt-lab" for="fRoster">학생 명단 (고르면 좋아요 · 이 기기에만 저장)</label>
<div class="lt-row"><button class="lt-btn" type="button" id="rClass">🍎 우리 반 교실 명단</button><label class="lt-btn" style="display:inline-flex;align-items:center">📂 명단 파일 (엑셀·CSV·한글)<input type="file" id="rFile" accept=".xlsx,.csv,.txt,.hwpx" hidden></label><button class="lt-btn" type="button" id="rGs">📊 구글 시트에서</button></div>
<div class="lt-row sg-tptabs" id="rPick" hidden></div>
<textarea class="lt-in" id="fRoster" placeholder="한 줄에 한 명: 1 김하늘" style="min-height:90px;margin-top:6px"></textarea>
<p class="lt-msg" style="margin-top:4px">명단은 이 기기에만 저장돼요. '서명 보기'·인쇄에서 아직 안 낸 학생 이름을 보여 주고, 엑셀로 저장할 때 써요. 서명하는 화면에는 나오지 않아요.</p>
<label class="sg-agree sg-tpok" id="tpOkL" hidden><input type="checkbox" id="tpOk"><span id="tpOkT"></span></label>
<div class="lt-row" style="margin-top:12px"><button class="lt-btn go" type="button" id="fSave">만들기</button><button class="lt-btn" type="button" id="fCancel" hidden>고치기 그만</button><button class="lt-btn" type="button" id="tpBack">◀ 양식 다시 고르기</button></div>
<p class="lt-msg" id="fMsg"></p></div></section>
<section class="lt-card"><h2>4. 받은 서명</h2><div class="sg-forms" id="tcForms"></div></section>
</div>
<section class="lt-card"><h2>알아 두기</h2><ul class="lt-note">
<li>서명 그림(PNG)과 번호·이름·고른 것은 <b>선생님 드라이브</b>의 '전자서명 모음' 폴더와 '전자서명 기록' 시트에만 저장돼요. 이 사이트에는 남지 않아요.</li>
<li>서명하는 분은 링크(또는 QR)를 열어 손가락·마우스로 서명하고 '서명 내기'만 누르면 돼요. 구글 로그인은 필요 없어요.</li>
<li>서명은 개인 정보예요. 필요한 것만 받고, 쓰임이 끝나면 '지우기'로 지워 주세요. 링크를 아는 사람은 누구나 서명을 낼 수 있으니 학급 안에서만 나눠 주세요(다른 사람의 서명은 볼 수 없어요).</li>
<li>손으로 그린 서명 그림이 공식 서류에서 어떤 효력을 갖는지는 학교·교육청 지침을 따라 주세요.</li>
<li>양식을 연결하면 그 파일은 <b>이 기기</b>에만 남아요(다른 기기에서 '양식 파일에 넣기'를 하면 같은 파일을 다시 골라요). 구글 시트는 선생님 Apps Script가 읽고 서명 그림을 칸에 넣어요.</li>
<li>같은 번호로 두 번 내면 '서명 보기'·인쇄에는 마지막 것이 보이고, 시트에는 모두 남아요.</li></ul></section>
</div>
<div id="sgWrap" hidden>
<p class="lt-msg" id="sgLoad">서명 받기를 불러오는 중이에요…</p>
<section class="lt-card sg-doc" id="sgErr" hidden><p class="sg-err" id="sgErrM"></p></section>
<div id="sgForm" hidden>
<section class="lt-card sg-doc"><div class="sg-body" id="sgBody"></div><p class="sg-keep" id="sgKeep"></p></section>
<section class="lt-card"><h2>1. 누구인지 적어 주세요</h2>
<div id="sgGrid" hidden><p class="sg-chh" id="sgGridH"></p><div class="sg-gw"><table class="sg-gt" id="sgGridT"></table></div></div>
<div class="sg-grid"><div id="sgNoBox"><label class="lt-lab" for="sgNo">학생 번호</label><input class="lt-in" id="sgNo" inputmode="numeric" maxlength="3" placeholder="예: 7" autocomplete="off"></div>
<div><label class="lt-lab" for="sgName" id="sgNameL">학생 이름</label><input class="lt-in" id="sgName" maxlength="20" autocomplete="off"></div>
<div id="sgWhoBox"><label class="lt-lab" for="sgWho" id="sgWhoL"></label><input class="lt-in" id="sgWho" maxlength="20" autocomplete="off"></div></div>
<div id="sgCh" style="margin-top:14px"><h2>고르기</h2><p class="sg-chh"></p><div class="sg-chs" role="group"></div></div></section>
<section class="lt-card"><h2>2. 아래 칸에 서명해 주세요</h2>
<div class="sg-pad" id="sgPad"><div class="ln"></div><div class="ph">여기에 손가락이나 마우스로 서명해요</div><canvas aria-label="서명 칸"></canvas></div>
<div class="lt-row" style="margin-top:8px;justify-content:flex-end"><button class="lt-btn" type="button" id="sgUndo">↶ 한 획 지우기</button><button class="lt-btn" type="button" id="sgClear">모두 지우기</button></div>
<label class="sg-agree"><input type="checkbox" id="sgOk"><span>위 안내를 읽었고, 이 서명을 냅니다.</span></label>
<button class="lt-btn go sg-send" type="button" id="sgSend">서명 내기</button>
<p class="lt-msg" id="sgMsg"></p></section>
</div>
<section class="lt-card sg-done" id="sgDone" hidden><div class="big" id="sgDoneT"></div><p id="sgDoneM"></p><img id="sgDoneI" alt="낸 서명"><p class="lt-msg">이 화면은 닫아도 돼요.</p>
<button class="lt-btn" type="button" id="sgAgain">다시 서명하기</button></section>
</div>'''

def build():
    code = rd(HERE / 'Code.gs')
    rep = {'{TITLE}': '서명 받기', '{ICO}': '✍️', '{BODY}': BODY,
           '{INTRO}': '가정통신문 회신·동의서 서명을 링크 하나로 받아 선생님 구글 드라이브에 모아요.',
           '{DESC}': '링크를 열어 손가락으로 서명하면 선생님 구글 드라이브에 서명 그림이 모이는 교실 도구',
           '{CSS}': rd(LT / 'page.css') + '\n' + rd(HERE / 'sign.css'), '{HEADSNIP}': rd(OG / 'head_snip.html'),
           '{FOOT}': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '전자서명(그림)을 선생님 구글 드라이브에 모으는 교실 도구입니다.') + rd(OG / 'home.html').replace('{HOME}', '../index.html')}
    s = rd(LT / 'page.html')
    for k, v in rep.items(): s = s.replace(k, v)
    # 브라우저 자동 번역이 우리말을 엉뚱하게 바꾸지 않게(도장 만들기와 같은 문제, 2026-12-09)
    s = s.replace('<html ', '<html translate="no" ', 1).replace('<meta charset="UTF-8">', '<meta charset="UTF-8"><meta name="google" content="notranslate">', 1)
    js = 'window.SG_CODE=' + json.dumps(code, ensure_ascii=False).replace('</', '<\\/') + ';\n'
    s = s.replace('{QRLIB}', rd(ROOT / '_build' / 'class' / 'qr.min.js')).replace('{COMMON}', js + rd(LT / 'common.js')).replace('{APP}', rd(HERE / 'docfill.js') + '\n' + rd(HERE / 'connect.js') + '\n' + rd(HERE / 'sign.js'))
    out = ROOT / 'sign' / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda t: re.sub(r'<!--hj-c(?:theme|icons|emfont)-->.*?<!--/hj-c(?:theme|icons|emfont)-->|<!--hj-emfont-->.*?<!--/hj-emfont-->', '', t, flags=re.S)
    if strip(old) == strip(s): return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    print('서명 받기', '다시 만듦' if build() else '그대로')
