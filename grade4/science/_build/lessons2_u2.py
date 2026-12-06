# 4-2 과학 2단원 「생물과 환경」 · 홍지희 선생님 버전 (조사·모형 실험·실천 중심)
# 지도서: 「과학 4-2」 교사용 지도서 2단원(176~251쪽). 틀은 4학년 1학기 홍지희 버전(lessons_u4.py)과 같습니다.
# 넣은 차시: 3차시 · 4차시 · 5~6차시(80분) · 7차시(+일주일 뒤 10분) · 8차시 · 9~10차시(80분) · 11차시 창의가 팡팡
#   (1~2차시 열려라 과학, 12~13차시 과학이 톡톡, 배움이 탄탄은 넣지 않음)
# 단원 유의점(지도서 178쪽): 생산자·소비자·분해자 이름 단순 암기 X, 세균은 사진·영상으로, 먹이 관계 모형으로 복잡하게 얽힌 관계,
#   먹이그물이 복잡할수록 안정, 프로젝트로 보전 실천, 야외 활동은 긴 옷.
# 이 버전: 조사 차시는 '조사 계획 → 예상 → 조사 → 우리 반 자료판 → 예상과 결과 비교 → 근거로 결론',
#   5~6차시는 먹이 관계 모형으로 '개구리 카드를 빼 보는' 모형 실험, 7차시는 지도서 218쪽 같은 주제 다른 탐구(합성 세제와 무씨)를
#   '오늘 준비 → 일주일 뒤 관찰'로 넣음. 생태피라미드·생태계 평형·광합성은 다루지 않음(지도서 196·199쪽).
# 사진: 이 환경에서 위키미디어를 받을 수 없어 모두 직접 그린 단순한 그림(SVG). 그림에 답(생물/비생물, 역할 이름)은 쓰지 않음.

TOPIC = {
    'key': 'sci42u2',
    'name': '2단원 생물과 환경',
    'bq': '생태계는 무엇으로 이루어져 있고, 생물들은 서로 어떻게 이어져 있을까? 생태계를 지키려면 우리는 무엇을 할 수 있을까?',
}

STD = {
    '01': '[4과14-01] 생태계의 구성 요소를 조사하여 생물 요소와 비생물 요소로 분류할 수 있다.',
    '02': '[4과14-02] 생물 요소들의 먹고 먹히는 관계를 조사하여 먹이그물로 표현할 수 있다.',
    '03': '[4과14-03] 인간 활동이 생태계에 미치는 영향을 조사하고, 생태계 보전을 위해 우리가 할 수 있는 일을 토의하여 실천할 수 있다.',
}

UNIT_NOTES = ('<h3>단원 지도상의 유의점 (지도서 178쪽)</h3><ul>'
              '<li>야외 활동 시에는 곤충에게 물리거나 식물에 긁히지 않도록 야외 활동 전에 긴팔, 긴바지를 입도록 안내하고 안전 지도를 한다.</li>'
              '<li>생태계를 구성하는 생물 요소를 그 역할에 따라 분류할 때 생산자, 소비자, 분해자에 해당하는 생물의 이름을 단순하게 암기하지 않도록 지도한다.</li>'
              '<li>세균 등은 직접 관찰하기 어려우므로, 사진이나 영상 자료 등을 활용하여 관찰할 수 있도록 한다.</li>'
              '<li>먹이 관계 모형 만들기와 같은 활동을 통해 생물 요소 간의 먹고 먹히는 관계가 서로 복잡하게 얽혀 있음을 이해하도록 한다.</li>'
              '<li>먹이그물이 복잡할수록 내부나 외부의 환경 변화의 영향을 적게 받고 생태계를 안정적으로 유지하는 데 도움이 됨을 이해하도록 한다.</li>'
              '<li>프로젝트 수업을 통해 생태계를 보전하기 위해 우리가 할 수 있는 일을 계획하고 실천함으로써 생태계 보전과 관련한 문제 해결력을 기르도록 한다.</li></ul>'
              '<p>이 자료에서 지킨 것: 생산자는 “스스로 양분을 만드는 생물”로만 말하고 광합성은 다루지 않습니다(지도서 196쪽). 분해자는 버섯·곰팡이·일부 세균만 다룹니다(지도서 194쪽). '
              '먹이 관계 모형에서는 분해자를 빼고(지도서 206쪽), 생태피라미드·생태계 평형은 다루지 않습니다(지도서 199쪽). 1차 소비자·2차 소비자 같은 말도 쓰지 않습니다. '
              '환경오염은 지나친 두려움보다 “함께 노력하면 지킬 수 있다”로 맺습니다. 그림은 모두 사진 대신 직접 그린 단순한 그림이므로 교과서 그림·영상과 함께 보세요.</p>')


def flow(items, total, guide):
    return '<li>흐름(' + str(total) + '분): ' + ' → '.join(items) + ' (지도서 수업 흐름: ' + guide + ')</li>'


SUB = '4학년 2학기 과학 2단원 · '

# ---------- 그림 (사진 대신 직접 그린 단순한 그림) ----------
def pic(body, bg='#EAF4FB'):  # 사진 보기·자료 카드에 쓰는 넓은 그림
    return f'<svg viewBox="0 0 240 130"><rect width="240" height="130" fill="{bg}"/>{body}</svg>'


def ico(body):  # 자료 카드 안의 그림(120x100)
    return f'<svg viewBox="0 0 120 100" style="width:min(120px,60%);height:auto" role="img" aria-hidden="true">{body}</svg>'


def sico(body):  # 분류 카드 안 작은 그림
    return f'<svg viewBox="0 0 120 100" style="width:1.9em;height:1.55em" role="img" aria-hidden="true">{body}</svg>'


def row(body):  # 표의 줄 그림(가로로 넓은 틀이라 줄 높이가 낮음)
    return f'<svg viewBox="-40 0 200 100" role="img" aria-hidden="true">{body}</svg>'


def lab(x, y, t, s=8):  # 그림 속 작은 이름표(생물 이름만, 답은 쓰지 않음)
    return f'<text x="{x}" y="{y}" font-size="{s}" text-anchor="middle" font-family="sans-serif" fill="#33302C">{t}</text>'


def tf(g, x, y, s=1.0):  # 120x100 그림을 넓은 그림 안에 옮겨 넣기
    return f'<g transform="translate({x} {y}) scale({s})">{g}</g>'


# 생물 그림(120x100 안)
G_CLOVER = ('<path d="M60 94 V54" stroke="#3F8A3A" stroke-width="5"/><g fill="#5DB35A" stroke="#3F8A3A" stroke-width="2">'
            '<circle cx="46" cy="44" r="15"/><circle cx="74" cy="44" r="15"/><circle cx="60" cy="26" r="15"/></g>'
            '<path d="M46 44 L60 36 L74 44 M60 26 V36" stroke="#E8F5E0" stroke-width="2" fill="none"/>')
G_OXALIS = (G_CLOVER + '<g fill="#F7D23E" stroke="#C9A21E" stroke-width="1.5"><circle cx="94" cy="20" r="5"/><circle cx="100" cy="26" r="5"/><circle cx="88" cy="26" r="5"/></g>'
            '<path d="M94 30 Q86 60 62 70" stroke="#3F8A3A" stroke-width="2.5" fill="none"/>')
