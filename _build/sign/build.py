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
<p class="sg-yt"><a href="https://youtu.be/ablQ_q9Md7A" target="_blank" rel="noopener">▶ 사용법 영상 보기</a> <span>3분 53초 · 유튜브</span></p>
<section class="sg-bar" id="tcBar" hidden><span class="ok">✅ 내 구글 드라이브에 연결됨</span><span class="sp"></span><a class="lt-btn" id="tcFolder" target="_blank" rel="noopener">📁 서명 폴더</a><a class="lt-btn" id="tcSheet" target="_blank" rel="noopener">📊 기록 시트</a><button class="lt-btn" type="button" id="tcSet" aria-expanded="false">⚙️ 연결 설정</button></section>
<div class="sg-v2" id="tcV2" hidden><b>Apps Script 코드를 새것으로 바꿔 주세요.</b> 지금 코드로는 <b>서명 하나씩 지우기</b>가 되지 않고, 아주 옛 코드면 교사용(이름만)·여러 개 고르기·표에서 칸 누르기·구글 시트 연결도 저장되지 않아요.<br>① 아래 <b>새 코드 복사</b>(비밀번호가 들어 있어요) → ② Apps Script 코드 칸에 <kbd>Ctrl</kbd>+<kbd>A</kbd>, <kbd>Ctrl</kbd>+<kbd>V</kbd> → 💾 저장 → ③ <b>배포 → 배포 관리 → 연필 ✏️ → 버전: 새 버전 → 배포</b> → ④ 이 화면 새로 고침. 웹 앱 주소는 그대로예요.
<div class="lt-row" style="margin-top:8px"><button class="lt-btn go" type="button" id="tcV2Copy">📋 새 코드 복사</button><a class="lt-btn" href="https://script.google.com/home" target="_blank" rel="noopener">Apps Script 열기</a></div></div>
</div>
</div>
<div class="wb-r">
<div id="tcDesk">
<div id="tcConn">
<p class="sg-first" id="tcFirst" hidden></p>
<section class="lt-card sg-wizc" id="tcSetup">
<h2>1. 처음 한 번만 준비해요 <small>10분쯤</small></h2>
<p class="sg-wzi">받은 서명은 <b>선생님의 구글 드라이브</b>에 모여요. 그래서 처음 한 번, 구글에 <b>'서명 모으는 작은 프로그램'</b>을 만들어 이 화면과 이어 줘야 해요. 아래 단계를 <b>하나씩</b> 따라 하시면 돼요.</p>
<button class="lt-btn" type="button" id="wzHave">이미 준비했어요 → 연결만 할게요</button>
<ol class="sg-wzd" id="wzDots" aria-hidden="true"><li>비밀번호</li><li>구글 열기</li><li>붙여 넣기</li><li>허락하기</li><li>공개하기</li><li>연결</li></ol>
<div class="sg-wz" data-s="1"><h3><span class="sg-wzn">1단계</span> 관리 비밀번호를 정해요</h3>
<p>서명 받기를 만들고 볼 때 쓰는 <b>선생님만 아는 비밀번호</b>예요. 8글자 넘게, 다른 곳(메일·은행)에 쓰는 비밀번호는 쓰지 마세요.</p>
<div class="lt-row"><input class="lt-in sg-big" id="wzPw" type="password" autocomplete="new-password" placeholder="예: 우리학교서명2026" aria-label="관리 비밀번호"><button class="lt-btn" type="button" id="wzEye" aria-label="비밀번호 보이기">👁 보기</button></div>
<p class="sg-wzm" id="wzPwM">잊지 않게 수첩에 적어 두세요.</p></div>
<div class="sg-wz" data-s="2" hidden><h3><span class="sg-wzn">2단계</span> 구글 프로그램 만드는 화면을 열어요</h3>
<p>아래 단추를 누르면 <b>새 창</b>이 열려요. 구글 로그인 화면이 나오면 <b>선생님 구글 계정</b>으로 로그인하세요.</p>
<a class="lt-btn go sg-bigbtn" href="https://script.google.com/home/projects/create" target="_blank" rel="noopener">🌐 구글 화면 새 창으로 열기</a>
<p>글자가 적힌 큰 흰 칸(코드 칸)이 보이면 이 화면으로 돌아와 <b>다음</b>을 누르세요.</p></div>
<div class="sg-wz" data-s="3" hidden><h3><span class="sg-wzn">3단계</span> 코드를 붙여 넣고 저장해요</h3>
<p>아래 단추를 누르면 필요한 코드가 복사돼요(1단계에서 정한 비밀번호가 이미 들어 있어요).</p>
<button class="lt-btn go sg-bigbtn" type="button" id="tcCopy">📋 코드 복사하기</button>
<ol class="sg-wzl"><li>구글 창의 <b>코드 칸을 한 번 누르고</b></li><li><kbd>Ctrl</kbd>+<kbd>A</kbd> (원래 글 모두 고르기)</li><li><kbd>Ctrl</kbd>+<kbd>V</kbd> (붙여 넣기)</li><li><kbd>Ctrl</kbd>+<kbd>S</kbd> 또는 💾 단추 (저장)</li></ol>
<p class="sg-wzm">맥은 <kbd>Ctrl</kbd> 대신 <kbd>Command</kbd>를 눌러요.</p>
<details class="sg-wzx"><summary>코드 직접 보기</summary><textarea class="sg-code" id="tcCode" readonly spellcheck="false" aria-label="Apps Script 코드"></textarea></details></div>
<div class="sg-wz" data-s="4" hidden><h3><span class="sg-wzn">4단계</span> 한 번 실행해서 허락해요</h3>
<ol class="sg-wzl"><li>코드 칸 위쪽 <b>▷ 실행</b> 단추를 눌러요 (옆 칸에 <b>setup</b>이라고 적혀 있으면 돼요).</li><li><b>권한 검토</b> → 선생님 계정을 눌러요.</li><li>'확인되지 않은 앱' 화면이 나오면 <b>고급</b> → <b>(안전하지 않음)으로 이동</b>을 눌러요. 선생님이 만든 프로그램이라 괜찮아요.</li><li><b>허용</b>을 눌러요.</li></ol>
<p>아래쪽 실행 로그에 <b>'준비 끝!'</b>이 나오면 성공이에요. 드라이브에 '전자서명 모음' 폴더가 생겨요.</p></div>
<div class="sg-wz" data-s="5" hidden><h3><span class="sg-wzn">5단계</span> 인터넷에 공개해요 (배포)</h3>
<ol class="sg-wzl"><li>오른쪽 위 파란 <b>배포</b> → <b>새 배포</b>를 눌러요.</li><li>왼쪽 톱니바퀴 ⚙ → <b>웹 앱</b>을 골라요.</li><li>'다음 사용자로 실행'은 <b>나</b>, '액세스 권한이 있는 사용자'는 <b>모든 사용자</b>로 바꿔요.</li><li><b>배포</b>를 누르고, 나온 <b>웹 앱 URL</b> 아래 <b>복사</b>를 눌러요.</li></ol>
<p class="sg-wzm">학교 계정(@○○.go.kr 등)에서 '모든 사용자'가 없으면 개인 구글 계정으로 처음부터 해 주세요.</p></div>
<div class="sg-wz" data-s="6" hidden><h3><span class="sg-wzn">6단계</span> 이 화면과 연결해요</h3>
<p>방금 복사한 주소를 아래 <b>'2. 연결'</b>의 첫 칸에 붙여 넣고(<kbd>Ctrl</kbd>+<kbd>V</kbd>) <b>연결하기</b>를 누르세요. 비밀번호는 이미 넣어 두었어요.</p>
<button class="lt-btn go sg-bigbtn" type="button" id="wzGoConn">⬇ 연결 칸으로 가기</button></div>
<div class="sg-wznav"><button class="lt-btn sg-bigbtn" type="button" id="wzPrev">◀ 이전</button><span id="wzNo">1 / 6</span><button class="lt-btn go sg-bigbtn" type="button" id="wzNext">다음 ▶</button></div>
</section>
<section class="lt-card" id="tcConnCard"><h2 id="tcConnH">2. 연결</h2>
<p class="sg-back" id="tcBack" hidden>👋 다시 오셨네요! <b>관리 비밀번호만 넣고 [연결하기]</b>를 누르면 <b>내 서명 받기 목록</b>(보내기 링크·받은 서명)이 나와요. 처음 준비는 다시 하지 않아도 돼요.<br><small>내 컴퓨터라면 아래 <b>‘이 기기에 비밀번호 기억하기’</b>를 켜 두면 다음부터는 바로 열려요.</small></p>
<label class="lt-lab" for="tcUrl">웹 앱 주소 (5단계에서 복사한 것)</label>
<input class="lt-in" id="tcUrl" type="url" inputmode="url" placeholder="https://script.google.com/macros/s/…/exec" autocomplete="off" style="width:100%">
<label class="lt-lab" for="tcKey">관리 비밀번호 (1단계에서 정한 것)</label>
<div class="lt-row"><input class="lt-in" id="tcKey" type="password" autocomplete="off" enterkeyhint="go"><button class="lt-btn" type="button" id="tcEye" aria-label="비밀번호 보이기">👁</button><button class="lt-btn go" type="button" id="tcGo">연결하기</button></div>
<label class="lt-opts"><input type="checkbox" id="tcRem"> 이 기기에 비밀번호 기억하기 (내 컴퓨터일 때만)</label>
<p class="lt-msg" id="tcMsg"></p>
<button class="lt-btn" type="button" id="tcShowSetup" hidden>처음 준비 안내 다시 보기</button>

