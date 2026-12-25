/* 문제 글에 쓰는 말 다듬기(조사)와 문제 틀 — deep.js·mid.js·acts.js가 함께 씀 */
export const up3 = n => /[013678]$/.test(String(n));
export const wo = f => { const N = f; return { eul: n => N(n) + (up3(n) ? '을' : '를'), ro: n => N(n) + (/[036]$/.test(String(n)) ? '으로' : '로'), eun: n => N(n) + (up3(n) ? '은' : '는'), ga: n => N(n) + (up3(n) ? '이' : '가'), iyo: n => N(n) + (up3(n) ? '이에요' : '예요') } };
export const Q = (ask, unit, ans, calc, h1, h2, o = {}) => ({ ask, f: Array.isArray(unit) ? unit.map((u, i) => ({ unit: u, ans: ans[i] })) : [{ unit, ans }], calc, hints: [h1, h2], ...o });
export const until = (mk, ok) => { for (let k = 0; k < 3000; k++) { const v = mk(); if (ok(v)) return v } throw Error('조건에 맞는 수가 없음') };
export const tm = m => `${Math.floor(m / 60)}시${m % 60 ? ' ' + m % 60 + '분' : ''}`;