G_CORNEL = ('<path d="M10 86 Q60 66 110 28" stroke="#7A5230" stroke-width="6" fill="none" stroke-linecap="round"/>'
            '<path d="M48 70 L40 46 M82 52 L86 30" stroke="#7A5230" stroke-width="3.5"/>'
            '<g fill="#F2C230">' + ''.join(f'<circle cx="{x}" cy="{y}" r="4"/>' for x, y in [(40, 42), (34, 46), (44, 36), (36, 38), (86, 26), (80, 22), (92, 22), (88, 18)]) + '</g>'
            '<g fill="#D6342C" stroke="#8E1E18" stroke-width="1">' + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="5" ry="7"/>' for x, y in [(26, 92), (60, 82), (98, 52)]) + '</g>')
G_CATER = ('<g fill="#8CCB5E" stroke="#4E8A2E" stroke-width="2">' + ''.join(f'<circle cx="{x}" cy="{y}" r="11"/>' for x, y in [(22, 66), (38, 60), (54, 66), (70, 60)]) + '</g>'
           '<circle cx="88" cy="54" r="14" fill="#6DB33F" stroke="#4E8A2E" stroke-width="2"/><circle cx="93" cy="50" r="2.6" fill="#222"/>'
           '<path d="M84 40 l-4 -10 M94 40 l4 -10" stroke="#4E8A2E" stroke-width="2"/><path d="M10 82 h100" stroke="#7FB069" stroke-width="5"/>')
G_RABBIT = ('<ellipse cx="58" cy="68" rx="32" ry="22" fill="#EDE8E0" stroke="#8C8378" stroke-width="2"/><circle cx="88" cy="48" r="15" fill="#EDE8E0" stroke="#8C8378" stroke-width="2"/>'
            '<ellipse cx="82" cy="20" rx="5" ry="17" fill="#EDE8E0" stroke="#8C8378" stroke-width="2" transform="rotate(-10 82 20)"/><ellipse cx="96" cy="22" rx="5" ry="17" fill="#EDE8E0" stroke="#8C8378" stroke-width="2" transform="rotate(12 96 22)"/>'
            '<circle cx="93" cy="45" r="2.6" fill="#222"/><circle cx="102" cy="51" r="2" fill="#E07A8A"/><circle cx="27" cy="64" r="6" fill="#fff" stroke="#8C8378" stroke-width="1.5"/>'
            '<path d="M40 88 h10 M70 88 h12" stroke="#8C8378" stroke-width="4" stroke-linecap="round"/>')
G_FROG = ('<path d="M22 84 q-10 6 -14 0 M98 84 q10 6 14 0" stroke="#3E7F34" stroke-width="5" fill="none" stroke-linecap="round"/>'
          '<ellipse cx="60" cy="66" rx="36" ry="22" fill="#7CC36A" stroke="#3E7F34" stroke-width="2"/>'
          '<circle cx="42" cy="42" r="11" fill="#7CC36A" stroke="#3E7F34" stroke-width="2"/><circle cx="78" cy="42" r="11" fill="#7CC36A" stroke="#3E7F34" stroke-width="2"/>'
          '<circle cx="42" cy="41" r="5" fill="#fff"/><circle cx="78" cy="41" r="5" fill="#fff"/><circle cx="43" cy="42" r="2.6" fill="#222"/><circle cx="79" cy="42" r="2.6" fill="#222"/>'
          '<path d="M44 68 q16 8 32 0" stroke="#2E5E28" stroke-width="2.5" fill="none"/>')
G_DUCK = ('<path d="M4 86 q20 -6 40 0 t40 0 t40 0" stroke="#5FA9D6" stroke-width="4" fill="none"/>'
          '<path d="M18 66 q4 -22 44 -18 q24 2 26 18 q-4 18 -36 18 q-30 0 -34 -18z" fill="#C9A27A" stroke="#7A5A3A" stroke-width="2"/>'
          '<rect x="78" y="34" width="10" height="22" rx="4" fill="#2E8B57"/><circle cx="88" cy="32" r="13" fill="#2E8B57" stroke="#1E5E3A" stroke-width="2"/>'
          '<path d="M98 30 l16 4 l-16 5z" fill="#F2A33A" stroke="#B9741E" stroke-width="1.5"/><circle cx="91" cy="28" r="2.4" fill="#222"/>'
          '<path d="M30 62 q14 -10 30 -2" stroke="#7A5A3A" stroke-width="2" fill="none"/>')
G_BULBUL = ('<path d="M8 84 Q60 74 112 86" stroke="#7A5230" stroke-width="5" fill="none"/>'
            '<path d="M14 50 L44 60 L40 68z" fill="#6E7680"/>'
            '<ellipse cx="58" cy="58" rx="28" ry="17" fill="#8E96A0" stroke="#59606A" stroke-width="2" transform="rotate(-12 58 58)"/>'
            '<circle cx="82" cy="38" r="13" fill="#7A828C" stroke="#59606A" stroke-width="2"/><path d="M74 28 l4 -12 l6 10z" fill="#7A828C"/>'
            '<ellipse cx="84" cy="44" rx="6" ry="4" fill="#A0643C"/><path d="M94 36 l12 3 l-12 4z" fill="#333"/><circle cx="86" cy="35" r="2.2" fill="#222"/>'
            '<path d="M56 74 v10 M66 72 v12" stroke="#59606A" stroke-width="2.5"/>')
G_WEASEL = ('<path d="M20 62 Q4 54 8 40" stroke="#9A5A26" stroke-width="9" fill="none" stroke-linecap="round"/>'
            '<ellipse cx="56" cy="62" rx="38" ry="12" fill="#C07A3A" stroke="#8A5222" stroke-width="2"/>'
            '<circle cx="96" cy="54" r="12" fill="#C07A3A" stroke="#8A5222" stroke-width="2"/><circle cx="92" cy="43" r="4" fill="#C07A3A" stroke="#8A5222" stroke-width="1.5"/>'
            '<circle cx="100" cy="51" r="2.2" fill="#222"/><circle cx="108" cy="56" r="2" fill="#222"/><path d="M98 60 q6 2 10 0" stroke="#F6E6D0" stroke-width="3" fill="none"/>'
            '<path d="M32 72 v12 M48 74 v12 M70 74 v12 M84 72 v12" stroke="#8A5222" stroke-width="4" stroke-linecap="round"/>')
G_HAWK = ('<path d="M6 46 Q34 26 58 44 Q86 26 114 46 Q88 50 68 58 L60 80 L52 58 Q32 50 6 46Z" fill="#8A6A4A" stroke="#4E3A26" stroke-width="2"/>'
          '<path d="M52 78 L60 94 L68 78" fill="#6E543A" stroke="#4E3A26" stroke-width="1.5"/>'
          '<circle cx="60" cy="40" r="9" fill="#5A4A3A" stroke="#3A2E22" stroke-width="1.5"/><path d="M60 46 q5 2 2 8 l-4 -3z" fill="#F2C230"/>'
          '<circle cx="57" cy="38" r="2" fill="#FFD84A"/><circle cx="63" cy="38" r="2" fill="#FFD84A"/>'
          '<path d="M22 46 l8 6 M38 40 l6 8 M82 40 l-6 8 M98 46 l-8 6" stroke="#C9B08A" stroke-width="2"/>')
G_FORSY = ('<path d="M14 92 Q50 60 60 10 M60 58 Q86 40 108 34" stroke="#6E5A3A" stroke-width="4" fill="none"/>'
           + ''.join(f'<g transform="translate({x} {y})" fill="#F7D23E" stroke="#C9A21E" stroke-width="1"><ellipse cx="0" cy="-6" rx="3" ry="6"/><ellipse cx="6" cy="0" rx="6" ry="3"/><ellipse cx="0" cy="6" rx="3" ry="6"/><ellipse cx="-6" cy="0" rx="6" ry="3"/></g>'
                     for x, y in [(30, 78), (42, 62), (52, 42), (58, 22), (76, 50), (96, 38)]))
G_OAK = ('<rect x="52" y="56" width="16" height="40" rx="3" fill="#8A5A3A"/><g fill="#5FA34E" stroke="#3E7A32" stroke-width="2">'
         '<circle cx="40" cy="44" r="20"/><circle cx="80" cy="44" r="20"/><circle cx="60" cy="26" r="22"/><circle cx="60" cy="50" r="18"/></g>'
         '<g fill="#B07A3A"><ellipse cx="44" cy="56" rx="3" ry="4"/><ellipse cx="78" cy="30" rx="3" ry="4"/></g>')
G_TIT = ('<path d="M8 82 Q60 72 112 84" stroke="#7A5230" stroke-width="5" fill="none"/><path d="M16 52 L42 60 L38 66z" fill="#59606A"/>'
         '<ellipse cx="58" cy="58" rx="24" ry="16" fill="#9FB68A" stroke="#5E6E50" stroke-width="2"/><ellipse cx="58" cy="64" rx="16" ry="9" fill="#F4F0E4"/>'
         '<path d="M58 54 v20" stroke="#222" stroke-width="4"/>'
         '<circle cx="80" cy="42" r="12" fill="#222"/><ellipse cx="82" cy="45" rx="6" ry="4.5" fill="#fff"/><path d="M91 40 l9 2 l-9 3z" fill="#333"/><circle cx="84" cy="39" r="1.8" fill="#fff"/>')
G_SNAIL = ('<path d="M10 82 h100" stroke="#7FB069" stroke-width="4"/><path d="M16 78 q30 -4 76 -2 q12 0 16 -12 l-6 -2 q-4 8 -12 8 h-70z" fill="#D9C2A0" stroke="#8A7350" stroke-width="2"/>'
           '<path d="M100 66 l2 -16 M106 66 l8 -14" stroke="#8A7350" stroke-width="2"/><circle cx="102" cy="49" r="2" fill="#8A7350"/><circle cx="114" cy="51" r="2" fill="#8A7350"/>'
           '<circle cx="54" cy="52" r="24" fill="#C98B4E" stroke="#7A5230" stroke-width="2.5"/><path d="M54 52 m-14 0 a14 14 0 1 1 14 14 a9 9 0 1 1 -8 -10 a4 4 0 1 1 5 4" stroke="#7A5230" stroke-width="2.5" fill="none"/>')
G_FLY = ('<rect x="20" y="47" width="70" height="6" rx="3" fill="#3A7FB5"/><circle cx="96" cy="50" r="8" fill="#2E6A9A"/><circle cx="99" cy="47" r="2.4" fill="#fff"/>'
         '<g fill="#D6EAF7" stroke="#7FA8C8" stroke-width="1.5" opacity=".9"><ellipse cx="66" cy="34" rx="8" ry="22" transform="rotate(-60 66 34)"/><ellipse cx="66" cy="66" rx="8" ry="22" transform="rotate(60 66 66)"/>'
         '<ellipse cx="46" cy="34" rx="7" ry="20" transform="rotate(-60 46 34)"/><ellipse cx="46" cy="66" rx="7" ry="20" transform="rotate(60 46 66)"/></g>')
G_MUSH = ('<path d="M14 90 h92" stroke="#8A6A4A" stroke-width="5"/><rect x="50" y="48" width="20" height="40" rx="8" fill="#F2E6D0" stroke="#A08A6A" stroke-width="2"/>'
          '<path d="M20 52 Q60 4 100 52 Z" fill="#A0643C" stroke="#6E4224" stroke-width="2.5"/><g fill="#E8C9A0"><circle cx="44" cy="36" r="4"/><circle cx="68" cy="28" r="3.5"/><circle cx="80" cy="42" r="3"/></g>')
G_MOLD = ('<path d="M20 88 L20 40 Q18 20 40 22 Q60 10 80 22 Q102 20 100 40 L100 88 Z" fill="#D9A866" stroke="#A9773E" stroke-width="3"/>'
          '<path d="M28 82 L28 42 Q27 28 44 30 Q60 20 76 30 Q93 28 92 42 L92 82 Z" fill="#F6E2B8"/>'
          + ''.join(f'<g fill="#7FA383" opacity=".85">' + ''.join(f'<circle cx="{cx + dx}" cy="{cy + dy}" r="{r}"/>' for dx, dy, r in [(0, 0, 7), (-6, 4, 5), (6, 5, 5), (2, -6, 4)]) + '</g>' for cx, cy in [(48, 46), (70, 64)])
          + '<g stroke="#5E7E62" stroke-width="1">' + ''.join(f'<path d="M{x} {y} l{a} {b}"/>' for x, y, a, b in [(42, 40, -4, -5), (54, 42, 4, -6), (70, 58, -3, -6), (78, 66, 5, -4)]) + '</g>')
G_BACT = ('<circle cx="60" cy="50" r="44" fill="#EEF3F8" stroke="#6E7E90" stroke-width="3"/><g fill="#8E6BC7" stroke="#5E3F98" stroke-width="1.5">'
          + ''.join(f'<rect x="{x}" y="{y}" width="16" height="7" rx="3.5" transform="rotate({r} {x + 8} {y + 3})"/>' for x, y, r in [(34, 30, 20), (62, 26, -15), (40, 56, -30), (70, 54, 10), (52, 72, 5), (78, 38, 40)])
          + '</g>')
G_WORM = ('<rect x="0" y="0" width="120" height="100" fill="#B89366" opacity=".35"/>'
          '<path d="M14 62 q12 -20 26 0 t26 0 t26 0 q8 10 16 2" stroke="#C96F72" stroke-width="10" fill="none" stroke-linecap="round"/>'
          '<path d="M30 54 v8 M56 62 v8 M82 54 v8" stroke="#A85558" stroke-width="2"/>')
G_SNAKE = ('<path d="M14 74 q16 -26 32 0 t32 0 t26 -10" stroke="#6E9A3A" stroke-width="12" fill="none" stroke-linecap="round"/>'
           '<ellipse cx="104" cy="60" rx="12" ry="8" fill="#6E9A3A"/><circle cx="108" cy="57" r="2" fill="#222"/><path d="M116 61 l6 2 l-6 1" stroke="#D6342C" stroke-width="1.5" fill="none"/>')

G_BEAR = ('<ellipse cx="60" cy="66" rx="34" ry="26" fill="#2A2522"/><circle cx="60" cy="34" r="20" fill="#2A2522"/><circle cx="44" cy="18" r="8" fill="#2A2522"/><circle cx="76" cy="18" r="8" fill="#2A2522"/>'
          '<ellipse cx="60" cy="42" rx="9" ry="7" fill="#8A6A4A"/><circle cx="60" cy="39" r="3" fill="#111"/><circle cx="52" cy="30" r="2.2" fill="#fff"/><circle cx="68" cy="30" r="2.2" fill="#fff"/>'
          '<path d="M42 56 L60 70 L78 56" stroke="#F4F0E4" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M34 90 h14 M72 90 h14" stroke="#2A2522" stroke-width="8" stroke-linecap="round"/>')
G_BOOK = ('<path d="M12 22 q24 -8 48 4 v62 q-24 -12 -48 -4z" fill="#F4EEDF" stroke="#8A7350" stroke-width="2.5"/><path d="M108 22 q-24 -8 -48 4 v62 q24 -12 48 -4z" fill="#FFFDF6" stroke="#8A7350" stroke-width="2.5"/>'
          '<path d="M22 36 h28 M22 46 h28 M22 56 h22 M70 36 h28 M70 46 h28" stroke="#B5A486" stroke-width="2"/>'
          '<path d="M78 62 q8 -14 18 -4 q-4 10 -18 4z" fill="#7FB069"/><path d="M78 62 l14 -8" stroke="#4E7A3A" stroke-width="1.5"/>')

# 3차시: 화단, 숲·강·바다 그림 (이름표는 생물·흙만, 생물/비생물 표시는 쓰지 않음)
def sun(cx, cy):
    rays = ''.join(f'<path d="M{cx + 17 * dx:.1f} {cy + 17 * dy:.1f} L{cx + 23 * dx:.1f} {cy + 23 * dy:.1f}"/>' for dx, dy in [(1, 0), (-1, 0), (0, 1), (0, -1), (.7, .7), (-.7, .7), (.7, -.7), (-.7, -.7)])
    return f'<circle cx="{cx}" cy="{cy}" r="12" fill="#FFC93C"/><g stroke="#FFC93C" stroke-width="2.5" stroke-linecap="round">{rays}</g>'


SUN = sun(214, 22)
GARDEN = pic(sun(222, 20) + '<rect y="78" width="240" height="52" fill="#B98A5A"/><rect y="74" width="240" height="8" fill="#7FB069"/>'
             + tf(G_CLOVER, 14, 46, .38) + tf(G_CLOVER, 38, 50, .32) + tf(G_OAK, 136, 22, .56)
             + '<ellipse cx="114" cy="86" rx="16" ry="8" fill="#9A9A96" stroke="#6E6E6A" stroke-width="1.5"/>'
             + tf(G_MUSH, 70, 52, .28) + tf(G_TIT, 104, 38, .32)
             + '<g fill="#222"><circle cx="58" cy="94" r="2"/><circle cx="62" cy="94" r="2.4"/><circle cx="66.5" cy="94" r="2"/></g><path d="M56 92 l-3 -3 M67 92 l3 -3" stroke="#222" stroke-width="1"/>'
             + '<path d="M150 98 q8 -8 16 0 t16 0" stroke="#C96F72" stroke-width="5" fill="none" stroke-linecap="round"/>'
             + lab(36, 44, '토끼풀') + lab(86, 49, '버섯') + lab(124, 37, '새') + lab(168, 20, '나무') + lab(114, 104, '돌') + lab(62, 106, '개미') + lab(166, 112, '지렁이') + lab(24, 118, '흙'), '#DDEFFC')
FOREST = pic(sun(134, 22) + '<rect y="84" width="240" height="46" fill="#9C7A52"/><rect y="80" width="240" height="6" fill="#6E9A3A"/>'
             + tf(G_OAK, 2, 6, .78) + tf(G_OAK, 154, 10, .68) + tf(G_MUSH, 98, 62, .24) + tf(G_SNAKE, 142, 90, .3) + tf(G_BULBUL, 62, 22, .3)
             + '<g transform="translate(206 76)"><ellipse cx="0" cy="0" rx="10" ry="7" fill="#9A6A3A"/><circle cx="9" cy="-6" r="5" fill="#9A6A3A"/><path d="M-8 -2 q-10 -14 2 -20" stroke="#9A6A3A" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="11" cy="-7" r="1.3" fill="#222"/></g>'
             + '<path d="M40 102 q6 -6 12 0 t12 0" stroke="#C96F72" stroke-width="4" fill="none" stroke-linecap="round"/>'
             + lab(46, 96, '상수리나무') + lab(112, 96, '버섯') + lab(134, 112, '뱀') + lab(80, 66, '직박구리') + lab(206, 94, '다람쥐') + lab(52, 114, '지렁이') + lab(224, 118, '흙'), '#DDEFFC')
RIVER = pic(sun(214, 22) + '<rect y="58" width="240" height="72" fill="#7DB7D8"/><path d="M0 60 q30 -6 60 0 t60 0 t60 0 t60 0" stroke="#A9D3EA" stroke-width="3" fill="none"/>'
            '<rect y="110" width="240" height="20" fill="#A08A6A"/>'
            '<g stroke="#5E8A3A" stroke-width="3"><path d="M18 110 V40 M26 110 V46 M34 110 V38"/></g><g fill="#7A4E2A"><rect x="15" y="36" width="6" height="16" rx="3"/><rect x="31" y="34" width="6" height="16" rx="3"/></g>'
            '<g transform="translate(146 30)"><path d="M0 30 q14 -10 26 -2 q-6 8 -26 2z" fill="#F4F4F0" stroke="#8A8A86" stroke-width="1.5"/><path d="M22 26 q4 -16 10 -18" stroke="#F4F4F0" stroke-width="4" fill="none"/><circle cx="33" cy="8" r="4" fill="#F4F4F0" stroke="#8A8A86" stroke-width="1"/><path d="M37 8 l10 2 l-10 2z" fill="#E0A020"/><path d="M8 34 v26 M14 34 v26" stroke="#8A8A86" stroke-width="1.5"/></g>'
            + tf(G_DUCK, 70, 32, .4)
            + '<g stroke="#3E8A3A" stroke-width="2.5" fill="none"><path d="M112 110 q-6 -14 2 -26 q6 -10 0 -20 M122 110 q6 -12 0 -24"/></g>'
            + '<g transform="translate(62 104)"><path d="M0 4 l8 -14 l8 14z" fill="#6E5A3A" stroke="#3A2E22" stroke-width="1"/></g>'
            + lab(30, 30, '부들') + lab(166, 26, '왜가리') + lab(94, 30, '오리') + lab(146, 100, '붕어마름') + lab(92, 106, '다슬기') + lab(224, 122, '흙'), '#DDEFFC')
SEA = pic(SUN + '<rect y="40" width="240" height="90" fill="#3E87B8"/><path d="M0 42 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#7FB8DA" stroke-width="3" fill="none"/>'
          '<path d="M0 112 q60 -8 120 0 t120 0 V130 H0z" fill="#D8C08A"/>'
          '<path d="M104 26 q8 -6 14 0 q6 -6 14 0" stroke="#F4F4F0" stroke-width="3" fill="none"/>'
          '<g transform="translate(22 62)"><path d="M0 10 q24 -22 52 -6 l10 -6 l-2 10 l6 6 l-12 0 q-26 14 -54 -4z" fill="#8FA4B8" stroke="#5E7286" stroke-width="1.5"/><circle cx="44" cy="4" r="1.6" fill="#222"/></g>'
          '<g transform="translate(126 74)"><ellipse cx="0" cy="0" rx="18" ry="12" fill="#6E8A4A" stroke="#3E5A2A" stroke-width="2"/><circle cx="20" cy="-2" r="6" fill="#9AB07A"/><path d="M-10 10 l-8 6 M10 10 l8 6 M-10 -10 l-8 -6 M10 -10 l8 -6" stroke="#9AB07A" stroke-width="4" stroke-linecap="round"/></g>'
          '<g transform="translate(184 58)"><path d="M-12 0 q12 -14 24 0z" fill="#E7B8D8" opacity=".9"/><path d="M-8 0 q2 12 -2 18 M0 0 v20 M8 0 q-2 12 2 18" stroke="#E7B8D8" stroke-width="2" fill="none"/></g>'
          '<g transform="translate(200 94)"><path d="M0 0 q10 -8 20 0 q-10 8 -20 0z M20 0 l8 -6 v12z" fill="#7FA8C8"/></g>'
          '<g stroke="#4E8A3A" stroke-width="3" fill="none"><path d="M90 114 q-6 -14 2 -28 q6 -12 -2 -22 M98 114 q6 -12 0 -24"/></g>'
          '<g transform="translate(158 110)"><ellipse cx="0" cy="0" rx="9" ry="6" fill="#D6542C"/><path d="M-9 -2 l-6 -6 M9 -2 l6 -6 M-6 4 l-6 4 M6 4 l6 4" stroke="#D6542C" stroke-width="2"/></g>'
          + lab(48, 90, '돌고래') + lab(128, 98, '바다거북') + lab(184, 86, '해파리') + lab(214, 110, '고등어') + lab(76, 104, '미역') + lab(174, 106, '게') + lab(118, 20, '갈매기') + lab(18, 123, '흙'), '#DDEFFC')

ECO_GRID = {
    'corner': '생태계',
    'rows': [{'n': '숲 생태계'}, {'n': '강 생태계'}, {'n': '바다 생태계'}],
    'cols': [{'n': '생물 요소가 있나요?', 'o': '있어요', 'x': '없어요', 'ev': '생물 요소가'},
             {'n': '비생물 요소가 있나요?', 'o': '있어요', 'x': '없어요', 'ev': '비생물 요소가'},
             {'n': '찾은 생물 요소', 'type': 'num', 'unit': '가지', 'ev': '찾은 생물 요소'},
             {'n': '찾은 비생물 요소', 'type': 'num', 'unit': '가지', 'ev': '찾은 비생물 요소'}],
}

# 4차시
MEAL = pic('<rect y="86" width="240" height="44" fill="#D9B68C"/><rect y="82" width="240" height="6" fill="#B98C5E"/>'
           '<circle cx="60" cy="44" r="20" fill="#FFD9B0" stroke="#8A5A3C" stroke-width="2"/><path d="M40 40 q4 -26 20 -24 q18 -2 20 24 q-6 -12 -20 -12 q-14 0 -20 12z" fill="#3B2A20"/>'
           '<circle cx="53" cy="44" r="2.2" fill="#333"/><circle cx="67" cy="44" r="2.2" fill="#333"/><path d="M54 54 q6 5 12 0" stroke="#8A5A3C" stroke-width="2" fill="none"/>'
           '<path d="M34 82 q26 -22 52 0z" fill="#7FC8C0"/><ellipse cx="60" cy="96" rx="34" ry="8" fill="#fff" stroke="#9AA3AD" stroke-width="2"/>'
           '<ellipse cx="50" cy="94" rx="10" ry="4" fill="#F6F0E0"/><ellipse cx="68" cy="95" rx="9" ry="3.5" fill="#E07A4A"/><path d="M92 76 l10 24" stroke="#8A6A4A" stroke-width="3"/>'
           + SUN + '<rect x="150" y="96" width="44" height="26" rx="4" fill="#C9734A" stroke="#8A4A2A" stroke-width="2"/>'
           + tf(G_OXALIS, 146, 30, .55), '#FFF8EE')

ROLE_GRID = {
    'corner': '생물 카드',
    'rows': [{'n': '괭이밥'}, {'n': '달팽이'}, {'n': '버섯'}, {'n': '곰팡이'}],
    'cols': [{'n': '양분을 어떻게 얻을까요?', 'opts': ['스스로 만들어요', '다른 생물을 먹어요', '죽은 생물·배출물을 분해해요'], 'ev': '양분을 얻는 방법:'}],
}

# 5~6차시: 먹이 관계 모형(분해자는 빼고, 지도서 206쪽)
def _node(g, x, y, s=.32):
    return f'<circle cx="{x}" cy="{y}" r="{48 * s + 4}" fill="#fff" stroke="#B5C2CF" stroke-width="2"/>' + tf(g, x - 60 * s, y - 50 * s, s)


def _arr(x1, y1, x2, y2, c='#2F74E0'):
    return f'<path d="M{x1} {y1} L{x2} {y2}" stroke="{c}" stroke-width="3" marker-end="url(#ah)"/>'


AH = '<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#2F74E0"/></marker></defs>'
# 단순한 먹이 관계: 토끼풀 → 애벌레 → 개구리 → 매 (가로 한 줄)
SIMPLE_R = ('<svg viewBox="-40 0 200 100" role="img" aria-hidden="true">' + AH
            + _arr(-14, 50, 6, 50) + _arr(36, 50, 56, 50) + _arr(86, 50, 106, 50)
            + _node(G_CLOVER, -28, 50, .24) + _node(G_CATER, 22, 50, .24) + _node(G_FROG, 72, 50, .24) + _node(G_HAWK, 122, 50, .24) + '</svg>')
_WP = {k: (round(x * 1.6 - 36), y) for k, (x, y) in {'토끼풀': (14, 88), '산수유': (106, 88), '애벌레': (60, 80), '토끼': (14, 56), '개구리': (40, 44), '오리': (14, 22),
                                                    '직박구리': (98, 52), '족제비': (78, 22), '매': (50, 10)}.items()}
_WE = [('토끼풀', '애벌레'), ('토끼풀', '토끼'), ('산수유', '애벌레'), ('산수유', '직박구리'), ('애벌레', '직박구리'), ('애벌레', '개구리'), ('애벌레', '오리'), ('개구리', '오리'),
       ('개구리', '족제비'), ('개구리', '매'), ('직박구리', '족제비'), ('직박구리', '매'), ('오리', '족제비'), ('오리', '매'), ('토끼', '족제비'), ('족제비', '매')]
COMPLEX_R = ('<svg viewBox="-40 0 200 100" role="img" aria-hidden="true">'
             + ''.join(f'<path d="M{_WP[a][0]} {_WP[a][1]} L{_WP[b][0]} {_WP[b][1]}" stroke="#7FA8D8" stroke-width="2"/>' for a, b in _WE)
             + ''.join(f'<circle cx="{x}" cy="{y}" r="8.5" fill="{c}" stroke="#4E5A66" stroke-width="1.2"/>' for (x, y), c in zip(_WP.values(), ['#5DB35A', '#F2C230', '#8CCB5E', '#EDE8E0', '#7CC36A', '#C9A27A', '#8E96A0', '#C07A3A', '#8A6A4A']))
             + '</svg>')

WEB_GRID = {
    'corner': '먹이 관계 모형',
    'rows': [{'n': '단순한 먹이 관계', 'svg': SIMPLE_R}, {'n': '복잡한 먹이 관계(우리 모형)', 'svg': COMPLEX_R}],
    'cols': [{'n': '개구리가 사라지면 매는?', 'opts': ['다른 먹이를 먹을 수 있어요', '먹을 것이 없어요'], 'ev': '매는'},
             {'n': '매가 먹을 수 있는 남은 생물', 'type': 'num', 'unit': '가지', 'ev': '매가 먹을 수 있는 남은 생물'},
             {'n': '이 생태계는?', 'opts': ['유지될 수 있어요', '유지되기 어려워요'], 'ev': '생태계가'}],
}

# 7차시
OIL = pic('<rect y="46" width="240" height="84" fill="#3E87B8"/><path d="M0 48 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#7FB8DA" stroke-width="3" fill="none"/>'
          '<path d="M150 30 h70 l-8 16 h-56z" fill="#8A4A3A" stroke="#4E2A22" stroke-width="2"/><rect x="170" y="14" width="22" height="16" fill="#D9D2C6" stroke="#6E6A62" stroke-width="1.5"/>'
          '<path d="M60 50 q30 -10 70 -2 q30 6 40 2 q-6 10 -30 12 q-30 4 -60 0 q-20 -2 -20 -12z" fill="#1E1E22" opacity=".85"/>'
          '<path d="M40 70 q20 -8 50 -2 q16 4 30 0 q-6 8 -26 8 q-30 2 -54 -6z" fill="#1E1E22" opacity=".55"/>'
          '<g transform="translate(150 96)"><path d="M0 0 q10 -8 20 0 q-10 8 -20 0z M20 0 l8 -6 v12z" fill="#7FA8C8"/></g>'
          '<g transform="translate(60 104)"><path d="M0 0 q10 -8 20 0 q-10 8 -20 0z M20 0 l8 -6 v12z" fill="#9FC0D8"/></g>'
          '<g stroke="#4E8A3A" stroke-width="3" fill="none"><path d="M100 130 q-6 -12 2 -24 M108 130 q6 -10 0 -20"/></g>', '#DDEFFC')

POL_GRID = {
    'corner': '환경오염',
    'rows': [{'n': '대기오염'}, {'n': '수질오염'}, {'n': '토양오염'}],
    'cols': [{'n': '생물이 병에 걸리거나 잘 자라지 못하게 하나요?', 'o': '그래요', 'x': '아니에요', 'ev': '생물이 병에 걸리거나 잘 자라지 못하게 하나요?'},
             {'n': '생물의 서식지를 파괴하나요?', 'o': '그래요', 'x': '아니에요', 'ev': '서식지를 파괴하나요?'},
             {'n': '플라스틱을 지나치게 쓰는 것과 이어지나요?', 'o': '이어져요', 'x': '아니에요', 'ev': '플라스틱과'}],
}

SEED_GRID = {
    'corner': '무씨 20개를 놓은 페트리 접시',
    'rows': [{'n': '물을 준 접시'}, {'n': '합성 세제 용액을 준 접시'}],
    'cols': [{'n': '일주일 동안 무씨가', 'opts': ['많이 싹 텄어요', '조금 싹 텄어요', '거의 싹 트지 않았어요'], 'ev': '무씨가'},
             {'n': '일주일 뒤 싹 튼 무씨 수', 'type': 'num', 'unit': '개', 'ev': '싹 튼 무씨'}],
}

# 8차시
MASKBIRD = pic('<rect y="96" width="240" height="34" fill="#C9B48A"/><path d="M20 100 q60 -6 120 0" stroke="#A89268" stroke-width="2" fill="none"/>'
               + tf(G_BULBUL, 70, 30, .7)
               + '<rect x="128" y="96" width="34" height="20" rx="5" fill="#EAF2F8" stroke="#8AA0B5" stroke-width="2"/><path d="M134 101 h22 M134 106 h22 M134 111 h22" stroke="#C3D2DE" stroke-width="1.5"/>'
               + '<path d="M128 104 Q112 96 112 88 Q112 80 120 84 M162 104 q12 2 16 -6" stroke="#8AA0B5" stroke-width="2.5" fill="none"/>'
               + '<path d="M106 86 q6 -4 12 0 q-2 6 -12 0" stroke="#8AA0B5" stroke-width="2" fill="none"/>', '#EAF4FB')
TURTLE = pic('<rect width="240" height="130" fill="#2F6E9A"/><rect x="10" y="8" width="220" height="30" rx="6" fill="#FFFFFF"/>'
             + '<text x="120" y="28" font-size="10.5" text-anchor="middle" font-family="sans-serif" font-weight="bold" fill="#1E3A5A">우리나라 바다거북, 플라스틱 먹고 죽어 간다.</text>'
             + '<g transform="translate(96 84)"><ellipse cx="0" cy="0" rx="34" ry="22" fill="#6E8A4A" stroke="#3E5A2A" stroke-width="2"/><path d="M-20 -6 h40 M-14 8 h28 M0 -20 v40" stroke="#4E6A32" stroke-width="2"/>'
             + '<circle cx="40" cy="-4" r="10" fill="#9AB07A"/><circle cx="44" cy="-7" r="1.8" fill="#222"/><path d="M-20 18 l-14 10 M20 18 l14 10 M-20 -18 l-16 -10 M20 -18 l16 -10" stroke="#9AB07A" stroke-width="7" stroke-linecap="round"/></g>'
             + '<path d="M170 64 q14 -6 24 4 q4 14 -6 24 q-12 8 -20 -2 q-8 -14 2 -26z" fill="#F4F4F0" opacity=".75" stroke="#C8D0D8" stroke-width="1.5"/>'
             + '<path d="M184 62 q4 -10 10 -8" stroke="#F4F4F0" stroke-width="2" fill="none" opacity=".75"/>'
             + '<rect x="30" y="104" width="22" height="6" rx="3" fill="#E8706A" transform="rotate(-20 41 107)"/>', '#2F6E9A')

EFF_GRID = {
    'corner': '생태계 보전을 위한 노력',
    'rows': [{'n': '생태통로'}, {'n': '물고기 통로'}, {'n': '보호 구역 정하기'},
             {'n': '일회용품 줄이기'}, {'n': '에너지 절약'}],
    'cols': [{'n': '누가 하는 노력?', 'opts': ['우리(개인)', '국가·사회'], 'ev': '하는 사람:'},
             {'n': '주로 도움이 되는 생물?', 'opts': ['땅에 사는 동물', '물에 사는 생물', '여러 생물'], 'ev': '도움이 되는 생물:'}],
}

# 9~10차시
CAMPAIGN = pic('<rect y="104" width="240" height="26" fill="#D9B68C"/><rect x="70" y="10" width="100" height="78" rx="6" fill="#FFFDF4" stroke="#B98A2E" stroke-width="3"/>'
               '<path d="M120 72 q-28 -18 -10 -42 q14 10 10 42z" fill="#7FB069" stroke="#4E7A3A" stroke-width="2"/><path d="M120 72 q24 -20 6 -40 q-14 12 -6 40z" fill="#9AD0A0" stroke="#4E7A3A" stroke-width="2"/>'
               '<path d="M120 76 V40" stroke="#4E7A3A" stroke-width="2"/><path d="M84 22 h20 M136 22 h20 M84 82 h72" stroke="#E8961E" stroke-width="3"/>'
               '<path d="M92 88 v16 M148 88 v16" stroke="#8A6A4A" stroke-width="4"/>'
               '<g transform="translate(26 54)"><circle cx="0" cy="0" r="12" fill="#FFD9B0" stroke="#8A5A3C" stroke-width="2"/><path d="M-12 -2 q2 -16 12 -14 q12 -2 12 14 q-4 -8 -12 -8 q-8 0 -12 8z" fill="#3B2A20"/><rect x="-12" y="12" width="24" height="30" rx="8" fill="#5FA9D6"/><path d="M12 20 l18 -12" stroke="#FFD9B0" stroke-width="5" stroke-linecap="round"/></g>'
               '<g transform="translate(210 58)"><circle cx="0" cy="0" r="12" fill="#FFD9B0" stroke="#8A5A3C" stroke-width="2"/><path d="M-12 -2 q2 -16 12 -14 q12 -2 12 14 q-4 -8 -12 -8 q-8 0 -12 8z" fill="#6E4A2A"/><rect x="-12" y="12" width="24" height="30" rx="8" fill="#E0506B"/></g>', '#FFF8EE')

ACT_GRID = {
    'corner': '우리 모둠',
    'pl': '계획', 'rl': '실천 결과',
    'rows': [{'n': '우리 모둠의 생태계 보전 활동'}],
    'cols': [{'n': '활동 종류', 'opts': ['건의하는 글쓰기', '모둠 협약 지키기', '캠페인 하기', '그 밖의 활동'], 'ev': '활동:'},
             {'n': '활동 기간', 'opts': ['일주일', '2주일', '한 달'], 'ev': '기간:'},
             {'n': '실천한 날', 'type': 'num', 'unit': '일', 'ev': '실천한 날'},
             {'n': '꾸준히 실천했나요?', 'opts': ['◎ 매우 잘함', '○ 잘함', '△ 보통'], 'ev': '실천 점검:'}],
}

# 11차시
APPMAP = pic('<rect x="78" y="4" width="84" height="122" rx="12" fill="#2A2B2E"/><rect x="84" y="14" width="72" height="100" rx="4" fill="#DDEFE2"/>'
             '<path d="M84 60 q20 -10 36 4 t36 -6" stroke="#7DB7D8" stroke-width="6" fill="none"/><path d="M96 14 v100 M84 88 h72" stroke="#FFFFFF" stroke-width="3"/>'
             '<g fill="#7FB069"><circle cx="134" cy="34" r="10"/><circle cx="144" cy="96" r="8"/></g>'
             '<g fill="#E0506B">' + ''.join(f'<path d="M{x} {y} a6 6 0 1 1 12 0 q0 6 -6 12 q-6 -6 -6 -12z"/>' for x, y in [(104, 30), (126, 72), (110, 96), (138, 46)]) + '</g>'
             '<g fill="#fff">' + ''.join(f'<circle cx="{x + 6}" cy="{y}" r="2.4"/>' for x, y in [(104, 30), (126, 72), (110, 96), (138, 46)]) + '</g>'
             + tf(G_TIT, 4, 30, .55) + tf(G_OXALIS, 172, 40, .5), '#F6F1E8')

FIND_GRID = {
    'corner': '우리 주변 생태계',
    'rows': [{'n': '생산자', 'svg': row(G_OAK)}, {'n': '소비자', 'svg': row(G_TIT)}, {'n': '분해자', 'svg': row(G_MUSH)}],
    'cols': [{'n': '우리 모둠이 찾았나요?', 'o': '찾았어요', 'x': '못 찾았어요', 'ev': ''},
             {'n': '찾은 생물', 'type': 'num', 'unit': '가지', 'ev': '찾은 생물', 'sum': True}],
}


LESSONS = [
# ===================================================================== 3차시
{
 'file': 'u2-l3.html', 'lessonKey': 'sci42-u2-l3', 'short': '3차시', 'soop': 'S',
 'title': '🌳 생태계는 무엇으로 이루어져 있을까?',
 'sub': SUB + '3차시 · 「과학」 42~45쪽 · 「실험관찰」 20~21쪽',
 'goal': '숲, 강, 바다를 이루는 것을 조사해 생물 요소와 비생물 요소로 나누고, 생태계가 무엇인지 설명해 봅시다.',
 'grids': {'eco': ECO_GRID},
 'groups': 6,
 'photos': {'garden': {'svg': GARDEN, 'name': '학교 화단'}, 'forest': {'svg': FOREST, 'name': '숲'},
            'river': {'svg': RIVER, 'name': '강'}, 'sea': {'svg': SEA, 'name': '바다'}},
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>‘살아 있는 것’을 가르는 기준을 아이들이 고릅니다.</b> 지도서 192쪽 지도 길잡이(‘자라는가?’, ‘번식하는가?’처럼 객관적이고 과학적인 기준)를 실험 설계 카드로 고르고, ‘움직이는가?’처럼 나무·버섯을 놓치는 기준은 까닭과 함께 걸러 냅니다.</li>'
   '<li><b>세 생태계를 예상 → 조사 → 우리 반 자료판</b>으로 봅니다. 모둠마다 찾은 생물 요소·비생물 요소의 가짓수를 모으면 “생물은 생태계마다 다르지만 햇빛·공기·흙 같은 비생물 요소는 어디에나 함께 있다”가 반 전체 자료에서 드러납니다.</li>'
   '<li><b>‘생태계’라는 말은 결론을 쓴 뒤 교과서 문장에서 만납니다.</b> 지도서는 도입에서 생물 요소·비생물 요소·생태계를 먼저 정리하지만(187쪽), 이 버전은 생물 요소·비생물 요소의 뜻(「과학」 42쪽)만 나누는 이름으로 먼저 쓰고, ‘서로 영향을 주고받는 생물 요소와 비생물 요소 = 생태계’는 근거로 결론 단계에서 교과서 문장과 견줍니다.</li>'
   + flow(['화단 그림 보기 3분', '조사 계획 3분', '예상 3분', '세 생태계 살펴보기 4분', '조사하고 나누기 10분', '우리 반 자료판 4분', '예상과 결과 비교 3분', '근거로 결론 5분', '개념 확인 3분', '생각+ 2분'], 40, '도입 10분·전개 25분·정리 5분, 187쪽') +
   '<li>「과학」 42~45쪽 · 「실험관찰」 20~21쪽 · 지도서 186~193쪽</li></ul>'
   '<h3>학습 목표 (지도서 186쪽)</h3><ul><li>생태계의 의미를 설명할 수 있다.</li><li>생태계 구성 요소를 조사하여 생물 요소와 비생물 요소로 분류할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 186쪽)</h3><ul><li>개인별: 스마트 기기, 생태계 구성 요소 붙임딱지(「과학」 111쪽), 유성펜</li>'
   '<li>준비물 길잡이: 수업 전에 스마트 기기 사용이 가능한지 확인하고 충분히 충전한다. 수업 전에 「과학」 111쪽의 생태계 구성 요소 붙임딱지를 미리 뜯어 준비한다.</li>'
   '<li>안전: 스마트 기기를 사용할 때 유해 사이트에 접속하지 않도록 지도한다.</li></ul>'
   '<h3>지도상의 유의점 (지도서 186쪽)</h3><ul><li>4학년 1학기 ‘다양한 생물과 우리 생활’ 단원에서 학습한 원생생물과 균류도 생물 요소라는 점을 지도한다.</li>'
   '<li>다양한 생태계의 예를 들어 주어 생태계의 종류와 크기가 다양하다는 것을 이해시킨다.</li>'
   '<li>생태계 구성 요소를 학생이 알고 있는 수준에서 생물인 것과 생물이 아닌 것으로 구분해 보게 한 뒤, 생태계에 대한 개념으로 확장할 수 있도록 지도한다.</li>'
   '<li>생물 요소와 비생물 요소가 서로 주고받는 영향을 생각해 보도록 한다.</li></ul>'
   '<h3>차시 평가 (지도서 190쪽)</h3><ul><li>평가 목표: 생태계 구성 요소를 조사하여 생물 요소와 비생물 요소로 분류할 수 있다. 평가 방법: 실험·실습 평가</li>'
   '<li>지식·이해 — 상: 생태계의 의미를 알고, 생물 요소와 비생물 요소를 구분하여 설명할 수 있다. / 중: 생태계의 의미를 잘 모르고, 생물 요소와 비생물 요소를 구분할 수 있다. / 하: 생물 요소와 비생물 요소를 설명하는 것을 어려워한다.</li>'
   '<li>과정·기능 — 상: 생태계 구성 요소를 찾고 생물 요소와 비생물 요소로 분류할 수 있다. / 중: 생태계 구성 요소를 찾고 생물 요소를 찾을 수 있다. / 하: 생태계 구성 요소를 일부 찾을 수 있다.</li>'
   '<li>가치·태도 — 상: 친구들의 의견이 내 의견과 다르더라도 주의 깊게 들었다. / 중: 활동에 참여했다. / 하: 친구들의 의견이 다를 때 주의 깊게 듣지 않았다.</li>'
   '<li>피드백: 잘하는 학생은 우리 주변의 생태계를 생각해 보게 하고, 생태계의 의미를 잘 모르는 학생은 「과학」 42쪽의 개념을, 분류를 어려워하는 학생은 「실험관찰」 20~21쪽 활동을 다시 살펴보게 한다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['01'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '화단 그림 보기', 'min': 3, 'hd': '학교 화단에서는 어떤 것들을 볼 수 있을까요?',
   'ask': '그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'garden', 'cap': '그림', 'sub': '학교 화단'}],
   'f': ['화단에 ~이 보여요.', '~은 살아 있는 것 같아요. 왜냐하면 ~', '~도 살아 있는 것일까?'],
   'note': ('<h3>발문 (지도서 187쪽 도입)</h3><ul><li>학교 화단에서는 어떤 것들을 볼 수 있는지 이야기해 볼까요?</li><li>(추가) 그중 살아 있는 것과 살아 있지 않은 것은 무엇일까요?</li></ul>'
            '<h3>예상 반응 (지도서 187쪽)</h3><p>토끼풀, 소나무, 곰팡이, 개미, 나비, 거미, 돌, 참새, 버섯, 흙, 지렁이 등을 볼 수 있습니다.</p>'
            '<h3>지도 길잡이 (지도서 187쪽)</h3><p>학교 화단에는 다양한 생물이 살고 있으며, 생물이 아닌 것도 있다는 것을 자유롭게 이야기하도록 한다. 4학년 1학기 ‘다양한 생물과 우리 생활’ 단원에서 배웠던 다양한 생물도 있음을 안내한다. 그림은 교과서 그림 대신 그린 단순한 그림입니다(햇빛·공기는 그림에 이름표가 없으니 “그림에 없는 것도 있을까?”를 물어 주세요).</p>')},
  {'k': 'design', 't': '조사 계획', 'routine': '조사 계획 세우기', 'min': 3, 'hd': '숲, 강, 바다는 무엇으로 이루어져 있을까요? 어떻게 조사할까요?',
   'ask': '살아 있는 것을 가르는 기준과 조사 방법을 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 살아 있는 것인지 무엇을 보고 정할까요? (여러 개 골라요)',
      'items': [
        {'x': '자라는가?', 'ok': True, 'w': '‘자라는가?’처럼 객관적이고 과학적인 기준으로 나눠요. (지도서 192쪽 지도 길잡이)'},
        {'x': '번식하는가?', 'ok': True, 'w': '‘번식하는가?’도 살아 있는 것을 가르는 기준이에요. (지도서 192쪽 지도 길잡이)'},
        {'x': '움직이는가?', 'ok': False, 'w': '나무나 버섯처럼 움직이지 않아도 살아 있는 것이 있어요. 움직임만으로 정하면 놓쳐요. (이 자료)'},
        {'x': '버섯·곰팡이·세균도 살아 있는 것으로 보기', 'ok': True, 'w': '4학년 1학기에 배운 균류, 원생생물, 세균도 생물 요소예요. (지도서 186·189쪽)'},
      ]},
     {'q': '② 어떻게 조사하고 나눌까요? (여러 개 골라요)',
      'items': [
        {'x': '숲·강·바다 그림을 하나씩 살펴보기', 'ok': True, 'w': '「과학」 43~45쪽의 숲, 강, 바다 생태계를 관찰하고 구성 요소를 조사해요. (조사해요)'},
        {'x': '살아 있는 것은 생물 요소, 살아 있지 않은 것은 비생물 요소로 나누기', 'ok': True, 'w': '동물·식물처럼 살아 있는 것은 생물 요소, 햇빛·물·공기·흙처럼 살아 있지 않은 것은 비생물 요소예요. (「과학」 42쪽)'},
        {'x': '그림에 이름이 없어도 있는 것(햇빛·공기 등) 생각하기', 'ok': True, 'w': '눈에 잘 띄지 않거나 그림에 이름표가 없는 것도 놓치지 않고 생각해 봐요. (지도서 188쪽 지도 길잡이)'},
        {'x': '스마트 기기로 더 찾아보기', 'ok': None, 'w': '좋아요. 각 생태계를 이루는 것을 더 찾아볼 수 있어요. 유해 사이트에 접속하지 않아요(안전). (지도서 186·188쪽)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>발문</h3><ul><li>살아 있는 것인지 아닌지 무엇을 보고 정하면 좋을까요?</li><li>숲, 강, 바다는 무엇으로 이루어져 있는지 어떻게 조사할까요?</li></ul>'
            '<h3>지도서 근거</h3><ul><li>「실험관찰」 20쪽 지도 길잡이(192쪽): ‘자라는가?’, ‘번식하는가?’ 등과 같이 객관적이고 과학적인 기준으로 생물 요소와 비생물 요소를 분류할 수 있도록 지도한다.</li>'
            '<li>지도 길잡이 5(188쪽): 생물 요소를 살아 있는 것이라고 했을 때 죽은 생물을 비생물 요소로 생각하지 않도록 지도하며, 햇빛, 공기, 물, 흙처럼 생물 이외의 환경 요소가 비생물 요소임을 알려 준다.</li>'
            '<li>‘움직이는가?’ 카드는 이 자료에서 더한 오답 카드입니다(나무·버섯을 놓치는 기준).</li></ul>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 3, 'g': 'eco', 'hd': '숲, 강, 바다에는 각각 무엇이 있을까요?',
   'ask': '표의 칸을 눌러 예상을 골라요. 누를 때마다 바뀌어요. 찾은 가짓수는 조사한 뒤에 세요. 예상한 까닭도 붙여요.',
   'ph': '바다에는 ~이 있을 것 같아요. 왜냐하면 ~',
   'tip': '세 생태계를 서로 견주어 생각해 봐요. 조사한 뒤 우리 반 결과와 견줄 거예요.',
   'note': ('<h3>진행 팁</h3><p>“바다에도 흙이 있을까?”, “숲에는 물이 없을까?”처럼 생태계마다 다를 것 같은 칸을 짚어 주세요. 예상은 채점하지 않습니다. '
            '지도서 188쪽 교과서 그림 설명: 숲 생태계는 햇빛, 공기, 흙 등의 비생물 요소, 강·바다 생태계는 햇빛, 물, 공기, 흙 등의 비생물 요소와 여러 생물 요소로 구성되어 있다.</p>')},
  {'k': 'cards', 't': '세 생태계 살펴보기', 'routine': '자료 살펴보기', 'min': 4, 'hd': '숲, 강, 바다 생태계를 살펴봐요',
   'ask': '그림을 눌러 크게 보고, 살아 있는 것과 살아 있지 않은 것을 찾아봐요. 교과서 43~45쪽 그림도 함께 봐요.',
   'cards': [
     {'p': 'forest', 't': '숲 생태계', 'd': '나무, 버섯, 새, 다람쥐 … 그 밖에 무엇이 있을까요?', 's': '「과학」 43쪽 (이 자료의 그림은 간단히 그린 것)'},
     {'p': 'river', 't': '강 생태계', 'd': '물가의 풀, 새, 물속 생물 … 그 밖에 무엇이 있을까요?', 's': '「과학」 44쪽 (이 자료의 그림은 간단히 그린 것)'},
     {'p': 'sea', 't': '바다 생태계', 'd': '바닷속 동물과 미역 … 그 밖에 무엇이 있을까요?', 's': '「과학」 45쪽 (이 자료의 그림은 간단히 그린 것)'},
   ],
   'qs': ['세 생태계에 모두 있는 것은 무엇일까요?', '그림에 이름표가 없지만 있는 것은 없을까요?'],
   'note': ('<h3>교과서 그림 설명 (지도서 188쪽)</h3><p>숲 생태계는 햇빛, 공기, 흙 등의 비생물 요소와 상수리나무, 다람쥐, 곰팡이, 버섯, 지렁이, 직박구리 등의 생물 요소로 구성되어 있고, 강 생태계는 햇빛, 물, 공기, 흙 등의 비생물 요소와 왜가리, 오리, 반달말, 붕어마름 등의 생물 요소로 구성되어 있다. 바다 생태계는 햇빛, 물, 공기, 흙 등의 비생물 요소와 돌고래, 바다거북, 가오리, 산호, 미역, 톳 등의 생물 요소로 구성되어 있다.</p>'
            '<h3>진행 팁</h3><p>이 자료의 그림은 교과서 그림 대신 그린 단순한 그림이라 교과서보다 생물이 적습니다. 실제 조사는 「과학」 43~45쪽 그림으로 하게 하세요. 곰팡이(160배)·반달말(130배)은 교과서에서 크게 확대한 모습입니다.</p>')},
  {'k': 'lab', 't': '조사하고 나누기', 'routine': '조사하고 분류하기', 'min': 10, 'hd': '세 생태계를 이루는 것을 조사해 생물 요소와 비생물 요소로 나눠요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 찾은 것은 표와 「실험관찰」 20~21쪽에 쓰고, 가짓수를 세어 둬요.',
   'list': ['① 교과서 그림에서 생물 요소에 ◯, 비생물 요소에 △ 표시를 해요.',
            '② 생태계마다 생물 요소와 비생물 요소를 나누어 표에 써요.',
            '③ 붙임딱지(「과학」 111쪽)를 어울리는 생태계에 붙여요.',
            '④ 생태계마다 찾은 생물 요소·비생물 요소의 가짓수를 세어요.'],
   'safe': ['스마트 기기로 더 찾을 때 유해 사이트에 접속하지 않아요.', '유성펜은 뚜껑을 덮어 보관하고, 붙임딱지를 떼어 낸 종이는 일반 쓰레기로 버려요.'],
   'table': {'corner': '생태계', 'cols': ['생물 요소 (◯)', '비생물 요소 (△)'], 'rows': ['숲', '강', '바다'], 'ph': ['찾은 것을 써요', '찾은 것을 써요']},
   'note': ('<h3>예시 답 (지도서 188쪽 · 「실험관찰」 20~21쪽)</h3><ul><li>숲 생태계: 두더지, 다람쥐, 매, 직박구리, 뱀, 곰팡이, 상수리나무, 버섯, 사슴벌레, 지렁이, 무당개구리 등 / 햇빛, 공기, 흙 등</li>'
            '<li>강 생태계: 부들, 다슬기, 오리, 반달말, 왜가리, 붕어마름 등 / 햇빛, 물, 공기, 흙 등</li>'
            '<li>바다 생태계: 가오리, 돌고래, 바다거북, 산호, 게, 해파리, 고등어, 갈매기, 미역, 톳 등 / 햇빛, 물, 공기, 흙 등</li>'
            '<li>붙임딱지: 숲 — 토끼, 토끼풀, 잠자리 / 강 — 붕어, 잠자리 / 바다 — 오징어, 조개 (잠자리는 숲 생태계와 강 생태계에 모두 붙일 수 있음, 지도서 188·193쪽)</li></ul>'
            '<h3>지도 길잡이 (지도서 188쪽)</h3><p>스마트 기기를 활용하여 각 생태계를 구성하는 요소에 관해 더 많은 정보를 찾아보도록 안내한다(디지털 소양). 가짓수는 모둠마다 다르게 나와도 괜찮습니다 — 자료판에서 그 까닭(그림을 얼마나 자세히 보았는지, 보이지 않는 공기를 셌는지)을 이야기합니다.</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 4, 'g': 'eco', 'hd': '모둠별 조사 결과를 모아 봐요',
   'ask': '모둠 단추를 누르고 조사 결과대로 칸을 누르거나 가짓수를 써요. 다 넣으면 ‘반 전체’를 눌러요.',
   'note': ('<h3>반 전체를 본 뒤 물을 것</h3><p>세 생태계에 모두 있는 것은 무엇인가요? 가짓수가 모둠마다 다른 까닭은 무엇일까요?</p>'
            '<h3>예상 결과 (지도서 188쪽)</h3><p>세 생태계 모두 생물 요소가 있어요 · 햇빛·공기·흙 같은 비생물 요소가 있어요. 가짓수는 모둠마다 다릅니다(생물 요소는 생태계마다 다름).</p>'
            '<h3>진행 방법</h3><p>모둠 대표가 한 줄씩 말하며 입력합니다(한 모둠 30초 안팎). ‘없어요’를 고른 모둠이 있으면 교과서 그림의 어디를 보았는지 근거를 묻습니다.</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 3, 'g': 'eco', 'hd': '우리 예상과 반 전체 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸과 ⚠️ 칸의 까닭을 써서 붙여요.',
   'f': ['~ 생태계에는 ~이 없을 거라고 예상했는데, 조사해 보니 ~', '~은 모둠마다 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>발문</h3><ul><li>예상과 달랐던 칸은 어디인가요? 무엇을 보고 생각이 바뀌었나요?</li><li>생물 요소는 생태계마다 어떻게 달랐나요? 비생물 요소는요?</li></ul>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 5, 'g': 'eco', 'hd': '숲, 강, 바다는 무엇으로 이루어져 있다고 말할 수 있을까요?',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 생태계를 이루는 것을 써요. 다 쓰면 교과서 문장과 견줘요.',
   'evs': ['그림: 나무와 풀은 햇빛을 받고 흙에 뿌리를 내려요. 붕어마름과 미역은 물속에서 자라요.'],
   'f1': '우리 반 조사 자료를 보니', 'f2': '그래서', 'ph': '숲, 강, 바다는 모두 ~',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 42~45쪽',
   'book': '살아 있는 것은 <b>생물 요소</b>, 살아 있지 않은 것은 <b>비생물 요소</b>입니다. 한 지역에서 서로 영향을 주고받는 생물 요소와 비생물 요소를 통틀어 <b>생태계</b>라고 합니다.',
   'note': ('<h3>교과서 문장 전체 (화면에는 줄여 보여 줌)</h3><p>자연에서 동물이나 식물 등과 같이 살아 있는 것을 <b>생물 요소</b>라고 하고 햇빛, 물, 공기, 흙 등과 같이 살아 있지 않은 것을 <b>비생물 요소</b>라고 합니다. 한 지역에서 서로 영향을 주고받는 생물 요소와 비생물 요소를 통틀어 <b>생태계</b>라고 합니다. 지구에는 숲, 강, 바다 등 다양한 종류의 생태계가 있습니다. 생태계의 크기는 쓰러진 나무 아래 공간처럼 작을 수도 있고 섬처럼 클 수도 있습니다. 생태계의 종류와 크기는 다양하지만, 각 생태계는 생물이 살아가는 데 모두 중요합니다.<br>📌 생각이 한눈에: 생태계에서는 (생물) 요소와 (비생물) 요소가 영향을 주고받습니다.</p>' + '<h3>발문 (지도서 189쪽 정리)</h3><ul><li>생물 요소는 무엇인지 이야기해 볼까요?</li><li>비생물 요소는 무엇인지 이야기해 볼까요?</li><li>생태계는 무엇인지 이야기해 볼까요?</li></ul>'
            '<h3>예상 반응 (지도서 189쪽)</h3><ul><li>동물과 식물이 아닌 생물인 버섯, 세균, 곰팡이 등도 생물 요소입니다.</li><li>한 지역에서 서로 영향을 주고받는 생물 요소와 비생물 요소를 통틀어 생태계라고 합니다. 생태계는 종류와 크기가 다양하며 생물이 살아가는 데 모두 중요합니다.</li></ul>'
            '<h3>오개념 (지도서 189쪽)</h3><p>생태계는 서식지를 말한다(×) → 서식지는 생물이 일정하게 자리 잡고 사는 곳이고, 생태계는 한 지역에서 서로 영향을 주고받는 생물 요소와 비생물 요소를 모두 포함한 것이므로 서로 다른 의미이다.</p>'
            '<h3>진행 팁</h3><p>고정 근거(그림)는 “서로 영향을 주고받는다”를 떠올리게 하려고 넣은 것입니다. 보충 자료(지도서 191쪽): 햇빛·물·흙·공기·온도가 생물에 영향을 주고, 나무가 숲속의 햇빛과 온도를, 지렁이·두더지가 흙을 바꾸기도 한다.</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 3, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '생태계에 관한 설명으로 옳지 않은 것은?', 'o': ['생태계에는 연못 생태계처럼 크기가 작은 것도 있어요.', '생태계는 살아 있는 동물과 식물로만 이루어져 있어요.', '한 지역에서 서로 영향을 주고받는 생물 요소와 비생물 요소를 통틀어 생태계라고 해요.'], 'a': 1,
      'w': '생태계에는 햇빛, 물, 공기, 흙 같은 비생물 요소도 들어 있어요. (지도서 189쪽 형성 평가 1)'},
     {'q': '버섯, 곰팡이, 세균은 어떤 요소일까요?', 'o': ['생물 요소', '비생물 요소'], 'a': 0,
      'w': '동물과 식물이 아닌 생물인 버섯, 세균, 곰팡이 등도 생물 요소예요. (지도서 189쪽)'},
     {'q': '물, 지렁이, 공기, 흙, 오리, 햇빛, 토끼, 세균 중에서 비생물 요소만 모은 것은?', 'o': ['물, 공기, 흙, 햇빛', '지렁이, 오리, 토끼, 세균', '물, 지렁이, 햇빛, 토끼'], 'a': 0,
      'w': '물, 공기, 흙, 햇빛은 살아 있지 않은 비생물 요소예요. (지도서 189쪽 형성 평가 2)'},
   ],
   'note': ('<h3>형성 평가 원문 (지도서 189쪽)</h3><p>1. 생태계에 관한 설명으로 옳지 않은 것을 보기에서 골라 기호를 써 봅시다. [㉡ 생태계는 살아 있는 동물과 식물로만 구성되어 있다.] 2. (서술형) 물, 지렁이, 공기, 흙, 오리, 햇빛, 토끼, 세균을 생물 요소와 비생물 요소로 분류해 봅시다. [생물 요소: 지렁이, 오리, 토끼, 세균 / 비생물 요소: 물, 공기, 흙, 햇빛] 상: 모두 옳게 / 하: 분류하지 못함</p>'
            '<h3>스스로 평가하기 (「실험관찰」 21쪽)</h3><p>지식·이해: 생태계를 설명할 수 있어요. 과정·기능: 생태계 구성 요소를 생물 요소와 비생물 요소로 분류할 수 있어요. 가치·태도: 분류하는 활동에 흥미를 갖고 참여했어요.</p>')},
  {'k': 'talk', 't': '생각+', 'min': 2, 'hd': '우리 주변에 있는 생태계는 무엇으로 이루어져 있을까요?',
   'ask': '연못·공원·학교 화단 중 하나를 골라 생물 요소와 비생물 요소를 써서 붙여요.',
   'cols': ['🌱 생물 요소', '☀️ 비생물 요소'],
   'frames': ['○○ 생태계에는 ~이 살아요.', '○○ 생태계에는 ~도 있어요.'], 'toBoard': True,
   'note': ('<h3>예시 (지도서 189쪽 생각이 한눈에 2 · 「실험관찰」 21쪽 정리해요)</h3><ul><li>연못 생태계는 공기, 개구리, 부레옥잠, 흙, 물, 소금쟁이 등으로 구성되어 있습니다.</li><li>공원 생태계는 단풍나무, 토끼풀, 흙, 햇빛, 비둘기, 개미 등으로 구성되어 있습니다.</li><li>생물 요소: 벌, 개, 고양이, 참새, 나비 등 / 비생물 요소: 온도, 돌 등</li></ul>')},
 ],
},
# ===================================================================== 4차시
{
 'file': 'u2-l4.html', 'lessonKey': 'sci42-u2-l4', 'short': '4차시', 'soop': 'O1',
 'title': '🍄 생물은 양분을 어떻게 얻을까?',
 'sub': SUB + '4차시 · 「과학」 46~47쪽 · 「실험관찰」 22~23쪽',
 'goal': '생물 요소가 양분을 얻는 방법을 조사해 역할에 따라 나누고, 생산자·소비자·분해자를 설명해 봅시다.',
 'grids': {'role': ROLE_GRID},
 'groups': 6,
 'photos': {'meal': {'svg': MEAL, 'name': '밥을 먹는 아이와 화분의 풀'}},
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>나누는 기준을 아이들이 고릅니다.</b> “크기·사는 곳이 아니라 양분을 얻는 방법(살아가는 방식)으로 나눈다”를 실험 설계 카드로 고르고, 이름만 외우는 조사는 걸러 냅니다(지도서 194·196쪽 단순 암기 X).</li>'
   '<li><b>헷갈리는 생물부터 예상합니다.</b> 괭이밥·달팽이·버섯·곰팡이의 양분 얻는 방법을 먼저 예상하고(“버섯은 식물처럼 생겼으니 스스로 만들 것 같다” 같은 처음 생각, 지도서 196쪽 오개념), 생물 카드 뒷면과 스마트 기기로 조사해 반 전체 결과와 견줍니다.</li>'
   '<li><b>생산자·소비자·분해자라는 이름은 조사에서 찾고</b>, 결론을 쓴 뒤 교과서 문장과 견줍니다. 그다음 다른 생물(지렁이 포함)을 직접 나누어 봅니다.</li>'
   + flow(['식사 그림 보기 3분', '조사 계획 3분', '예상 3분', '카드로 조사하기 9분', '우리 반 자료판 4분', '예상과 결과 비교 3분', '근거로 결론 5분', '역할 나누기 4분', '개념 확인 3분', '생각+ 3분'], 40, '도입 5분·전개 32분·정리 3분, 195쪽') +
   '<li>「과학」 46~47쪽 · 「실험관찰」 22~23쪽 · 지도서 194~205쪽. 지도서는 이 차시에 ‘경험 학습 모형’(202~203쪽)을 적용할 수 있다고 안내합니다.</li></ul>'
   '<h3>학습 목표 (지도서 194쪽)</h3><ul><li>생태계를 구성하는 생물 요소를 그 역할에 따라 분류할 수 있다.</li><li>생산자, 소비자, 분해자를 설명할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 194쪽)</h3><ul><li>개인별: 스마트 기기, 생물 카드 붙임딱지(「실험관찰」 73쪽)</li>'
   '<li>준비물 길잡이: 수업 전에 스마트 기기 사용이 가능한지 확인하고 충분히 충전한다. 수업 전에 「실험관찰」 73쪽의 생물 카드 붙임딱지를 미리 뜯어 준비한다.</li>'
   '<li>안전: 스마트 기기를 사용할 때 유해 사이트에 접속하지 않도록 지도한다.</li></ul>'
   '<h3>지도상의 유의점 (지도서 194쪽)</h3><ul><li>생태계를 구성하는 생물 요소는 생태계에서의 그 역할에 따라 생산자, 소비자, 분해자로 분류할 수 있음을 지도한다.</li>'
   '<li>생물의 먹고 먹히는 관계는 다음 차시에서 학습하므로 생물이 생태계에서 하는 역할에 따라 분류하는 것에 초점을 두어 지도한다.</li>'
   '<li>학생들에게 분해자 개념이 어렵게 느껴질 수 있으므로 버섯, 곰팡이, 일부 세균만 분해자로 다루도록 한다.</li></ul>'
   '<h3>차시 평가 (지도서 197쪽)</h3><ul><li>평가 목표: 생태계를 구성하는 생물 요소를 그 역할에 따라 생산자, 소비자, 분해자로 분류할 수 있다. 평가 방법: 실험·실습 평가</li>'
   '<li>지식·이해 — 상: 생산자, 소비자, 분해자를 생물의 예를 들어 설명할 수 있다. / 중: 일부만 생물의 예를 들어 설명할 수 있다. / 하: 설명하는 것을 어려워한다.</li>'
   '<li>과정·기능 — 상: 생물 요소를 생산자, 소비자, 분해자로 정확히 분류할 수 있다. / 중: 일부만 분류할 수 있다. / 하: 분류하는 것을 어려워한다.</li>'
   '<li>가치·태도 — 상: 흥미를 갖고 적극적으로 참여했다. / 중: 흥미를 갖고 참여했다. / 하: 소극적으로 참여했다.</li>'
   '<li>피드백: 잘하는 학생은 우리 주변의 생물을 떠올려 분류하게 하고, 개념이 어려운 학생은 「과학」 47쪽을, 분류가 어려운 학생은 생물 카드 뒷면을 다시 살펴보게 한다.</li></ul>'
   '<h3>같은 주제 다른 탐구 (지도서 198쪽)</h3><p>학교에서 생산자, 소비자, 분해자 찾기: 모둠별로 학교에서 사진을 찍을 장소를 정하고, 생산자·소비자·분해자를 찾아 사진을 찍은 뒤 공유 플랫폼에 올려 발표합니다(긴 옷을 입고 곤충에 쏘이거나 식물에 긁히지 않게 조심, 곰팡이는 잘 자라는 곳을 미리 두세 군데 찾아 둠). 11차시 ‘우리 주변 생태계’와 이어서 해도 좋습니다.</p>'
   '<h3>성취기준</h3><p>' + STD['01'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '식사 그림 보기', 'min': 3, 'hd': '우리는 필요한 양분을 어떻게 얻고 있나요?',
   'ask': '그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'meal', 'cap': '그림', 'sub': '밥을 먹는 아이와 햇빛 아래 화분의 풀'}],
   'f': ['아이는 ~을 먹고 있어요.', '화분의 풀은 ~ 양분을 얻는 것 같아요.', '다른 생물은 양분을 어떻게 얻을까?'],
   'note': ('<h3>발문 (지도서 195쪽 도입)</h3><ul><li>우리는 필요한 양분을 어떻게 얻고 있는지 이야기해 볼까요?</li><li>생태계에서 다른 생물은 어떻게 살아가는지 이야기해 볼까요?</li><li>스스로 양분을 만드는 생물에는 어떤 것이 있을까요?</li></ul>'
            '<h3>예상 반응 (지도서 195쪽)</h3><ul><li>음식을 먹어 필요한 양분을 얻습니다.</li><li>우리처럼 다른 생물을 먹고 살아가는 동물이 있습니다. / 식물처럼 다른 생물을 먹지 않는 생물도 있습니다.</li><li>식물이 스스로 양분을 만들 것 같습니다.</li></ul>'
            '<h3>지도 길잡이 (지도서 195쪽)</h3><p>우리가 필요한 양분을 어떻게 얻는지 이야기하면서 다른 생물은 어떻게 살아가는지에 관해 호기심을 갖게 한다. 그림은 교과서 그림 대신 그린 단순한 그림입니다.</p>')},
  {'k': 'design', 't': '조사 계획', 'routine': '조사 계획 세우기', 'min': 3, 'hd': '생물을 어떤 기준으로 나누고, 어떻게 조사할까요?',
   'ask': '나누는 기준과 조사 방법을 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 생물 카드를 무엇에 따라 나눌까요? (여러 개 골라요)',
      'items': [
        {'x': '양분을 얻는 방법', 'ok': True, 'w': '생물은 살아가는 방식(양분을 얻는 방식)에 따라 생태계에서의 역할이 달라져요. (「과학」 46쪽)'},
        {'x': '생태계에서 하는 역할', 'ok': True, 'w': '생태계를 구성하는 생물 요소의 역할을 알아보고, 그 역할에 따라 나눠요. (「과학」 46쪽)'},
        {'x': '몸의 크기', 'ok': False, 'w': '크기가 비슷해도 양분을 얻는 방법은 다를 수 있어요. 이 차시는 역할로 나눠요. (지도서 194쪽)'},
        {'x': '사는 곳', 'ok': False, 'w': '같은 숲에 살아도 생물마다 하는 역할이 달라요. (지도서 194쪽)'},
      ]},
     {'q': '② 어떻게 조사할까요? (여러 개 골라요)',
      'items': [
        {'x': '생물 카드 뒷면 읽기', 'ok': True, 'w': '생물 카드 뒷면을 살펴보면 생물이 생태계에서 하는 역할을 알 수 있어요. (「과학」 46쪽 도우미, 지도서 195쪽)'},
        {'x': '검색어(생산자, 소비자, 분해자)로 찾아보기', 'ok': True, 'w': '스마트 기기로 생물 요소의 역할을 조사해요. (「과학」 46쪽 검색어)'},
        {'x': '역할 이름에 맞는 생물 이름만 외우기', 'ok': False, 'w': '생물의 이름을 단순하게 외우지 않고, 양분을 얻는 방법을 생각하며 나눠요. (지도서 178·196쪽)'},
        {'x': '유해 사이트에 들어가지 않기', 'ok': None, 'w': '스마트 기기를 쓸 때 지켜요(안전). (지도서 194쪽)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>발문 (지도서 195쪽 조사해요)</h3><ul><li>생태계를 구성하는 생물 요소의 역할을 조사해 볼까요?</li><li>(추가) 생물을 무엇에 따라 나누면 생태계에서 하는 역할이 잘 보일까요?</li></ul>'
            '<h3>지도 길잡이 (지도서 195·196쪽)</h3><p>스마트 기기로 조사하기 어려운 경우, 「실험관찰」 73쪽 생물 카드 뒷면을 살펴보도록 지도한다. 생산자, 소비자, 분해자에 해당하는 생물의 이름을 단순하게 암기하지 않도록 지도한다. ‘몸의 크기’·‘사는 곳’ 카드는 이 자료에서 더한 오답 카드입니다.</p>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 3, 'g': 'role', 'hd': '이 생물들은 양분을 어떻게 얻을까요?',
   'ask': '표의 칸을 눌러 예상을 골라요. 누를 때마다 바뀌어요. 예상한 까닭도 붙여요.',
   'ph': '버섯은 양분을 ~ 것 같아요. 왜냐하면 ~',
   'tip': '생김새만 보지 말고, 무엇을 먹는지·무엇에서 자라는지 떠올려 봐요.',
   'note': ('<h3>진행 팁 (오개념, 지도서 196쪽)</h3><p>“버섯은 식물처럼 보이니 스스로 양분을 만든다”는 처음 생각이 나올 수 있습니다. 그대로 두었다가 조사 결과와 견주게 하세요. 예상은 채점하지 않습니다. 바로잡기: 버섯은 스스로 양분을 만들지 못하고, 낙엽이나 죽은 생물체 등을 분해하는 과정에서 양분을 얻기 때문에 분해자이다.</p>')},
  {'k': 'lab', 't': '카드로 조사하기', 'routine': '카드와 스마트 기기로 조사하기', 'min': 9, 'hd': '생물 카드 뒷면을 읽고, 양분을 얻는 방법이 같은 것끼리 모아요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 모은 카드 이름과 조사한 낱말을 표와 「실험관찰」 22쪽에 써요.',
   'list': ['① 「실험관찰」 73쪽 생물 카드 12장의 뒷면을 읽어요.',
            '② 양분을 얻는 방법이 같은 카드끼리 모아요.',
            '③ 검색어(생산자, 소비자, 분해자)로 각 무리의 이름과 하는 일을 찾아요.',
            '④ 분류한 대로 「실험관찰」 23쪽에 붙임딱지를 붙여요.'],
   'safe': ['스마트 기기로 조사할 때 유해 사이트에 접속하지 않아요.', '붙임딱지를 떼어 낸 종이는 일반 쓰레기로 버려요.'],
   'table': {'corner': '양분을 얻는 방법', 'cols': ['모은 생물 카드', '조사해 찾은 이름'], 'rows': ['스스로 양분을 만들어요', '다른 생물을 먹이로 해요', '죽은 생물체·배출물을 분해해요'],
             'ph': ['카드 이름을 써요', '찾은 이름을 써요']},
   'note': ('<h3>예상 반응 (지도서 195~196쪽 · 「실험관찰」 22~23쪽)</h3><ul><li>괭이밥, 개나리, 갈참나무는 햇빛 등을 이용해 스스로 양분을 만듭니다. → 생산자</li>'
            '<li>박새, 뱀, 토끼, 달팽이, 잠자리, 개구리는 다른 생물을 먹이로 하여 살아갑니다. → 소비자</li>'
            '<li>버섯, 곰팡이, 일부 세균은 죽은 생물체나 배출물을 분해해 양분을 얻고 다른 생물이 이용할 수 있게 합니다. → 분해자</li></ul>'
            '<h3>지도 길잡이 (지도서 196·201쪽)</h3><p>세균 중에는 식물처럼 양분을 생산하는 생산자(예: 남세균)도 있으므로 ‘일부 세균’으로 설명한다. 생물이 생태계에서 하는 역할에는 세 가지가 있음을 안내한다. 세균은 직접 관찰하기 어려우므로 사진·영상 자료로 보여 주세요(지도서 178쪽).</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 4, 'g': 'role', 'hd': '모둠별 조사 결과를 모아 봐요',
   'ask': '모둠 단추를 누르고 조사한 결과대로 칸을 눌러요. 다 넣으면 ‘반 전체’를 눌러요.',
   'after': '버섯과 곰팡이는 어느 쪽으로 모였나요? ⚠️ 칸은 카드 뒷면의 어느 문장이 근거였나요?',
   'note': ('<h3>예상 결과 (「과학」 47쪽 · 지도서 196쪽)</h3><p>괭이밥: 스스로 만들어요 · 달팽이: 다른 생물을 먹어요 · 버섯·곰팡이: 죽은 생물·배출물을 분해해요.</p>'
            '<h3>진행 방법</h3><p>모둠 대표가 카드 뒷면 문장을 읽으며 입력합니다(한 모둠 30초 안팎).</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 3, 'g': 'role', 'hd': '우리 예상과 반 전체 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸과 ⚠️ 칸의 까닭을 써서 붙여요.',
   'f': ['버섯은 ~ 양분을 얻는다고 예상했는데, 조사해 보니 ~', '~은 모둠마다 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>발문</h3><ul><li>버섯은 식물처럼 보이는데 왜 스스로 양분을 만들지 못할까요?</li><li>곰팡이는 어디에서 자라며 양분을 얻었나요?</li></ul>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 5, 'g': 'role', 'hd': '생태계의 생물 요소는 역할에 따라 어떻게 나눌 수 있을까요?',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 생물 요소를 나누는 방법을 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 조사 자료를 보니', 'f2': '그래서', 'ph': '생물 요소는 양분을 얻는 방법에 따라 ~',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 47쪽',
   'book': '생태계를 구성하는 생물 요소는 생태계에서 하는 역할에 따라 <b>생산자</b>, <b>소비자</b>, <b>분해자</b>로 분류할 수 있습니다.',
   'note': ('<h3>교과서 문장 전체 (화면에는 줄여 보여 줌)</h3><p>생태계를 구성하는 생물 요소는 생태계에서 하는 역할에 따라 <b>생산자</b>, <b>소비자</b>, <b>분해자</b>로 분류할 수 있습니다. 식물과 같은 생산자는 햇빛 등을 이용해 스스로 양분을 만듭니다. 동물과 같은 소비자는 다른 생물을 먹이로 하여 살아갑니다. 버섯이나 곰팡이, 일부 세균과 같은 분해자는 주로 죽은 생물체나 배출물을 분해해 양분을 얻고 다른 생물이 이용할 수 있게 합니다.<br>📌 생각이 한눈에: 생태계를 구성하는 생물 요소는 그 역할에 따라 생산자, (소비자), 분해자로 분류할 수 있습니다.</p>' + '<h3>발문 (지도서 196쪽 정리)</h3><ul><li>생물 요소는 생태계에서 하는 역할에 따라 어떻게 분류할 수 있을까요?</li><li>생물 요소는 생태계에서 어떤 역할을 할까요?</li></ul>'
            '<h3>지도 길잡이 (지도서 196쪽)</h3><p>생산자는 스스로 양분을 만드는 생물이라고 정의하고 광합성에 관해서는 다루지 않는다. 생각이 한눈에 정답은 ‘소비자’입니다.</p>')},
  {'k': 'sort', 't': '역할 나누기', 'routine': '역할에 따라 나누기', 'min': 4, 'hd': '이 생물은 생산자, 소비자, 분해자 중 무엇일까요?',
   'ask': '카드를 읽고 양분을 얻는 방법을 생각해 알맞은 칸을 눌러요.',
   'items': [
     {'e': sico(G_FORSY), 'x': '개나리는 햇빛 등을 이용해 스스로 양분을 만들어요.', 'k': 'pro', 'w': '스스로 양분을 만드는 생산자예요. (지도서 196쪽)'},
     {'e': sico(G_TIT), 'x': '박새는 애벌레 같은 다른 생물을 먹어요.', 'k': 'con', 'w': '다른 생물을 먹이로 하는 소비자예요. (「과학」 47쪽)'},
     {'e': sico(G_BACT), 'x': '일부 세균은 죽은 생물체나 배출물을 분해해 양분을 얻어요.', 'k': 'dec', 'w': '분해자예요. 세균은 모두가 아니라 ‘일부 세균’이 분해자예요. (지도서 196쪽)'},
     {'e': sico(G_FLY), 'x': '잠자리는 작은 곤충을 잡아먹어요.', 'k': 'con', 'w': '다른 생물을 먹이로 하는 소비자예요. (지도서 196쪽)'},
     {'e': sico(G_WORM), 'x': '지렁이는 땅속에서 썩은 나뭇잎 등을 먹어요.', 'k': 'con', 'w': '지렁이는 분해자로 오해하기 쉽지만, 죽은 생물을 먹어 큼직하게 나눌 뿐 스스로 분해해 다른 생물이 이용하게 하지는 않아 소비자예요. (지도서 196쪽 오개념)'},
     {'e': sico(G_OAK), 'x': '갈참나무는 햇빛 등을 이용해 스스로 양분을 만들어요.', 'k': 'pro', 'w': '스스로 양분을 만드는 생산자예요. (지도서 195쪽)'},
   ],
   'bins': [{'k': 'pro', 'n': '생산자', 'e': '', 'c': '#1F9E63'}, {'k': 'con', 'n': '소비자', 'e': '', 'c': '#E8961E'}, {'k': 'dec', 'n': '분해자', 'e': '', 'c': '#8E6BC7'}],
   'note': ('<h3>오개념 (지도서 196쪽)</h3><p>지렁이는 분해자이다(×) → 학생들은 지렁이가 축축한 땅속에 살며 썩은 나뭇잎이나 동물의 배출물 등에서 양분을 얻으므로 분해자라고 생각할 수 있다. 분해자는 죽은 생물체나 배출물을 분해하여 무기물로 만드는 생물을 의미한다. 지렁이는 유기물을 무기물로 만들지 않으므로 소비자이다. (학생에게는 ‘무기물·유기물’ 대신 카드 풀이처럼 쉽게 말해 주세요.)</p>'
            '<h3>적용하기 (지도서 203쪽)</h3><p>학교 화단에 있는 생물을 생산자, 소비자, 분해자로 분류해 볼까요? — 은행나무, 민들레, 괭이밥 등은 생산자 / 개미, 거미, 나비 등은 소비자 / 버섯, 곰팡이 등은 분해자</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 3, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '생물 요소 중에서 스스로 양분을 만드는 것끼리 옳게 짝 지은 것은?', 'o': ['잠자리, 뱀', '버섯, 개구리', '개나리, 괭이밥', '상수리나무, 붕어', '곰팡이, 봉숭아'], 'a': 2,
      'w': '개나리와 괭이밥은 햇빛 등을 이용해 스스로 양분을 만드는 생산자예요. (지도서 197쪽 형성 평가 1)'},
     {'q': '토끼, 버섯, 괭이밥, 달팽이, 곰팡이, 애벌레 중 소비자를 모두 모은 것은?', 'o': ['토끼, 달팽이, 애벌레', '버섯, 곰팡이', '토끼, 괭이밥, 버섯'], 'a': 0,
      'w': '토끼, 달팽이, 애벌레는 다른 생물을 먹이로 하여 살아가는 소비자예요. (지도서 197쪽 형성 평가 2)'},
     {'q': '버섯이 분해자인 까닭은?', 'o': ['스스로 양분을 만들지 못하고 죽은 생물체 등을 분해해 양분을 얻기 때문에', '식물처럼 땅에서 자라기 때문에', '다른 동물을 잡아먹기 때문에'], 'a': 0,
      'w': '버섯은 식물처럼 보여도 스스로 양분을 만들지 못해요. (지도서 196쪽 오개념)'},
   ],
   'note': ('<h3>형성 평가 원문 (지도서 197쪽)</h3><p>1. 생물 요소 중에서 스스로 양분을 만드는 것끼리 옳게 짝 지은 것은? [③ 개나리, 괭이밥] 2. (서술형) 보기(㉠ 토끼 ㉡ 버섯 ㉢ 괭이밥 ㉣ 달팽이 ㉤ 곰팡이 ㉥ 애벌레)의 생물 요소 중 소비자를 모두 골라 기호를 쓰고, 소비자가 생태계에서 하는 역할을 써 봅시다. [㉠, ㉣, ㉥ / 예: 다른 생물을 먹이로 하여 살아간다.] 상: 모두 고르고 역할을 옳게 / 중: 모두 골랐으나 역할을 옳게 쓰지 못함 / 하: 모두 옳게 쓰지 못함</p>'
            '<h3>스스로 평가하기 (「실험관찰」 23쪽)</h3><p>지식·이해: 생물 요소의 역할을 설명할 수 있어요. 과정·기능: 역할에 따라 분류할 수 있어요. 가치·태도: 흥미와 호기심을 갖고 참여했어요. 수행 평가 활동지(지도서 204~205쪽)도 있습니다.</p>')},
  {'k': 'talk', 't': '생각+', 'min': 3, 'hd': '생태계에서 분해자가 사라지면 어떤 일이 생길까요?',
   'ask': '분해자가 하는 일을 떠올려 생각을 써서 붙여요.',
   'cols': ['🍂 분해자가 사라지면 생기는 일', '🔎 그렇게 생각한 까닭'],
   'frames': ['분해자가 사라지면 ~', '왜냐하면 분해자는 ~ 때문이에요.'], 'toBoard': True,
   'note': ('<h3>예시 (지도서 196쪽 생각이 한눈에 2)</h3><p>죽은 생물체나 배출물 등이 분해되지 않고 계속 쌓여 생태계가 죽은 생물체와 배출물로 가득 차게 될 것입니다. 의견을 묻는 활동이라 채점하지 않습니다. 다음 시간(먹이 관계)에서는 분해자를 빼고 다룹니다(지도서 206쪽).</p>')},
 ],
},
# ===================================================================== 5~6차시
{
 'file': 'u2-l56.html', 'lessonKey': 'sci42-u2-l56', 'short': '5~6차시', 'soop': 'O1',
 'title': '🐸 개구리가 사라지면 매는 어떻게 될까?',
 'sub': SUB + '5~6차시(80분) · 「과학」 48~49쪽 · 「실험관찰」 24~25쪽',
 'goal': '생물의 먹고 먹히는 관계를 조사해 먹이 관계 모형을 만들고, 한 생물이 사라졌을 때를 견주어 먹이그물을 설명해 봅시다.',
 'grids': {'web': WEB_GRID},
 'groups': 6,
 'photos': {},
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>먹이 관계를 조사해 짝과 모형을 만듭니다.</b> 「실험관찰」 75쪽 생물 카드 9장(토끼풀·산수유·애벌레·토끼·개구리·오리·직박구리·족제비·매)과 77쪽 화살표 카드로 교과서 놀이 규칙대로 모형을 만듭니다.</li>'
   '<li><b>모형으로 실험합니다.</b> 교과서 정리해요 2(「실험관찰」 25쪽)의 “개구리가 사라졌을 때”를 실험 설계 → 예상 표 → 두 모형에서 개구리 카드를 똑같이 빼 보기 → 매로 들어오는 화살표 세기 → 우리 반 자료판 → 비교 → 결론으로 짰습니다. 모둠마다 그린 화살표가 달라 숫자가 다를 수 있고, 그 차이도 근거로 이야기합니다.</li>'
   '<li><b>먹이사슬·먹이그물이라는 말은 결론을 쓴 뒤</b> 교과서 문장에서 만납니다.</li>'
   + flow(['먹이 관계 조사하기 10분', '먹이 관계 모형 만들기 놀이 20분', '모형 실험 계획 6분', '예상 4분', '개구리 카드 빼 보기 8분', '우리 반 자료판 5분', '예상과 결과 비교 5분', '근거로 결론 9분', '개념 확인 5분', '생각+ 8분'], 80, '도입 3분·전개 65분·정리 12분, 207쪽') +
   '<li>「과학」 48~49쪽 · 「실험관찰」 24~25쪽(생물 카드 75쪽, 화살표 카드 77쪽) · 지도서 206~213쪽</li></ul>'
   '<h3>학습 목표 (지도서 206쪽)</h3><ul><li>생물 요소들의 먹고 먹히는 관계를 조사할 수 있다.</li><li>다양한 먹이 관계를 먹이그물로 표현할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 206쪽)</h3><ul><li>개인별: 스마트 기기, 생물 카드(「실험관찰」 75쪽), 먹이 관계 화살표 카드(「실험관찰」 77쪽)</li>'
   '<li>준비물 길잡이: 수업 전에 생물 카드와 화살표 카드를 미리 뜯어 준비한다. 먹이그물에 추가하고 싶은 생물이 있다면 미리 준비할 수 있다. 학생용 화이트보드가 있다면 생물 카드를 올리고 화살표를 칠판 펜으로 표시할 수도 있다.</li>'
   '<li>안전: 생물 카드를 뜯을 때 손을 다치지 않도록 주의한다.</li></ul>'
   '<h3>지도상의 유의점 (지도서 206쪽)</h3><ul><li>먹이 관계의 시작은 생산자임을 안내한다. 먹이 관계 모형 만들기 활동을 할 때 생물 카드는 한 세트만 사용한다.</li>'
   '<li>학생 수준에서 분해자를 포함한 먹이 관계는 이해하기 어려우므로 분해자는 제외하도록 한다.</li>'
   '<li>단순한 먹이 관계와 복잡한 먹이 관계를 비교하여 먹이 관계가 복잡할수록 한 생물이 사라졌을 때 환경 변화의 영향을 적게 받고 생태계를 안정적으로 유지하는 데 도움이 된다는 것을 이해하도록 한다.</li></ul>'
   '<h3>차시 평가 (지도서 209쪽)</h3><ul><li>평가 목표: 생물의 먹이 관계를 먹이그물로 표현할 수 있다. 평가 방법: 실험·실습 평가, 자기 평가·동료 평가</li>'
   '<li>지식·이해 — 상: 생물 요소들의 먹고 먹히는 관계를 설명할 수 있다. / 중: 일부만 설명할 수 있다. / 하: 설명하는 것을 어려워한다.</li>'
   '<li>과정·기능 — 상: 먹고 먹히는 관계를 조사하여 먹이 관계 모형을 만들 수 있다. / 중: 먹이 관계에 따라 모형을 만들 수 있다. / 하: 모형으로 나타내는 것을 어려워한다.</li>'
   '<li>가치·태도 — 상: 친구와 협력하여 흥미를 갖고 적극적으로 참여했다. / 중: 참여했으나 흥미를 갖지 못했다. / 하: 협력하는 것을 어려워했다.</li>'
   '<li>피드백: 잘하는 학생은 카드에 없는 다른 생물의 먹이 관계를 생각해 보게 하고, 어려워하는 학생은 「과학」 49쪽 그림이나 생물 카드 뒷면을 다시 살펴보게 한다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['02'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'lab', 't': '먹이 관계 조사하기', 'routine': '생물 카드로 조사하기', 'min': 10, 'hd': '개구리는 무엇을 먹고, 무엇에게 먹힐까요? 생물 카드로 조사해요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 조사한 것을 표와 「실험관찰」 24쪽에 써요.',
   'list': ['① 개구리가 먹는 동물과 개구리를 먹는 동물을 이야기해요.',
            '② 생물 카드(「실험관찰」 75쪽) 9장의 뒷면을 살펴봐요.',
            '③ 생물마다 먹는 것과 나를 먹는 생물을 표에 써요.',
            '④ 카드에서 모르는 먹이 관계는 스마트 기기로 확인해요.'],
   'safe': ['생물 카드를 뜯을 때 손을 다치지 않게 조심해요.', '스마트 기기로 검색할 때 수업과 관련 없는 내용은 찾지 않아요.'],
   'table': {'corner': '생물', 'cols': ['먹는 것', '나를 먹는 생물'], 'rows': ['개구리', '애벌레', '오리', '직박구리', '족제비'], 'ph': ['카드에서 찾아 써요', '카드에서 찾아 써요']},
   'note': ('<h3>발문·예상 반응 (지도서 207쪽 도입·활동해요 1)</h3><ul><li>개구리가 먹는 동물과 개구리를 먹는 동물에는 어떤 것이 있는지 이야기해 볼까요? — 개구리는 애벌레, 메뚜기, 파리, 거미 등을 먹습니다. 매, 뱀, 족제비, 오리 등은 개구리를 먹습니다.</li>'
            '<li>생물 카드를 살펴보고 생물의 먹고 먹히는 관계를 조사해 볼까요? — 족제비는 오리를 먹고, 오리는 개구리를 먹습니다. 애벌레는 토끼풀을 먹고, 개구리는 애벌레를 먹습니다. 오리는 개구리를 먹고, 매는 오리를 먹습니다.</li></ul>'
            '<h3>예시 답 (「실험관찰」 25쪽)</h3><p>토끼는 토끼풀을 먹는다. 애벌레는 산수유와 토끼풀을 먹는다. 개구리는 애벌레를 먹는다. 오리는 개구리를 먹는다. 직박구리는 산수유, 애벌레를 먹는다. 족제비는 직박구리, 개구리, 오리, 토끼를 먹는다. 매는 직박구리, 개구리, 족제비를 먹는다. (지도서 213쪽 해설: 매는 직박구리, 개구리, 오리, 족제비를 먹는다.)</p>'
            '<h3>지도 길잡이 (지도서 207·210쪽)</h3><p>생물 사이의 먹이 관계를 알기 어려워하는 경우 생물 카드 뒷면의 정보를 참고하게 하고, 모르는 경우 스마트 기기로 검색해 확인하게 한다. 먹이 관계는 생물의 한살이 단계나 개체의 크기에 따라 달라질 수 있음을 안내한다. 먹이로 하는 생물의 이름을 단순하게 암기하는 활동이 되지 않도록 유의한다.</p>')},
  {'k': 'task', 't': '먹이 관계 모형 만들기 놀이', 'min': 20, 'hd': '옆 친구와 생물 카드로 먹이 관계 모형을 만들어요',
   'ask': '규칙대로 하며 ☑ 표시해요. 화살표는 먹이 → 먹는 생물 쪽(토끼풀 → 토끼)! 다 만들면 찾은 먹이 관계 하나를 붙여요.',
   'list': ['① 토끼풀 카드를 내려놓고, 나머지 카드를 4장씩 나눠 가져요.',
            '② 토끼풀과 먹이 관계인 카드부터 내고 화살표를 놓아요.',
            '③ 번갈아 내요. 생물 카드는 한 번, 화살표는 여러 번 낼 수 있어요.',
            '④ 카드를 다 쓰면 끝! 완성한 모형은 그대로 둬요.'],
   'col': '🕸️ 우리 모형에서 찾은 먹고 먹히는 관계', 'colph': '예: 토끼풀 → 토끼 → 족제비 → 매',
   'note': ('<h3>탐구 활동 시 유의점 (지도서 207쪽)</h3><ul><li>먹이 관계 놀이를 할 때 생물 카드는 한 세트만 사용하도록 안내한다.</li><li>자기 차례가 오면 생물 카드는 한 번, 화살표 카드는 여러 번 낼 수 있다는 것을 안내한다.</li>'
            '<li>소비자는 생산자 없이는 살아갈 수 없으므로 양분을 스스로 만들 수 있는 생산자를 먼저 내려놓고 먹이사슬 만들기를 시작함을 안내한다.</li><li>먹이가 되는 생물 쪽에서 먹는 생물 쪽으로 화살표 표시를 하도록 안내한다. 먹이 관계가 여러 방향으로 연결되도록 안내한다.</li></ul>'
            '<h3>지도 길잡이 (지도서 208·211쪽)</h3><p>먹고 먹히는 관계가 알맞으면 모두 인정한다. 먹고 먹히는 관계에 맞게 카드를 내는지 자기 평가 및 동료 평가를 하게 할 수도 있다. 완성한 모형은 다음 단계 모형 실험에 그대로 씁니다(이 자료). 놀이가 일찍 끝난 짝은 다른 짝의 모형을 살펴보게 하세요.</p>')},
  {'k': 'design', 't': '모형 실험 계획', 'min': 6, 'hd': '한 생물이 사라지면 먹이 관계는 어떻게 될까요? 모형으로 어떻게 알아볼까요?',
   'ask': '모형 실험에서 할 일과 볼 것을 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 무엇을 견주고, 어떻게 할까요? (여러 개 골라요)',
      'items': [
        {'x': '단순한 먹이 관계(토끼풀 → 애벌레 → 개구리 → 매)도 만들어 두 모형 견주기', 'ok': True, 'w': '「실험관찰」 25쪽은 단순한 먹이 관계와 복잡한 먹이 관계 모형을 비교해요. (정리해요 2)'},
        {'x': '두 모형에서 똑같이 개구리 카드를 빼기', 'ok': True, 'w': '두 모형에서 같은 생물이 사라져야 무엇 때문에 결과가 달라지는지 견줄 수 있어요. (「실험관찰」 25쪽)'},
        {'x': '한 모형에서는 개구리, 다른 모형에서는 토끼 카드를 빼기', 'ok': False, 'w': '빼는 생물이 다르면 결과가 달라진 까닭이 모형 때문인지 뺀 생물 때문인지 알 수 없어요.'},
        {'x': '뺀 카드와 이어진 화살표도 함께 치우기', 'ok': True, 'w': '개구리가 사라지면 개구리와 이어진 먹이 관계도 사라져요. (이 자료의 모형 실험 방법)'},
      ]},
     {'q': '② 무엇을 볼까요? (여러 개 골라요)',
      'items': [
        {'x': '매로 들어오는 화살표 수 (매가 먹을 수 있는 생물)', 'ok': True, 'w': '개구리가 사라졌을 때 매가 먹을 것이 남는지 셀 수 있어요. (지도서 208쪽 정리해요 2)'},
        {'x': '생태계가 유지될 수 있을지', 'ok': True, 'w': '한 생물이 사라졌을 때 생태계가 유지될 수 있는지 생각해요. (「실험관찰」 25쪽)'},
        {'x': '카드 그림의 색깔', 'ok': False, 'w': '카드 그림의 색은 먹이 관계와 관계없어요.'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>지도서 근거 (208쪽 정리해요 2)</h3><p>「실험관찰」 25쪽의 단순한 먹이 관계와 복잡한 먹이 관계 모형을 비교해 보고, 개구리가 사라졌을 때 생태계의 변화를 이야기해 볼까요? — 먹이 관계 모형 만들기 활동에서 초반에 만든 모형은 사슬처럼 단순하게, 완성된 모형은 그물처럼 복잡하게 얽혀 있습니다.</p>'
            '<h3>이 자료에서 더한 것</h3><p>교과서는 이야기로 견주지만, 이 버전은 실제로 카드를 빼고 매로 들어오는 화살표를 세는 ‘모형 실험’으로 바꾸었습니다. ‘다른 카드를 빼기’ 오답 카드와 ‘화살표 세기’는 이 자료의 설계입니다. ‘변인 통제’라는 말은 쓰지 않습니다.</p>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 4, 'g': 'web', 'hd': '두 모형에서 개구리가 사라지면 어떻게 될까요?',
   'ask': '표의 칸을 눌러 예상을 골라요. 누를 때마다 바뀌어요. 남은 생물 수는 실험하며 세요. 예상한 까닭도 붙여요.',
   'ph': '복잡한 먹이 관계에서 매는 ~할 것 같아요. 왜냐하면 ~',
   'tip': '우리 모형에서 매가 무엇을 먹는지 먼저 찾아봐요.',
   'note': ('<h3>진행 팁</h3><p>단순한 먹이 관계는 모든 모둠이 같은 4장(토끼풀 → 애벌레 → 개구리 → 매)으로 만듭니다(「실험관찰」 25쪽). 복잡한 먹이 관계는 앞에서 만든 우리 모형을 씁니다. 예상은 채점하지 않습니다.</p>')},
  {'k': 'lab', 't': '개구리 카드 빼 보기', 'routine': '모형으로 실험하기', 'min': 8, 'hd': '두 모형에서 개구리 카드를 빼고, 매로 들어오는 화살표를 세어요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 센 화살표 수를 표에 써요.',
   'list': ['① 토끼풀·애벌레·개구리·매 카드로 단순한 먹이 관계를 따로 만들어요.',
            '② 두 모형에서 매로 들어오는 화살표를 세어요.',
            '③ 두 모형에서 개구리 카드를 빼고, 개구리와 이어진 화살표도 치워요.',
            '④ 매로 들어오는 화살표를 다시 세어요.',
            '⑤ 다 보았으면 개구리 카드와 화살표를 제자리에 놓아요.'],
   'safe': ['카드와 화살표는 선생님 지시에 따라 보관해요.'],
   'table': {'corner': '먹이 관계 모형', 'cols': ['빼기 전 매로 들어오는 화살표', '뺀 뒤 매로 들어오는 화살표'], 'rows': ['단순한 먹이 관계', '복잡한 먹이 관계 (우리 모형)'], 'ph': ['개수', '개수']},
   'note': ('<h3>예상 결과 (지도서 208쪽 · 「실험관찰」 25쪽)</h3><ul><li>단순한 먹이 관계에서는 개구리가 사라지면 매도 먹을 것이 없어 살 수 없고 생태계가 유지되기 어렵습니다. (화살표 1개 → 0개)</li>'
            '<li>복잡한 먹이 관계에서는 개구리가 사라져도 매는 직박구리, 오리, 족제비를 먹고 살 수 있어 생태계가 유지될 수 있습니다. (모든 관계를 그린 모형이면 4개 → 3개, 모둠마다 그린 화살표에 따라 다를 수 있음)</li></ul>'
            '<h3>지도 길잡이 (지도서 208쪽)</h3><p>먹이 관계 모형 만들기 활동을 통해 먹이 관계에 있는 한 생물에 변화가 생기면 다른 생물에게 영향을 줄 수도 있다는 것을 지도한다. 개구리가 사라지면 개구리의 먹이였던 애벌레나 개구리를 먹던 오리·족제비에게도 영향이 간다는 것을 함께 짚어 주세요.</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 5, 'g': 'web', 'hd': '모둠별 모형 실험 결과를 모아 봐요',
   'ask': '모둠 단추를 누르고 실험 결과대로 칸을 누르거나 수를 써요. 다 넣으면 ‘반 전체’를 눌러요.',
   'after': '복잡한 먹이 관계에서 매가 먹을 수 있는 남은 생물 수가 모둠마다 다르다면, 그 까닭은 무엇일까요?',
   'note': ('<h3>예상 결과</h3><p>단순한 먹이 관계: 먹을 것이 없어요 · 0가지 · 유지되기 어려워요 / 복잡한 먹이 관계: 다른 먹이를 먹을 수 있어요 · 2~3가지(직박구리, 족제비, 오리) · 유지될 수 있어요.</p>'
            '<h3>진행 방법</h3><p>남은 생물 수는 모둠이 놓은 화살표에 따라 다릅니다(「실험관찰」 25쪽 예시처럼 매가 직박구리·개구리·족제비를 먹는다고 놓았다면 2가지, 지도서 213쪽 해설처럼 오리까지 놓았다면 3가지). 1가지 이하로 나온 모둠은 다른 모둠 모형을 보며 빠진 화살표를 찾아보게 하세요(동료 평가, 지도서 211쪽). 어느 경우든 단순한 먹이 관계(0가지)보다 많다는 점이 근거입니다.</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 5, 'g': 'web', 'hd': '우리 예상과 반 전체 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸과 ⚠️ 칸의 까닭을 써서 붙여요.',
   'f': ['복잡한 먹이 관계에서도 매가 먹을 것이 없을 거라고 예상했는데, 실험해 보니 ~', '남은 생물 수는 모둠마다 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>발문</h3><ul><li>두 모형에서 똑같이 개구리가 사라졌는데 왜 결과가 달랐을까요?</li><li>먹이 관계가 어떻게 이어져 있을 때 한 생물이 사라져도 다른 생물이 살아갈 수 있나요?</li></ul>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 9, 'g': 'web', 'hd': '먹이 관계가 복잡하면 생태계에 어떤 점이 좋을까요?',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 먹이 관계와 생태계에 대해 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 모형 실험 자료를 보니', 'f2': '그래서', 'ph': '먹이 관계가 복잡하게 얽혀 있으면 ~',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 48~49쪽',
   'book': '사슬처럼 이어진 <b>먹이사슬</b>이 그물처럼 얽힌 것이 <b>먹이그물</b>입니다. 먹이그물이 복잡하면 한 생물이 사라져도 다른 먹이를 먹을 수 있어 생태계가 안정적으로 유지됩니다.',
   'note': ('<h3>교과서 문장 전체 (화면에는 줄여 보여 줌)</h3><p>메뚜기는 풀을 먹고, 개구리는 메뚜기를 먹습니다. 이처럼 생태계에서 생물이 서로 먹고 먹히는 관계가 사슬처럼 연결된 것을 <b>먹이사슬</b>이라고 합니다. 오리는 메뚜기뿐만 아니라 개구리도 먹고, 매나 족제비에게 잡아먹힙니다. 이처럼 여러 개의 먹이사슬이 그물처럼 복잡하게 얽혀 있는 것을 <b>먹이그물</b>이라고 합니다. 먹이그물이 복잡하면 어떤 생물이 사라져도 또 다른 먹이를 먹고 살아갈 수 있어 환경 변화의 영향을 적게 받고 생태계를 안정적으로 유지하는 데 도움이 됩니다.<br>📌 생각이 한눈에: 생물의 먹이 관계가 서로 복잡하게 얽혀 있는 것을 (먹이그물)이라고 합니다.</p>' + '<h3>발문 (지도서 208쪽 전개 2·정리)</h3><ul><li>먹이사슬과 먹이그물은 무엇인지, 차이점은 무엇인지 이야기해 볼까요?</li><li>먹이그물이 복잡할수록 생태계가 안정적으로 유지되는 데 도움이 되는 까닭은 무엇인가요?</li></ul>'
            '<h3>예상 반응 (지도서 208쪽)</h3><ul><li>먹이사슬은 생물의 먹고 먹히는 관계가 한 방향으로 연결되지만, 먹이그물은 여러 방향으로 연결되어 있습니다.</li><li>먹이그물이 복잡하면 한 가지 먹이가 부족하거나 사라지더라도 다른 먹이를 먹고 살아갈 수 있기 때문에 생태계를 안정적으로 유지하는 데 도움이 됩니다.</li></ul>'
            '<h3>지도 길잡이 (지도서 208쪽)</h3><p>생태계에서 나타나는 가장 기본적인 먹이 관계는 먹이사슬이지만, 실제 생태계에서 먹이 관계는 먹이그물로 나타난다는 것을 지도한다. 단순한 먹이 관계 = 먹이사슬, 우리 모형 = 먹이그물로 이어 주세요.</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 5, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '생물의 먹고 먹히는 관계를 먹이사슬로 옳게 나타낸 것은?', 'o': ['오리 → 뱀 → 토끼', '뱀 → 족제비 → 토끼', '토끼풀 → 토끼 → 뱀', '애벌레 → 토끼풀 → 오리', '애벌레 → 매 → 직박구리'], 'a': 2,
      'w': '먹이가 되는 생물에서 먹는 생물 쪽으로 화살표를 이어요. 토끼는 토끼풀을 먹고, 뱀은 토끼를 먹어요. (지도서 209쪽 형성 평가 1)'},
     {'q': '한 생물이 줄어들거나 사라져도 생태계가 안정적으로 유지될 수 있는 먹이 관계는?', 'o': ['단순한 먹이 관계', '복잡한 먹이 관계'], 'a': 1,
      'w': '한 가지 먹이가 부족하거나 사라지더라도 다른 먹이를 먹고 살아갈 수 있기 때문이에요. (지도서 209쪽 형성 평가 2)'},
     {'q': '풀 → 메뚜기 → (   ) → 뱀 에서 빈칸에 알맞은 생물은?', 'o': ['개구리', '나비', '토끼'], 'a': 0,
      'w': '개구리는 메뚜기를 먹고, 뱀에게 먹혀요. (지도서 212~213쪽 수행 평가 1)'},
   ],
   'note': ('<h3>형성 평가 원문 (지도서 209쪽)</h3><p>1. 생물의 먹고 먹히는 관계를 먹이사슬로 옳게 나타낸 것은? [③ 토끼풀 → 토끼 → 뱀] 2. (서술형) 한 생물이 줄어들거나 사라져도 생태계가 안정적으로 유지될 수 있는 먹이 관계를 보기(㉠ 단순한 먹이 관계 ㉡ 복잡한 먹이 관계)에서 고르고, 그렇게 생각한 까닭을 써 봅시다. [㉡, 예: 한 가지 먹이가 부족하거나 사라지더라도 다른 먹이를 먹고 살아갈 수 있기 때문이다.] 상: ㉡과 까닭을 옳게 / 중: 까닭 설명이 부족 / 하: ㉡만</p>'
            '<h3>스스로 평가하기 (「실험관찰」 25쪽)</h3><p>지식·이해: 생태계의 구성 요소들이 서로 관련되어 있음을 설명할 수 있어요. 과정·기능: 다양한 먹이 관계 모형을 만들 수 있어요. 가치·태도: 친구와 협력해서 모형 만들기에 참여했어요.</p>')},
  {'k': 'talk', 't': '생각+', 'min': 8, 'hd': '「과학」 49쪽의 먹이그물에서 직박구리가 사라지면 어떤 일이 생길까요?',
   'ask': '직박구리의 먹이와 직박구리를 먹는 생물을 떠올려 생각을 써서 붙여요. 짝의 모형에서 잘한 점도 붙여요.',
   'points': ['「과학」 49쪽 먹이그물(또는 우리 모형)에서 직박구리와 이어진 화살표를 손가락으로 따라가 봐요.'],
   'cols': ['🐦 직박구리가 사라지면 생기는 일', '👍 짝의 모형에서 잘한 점'],
   'frames': ['직박구리가 사라지면 ~의 수가 ~', '○○는 화살표 방향을 ~하게 잘 놓았어요.'], 'toBoard': True,
   'note': ('<h3>예시 (지도서 208쪽 생각이 한눈에 2)</h3><ul><li>직박구리의 먹이가 되는 애벌레의 수가 늘어날 것 같습니다.</li><li>직박구리를 먹이로 하는 뱀, 매, 족제비는 직박구리 대신 다람쥐, 토끼, 개구리와 같은 다른 동물을 먹이로 할 것 같습니다.</li></ul>'
            '<h3>동료 평가 (지도서 211쪽)</h3><p>다른 학생들이 완성한 먹이 관계 모형을 살펴본 뒤 먹고 먹히는 관계에 따라 옳게 먹이그물 모형이 만들어졌는지 평가하고 의견을 나눌 수 있도록 지도한다. 사용한 생물 카드와 화살표 카드는 선생님 지시에 따라 보관한다.</p>')},
 ],
},
# ===================================================================== 7차시
{
 'file': 'u2-l7.html', 'lessonKey': 'sci42-u2-l7', 'short': '7차시', 'soop': 'O2',
 'title': '🛢️ 인간 활동은 생태계에 어떤 영향을 줄까?',
 'sub': SUB + '7차시(40분: 오늘 30분 + 일주일 뒤 10분) · 「과학」 50~51쪽 · 「실험관찰」 26쪽',
 'goal': '환경오염의 사례와 원인을 조사해 인간 활동이 생태계에 미치는 영향을 설명하고, 오염된 물이 식물에 주는 영향을 실험으로 알아봅시다.',
 'grids': {'seed': SEED_GRID, 'pol': POL_GRID},
 'groups': 6,
 'photos': {'oil': {'svg': OIL, 'name': '기름이 흘러나온 바다'}},
 'notes0': ('<h3>⏰ 이 차시는 두 번에 나누어 합니다</h3><ul>'
   '<li><b>오늘(30분)</b>: 무씨 실험 설계·예상·준비(지도서 218쪽 같은 주제 다른 탐구 “수질오염(합성 세제)이 식물에 미치는 영향 알아보기”) → 환경오염 조사(「과학」 50~51쪽 조사해요) → 자료판 → 근거로 결론 → 개념 확인</li>'
   '<li><b>일주일 동안</b>: 날마다 같은 양의 합성 세제 용액과 물을 탈지면이 축축할 정도로 주고, 싹 튼 무씨를 세어 실험 표에 적습니다(지도서 218쪽).</li>'
   '<li><b>일주일 뒤(10분, 그날 과학 시간 앞부분)</b>: [일주일 뒤] 단계 셋 — 무씨 자료판 → 예상과 결과 비교 → 근거로 결론. 이 파일의 분은 두 번을 더해 40분입니다(1학기 여러 날 실험처럼, 관찰하는 날 그 단계만 다시 열어 넣음). 조사 시간이 모자라면 무씨 실험(지도서의 같은 주제 다른 탐구)을 빼고 지도서 흐름대로 해도 됩니다.</li></ul>'
   '<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>무씨 실험을 아이들이 설계합니다.</b> 다르게 할 것(합성 세제 용액 / 물)과 같게 할 것(액체의 양, 무씨 20개, 일정한 간격, 두는 곳)을 고르고, 오늘 준비해 일주일 동안 직접 셉니다.</li>'
   '<li><b>환경오염 조사는 예상 → 모둠 조사 → 자료판 → 결론</b>입니다. 모둠마다 대기·수질·토양오염 중 하나를 맡아 조사하고, 각 오염이 생물·서식지에 주는 영향과 플라스틱과의 관계를 반 전체로 모읍니다(하나의 사례가 세 오염과 이어질 수 있음, 지도서 216쪽).</li>'
   + flow(['기름 유출 보기 2분', '무씨 실험 설계 3분', '무씨 예상 1분', '무씨 실험 준비 5분', '환경오염 예상 2분', '환경오염 조사하기 9분', '우리 반 자료판 3분', '근거로 결론 3분', '개념 확인 2분', '[일주일 뒤] 무씨 자료판 4분', '예상과 결과 비교 2분', '근거로 결론 4분'], 40, '도입 3분·전개 30분·정리 7분, 215쪽 + 같은 주제 다른 탐구 218쪽') +
   '<li>「과학」 50~51쪽 · 「실험관찰」 26쪽 · 지도서 214~219쪽. 지도서는 7~10차시를 프로젝트 수업으로 이어서 지도할 수 있다고 안내합니다(214쪽).</li></ul>'
   '<h3>학습 목표 (지도서 214쪽)</h3><ul><li>인간의 활동이 생태계에 미치는 영향을 조사할 수 있다.</li><li>대기오염, 수질오염, 토양오염 등의 환경오염 사례와 원인을 설명할 수 있다.</li></ul>'
   '<h3>준비물</h3><ul><li>조사(지도서 214쪽) — 모둠별: 스마트 기기, 환경오염 관련 자료(책·사진·영상)</li>'
   '<li>무씨 실험(지도서 218쪽) — 무씨, 페트리 접시 두 개, 합성 세제 용액, 물, 핀셋, 탈지면, 스포이트 · (이 자료) 이름표, 무씨는 한 접시에 20개씩</li>'
   '<li>준비물 길잡이(218쪽): 합성 세제 용액은 주방 세제, 세탁 세제, 샴푸 등 실제 생활에서 사용하는 세제를 물과 적당히 섞어서 준비한다.</li></ul>'
   '<h3>지도상의 유의점 (지도서 214쪽)</h3><ul><li>환경오염의 종류에 따른 발생 원인과 생태계에 미치는 영향을 알아봄으로써 환경오염의 심각성과 환경오염을 줄여야 하는 까닭을 스스로 깨닫게 한다.</li>'
   '<li>환경오염과 관련된 사진이나 영상 자료 등 다양한 사례를 보여 주도록 한다.</li><li>자료를 조사할 때는 왜곡된 정보가 없는지 살펴보고, 자료의 출처를 밝혀야 함을 안내한다.</li>'
   '<li>7차시~10차시를 프로젝트 수업으로 구성하여 지도할 수 있다.</li>'
   '<li>(이 자료) 지나친 두려움보다 “우리가 줄일 수 있다”로 이어지게, 다음 시간(생태계 보전)을 예고하며 마칩니다.</li></ul>'
   '<h3>차시 평가 (지도서 217쪽)</h3><ul><li>평가 목표: 인간의 활동이 생태계에 미치는 영향을 조사할 수 있다. 평가 방법: 서술·논술 평가</li>'
   '<li>지식·이해 — 상: 인간의 활동이 생태계에 미치는 영향을 예를 들어 설명할 수 있다. / 중: 일부만 설명할 수 있다. / 하: 설명하기 어려워한다.</li>'
   '<li>과정·기능 — 상: 대기오염, 수질오염, 토양오염 중 한 가지를 선택하여 사례를 들어 원인이 되는 인간의 활동과 생태계에 미치는 영향을 조사하여 발표할 수 있다. / 중: 사례 없이 원인과 영향을 조사하여 발표할 수 있다. / 하: 교사의 도움을 받아 조사할 수 있다.</li>'
   '<li>가치·태도 — 상: 궁금증을 가지고 적극적으로 참여했다. / 중: 참여했다. / 하: 흥미를 느끼지 못했다.</li>'
   '<li>피드백: 잘하는 학생은 우리 지역의 사례를 자세히 알아보게 하고, 어려워하는 학생은 「과학」 51쪽 그림과 설명을 다시 살펴보게 한다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['03'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '기름 유출 보기', 'min': 2, 'hd': '바다에 유출된 기름은 생태계에 어떤 영향을 미칠까요?',
   'ask': '그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'oil', 'cap': '그림', 'sub': '기름이 흘러나온 바다'}],
   'f': ['바다 위에 ~이 보여요.', '기름이 퍼지면 바닷속 ~이 ~할 것 같아요.', '바다에 흘러나온 기름은 어떻게 없앨까?'],
   'note': ('<h3>발문 (지도서 215쪽 도입)</h3><p>바다에 유출된 기름은 생태계에 어떤 영향을 미칠까요?</p>'
            '<h3>예상 반응 (지도서 215쪽)</h3><ul><li>바닷물 표면에 기름 막을 만들어 햇빛을 막아 바닷속 식물이 잘 자라지 못하게 됩니다.</li><li>바다에 사는 생물의 서식지가 파괴됩니다.</li><li>바다에 사는 생물이 병에 걸리거나 죽을 수 있습니다.</li></ul>'
            '<h3>지도 길잡이 (지도서 215쪽)</h3><p>기름 유출 사고로 고통받았던 생물을 생각하면서 생태계 보전에 관한 의식을 갖도록 한다. 그림은 교과서 사진 대신 그린 단순한 그림입니다(생물이 다치는 모습은 그리지 않았습니다).</p>')},
  {'k': 'design', 't': '[오늘] 무씨 실험 설계', 'routine': '실험 설계하기', 'min': 3, 'hd': '오염된 물은 식물에 어떤 영향을 줄까요? 무씨로 어떻게 알아볼까요?',
   'ask': '다르게 할 것·같게 할 것과 기록·안전을 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 무엇을 다르게 하고, 무엇을 같게 할까요? (여러 개 골라요)',
      'items': [
        {'x': '한 접시에는 합성 세제 용액, 다른 접시에는 물을 넣기', 'ok': True, 'w': '두 접시에서 다르게 할 것은 넣는 액체뿐이에요. (지도서 218쪽)'},
        {'x': '두 접시에 같은 양을 넣기', 'ok': True, 'w': '한쪽에는 합성 세제 용액을, 다른 한쪽에는 같은 양의 물을 넣어요. (지도서 218쪽)'},
        {'x': '같은 수의 무씨를 일정한 간격으로 놓기', 'ok': True, 'w': '핀셋으로 같은 수의 무씨를 일정한 간격으로 놓아요. 이 자료에서는 20개씩. (지도서 218쪽)'},
        {'x': '두 접시를 함께 그늘지고 따뜻한 곳에 두기', 'ok': True, 'w': '뚜껑을 닫은 뒤 그늘지고 따뜻한 곳에 둬요. (지도서 218쪽)'},
        {'x': '물을 준 접시만 햇빛이 드는 창가에 두기', 'ok': False, 'w': '두는 곳이 다르면 싹 튼 수가 다른 까닭이 세제 때문인지 햇빛 때문인지 알 수 없어요.'},
      ]},
     {'q': '② 어떻게 기록하고, 무엇을 조심할까요? (여러 개 골라요)',
      'items': [
        {'x': '일주일 동안 싹 튼 무씨 수를 세어 기록하기', 'ok': True, 'w': '일주일 동안 싹 튼 무씨의 개수를 세어 기록하고 비교해요. (지도서 218쪽)'},
        {'x': '날마다 같은 양을 탈지면이 축축할 정도로 주기', 'ok': True, 'w': '일주일 동안 같은 양의 합성 세제 용액과 물을 탈지면이 축축할 정도로 각각 줘요. (지도서 218쪽 유의점)'},
        {'x': '합성 세제 용액이 눈이나 입에 들어가지 않게 하고, 만진 뒤 손 씻기', 'ok': None, 'w': '안전을 위해 꼭 지켜요. (이 자료)'},
        {'x': '접시에 이름표 붙이기', 'ok': None, 'w': '좋아요. 두 접시를 헷갈리지 않아요. (이 자료)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>지도서 근거 (218쪽 같은 주제 다른 탐구)</h3><ol><li>페트리 접시 두 개에 탈지면을 깔고 한쪽에는 합성 세제 용액을, 다른 한쪽에는 같은 양의 물을 넣습니다.</li><li>각각의 페트리 접시에 핀셋으로 같은 수의 무씨를 일정한 간격으로 놓고 뚜껑을 닫은 뒤 그늘지고 따뜻한 곳에 둡니다.</li><li>일주일 동안 합성 세제 용액과 물을 각각 주면서 싹 튼 무씨의 개수를 세어 기록합니다.</li></ol>'
            '<p>탐구 활동 시 유의점: 일주일 동안 같은 양의 합성 세제 용액과 물을 탈지면이 축축할 정도로 각각 준다. 싹이 튼 무씨는 화분에 옮겨 심어 키운다. ‘창가’ 오답 카드, 무씨 20개, 안전 카드는 이 자료에서 더한 것입니다(교과서 버전 앱도 20개).</p>')},
  {'k': 'pgrid', 't': '[오늘] 무씨 예상', 'min': 1, 'g': 'seed', 'hd': '일주일 뒤 두 접시의 무씨는 어떻게 될까요?',
   'ask': '표의 칸을 눌러 예상을 골라요. 싹 튼 수는 일주일 뒤에 세요. 예상한 까닭도 붙여요.',
   'ph': '합성 세제 용액을 준 접시는 ~할 것 같아요. 왜냐하면 ~',
   'tip': '예상은 틀려도 괜찮아요. 일주일 뒤 우리 접시로 확인해요.',
   'note': ('<h3>진행 팁</h3><p>예상은 채점하지 않습니다. “세제는 깨끗하게 해 주니까 괜찮을 것 같다”는 생각도 그대로 두었다가 일주일 뒤 결과와 견주게 하세요.</p>')},
  {'k': 'lab', 't': '[오늘] 무씨 실험 준비', 'routine': '실험 준비하기', 'min': 5, 'hd': '오늘은 무씨 접시를 준비해요 → 일주일 동안 세어요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 결과는 오늘 나오지 않아요. 날마다 싹 튼 수를 표에 적어요.',
   'list': ['① 페트리 접시 두 개에 탈지면을 깔아요.',
            '② 한쪽에는 합성 세제 용액, 다른 쪽에는 같은 양의 물을 스포이트로 넣어요.',
            '③ 핀셋으로 무씨를 20개씩 일정한 간격으로 놓아요.',
            '④ 뚜껑을 닫고 이름표를 붙여 그늘지고 따뜻한 곳에 둬요.',
            '⑤ 일주일 동안 같은 양씩 주며 싹 튼 무씨를 세어요.'],
   'safe': ['합성 세제 용액이 눈이나 입에 들어가지 않게 하고, 만진 뒤에는 손을 씻어요.', '핀셋 끝에 찔리지 않게 조심해요.'],
   'table': {'corner': '싹 튼 무씨 수', 'cols': ['물을 준 접시', '합성 세제 용액을 준 접시'], 'rows': ['1일째', '3일째', '5일째', '7일째'], 'ph': ['개', '개']},
   'note': ('<h3>결과·정리 (지도서 218쪽)</h3><p>과정과 결과: 물을 준 페트리 접시에서 무씨가 많이 싹 텄습니다. 정리: 합성 세제는 씨가 싹 트는 것을 방해합니다. 오염된 물에서는 씨가 싹 트기 어렵습니다.</p>'
            '<h3>진행 팁</h3><p>지도서에는 싹 튼 개수 예시 값이 없습니다. 이 단계 표에는 아이들이 센 수를 그대로 적게 하세요. 주말을 끼면 3·5일째 대신 관찰한 날로 적어도 됩니다. 싹이 튼 무씨는 화분에 옮겨 심어 키웁니다(218쪽). 쓰고 남은 합성 세제 용액은 많은 물에 묽혀 버리세요(이 자료).</p>')},
  {'k': 'pgrid', 't': '환경오염 예상', 'min': 2, 'g': 'pol', 'hd': '대기오염, 수질오염, 토양오염은 생물에게 어떤 영향을 줄까요?',
   'ask': '조사하기 전에 표의 칸을 눌러 예상을 골라요. 예상한 까닭도 붙여요.',
   'ph': '대기오염은 플라스틱과 ~ 것 같아요. 왜냐하면 ~',
   'tip': '세 가지 오염을 서로 견주어 생각해 봐요.',
   'note': ('<h3>진행 팁</h3><p>‘플라스틱’ 열에서 “땅이나 바다만 오염시킨다”는 처음 생각이 나올 수 있습니다. 교과서 도우미(「과학」 51쪽): 플라스틱을 무분별하게 태울 때 나오는 해로운 물질(대기), 미세 플라스틱(수질), 썩는 데 오래 걸려 서식지 파괴(토양). 예상은 채점하지 않습니다.</p>')},
  {'k': 'lab', 't': '환경오염 조사하기', 'routine': '모둠별로 조사하기', 'min': 9, 'hd': '우리 모둠이 고른 환경오염의 사례와 원인, 생태계에 미치는 영향을 조사해요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 찾은 것은 표와 「실험관찰」 26쪽에 써요.',
   'list': ['① 모둠별로 대기오염·수질오염·토양오염 중 하나를 골라요.',
            '② 모둠원과 역할을 나누어요.',
            '③ 실제 사례와 원인이 되는 인간 활동, 생태계에 미치는 영향을 조사해요.',
            '④ 찾은 자료의 출처를 함께 적어요.',
            '⑤ 자료판에 넣으며 조사한 것을 짧게 발표해요.'],
   'safe': ['조사한 자료를 사용할 때는 출처를 밝혀요.', '수업과 관련 없는 내용은 검색하지 않아요.'],
   'table': {'corner': '우리 모둠: ○○오염', 'cols': ['조사한 내용'], 'rows': ['환경오염 사례', '원인이 되는 인간 활동', '생태계에 미치는 영향'], 'ph': ['찾은 그대로 써요']},
   'note': ('<h3>예상 반응 (지도서 215쪽 · 「실험관찰」 26쪽)</h3><ul><li>(수질오염) 사례: 강, 호수, 바다에 미세 플라스틱이 많아져 환경이 오염되고 있습니다. 원인: 플라스틱의 과도한 사용. 영향: 플라스틱은 썩는 데 오랜 시간이 걸려 오랫동안 생태계에 남아 많은 생물에게 피해를 줍니다. 미세 플라스틱은 물속 생물이 먹이로 생각하고 먹는 경우가 많고, 먹이사슬을 통해 다른 생물에게도 축적될 수 있습니다.</li>'
            '<li>(대기오염, 「실험관찰」 26쪽 추가 예시) 타이어 공장 화재로 유해 물질이 배출되어 공기가 오염 → 검은 연기·나쁜 냄새, 사람들이 두통·구토 증상, 미세 먼지, 서식지 파괴</li></ul>'
            '<h3>지도 길잡이 (지도서 215·219쪽)</h3><p>특정한 사례를 중심으로 모둠별로 각각 수질오염, 토양오염, 대기오염을 조사하도록 안내한다(6모둠이면 두 모둠씩). 플라스틱의 과도한 사용으로 생기는 세 가지 오염을 조사할 수 있음을 안내한다. 지역 사회의 사례를 우선 조사하고, 강·바다가 없는 지역은 범위를 넓힐 수 있다.</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 3, 'g': 'pol', 'hd': '모둠별 조사 결과를 모아 봐요',
   'ask': '모둠 단추를 누르고, 우리 모둠이 조사한 오염의 줄만 칸을 눌러요. 조사하지 않은 줄은 빈칸으로 둬요. 다 넣으면 ‘반 전체’를 눌러요.',
   'after': '세 가지 오염에서 같은 점은 무엇인가요? 플라스틱은 어떤 오염과 이어졌나요?',
   'note': ('<h3>예상 결과 (지도서 216쪽 · 「과학」 51쪽)</h3><p>세 오염 모두: 생물이 병에 걸리거나 잘 자라지 못하게 해요 · 서식지를 파괴해요 · 플라스틱과 이어져요.</p>'
            '<h3>지도서 216쪽 전개 2</h3><ul><li>대기오염: 동물이 숨쉬기 어려워지거나 병에 걸릴 수 있습니다. 산성비가 내려 식물이 잘 자라지 못합니다.</li><li>수질오염: 물고기가 병에 걸리거나 죽을 수 있습니다. 서식지가 파괴되어 물에 사는 생물이 살기 어려워집니다.</li><li>토양오염: 서식지가 파괴되어 동물이 살아갈 곳을 잃습니다. 지하수가 오염되어 사용하기 어려워집니다.</li></ul>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 3, 'g': 'pol', 'hd': '인간 활동은 생태계에 어떤 영향을 줄까요?',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 인간 활동이 생태계에 주는 영향을 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 조사 자료를 보니', 'f2': '그래서', 'ph': '사람의 활동으로 환경이 오염되면 생태계는 ~',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 50~51쪽',
   'book': '매연, 하수·폐수, 기름 유출, 지나친 농약 사용, 플라스틱의 과도한 사용 등은 <b>환경오염</b>의 원인이 됩니다. 환경이 오염되면 서식지가 파괴되고 생물이 줄어들거나 사라질 수 있습니다.',
   'note': ('<h3>교과서 문장 전체 (화면에는 줄여 보여 줌)</h3><p>자동차나 공장의 매연, 가정의 생활 하수나 공장의 폐수 배출, 기름 유출, 농약의 지나친 사용, 쓰레기 배출, 플라스틱의 과도한 사용 등은 <b>환경오염</b>의 원인이 됩니다. 환경이 오염되면 생물에게 해로운 영향을 미칩니다. 서식지가 파괴되고 생물의 종류와 수가 줄어들고 사라질 수도 있습니다. 따라서 환경오염을 줄이고 생태계 파괴를 막기 위해 다양한 노력을 해야 합니다.<br>📌 생각이 한눈에: 환경오염에는 대기오염, 수질오염, (토양)오염 등이 있습니다.</p>' + '<h3>발문 (지도서 216쪽 정리)</h3><ul><li>환경오염이란 무엇인가요? — 인간의 활동으로 환경이 더러워지거나 훼손되는 현상입니다.</li><li>인간의 활동은 생태계에 어떤 영향을 미칠까요? — 환경이 오염되어 생물이 잘 자라지 못하거나 병에 걸릴 수 있습니다. 서식지가 파괴되어 생물의 종류와 수가 줄어들거나 사라질 수 있습니다.</li></ul>'
            '<h3>생각이 한눈에 2 (지도서 216쪽)</h3><p>일상생활 속에서 환경오염을 일으킬 수 있는 행동: 음식물을 남깁니다. 플라스틱병이나 비닐을 함부로 버립니다. 합성 세제를 많이 사용합니다. 가까운 거리를 자동차로 이동합니다. 일회용품을 많이 사용합니다. — 시간이 되면 말로 나누고 “다음 시간에 줄이는 방법을 찾자”로 이어 주세요.</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 2, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '자동차 매연은 어떤 환경오염의 원인일까요?', 'o': ['대기오염', '수질오염', '토양오염'], 'a': 0, 'w': '자동차 매연은 공기를 오염시켜요. (지도서 217쪽 형성 평가 1)'},
     {'q': '배에서의 기름 유출은 어떤 환경오염의 원인일까요?', 'o': ['대기오염', '수질오염', '토양오염'], 'a': 1, 'w': '기름 유출은 물을 오염시켜요. (지도서 217쪽 형성 평가 1)'},
     {'q': '지나친 농약 사용은 어떤 환경오염의 원인일까요?', 'o': ['대기오염', '수질오염', '토양오염'], 'a': 2, 'w': '지나친 농약 사용은 흙을 오염시켜요. (지도서 217쪽 형성 평가 1)'},
     {'q': '공사할 때 생기는 큰 소음, 밤에 밝게 밝힌 조명도 환경오염일까요?', 'o': ['네, 생활 환경에 나쁜 영향을 주면 환경오염이에요.', '아니요, 환경오염은 대기·수질·토양오염뿐이에요.'], 'a': 0,
      'w': '소음, 조명, 악취, 진동처럼 생활 환경에 나쁜 영향을 미치는 것도 환경오염이에요. (지도서 216쪽 오개념)'},
   ],
   'note': ('<h3>형성 평가 원문 (지도서 217쪽)</h3><p>1. 환경오염을 일으키는 원인에 해당하는 것을 보기에서 골라 각각 기호를 써 봅시다. [대기오염: ㉡ 자동차 매연 / 수질오염: ㉠ 배에서의 기름 유출 / 토양오염: ㉢ 지나친 농약 사용] 2. (서술형) 수질오염이 생태계에 미치는 영향을 한 가지 써 봅시다. [예: 물고기가 병에 걸리거나 죽을 수 있다.]</p>'
            '<h3>함께 평가하기 (「실험관찰」 26쪽)</h3><p>지식·이해: 인간 활동이 생태계에 미치는 영향을 설명했나요? 과정·기능: 환경오염 사례를 구체적으로 조사했나요? 가치·태도: 모둠원과 협력해 조사했나요?</p>')},
  {'k': 'board', 't': '[일주일 뒤] 무씨 자료판', 'min': 4, 'g': 'seed', 'hd': '일주일 동안 기른 무씨 결과를 모둠별로 모아 봐요',
   'ask': '모둠 단추를 누르고 우리 접시 결과대로 칸을 누르고 싹 튼 수를 써요. 다 넣으면 ‘반 전체’를 눌러요.',
   'after': '두 접시에서 싹 튼 무씨 수는 어떻게 달랐나요? 모둠마다 수가 다른 까닭은 무엇일까요?',
   'note': ('<h3>예상 결과 (지도서 218쪽)</h3><p>물을 준 페트리 접시에서 무씨가 많이 싹 텄습니다. 싹 튼 수는 모둠마다 다를 수 있습니다(세제 종류와 농도, 준 양, 온도). 지도서에는 개수 예시 값이 없으니 아이들이 센 수를 그대로 넣습니다.</p>')},
  {'k': 'gcmp', 't': '[일주일 뒤] 예상과 결과 비교', 'min': 2, 'g': 'seed', 'hd': '일주일 전 예상과 반 전체 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸과 ⚠️ 칸의 까닭을 써서 붙여요.',
   'f': ['합성 세제 용액을 준 접시도 ~할 거라고 예상했는데, 결과는 ~', '싹 튼 수는 모둠마다 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>발문</h3><ul><li>두 접시에서 다르게 한 것은 무엇뿐이었나요? 그렇다면 싹 튼 수가 다른 까닭은 무엇일까요?</li></ul>')},
  {'k': 'claim', 't': '[일주일 뒤] 근거로 결론', 'min': 4, 'g': 'seed', 'hd': '오염된 물은 식물에 어떤 영향을 줄까요?',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 합성 세제가 무씨에 준 영향을 써요. 다 쓰면 지도서 정리와 견줘요.',
   'f1': '우리 반 무씨 자료를 보니', 'f2': '그래서', 'ph': '합성 세제가 섞인 물에서는 ~',
   'btn': '지도서 정리와 비교하기', 'bookLabel': '정리 (같은 주제 다른 탐구)', 'src': '지도서 218쪽',
   'book': '합성 세제는 씨가 싹 트는 것을 방해합니다. 오염된 물에서는 씨가 싹 트기 어렵습니다.',
   'note': ('<h3>진행 팁</h3><p>이 결론은 교과서가 아니라 지도서 같은 주제 다른 탐구(218쪽)의 정리입니다. “그러면 우리는 세제를 어떻게 써야 할까?”를 물어 8차시(생태계 보전 노력 — 합성 세제 사용을 줄이고 친환경 세제 쓰기, 지도서 222쪽)로 이어 주세요. 싹이 튼 무씨는 화분에 옮겨 심어 키웁니다.</p>')},
 ],
},
# ===================================================================== 8차시
{
 'file': 'u2-l8.html', 'lessonKey': 'sci42-u2-l8', 'short': '8차시', 'soop': 'O2',
 'title': '🐢 생태계 보전을 위해서 어떻게 해야 할까?',
 'sub': SUB + '8차시 · 「과학」 52~53쪽 · 「실험관찰」 27쪽',
 'goal': '생태계 보전을 위한 다양한 노력을 조사하고, 생태계를 보전하기 위해 우리가 할 수 있는 일을 토의해 봅시다.',
 'grids': {'eff': EFF_GRID},
 'groups': 6,
 'photos': {'mask': {'svg': MASKBIRD, 'name': '다리에 마스크 끈이 감긴 새'}, 'turtle': {'svg': TURTLE, 'name': '바다거북 카드 뉴스'}},
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>바다거북 카드 뉴스로 토의합니다</b>(「과학」 52쪽 토의해요 1~3): 필요한 노력 → 우리가 할 수 있는 일 → 생태계 보전과의 관련.</li>'
   '<li><b>보전 노력을 예상 → 조사 → 자료판</b>으로 나눕니다. 생태통로·물고기 통로·보호 구역·일회용품 줄이기·에너지 절약이 “누가 하는 노력인지, 주로 어떤 생물에게 도움이 되는지” 먼저 예상하고, 조사한 결과를 반 전체로 모읍니다. 그러면 “개인뿐만 아니라 사회와 국가가 함께 노력해야 한다”(지도서 220쪽 유의점)가 자료에서 드러납니다.</li>'
   '<li>‘어떤 생물에게 도움이 될까요?’ 열은 정답이 하나가 아닐 수 있습니다. 모둠마다 다르면 근거를 들어 이야기하게 하세요(이 자료).</li>'
   + flow(['마스크와 새 보기 3분', '바다거북 토의 8분', '예상 3분', '보전 노력 조사하기 8분', '우리 반 자료판 5분', '예상과 결과 비교 3분', '근거로 결론 5분', '개념 확인 3분', '생각+ 2분'], 40, '도입 3분·전개 30분·정리 7분, 221쪽') +
   '<li>「과학」 52~53쪽 · 「실험관찰」 27쪽 · 지도서 220~225쪽</li></ul>'
   '<h3>학습 목표 (지도서 220쪽)</h3><ul><li>생태계 보전을 위해 어떤 노력이 필요한지 조사할 수 있다.</li><li>생태계 보전을 위해 우리가 할 수 있는 일을 토의할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 220쪽)</h3><ul><li>모둠별: 스마트 기기</li><li>준비물 길잡이: 수업 전에 스마트 기기 사용이 가능한지 확인하고 충분히 충전한다. 바다 쓰레기와 바다에 사는 생물에 관한 영상을 준비해 수업에 활용하도록 한다.</li></ul>'
   '<h3>지도상의 유의점 (지도서 220쪽)</h3><ul><li>탐구 활동을 통해 생태계 보전의 필요성과 생태계 보전을 위해 실제로 할 수 있는 일을 충분히 토의할 수 있도록 한다.</li>'
   '<li>생태계 보전을 위해 노력한 다양한 사례를 소개하면서 학생들이 생태계 보전에 관한 인식을 가질 수 있도록 한다.</li>'
   '<li>생태계를 보전하려면 개인뿐만 아니라 사회와 국가가 함께 노력해야 함을 이해하게 한다.</li>'
   '<li>친구들과 협력하여 모둠 활동에 적극적으로 참여하도록 하고, 모둠원의 의견을 존중하며, 토의 결과를 함께 정리하도록 한다.</li></ul>'
   '<h3>차시 평가 (지도서 223쪽)</h3><ul><li>평가 목표: 생태계를 보전하기 위해 우리가 할 수 있는 일을 토의할 수 있다. 평가 방법: 토의·토론 평가, 구술·발표 평가</li>'
   '<li>지식·이해 — 상: 생태계 보전을 위한 다양한 노력을 설명할 수 있다. / 중: 일부만 설명할 수 있다. / 하: 설명하는 것을 어려워한다.</li>'
   '<li>과정·기능 — 상: 보전 노력을 조사하여 발표하고, 바다거북을 살리기 위해 우리가 할 수 있는 일을 구체적으로 이야기할 수 있다. / 중: 조사하고 이야기할 수 있다. / 하: 이야기하는 것을 어려워한다.</li>'
   '<li>가치·태도 — 상: 필요성을 인식하고 모둠원의 의견을 존중하면서 다양한 아이디어와 해결책을 모색했다. / 중: 토의에 참여했다. / 하: 토의에 소극적으로 참여했다.</li>'
   '<li>피드백: 잘하는 학생은 국가적·사회적 노력까지 확장하여 알아보게 하고, 어려워하는 학생은 「과학」 52~53쪽을 살펴보게 한 뒤 참여하게 한다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['03'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '마스크와 새 보기', 'min': 3, 'hd': '마스크를 함부로 버리면 생물에게 어떤 영향을 미칠까요?',
   'ask': '두 그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'mask', 'cap': '그림 ①', 'sub': '다리에 마스크 끈이 감긴 새'}, {'p': 'turtle', 'cap': '그림 ②', 'sub': '카드 뉴스 (「과학」 52쪽 제목)'}],
   'f': ['새의 다리에 ~이 보여요.', '바다거북은 ~ 때문에 힘들 것 같아요.', '버려진 쓰레기는 어떻게 바다까지 갈까?'],
   'note': ('<h3>발문 (지도서 221쪽 도입)</h3><ul><li>새가 힘들어하고 있는 까닭은 무엇일까요?</li><li>마스크를 함부로 버리면 생물에게 어떤 영향을 미칠까요?</li></ul>'
            '<h3>예상 반응 (지도서 221쪽)</h3><ul><li>사람들이 함부로 버린 마스크의 끈이 새의 다리에 감겨 힘들어하고 있습니다.</li><li>마스크 끈이 새의 다리에 감겨 새가 자유롭게 날지 못합니다. 동물이 마스크를 먹이인 줄 알고 먹어 질식하거나 건강을 해칠 수 있습니다.</li></ul>'
            '<h3>지도 길잡이 (지도서 221쪽)</h3><p>함부로 버린 마스크에 의해 고통받는 생물을 생각하면서 생태계 보전에 관한 의식을 갖도록 지도한다. 그림은 교과서 그림 대신 그린 단순한 그림입니다.</p>')},
  {'k': 'talk', 't': '바다거북 토의', 'min': 8, 'hd': '바다거북을 보호하기 위해 우리는 무엇을 할 수 있을까요?',
   'ask': '카드 뉴스(「과학」 52쪽)를 읽고 모둠에서 토의한 뒤, 칸마다 생각을 써서 붙여요.',
   'points': ['카드 뉴스: 우리나라 연안에서 죽은 바다거북 10마리 중 8마리가 플라스틱 쓰레기를 먹은 것으로 나타났어요. (「과학」 52쪽)',
              '함께해요: 친구의 의견을 존중하고, 토의 결과를 함께 정리해요.'],
   'cols': ['🐢 바다거북을 보호하려면 필요한 노력', '🙋 우리가 할 수 있는 일', '🔗 생태계 보전과 어떤 관련이 있을까?'],
   'frames': ['~을 줄여야 해요.', '나는 ~을 할 수 있어요.', '바다거북을 지키면 ~에도 도움이 돼요.'],
   'note': ('<h3>예상 반응 (지도서 221~222쪽 · 「실험관찰」 27쪽)</h3><ul><li>필요한 노력: 플라스틱 제품의 사용을 줄여야 합니다. 쓰레기를 함부로 버리지 않고 버려진 쓰레기를 수거해야 합니다. 강 하구에 쓰레기가 바다로 나가는 것을 막기 위한 시설을 만들어야 합니다.</li>'
            '<li>우리가 할 수 있는 일: 다회용 물병 사용, 비닐봉지·일회용 빨대 사용 줄이기, 물휴지 대신 손수건, 쓰레기 분리배출 철저하게 하기</li>'
            '<li>관련: 바다거북을 보호하면 생태계의 먹이 관계가 유지될 수 있어 생태계가 안정적으로 유지되는 데 도움이 될 수 있습니다. 플라스틱 사용을 줄이면 다른 생물과 생태계를 보전하는 데에도 도움이 됩니다.</li></ul>'
            '<h3>지도 길잡이 (지도서 221쪽)</h3><p>바다 쓰레기로 인해 여러 생물이 어떤 영향을 받고 있는지를 일상생활 속에서 버려지는 쓰레기 문제와 연관 지어 생각해 보도록 한다. 바다 쓰레기 다큐멘터리 영상을 활용할 수 있다. 비치코밍(바닷가 쓰레기를 거두어 모으는 활동) 경험도 나누게 하세요.</p>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 3, 'g': 'eff', 'hd': '이 노력은 누가 할 수 있고, 주로 어떤 생물에게 도움이 될까요?',
   'ask': '표의 칸을 눌러 예상을 골라요. 누를 때마다 바뀌어요. 예상한 까닭도 붙여요.',
   'ph': '생태통로는 ~이 만들 것 같아요. 왜냐하면 ~',
   'tip': '그림을 보고 그 노력을 하려면 무엇이 필요할지 떠올려 봐요.',
   'note': ('<h3>진행 팁</h3><p>‘누가’ 열은 그 일을 하는 데 얼마나 큰 공사나 규칙이 필요한지 생각하게 하세요(지도서 222쪽: 국가가 할 수 있는 노력은 개인이 할 수 없는 큰 규모 위주). 예상은 채점하지 않습니다.</p>')},
  {'k': 'lab', 't': '보전 노력 조사하기', 'routine': '스마트 기기로 조사하기', 'min': 8, 'hd': '생태계 보전을 위한 다양한 노력을 조사해요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 찾은 것은 표와 「실험관찰」 27쪽에 써요.',
   'list': ['① 「과학」 53쪽의 생태계 보전 노력(새의 충돌을 막는 스티커, 물고기 통로, 생태계 보호 구역)을 살펴봐요.',
            '② 스마트 기기로 생태계 보전 노력을 더 찾아봐요.',
            '③ 우리가 할 수 있는 노력과 국가나 사회가 할 수 있는 노력으로 나누어 써요.',
            '④ 믿을 만한 정보인지 확인하고 출처를 적어요.'],
   'safe': ['조사한 내용을 사용할 때는 믿을 만한 정보인지 확인하고 출처를 밝혀요.'],
   'table': {'corner': '누가', 'cols': ['찾은 노력', '도움이 되는 생물'], 'rows': ['우리(개인)가 할 수 있는 노력', '국가나 사회가 할 수 있는 노력'], 'ph': ['찾은 그대로 써요', '생물 이름을 써요']},
   'note': ('<h3>예상 반응 (지도서 222쪽 조사해요)</h3><ul><li>우리가 할 수 있는 노력: 물을 아껴 쓰고 에너지를 절약합니다. 야생 동물 보호를 위한 캠페인을 합니다. 음식을 남기지 않고 쓰레기를 함부로 버리지 않습니다. 가까운 거리는 걷거나 자전거를 이용하고 먼 거리는 대중교통을 이용합니다. 합성 세제 사용을 줄이고 친환경 비누나 세제를 사용합니다.</li>'
            '<li>국가나 사회가 할 수 있는 노력: 동물이 이동할 수 있도록 생태통로를 만듭니다. 국가 간에 오염 물질을 줄이자는 협약을 맺습니다. 생태계 보전이 필요한 곳을 생태계 보호 구역이나 국립 공원으로 정합니다. (「실험관찰」 27쪽 추가 예시) 둑이나 제방 때문에 물고기가 오르내리지 못하는 곳에 통로를 만듭니다.</li></ul>'
            '<h3>보충 자료 (지도서 224쪽)</h3><p>생태통로: 동물이 안전하게 이동하도록 도로 위에 다리를 놓거나 도로 아래로 굴을 파서 만든 길. 새의 충돌을 막는 스티커: 상하 간격 5 cm, 좌우 간격 10 cm 이내로 붙이면 대부분의 새가 그 사이를 통과하려 하지 않는다(기후에너지환경부 가이드라인, 2019).</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 5, 'g': 'eff', 'hd': '모둠별 조사 결과를 모아 봐요',
   'ask': '모둠 단추를 누르고 조사한 결과대로 칸을 눌러요. 다 넣으면 ‘반 전체’를 누르고, 국가·사회와 우리의 노력이 어떻게 다른지 이야기해요.',
   'note': ('<h3>예상 결과 (지도서 222쪽)</h3><p>생태통로·물고기 통로·생태계 보호 구역: 국가·사회 / 일회용품 줄이기·에너지 절약: 우리(개인). 도움이 되는 생물은 생태통로 — 땅에 사는 동물, 물고기 통로 — 물에 사는 생물, 나머지 — 여러 생물이 많겠지만, 모둠마다 다를 수 있습니다.</p>'
            '<h3>진행 방법</h3><p>모둠 대표가 근거(찾은 자료)를 말하며 입력합니다. ‘도움이 되는 생물’이 갈린 칸은 근거를 비교해 “여러 생물에게 이어진다”로 넓혀 주세요.</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 3, 'g': 'eff', 'hd': '우리 예상과 반 전체 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸과 ⚠️ 칸의 까닭을 써서 붙여요.',
   'f': ['~은 우리가 할 수 있다고 예상했는데, 조사해 보니 ~', '~은 모둠마다 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>발문</h3><ul><li>국가나 사회가 하는 노력은 우리가 혼자 할 수 있을까요? 왜 그럴까요?</li><li>우리가 하는 작은 노력은 어떤 생물에게까지 이어질까요?</li></ul>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 5, 'g': 'eff', 'hd': '생태계를 보전하려면 누가 어떤 노력을 해야 할까요?',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 생태계 보전을 위한 노력을 써요. 다 쓰면 교과서 문장과 견줘요.',
   'evs': ['카드 뉴스: 죽은 바다거북 10마리 중 8마리가 플라스틱을 먹었어요.'],
   'f1': '우리 반 조사 자료를 보니', 'f2': '그래서', 'ph': '생태계를 보전하려면 ~',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 53쪽',
   'book': '국가나 사회에서는 생태통로를 만들거나 생태계 보호 구역이나 기간을 정합니다. 우리도 일회용품 사용을 줄이고 에너지를 절약하면 생태계를 보전하는 데 도움을 줄 수 있습니다.',
   'note': ('<h3>교과서 문장 전체 (화면에는 줄여 보여 줌)</h3><p>생태계를 보전하기 위해 국가나 사회에서는 동물이 이동할 수 있도록 생태통로를 만들기도 하고 생태계 보호 구역이나 기간을 정하기도 합니다. 우리도 일회용품 사용을 줄이고 에너지를 절약하는 등의 노력을 하면 환경을 보호하고 생태계를 보전하는 데 도움을 줄 수 있습니다.<br>📌 생각이 한눈에: 일회용품의 사용을 줄이면 (생태계)를 보전하는 데 도움이 됩니다.</p>' + '<h3>발문 (지도서 222쪽 정리)</h3><ul><li>생태계 보전을 위해 할 수 있는 노력에는 어떤 것들이 있나요?</li></ul>'
            '<h3>예상 반응 (지도서 222쪽)</h3><p>우리는 쓰레기 분리배출 철저하게 하기, 일회용품 사용 줄이기, 에너지 절약하기, 대중교통 이용하기 등의 노력을 할 수 있습니다. 국가나 사회에서는 생태계 보호 구역이나 기간 정하기, 생태통로 만들기 등의 노력을 합니다.</p>'
            '<h3>지도 길잡이 (지도서 222쪽)</h3><p>구체적인 방법을 떠올리기 어려워할 때는 여러 가지 예시를 들어 주거나 친구들과 의견을 나누게 할 수 있다. 모둠원의 다양한 의견을 존중하도록 한다(인성).</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 3, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '생태계를 보전하기 위한 노력으로 옳지 않은 것은?', 'o': ['생태통로를 만들어요.', '일회용품을 많이 사용해요.', '생태계 보호 구역을 정해요.', '쓰레기를 함부로 버리지 않아요.', '투명한 유리창에 새의 충돌을 막는 스티커를 붙여요.'], 'a': 1,
      'w': '일회용품을 많이 쓰면 쓰레기가 늘어 생태계에 해로워요. (지도서 223쪽 형성 평가 1)'},
     {'q': '바다거북을 살리기 위해 우리가 할 수 있는 일로 알맞은 것은?', 'o': ['일회용 빨대와 비닐봉지 사용을 줄여요.', '바다거북을 잡아 집에서 길러요.', '플라스틱을 바닷가에 모아 두어요.'], 'a': 0,
      'w': '일회용 빨대·비닐봉지 사용을 줄이는 것은 우리가 할 수 있는 일이에요. (지도서 223쪽 형성 평가 2)'},
   ],
   'note': ('<h3>형성 평가 원문 (지도서 223쪽)</h3><p>1. 생태계를 보전하기 위한 노력으로 옳지 않은 것은? [② 일회용품을 많이 사용한다.] 2. (서술형) 무분별하게 버린 바다 쓰레기 때문에 많은 바다거북이 고통을 받습니다. 바다거북을 살리기 위해 우리가 할 수 있는 일을 써 봅시다. [예: 일회용 빨대의 사용을 줄인다. 비닐봉지의 사용을 줄인다. 등]</p>'
            '<h3>함께 평가하기 (「실험관찰」 27쪽)</h3><p>지식·이해: 바다거북을 살리기 위해 어떤 노력을 할 수 있는지 설명했나요? 과정·기능: 생태계를 보전하기 위한 다양한 노력을 조사했나요? 가치·태도: 토의할 때 친구의 의견을 경청했나요?</p>')},
  {'k': 'talk', 't': '생각+', 'min': 2, 'hd': '생태계 보전을 위해 우리 지역에서는 어떤 노력을 하고 있을까요?',
   'ask': '우리 지역에서 본 노력을 써서 붙여요. 다음 시간에 우리 모둠이 실천할 일의 씨앗이 돼요.',
   'cols': ['🏘️ 우리 지역에서 하는 노력'],
   'frames': ['우리 지역에서는 ~을 해요.'], 'toBoard': True,
   'note': ('<h3>예시 (지도서 222쪽 생각이 한눈에 2)</h3><ul><li>숲에 나무를 심고 자동차가 다니는 도로 옆에 가로수를 심습니다.</li><li>물고기가 알을 낳는 시기에는 일정 기간 물고기를 잡지 못하게 합니다.</li></ul>')},
 ],
},
# ===================================================================== 9~10차시
{
 'file': 'u2-l910.html', 'lessonKey': 'sci42-u2-l910', 'short': '9~10차시', 'soop': 'P',
 'title': '🌱 생태계를 보전하는 우리의 실천',
 'sub': SUB + '9~10차시(80분: 계획 40분 + 실천 기간 뒤 발표 40분) · 「과학」 54~55쪽 · 「실험관찰」 28~29쪽',
 'goal': '생태계 보전을 위해 우리가 할 수 있는 일을 계획하고 실천한 뒤, 실천 결과를 근거로 생태계 보전의 필요성을 이야기해 봅시다.',
 'grids': {'act': ACT_GRID},
 'groups': 6,
 'photos': {'camp': {'svg': CAMPAIGN, 'name': '생태계 보전 캠페인 홍보물'}},
 'notes0': ('<h3>⏰ 이 차시는 두 번에 나누어 합니다</h3><ul>'
   '<li><b>9차시(40분)</b>: 경험 나누기 → 활동 고르는 기준 → 우리 모둠 계획(예상 표 자리에 ‘계획’) → 계획 세우기 → 실천 준비(홍보물·협약·건의 글·점검표 만들기)</li>'
   '<li><b>실천 기간(일주일~한 달)</b>: 모둠별로 계획한 활동을 하고 점검표에 ◎○△를 표시합니다(「과학」 55쪽).</li>'
   '<li><b>10차시(40분)</b>: 발표 자료판(실천 결과) → 근거로 결론 → 칭찬하기 → 더 알아보기 → 예전 생각·지금 생각</li></ul>'
   '<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>활동을 고르는 기준을 아이들이 정합니다</b>(실제로 주변에서 함께 실천할 수 있는가, 메시지가 분명하고 간결한가, 활동 기간, 모두의 역할 — 지도서 226·227·230쪽).</li>'
   '<li><b>계획과 실천 결과를 같은 표에</b> 남깁니다. 실천한 날 수와 점검 결과를 모둠마다 자료판에 넣고, 반 전체에서 어떤 활동을 얼마나 꾸준히 했는지 근거로 결론을 씁니다.</li>'
   '<li>SNS에 홍보물을 올릴 때는 얼굴·이름·학교 이름 같은 개인 정보를 넣지 않도록 합니다(이 자료 안전 약속).</li>'
   + flow(['[9차시] 보전 경험 나누기 5분', '활동 고르기 기준 5분', '우리 모둠 계획 4분', '계획 세우기 8분', '실천 준비 18분', '[10차시] 실천 결과 자료판 14분', '근거로 결론 8분', '칭찬하기 8분', '더 알아보기 4분', '예전 생각·지금 생각 6분'], 80, '도입 5분·계획해요 20분·실천해요 40분·발표해요 15분, 227쪽') +
   '<li>「과학」 54~55쪽 · 「실험관찰」 28~29쪽 · 지도서 226~233쪽. 지도서는 이 차시에 ‘STS 학습 모형’(232~233쪽)을 적용할 수 있다고 안내합니다. 7~10차시를 프로젝트로 묶었다면 「과학」 50~53쪽의 결과물로 프로젝트 평가를 할 수 있습니다(230쪽).</li></ul>'
   '<h3>학습 목표 (지도서 226쪽)</h3><ul><li>생태계 보전을 위해 우리의 노력이 필요함을 알 수 있다.</li><li>생태계 보전을 위해 우리가 할 수 있는 일을 계획하고 실천할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 226쪽)</h3><ul><li>모둠별: 스마트 기기, 모둠별 준비물</li><li>준비물 길잡이: 협약을 만들 때는 도화지, 그림 도구, 이젤 등을 활용할 수 있다. 홍보물을 만들 때 온라인에서 간편하게 그림을 그릴 수 있는 사이트나 애플리케이션을 활용할 수 있다.</li></ul>'
   '<h3>지도상의 유의점 (지도서 226쪽)</h3><ul><li>생태계 보전을 위해서 캠페인을 할 때는 메시지가 분명하고 간결한 주제를 정하도록 지도한다.</li><li>생태계 보전을 위해 건의하는 글을 관공서 누리집 등에 올릴 수 있음을 안내한다.</li>'
   '<li>학생들이 역할을 분담하여 협력적으로 활동할 수 있도록 지도한다.</li><li>생태전환교육과 연계하여 우리가 할 수 있는 일을 학생 스스로 계획하고 실천함으로써 문제 해결력을 기르도록 지도한다.</li></ul>'
   '<h3>차시 평가 (지도서 228쪽)</h3><ul><li>평가 목표: 생태계 보전을 위해 우리가 할 수 있는 일을 계획하고 실천할 수 있다. 평가 방법: 토의·토론 평가, 프로젝트 평가, 자기 평가·동료 평가</li>'
   '<li>지식·이해 — 상: 실천할 수 있는 활동을 설명할 수 있다. / 중: 일부만 설명할 수 있다. / 하: 설명하는 것을 어려워한다.</li>'
   '<li>과정·기능 — 상: 생태계 보전의 중요성을 이해하고 활동을 계획하고 실천할 수 있다. / 중: 계획하고 실천할 수 있다. / 하: 계획하고 실천하는 것을 어려워한다.</li>'
   '<li>가치·태도 — 상: 친구들과 협력하여 세우고 함께 존중하며 실천했다. / 중: 모둠원들과 함께 실천했다. / 하: 실천하기 어려워하고 흥미를 느끼지 못했다.</li>'
   '<li>피드백: 적극적인 학생은 다양한 사례를 검색해 역할을 분담하여 실천하게 하고, 실천을 힘들어하면 활동의 난이도와 빈도를 조정하게 한다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['03'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'talk', 't': '[9차시] 보전 경험 나누기', 'min': 5, 'hd': '생태계를 보전하기 위해 노력했던 경험이 있나요? 생태계 보전은 왜 중요할까요?',
   'ask': '내 경험과 생각을 칸마다 써서 붙여요.',
   'cols': ['🌱 생태계를 보전하려고 해 본 일', '❓ 생태계 보전이 중요한 까닭'],
   'frames': ['나는 ~을 해 본 적이 있어요.', '생태계 보전이 중요한 까닭은 ~'],
   'note': ('<h3>발문·예상 반응 (지도서 227쪽 도입)</h3><ul><li>생태계를 보전하기 위해 노력했던 경험을 이야기해 볼까요? — 머리를 감을 때 샴푸를 적당량만 사용했습니다. 바닷가에 버려진 쓰레기를 줍는 활동에 참여했습니다.</li>'
            '<li>생태계 보전이 중요한 까닭은 무엇일까요? — 사람을 포함한 모든 생물은 환경과 상호 작용하며 살아가기 때문입니다. 사람도 생태계의 일부로, 생태계를 보전하는 것은 사람의 생활 환경을 유지할 수 있게 하기 때문입니다. 생태계가 파괴되면 회복하는 데 많은 시간과 노력이 필요하기 때문입니다.</li></ul>')},
  {'k': 'design', 't': '[9차시] 활동 고르기 기준', 'routine': '계획 기준 정하기', 'min': 5, 'hd': '어떤 활동을, 어떻게 실천할까요?',
   'ask': '활동을 고르는 기준과 모둠 활동 약속을 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 어떤 활동을 고를까요? (여러 개 골라요)',
      'items': [
        {'x': '우리 모둠이 실제로 주변에서 함께 실천할 수 있는 활동', 'ok': True, 'w': '실제로 학생들이 주변에서 함께 실천할 수 있는 활동을 계획해요. (지도서 227·230쪽)'},
        {'x': '메시지가 분명하고 간결한 주제', 'ok': True, 'w': '캠페인을 할 때는 메시지가 분명하고 간결한 주제를 정해요. (지도서 226쪽)'},
        {'x': '활동 내용과 활동 기간을 정한 계획', 'ok': True, 'w': '활동 내용과 활동 기간을 계획해요. (「과학」 54쪽 계획해요 3)'},
        {'x': '우리가 할 수 없을 만큼 큰 공사 계획', 'ok': False, 'w': '생태통로 공사처럼 큰 일은 국가나 사회의 노력이에요. 우리는 건의하는 글로 도울 수 있어요. (지도서 222·227쪽)'},
      ]},
     {'q': '② 모둠에서 어떻게 할까요? (여러 개 골라요)',
      'items': [
        {'x': '모둠원 모두 역할 나누기', 'ok': True, 'w': '모둠 구성원이 모두 참여할 수 있도록 역할을 나누어요. (지도서 226·231쪽)'},
        {'x': '친구의 의견을 잘 듣고 궁금한 것은 질문하기', 'ok': True, 'w': '친구의 의견을 잘 듣고, 궁금한 내용이 있으면 질문해요. (「과학」 54쪽 함께해요)'},
        {'x': '점검표로 실천을 꾸준히 확인하기', 'ok': True, 'w': '생태계 보전을 위한 우리 모둠 실천 점검표로 꾸준히 확인해요. (「과학」 55쪽)'},
        {'x': '홍보물에 얼굴·이름·학교 이름 넣지 않기', 'ok': None, 'w': '사회 관계망 서비스에 올릴 때 개인 정보를 지켜요. (이 자료 안전 약속)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>교과서 예시 (「과학」 54~55쪽, 지도서 227~228쪽)</h3><ul><li>생태계 보전을 위해 건의하는 글쓰기 — 학교 주변 투명 방음벽에 새의 충돌을 막는 스티커를 붙여 달라고 관공서 누리집에 건의</li><li>생태계 보전을 위한 우리 모둠 협약을 만들어 함께 실천하기 — 실천 점검표(◎ 매우 잘함, ○ 잘함, △ 보통)</li><li>멸종 위기에 놓인 야생 동물 보호를 위한 캠페인 하기 — 홍보물을 만들어 사회 관계망 서비스에 올리기</li></ul>'
            '<h3>지도 길잡이 (지도서 227쪽)</h3><p>모둠원과 이야기를 나눈 뒤 어떤 주제로 어떤 활동을 할지 구체적으로 정하도록 지도한다. 다양한 사례를 제시하여 흥미를 높인다. ‘큰 공사 계획’ 오답 카드와 개인 정보 카드는 이 자료에서 더한 것입니다.</p>')},
  {'k': 'pgrid', 't': '[9차시] 우리 모둠 계획', 'routine': '모둠 계획 정하기', 'min': 4, 'g': 'act', 'hd': '우리 모둠은 어떤 활동을 얼마 동안 할까요?',
   'ask': '표의 칸을 눌러 우리 모둠 계획을 골라요. 실천한 날은 실천한 뒤에 세요. 이 활동을 고른 까닭도 붙여요.',
   'ph': '우리 모둠은 ~을 하기로 했어요. 왜냐하면 ~',
   'tip': '모둠원 모두가 실제로 할 수 있는지 먼저 생각해요.',
   'note': ('<h3>진행 팁</h3><p>이 표는 ‘예상’ 대신 ‘계획’입니다. 모둠마다 한 기기에서 고르게 하세요. ‘꾸준히 실천했나요?’ 열은 목표(예: ○ 잘함 이상)로 골라 두게 해도 좋습니다.</p>')},
  {'k': 'task', 't': '[9차시] 계획 세우기', 'min': 8, 'hd': '활동 내용, 기간, 역할을 정해요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 계획은 「실험관찰」 28~29쪽에 쓰고, 아래 칸에 한 줄로 붙여요.',
   'list': ['① 생태계를 보전하기 위해 하고 싶은 활동과 까닭을 말해요.',
            '② 모둠별로 실천할 활동을 한 가지 정해요.',
            '③ 활동 내용과 활동 기간을 정해요.',
            '④ 모둠원마다 역할을 나눠요.'],
   'col': '📝 우리 모둠 계획 (활동 · 기간 · 역할)', 'colph': '예: 음식물 쓰레기 줄이기 포스터 · 한 달 · 문구/구성/색칠/게시',
   'note': ('<h3>예시 (「실험관찰」 28~29쪽, 지도서 230쪽)</h3><ul><li>저는 멸종 위기에 놓인 야생 동물을 보호하기 위한 캠페인 하기를 하고 싶습니다. 왜냐하면 멸종 위기에 놓인 야생 동물을 알리고 사람들과 함께 노력하고 싶기 때문이다.</li>'
            '<li>활동 내용: 음식물 쓰레기를 줄이자는 내용이 들어간 포스터를 만들어 학교 게시판에 붙여 캠페인 하기 / 활동 기간: 10월 한 달 동안 / 역할: 문구 만들기, 포스터 구성하기, 색칠하기, 게시판에 붙이기</li></ul>'
            '<h3>지도 길잡이 (지도서 230쪽)</h3><p>모둠별로 다양한 생태계 보전 활동을 정하도록 지도한다. 모둠원이 실천할 수 있는지를 생각해 본 뒤 정하도록 지도한다.</p>')},
  {'k': 'task', 't': '[9차시] 실천 준비', 'min': 18, 'hd': '실천에 필요한 것을 만들어요',
   'ask': '우리 모둠 활동에 맞는 것을 만들고 한 일에 ☑ 표시해요. 다 만들면 실천 기간에 쓸 점검표도 준비해요.',
   'list': ['① (건의하는 글) 받는 곳 · 문제 · 바라는 점이 드러나게 글을 써요.',
            '② (모둠 협약) 지킬 약속을 짧고 분명하게 정하고 모두 이름을 써요.',
            '③ (캠페인) 분명하고 간결한 문구와 그림으로 홍보물을 만들어요.',
            '④ 실천 점검표(이름 × 날짜, ◎ ○ △)를 만들어요.',
            '⑤ 실천 기간과 발표 날짜를 모둠원과 다시 확인해요.'],
   'tip': '홍보물이나 글을 온라인에 올릴 때는 얼굴·이름·학교 이름을 넣지 않아요.',
   'note': ('<h3>교과서 실천 예시 (「과학」 55쪽, 지도서 228쪽)</h3><ul><li>한 달 동안 일회용품 사용을 줄이도록 노력하겠습니다.</li><li>한 달 동안 주말마다 가까운 거리는 걸어 다니거나 자전거를 이용하자는 팻말을 만들어 캠페인을 하겠습니다.</li><li>교실에 생태계 보전을 위한 우리 모둠 협약을 게시하고 실천했습니다.</li></ul>'
            '<h3>디지털 소양 (지도서 227쪽)</h3><p>그림을 그릴 수 있는 애플리케이션을 활용하여 홍보물을 꾸밀 수 있다. 캠페인 문구와 디자인을 친환경 가방, 텀블러, 티셔츠 등에 합성해 캠페인 물건을 디자인해 볼 수도 있다. 보충 자료(229쪽): 플로깅(산책·달리기를 하며 쓰레기 줍기)도 실천 활동이 될 수 있습니다(다회용 장갑·집게를 쓰고, 주운 쓰레기는 분리해 버림).</p>')},
  {'k': 'board', 't': '[10차시] 실천 결과 자료판', 'min': 14, 'g': 'act', 'hd': '모둠별로 실천한 내용과 느낀 점을 발표하고, 결과를 모아요',
   'ask': '발표한 모둠 단추를 누르고 실천 결과대로 칸을 누르거나 날 수를 써요. 모든 모둠이 발표하면 ‘반 전체’를 눌러요.',
   'after': '우리 반은 어떤 활동을 했고, 얼마나 꾸준히 실천했나요? 실천하기 어려웠던 점은 무엇이었나요?',
   'note': ('<h3>진행 방법 (「과학」 55쪽 발표해요)</h3><p>모둠마다 실천한 내용과 느낀 점을 발표하고(2분 안팎), 교사가 그 모둠 단추를 눌러 결과를 넣습니다. 실천 점검표를 근거로 ‘꾸준히 실천했나요?’를 고르게 하세요.</p>'
            '<h3>예상 반응 (지도서 228쪽)</h3><p>멸종 위기에 놓인 야생 동물을 보호하자는 내용이 담긴 홍보물을 만들어 사회 관계망 서비스에서 캠페인을 했습니다. 사람들에게 멸종 위기에 놓인 야생 동물의 심각성을 알릴 수 있어서 뿌듯했습니다. 학생들이 활동하면서 주변에 어떤 변화가 있었는지를 이야기 나누도록 한다(233쪽).</p>')},
  {'k': 'claim', 't': '[10차시] 근거로 결론', 'min': 8, 'g': 'act', 'hd': '우리의 실천은 생태계 보전과 어떤 관계가 있을까요?',
   'evTitle': '실천 결과 자료판에서 찾은 근거',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 생태계 보전과 우리의 실천을 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 실천 결과를 보니', 'f2': '그래서', 'ph': '생태계를 보전하려면 우리가 ~',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 54~55쪽',
   'book': '사람을 포함한 모든 생물은 생태계의 일부이고, 우리의 태도와 생활방식은 생태계에 영향을 줍니다. 생태계를 보전하기 위해서는 많은 사람의 노력이 필요합니다.',
   'note': ('<h3>교과서 문장 전체 (화면에는 줄여 보여 줌)</h3><p>사람을 포함한 모든 생물은 생태계의 일부이고, 우리의 태도와 생활방식은 생태계에 영향을 줍니다. 생태계를 보전하기 위해서는 많은 사람의 노력이 필요합니다.<br>🌱 환경 지킴이: 생태계를 보전하기 위한 실천을 꾸준히 해요.</p>' + '<h3>적용하기 (지도서 233쪽)</h3><p>생태계를 보전하기 위해 우리가 할 수 있는 활동에는 어떤 것이 있을까요? — 일회용품의 사용을 줄이기 위해 노력할 수 있습니다. 생태계의 중요성을 알리는 캠페인을 할 수 있습니다.</p>'
            '<h3>진행 팁</h3><p>이 차시는 형성 평가 문항이 없어(토의·토론, 프로젝트, 자기·동료 평가, 228쪽) 교과서 문장으로 정리합니다. 실천을 꾸준히 이어 가도록 지도한다(인성, 228쪽).</p>')},
  {'k': 'talk', 't': '[10차시] 칭찬하기', 'min': 8, 'hd': '다른 모둠의 실천을 칭찬하고, 실천하며 느낀 점을 나눠요',
   'ask': '다른 모둠이 잘한 점과 내가 느낀 점을 써서 붙여요.',
   'cols': ['👏 다른 모둠이 잘한 점', '💭 실천하며 느낀 점'],
   'frames': ['○모둠은 ~을 꾸준히 잘했어요.', '직접 실천해 보니 ~'],
   'note': ('<h3>예상 반응 (지도서 228·233쪽)</h3><ul><li>생태계 보전을 위해 세운 계획을 모둠원 대부분이 잘 실천했습니다.</li><li>멸종 위기에 놓인 야생 동물이 생각보다 많아서 놀랐습니다. 생태계 보전을 위한 우리 모둠 협약을 모두 지켜서 뿌듯했습니다.</li></ul>'
            '<h3>함께 평가하기 (「실험관찰」 29쪽)</h3><p>지식·이해: 생태계 보전을 위해 우리가 할 수 있는 일을 설명했나요? 과정·기능: 계획했나요? 가치·태도: 실천하려고 노력했나요? / 협동 학습 역량(231쪽): 의사소통 — 모둠원과 원만하게 의견을 모음, 협업 — 맡은 역할에 책임을 다함, 비판적 사고 — 다른 모둠의 잘한 점을 찾아 칭찬함</p>')},
  {'k': 'cards', 't': '[10차시] 더 알아보기', 'routine': '자료 살펴보기', 'min': 4, 'hd': '생태계를 지키려고 노력한 사람과 지켜야 할 생물을 알아봐요',
   'ask': '자료를 읽고 아래 질문에 답해 봐요.',
   'cards': [
     {'e': ico(G_BEAR), 't': '멸종 위기 야생 생물', 'd': '멸종 위기에 처했거나 가까운 장래에 멸종 위기에 처할 생물이에요. 반달가슴곰, 저어새, 광릉요강꽃, 산양 등이 있어요.', 's': '지도서 229쪽 보충 자료'},
     {'e': ico(G_BOOK), 't': '레이첼 카슨 (1907~1964)', 'd': '1962년에 펴낸 『침묵의 봄』에서 살충제를 함부로 쓰면 생태계가 파괴된다는 것을 알렸어요.', 's': '지도서 229쪽 과학자 이야기'},
   ],
   'qs': ['어떤 생물이 멸종하면 먹이 관계는 어떻게 될까요? (5~6차시 모형 실험을 떠올려요)'],
   'note': ('<h3>보충 자료 (지도서 229쪽)</h3><p>멸종 위기 야생 생물로 지정되면 불법 포획, 채취, 유통 및 보관 등의 행위가 엄격하게 금지된다. 만약 어떤 생물이 멸종하면 생태계에서 먹이사슬이 끊어지게 되고 생태계가 파괴되어 결국 다른 생물에게도 영향을 주게 된다. 레이첼 카슨은 살충제 DDT의 무분별한 사용으로 자연환경이 파괴되는 모습을 공개했고, 환경 운동의 시발점이 되었다. 그림은 이 자료에서 그린 단순한 그림입니다(인물 그림 아님).</p>')},
  {'k': 'iuti', 't': '[10차시] 예전 생각-지금 생각', 'min': 6, 'hd': '생태계 보전에 대한 내 생각은 어떻게 달라졌나요?',
   'ask': '단원을 시작할 때의 생각과 지금 생각을 써서 붙여요.',
   'f': ['처음에 나는 생태계 보전은 ~라고 생각했어요.', '지금은 ~라고 생각해요.'],
   'note': ('<h3>진행 팁</h3><p>3차시(생태계) → 5~6차시(먹이그물) → 7~8차시(환경오염·보전 노력) → 실천을 떠올리며 쓰게 하세요. 다음 차시(창의가 팡팡)는 우리 주변 생태계의 생물 찾기입니다(지도서 233쪽 차시 예고).</p>')},
 ],
},
# ===================================================================== 11차시 창의가 팡팡
{
 'file': 'u2-l11.html', 'lessonKey': 'sci42-u2-l11', 'short': '11차시', 'soop': 'P',
 'title': '🔎 우리 주변 생태계에는 어떤 생물이 살고 있을까?',
 'sub': SUB + '11차시 · 창의가 팡팡 · 「과학」 56~57쪽 · 「실험관찰」 30~31쪽',
 'goal': '우리 주변 생태계에 살고 있는 생물을 찾아보고, 특징을 조사하여 소개해 봅시다.',
 'grids': {'find': FIND_GRID},
 'groups': 6,
 'photos': {'app': {'svg': APPMAP, 'name': '생물 기록 애플리케이션 지도'}},
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>찾는 방법과 지역·생물을 모둠이 정합니다</b>(「과학」 56쪽 계획하기). 직접 관찰·흔적·다른 사람의 기록(생물 기록 애플리케이션) 중에서 고르고, 4차시에서 배운 생산자·소비자·분해자를 모두 찾아볼지 예상합니다.</li>'
   '<li><b>찾은 생물을 모둠마다 자료판에 모읍니다.</b> 생산자·소비자·분해자를 찾았는지, 몇 가지를 찾았는지 모으면 “우리 동네에도 여러 생물이 함께 산다”와 “분해자는 기록이 적다(찾기 어렵다)” 같은 발견을 근거로 이야기할 수 있습니다.</li>'
   '<li>학교 화단처럼 가까운 곳은 직접 관찰해도 좋습니다(지도서 235쪽 ‘직접 관찰해서 알 수 있습니다’). 이때는 긴 옷을 입고, 생물은 잡거나 꺾지 않습니다.</li>'
   + flow(['생물 기록 보기 3분', '찾기 계획 5분', '예상 2분', '생물 찾고 조사하기 16분', '우리 반 자료판 5분', '예상과 결과 비교 2분', '근거로 결론 4분', '소개와 보호 다짐 3분'], 40, '도입 5분·계획하기 5분·해 보기 20분·나누기 10분, 235쪽') +
   '<li>「과학」 56~57쪽 · 「실험관찰」 30~31쪽 · 지도서 234~239쪽</li></ul>'
   '<h3>학습 목표 (지도서 234쪽)</h3><ul><li>우리 주변 생태계에 살고 있는 생물을 찾아보고 특징을 조사하여 소개할 수 있다.</li></ul>'
   '<h3>차시 구성 의도 (지도서 234쪽)</h3><ul><li>우리 주변에 어떤 생물이 살고 있는지 찾아보고 조사하는 활동으로, 우리 주변에 살고 있는 생물을 간접적으로 확인하면서 생태계에 관심을 갖고 생태계 보전 의식으로 발전시킬 수 있도록 한다. 생태 소양, 디지털 소양을 기를 수 있도록 한다.</li></ul>'
   '<h3>준비물 (지도서 234쪽)</h3><ul><li>모둠별: 스마트 기기</li><li>준비물 길잡이: 수업 전에 ‘생물 탐사’, ‘생물다양성’을 검색하여 주변에 사는 생물을 기록하는 애플리케이션을 미리 내려받아 설치해 두거나 누리집을 찾아 놓는다.</li>'
   '<li>안전: 야외에서 생물을 찾을 때 벌레에 물리거나 가시 등에 긁히지 않게 긴 옷을 입도록 안내한다.</li></ul>'
   '<h3>지도상의 유의점 (지도서 234쪽)</h3><ul><li>지역을 선택해서 생물을 조사할 수도 있지만 평소에 궁금했던 생물을 검색해 보고 어디에 서식하는지 찾아볼 수도 있다.</li></ul>'
   '<h3>차시 평가 (지도서 236쪽)</h3><ul><li>평가 목표: 우리 주변 생태계에 살고 있는 생물을 찾아보고 특징을 소개할 수 있다. 평가 방법: 관찰 평가, 구술·발표 평가, 자기 평가·동료 평가</li>'
   '<li>지식·이해 — 상: 찾은 다양한 생물의 특징을 설명할 수 있다. / 중: 일부만 설명할 수 있다. / 하: 설명하는 것을 어려워한다.</li>'
   '<li>과정·기능 — 상: 해당 지역에서 촬영된 다양한 생물을 찾아 특징을 조사할 수 있다. / 중: 생물을 한 개만 찾아 조사할 수 있다. / 하: 찾는 것을 어려워한다.</li>'
   '<li>가치·태도 — 상: 협력하여 흥미를 가지고 참여하고 발표했다. / 중: 친구들을 존중했으나 적극적으로 참여하지 않았다. / 하: 협력하기 힘들어하고 소극적으로 참여했다.</li>'
   '<li>피드백: 관심이 높은 학생은 다양한 누리망으로 생물의 아름다움을 느끼게 하고, 어려워하는 학생은 애플리케이션 사용법을 확인한 뒤 조사하게 한다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['03'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '생물 기록 보기', 'min': 3, 'hd': '우리 주변에 어떤 생물이 살고 있는지 어떻게 알 수 있을까요?',
   'ask': '그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'app', 'cap': '그림', 'sub': '생물 기록 애플리케이션 지도 (예시로 그린 것)'}],
   'f': ['지도에 ~ 표시가 보여요.', '표시를 누르면 ~을 알 수 있을 것 같아요.', '우리 동네에는 어떤 새가 살까?'],
   'note': ('<h3>발문 (지도서 235쪽 도입)</h3><ul><li>우리 주변에 어떤 생물이 살고 있는지 어떻게 알 수 있을까요?</li><li>직접 관찰하지 않고도 우리 주변에 살고 있는 생물을 알 수 있는 방법이 있을까요?</li></ul>'
            '<h3>예상 반응 (지도서 235~236쪽)</h3><ul><li>직접 관찰해서 알 수 있습니다. 깃털, 발자국, 똥, 알 등 동물의 흔적을 보고 알 수 있습니다.</li><li>다른 사람의 이야기를 듣고, 다른 사람들이 관찰한 기록을 보고, 사회 관계망 서비스에 올린 생물 사진을 보고 알 수 있습니다.</li></ul>'
            '<h3>지도 길잡이 (지도서 236쪽)</h3><p>다른 사람들이 주변에 살고 있는 생물을 관찰하고 기록한 것을 보면서 생물에 관한 관심과 호기심을 확장할 수 있도록 한다. 그림은 실제 애플리케이션 화면이 아니라 예시로 그린 것입니다.</p>')},
  {'k': 'design', 't': '찾기 계획', 'routine': '조사 계획 세우기', 'min': 5, 'hd': '어디에서, 무엇을, 어떻게 찾아볼까요?',
   'ask': '찾는 방법과 계획·약속을 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 우리 주변에 사는 생물을 어떻게 알 수 있을까요? (여러 개 골라요)',
      'items': [
        {'x': '직접 관찰하기', 'ok': True, 'w': '직접 관찰해서 알 수 있어요. (지도서 236쪽)'},
        {'x': '깃털, 발자국, 똥, 알 같은 흔적 보기', 'ok': True, 'w': '동물의 흔적을 보고 알 수 있어요. (지도서 236쪽, 「과학」 57쪽 예시)'},
        {'x': '다른 사람들이 생물 기록 애플리케이션에 남긴 기록 보기', 'ok': True, 'w': '다른 사람들이 관찰한 기록을 보고 알 수 있어요. (「과학」 56쪽 해 보기 1)'},
        {'x': '생물 이름만 듣고 사는 곳 짐작하기', 'ok': False, 'w': '이름만으로는 우리 주변에 정말 사는지 알 수 없어요. 기록이나 관찰로 확인해요.'},
      ]},
     {'q': '② 어떻게 계획하고, 무엇을 지킬까요? (여러 개 골라요)',
      'items': [
        {'x': '모둠별로 찾을 지역 정하기', 'ok': True, 'w': '학교 근처 공원, 동네 뒷산처럼 찾을 지역을 정해요. (「과학」 56쪽 계획하기 1)'},
        {'x': '주로 찾을 생물 정하기', 'ok': True, 'w': '새, 식물처럼 주로 찾을 생물을 정해요. (「과학」 56쪽 계획하기 2)'},
        {'x': '조사한 내용의 출처 밝히기', 'ok': True, 'w': '조사한 내용을 사용할 때는 출처를 밝혀요. (「과학」 57쪽 학습 지킴이)'},
        {'x': '밖에서는 긴 옷을 입고, 생물을 잡거나 꺾지 않기', 'ok': None, 'w': '벌레에 물리거나 가시에 긁히지 않게 하고, 생물을 보호해요(안전). (지도서 234·236쪽)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>발문·예상 반응 (지도서 235쪽 계획하기)</h3><ul><li>모둠별로 어느 지역의 생물을 찾을지 정해 볼까요? — 학교 근처에 있는 공원 / 동네 뒷산</li><li>어떤 생물을 주로 찾을지 이야기해 볼까요? — 새를 주로 / 식물을 주로</li></ul>'
            '<h3>지도 길잡이 (지도서 238쪽)</h3><p>주변 지역을 정해도 되고 평소에 알아보고 싶었던 다른 지역을 정할 수도 있다. ‘이름만 듣고 짐작하기’는 이 자료에서 더한 오답 카드입니다.</p>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 2, 'g': 'find', 'hd': '우리 모둠은 생산자, 소비자, 분해자를 모두 찾을 수 있을까요?',
   'ask': '표의 칸을 눌러 예상을 골라요. 찾은 수는 조사한 뒤에 세요. 예상한 까닭도 붙여요.',
   'ph': '분해자는 ~할 것 같아요. 왜냐하면 ~',
   'tip': '4차시에 배운 생산자·소비자·분해자를 떠올려요.',
   'note': ('<h3>진행 팁</h3><p>4차시 역할 나누기와 이어지는 이 자료의 예상입니다(교과서 창의가 팡팡에는 없음). 분해자(버섯·곰팡이)는 눈에 잘 띄지 않아 기록이 적을 수 있다는 것을 아이들이 스스로 발견하게 하세요. 예상은 채점하지 않습니다.</p>')},
  {'k': 'lab', 't': '생물 찾고 조사하기', 'routine': '찾고 조사하기', 'min': 16, 'hd': '우리 지역에 사는 생물을 찾고, 생김새와 먹이 관계를 조사해요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 찾은 생물은 표와 「실험관찰」 30쪽에 써요.',
   'list': ['① 생물 기록 애플리케이션이나 누리집에서 우리 지역에 기록된 생물을 찾아요.',
            '② (할 수 있으면) 학교 화단에서 직접 관찰하거나 흔적을 찾아요.',
            '③ 찾은 생물의 생김새나 먹이 관계 등의 특징을 조사해요.',
            '④ 생산자·소비자·분해자 중 무엇인지 표시해요.',
            '⑤ 조사한 내용의 출처를 적어요.'],
   'safe': ['밖에서는 긴 옷을 입고, 생물을 함부로 잡거나 꺾지 않아요.', '조사한 자료를 쓸 때는 출처를 밝혀요.'],
   'table': {'corner': '찾은 생물', 'cols': ['생물 이름', '생김새·먹이 관계 등 특징', '생산자·소비자·분해자'], 'rows': ['①', '②', '③'], 'ph': ['이름', '찾은 그대로 써요', '역할']},
   'note': ('<h3>예상 반응 (지도서 235쪽 · 「실험관찰」 30쪽)</h3><ul><li>박새: 곤충, 씨앗, 열매 등을 먹습니다. 머리 꼭대기와 목은 검은색이고 뺨은 흰색입니다.</li><li>까치: 곤충, 나무 열매, 씨앗 등을 먹습니다. 등은 푸른빛이 도는 검은색이고, 배는 흰색입니다.</li>'
            '<li>참새: 곤충, 씨앗 등을 먹습니다. 부리가 짧고 단단합니다. 등은 갈색 바탕에 검은색 줄무늬가 있고, 가슴과 배는 흰색입니다.</li><li>(추가 예시) 딱새: 곤충, 씨앗, 열매 등을 먹는다. 날개에 하얀 부분이 있다. / 까마귀: 몸 전체와 부리가 검은색이다.</li></ul>'
            '<h3>지도 길잡이 (지도서 235·238쪽)</h3><p>찾은 생물을 모둠원과 협력하여 조사하도록 한다. 국가생물종지식정보시스템에서도 생물을 검색할 수 있다. 애플리케이션 등에서 찾은 생물은 국립생물자원관 누리집에서 확인할 수 있음을 안내한다. 커뮤니티 매핑(참여형 지도 제작)으로 생물을 기록·공유할 기회를 준다(237쪽 보충).</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 5, 'g': 'find', 'hd': '모둠별로 찾은 생물을 모아 봐요',
   'ask': '모둠 단추를 누르고 찾은 결과대로 칸을 누르고 가짓수를 써요. 다 넣으면 ‘반 전체’를 눌러요.',
   'after': '우리 반이 찾은 생물을 모두 더하면 몇 가지인가요? 가장 적게 찾은 것은 무엇이고, 왜 그럴까요?',
   'note': ('<h3>진행 방법</h3><p>모둠마다 찾은 생물을 한 가지씩 소개하며 입력합니다. 찾은 생물 열은 반 전체에서 모두 더한 값도 보입니다(같은 생물을 여러 모둠이 찾았을 수 있음을 함께 말해 주세요).</p>'
            '<h3>예시 (「실험관찰」 31쪽)</h3><p>1모둠 산: 고라니, 멧돼지, 파파리반딧불이 / 2모둠 공원: 자작나무, 수양버들, 쥐똥나무 / 3모둠 공원: 고라니, 딱새, 물총새, 흰뺨검둥오리</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 2, 'g': 'find', 'hd': '우리 예상과 반 전체 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸과 ⚠️ 칸의 까닭을 써서 붙여요.',
   'f': ['분해자를 찾을 수 있을 거라고 예상했는데, 결과는 ~', '~은 모둠마다 달랐어요. 찾은 지역이 ~ 때문인 것 같아요.'],
   'note': ('<h3>발문</h3><ul><li>찾은 지역에 따라 생물이 어떻게 달랐나요?</li><li>기록이 적은 생물은 정말 적게 사는 것일까요, 사람들이 덜 기록한 것일까요?</li></ul>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 4, 'g': 'find', 'hd': '우리 주변 생태계에 대해 무엇을 알게 되었나요?',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 우리 주변 생태계와 생물 기록의 쓸모를 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반이 찾은 자료를 보니', 'f2': '그래서', 'ph': '우리 주변 생태계에도 ~',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 56쪽',
   'book': '생물의 종류와 특징을 조사해서 기록해 두는 것은 생물을 보호하는 데 도움이 됩니다.',
   'note': ('<h3>교과서 문장 전체 (화면에는 줄여 보여 줌)</h3><p>생물의 종류와 특징을 조사해서 기록해 두는 것은 생물을 보호하는 데 도움이 됩니다. (「과학」 56쪽)<br>생태계를 구성하는 생물 요소는 생태계에서 하는 역할에 따라 생산자, 소비자, 분해자로 분류할 수 있습니다. (「과학」 47쪽)</p>' + '<h3>진행 팁</h3><p>창의가 팡팡에는 형성 평가가 없어(관찰·구술·발표·자기·동료 평가, 236쪽) 교과서 문장으로 정리합니다. 생물에 관한 관심과 호기심이 생태계 보전 의식으로 확장될 수 있도록 지도한다(239쪽).</p>')},
  {'k': 'talk', 't': '소개와 보호 다짐', 'min': 3, 'hd': '친구들이 소개한 생물을 보호하기 위해 나는 어떤 노력을 할 수 있을까요?',
   'ask': '새롭게 알게 된 점과 보호하기 위한 나의 노력을 써서 붙여요.',
   'cols': ['🗣️ 새롭게 알게 된 점', '🛡️ 생물을 보호하기 위한 나의 노력'],
   'frames': ['가까운 곳에 ~이 산다는 것을 알게 되었어요.', '○○를 보호하기 위해 나는 ~'], 'toBoard': True,
   'note': ('<h3>예상 반응 (지도서 236쪽 · 「실험관찰」 31쪽)</h3><ul><li>파파리반딧불이를 보호하기 위해 함부로 잡지 않고 서식지를 훼손하지 않겠습니다.</li><li>자작나무를 보호하기 위해 나뭇가지를 함부로 꺾지 않겠습니다.</li><li>두꺼비가 알을 낳기 위해 도로를 건너 물가로 이동하다가 사고가 나지 않도록 조심하겠습니다.</li></ul>'
            '<h3>함께 평가하기 (「실험관찰」 31쪽)</h3><p>지식·이해: 모둠이 조사한 생물의 특징을 설명했나요? 과정·기능: 애플리케이션 등으로 우리 주변 생태계에 사는 생물을 찾았나요? 가치·태도: 모둠원이 협력해 사용했나요? 활동이 끝난 뒤 야외에서 생물을 발견하면 애플리케이션 등에 관찰 내용을 남겨 봅니다.</p>')},
 ],
},
]
