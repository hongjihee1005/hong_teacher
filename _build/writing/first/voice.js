// 읽을 말을 모두 모음 → JSON
const fs = require('fs'), S = new Set(['그림을 보고 알맞은 말을 골라요.', '그림을 다시 살펴보세요.', '문장 끝에 마침표를 찍어요.', '흐린 글씨 위에 따라 써요.', '떠오르는 모습을 그려요.', '누구를 쓸까요? 그림에서 눌러 보세요.', '또 누구를 쓸까요? 그림에서 눌러 보세요.', '다 썼어요. 소리 내어 읽어 보세요.', '내가 쓴 글이에요. 소리 내어 읽어 보세요.', '오늘 날씨는 어땠나요?', '누구와 함께했나요?', '무엇을 했나요?', '마음이 어땠나요?']);
const { T, KIND, WHO, WE } = new Function(fs.readFileSync(__dirname + '/data.js', 'utf8') + ';return {T,KIND,WHO,WE}')();
WHO.concat(WE).forEach(x => S.add(x)); T.forEach(t => {
  if (t.k === 'sen') t.a.forEach(a => { S.add(a[1]); S.add(a[1] + ' ' + a[2] + ' ' + a[3] + '.'); [a[2], a[3], ...a[4].split(' '), ...a[5].match(/물을/.test(a[3]) ? /\S+ \S+/g : /\S+/g)].forEach(x => S.add(x)) });
  if (t.k === 'dia') t.w.concat(t.f).forEach(x => S.add(x)); if (t.q) S.add(t.q)
}); ['exp', 'int'].forEach(k => KIND[k].s.forEach(x => x[1] && S.add(x[1]))); process.stdout.write(JSON.stringify([...S]));
