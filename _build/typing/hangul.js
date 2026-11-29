/* 두벌식 한글 조합(타자 연습용) — 화면의 자판 입력을 기기 입력기와 상관없이 직접 조합합니다.
   decompose('닭이') → ['ㄷ','ㅏ','ㄹ','ㄱ','ㅇ','ㅣ'] (글자판 누르는 차례), compose(그 배열) → '닭이'.
   build.py의 점검과 화면(app.js)이 같이 씁니다. */
var HG = (function () {
  var CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
  var JONG = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  var VV = { 'ㅗㅏ': 'ㅘ', 'ㅗㅐ': 'ㅙ', 'ㅗㅣ': 'ㅚ', 'ㅜㅓ': 'ㅝ', 'ㅜㅔ': 'ㅞ', 'ㅜㅣ': 'ㅟ', 'ㅡㅣ': 'ㅢ' };
  var CC = { 'ㄱㅅ': 'ㄳ', 'ㄴㅈ': 'ㄵ', 'ㄴㅎ': 'ㄶ', 'ㄹㄱ': 'ㄺ', 'ㄹㅁ': 'ㄻ', 'ㄹㅂ': 'ㄼ', 'ㄹㅅ': 'ㄽ', 'ㄹㅌ': 'ㄾ', 'ㄹㅍ': 'ㄿ', 'ㄹㅎ': 'ㅀ', 'ㅂㅅ': 'ㅄ' };
  var SV = {}, SC = {}, k;
  for (k in VV) SV[VV[k]] = [k[0], k[1]];
  for (k in CC) SC[CC[k]] = [k[0], k[1]];
  function isC(x) { return CHO.indexOf(x) >= 0 }
  function isV(x) { return JUNG.indexOf(x) >= 0 }
  function syl(c, j, t) { return String.fromCharCode(0xAC00 + (CHO.indexOf(c) * 21 + JUNG.indexOf(j)) * 28 + (t ? JONG.indexOf(t) : 0)) }
  function decompose(s) {
    var out = [];
    for (var i = 0; i < s.length; i++) {
      var ch = s[i], n = ch.charCodeAt(0) - 0xAC00;
      if (n >= 0 && n < 11172) {
        var c = CHO[Math.floor(n / 588)], j = JUNG[Math.floor(n / 28) % 21], t = JONG[n % 28];
        out.push(c); if (SV[j]) out.push(SV[j][0], SV[j][1]); else out.push(j);
        if (t) { if (SC[t]) out.push(SC[t][0], SC[t][1]); else out.push(t) }
      } else if (SV[ch]) out.push(SV[ch][0], SV[ch][1]);
      else if (SC[ch]) out.push(SC[ch][0], SC[ch][1]);
      else out.push(ch);
    }
    return out;
  }
  function compose(keys) {
    var out = '', c = null, j = null, t = null;
    function flush() { if (c && j) out += syl(c, j, t); else if (c) out += c; else if (j) out += j; c = j = t = null }
    for (var i = 0; i < keys.length; i++) {
      var x = keys[i];
      if (isC(x)) {
        if (c && j) {
          if (!t) { if (JONG.indexOf(x) > 0) t = x; else { flush(); c = x } }
          else if (CC[t + x]) t = CC[t + x];
          else { flush(); c = x }
        } else { flush(); c = x }
      } else if (isV(x)) {
        if (c && j && t) {
          var b; if (SC[t]) { b = SC[t][1]; t = SC[t][0] } else { b = t; t = null }
          flush(); c = b; j = x;
        } else if (j) { if (VV[j + x]) j = VV[j + x]; else { flush(); j = x } }
        else j = x;
      } else { flush(); out += x }
    }
    flush();
    return out;
  }
  return { decompose: decompose, compose: compose, isC: isC, isV: isV };
})();
if (typeof module !== 'undefined') module.exports = HG;
