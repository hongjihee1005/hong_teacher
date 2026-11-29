/* 차시 설명 영상 — 1마당 차시마다 손으로 쓰는 말(학습관 m1.js·지도서 guide_m1.py에 없는 것만)
   intro: 여는 말 / after: {배워요 화면 번호: [덧붙일 화면]} (학습관 화면과 같은 꼴 say·ex)
   mis: 자주 하는 실수 [{wrong, fix, bad:{판}, good:{판}}] (어린이 말투, 지도서 mis를 바꿔 씀)
   askAns: 생각해 봐요 질문(지도서 ask)마다 '생각 예시' 한두 문장
   thumb: 썸네일 {title(줄바꿈 <br>, 강조 <em>), hook(아래 상자 한두 줄), board(판)} — 없으면 차시 제목과 첫 화면 판 */
(function () {
  'use strict';
  var E = '8/8/8/8/8/8/8/8', F = 'abcdefgh';
  function L(s, t) { var o = {}; o[s] = { t: 'label', s: t, small: 1 }; return o; }
  function J() { var o = {}; [].forEach.call(arguments, function (m) { Object.keys(m || {}).forEach(function (k) { o[k] = (o[k] || []).concat(Array.isArray(m[k]) ? m[k] : [m[k]]); }); }); return o; }
  function rowMarks(r, v) { var o = {}; for (var i = 0; i < 8; i++) o[F[i] + r] = v; return o; }
  function cum(upto) { var o = {}; for (var r = 1; r <= upto; r++) { Object.assign(o, rowMarks(r, 'row')); o['h' + r] = ['row', { t: 'label', s: String(8 * r), small: 1 }]; } return o; }

  window.VIDEO_EXTRA = {
    board64: {
      thumb: { title: '체스판은<br><em>64칸</em>', hook: '칸을 하나씩 다 세지 않고<br><b>빨리 세는 방법</b>은?', board: { pos: E, coords: false, marks: (function () { var o = rowMarks(1, 'row'); for (var r = 1; r <= 8; r++) o['h' + r] = (r === 1 ? ['row'] : []).concat([{ t: 'label', s: String(8 * r) }]); return o; })() } },
      intro: ['안녕하세요! 체스 학습관 1마당, 첫 번째 시간이에요.',
        '오늘은 체스를 하는 판, <b>체스판</b>을 처음 만나 봐요.',
        '체스판에 칸이 모두 몇 개 있는지, 귀퉁이 칸은 어디인지 함께 알아봐요.'],
      after: {
        4: [
          { t: 'ex', text: '64를 쉽게 세는 방법이 있어요. 한 줄에 8칸이니까 <b>8씩 뛰어 세기</b>를 해요.', board: { pos: E, coords: false },
            frames: [1, 2, 3, 4, 5, 6, 7, 8].map(function (r) { return { marks: cum(r), cap: [8, 16, 24, 32, 40, 48, 56, 64].slice(0, r).join(', ') + (r === 8 ? '!' : '') }; }) },
          { t: 'say', text: '곱셈을 배운 친구는 <b>8 × 8 = 64</b>로 바로 알 수 있어요. 어떤 방법으로 세어도 체스판의 칸은 <b>64칸</b>이에요.', board: { pos: E, coords: false, marks: cum(8) } }
        ]
      },
      mis: [
        { wrong: '한 줄을 세다가 칸 하나를 건너뛰면, 8칸이 아니라 7칸이라고 잘못 세게 돼요.',
          fix: '손가락으로 칸을 <b>하나씩 짚으면서</b> 세면 건너뛰지 않아요.',
          bad: { pos: E, coords: false, marks: J(L('a4', '1'), L('b4', '2'), L('c4', '3'), { d4: 'x' }, L('e4', '4'), L('f4', '5'), L('g4', '6'), L('h4', '7')) },
          good: { pos: E, coords: false, marks: J(rowMarks(4, 'ok'), L('a4', '1'), L('b4', '2'), L('c4', '3'), L('d4', '4'), L('e4', '5'), L('f4', '6'), L('g4', '7'), L('h4', '8')) } },
        { wrong: '‘한 줄에 8칸’과 ‘모두 64칸’을 섞어서, 체스판에 칸이 8개 있다고 말하기도 해요.',
          fix: '<b>“한 줄은 8칸, 판 전체는 64칸”</b>을 짝지어 말해 봐요.',
          bad: { pos: E, coords: false, marks: J(rowMarks(1, 'row'), L('d1', '8칸')) },
          good: { pos: E, coords: false, marks: J(cum(8), L('d4', '64칸')) } }
      ],
      askAns: ['8칸짜리 줄이 8줄 있으니까, 8씩 뛰어 세거나 8 × 8을 하면 돼요. 하나씩 다 세지 않아도 64칸인 것을 알 수 있어요.',
        '체스판은 네모 모양이라 모서리가 4개 있어요. 모서리마다 귀퉁이 칸이 하나씩 있으니까 귀퉁이 칸도 4개예요.']
    }
  };
})();
