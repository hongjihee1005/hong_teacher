/* 아쿠아리움 3D판(2학년)에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#143C54" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', K = {
    고래: '<path d="M-10-3C-6-8 6-8 12 0C14 6 8 11 0 11C-8 11-12 5-12-1C-17 0-18-6-17-9C-14-8-13-7-12-5C-10-8-8-9-6-8C-6-5-8-3-10-3Z" fill="#3B7FC8"' + S + '/><path d="M12 3C8 9-4 9-9 5" fill="none" stroke="#E4F0FA" stroke-width="3"/><circle cx="7" cy="0" r="1.400" fill="#143C54"/><path d="M1-9V-13M1-13C-2-16-4-14-4-12M1-13C4-16 6-14 6-12" fill="none" stroke="#3FB0E8" stroke-width="2"/>',
    조개: '<path d="M0 11C-14 8-16-4-11-9C-8-13-4-13 0-13C4-13 8-13 11-9C16-4 14 8 0 11Z" fill="#F48AB8"' + S + '/><path d="M0 10V-12M0 10L-7-11M0 10L7-11M0 10L-13-3M0 10L13-3" fill="none"' + S + '/><rect x="-5" y="9" width="10" height="4.500" rx="1.500" fill="#F48AB8"' + S + '/>',
    불가사리: '<path d="M0-15C3-13 3-7 5-5C8-5 13-6 15-3C15 0 9 2 8 4C8 7 11 11 9 14C6 15 2 10 0 9C-2 10-6 15-9 14C-11 11-8 7-8 4C-9 2-15 0-15-3C-13-6-8-5-5-5C-3-7-3-13 0-15Z" fill="#F28A2C"' + S + '/><g fill="#FFE0B0"><circle cy="-9" r="1.300"/><circle cx="9" cy="-2" r="1.300"/><circle cx="-9" cy="-2" r="1.300"/><circle cx="5.500" cy="9" r="1.300"/><circle cx="-5.500" cy="9" r="1.300"/></g><circle cx="-2.500" cy="-1" r="1.200" fill="#143C54"/><circle cx="2.500" cy="-1" r="1.200" fill="#143C54"/>' };
  var scrap = A.scrap; A.scrap = function (w, h, p) { return K[p.t] ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FFFDF6"' + S + '/><g transform="translate(' + w / 2 + ' ' + h / 2 + ')">' + K[p.t] + '</g>' : scrap(w, h, p) };
})();
