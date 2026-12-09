/* 전자서명 모으기 — 초등교사 홍지희 자료실 '서명 받기'(sign/index.html)와 함께 쓰는 Apps Script
   서명 그림은 이 스크립트를 만든 선생님의 구글 드라이브에만 저장됩니다.

   처음 한 번 하는 일
   1) 아래 KEY의 글자를 선생님만 아는 관리 비밀번호로 바꾸고 저장해요(8자 넘게, 다른 곳에 쓰지 않는 것).
   2) 위 함수 고르기에서 setup을 고르고 [실행] → 권한 허락(내 드라이브에 폴더·시트를 만듦).
   3) [배포] → [새 배포] → 유형 '웹 앱', 다음 사용자로 실행: '나', 액세스 권한: '모든 사용자' → [배포].
   4) 나온 웹 앱 주소(…/exec)를 '서명 받기' 화면에 붙여 넣어요.
   코드를 고쳤다면 [배포] → [배포 관리] → 연필 → 버전 '새 버전'으로 다시 배포해야 바뀐 것이 적용돼요. */
const KEY = '여기에-관리-비밀번호';

const VER = 1;
const MAXLEN = 400000;          // 서명 그림(base64) 최대 글자 수 — 약 300KB
const HEAD = ['받은 시각', '번호', '학생 이름', '서명한 분', '고른 것', '서명 파일 ID'];

function setup() {
  const b = base_();
  Logger.log('준비 끝! 서명 폴더: ' + b.folder.getUrl());
  Logger.log('기록 시트: ' + b.ss.getUrl());
  if (!keyOk_()) Logger.log('⚠️ 맨 위 KEY를 선생님만 아는 비밀번호(8자 넘게)로 바꾸고 저장하세요.');
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  try {
    if (p.a === 'form') {
      const f = form_(p.f);
      if (!f) return out_({ ok: false, msg: '서명 받기를 찾지 못했어요. 선생님께 링크를 다시 받아 주세요.' });
      return out_({ ok: true, form: pub_(f) });
    }
    return out_({ ok: true, v: VER, ready: keyOk_() });
  } catch (err) { return out_({ ok: false, msg: '잠시 뒤에 다시 해 주세요. (' + err.message + ')' }); }
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, msg: '보낸 내용을 읽지 못했어요.' }); }
  try {
    if (d.a === 'sign') return out_(sign_(d));
    if (!keyOk_()) return out_({ ok: false, msg: 'Apps Script 맨 위 KEY를 바꾸고 저장한 뒤 새 버전으로 다시 배포해 주세요.' });
    if (String(d.key || '') !== KEY) { Utilities.sleep(1500); return out_({ ok: false, auth: true, msg: '관리 비밀번호가 맞지 않아요.' }); }
    if (d.a === 'list') return out_(list_());
    if (d.a === 'save') return out_(save_(d.form || {}));
    if (d.a === 'rows') return out_(rows_(d.f, !!d.img));
    if (d.a === 'del') return out_(del_(d.f));
    return out_({ ok: false, msg: '모르는 요청이에요.' });
  } catch (err) { return out_({ ok: false, msg: '처리하지 못했어요. (' + err.message + ')' }); }
}

/* ── 서명 받기 ── */
function sign_(d) {
  const f = form_(d.f);
  if (!f) return { ok: false, msg: '서명 받기를 찾지 못했어요.' };
  if (!f.open) return { ok: false, msg: '이 서명 받기는 마감되었어요. 선생님께 여쭤 주세요.' };
  const no = String(d.no || '').trim(), name = clip_(d.name, 20), who = clip_(d.who, 20), ch = clip_(d.ch, 30);
  if (no && !/^\d{1,3}$/.test(no)) return { ok: false, msg: '번호는 숫자로 적어 주세요.' };
  if (!name) return { ok: false, msg: '학생 이름을 적어 주세요.' };
  if (f.who && !who) return { ok: false, msg: jo_(f.who, '을', '를') + ' 적어 주세요.' };
  if (f.ch && f.ch.length && f.ch.indexOf(ch) < 0) return { ok: false, msg: '고르는 칸에서 하나를 골라 주세요.' };
  const png = String(d.png || '');
  const m = /^data:image\/png;base64,([A-Za-z0-9+/=]+)$/.exec(png);
  if (!m || png.length > MAXLEN) return { ok: false, msg: '서명 그림이 올바르지 않아요. 다시 서명해 주세요.' };
  const bytes = Utilities.base64Decode(m[1]);
  if (bytes.length < 8 || bytes[0] !== -119 || bytes[1] !== 80 || bytes[2] !== 78 || bytes[3] !== 71) return { ok: false, msg: '서명 그림이 올바르지 않아요.' };
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const b = base_(), now = new Date();
    const stamp = Utilities.formatDate(now, Session.getScriptTimeZone(), 'yyyyMMdd-HHmmss');
    const fname = (no ? ('0' + no).slice(-2) + '번_' : '') + safe_(name) + '_' + stamp + '.png';
    const file = sub_(b, f).createFile(Utilities.newBlob(bytes, 'image/png', fname));
    sheet_(b, f).appendRow([now, no ? Number(no) : '', name, who, ch, file.getId()]);
    return { ok: true, at: now.getTime() };
  } finally { lock.releaseLock(); }
}

/* ── 선생님 ── */
function list_() {
  const b = base_(), forms = allForms_();
  forms.forEach(function (f) { const sh = b.ss.getSheetByName(f.id); f.cnt = sh ? Math.max(0, sh.getLastRow() - 1) : 0; });
  forms.sort(function (x, y) { return y.at - x.at; });
  return { ok: true, forms: forms, folder: b.folder.getUrl(), sheet: b.ss.getUrl() };
}

