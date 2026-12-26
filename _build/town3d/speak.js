/* 마이크: ① 브라우저의 음성 인식(크롬 등은 목소리를 브라우저 회사 서버로 보내 글자로 바꿈) ② 이 기기 안에서만 녹음해 다시 듣기(아무 데도 보내지 않고 저장도 안 함) */
export const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null, canRec = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
let stopNow = null, url = null, au = null;
/* 듣는 동안 배경음악과 말소리를 끔(마이크로 다시 들어가지 않게) */
const quiet = q => { SND3.hush(); SND3.set(!q) };
export const stopMic = () => { if (stopNow) stopNow(); if (au) { au.pause(); au = null } };
export const free = () => { stopMic(); if (url) { URL.revokeObjectURL(url); url = null } };
export const hasRec = () => !!url;
/* live(지금까지 들린 말) · done(잘못, [후보 말…]) → 돌려주는 함수를 부르면 '다 말했어요' */
export function listen(live, done) {
  stopMic(); const r = new SR(); let L = [], err = '', part = '', off = false, tm = 0; r.lang = 'en-US'; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
  const end = quit => { if (off) return; off = true; clearTimeout(tm); stopNow = null; quiet(false); if (!quit) done(L.length || part ? '' : err || 'no-speech', L.length ? L : part ? [part] : []) };
  r.onresult = e => { const F = [...e.results], top = F.map(x => x[0].transcript).join(' '); part = top; live(top); if (F.every(x => x.isFinal)) L = F.length === 1 ? [...F[0]].map(a => a.transcript) : [top] };
  r.onerror = e => { err = e.error || 'error' }; r.onend = () => end(); quiet(true);
  try { r.start() } catch (e) { err = 'error'; setTimeout(end, 0) }
  tm = setTimeout(() => { try { r.stop() } catch (e) {} setTimeout(end, 2500) }, 12000);
  stopNow = () => { end(true); try { r.abort() } catch (e) {} }; return () => { try { r.stop() } catch (e) {} setTimeout(end, 3500) }
}
/* 녹음: ready(녹음 시작) · done(잘못) */
export function record(ready, done) {
  free(); let off = false, st = null, mr = null, tm = 0; const B = [], close = () => { clearTimeout(tm); st && st.getTracks().forEach(t => t.stop()); quiet(false) }; quiet(true);
  stopNow = () => { off = true; stopNow = null; if (mr && mr.state !== 'inactive') mr.stop(); close() };
  navigator.mediaDevices.getUserMedia({ audio: true }).then(s => { st = s; if (off) return close(); mr = new MediaRecorder(s); mr.ondataavailable = e => B.push(e.data); mr.onstop = () => { close(); if (off) return; stopNow = null; url = URL.createObjectURL(new Blob(B, { type: mr.mimeType })); done('') }; mr.start(); tm = setTimeout(() => mr.state !== 'inactive' && mr.stop(), 12000); ready() }).catch(e => { close(); stopNow = null; if (!off) done(e.name || 'error') });
  return () => { if (mr && mr.state !== 'inactive') mr.stop() }
}
export function replay() { if (!url) return; SND3.hush(); if (au) au.pause(); au = new Audio(url); SND3.duck(1); au.onended = () => SND3.duck(0); au.play().catch(() => SND3.duck(0)) }