<div class="lt-row" id="tcOut" hidden style="margin-top:8px"><button class="lt-btn" type="button" id="tcOff">이 기기에서 연결 끊기</button></div>
</section>
</div>
<div id="tcMain" hidden>
<section class="lt-card" id="tcMake" hidden><div class="sg-lh"><h2 id="tcMakeH">새 서명 받기 만들기</h2><button class="lt-btn" type="button" id="tcMakeX">✕ 닫기</button></div>
<ol class="sg-st3" id="tpSteps"><li data-s="1"><b>방식 고르기</b></li><li data-s="2"><b>서명 자리 확인</b></li><li data-s="3"><b>내용 쓰고 만들기</b></li></ol>
<div id="tpStep">
<p class="sg-tpq"><b>어떤 방식으로 서명을 받을까요?</b></p>
<div class="sg-tpw sg-way">
<label class="sg-tpc go"><input type="file" id="tpFile" accept=".hwpx,.pdf,.xlsx,.hwp,.xls" hidden><b>📄 파일에 서명 받기</b><small>한글(HWPX)·PDF·엑셀 파일을 올리면<br>서명 자리를 찾아 <b>그 파일 안에</b> 서명을 넣어요<br>회신서·설문지는 <b>문항도 찾아</b> 고른 곳에 V표까지</small><span class="sg-wgo">파일 고르기</span></label>
<div class="sg-tpc"><b>📊 구글 시트에 서명 받기</b><small>시트 주소를 붙여 넣으면<br><b>그 시트 칸에</b> 서명 그림이 들어가요</small><input class="lt-in" id="tpUrl" type="url" placeholder="https://docs.google.com/spreadsheets/d/…" autocomplete="off"><button class="lt-btn" type="button" id="tpGs">시트 연결하기</button></div>
<button class="sg-tpc" type="button" id="tpNone"><b>✍️ 서명만 모으기</b><small>파일 없이 서명만 받아요<br>나중에 인쇄하거나 엑셀로 받아요</small><span class="sg-wgo">이걸로 하기</span></button></div>
<div class="sg-picked" id="tpPicked" hidden><span id="tpPickedT"></span><button class="lt-btn" type="button" id="tpRe">다른 방식 고르기</button></div>
<p class="lt-msg" id="tpMsg" aria-live="polite"></p>
<div id="tpRes" hidden><h3 class="sg-tph">서명이 들어갈 자리가 맞나요?</h3>
<div class="sg-tptabs" id="tpTabs" hidden></div>
<div id="tpSum"></div>
<div id="tpPrev"></div>
<div class="sg-next"><button class="lt-btn" type="button" id="tpBack2">◀ 파일 다시 고르기</button><span id="tpNo" class="bad" hidden>먼저 서명 자리를 정해 주세요</span><button class="lt-btn go" type="button" id="tpYes">자리가 맞아요 · 내용 쓰기 ▶</button></div></div>
</div>
<div id="tcFields" hidden>
<h3 class="sg-tph" id="tpH3">서명 받기 내용</h3>
<label class="sg-okbar" id="tpOkL" hidden><input type="checkbox" id="tpOk" hidden><span id="tpOkT"></span></label>
<label class="lt-lab" for="fT">제목</label><input class="lt-in" id="fT" maxlength="60" placeholder="예: 현장 체험 학습 참가 동의서" style="width:100%">
<label class="lt-lab" for="fBody">안내 글 (서명하는 분이 읽을 내용)</label>
<textarea class="lt-in" id="fBody" style="min-height:84px" maxlength="3000" placeholder="예: 11월 20일(목) 3학년 현장 체험 학습(○○ 과학관)에 자녀가 참가하는 것에 동의하시면 아래에 서명해 주세요."></textarea>

