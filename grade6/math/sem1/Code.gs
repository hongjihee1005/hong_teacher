/**
 * 수학 개념 계단 앱 — 반 전체 기록을 구글 시트에 모으는 앱스 스크립트 (3~6학년 모든 단원 공용)
 *
 * 앱 HTML은 내려받지 않습니다. 이 코드만 붙여 넣으면 됩니다.
 * 1) 구글 시트를 새로 만들고 [확장 프로그램] > [Apps Script]를 엽니다.
 * 2) 이 코드를 Code.gs에 통째로 붙여 넣고 저장합니다.
 *    (수학 앱의 '선생님' 화면에서 비밀번호를 정하고 '코드 복사'를 누르면 아래 TEACHER_PIN이 이미 바뀌어 있어요.)
 * 3) [배포] > [새 배포] > 유형: 웹 앱 / 다음 사용자 인증 정보로 실행: 나 / 액세스 권한: 모든 사용자 > [배포]
 *    (처음 한 번은 '액세스 승인'을 눌러 허락합니다.)
 * 4) 나온 웹 앱 주소(…/exec)를 복사해 수학 앱의 '선생님' 화면 > '구글 시트 연결' 칸에 붙여 넣습니다.
 * 5) 그 화면의 '학생용 주소'를 학생들에게 알려 주면, 학생 기록이 이 시트의 '학습기록' 탭에 모입니다.
 *    한 번 연결한 기기는 3~6학년 다른 수학 앱에서도 같은 시트로 보냅니다.
 */
const TEACHER_PIN = '1234';        // ← 꼭 바꿔 주세요(기록을 볼 때 씁니다)
const SHEET_NAME = '학습기록';
const HEADERS = ['시각', '반', '번호', '이름', '단원', '차시', '차시 제목', '계단', '계단 이름', '해결', '시도 횟수', '학생 답', '수준'];
const VERSION = 'hj-math-2';

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.pin !== undefined) {                                          // 선생님 화면에서 기록 보기
    try { return json_({ rows: getRecords(p.pin) }); }
    catch (err) { return json_({ error: err.message }); }
  }
  return json_({ ok: true, v: VERSION });                            // 연결 확인
}

function doPost(e) {                                                   // 학생 기록 받기
  saveRecord(JSON.parse(e.postData.contents));
  return json_({ ok: true });
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) { sh = ss.insertSheet(SHEET_NAME); sh.appendRow(HEADERS); sh.setFrozenRows(1); }
  return sh;
}

function cell_(v, n) {                                                 // 수식처럼 읽히지 않게
  v = String(v == null ? '' : v).slice(0, n || 400);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function saveRecord(r) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);                                                // 여러 학생이 동시에 보내도 줄이 섞이지 않게
  try {
    sheet_().appendRow([new Date(), cell_(r.ban, 20), cell_(r.no, 20), cell_(r.name, 40), cell_(r.unit, 60),
      cell_(r.chasi, 20), cell_(r.title, 120), cell_(r.step, 10), cell_(r.stepName, 60),
      r.ok ? 'O' : 'X', Number(r.tries) || 0, cell_(r.answer, 400), cell_(r.level, 20)]);
  } finally { lock.releaseLock(); }
  return true;
}

function getRecords(pin) {
  if (String(pin) !== String(TEACHER_PIN)) throw new Error('비밀번호가 맞지 않아요.');
  const values = sheet_().getDataRange().getValues();
  const un = v => String(v).replace(/^'/, '');
  return values.slice(1).map(v => ({
    time: v[0] instanceof Date ? v[0].toISOString() : String(v[0]), ban: un(v[1]), no: un(v[2]), name: un(v[3]),
    unit: un(v[4]), chasi: un(v[5]), title: un(v[6]), step: un(v[7]), stepName: un(v[8]), ok: v[9] === 'O',
    tries: v[10], answer: un(v[11]), level: un(v[12])
  }));
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
