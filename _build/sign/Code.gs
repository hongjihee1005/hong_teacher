/* 전자서명 모으기 — 초등교사 홍지희 자료실 '서명 받기'(sign/index.html)와 함께 쓰는 Apps Script
   서명 그림은 이 스크립트를 만든 선생님의 구글 드라이브에만 저장됩니다.

   처음 한 번 하는 일
   1) 아래 KEY의 글자를 선생님만 아는 관리 비밀번호로 바꾸고 저장해요(8자 넘게, 다른 곳에 쓰지 않는 것).
   2) 위 함수 고르기에서 setup을 고르고 [실행] → 권한 허락(내 드라이브에 폴더·시트를 만듦).
   3) [배포] → [새 배포] → 유형 '웹 앱', 다음 사용자로 실행: '나', 액세스 권한: '모든 사용자' → [배포].
   4) 나온 웹 앱 주소(…/exec)를 '서명 받기' 화면에 붙여 넣어요.
   코드를 고쳤다면 [배포] → [배포 관리] → 연필 → 버전 '새 버전'으로 다시 배포해야 바뀐 것이 적용돼요. */
const KEY = '여기에-관리-비밀번호';

const VER = 5;
const MAXLEN = 400000;          // 서명 그림(base64) 최대 글자 수 — 약 300KB
const HEAD = ['받은 시각', '번호', '학생 이름', '서명한 분', '고른 것', '서명 파일 ID', '서명'];
const NCOL = 6;                 // 읽는 칸(서명 그림 칸 G는 보기용)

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
    if (d.a === 'delrow') return out_(delrow_(d.f, d.fid));
    if (d.a === 'peek') return out_(peek_(d.url, d.gid));
    if (d.a === 'tosheet') return out_(tosheet_(d));
    if (d.a === 'place') return out_(place_(d));
    return out_({ ok: false, msg: '모르는 요청이에요.' });
  } catch (err) { return out_({ ok: false, msg: '처리하지 못했어요. (' + err.message + ')' }); }
}

/* ── 서명 받기 ── */
function sign_(d) {
  const f = form_(d.f);
  if (!f) return { ok: false, msg: '서명 받기를 찾지 못했어요.' };
  if (!f.open) return { ok: false, msg: '이 서명 받기는 마감되었어요. 선생님께 여쭤 주세요.' };
  const no = String(d.no || '').trim(), name = clip_(d.name, 20), who = clip_(d.who, 20), ch = clip_(d.ch, 400);
  if (no && !/^\d{1,3}$/.test(no)) return { ok: false, msg: '번호는 숫자로 적어 주세요.' };
  if (!name) return { ok: false, msg: '학생 이름을 적어 주세요.' };
  if (f.who && !who) return { ok: false, msg: jo_(f.who, '을', '를') + ' 적어 주세요.' };
  if (f.ch && f.ch.length) {
    const picked = f.multi ? ch.split(/\s*,\s*/).filter(String) : [ch];
    if (!picked.length || picked.some(function (c) { return f.ch.indexOf(c) < 0; })) return { ok: false, msg: f.multi ? '고르는 칸에서 해당하는 것을 골라 주세요.' : '고르는 칸에서 하나를 골라 주세요.' };
  }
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
    const sh = sheet_(b, f);
    sh.appendRow([now, no ? Number(no) : '', name, who, ch, file.getId()]);
    picCell_(sh.getRange(sh.getLastRow(), 7), png, sh);   // 시트에서 바로 보이는 서명 그림

    return { ok: true, at: now.getTime() };
  } finally { lock.releaseLock(); }
}

/* ── 선생님 ── */
function list_() {
  const b = base_(), forms = allForms_();
  forms.forEach(function (f) {   // 같은 번호(번호가 없으면 같은 이름)로 다시 낸 것은 한 사람으로 셈
    const sh = b.ss.getSheetByName(f.id), last = sh ? sh.getLastRow() : 0, seen = {};
    if (last > 1) sh.getRange(2, 2, last - 1, 2).getValues().forEach(function (r) { seen[r[0] !== '' ? 'n' + r[0] : 'm' + String(r[1]).replace(/\s+/g, '')] = 1; });
    f.cnt = Object.keys(seen).length;
  });
  forms.sort(function (x, y) { return y.at - x.at; });
  return { ok: true, v: VER, forms: forms, folder: b.folder.getUrl(), sheet: b.ss.getUrl() };
}

