/* 함께하는 친구(3D판): 토리·모모 자리를 마법사와 기사가 맡음 — 얼굴은 3D 모델을 그 자리에서 찍은 그림 */
var CAST = { NM: { tori: '마법사', momo: '기사', nar: '' }, face: function (w, m, cls) { return '<img class="cs-face ' + (cls || '') + '" alt="' + CAST.NM[w] + '" src="' + V3.face(w, m) + '">' }, full: function (w, m, cls) { return CAST.face(w, m, cls) } };
