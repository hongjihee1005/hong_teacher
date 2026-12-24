/* 보석 광산 3D — 함께 캐기 연결. 독서골든벨(golden-bell-manbok)의 방식을 가져옴: 먼저 기기끼리 직접(PeerJS), 막히면 공개 중계 서버(MQTT)로.
   서버에 자료를 두지 않음. 중계 서버로 가는 글은 방 번호로 만든 열쇠로 암호화. 보내는 것은 별명·캐릭터·모은 돈·맞힌 수뿐.
   선생님은 3초마다 '지금 상태' 전체를, 학생은 '내 상태' 전체를 보냄 → 중간에 몇 개 빠져도 다음 것으로 맞춰짐 */
import { Peer } from 'peerjs';
const Q = new URLSearchParams(location.search), DEV = /^(localhost|127\.0\.0\.1)$/.test(location.hostname), T = k => DEV ? Q.get(k) : null; /* 시험용 주소는 내 컴퓨터에서만 */
const URLS = T('relay') ? T('relay').split(',') : ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://mqtt.eclipseprojects.io:443/mqtt'];
const ID = p => 'hj-bomul-mine-' + p, TP = p => 'hj-bomul-mine-v1/' + p, E8 = new TextEncoder(), D8 = new TextDecoder();
const popt = () => { const o = { debug: 0, config: { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' }] } }; if (T('peerport')) Object.assign(o, { host: 'localhost', port: +T('peerport'), path: '/', secure: false }); return o };
async function mkKey(pin) { const b = await crypto.subtle.importKey('raw', E8.encode('mine:' + pin), 'PBKDF2', false, ['deriveKey']); return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: E8.encode('hj-bomul-mine'), iterations: 2000, hash: 'SHA-256' }, b, { name: 'AES-GCM', length: 128 }, false, ['encrypt', 'decrypt']) }
async function seal(k, o) { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, E8.encode(JSON.stringify(o)))), r = new Uint8Array(12 + c.length); r.set(iv); r.set(c, 12); return r }
const open = async (k, b) => JSON.parse(D8.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, k, b.slice(12))));
const cat = (...a) => { const o = new Uint8Array(a.reduce((s, x) => s + x.length, 0)); let i = 0; a.forEach(x => { o.set(x, i); i += x.length }); return o }, str = s => { const b = E8.encode(s); return cat([b.length >> 8, b.length & 255], b) };
const pkt = (t, b) => { const l = []; let n = b.length; do { let d = n % 128; n = Math.floor(n / 128); if (n) d |= 128; l.push(d) } while (n); return cat([t], l, b) };
/* 아주 작은 MQTT(웹소켓) */
function mqtt(url, topic, onmsg, onopen, onend) { let ws, buf = new Uint8Array(0), ping, ok = false, dead = false; const end = () => { if (dead) return; dead = true; clearInterval(ping); clearTimeout(to); try { ws.close() } catch (e) {} onend && onend() }, to = setTimeout(end, 9000), me = { url, get ok() { return ok && !dead }, pub(t, b) { if (me.ok) try { ws.send(pkt(0x30, cat(str(t), b))) } catch (e) {} }, close() { onend = null; end() } };
  try { ws = new WebSocket(url, ['mqtt']) } catch (e) { setTimeout(end); return me } ws.binaryType = 'arraybuffer'; ws.onopen = () => ws.send(pkt(0x10, cat(str('MQTT'), [4, 2, 0, 60], str('hm' + Math.random().toString(36).slice(2, 12))))); ws.onclose = end; ws.onerror = () => {};
  ws.onmessage = ev => { buf = cat(buf, new Uint8Array(ev.data)); while (buf.length >= 2) { let m = 1, len = 0, i = 1, b; do { if (i >= buf.length) return; b = buf[i++]; len += (b & 127) * m; m *= 128 } while (b & 128); if (buf.length < i + len) return; const t = buf[0] >> 4, d = buf.slice(i, i + len); buf = buf.slice(i + len);
    if (t === 2) { if (d[1]) return end(); clearTimeout(to); ok = true; ws.send(pkt(0x82, cat([0, 1], str(topic), [0]))); ping = setInterval(() => { try { ws.send(new Uint8Array([0xC0, 0])) } catch (e) {} }, 30000) } else if (t === 9) onopen && onopen(me); else if (t === 3) onmsg(d.slice(2 + (d[0] << 8 | d[1])), me) } }; return me }
export const newPin = () => String(100000 + crypto.getRandomValues(new Uint32Array(1))[0] % 900000);