function save_(x) {
  const id = /^[a-z0-9]{8}$/.test(x.id || '') ? x.id : Utilities.getUuid().replace(/-/g, '').slice(0, 8);
  const old = form_(id) || {};
  const f = {
    id: id, t: clip_(x.t, 60) || '서명 받기', body: clip_(x.body, 3000), who: clip_(x.who, 20),
    ch: (Array.isArray(x.ch) ? x.ch : []).map(function (c) { return clip_(c, 30); }).filter(String).slice(0, 12), multi: !!x.multi,
    keep: clip_(x.keep, 300), n: Math.max(0, Math.min(99, Number(x.n) || 0)),
    open: x.open === undefined ? (old.open === undefined ? true : old.open) : !!x.open, at: old.at || Date.now(),
    tpl: x.tpl === undefined ? (old.tpl || null) : tpl_(x.tpl),
    aud: x.aud === undefined ? (old.aud || '') : (x.aud === 'staff' ? 'staff' : ''), gl: old.gl || 0
  };
  const P = PropertiesService.getScriptProperties();
  if (x.grid !== undefined) { const g = grid_(x.grid); if (g) { P.setProperty('g_' + id, JSON.stringify(g)); f.gl = g.rows.length; } else { P.deleteProperty('g_' + id); f.gl = 0; } }
  P.setProperty('f_' + id, JSON.stringify(f));
  const b = base_(); sheet_(b, f); sub_(b, f);
  return { ok: true, form: f };
}

function rows_(id, withImg) {
  const f = form_(id); if (!f) return { ok: false, msg: '서명 받기를 찾지 못했어요.' };
  const sh = base_().ss.getSheetByName(f.id);
  const last = sh ? sh.getLastRow() : 0;
  const vals = last > 1 ? sh.getRange(2, 1, last - 1, NCOL).getValues() : [];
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
  p.deleteProperty('d_' + f.id); p.deleteProperty('f_' + f.id); p.deleteProperty('g_' + f.id);
  return { ok: true };
}

/* 서명 하나 지우기: 기록 시트의 그 줄을 지우고, 서명 그림 파일은 드라이브 휴지통으로 */
function delrow_(id, fid) {
  const f = form_(id); if (!f) return { ok: false, msg: '서명 받기를 찾지 못했어요.' };
  fid = String(fid || ''); if (!/^[\w-]{10,}$/.test(fid)) return { ok: false, msg: '지울 서명을 찾지 못했어요.' };
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = base_().ss.getSheetByName(f.id), last = sh ? sh.getLastRow() : 0;
    if (last > 1) {
      const ids = sh.getRange(2, 6, last - 1, 1).getValues();
      for (let i = ids.length - 1; i >= 0; i--) if (String(ids[i][0]) === fid) sh.deleteRow(i + 2);
    }
    try { DriveApp.getFileById(fid).setTrashed(true); } catch (err) {}
    return { ok: true };
  } finally { lock.releaseLock(); }
}

