var X = R.st, nn = nLocks()[1];
    host.innerHTML = '<div class="es-start st">' + X.d + '<div class="st-sc"><div class="es-3d" data-cam="' + (X.cam || '') + '"></div></div>' + X.d2
      + '<section class="st-b" aria-label="미션"><p class="st-k">' + X.k + '</p><h2 class="st-t">' + X.t + '</h2><p class="st-g">' + frac(M.goal.replace(', ', ',\n')) + '</p>'
      + '<div class="st-f"><label class="st-o st-n"><span>' + X.nm + '</span><input class="es-team-in" maxlength="12" aria-label="이름 또는 모둠" placeholder="예: 1모둠" value="' + esc(team) + '"></label><label class="st-o st-l"><span>' + X.tm + '</span><i><select class="es-lim" aria-label="시간 제한">' + [0, 15, 20, 25, 30, 40].map(function (m) { return '<option value="' + m + '"' + (m === lim ? ' selected' : '') + '>' + (m ? m + '분' : '제한 없음') + '</option>' }).join('') + '</select></i></label><p class="st-o st-q"><span>' + X.lk + '</span><b>' + nn + '개</b></p></div>'
      + '<button type="button" class="es-go st-go">' + X.go + '</button></section>'
      + (sv ? '<div class="st-r"><p><b>하던 탈출이 있어요.</b>걸린 시간 ' + mmss(sv.st.el || 0) + (sv.team ? ' · ' + esc(sv.team) : '') + '</p><div class="tl-row"><button type="button" class="tl-btn tl-go" data-a="resume">이어서 하기</button><button type="button" class="tl-btn" data-a="fresh">처음부터</button></div></div>' : '') + '</div>';
    api.bar(''); if (api.fit) api.fit(); V3.attach(host.querySelector('.es-3d'), 'start');
  }