<div class="sg-ex" id="fEx"><span>예시</span></div>
<div class="sg-opt"><div class="sg-optl">
<p class="sg-oq">누가 서명하나요?</p>
<div class="sg-aud" role="radiogroup" aria-label="누가 서명하나요">
<label><input type="radio" name="sgAud" value=""><span><b>👧 학생·학부모</b><small>가정통신문 회신·동의서</small></span></label>
<label><input type="radio" name="sgAud" value="staff"><span><b>🧑‍🏫 교사·어른</b><small>연수·회의 참석, 업무 확인</small></span></label></div>
<p class="sg-oq">서명할 때 적는 칸</p>
<div class="sg-ochk"><label><input type="checkbox" id="oNo"> <b>번호</b></label><label><input type="checkbox" id="oName" checked> <b>이름</b></label><label><input type="checkbox" id="oWho"> <b>보호자 이름</b></label></div>
<p class="sg-oq">고르는 것</p>
<div class="sg-och" role="radiogroup" aria-label="고르는 것">
<label><input type="radio" name="oCh" value=""> 없음 (서명만)</label><label><input type="radio" name="oCh" value="동의, 동의하지 않음"> 동의 / 동의하지 않음</label><label><input type="radio" name="oCh" value="참석, 불참"> 참석 / 불참</label><label><input type="radio" name="oCh" value="신청, 신청 안 함"> 신청 / 신청 안 함</label><label><input type="radio" name="oCh" value="x"> 직접 쓰기</label><label><input type="radio" name="oCh" value="q"> 문항 여러 개 (설문·회신서)</label></div>
<p class="sg-chh" id="fQsN" hidden style="margin-top:10px">문항마다 보기를 적어요. 앞 문항에서 고른 것에 따라 다음 문항을 묻게 할 수도 있어요.</p>
<div id="fQs" hidden></div>
<input class="lt-in" id="fCh" placeholder="쉼표로 나눠 적어요. 예) 10월 1일, 10월 8일" hidden style="margin-top:8px;width:100%">
<label class="sg-tpck" id="fMultiL" style="margin:8px 0 0"><input type="checkbox" id="fMulti"> 여러 개 고를 수 있게 (예: 해당하는 날짜 모두)</label>
<div style="margin-top:14px;max-width:260px"><label class="lt-lab" for="fN" id="fNL">우리 반 학생 수</label><input class="lt-in" id="fN" type="number" min="0" max="99" inputmode="numeric" placeholder="예: 25" style="width:100%"><small class="sg-nh">적으면 아직 안 낸 사람을 알려 줘요</small></div>
</div>
<div class="sg-pv" aria-label="서명하는 화면 미리 보기"><p class="sg-pvh">📱 서명하는 사람이 보는 화면</p><div class="sg-pvb" id="fPv"></div></div></div>
<div hidden><select id="fAud"><option value="">학생</option><option value="staff">이름만</option></select>
<select id="fChS"><option value="">없음</option><option value="동의, 동의하지 않음">동의</option><option value="참석, 불참">참석</option><option value="신청, 신청 안 함">신청</option><option value="x">직접</option><option value="q">문항</option></select></div>
<label class="sg-tpck sg-gridck" id="fGridL" hidden><input type="checkbox" id="fGrid"> <span>서명하는 화면에 <b>양식의 표</b>를 보여 주고, 서명하는 분이 <b>자기 칸을 눌러</b> 고르게 하기<small id="fGridT"></small></span></label>
<details class="sg-more" id="fMore"><summary>더 정하기 <small>개인 정보 안내 · 학생 명단 — 그대로 두어도 돼요</small></summary>
<div id="fWhoBox" hidden><select id="fWhoS"><option value="보호자 이름">보호자 이름</option><option value="">없음</option><option value="x">직접</option></select><input id="fWho"></div>
<label class="lt-lab" for="fKeep">개인 정보 안내 (서명 칸 위에 보여요)</label>
<textarea class="lt-in" id="fKeep" maxlength="300" style="min-height:60px"></textarea>
<label class="lt-lab" for="fRoster">학생 명단 (고르면 좋아요 · 이 기기에만 저장)</label>
<div class="lt-row"><button class="lt-btn" type="button" id="rClass">🍎 우리 반 교실 명단</button><label class="lt-btn" style="display:inline-flex;align-items:center">📂 명단 파일 (엑셀·CSV·한글)<input type="file" id="rFile" accept=".xlsx,.csv,.txt,.hwpx" hidden></label><button class="lt-btn" type="button" id="rGs">📊 구글 시트에서</button></div>
<div class="lt-row sg-tptabs" id="rPick" hidden></div>
<textarea class="lt-in" id="fRoster" placeholder="한 줄에 한 명: 1 김하늘" style="min-height:90px;margin-top:6px"></textarea>
<p class="lt-msg" style="margin-top:4px">명단은 이 기기에만 저장돼요. '서명 보기'·인쇄에서 아직 안 낸 학생 이름을 보여 주고, 엑셀로 저장할 때 써요. 서명하는 화면에는 나오지 않아요.</p></details>
<p class="lt-msg" id="fMsg"></p>
<div class="sg-next"><button class="lt-btn" type="button" id="fCancel" hidden>고치기 그만</button><button class="lt-btn" type="button" id="tpBack">◀ 방식 다시 고르기</button><button class="lt-btn go" type="button" id="fSave">서명 받기 만들기</button></div></div></section>
<section class="lt-card" id="tcList"><div class="sg-lh"><h2>내 서명 받기</h2><button class="lt-btn" type="button" id="tcRe" title="받은 서명 수를 새로 불러와요">🔄 새로 고침</button><button class="lt-btn go" type="button" id="tcNew">＋ 새 서명 받기 만들기</button></div><div class="sg-forms" id="tcForms"></div></section>
</div>
<details class="lt-card sg-know" id="tcKnow"><summary><h2 style="display:inline">알아 두기</h2></summary><ul class="lt-note">
<li>서명 그림(PNG)과 번호·이름·고른 것은 <b>선생님 드라이브</b>의 '전자서명 모음' 폴더와 '전자서명 기록' 시트에만 저장돼요. 이 사이트에는 남지 않아요.</li>
<li>서명하는 분은 링크(또는 QR)를 열어 손가락·마우스로 서명하고 '서명 내기'만 누르면 돼요. 구글 로그인은 필요 없어요.</li>
<li>서명은 개인 정보예요. 필요한 것만 받고, 쓰임이 끝나면 '지우기'로 지워 주세요. 링크를 아는 사람은 누구나 서명을 낼 수 있으니 학급 안에서만 나눠 주세요(다른 사람의 서명은 볼 수 없어요).</li>
<li>손으로 그린 서명 그림이 공식 서류에서 어떤 효력을 갖는지는 학교·교육청 지침을 따라 주세요.</li>
<li>양식을 연결하면 그 파일은 <b>이 기기</b>에만 남아요(다른 기기에서 '양식 파일에 넣기'를 하면 같은 파일을 다시 골라요). 구글 시트는 선생님 Apps Script가 읽고 서명 그림을 칸에 넣어요.</li>
<li>같은 번호로 두 번 내면 '서명 보기'·인쇄에는 마지막 것이 보이고, 시트에는 모두 남아요.</li></ul></details>
</div>
<div id="sgWrap" hidden>
<p class="lt-msg" id="sgLoad">서명 받기를 불러오는 중이에요…</p>
<section class="lt-card sg-doc" id="sgErr" hidden><p class="sg-err" id="sgErrM"></p></section>
<div id="sgForm" hidden>
<section class="lt-card sg-doc"><div class="sg-body" id="sgBody"></div><p class="sg-keep" id="sgKeep"></p></section>
<section class="lt-card" id="sgS1"><h2 id="sgS1H">1. 누구인지 적어 주세요</h2>
<div id="sgGrid" hidden><p class="sg-chh" id="sgGridH"></p><div class="sg-gw"><table class="sg-gt" id="sgGridT"></table></div></div>
<div class="sg-grid"><div id="sgNoBox"><label class="lt-lab" for="sgNo">학생 번호</label><input class="lt-in" id="sgNo" inputmode="numeric" maxlength="3" placeholder="예: 7" autocomplete="off"></div>
<div id="sgNameBox"><label class="lt-lab" for="sgName" id="sgNameL">학생 이름</label><input class="lt-in" id="sgName" maxlength="20" autocomplete="off"></div>
<div id="sgWhoBox"><label class="lt-lab" for="sgWho" id="sgWhoL"></label><input class="lt-in" id="sgWho" maxlength="20" autocomplete="off"></div></div>
<div id="sgCh" style="margin-top:14px"><h2 id="sgChH">하나를 골라 주세요</h2><p class="sg-chh"></p><div class="sg-chs" role="group"></div></div></section>
<section class="lt-card" id="sgQs" hidden><h2 id="sgQsH">2. 물음에 답해 주세요</h2><div id="sgQsB"></div></section>
<section class="lt-card"><h2 id="sgS2H">2. 아래 칸에 서명해 주세요</h2>
<div class="sg-pad" id="sgPad"><div class="ln"></div><div class="ph"><span class="m">여기에 마우스로 서명해요</span><span class="f">여기를 눌러 서명하기</span><span class="w">여기에 서명해요</span></div><canvas aria-label="서명 칸"></canvas></div>
<div class="lt-row" style="margin-top:8px;justify-content:flex-end"><button class="lt-btn" type="button" id="sgUndo">↶ 한 획 지우기</button><button class="lt-btn" type="button" id="sgClear">모두 지우기</button></div>
<label class="sg-agree"><input type="checkbox" id="sgOk"><span>위 안내를 읽었고, 이 서명을 냅니다.</span></label>
<button class="lt-btn go sg-send" type="button" id="sgSend">서명 내기</button>
<p class="lt-msg" id="sgMsg"></p></section>
<section class="lt-card" id="sgKko" hidden><p class="sg-kt">카카오톡에서 서명이 잘 안 되나요?</p><button class="lt-btn" type="button" id="sgKkoB"></button><p class="lt-msg" id="sgKkoH"></p><button class="lt-btn" type="button" id="sgKkoC">주소 복사하기</button></section>
</div>
<div id="sgFull" role="dialog" aria-label="크게 서명하기" hidden><div id="sgFullPad"></div><div id="sgWarm" hidden><div class="ar" aria-hidden="true"></div><b>먼저 화면을 아래로<br>쭉 쓸어내려 주세요</b><span>그다음 서명해요</span></div><p id="sgFMsg" role="status" hidden></p><div class="sg-fb"><button class="lt-btn" type="button" id="sgFUndo">한 획 지우기</button><button class="lt-btn" type="button" id="sgFClr">모두 지우기</button><button class="lt-btn go" type="button" id="sgFOk">다 썼어요</button></div></div>
<section class="lt-card sg-done" id="sgDone" hidden><div class="big" id="sgDoneT"></div><p id="sgDoneM"></p><img id="sgDoneI" alt="낸 서명"><p class="lt-msg">이 화면은 닫아도 돼요.</p>
<button class="lt-btn" type="button" id="sgAgain">다시 서명하기 <small>(고쳐 내기·다른 사람)</small></button></section>
</div>'''

def build():
    code = rd(HERE / 'Code.gs')
    rep = {'{TINT}': '#EAEFF6', '{IMG}': 'doc', '{TITLE}': '서명 받기', '{ICO}': '✍️', '{BODY}': BODY,
           '{INTRO}': '가정통신문 회신·동의서 서명을 링크 하나로 받아 선생님 구글 드라이브에 모아요.',
           '{DESC}': '링크를 열어 손가락으로 서명하면 선생님 구글 드라이브에 서명 그림이 모이는 교실 도구',
           '{CSS}': rd(LT / 'page.css') + '\n' + rd(HERE / 'sign.css'), '{HEADSNIP}': rd(OG / 'head_snip.html'),
           '{FOOT}': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '전자서명(그림)을 선생님 구글 드라이브에 모으는 교실 도구입니다.') + rd(OG / 'home.html').replace('{HOME}', '../index.html')}
    s = rd(LT / 'page.html').replace('href="../tools/index.html"', 'href="../index.html"')   # 서명하러 온 학부모도 보는 쪽이라 잠긴 선생님 메뉴가 아니라 첫 화면으로
    for k, v in rep.items(): s = s.replace(k, v)
    # 브라우저 자동 번역이 우리말을 엉뚱하게 바꾸지 않게(도장 만들기와 같은 문제, 2026-12-09)
    s = s.replace('<html ', '<html translate="no" ', 1).replace('<meta charset="UTF-8">', '<meta charset="UTF-8"><meta name="google" content="notranslate">', 1)
    js = 'window.SG_CODE=' + json.dumps(code, ensure_ascii=False).replace('</', '<\\/') + ';\n'
    s = s.replace('{QRLIB}', rd(ROOT / '_build' / 'class' / 'qr.min.js')).replace('{COMMON}', js + rd(LT / 'common.js')).replace('{APP}', rd(HERE / 'survey.js') + '\n' + rd(HERE / 'docfill.js') + '\n' + rd(HERE / 'connect.js') + '\n' + rd(HERE / 'sign.js'))
    out = ROOT / 'sign' / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda t: re.sub(r'<!--hj-c(?:theme|icons|emfont)-->.*?<!--/hj-c(?:theme|icons|emfont)-->|<!--hj-emfont-->.*?<!--/hj-emfont-->', '', t, flags=re.S)
    if strip(old) == strip(s): return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    print('서명 받기', '다시 만듦' if build() else '그대로')
