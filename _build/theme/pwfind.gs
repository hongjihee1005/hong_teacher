// 교사 메뉴 '비밀번호 찾기' — 홍지희 선생님 구글 계정의 Apps Script 웹 앱(2026-12-02)
// 누가 단추를 눌러도 비밀번호는 정해진 메일 주소로만 갑니다(누른 사람 화면에는 나오지 않음).
// 비밀번호는 이 코드에 적지 않고 '프로젝트 설정 → 스크립트 속성'에 PW로 넣습니다(사이트 비밀번호를 바꾸면 여기도 같이).
const TO = 'hongjihee1005@gmail.com';
function doGet() {
  const p = PropertiesService.getScriptProperties(), now = Date.now();
  if (now - Number(p.getProperty('last') || 0) < 10 * 60 * 1000) return out('wait');   // 10분에 한 번만(장난으로 여러 번 눌러도)
  const pw = p.getProperty('PW');
  if (!pw) return out('none');
  MailApp.sendEmail(TO, '[초등교사 홍지희 수업 자료실] 교사 메뉴 비밀번호',
    '지금 교사 메뉴 비밀번호: ' + pw + '\n\n사이트의 「비밀번호 찾기」를 눌러 보낸 메일입니다. 누르지 않았는데 이 메일이 왔다면 비밀번호 바꾸기를 생각해 보세요.');
  p.setProperty('last', String(now));
  return out('sent');
}
function out(t) { return ContentService.createTextOutput(t); }