/* ── 선생님: 방 열기 ── on.msg(m) · on.ready(pin) · on.stat() */
export function host(pin, fixed, on) {
  let peer, dead = false, key = null, tries = 0, rel = [], conns = new Set(), ready = false; const used = new Map(), chain = { in: Promise.resolve(), out: Promise.resolve() };
  const me = { pin, p2p: () => !!(peer && peer.open), relays: () => rel.filter(r => r.ok).length, total: URLS.length,
    cast(o) { conns.forEach(c => { if (c.open) try { c.send(o) } catch (e) {} }); const L = rel.filter(r => r.ok && Date.now() - (used.get(r.url) || 0) < 40000); if (L.length && key) chain.out = chain.out.then(() => seal(key, o)).then(b => L.forEach(r => r.pub(TP(me.pin) + '/all', b))).catch(() => {}) },
    close() { dead = true; try { peer.destroy() } catch (e) {} rel.forEach(r => r.close()) } };
  const go = () => { if (!ready) { ready = true; on.ready(me.pin) } on.stat() };
  const relays = async () => { try { key = await mkKey(me.pin) } catch (e) { return } URLS.forEach((u, i) => { const up = () => { if (dead) return; rel[i] = mqtt(u, TP(me.pin) + '/up', (b, r) => { chain.in = chain.in.then(() => open(key, b)).then(m => { if (m && m.sid) { used.set(r.url, Date.now()); on.msg(m) } }).catch(() => {}) }, go, () => { on.stat(); setTimeout(up, 5000) }) }; up() }) };
  const start = () => { if (dead) return; peer = new Peer(ID(me.pin), popt()); peer.on('open', () => { go(); if (!rel.length) relays() });
    peer.on('connection', c => { conns.add(c); c.on('data', m => { if (m && typeof m === 'object' && m.sid) on.msg(m) }); const x = () => conns.delete(c); c.on('close', x); c.on('error', x) }); peer.on('disconnected', () => { on.stat(); if (!dead) setTimeout(() => { try { if (!peer.destroyed && !dead) peer.reconnect() } catch (e) {} }, 2000) });
    peer.on('error', e => { if (e.type === 'unavailable-id') { peer.destroy(); if (fixed && tries++ < 12) return setTimeout(start, 2500); if (!fixed && !ready) { me.pin = newPin(); return setTimeout(start, 200) } } else if (!peer.open && /network|server|socket|browser/.test(e.type)) { if (!rel.length) relays(); try { peer.destroy() } catch (x) {} if (!dead && e.type !== 'browser-incompatible') setTimeout(start, 8000) } on.stat() }) };
  start(); setTimeout(() => { if (!rel.length && !dead) relays() }, 5000); return me }

/* ── 학생: 들어가기 ── on.msg(m) · on.stat('find'|'on'|'none'|'lost') · hello() 내 상태 */
export function join(pin, sid, hello, on) {
  let peer, conn = null, mq = [], win = null, dead = false, seen = 0, key = null, n = 0, st = '', noroom = false, t0 = Date.now(), run = 0; const ch = { in: Promise.resolve(), out: Promise.resolve() };
  const stat = s => { if (s !== st) { st = s; on.stat(s) } }, got = m => { if (dead || !m || m.t !== 'st') return; seen = Date.now(); stat('on'); on.msg(m) };
  const pubTo = (r, o) => { ch.out = ch.out.then(() => seal(key, o)).then(b => r.pub(TP(pin) + '/up', b)).catch(() => {}) };
  const me = { send(o) { o = { ...o, sid }; if (conn && conn.open) { try { conn.send(o); return } catch (e) {} } if (win && win.ok) pubTo(win, o) }, via: () => conn && conn.open ? 'p2p' : win && win.ok ? 'relay' : '', close() { dead = true; clearInterval(tick); drop() } };
  const drop = () => { try { peer && peer.destroy() } catch (e) {} peer = conn = null; mq.forEach(r => r.close()); mq = []; win = null };
  const viaRelay = async my => { if (dead || my !== run || mq.length) return; try { key = key || await mkKey(pin) } catch (e) { return stat('none') } if (dead || my !== run) return; const s0 = [...sid].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 0);
    URLS.map((u, i) => URLS[(i + s0) % URLS.length]).forEach((u, i) => setTimeout(() => { if (dead || my !== run || win) return; let hi; const r = mqtt(u, TP(pin) + '/all', b => { ch.in = ch.in.then(() => open(key, b)).then(m => { if (my !== run || (win && win !== r)) return; if (!win && !(conn && conn.open)) { win = r; mq.forEach(q => q !== r && q.close()) } if (win === r) got(m) }).catch(() => {}) }, () => { const f = () => { if (!win && !dead && my === run) pubTo(r, { ...hello(), sid }); else clearInterval(hi) }; f(); hi = setInterval(f, 2500) }, () => { clearInterval(hi); if (win === r) win = null }); mq.push(r) }, i * 1800 + Math.random() * 1200)) };
  const start = () => { if (dead) return; drop(); const my = ++run; n++; noroom = false; if (st !== 'lost') stat('find'); t0 = Date.now(); const P = peer = new Peer(popt()); const fb = () => { if (my === run && !(conn && conn.open)) viaRelay(my) }; if (T('p2p') === '0') { P.destroy(); fb(); return } setTimeout(fb, 5000);
    P.on('open', () => { if (my !== run) return; const c = P.connect(ID(pin), { reliable: true }); c.on('open', () => { if (my !== run) return; if (win) return c.close(); conn = c; c.send({ ...hello(), sid }) }); c.on('data', m => { if (conn === c) got(m) }); c.on('close', () => { if (conn === c) { conn = null; seen = Math.min(seen, Date.now() - 9000) } }) });
    P.on('error', e => { if (e.type === 'peer-unavailable') noroom = true; fb() }) };
  const tick = setInterval(() => { const g = Date.now() - Math.max(seen, t0); if (seen && Date.now() - seen > 12000) stat('lost'); if (!seen && ((noroom && g > 13000) || g > 20000)) stat('none'); if (g > 20500 || (st === 'lost' && g > 13000 && !me.via())) start() }, 1000);
  start(); return me }
