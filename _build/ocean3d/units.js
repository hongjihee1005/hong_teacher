/* 3~6학년 과학 단원 문제 — unit3~6.js를 읽어 quiz.js가 쓰는 꼴로 바꿈.
   쓰는 법(한 줄 = 한 문제, 맨 앞 숫자는 단계 0 쉬움·1 보통·2 어려움):
     # 단원 이름
     0?물음|바른 답|틀린 답=왜 아닌지|틀린 답=…|틀린 답=…|풀이
     0o맞는 말            0x틀린 말|까닭
     0>물음|첫째>둘째>셋째>넷째|풀이
     0:물음|왼쪽 이름|오른쪽 이름|왼쪽 것/왼쪽 것|오른쪽 것/오른쪽 것|풀이
   새 문제는 그 학년·단계의 맨 뒤(파일에서도 그 갈래의 맨 끝)에 — 차례가 기억 열쇠라 가운데 넣으면 푼 기록이 어긋남. */
import U3 from './unit3.js';
import U4 from './unit4.js';
import U5 from './unit5.js';
import U6 from './unit6.js';

export const ADD = {};
for (const [g, src] of [[3, U3], [4, U4], [5, U5], [6, U6]]) {
  const o = ADD[g] = { ch: [[], [], []], tf: [[], [], []], or: [[], [], []], so: [[], [], []] };
  let t = '';
  for (const ln of src.split('\n')) {
    if (!ln) continue;
    if (ln.startsWith('# ')) { t = ln.slice(2); continue; }
    const l = +ln[0], k = ln[1], p = ln.slice(2).split('|');
    if (k === '?') o.ch[l].push([t, p[0], p[1], p.slice(2, 5).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }), p[5]]);
    else if (k === 'o') o.tf[l].push([t, p[0], 1, '']);
    else if (k === 'x') o.tf[l].push([t, p[0], 0, p[1]]);
    else if (k === '>') o.or[l].push([t, p[0], p[1].split('>'), p[2]]);
    else if (k === ':') o.so[l].push([t, p[0], [p[1], p[2]], p[3].split('/'), p[4].split('/'), p[5]]);
    else throw new Error('읽지 못한 줄: ' + ln);
  }
}
