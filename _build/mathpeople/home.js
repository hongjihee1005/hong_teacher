/* 다녀온 곳에 깃발(이 기기 기록 hj-mathpeople-v1) */
(function () {
  function run() { var o = {}; try { o = JSON.parse(localStorage.getItem('hj-mathpeople-v1') || '{}') } catch (e) { } document.querySelectorAll('#ppl a[data-id]').forEach(function (a) { a.classList.toggle('on', !!o[a.dataset.id]) }) }
  run(); addEventListener('pageshow', run); addEventListener('storage', run);
})();