/* ── 서명 받을 구글 시트(선생님 것) ── */
function book_(url) {
  if (!/^https:\/\/docs\.google\.com\/spreadsheets\/d\/[\w-]{20,}/.test(String(url || ''))) throw new Error('구글 시트 주소가 아니에요.');
  return SpreadsheetApp.openByUrl(url);
}
function tab_(ss, gid) {
  const tabs = ss.getSheets();
  return tabs.filter(function (t) { return String(t.getSheetId()) === String(gid); })[0] || tabs[0];
}
function peek_(url, gid) {
  const ss = book_(url), sh = tab_(ss, gid);
  const R = Math.min(sh.getLastRow(), 300), C = Math.min(sh.getLastColumn(), 30);
  const vals = R && C ? sh.getRange(1, 1, R, C).getDisplayValues() : [];
  const merges = R && C ? sh.getRange(1, 1, R, C).getMergedRanges().map(function (m) { return [m.getRow() - 1, m.getColumn() - 1, m.getNumRows(), m.getNumColumns()]; }) : [];
  return { ok: true, title: ss.getName(), tab: sh.getName(), gid: sh.getSheetId(),
    tabs: ss.getSheets().map(function (t) { return { name: t.getName(), gid: t.getSheetId() }; }), vals: vals, merges: merges };
}
/* d = {f, url, gid, hr, map:{no,name,who,ch,sign,sx:[]}[], seq} — 번호(없으면 이름)로 줄을 찾아 서명 그림을 칸에 넣음 */
function tosheet_(d) {
  const f = form_(d.f); if (!f) return { ok: false, msg: '서명 받기를 찾지 못했어요.' };
  const ss = book_(d.url), sh = tab_(ss, d.gid);
  const res = rows_(f.id, false); if (!res.ok) return res;
  const by = {}, byName = {};
  res.rows.forEach(function (r) { if (r.no !== '') by[r.no] = r; else byName[String(r.name).replace(/\s+/g, '')] = r; });
  const R = sh.getLastRow(), C = Math.max(sh.getLastColumn(), 1);
  const vals = R > d.hr + 1 ? sh.getRange(d.hr + 2, 1, R - d.hr - 1, C).getDisplayValues() : [];
  const nameOf = {}; res.rows.forEach(function (r) { nameOf[String(r.name).replace(/\s+/g, '')] = r; });
  const used = {}; let n = 0, k = 0;
  const seqList = Object.keys(by).map(Number).sort(function (a, b) { return a - b; }).map(function (x) { return by[x]; });
  for (let i = 0; i < vals.length; i++) {
    const row = d.hr + 2 + i;
    (d.map || []).forEach(function (g) {
      if (g.sign == null && !(g.pkl && g.pkl.length)) return;
      const gk = g.sign != null ? g.sign : 'p' + g.pkl[0].c;
      let r = null;
      if (d.seq) r = seqList[k++] || null;
      else {
        const nv = g.no != null ? String(vals[i][g.no] || '').replace(/[^0-9]/g, '') : '';
        const nm = g.name != null ? String(vals[i][g.name] || '').replace(/\s+/g, '') : '';
        if (nv && by[Number(nv)]) r = by[Number(nv)]; else if (nm && nameOf[nm]) r = nameOf[nm];
      }
      if (!r || !r.fid || used[r.fid + ':' + gk]) return;
      let cols = g.sign != null ? [g.sign].concat(g.sx || []) : [];
      if (g.sign == null) {  /* 칸 고르기: 고른 칸 이름과 같은 칸에만 */
        const nzf = function (t) { return String(t || '').replace(/\s+/g, ''); };
        const picked = String(r.ch || '').split(/\s*,\s*/).map(nzf).filter(String);
        cols = g.pkl.filter(function (o) { return picked.indexOf(nzf(o.label)) >= 0; }).map(function (o) { return Number(o.c); });
        if (!cols.length) return;
      }
      used[r.fid + ':' + gk] = 1;
      let png = '';
      try { png = 'data:image/png;base64,' + Utilities.base64Encode(DriveApp.getFileById(r.fid).getBlob().getBytes()); } catch (err) { return; }
      if (d.seq) { if (g.no != null && !vals[i][g.no]) sh.getRange(row, g.no + 1).setValue(r.no); if (g.name != null && !vals[i][g.name]) sh.getRange(row, g.name + 1).setValue(r.name); }
      if (g.who != null && r.who && !vals[i][g.who]) sh.getRange(row, g.who + 1).setValue(r.who);
      if (g.ch != null && r.ch) sh.getRange(row, g.ch + 1).setValue(vals[i][g.ch] ? vals[i][g.ch] + '  ✔ ' + r.ch : r.ch);
      cols.forEach(function (c) { picCell_(sh.getRange(row, c + 1), png, sh); n++; });
    });
  }
  return { ok: true, n: n, url: ss.getUrl() + '#gid=' + sh.getSheetId() };
}
/* 칸 안에 그림(CellImage) — 안 되면 칸 위에 떠 있는 그림 */
function picCell_(rg, png, sh) {
  try {
    rg.setValue(SpreadsheetApp.newCellImage().setSourceUrl(png).setAltTextTitle('서명').build());
    if (sh.getRowHeight(rg.getRow()) < 40) sh.setRowHeight(rg.getRow(), 40);
  } catch (err) {
    try { sh.insertImage(Utilities.newBlob(Utilities.base64Decode(png.split(',')[1]), 'image/png', 'sign.png'), rg.getColumn(), rg.getRow()); } catch (e2) {}
  }
}
function tpl_(t) {
  if (!t || typeof t !== 'object') return null;
  const o = { kind: clip_(t.kind, 8), mode: clip_(t.mode, 8), name: clip_(t.name, 80), n: Math.max(0, Math.min(999, Number(t.n) || 0)), k: Math.max(0, Math.min(20, Number(t.k) || 0)) };
  if (t.url && /^https:\/\/docs\.google\.com\/spreadsheets\/d\//.test(t.url)) o.url = clip_(t.url, 300);
  if (t.gid != null) o.gid = clip_(t.gid, 20);
  if (t.set) { const j = JSON.stringify(t.set); if (j.length < 3000) o.set = JSON.parse(j); }
  return o;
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
function pub_(f) {
  let grid = null;
  if (f.gl) { try { grid = JSON.parse(PropertiesService.getScriptProperties().getProperty('g_' + f.id) || 'null'); } catch (err) { grid = null; } }
  return { id: f.id, t: f.t, body: f.body, who: f.who, ch: f.ch, multi: !!f.multi, keep: f.keep, open: f.open, aud: f.aud || '', grid: grid };
}
/* 서명하는 화면에 보여 줄 표: {h:[누를 칸 이름], rows:[[번호, 이름]], pk:고를 칸인지} */
function grid_(g) {
  if (!g || typeof g !== 'object' || !Array.isArray(g.h) || !Array.isArray(g.rows)) return null;
  const o = { h: g.h.slice(0, 16).map(function (x) { return clip_(x, 24); }), pk: !!g.pk, nh: clip_(g.nh, 12),
    rows: g.rows.slice(0, 120).map(function (r) { return [clip_(r && r[0], 4), clip_(r && r[1], 20)]; }).filter(function (r) { return r[0] || r[1]; }) };
  if (!o.h.length || !o.rows.length) return null;
  return JSON.stringify(o).length < 8000 ? o : null;
}
/* d = {f, url, gid, items:[{r, c, png}]} — 선생님이 직접 놓은 자리에 서명 그림 */
function place_(d) {
  const f = form_(d.f); if (!f) return { ok: false, msg: '서명 받기를 찾지 못했어요.' };
  const ss = book_(d.url), sh = tab_(ss, d.gid); let n = 0;
  (d.items || []).slice(0, 400).forEach(function (it) {
    const r = Number(it.r), c = Number(it.c), png = String(it.png || '');
    if (!(r >= 0 && r < 2000 && c >= 0 && c < 200)) return;
    if (!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(png) || png.length > MAXLEN) return;
    picCell_(sh.getRange(r + 1, c + 1), png, sh); n++;
  });
  return { ok: true, n: n, url: ss.getUrl() + '#gid=' + sh.getSheetId() };
}
function base_() {
  const p = PropertiesService.getScriptProperties();
  let folder = null, ss = null;
  try { const id = p.getProperty('folder'); if (id) { folder = DriveApp.getFolderById(id); if (folder.isTrashed()) folder = null; } } catch (err) { folder = null; }
  if (!folder) { folder = DriveApp.createFolder('전자서명 모음'); p.setProperty('folder', folder.getId()); p.deleteProperty('sheet'); }
  try { const id = p.getProperty('sheet'); if (id) ss = SpreadsheetApp.openById(id); } catch (err) { ss = null; }
  if (!ss) { ss = SpreadsheetApp.create('전자서명 기록'); DriveApp.getFileById(ss.getId()).moveTo(folder); p.setProperty('sheet', ss.getId()); }
  return { folder: folder, ss: ss };
}
function sheet_(b, f) {
  let sh = b.ss.getSheetByName(f.id);
  if (!sh) {
    sh = b.ss.insertSheet(f.id); sh.appendRow(HEAD); sh.setFrozenRows(1); sh.setColumnWidth(7, 160);
    const first = b.ss.getSheets()[0];
    if (first.getName() !== f.id && first.getLastRow() === 0 && /^(Sheet1|시트1|안내)$/.test(first.getName())) b.ss.deleteSheet(first);
  }
  if (!sh.getRange(1, 7).getValue()) { sh.getRange(1, 7).setValue('서명'); sh.setColumnWidth(7, 160); }   // 버전 1에서 만든 탭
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
