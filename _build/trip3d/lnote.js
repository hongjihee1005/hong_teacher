/* 배움 노트(2026-12-26): play3d(note.js) 말고 따로 만든 3D 놀이 열다섯이 끝 화면에 함께 씀.
   lnote(그릇, 폴더) → 그릇 맨 아래에 '알아낸 것'과 새 상황 물음을 넣음. 내 생각을 먼저 쓰고 → 본보기와 견주어 고쳐 남김. 할 때마다 아직 안 쓴 물음부터.
   글은 LTXT(폴더: [[알아낸 것, 새 상황 물음, 본보기]…]), 기록은 play3d와 같은 hj-note3d(이 기기에만), 설명서(guide3d)도 이 글을 읽음 */
export const LTXT = {
  shop: [
    ['거스름돈은 낸 돈에서 물건값을 뺀 만큼이에요. 물건값에서 낸 돈까지 이어 세어도 돼요.', '70원짜리 사탕을 사고 100원을 냈어요. 거스름돈이 맞는지 받은 뒤에 어떻게 확인할 수 있을까요?', '거스름돈 30원에 물건값 70원을 더해요. 100원이 되면 맞아요.'],
    ['셈을 하기 전에 답이 얼마쯤일지 먼저 어림하면 틀린 것을 빨리 알아차려요.', '19원짜리 스티커 두 장의 값이 60원이라고 해요. 셈을 하지 않고도 이상한 것을 어떻게 알 수 있을까요?', '한 장이 20원보다 조금 적으니 두 장은 40원보다 적어야 해요. 60원은 너무 많아요.']],
  mine: [
    ['틀린 문제는 답보다 어디에서 잘못 셌는지를 아는 것이 더 중요해요.', '오늘 어려웠던 문제를 하나 떠올려 봐요. 어디에서 헷갈렸고, 다음에는 무엇을 먼저 살펴볼까요?', '받아올림한 수를 더하지 않아 틀렸어요. 다음에는 받아올림한 수를 작게 적어 두고 더할 거예요.'],
    ['같은 문제도 여러 방법으로 풀 수 있어요. 수를 보고 쉬운 방법을 골라요.', '25 × 12를 두 가지 방법으로 풀어 보세요.', '25 × 10과 25 × 2를 더하면 300이에요. 25 × 4가 100이니까 100을 세 번 더해도 300이에요.']],
  race: [
    ['빨리 푸는 것보다 답이 말이 되는지 살피는 것이 먼저예요. 어림하면 엉뚱한 답을 바로 버릴 수 있어요.', '48 × 21의 답으로 108, 1008, 10008이 있어요. 곱셈을 다 하지 않고 고르는 방법을 써 보세요.', '50 × 20은 1000이에요. 그래서 1000에 가까운 1008이 알맞아요.'],
    ['틀린 문제와 같은 꼴을 한 번 더 풀어 보면 내 것이 돼요.', '오늘 놓친 문제에서 수만 바꾸어 새 문제를 만들고 풀어 보세요.', '예를 들어 36 ÷ 4를 놓쳤다면 32 ÷ 4를 만들어요. 4 × 8이 32이니까 답은 8이에요.']],
  ocean: [
    ['바다 생물의 생김새는 사는 곳에서 살아가는 데 도움이 되어요.', '깊고 어두운 바다에 사는 물고기 가운데에는 스스로 빛을 내는 것이 있어요. 빛은 어떤 도움이 될까요?', '어두운 곳에서 먹이를 끌어들이거나 짝을 찾는 데 도움이 될 수 있어요. 빛이 거의 없는 곳이라 작은 빛도 눈에 띄어요.'],
    ['틀린 까닭을 알면 비슷한 문제도 풀 수 있어요.', '오늘 새로 알게 된 것을 하나 골라, 동생에게 알려 주듯이 까닭까지 써 보세요.', '고래는 물고기가 아니에요. 허파로 숨을 쉬고 새끼에게 젖을 먹이기 때문이에요.']],
  market: [
    ['같은 수로도 셈의 차례와 기호를 바꾸면 여러 답을 만들 수 있어요.', '2, 3, 4를 한 번씩 써서 답이 다른 식을 세 가지 만들어 보세요.', '2 + 3 + 4 = 9, 4 + 3 − 2 = 5, 2 + 4 − 3 = 3처럼 만들 수 있어요. 곱셈을 배웠다면 2 × 3 + 4 = 10도 돼요.'],
    ['바라는 수가 있을 때는 끝에서부터 거꾸로 생각하면 식을 찾기 쉬워요.', '4, 5, 7로 8을 만들고 싶어요. 맨 끝에 4를 뺀다면 앞에서 얼마를 만들어야 할까요?', '4를 빼서 8이 되려면 앞에서 12를 만들어야 해요. 5와 7을 더하면 12예요. 5 + 7 − 4 = 8이에요.']],
  forest: [
    ['숲을 돌보는 일은 하나만 잘해서는 안 되고 여러 가지를 함께 따져야 해요.', '학교 뒷산에 나무를 심으려고 해요. 같은 나무만 심으면 어떤 일이 생길 수 있을까요?', '그 나무에 병이 들면 옆 나무로 쉽게 옮아 한꺼번에 시들 수 있어요. 여러 나무를 섞어 심으면 모두 잃는 일을 줄일 수 있어요.'],
    ['지금 한 일이 나중에 어떤 영향을 줄지 미리 따져 보면 더 나은 방법을 고를 수 있어요.', '소풍을 가서 쓰레기를 줄이려면 가방을 쌀 때 무엇을 바꿀 수 있을까요? 까닭도 써 보세요.', '물을 여러 번 쓰는 물통에 담아요. 한 번 쓰고 버리는 병이 나오지 않아 쓰레기가 줄어요.']],
  seodang: [
    ['한자의 조각과 뜻을 알면 처음 보는 낱말의 뜻도 짐작할 수 있어요.', "'水'는 물이라는 뜻이에요. '생수', '홍수', '수영' 가운데 하나를 골라 물과 어떤 관계가 있는지 써 보세요.", "수영은 물속에서 헤엄치는 일이에요. '수'가 물이라서 물과 관계가 있어요."],
    ['같은 한자가 든 낱말은 뜻이 이어져 있어요.', "'學'은 배운다는 뜻이에요. '學'이 들어간 낱말을 두 가지 떠올리고 뜻이 어떻게 이어지는지 써 보세요.", '학교는 배우는 곳이고 학생은 배우는 사람이에요. 둘 다 배운다는 뜻이 들어 있어요.']],
  bread: [
    ['헷갈리는 글자는 왜 그렇게 쓰는지를 알면 다른 낱말에서도 바르게 쓸 수 있어요.', '오늘 헷갈린 낱말을 하나 골라 그 낱말이 들어간 문장을 새로 써 보세요. 다음에 헷갈리지 않을 방법도 써 보세요.', "'며칠 뒤에 소풍을 가요.' 소리 나는 대로 '며칠'이라고 써요. '몇 일'로 쓰지 않는다고 기억할래요."],
    ['띄어 쓰는 자리와 문장 부호에 따라 뜻이 달라져요.', "'나물 좀 줘'와 '나 물 좀 줘'는 뜻이 어떻게 다를까요?", "'나물 좀 줘'는 먹는 나물을 달라는 말이고, '나 물 좀 줘'는 나에게 물을 달라는 말이에요."]],
  saja: [
    ['사자성어는 이야기를 함께 기억하면 언제 쓰는 말인지 알 수 있어요.', '오늘 배운 사자성어 하나를 골라, 내가 겪은 일이나 본 일에 써 보세요.', "줄넘기를 못했는데 날마다 연습해서 열 번을 넘게 되었어요. '우공이산'처럼 조금씩 꾸준히 하니 되었어요."],
    ['뜻이 비슷해 보여도 쓰는 때가 다른 사자성어가 있어요.', '뜻이 비슷하거나 반대인 사자성어 두 가지를 골라 어떻게 다른지 써 보세요.', "'유비무환'은 미리 준비해서 걱정이 없다는 말이고, '속수무책'은 어찌할 방법이 없다는 말이에요. 준비했는지에 따라 달라져요."]],
  trip: [
    ['말의 뜻은 언제 쓰는지를 함께 알아야 내 말이 돼요.', "오늘 나온 속담이나 낱말 하나를 골라, 내가 겪은 일에 넣어 한 문장으로 써 보세요.", "동생과 책상을 함께 옮겼더니 금방 끝났어요. '백지장도 맞들면 낫다'는 말이 떠올랐어요."],
    ['헷갈린 문제는 까닭을 말로 설명할 수 있을 때 정말 아는 거예요.', '오늘 틀렸거나 헷갈린 문제를 하나 떠올려, 바른 답과 까닭을 써 보세요.', "'안 해요'와 '않 해요' 가운데 '안 해요'가 맞아요. '안'은 '아니'를 줄인 말이기 때문이에요."]],
  town: [
    ['같은 뜻도 때와 사람에 따라 다르게 말할 수 있어요.', '가게에서 사과를 두 개 사고 싶어요. 영어로 어떻게 말할지 써 보고, 고맙다는 말도 이어 써 보세요.', 'Two apples, please. Thank you. 이렇게 말할 수 있어요. Can I have two apples?라고 물어도 돼요.'],
    ['모르는 낱말이 있어도 아는 낱말과 상황으로 뜻을 짐작할 수 있어요.', "빵집 주인이 'We have fresh bread today.'라고 말했어요. fresh를 모른다면 어떤 뜻이라고 짐작할까요? 까닭도 써 보세요.", '오늘 만든 빵이라는 말과 함께 나왔으니 갓 만든, 신선한이라는 뜻일 것 같아요.']],
  korea: [
    ['지역의 이름난 것은 그곳의 땅과 바다, 날씨와 이어져 있는 때가 많아요.', '바닷가 마을과 산골 마을에서 많이 하는 일은 어떻게 다를까요? 까닭도 써 보세요.', '바닷가에서는 물고기를 잡거나 김을 기르고, 산골에서는 나물을 캐거나 밭농사를 지어요. 둘레의 자연에서 얻을 수 있는 것이 다르기 때문이에요.'],
    ['지도를 보면 어느 쪽으로 가야 할지, 무엇을 지나야 할지 알 수 있어요.', '부산에서 서울로 가는 길을 친구에게 알려 주려고 해요. 방향과 지나는 곳을 넣어 써 보세요.', '부산에서 북서쪽으로 가요. 대구와 대전을 지나면 서울에 닿아요.']],
  world: [
    ['나라마다 말과 음식, 사는 모습이 다르고, 그곳의 날씨나 땅과 이어져 있기도 해요.', '아주 더운 나라와 아주 추운 나라의 옷과 집은 어떻게 다를까요? 까닭도 써 보세요.', '더운 나라에서는 바람이 잘 통하는 옷을 입고 창을 크게 내요. 추운 나라에서는 두꺼운 옷을 입고 벽을 두껍게 해서 열이 나가지 않게 해요.'],
    ['한 가지 모습만 보고 그 나라를 다 안다고 말할 수 없어요.', "누가 '그 나라 사람은 모두 매운 것을 좋아해'라고 말해요. 어떻게 말해 줄 수 있을까요?", '한 나라에도 여러 사람이 살아서 좋아하는 음식이 저마다 달라요. 매운 음식이 이름난 것과 모두가 좋아하는 것은 달라요.']],
  timetrip: [
    ['앞선 시대의 기술과 생각이 다음 시대의 물건으로 이어져요.', '금속 활자가 나오기 전에 이미 있어야 했던 것은 무엇일까요? 까닭도 써 보세요.', '글자와 종이, 금속을 녹여 다루는 기술이 있어야 해요. 글자를 금속으로 만들어 종이에 찍기 때문이에요.'],
    ['유물의 재료와 쓰임을 보면 그때 사람들의 생활을 짐작할 수 있어요.', '지금 우리가 쓰는 물건 하나가 백 년 뒤에 발견된다면, 사람들은 우리 생활을 어떻게 짐작할까요?', '교통 카드가 나온다면 많은 사람이 버스나 지하철을 타고 다녔고, 돈을 카드로 냈다고 짐작할 거예요.']],
  body: [
    ['몸속 기관은 따로 일하지 않고 서로 도와요. 먹은 것과 들이마신 산소는 혈액에 실려 온몸으로 가요.', '달리기를 하면 숨이 가빠지고 심장이 빨리 뛰어요. 두 가지는 어떻게 이어져 있을까요?', '근육이 산소와 영양소를 더 많이 써요. 숨을 자주 쉬어 산소를 더 받아들이고, 심장이 빨리 뛰어 혈액으로 더 빨리 날라요.'],
    ['기관의 생김새는 하는 일과 어울려요.', '작은창자가 길고 안쪽에 주름이 많으면 무엇이 좋을까요?', '음식물이 지나가는 동안 닿는 면이 넓어서 영양소를 더 많이 흡수할 수 있어요.']]
};
export function lnote(host, dir) {
  const T = LTXT[dir], KEY = 'hj-note3d', D = document; if (!host || !T) return;
  const all = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch (e) { return {} } }, mine = () => all()[dir] || {}, esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  if (!D.getElementById('lnCss')) { const s = D.createElement('style'); s.id = 'lnCss'; s.textContent = `.hjln{text-align:left;margin:16px auto 0;padding:13px 16px 15px;max-width:640px;background:#FFF9E9;color:#33291B;border-left:5px solid #C7861B;font-size:17px;line-height:1.5;word-break:keep-all}.hjln p{margin:0 0 7px!important;font-size:inherit;color:inherit;text-align:left}.hjln b{color:#8A5200;margin-right:7px}.hjln textarea{display:block;width:100%;box-sizing:border-box;min-height:92px;padding:9px 11px;font:inherit;color:#33291B;background:#fff;border:2px solid #D9C08E;border-radius:4px;resize:vertical}.hjln button{min-height:46px;margin:9px 8px 0 0;padding:0 16px;font:inherit;font-weight:700;border:0;border-radius:6px;background:#EBD9AF;color:#33291B;cursor:pointer}.hjln button.g{background:#8A5200;color:#fff}.hjln .m{color:#A03A12;font-weight:700}.hjln :focus-visible{outline:3px solid #1467B8;outline-offset:2px}@media(min-width:1700px) and (min-height:900px){.hjln{font-size:23px;max-width:860px}}#lnPrn{display:none}@media print{body.lnp>*:not(#lnPrn){display:none!important}body.lnp{position:static!important;overflow:visible!important;height:auto!important;background:#fff!important}body.lnp #lnPrn{display:block;color:#000;font-size:12pt;line-height:1.6}#lnPrn section{border-top:1px solid #999;padding:4mm 0;break-inside:avoid}@page{size:A4;margin:15mm}}`; D.head.appendChild(s) }
  const M = mine(), i = Math.max(0, T.findIndex((t, k) => !M['q' + k])), e = T[i], n = 'q' + i, box = D.createElement('div'); box.className = 'hjln'; host.appendChild(box);
  ['keydown', 'keyup', 'keypress'].forEach(k => box.addEventListener(k, v => v.stopPropagation()));
  const on = (q, f) => { const b = box.querySelector(q); if (b) b.onclick = v => { v.stopPropagation(); f() } };
  const head = `<p><b>알아낸 것</b>${e[0]}</p><p><b>이럴 때는?</b>${e[1]}</p>`;
  const view = () => { const my = mine()[n]; box.innerHTML = head + (my ? `<p><b>내 생각</b>${esc(my.a)}</p>` : '') + `<button type="button" class="${my ? '' : 'g'} w">${my ? '고쳐 쓰기' : '내 생각 쓰기'}</button>` + (Object.keys(mine()).length ? '<button type="button" class="p">노트 인쇄</button>' : ''); on('.w', write); on('.p', print1) };
  const write = () => {
    const my = mine()[n] || {}; let first = my.f || '', open = 0; box.innerHTML = head + `<textarea maxlength="300" aria-label="내 생각" placeholder="까닭까지 쓰면 더 좋아요">${esc(my.a || '')}</textarea><p class="m" role="status"></p><div class="x" hidden><p><b>본보기</b>${e[2]}</p><p>내 글과 견주어 보고 빠진 까닭이 있으면 고쳐 써요. 뜻이 통하면 말이 달라도 괜찮아요.</p></div><button type="button" class="g k">본보기와 견주기</button><button type="button" class="c">나중에</button>`;
    const A = box.querySelector('textarea'); A.focus({ preventScroll: true }); on('.c', view);
    on('.k', () => { const t = A.value.trim(), m = box.querySelector('.m'); if (t.replace(/\s/g, '').length < 4) { m.textContent = '먼저 내 생각을 짧게라도 써 봐요'; A.focus(); return } m.textContent = ''; if (!open) { open = 1; first = first || t; box.querySelector('.x').hidden = false; box.querySelector('.k').textContent = '노트에 남기기'; return } const a = all(); (a[dir] = a[dir] || {})[n] = { q: e[1], a: t, f: first, e: e[2], d: new Date().toLocaleDateString('sv') }; try { localStorage.setItem(KEY, JSON.stringify(a)); view() } catch (x) { m.textContent = '이 기기에는 저장할 수 없어요' } })
  };
  const print1 = () => { let p = D.getElementById('lnPrn'); if (!p) { p = D.createElement('div'); p.id = 'lnPrn'; D.body.appendChild(p) } const L = mine(); p.innerHTML = `<h1>배움 노트</h1><p>(   )학년 (   )반 (   )번 이름 (                    )</p>` + Object.keys(L).sort().map(k => `<section><p><b>물음</b> ${esc(L[k].q)}</p><p><b>내 생각</b> ${esc(L[k].a)}</p>${L[k].f && L[k].f !== L[k].a ? `<p><b>처음 쓴 글</b> ${esc(L[k].f)}</p>` : ''}<p><b>본보기</b> ${esc(L[k].e)}</p></section>`).join('') + '<p>만든 사람: 초등교사 홍지희</p>'; D.body.classList.add('lnp'); const off = () => { D.body.classList.remove('lnp'); removeEventListener('afterprint', off) }; addEventListener('afterprint', off); setTimeout(() => print(), 60) };
  view(); return box
}