function save_(x) {
  const id = /^[a-z0-9]{8}$/.test(x.id || '') ? x.id : Utilities.getUuid().replace(/-/g, '').slice(0, 8);
  const old = form_(id) || {};
  const f = {
    id: id, t: clip_(x.t, 60) || '서명 받기', body: clip_(x.body, 3000), who: clip_(x.who, 20),
    ch: (Array.isArray(x.ch) ? x.ch : []).map(function (c) { return clip_(c, 30); }).filter(String).slice(0, 6),
    keep: clip_(x.keep, 300), n: Math.max(0, Math.min(99, Number(x.n) || 0)),
    open: x.open === undefined ? (old.open === undefined ? true : old.open) : !!x.open, at: old.at || Date.now()
  };
  PropertiesService.getScriptProperties().setProperty('f_' + id, JSON.stringify(f));
  const b = base_(); sheet_(b, f); sub_(b, f);
  return { ok: true, form: f };
}

function rows_(id, withImg) {
  const f = form_(id); if (!f) return { ok: false, msg: '서명 받기를 찾지 못했어요.' };
  const sh = base_().ss.getSheetByName(f.id);
  const last = sh ? sh.getLastRow() : 0;
  const vals = last > 1 ? sh.getRange(2, 1, last - 1, HEAD.length).getValues() : [];
  const rows = vals.map(function (r) {
    const o = { at: r[0] instanceof Date ? r[0].getTime() : 0, no: r[1] === '' ? '' : Number(r[1]), name: String(r[2]), who: String(r[3]), ch: String(r[4]), fid: String(r[5]) };
    if (withImg && o.fid) { try { o.img = 'data:image/png;base64,' + Utilities.base64Encode(DriveApp.getFileById(o.fid).getBlob().getBytes()); } catch (err) { o.img = ''; } }
    return o;
  });
  return { ok: true, rows: rows };
}

function del_(id) {
  const f = form_(id); if (!f) return { ok: true };
  const b = base_();
  const sh = b.ss.getSheetByName(f.id);
  if (sh) { if (b.ss.getSheets().length === 1) b.ss.insertSheet('안내'); b.ss.deleteSheet(sh); }
  const p = PropertiesService.getScriptProperties(), fid = p.getProperty('d_' + f.id);
  if (fid) { try { DriveApp.getFolderById(fid).setTrashed(true); } catch (err) {} }
  p.deleteProperty('d_' + f.id); p.deleteProperty('f_' + f.id);
  return { ok: true };
}

/* ── 도우미 ── */
function jo_(w, a, b) { const c = w.charCodeAt(w.length - 1); return w + (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? a : b); }
function keyOk_() { return KEY.length >= 8 && KEY !== '여기에-관리-비밀번호'; }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clip_(s, n) { return String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n); }
function safe_(s) { return String(s).replace(/[\\/:*?"<>|]/g, '').slice(0, 20) || '이름'; }
function form_(id) {
  if (!/^[a-z0-9]{8}$/.test(String(id || ''))) return null;
  const v = PropertiesService.getScriptProperties().getProperty('f_' + id);
  return v ? JSON.parse(v) : null;
}
function allForms_() {
  const all = PropertiesService.getScriptProperties().getProperties();
  return Object.keys(all).filter(function (k) { return /^f_[a-z0-9]{8}$/.test(k); }).map(function (k) { return JSON.parse(all[k]); });
}
function pub_(f) { return { id: f.id, t: f.t, body: f.body, who: f.who, ch: f.ch, keep: f.keep, open: f.open }; }
function base_() {
  const p = PropertiesService.getScriptProperties();
  let folder = null, ss = null;
  try { const id = p.getProperty('folder'); if (id) { folder = DriveApp.getFolderById(id); if (folder.isTrashed()) folder = null; } } catch (err) { folder = null; }
  if (!folder) { folder = DriveApp.createFolder('전자서명 모음 (초등교사 홍지희 자료실)'); p.setProperty('folder', folder.getId()); p.deleteProperty('sheet'); }
  try { const id = p.getProperty('sheet'); if (id) ss = SpreadsheetApp.openById(id); } catch (err) { ss = null; }
  if (!ss) { ss = SpreadsheetApp.create('전자서명 기록'); DriveApp.getFileById(ss.getId()).moveTo(folder); p.setProperty('sheet', ss.getId()); }
  return { folder: folder, ss: ss };
}
function sheet_(b, f) {
  let sh = b.ss.getSheetByName(f.id);
  if (!sh) {
    sh = b.ss.insertSheet(f.id); sh.appendRow(HEAD); sh.setFrozenRows(1);
    const first = b.ss.getSheets()[0];
    if (first.getName() !== f.id && first.getLastRow() === 0 && /^(Sheet1|시트1|안내)$/.test(first.getName())) b.ss.deleteSheet(first);
  }
  sh.getRange(1, 8).setValue(f.t);   // 시트 탭 옆에 제목을 적어 둠(H1)
  return sh;
}
function sub_(b, f) {
  const p = PropertiesService.getScriptProperties();
  let d = null;
  try { const id = p.getProperty('d_' + f.id); if (id) { d = DriveApp.getFolderById(id); if (d.isTrashed()) d = null; } } catch (err) { d = null; }
  if (!d) { d = b.folder.createFolder(safe_(f.t) + ' (' + f.id + ')'); p.setProperty('d_' + f.id, d.getId()); }
  return d;
}
