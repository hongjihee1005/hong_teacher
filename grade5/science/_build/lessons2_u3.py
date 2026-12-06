# 5-2 과학 3단원 「열과 우리 생활」 · 홍지희 선생님 버전 (실험·탐구 중심)
# 지도서: 「과학 5-2」 교사용 지도서 3단원(지도서 248~325쪽). 틀은 5-1 홍지희 버전(lessons_u3.py)·4학년 홍지희 버전과 같습니다.
# 넣은 차시: 2 · 3 · 4 · 5~6(80분) · 7 · 8 · 9 · 10~11 창의가 팡팡(80분)
# 값은 교과서 버전 앱(_build_tb/src2/u3-1~8)·탐구 실험관(_build/explore/g5heat/src/data.js)과 같게(모두 지도서 예시 값):
#   물 30.1·주스 13.5 °C, 화단 흙 20.7·과학실 21.5·복도 계단 19.8 °C(지도서 257~259쪽)
#   원통 45.0→27.5→23.4→20.5→19.6→18.9 / 캔 10.0→14.2→15.7→16.4→17.3→18.0 °C(265~266쪽)
#   검은색 판 그늘 17.5 → 1분 뒤 햇빛 26.7·그늘 17.8 °C, 운동장 바닥 25.1/17.3·계단 26.3/17.7·건물 벽 25.4/17.5 °C(297~299쪽)
# 사진 대신 직접 그린 그림(SVG)을 씁니다. 그림에는 답(올라가요·먼저 변해요·뜨거워져요 등)을 쓰지 않습니다.
# 학생 화면에는 열평형·분자·입자·적외선(빛 이름)·전도율 같은 말을 쓰지 않고, 온도 단위는 °C만 씁니다(지도서 250·261쪽).
# 전도·대류·복사라는 낱말은 그 차시의 결론(교과서 문장) 뒤에만 나옵니다.

TOPIC = {
    'key': 'sci52u3',
    'name': '3단원 열과 우리 생활',
    'bq': '물체의 온도는 어떻게 잴까? 온도가 다른 두 물체가 만나면 어떻게 될까? 열은 고체·액체·기체에서, 그리고 빛에 의해 어떻게 이동할까? 열의 이동을 막아 우리 생활에 어떻게 이용할까?',
}

STD = {
    '01': '[6과07-01] 물체의 따뜻하고 차가운 정도를 온도로 표현함을 알고, 온도계를 이용하여 온도를 측정할 수 있다.',
    '02': '[6과07-02] 온도가 다른 두 물체가 접촉했을 때 두 물체의 온도 변화를 관찰하고 그 원인을 추리할 수 있다.',
    '03': '[6과07-03] 주위에서 열의 이동으로 나타나는 현상을 관찰하여 열의 이동 방식이 다양함을 설명할 수 있다.',
    '04': '[6과07-04] 일상생활에서 단열을 이용하는 사례를 조사하고, 온도를 오랫동안 일정하게 유지할 수 있는 장치를 창의적으로 만들 수 있다.',
}

UNIT_NOTES = ('<h3>단원 지도상의 유의점 (지도서 250쪽, 요약)</h3><ul>'
              '<li>온도가 다른 두 물체가 접촉하는 탐구는 온도 변화를 재는 데 중점을 두고, 온도가 높은 쪽에서 낮은 쪽으로 열이 이동함을 추리하게 한다. ‘열평형’이라는 말은 쓰지 않는다.</li>'
              '<li>전도·대류·복사는 고체·액체·기체에서, 그리고 빛에 의해 열이 이동하는 현상을 관찰하는 데 중점을 둔다.</li>'
              '<li>열의 이동 방식은 글쓰기·그림·역할놀이·장치 만들기 등 여러 활동과 이어서 지도할 수 있다.</li>'
              '<li>뜨거운 물·촛불·가열한 금속을 다룰 때 화상과 화재에 주의한다. 단열 사례 조사는 스마트 기기를 쓰므로 디지털 소양 교육과 이어서 지도한다.</li></ul>'
              '<p>이 자료에서 지킨 것: 온도 단위는 °C만 씁니다(지도서 261쪽). 학생 화면에는 열평형·분자·입자·적외선(빛의 이름)·전도율이라는 말을 쓰지 않습니다. '
              '‘냉기가 이동한다’는 생각은 3차시에서 바로잡습니다. 전도·대류·복사·단열이라는 낱말은 교과서 차례대로 그 차시 결론에서 처음 만납니다(9차시 ‘단열’은 교과서처럼 도입에서). '
              '표·그림의 온도는 지도서 예시 값이고, 실제 측정값은 모둠마다 다를 수 있습니다.</p>')


def flow(items, total, guide):
    return '<li>흐름(' + str(total) + '분): ' + ' → '.join(items) + ' (지도서 수업 흐름: ' + guide + ')</li>'


SUB = '5학년 2학기 과학 3단원 · '


# ===== 그림 (직접 그림, viewBox 200x140) =====
def pic(body, bg='#EAF4FB'):
    return '<svg viewBox="0 0 200 140"><rect width="200" height="140" fill="' + bg + '"/>' + body + '</svg>'


def ico(body, vb='0 0 120 100'):  # 자료 카드용 작은 그림
    return '<svg viewBox="' + vb + '" style="width:min(110px,55%);height:auto" role="img" aria-hidden="true">' + body + '</svg>'


def sico(body):  # 분류 카드 안 작은 그림
    return '<svg viewBox="0 0 120 100" style="width:1.8em;height:1.5em" role="img" aria-hidden="true">' + body + '</svg>'


TABLE = '<rect y="118" width="200" height="22" fill="#D9B68C"/><rect y="114" width="200" height="6" fill="#C29A6A"/>'


def cupw(x, y, water, w=40, h=56):  # 액체가 든 컵
    return ('<path d="M' + str(x) + ' ' + str(y) + ' h' + str(w) + ' l-5 ' + str(h) + ' h-' + str(w - 10) + 'z" fill="#F4F9FC" stroke="#5F8FA0" stroke-width="2.5"/>'
            '<path d="M' + str(x + 2) + ' ' + str(y + 12) + ' h' + str(w - 4) + ' l-4 ' + str(h - 14) + ' h-' + str(w - 12) + 'z" fill="' + water + '"/>')


def probe(x, y, d=40):  # 탐침 온도계 (본체 + 탐침), (x,y)는 본체 왼쪽 위
    return ('<rect x="' + str(x) + '" y="' + str(y) + '" width="22" height="30" rx="4" fill="#F6C84C" stroke="#9A7A1C" stroke-width="2"/>'
            '<rect x="' + str(x + 3) + '" y="' + str(y + 4) + '" width="16" height="9" rx="1.5" fill="#2B3A44"/>'
            '<path d="M' + str(x + 11) + ' ' + str(y + 30) + ' v' + str(d) + '" fill="none" stroke="#8A97A6" stroke-width="2.5" stroke-linecap="round"/>')


# 2차시
PENGFOX = pic('<rect y="112" width="200" height="28" fill="#DDE8F0"/>'
              '<ellipse cx="55" cy="86" rx="24" ry="30" fill="#2B3A44"/><ellipse cx="55" cy="92" rx="15" ry="22" fill="#FFFFFF"/>'
              '<circle cx="48" cy="70" r="3" fill="#FFFFFF"/><circle cx="62" cy="70" r="3" fill="#FFFFFF"/><circle cx="48" cy="70" r="1.5" fill="#222"/><circle cx="62" cy="70" r="1.5" fill="#222"/>'
              '<path d="M50 78 l5 5 l5 -5z" fill="#F2A23A"/><path d="M44 114 h8 M58 114 h8" stroke="#F2A23A" stroke-width="4" stroke-linecap="round"/>'
              '<path d="M128 108 q2 -28 20 -34 q18 6 20 34z" fill="#E7B56A"/><path d="M134 76 l-6 -26 l16 18z M162 76 l6 -26 l-16 18z" fill="#E7B56A" stroke="#B9873A" stroke-width="1.5"/>'
              '<ellipse cx="148" cy="82" rx="16" ry="13" fill="#F2CE8E"/><circle cx="142" cy="80" r="2" fill="#222"/><circle cx="154" cy="80" r="2" fill="#222"/><circle cx="148" cy="88" r="2.5" fill="#3A2A1A"/>'
              '<rect x="12" y="12" width="78" height="28" rx="12" fill="#FFFFFF" stroke="#7BA7C9" stroke-width="2"/><path d="M44 40 l6 10 l4 -10" fill="#FFFFFF" stroke="#7BA7C9" stroke-width="2"/>'
              '<text x="51" y="31" font-size="12" text-anchor="middle" fill="#2F5E80">시원해!</text>'
              '<rect x="110" y="12" width="78" height="28" rx="12" fill="#FFFFFF" stroke="#D89A5A" stroke-width="2"/><path d="M144 40 l4 10 l6 -10" fill="#FFFFFF" stroke="#D89A5A" stroke-width="2"/>'
              '<text x="149" y="31" font-size="12" text-anchor="middle" fill="#9A5A1A">추워!</text>', '#EEF5FB')
TWOCUPS = pic(TABLE + cupw(40, 56, '#DDEFF9') + cupw(120, 56, '#F7B65C')
              + '<g font-size="12" text-anchor="middle" fill="#3A4652"><text x="60" y="46">컵 ㉮</text><text x="140" y="46">컵 ㉯</text></g>'
              '<path d="M86 30 q8 -14 22 -8 l10 10" stroke="#C99A7A" stroke-width="7" fill="none" stroke-linecap="round"/>', '#FFF8EE')
THERMS = pic(TABLE + probe(20, 30, 50)
             + '<rect x="90" y="14" width="10" height="96" rx="5" fill="#FFFFFF" stroke="#8A97A6" stroke-width="2"/><rect x="93" y="58" width="4" height="46" fill="#E0403B"/><circle cx="95" cy="106" r="7" fill="#E0403B" stroke="#8A97A6" stroke-width="2"/>'
             '<g stroke="#8A97A6" stroke-width="1"><path d="M100 24 h4 M100 34 h4 M100 44 h4 M100 54 h4 M100 64 h4 M100 74 h4 M100 84 h4"/></g>'
             '<path d="M136 52 h44 q6 0 6 6 v8 q0 6 -6 6 h-22 l-6 30 h-14 l4 -30 h-6z" fill="#5E87C9" stroke="#2F4F8A" stroke-width="2"/><rect x="146" y="56" width="22" height="10" rx="2" fill="#2B3A44"/>'
             '<path d="M136 60 l-26 -10" stroke="#E0403B" stroke-width="1.5" stroke-dasharray="3 3"/>'
             '<g font-size="10" text-anchor="middle" fill="#3A4652"><text x="31" y="24">㉠</text><text x="95" y="10">㉡</text><text x="160" y="46">㉢</text></g>', '#EEF5FB')

# 3차시
EGG = pic(TABLE + '<path d="M40 60 h120 v40 q0 14 -14 14 h-92 q-14 0 -14 -14z" fill="#E9EEF2" stroke="#5E6873" stroke-width="3"/>'
          '<path d="M43 70 h114 v30 q0 11 -11 11 h-92 q-11 0 -11 -11z" fill="#CFE8F7"/>'
          '<ellipse cx="100" cy="88" rx="12" ry="15" fill="#FFF7E6" stroke="#C9A878" stroke-width="2"/>'
          '<path d="M70 30 q-6 -10 0 -18 M82 28 q-6 -10 0 -18" stroke="#B9C3CC" stroke-width="2.5" fill="none"/>'
          '<g fill="#FFFFFF" stroke="#9FC6DE" stroke-width="1.5"><rect x="120" y="74" width="10" height="10" rx="2"/><rect x="134" y="82" width="10" height="10" rx="2"/></g>', '#EEF5FB')
BOTTLE = pic('<path d="M70 60 q0 -10 10 -10 h40 q10 0 10 10 v60 h-60z" fill="#F2D3B6"/>'
             '<rect x="86" y="18" width="28" height="88" rx="8" fill="#DDEFF9" stroke="#5F8FA0" stroke-width="2.5"/><rect x="92" y="8" width="16" height="12" rx="2" fill="#2F74E0"/>'
             '<path d="M66 66 q24 -10 68 0 v24 q-34 10 -68 0z" fill="#F2D3B6" stroke="#C99A7A" stroke-width="2"/>'
             '<g stroke="#9FC6DE" stroke-width="2"><path d="M96 32 v8 M104 28 v10 M100 44 v6"/></g>'
             '<rect x="140" y="20" width="44" height="60" rx="4" fill="#F4F9FC" stroke="#8A97A6" stroke-width="2"/><path d="M140 44 h44" stroke="#8A97A6" stroke-width="2"/><rect x="144" y="30" width="4" height="10" fill="#8A97A6"/>', '#FFF4F8')
CANSET = pic(TABLE + '<rect x="56" y="40" width="88" height="76" rx="6" fill="#F4F9FC" stroke="#5F8FA0" stroke-width="2.5"/><rect x="58" y="52" width="84" height="62" rx="5" fill="#F7C9A4"/>'
             '<rect x="82" y="60" width="36" height="54" rx="5" fill="#D7DDE3" stroke="#7E8A96" stroke-width="2"/><rect x="85" y="68" width="30" height="44" rx="3" fill="#BFE0F5"/>'
             '<rect x="52" y="34" width="96" height="8" rx="3" fill="#7E8A96"/>'
             + probe(30, 4, 70).replace('M41 34 v70', 'M41 34 q24 0 26 26 v40').replace('stroke="#8A97A6" stroke-width="2.5"', 'stroke="#3A4652" stroke-width="3.5"') + probe(148, 4, 70).replace('M159 34 v70', 'M159 34 q-50 0 -59 30 v40').replace('stroke="#8A97A6" stroke-width="2.5"', 'stroke="#3A4652" stroke-width="3.5"'), '#EEF5FB')

# 4차시
GRILL = pic(TABLE + '<path d="M30 96 h140" stroke="#5E6873" stroke-width="4"/>'
            '<g stroke="#5E6873" stroke-width="3"><path d="M40 74 h120 M40 84 h120 M50 70 v18 M80 70 v18 M110 70 v18 M140 70 v18"/></g>'
            '<path d="M60 66 q30 -14 70 0 q-6 10 -35 10 q-29 0 -35 -10z" fill="#C96A4A" stroke="#8A3A2A" stroke-width="2"/>'
            '<g fill="#F2A23A"><path d="M60 110 q6 -14 12 0z M90 110 q6 -16 12 0z M120 110 q6 -14 12 0z"/></g>'
            '<text x="150" y="58" font-size="14" fill="#5E6873">?</text>', '#FFF8EE')
PAN = pic(TABLE + '<ellipse cx="80" cy="90" rx="50" ry="12" fill="#3B3B3B"/><ellipse cx="80" cy="86" rx="44" ry="9" fill="#5A5A5A"/>'
          '<path d="M128 86 L186 70" stroke="#3B3B3B" stroke-width="7" stroke-linecap="round"/>'
          '<g fill="#F2A23A"><path d="M60 112 q6 -14 12 0z M80 112 q6 -16 12 0z"/></g>', '#FFF8EE')


def copper_long(stk=True):  # 긴 구리판(붙임딱지 칸 ㉠~㉤) + 촛불
    s = '<rect x="20" y="58" width="160" height="16" rx="2" fill="#D9895A" stroke="#9A5A2E" stroke-width="2"/>'
    if stk:
        s += ''.join('<rect x="' + str(30 + i * 30) + '" y="61" width="22" height="10" fill="#7A3E8F"/>' for i in range(5))
        s += '<g font-size="10" text-anchor="middle" fill="#3A4652">' + ''.join('<text x="' + str(41 + i * 30) + '" y="54">' + c + '</text>' for i, c in enumerate('㉠㉡㉢㉣㉤')) + '</g>'
    s += '<rect x="28" y="98" width="12" height="18" fill="#F4F1E1" stroke="#B9A97A"/><path d="M34 98 q-6 -10 0 -20 q6 10 0 20z" fill="#F2A23A"/>'
    return s


LONGCU = pic(TABLE + copper_long(), '#EEF5FB')
UCU = pic(TABLE + '<path d="M30 30 h120 v80 h-120 v-22 h96 v-36 h-96z" fill="#D9895A" stroke="#9A5A2E" stroke-width="2"/>'
          '<g fill="#7A3E8F"><rect x="36" y="34" width="14" height="10"/><rect x="90" y="34" width="14" height="10"/><rect x="134" y="62" width="10" height="14"/><rect x="90" y="96" width="14" height="10"/><rect x="36" y="96" width="14" height="10"/></g>'
          '<g font-size="10" text-anchor="middle" fill="#3A4652"><text x="43" y="27">㉠</text><text x="97" y="27">㉡</text><text x="164" y="73">㉢</text><text x="97" y="122">㉣</text><text x="43" y="122">㉤</text></g>'
          '<rect x="10" y="44" width="10" height="16" fill="#F4F1E1" stroke="#B9A97A"/><path d="M15 44 q-5 -8 0 -16 q5 8 0 16z" fill="#F2A23A"/>', '#EEF5FB')

# 5~6차시
STEAMER = pic(TABLE + '<rect x="50" y="48" width="100" height="22" rx="4" fill="#E7C98E" stroke="#9A7A4A" stroke-width="2"/><rect x="50" y="72" width="100" height="22" rx="4" fill="#E7C98E" stroke="#9A7A4A" stroke-width="2"/>'
              '<path d="M56 46 q44 -18 88 0" fill="#E7C98E" stroke="#9A7A4A" stroke-width="2"/><rect x="46" y="96" width="108" height="14" rx="4" fill="#9AA3AD" stroke="#5E6873" stroke-width="2"/>'
              '<g fill="#FFF7E6" stroke="#C9A878" stroke-width="1.5"><ellipse cx="80" cy="62" rx="10" ry="6"/><ellipse cx="118" cy="62" rx="10" ry="6"/><ellipse cx="80" cy="86" rx="10" ry="6"/><ellipse cx="118" cy="86" rx="10" ry="6"/></g>'
              '<g fill="#F2A23A"><path d="M80 120 q6 -12 12 0z M108 120 q6 -12 12 0z"/></g>', '#FFF8EE')
KETTLE = pic(TABLE + '<path d="M66 50 h68 l8 62 h-84z" fill="#C9D3DC" stroke="#5E6873" stroke-width="3"/><path d="M134 62 l30 -18" stroke="#5E6873" stroke-width="6" stroke-linecap="round"/>'
             '<path d="M80 50 q20 -24 40 0" fill="none" stroke="#5E6873" stroke-width="5"/>'
             '<g fill="#F2A23A"><path d="M84 124 q6 -12 12 0z M102 124 q6 -12 12 0z"/></g>'
             '<text x="100" y="88" font-size="16" text-anchor="middle" fill="#5E6873">?</text>', '#FFF8EE')
INKBOX = pic(TABLE + '<rect x="30" y="34" width="140" height="60" rx="3" fill="#F4F9FC" stroke="#5F8FA0" stroke-width="2.5"/><rect x="32" y="48" width="136" height="44" fill="#DDEFF9"/>'
             '<ellipse cx="100" cy="90" rx="7" ry="3" fill="#7A3E8F"/>'
             '<rect x="44" y="96" width="22" height="18" fill="#EEF1F3" stroke="#8A97A6" stroke-width="2"/><rect x="134" y="96" width="22" height="18" fill="#EEF1F3" stroke="#8A97A6" stroke-width="2"/>'
             '<path d="M104 116 h-14 v-16 h14z" fill="#F7C9A4" stroke="#C9702E" stroke-width="2"/><path d="M106 108 h30" stroke="#5E6873" stroke-width="2" stroke-dasharray="4 3"/>'
             '<path d="M128 104 l8 4 l-8 4" fill="none" stroke="#5E6873" stroke-width="2"/>', '#EEF5FB')
ACRYL = pic(TABLE + '<rect x="56" y="20" width="88" height="94" rx="4" fill="#F4F9FC" fill-opacity=".6" stroke="#5F8FA0" stroke-width="2.5"/>'
            '<g fill="#5F8FA0"><circle cx="70" cy="28" r="3"/><circle cx="130" cy="28" r="3"/><circle cx="70" cy="108" r="3"/><circle cx="130" cy="108" r="3"/></g>'
            '<path d="M100 22 v4 h-14 v80" stroke="#7A3E8F" stroke-width="5" fill="none"/>'
            '<rect x="94" y="96" width="12" height="18" fill="#F4F1E1" stroke="#B9A97A"/><path d="M100 96 q-5 -9 0 -17 q5 8 0 17z" fill="#F2A23A"/>', '#EEF5FB')

# 7차시
SUNNY = pic('<rect y="96" width="200" height="44" fill="#E8D7A8"/><circle cx="170" cy="26" r="16" fill="#F6C84C"/>'
            '<g stroke="#F6C84C" stroke-width="3"><path d="M170 2 v6 M170 44 v6 M146 26 h6 M188 26 h6 M153 9 l4 4 M183 39 l4 4 M187 9 l-4 4 M157 39 l-4 4"/></g>'
            '<path d="M18 96 v-30 q0 -20 20 -20 q20 0 20 20 v30z" fill="#6FAE5A"/><rect x="34" y="96" width="8" height="20" fill="#8A5A3A"/>'
            '<ellipse cx="40" cy="118" rx="30" ry="6" fill="#B9A97A"/>'
            '<circle cx="110" cy="70" r="8" fill="#F2D3B6"/><path d="M102 80 h16 l4 30 h-24z" fill="#5E87C9"/><path d="M98 110 h24" stroke="#3A4652" stroke-width="3"/>'
            '<path d="M124 92 q8 -2 14 6" stroke="#9FC6DE" stroke-width="2" fill="none"/>', '#EAF6FD')
PANELS = pic('<rect y="100" width="200" height="40" fill="#E8D7A8"/><rect x="0" y="0" width="90" height="140" fill="#9FB7A0" opacity=".5"/>'
             '<circle cx="176" cy="22" r="13" fill="#F6C84C"/>'
             '<rect x="30" y="54" width="34" height="34" fill="#2B2B2B" stroke="#111" stroke-width="2"/><rect x="132" y="54" width="34" height="34" fill="#2B2B2B" stroke="#111" stroke-width="2"/>'
             '<g font-size="11" text-anchor="middle" fill="#3A4652"><text x="47" y="46">㉮</text><text x="149" y="46">㉯</text></g>', '#EAF6FD')

# 8차시
OVEN = pic(TABLE + '<path d="M40 114 v-46 q0 -48 60 -48 q60 0 60 48 v46z" fill="#C9A878" stroke="#8A6A4A" stroke-width="3"/>'
           '<path d="M70 114 v-26 q0 -22 30 -22 q30 0 30 22 v26z" fill="#3A2A1A"/>'
           '<g fill="#F2A23A"><path d="M80 112 q6 -16 12 0z M96 112 q6 -20 12 0z M112 112 q5 -14 10 0z"/></g>'
           '<path d="M84 92 q16 -8 32 0 q-16 8 -32 0z" fill="#B9C3CC" stroke="#5E6873" stroke-width="1.5"/><path d="M116 92 l8 -5 v10z" fill="#B9C3CC" stroke="#5E6873" stroke-width="1.5"/>', '#FFF8EE')

# 9차시
WINDOW = pic('<rect x="30" y="16" width="140" height="100" fill="#FFFFFF" stroke="#7E8A96" stroke-width="4"/><path d="M100 16 v100" stroke="#7E8A96" stroke-width="4"/>'
             '<rect x="34" y="20" width="62" height="92" fill="#DDEFF9"/><rect x="104" y="20" width="62" height="92" fill="#DDEFF9"/>'
             '<g fill="#FFFFFF"><circle cx="50" cy="40" r="2.5"/><circle cx="74" cy="60" r="2.5"/><circle cx="60" cy="86" r="2.5"/><circle cx="126" cy="44" r="2.5"/><circle cx="150" cy="74" r="2.5"/><circle cx="136" cy="96" r="2.5"/></g>'
             '<rect y="116" width="200" height="24" fill="#E7C98E"/>', '#F4ECE0')
FLASK = pic(TABLE + '<rect x="70" y="26" width="40" height="88" rx="10" fill="#5E87C9" stroke="#2F4F8A" stroke-width="2.5"/><rect x="74" y="16" width="32" height="14" rx="4" fill="#2F4F8A"/>'
            '<path d="M130 70 h30 l-4 44 h-22z" fill="#F4F9FC" stroke="#5F8FA0" stroke-width="2"/><path d="M132 82 h26 l-3 30 h-20z" fill="#C9A878"/>'
            '<path d="M140 64 q-4 -8 0 -14 M150 64 q-4 -8 0 -14" stroke="#B9C3CC" stroke-width="2" fill="none"/>'
            '<path d="M24 70 h30 l-4 44 h-22z" fill="#F4F9FC" stroke="#5F8FA0" stroke-width="2"/><path d="M26 82 h26 l-3 30 h-20z" fill="#BFE0F5"/>'
            '<g fill="#FFFFFF" stroke="#9FC6DE"><rect x="30" y="86" width="8" height="8"/><rect x="40" y="94" width="8" height="8"/></g>', '#EEF5FB')

# 10~11차시
GOGUMA = pic(TABLE + '<path d="M40 90 q10 -30 50 -26 q40 4 40 30 q-6 18 -44 16 q-40 -2 -46 -20z" fill="#A4523A" stroke="#6A2A1A" stroke-width="2.5"/>'
             '<path d="M70 82 q20 -10 40 0" stroke="#F6C84C" stroke-width="5" fill="none"/>'
             '<path d="M70 56 q-6 -10 0 -18 M86 52 q-6 -10 0 -18 M102 54 q-6 -10 0 -18" stroke="#B9C3CC" stroke-width="2.5" fill="none"/>'
             '<path d="M150 112 l12 -40 l12 40z" fill="#E7C98E" stroke="#9A7A4A" stroke-width="2"/><circle cx="162" cy="62" r="12" fill="#F7C6DA"/><circle cx="162" cy="48" r="9" fill="#FFF3C4"/>', '#FFF8EE')
BOXDEV = pic(TABLE + '<path d="M40 54 h120 v60 h-120z" fill="#D9B68C" stroke="#9A7A4A" stroke-width="2.5"/><path d="M40 54 l14 -18 h120 l-14 18z" fill="#E7C98E" stroke="#9A7A4A" stroke-width="2"/>'
             '<path d="M160 54 l14 -18 v60 l-14 18z" fill="#C9A06E" stroke="#9A7A4A" stroke-width="2"/>'
             '<g fill="#FFFFFF" stroke="#B9C3CC"><circle cx="60" cy="70" r="6"/><circle cx="74" cy="74" r="6"/><circle cx="66" cy="86" r="6"/><circle cx="128" cy="72" r="6"/><circle cx="142" cy="86" r="6"/></g>'
             '<path d="M84 64 h32 v40 h-32z" fill="#C9D3DC" stroke="#5E6873" stroke-width="2"/>', '#EEF5FB')

# ----- 분류 카드·자료 카드용 작은 그림 (viewBox 120x100) -----
I_SPOON = '<path d="M22 70 h76 v20 q0 6 -6 6 h-64 q-6 0 -6 -6z" fill="#E9EEF2" stroke="#5E6873" stroke-width="3"/><path d="M24 74 h72" stroke="#E7B56A" stroke-width="6"/><path d="M60 72 L96 16" stroke="#8A97A6" stroke-width="5" stroke-linecap="round"/><ellipse cx="54" cy="78" rx="8" ry="4" fill="#8A97A6"/>'
I_IRON = '<path d="M20 70 q10 -36 60 -36 h22 v36z" fill="#5E87C9" stroke="#2F4F8A" stroke-width="3"/><path d="M50 34 q10 -16 40 -12 v12" fill="none" stroke="#2F4F8A" stroke-width="5"/><rect x="10" y="72" width="100" height="10" fill="#F2F2F2" stroke="#B9B9B9" stroke-width="2"/>'
I_KETTLE = '<path d="M34 34 h52 l6 56 h-64z" fill="#C9D3DC" stroke="#5E6873" stroke-width="3"/><path d="M86 46 l22 -14" stroke="#5E6873" stroke-width="5" stroke-linecap="round"/><rect x="26" y="88" width="68" height="8" rx="2" fill="#2B3A44"/><path d="M50 30 q-4 -10 0 -18 M66 30 q-4 -10 0 -18" stroke="#B9C3CC" stroke-width="2.5" fill="none"/>'
I_SUNWIN = '<rect x="8" y="10" width="56" height="70" fill="#DDEFF9" stroke="#7E8A96" stroke-width="3"/><circle cx="36" cy="30" r="10" fill="#F6C84C"/><path d="M64 40 L108 84 M64 60 L100 92" stroke="#F6C84C" stroke-width="4" opacity=".8"/><rect x="70" y="84" width="44" height="10" fill="#E7C98E"/>'
I_ICEPACK = '<path d="M30 60 q30 -20 60 0 v20 q-30 14 -60 0z" fill="#BFE0F5" stroke="#5F8FA0" stroke-width="3"/><g fill="#FFFFFF" stroke="#9FC6DE"><rect x="42" y="62" width="10" height="10"/><rect x="58" y="58" width="10" height="10"/><rect x="72" y="64" width="10" height="10"/></g><path d="M20 88 h80" stroke="#F2D3B6" stroke-width="14" stroke-linecap="round"/>'
I_STEAM = '<rect x="22" y="40" width="76" height="22" rx="4" fill="#E7C98E" stroke="#9A7A4A" stroke-width="2.5"/><rect x="22" y="64" width="76" height="22" rx="4" fill="#E7C98E" stroke="#9A7A4A" stroke-width="2.5"/><path d="M50 36 q-4 -10 0 -18 M70 36 q-4 -10 0 -18" stroke="#B9C3CC" stroke-width="2.5" fill="none"/><rect x="18" y="88" width="84" height="8" rx="2" fill="#9AA3AD"/>'
I_BULB = '<path d="M60 10 q26 0 26 26 q0 14 -12 24 v10 h-28 v-10 q-12 -10 -12 -24 q0 -26 26 -26z" fill="#F6C84C" stroke="#B9873A" stroke-width="3"/><rect x="46" y="70" width="28" height="12" fill="#8A97A6"/><path d="M30 90 h60" stroke="#C96A4A" stroke-width="6" stroke-linecap="round"/>'
I_HEATER = '<rect x="28" y="20" width="64" height="66" rx="8" fill="#C9D3DC" stroke="#5E6873" stroke-width="3"/><g stroke="#E0503B" stroke-width="5"><path d="M38 36 h44 M38 52 h44 M38 68 h44"/></g><rect x="36" y="86" width="48" height="8" fill="#5E6873"/>'
I_AIRCON = '<rect x="10" y="14" width="100" height="30" rx="6" fill="#F4F9FC" stroke="#7E8A96" stroke-width="3"/><path d="M20 36 h80" stroke="#7E8A96" stroke-width="2"/><path d="M30 52 q4 10 0 20 M60 52 q4 10 0 20 M90 52 q4 10 0 20" stroke="#9FC6DE" stroke-width="3" fill="none"/>'
I_POT = '<path d="M20 34 h80 v40 q0 14 -14 14 h-52 q-14 0 -14 -14z" fill="#C9D3DC" stroke="#5E6873" stroke-width="3"/><path d="M12 34 h96" stroke="#5E6873" stroke-width="5" stroke-linecap="round"/><path d="M40 28 q-4 -10 0 -18 M60 28 q-4 -10 0 -18 M80 28 q-4 -10 0 -18" stroke="#B9C3CC" stroke-width="2.5" fill="none"/>'
I_FIRE = '<g fill="#8A5A3A"><rect x="26" y="80" width="68" height="8" rx="3" transform="rotate(-12 60 84)"/><rect x="26" y="80" width="68" height="8" rx="3" transform="rotate(12 60 84)"/></g><path d="M60 80 q-24 -20 -6 -50 q4 16 12 12 q-2 -16 10 -28 q14 30 4 60 q-8 8 -20 6z" fill="#F2A23A" stroke="#D96A1A" stroke-width="2"/>'
I_LUNCH = '<rect x="30" y="22" width="60" height="70" rx="12" fill="#E0503B" stroke="#9A2A1A" stroke-width="3"/><rect x="38" y="30" width="44" height="14" rx="4" fill="#F4F1E1"/><path d="M44 18 q16 -12 32 0" stroke="#5E6873" stroke-width="4" fill="none"/>'
I_DBLWIN = '<rect x="14" y="14" width="92" height="74" fill="#FFFFFF" stroke="#7E8A96" stroke-width="3"/><rect x="20" y="20" width="36" height="62" fill="#DDEFF9" stroke="#7E8A96" stroke-width="2"/><rect x="26" y="24" width="36" height="62" fill="#EAF6FD" fill-opacity=".7" stroke="#7E8A96" stroke-width="2"/><rect x="64" y="20" width="36" height="62" fill="#DDEFF9" stroke="#7E8A96" stroke-width="2"/>'
I_FIREMAN = '<path d="M30 44 q30 -36 60 0z" fill="#F6C84C" stroke="#9A7A1C" stroke-width="3"/><circle cx="60" cy="54" r="12" fill="#F2D3B6"/><path d="M34 96 v-20 q0 -12 26 -12 q26 0 26 12 v20z" fill="#E07A3A" stroke="#9A4A1A" stroke-width="3"/><path d="M34 84 h52" stroke="#F6E27A" stroke-width="4"/>'
I_ICEBOX = '<rect x="18" y="34" width="84" height="56" rx="6" fill="#5E87C9" stroke="#2F4F8A" stroke-width="3"/><rect x="14" y="26" width="92" height="12" rx="4" fill="#FFFFFF" stroke="#2F4F8A" stroke-width="3"/><rect x="48" y="16" width="24" height="10" rx="3" fill="#2F4F8A"/>'
I_WOOD = '<rect x="16" y="40" width="88" height="24" rx="4" fill="#C9A06E" stroke="#8A6A4A" stroke-width="3"/><path d="M24 48 q30 -4 60 4 M28 58 q30 -6 66 2" stroke="#8A6A4A" stroke-width="1.5" fill="none"/>'
I_RUBBER = '<circle cx="60" cy="52" r="34" fill="#3B3B3B" stroke="#111" stroke-width="3"/><circle cx="60" cy="52" r="12" fill="#6A6A6A"/>'
I_SILICON = '<rect x="20" y="20" width="80" height="64" rx="14" fill="#5BBFA8" stroke="#2E8A72" stroke-width="3"/><g fill="#2E8A72"><circle cx="40" cy="40" r="4"/><circle cx="60" cy="40" r="4"/><circle cx="80" cy="40" r="4"/><circle cx="40" cy="64" r="4"/><circle cx="60" cy="64" r="4"/><circle cx="80" cy="64" r="4"/></g>'
I_COPPER = '<rect x="16" y="40" width="88" height="20" rx="2" fill="#D9895A" stroke="#9A5A2E" stroke-width="3"/>'
I_FOAM = '<rect x="18" y="26" width="84" height="52" fill="#FFFFFF" stroke="#B9C3CC" stroke-width="3"/><g fill="#E3E8EC"><circle cx="34" cy="40" r="5"/><circle cx="56" cy="48" r="5"/><circle cx="80" cy="38" r="5"/><circle cx="42" cy="64" r="5"/><circle cx="72" cy="64" r="5"/></g>'
I_STEEL = '<path d="M30 70 L92 22" stroke="#8A97A6" stroke-width="8" stroke-linecap="round"/><ellipse cx="28" cy="72" rx="16" ry="10" fill="#B9C3CC" stroke="#8A97A6" stroke-width="3"/>'

# ===== 표 정의 =====
TEMP_GRID = {
    'corner': '잰 곳',
    'rows': [{'n': '컵 ㉮의 물'}, {'n': '컵 ㉯의 주스'}, {'n': '과학실 공기'}, {'n': '복도 계단'}],
    'cols': [{'n': '어림한 온도', 'opts': ['20 °C보다 낮아요', '20 °C쯤이에요', '20 °C보다 높아요'], 'ev': '온도가'},
             {'n': '잰 온도', 'type': 'num', 'unit': '°C', 'ev': '잰 온도'}],
}

TOUCH_GRID = {
    'corner': '원통 안에 캔을 넣고 5분',
    'rows': [{'n': '원통에 든 따뜻한 물'}, {'n': '캔에 든 차가운 물'}],
    'cols': [{'n': '5분 동안 온도는', 'opts': ['높아져요', '낮아져요', '그대로예요'], 'ev': '5분 동안 온도가'},
             {'n': '처음 온도', 'type': 'num', 'unit': '°C', 'ev': '처음'},
             {'n': '5분 뒤 온도', 'type': 'num', 'unit': '°C', 'ev': '5분 뒤'}],
}

CU_GRID = {
    'corner': '한쪽 끝(㉠)을 가열한 구리판',
    'rows': [{'n': '긴 구리판'}, {'n': 'ㄷ자 모양 구리판'}],
    'cols': [{'n': '붙임딱지 색이 변하는 차례', 'opts': ['㉠에서 먼 쪽으로', '먼 쪽에서 ㉠ 쪽으로', '모두 한꺼번에'], 'ev': '색이'},
             {'n': '다른 쪽 끝 ㉤은', 'opts': ['가장 먼저 변해요', '중간쯤 변해요', '가장 나중에 변해요'], 'ev': '㉤은'}],
}

FLUID_GRID = {
    'corner': '아래에서 데우면',
    'rows': [{'n': '실험 ① 물(잉크로 보기)'}, {'n': '실험 ② 공기(붙임딱지로 보기)'}],
    'cols': [{'n': '데워진 쪽은', 'opts': ['위로 올라가요', '옆으로만 퍼져요', '그 자리에 있어요'], 'ev': '데워진 쪽이'},
             {'n': '위에서 먼저 일어나는 일', 'o': '있어요', 'x': '없어요', 'ev': '위쪽 변화가'}],
}

SUN_GRID = {
    'corner': '검은색 판 두 장',
    'rows': [{'n': '판 ㉮ (햇빛에서 1분)'}, {'n': '판 ㉯ (그늘에서 1분)'}],
    'cols': [{'n': '1분 뒤 온도는', 'opts': ['높아져요', '거의 그대로예요', '낮아져요'], 'ev': '1분 뒤 온도가'},
             {'n': '처음 온도', 'type': 'num', 'unit': '°C', 'ev': '처음'},
             {'n': '1분 뒤 온도', 'type': 'num', 'unit': '°C', 'ev': '1분 뒤'}],
}

SHOW_GRID = {
    'corner': '발표한 방법',
    'rows': [{'n': '과학 글쓰기'}, {'n': '그림 그리기'}, {'n': '역할놀이'}],
    'cols': [{'n': '전도가 드러났나요?', 'o': '드러났어요', 'x': '없었어요', 'ev': '전도'},
             {'n': '대류가 드러났나요?', 'o': '드러났어요', 'x': '없었어요', 'ev': '대류'},
             {'n': '복사가 드러났나요?', 'o': '드러났어요', 'x': '없었어요', 'ev': '복사'}],
}

INS_GRID = {
    'corner': '조사한 사례',
    'rows': [{'n': '보온 도시락·보온병·아이스박스'}, {'n': '이중창'}, {'n': '소방 보호 장비'}, {'n': '그 밖의 사례'}],
    'cols': [{'n': '우리 모둠이 조사했나요?', 'o': '조사했어요', 'x': '안 했어요', 'ev': ''},
             {'n': '찾은 단열 재료', 'type': 'num', 'unit': '가지', 'sum': True, 'ev': '찾은 단열 재료'}],
}

KEEP_GRID = {
    'corner': '30분 뒤 만져 본 고구마',
    'pl': '예상', 'rl': '확인한 결과',
    'rows': [{'n': '장치에 넣은 고구마'}, {'n': '그냥 둔 고구마'}],
    'cols': [{'n': '만져 본 느낌', 'opts': ['따뜻해요', '미지근해요', '차가워요'], 'ev': '만져 보니'},
             {'n': '온도계로 잰 온도', 'type': 'num', 'unit': '°C', 'ev': '잰 온도'}],
}

SAFE_LAB = '실험복·보안경·안전 장갑을 착용해요.'

LESSONS = [
# =====================================================================================
{
 'file': 'u3-l2.html', 'lessonKey': 'sci52-u3-l2', 'short': '2차시', 'soop': 'S',
 'title': '🌡️ 온도계로 물체의 온도를 측정하라!',
 'sub': SUB + '2차시 · 「과학」 62~63쪽 · 「실험관찰」 36~37쪽',
 'goal': '물체의 따뜻하고 차가운 정도를 손으로 어림해 보고, 여러 가지 온도계로 온도를 재어 봅시다.',
 'grids': {'temp': TEMP_GRID},
 'groups': 6,
 'photos': {
   'pengfox': {'svg': PENGFOX, 'name': '같은 곳에서 서로 다르게 말하는 펭귄과 사막여우'},
   'twocups': {'svg': TWOCUPS, 'name': '물과 주스가 든 컵'},
   'therms': {'svg': THERMS, 'name': '세 가지 온도계'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>손으로 먼저 어림하고, 그다음 온도계로 잽니다.</b> 예상 표의 ‘어림한 온도’는 컵을 만져 보거나 장소를 떠올려 20 °C와 견주어 고르는 칸입니다(기준 20 °C는 지도서 256쪽 도입 ‘칠판 20 °C 정도’에서 이 자료가 정함).</li>'
   '<li><b>무엇을 어떤 온도계로 잴지 아이들이 고릅니다.</b> 「과학」 63쪽(화단 흙·과학실·복도 계단)을 설계 카드로 바꾸었습니다.</li>'
   '<li><b>모둠마다 잰 온도를 자료판에 모아</b> 손의 어림과 온도계 값을 견주고, ‘왜 온도계를 쓸까?’를 근거로 씁니다.</li>'
   + flow(['보기-생각하기 4분', '측정 계획 4분', '어림하기 3분', '온도 재기 12분', '우리 반 자료판 3분', '어림과 잰 값 비교 3분', '근거로 결론 4분', '낱말 알기 3분', '개념 확인 4분'], 40, '도입 5분·전개 30분·정리 5분, 257쪽') +
   '<li>진행 팁: 화단·복도 계단은 모둠을 나누어 다녀오거나, 교실 안 대상(창가 책상·칠판 등)으로 바꿔도 됩니다. 바꾸면 자료판 줄 이름과 다르다는 것을 알려 주세요.</li>'
   '<li>「과학」 62~63쪽 · 「실험관찰」 36~37쪽 · 지도서 256~263쪽</li></ul>'
   '<h3>학습 목표 (지도서 256쪽)</h3><ul><li>물체의 따뜻하거나 차가운 정도를 온도로 나타낸다는 것을 설명할 수 있다.</li><li>온도계의 사용법을 알고, 온도계를 이용하여 온도를 측정할 수 있다.</li></ul>'
   '<h3>준비물 (「과학」 62~63쪽)</h3><ul><li>물과 주스가 든 컵, 탐침 온도계, 알코올 온도계, 적외선 온도계</li><li>개인별: 실험복</li></ul>'
   '<h3>차시 평가 (지도서 260쪽)</h3><ul><li>관찰 평가: 온도계의 사용법을 알고 온도계로 온도를 바르게 잴 수 있는지 본다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['01'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '보기-생각하기', 'min': 4, 'hd': '같은 곳에서 펭귄은 시원하다, 사막여우는 춥다고 해요. 누구 말이 맞을까요?',
   'ask': '세 그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'pengfox', 'cap': '그림 ①', 'sub': '펭귄과 사막여우'}, {'p': 'twocups', 'cap': '그림 ②', 'sub': '물과 주스가 든 컵'},
             {'p': 'therms', 'cap': '그림 ③', 'sub': '오늘 써 볼 온도계 세 가지'}],
   'f': ['그림 ~에 ~이 보여요.', '~은 ~하게 느낄 것 같아요.', '따뜻하고 차가운 정도를 정확하게 ~?'],
   'note': ('<h3>발문 (지도서 257쪽 도입)</h3><ul><li>누구의 말이 맞을까요? — 둘 다 맞을 수 있습니다. 같은 곳이라도 사람(동물)마다 따뜻하고 차가운 정도를 다르게 느낍니다.</li><li>우리 주변 물체의 온도는 몇 °C쯤일까요? (예: 책상 15 °C, 칠판 20 °C 정도)</li></ul>'
            '<p>그림은 이 자료에서 직접 그린 것입니다. 그림 ③의 ㉠ 탐침 온도계, ㉡ 알코올 온도계, ㉢ 적외선 온도계의 이름은 측정 계획 단계에서 알려 줍니다.</p>')},
  {'k': 'design', 't': '측정 계획', 'min': 4, 'hd': '온도계를 어떻게 쓰고, 무엇을 어떤 온도계로 잴까요?',
   'ask': '바르게 쓰는 방법과 알맞게 고른 것을 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 온도계를 바르게 쓰는 방법은? (여러 개 골라요)',
      'items': [
        {'x': '탐침 온도계: 탐침을 액체 속에 충분히 넣되 벽면·바닥에 닿지 않게 하기', 'ok': True, 'w': '벽이나 바닥에 닿으면 컵의 온도를 재게 돼요. (「실험관찰」 36쪽)'},
        {'x': '알코올 온도계: 액체 기둥이 멈추면 눈높이를 맞춰 읽기', 'ok': True, 'w': '눈높이가 맞지 않으면 눈금을 잘못 읽어요. (「과학」 63쪽)'},
        {'x': '적외선 온도계: 단추를 누른 채 레이저 빛을 잴 곳의 표면에 맞히기', 'ok': True, 'w': '표면의 온도를 재요. 레이저 빛이 사람의 눈을 향하지 않게 해요. (「과학」 63쪽)'},
        {'x': '탐침 끝을 친구 쪽으로 향하게 들고 다니기', 'ok': False, 'w': '뾰족한 탐침 끝이 사람을 향하지 않게 해요. (지도서 258쪽 안전)'},
        {'x': '적외선 온도계로 친구의 체온 재기', 'ok': False, 'w': '오늘 쓰는 적외선 온도계는 체온용이 아니에요. 레이저 빛이 눈에 들어갈 수도 있어요. (지도서 259쪽)'},
      ]},
     {'q': '② 어떤 온도계로 잴까요? (여러 개 골라요)',
      'items': [
        {'x': '컵의 물과 주스 → 탐침 온도계', 'ok': True, 'w': '탐침을 액체 속에 넣어 재요. (「실험관찰」 36쪽)'},
        {'x': '화단 흙 → 탐침 온도계', 'ok': True, 'w': '흙 속에 탐침을 꽂아 재요. (「과학」 63쪽)'},
        {'x': '과학실 공기 → 알코올 온도계', 'ok': True, 'w': '벽에 걸린 알코올 온도계로 공기의 온도를 읽어요. (「과학」 63쪽)'},
        {'x': '복도 계단 → 적외선 온도계', 'ok': True, 'w': '계단 표면에 레이저 빛을 맞혀 재요. (「과학」 63쪽)'},
        {'x': '손으로 만져 보고 몇 °C인지 정해 쓰기', 'ok': False, 'w': '손으로는 따뜻하고 차가운 정도를 어림할 수만 있어요. 오늘은 그 어림을 온도계로 확인해요.'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>교과서 근거</h3><ul><li>「실험관찰」 36쪽: 탐침 온도계의 뚜껑을 열고 전원을 켠 뒤 탐침을 물(주스)에 넣어 온도를 잰다. 탐침이 벽면이나 바닥에 닿지 않게 한다.</li>'
            '<li>「과학」 63쪽: 알코올 온도계는 액체 기둥이 멈추면 눈높이를 맞춰 읽고, 적외선 온도계는 측정 단추를 누르며 레이저 빛을 표면에 맞힌다.</li>'
            '<li>한 물체를 한 종류의 온도계로만 잴 수 있는 것은 아닙니다(지도서 259쪽 지도 길잡이 6). ②의 짝은 교과서 예를 따른 것이고, 다른 온도계로 재겠다는 의견도 까닭이 맞으면 인정해 주세요.</li></ul>')},
  {'k': 'pgrid', 't': '어림하기', 'min': 3, 'g': 'temp', 'hd': '온도계로 재기 전에, 몇 °C쯤일지 어림해요',
   'ask': '컵을 만져 보고, 장소는 떠올려 보며 칸을 눌러 골라요. 그렇게 어림한 까닭도 붙여요.',
   'ph': '~은 20 °C보다 ~일 것 같아요. 왜냐하면 만져 보니 ~',
   'tip': '교실 칠판은 20 °C쯤이에요. 그보다 따뜻한지 차가운지 견주어 봐요.',
   'note': ('<h3>발문 (지도서 257쪽 활동 1)</h3><ul><li>물과 주스가 든 컵을 각각 만져 보고 따뜻하고 차가운 정도를 이야기해 볼까요? — 물이 든 컵은 약간 따뜻하고, 주스가 든 컵은 차갑습니다. 정확한 온도를 말하기는 어렵습니다(지도서 257쪽).</li></ul>'
            '<p>‘어림한 온도’ 기준(20 °C)은 이 자료에서 정한 것입니다. 잰 온도 칸은 실험한 뒤 자료판에서 채웁니다.</p>')},
  {'k': 'lab', 't': '온도 재기', 'min': 12, 'hd': '세 가지 온도계로 온도를 재요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 쓴 온도계와 잰 온도를 표에 써요.',
   'list': ['① 탐침 온도계의 뚜껑을 열고 전원을 켜요.',
            '② 컵 ㉮의 물, 컵 ㉯의 주스에 탐침을 넣고 숫자가 멈추면 읽어요.',
            '③ 화단 흙에 탐침을 꽂아 재요.',
            '④ 과학실 벽의 알코올 온도계를 눈높이에서 읽어요.',
            '⑤ 복도 계단 표면을 적외선 온도계로 재요.'],
   'safe': ['탐침 끝이나 레이저 빛이 사람을 향하지 않게 해요.', '컵의 물과 주스는 맛보지 않아요.', '복도와 계단에서는 뛰지 않아요.'],
   'table': {'corner': '잰 곳', 'cols': ['쓴 온도계', '잰 온도(°C)'], 'rows': ['컵 ㉮의 물', '컵 ㉯의 주스', '화단 흙', '과학실 공기', '복도 계단'],
             'ph': ['온도계 이름', '예: 20.5'], 'note': '제대로 재지지 않으면 여러 번 재어 가장 많이 나온 값을 써요. 20.5 °C는 ‘섭씨 이십 점 오 도’라고 읽어요.'},
   'note': ('<h3>교과서 순서 (「과학」 62~63쪽 · 「실험관찰」 36~37쪽)</h3><ol><li>물과 주스가 든 컵을 만져 본다.</li><li>탐침 온도계로 물과 주스의 온도를 잰다.</li><li>알코올 온도계·적외선 온도계의 사용법을 안다.</li><li>여러 가지 온도계로 화단 흙·과학실·복도 계단의 온도를 잰다.</li></ol>'
            '<h3>결과 예 (지도서 257~258쪽)</h3><ul><li>물 30.1 °C, 주스 13.5 °C (다른 예: 25.6 °C, 23.5 °C)</li><li>화단 흙 20.7 °C(탐침), 과학실 21.5 °C(알코올), 복도 계단 19.8 °C(적외선)</li></ul>'
            '<h3>안전·정리 (지도서 258~259쪽)</h3><p>탐침 끝과 레이저 빛이 사람을 향하지 않게 합니다. 적외선 온도계는 금속·거울처럼 빛을 반사하는 물체는 재기 어렵습니다. 사용한 뒤 탐침의 물기를 닦고 전원을 끈 뒤 뚜껑을 닫아 보관합니다.</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 3, 'g': 'temp', 'hd': '모둠별로 잰 온도를 모아 봐요',
   'ask': '모둠 단추를 누르고, 잰 온도에 맞게 칸을 고르고 숫자를 써요. 다 넣으면 ‘반 전체’를 눌러요.',
   'note': ('<h3>예상 결과 (지도서 257~258쪽 예)</h3><p>물 30.1 °C(20 °C보다 높아요) · 주스 13.5 °C(낮아요) · 과학실 21.5 · 복도 계단 19.8 °C(20 °C쯤). 화단 흙(20.7 °C)은 실험하기 표에만 적고 자료판에는 넣지 않았습니다(1366×680 한 화면에 들어가게 줄 수를 줄임).</p>'
            '<h3>모둠마다 값이 다를 때</h3><p>잰 시각·장소·탐침을 넣은 깊이에 따라 값이 조금씩 다릅니다. 어느 모둠이 틀렸다기보다 ‘온도계로 재니 숫자로 견줄 수 있다’는 점에 초점을 둡니다.</p>')},
  {'k': 'gcmp', 't': '어림과 잰 값 비교', 'min': 3, 'g': 'temp', 'hd': '손으로 어림한 것과 온도계로 잰 값을 견주어 봐요',
   'ask': '초록 칸은 어림과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸의 까닭을 써서 붙여요.',
   'f': ['~은 어림과 달랐어요. 왜냐하면 ~', '모둠마다 ~이 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>발문 (지도서 258쪽 정리해요)</h3><ul><li>손으로 만졌을 때와 온도계로 쟀을 때 무엇이 다른가요? — 손으로는 따뜻하고 차가운 정도를 정확히 알기 어렵지만, 온도계로 재면 정확한 온도를 알 수 있습니다.</li></ul>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 4, 'g': 'temp', 'hd': '왜 온도계로 온도를 재야 할까요?',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 온도계를 써야 하는 까닭을 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 자료를 보니', 'f2': '그래서 온도계로 재면', 'ph': '손으로 만지면 ~하지만, 온도계로 재면 ~할 수 있어요.',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 63쪽',
   'book': '일상생활에서는 물체의 온도를 정확하게 측정하기 위해 온도계를 사용합니다.',
   'note': ('<h3>교과서 문장 (「과학」 62~63쪽)</h3><p>물체의 따뜻하거나 차가운 정도를 온도로 나타내며, 온도의 단위는 °C(섭씨도)를 씁니다. 온도계는 탐침 온도계, 적외선 온도계, 알코올 온도계 등이 있으며, 상황에 맞게 쓰면 생활이 더 편리하고 안전합니다. (학생 화면의 교과서 문장 상자에는 한 문장만 둡니다.)</p>'
            '<h3>「실험관찰」 37쪽 정리해요 예시 답</h3><p>손으로 만졌을 때는 따뜻하고 차가운 정도를 정확히 알기 어렵지만, 온도계로 재면 정확한 온도를 알 수 있다.</p>')},
  {'k': 'cards', 't': '낱말 알기', 'min': 3, 'hd': '온도와 세 가지 온도계',
   'ask': '카드를 읽고, 우리 집에서 온도계를 두면 편리한 곳을 짝에게 말해 봐요.',
   'cards': [
     {'e': ico('<rect x="50" y="10" width="20" height="70" rx="10" fill="#FFFFFF" stroke="#8A97A6" stroke-width="3"/><rect x="56" y="40" width="8" height="40" fill="#E0403B"/><circle cx="60" cy="84" r="12" fill="#E0403B" stroke="#8A97A6" stroke-width="3"/>'), 't': '온도', 'd': '물체의 따뜻하거나 차가운 정도를 나타내요. 단위는 °C(섭씨도)예요.', 's': '「과학」 62쪽'},
     {'e': ico(probe(48, 8, 50), '0 0 120 100'), 't': '탐침 온도계', 'd': '탐침을 액체나 흙 속에 넣어 온도를 재요.', 's': '「과학」 63쪽'},
     {'e': ico('<rect x="52" y="6" width="16" height="74" rx="8" fill="#FFFFFF" stroke="#8A97A6" stroke-width="3"/><rect x="57" y="40" width="6" height="40" fill="#E0403B"/><circle cx="60" cy="86" r="10" fill="#E0403B"/>'), 't': '알코올 온도계', 'd': '액체 기둥이 멈추면 눈높이를 맞춰 눈금을 읽어요.', 's': '「과학」 63쪽'},
     {'e': ico('<path d="M40 30 h56 q8 0 8 8 v10 q0 8 -8 8 h-28 l-8 36 h-18 l6 -36 h-8z" fill="#5E87C9" stroke="#2F4F8A" stroke-width="3"/><path d="M40 40 l-30 -10" stroke="#E0403B" stroke-width="2" stroke-dasharray="4 4"/>'), 't': '적외선 온도계', 'd': '단추를 누른 채 레이저 빛을 맞혀 물체 표면의 온도를 재요.', 's': '「과학」 63쪽'},
   ],
   'qs': ['온도계를 계속 설치해 두면 편리한 곳은 어디일까요? 그 까닭은 무엇인가요?'],
   'note': ('<h3>생각이 한눈에 (「과학」 63쪽)</h3><p>1. (온도)은/는 물체의 따뜻하거나 차가운 정도를 나타내고, 온도계를 사용하여 측정한다. 2. 온도계를 계속 설치해 두면 편리한 곳 — 예: 목욕탕, 냉장고.</p>'
            '<p>열화상 사진기처럼 온도를 색깔로 보여 주는 것도 있습니다(「과학」 63쪽). 카드 그림은 이 자료에서 직접 그린 것입니다.</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 4, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '온도와 온도계에 관한 설명으로 옳지 않은 것은?', 'o': ['온도계가 없을 때 손으로 만져도 온도를 정확하게 잴 수 있어요.', '온도의 단위는 °C(섭씨도)를 써요.', '온도계를 쓰면 온도를 정확하게 잴 수 있어요.'], 'a': 0,
      'w': '손으로는 따뜻하고 차가운 정도를 어림할 수만 있어요. (지도서 259쪽 형성 평가 1)'},
     {'q': '30.1 °C는 어떻게 읽을까요?', 'o': ['섭씨 삼십 점 일 도', '삼십 점 일 센티미터', '섭씨 삼백일 도'], 'a': 0,
      'w': '20.5 °C를 ‘섭씨 이십 점 오 도’라고 읽는 것처럼 읽어요. (「실험관찰」 36쪽)'},
     {'q': '요리할 때 국의 온도를 재려면 어떤 온도계가 알맞을까요?', 'o': ['탐침 온도계', '벽에 걸린 알코올 온도계', '어떤 온도계도 쓸 수 없어요'], 'a': 0,
      'w': '탐침을 국 속에 넣어 조리 온도를 확인할 수 있어요. (지도서 259쪽 형성 평가 2)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1번 지도서 259쪽 형성 평가 1(정답 ⑤ ‘손으로 측정해도 정확’), 2번 「실험관찰」 36쪽 읽는 법, 3번 형성 평가 2(탐침 온도계로 조리 온도 확인)입니다.</p>')},
 ],
},
# =====================================================================================
{
 'file': 'u3-l3.html', 'lessonKey': 'sci52-u3-l3', 'short': '3차시', 'soop': 'O1',
 'title': '🥚 온도가 다른 두 물체가 만나면?',
 'sub': SUB + '3차시 · 「과학」 64~65쪽 · 「실험관찰」 38~39쪽',
 'goal': '온도가 다른 두 물체가 맞닿을 때 두 물체의 온도 변화를 재고, 온도가 변한 까닭을 추리해 봅시다.',
 'grids': {'touch': TOUCH_GRID},
 'groups': 6,
 'photos': {
   'egg': {'svg': EGG, 'name': '갓 삶은 달걀을 넣은 찬물'},
   'bottle': {'svg': BOTTLE, 'name': '냉장고에서 꺼낸 물병을 쥔 손'},
   'canset': {'svg': CANSET, 'name': '따뜻한 물이 든 원통 안의 알루미늄 캔과 탐침 온도계 두 개'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>두 물의 온도가 어떻게 변할지 먼저 예상하고</b>, 1분마다 5분까지 직접 재어 표에 씁니다.</li>'
   '<li><b>공정하게 재는 방법을 아이들이 고릅니다.</b> 「과학」 64쪽 차례(처음 온도 → 캔 넣고 뚜껑 덮기 → 1분마다)와 「실험관찰」 38쪽 안전을 설계 카드로 바꾸었습니다.</li>'
   '<li><b>모둠 결과를 모아</b> 높은 쪽은 낮아지고 낮은 쪽은 높아졌다는 근거로 ‘열이 어디에서 어디로 갔을까’를 추리합니다. ‘차가운 기운이 옮겨 갔다’는 생각은 결론 뒤 확인 문제에서 바로잡습니다.</li>'
   + flow(['보기-생각하기 3분', '실험 설계 4분', '예상하기 3분', '실험하기 12분', '우리 반 자료판 4분', '예상과 결과 비교 3분', '근거로 결론 5분', '생활 속 예 3분', '개념 확인 3분'], 40, '도입 5분·전개 30분·정리 5분, 265쪽') +
   '<li>진행 팁: 꺾은선그래프(「실험관찰」 39쪽, 「과학」 107쪽 그리는 법)는 실험하기 시간 끝에 짧게 그리거나 과제로 돌립니다. 따뜻한 물은 수업 직전에 준비해 40~50 °C를 맞춥니다.</li>'
   '<li>「과학」 64~65쪽 · 「실험관찰」 38~39쪽 · 지도서 264~271쪽</li></ul>'
   '<h3>학습 목표 (지도서 264쪽)</h3><ul><li>온도가 다른 두 물체가 접촉했을 때 두 물체의 온도 변화를 측정하고, 온도가 변한 까닭을 추리할 수 있다.</li></ul>'
   '<h3>준비물 (「과학」 64쪽 · 지도서 264쪽)</h3><ul><li>탐침 온도계 2개, 뚜껑에 구멍이 2개 뚫린 원통, 알루미늄 캔, 따뜻한 물 600 mL(40~50 °C), 차가운 물 300 mL, 초시계</li><li>개인별: 실험복, 안전 장갑</li></ul>'
   '<h3>차시 평가 (지도서 267쪽)</h3><ul><li>실험·실습 평가, 관찰 평가, 구술·발표 평가: 두 물체의 온도 변화를 재고, 열이 온도가 높은 물체에서 낮은 물체로 이동했다고 설명할 수 있는지 본다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['02'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '보기-생각하기', 'min': 3, 'hd': '갓 삶은 달걀을 찬물에 넣거나, 차가운 물병을 계속 쥐고 있으면 어떻게 될까요?',
   'ask': '세 그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'egg', 'cap': '그림 ①', 'sub': '갓 삶은 달걀을 넣은 찬물'}, {'p': 'bottle', 'cap': '그림 ②', 'sub': '냉장고에서 꺼낸 물병'},
             {'p': 'canset', 'cap': '그림 ③', 'sub': '오늘 실험 장치'}],
   'f': ['그림 ~에 ~이 보여요.', '시간이 지나면 ~의 온도는 ~할 것 같아요.', '두 물체가 맞닿으면 ~?'],
   'note': ('<h3>발문 (지도서 265쪽 도입)</h3><ul><li>갓 삶은 달걀을 찬물에 넣으면 달걀과 물의 온도는 각각 어떻게 될까요?</li><li>냉장고에서 꺼낸 물병을 계속 손으로 잡고 있으면 물병의 온도는 어떻게 될까요?</li></ul>'
            '<p>그림 ③은 이 자료에서 그린 실험 장치(원통 안 캔, 뚜껑 구멍으로 넣은 탐침 두 개)입니다. 온도 변화는 그리지 않았습니다.</p>')},
  {'k': 'design', 't': '실험 설계', 'min': 4, 'hd': '두 물의 온도 변화를 어떻게 잴까요?',
   'ask': '해 볼 것과 공정하게 재려고 지킬 것을 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 무엇을 해 볼까요? (여러 개 골라요)',
      'items': [
        {'x': '원통에 따뜻한 물, 캔에 차가운 물을 담고 처음 온도 재기', 'ok': True, 'w': '처음 온도를 알아야 변화를 견줄 수 있어요. (「과학」 64쪽)'},
        {'x': '캔을 원통에 넣고 뚜껑을 덮은 뒤 1분마다 5분까지 재기', 'ok': True, 'w': '시간에 따라 두 물의 온도가 어떻게 변하는지 봐요. (「과학」 64쪽)'},
        {'x': '잰 온도를 꺾은선그래프로 나타내기', 'ok': True, 'w': '변화를 한눈에 볼 수 있어요. (「실험관찰」 39쪽)'},
        {'x': '손가락을 넣어 따뜻한지 확인하며 기록하기', 'ok': False, 'w': '온도는 온도계로 재요. 뜨거운 물에 손을 넣지 않아요.'},
      ]},
     {'q': '② 공정하게 재려면 무엇을 지킬까요? (여러 개 골라요)',
      'items': [
        {'x': '탐침이 원통·캔의 벽면과 바닥에 닿지 않게 하기', 'ok': True, 'w': '물의 온도를 재려면 탐침이 물속에 있어야 해요. (2차시 탐침 온도계 사용법, 「실험관찰」 36쪽)'},
        {'x': '두 온도계를 같은 때에 읽기', 'ok': True, 'w': '같은 시각의 두 온도를 견줘요. (이 자료)'},
        {'x': '재는 동안 캔을 꺼냈다 넣었다 하기', 'ok': False, 'w': '캔을 꺼내면 두 물이 맞닿아 있지 않게 돼요.'},
        {'x': '안전 장갑을 끼고 물을 흘리지 않게 옮기기', 'ok': True, 'w': '따뜻한 물에 화상을 입지 않게 해요. (「실험관찰」 38쪽)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>교과서 근거 (「과학」 64쪽 · 지도서 265·268쪽)</h3><ul><li>원통에 따뜻한 물을, 알루미늄 캔에 차가운 물을 담고 처음 온도를 잰 뒤 캔을 원통에 넣고 뚜껑을 덮는다. 1분마다 5분 동안 두 물의 온도를 잰다.</li>'
            '<li>350 mL 캔에 차가운 물 300 mL, 원통에 따뜻한 물 600 mL(40~50 °C). ‘두 온도계를 같은 때에 읽기’는 이 자료에서 더한 카드입니다. ‘변인 통제’라는 말은 쓰지 않습니다.</li></ul>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 3, 'g': 'touch', 'hd': '캔을 원통에 넣고 5분이 지나면 두 물의 온도는 어떻게 될까요?',
   'ask': '표의 칸을 눌러 예상을 골라요. 그렇게 예상한 까닭도 붙여요.',
   'ph': '원통의 물은 ~, 캔의 물은 ~할 것 같아요. 왜냐하면 ~',
   'tip': '그림 ①의 달걀과 찬물을 떠올려 봐요.',
   'note': ('<h3>발문 (지도서 265쪽 전개)</h3><ul><li>온도가 다른 두 물체가 접촉하면 두 물체의 온도는 어떻게 변할지 예상해 볼까요?</li></ul>'
            '<p>처음 온도·5분 뒤 온도 칸은 자료판에서 채웁니다.</p>')},
  {'k': 'lab', 't': '실험하기', 'min': 12, 'hd': '1분마다 두 물의 온도를 재요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 잰 온도를 표에 써요.',
   'list': ['① 원통에 따뜻한 물, 알루미늄 캔에 차가운 물을 담아요.',
            '② 두 물의 처음 온도를 재요.',
            '③ 캔을 원통에 넣고 뚜껑을 덮어 구멍으로 탐침을 넣어요.',
            '④ 초시계를 켜고 1분마다 5분까지 두 물의 온도를 재요.',
            '⑤ 「실험관찰」 39쪽에 꺾은선그래프로 나타내요.'],
   'safe': [SAFE_LAB, '따뜻한 물을 옮길 때 흘리지 않게 하고, 화상에 조심해요.', '탐침 끝이 사람을 향하지 않게 해요.'],
   'table': {'corner': '시간', 'cols': ['원통의 물(°C)', '캔의 물(°C)'], 'rows': ['처음', '1분', '2분', '3분', '4분', '5분'],
             'ph': ['예: 45.0', '예: 10.0'], 'note': '원통의 물은 빨간색, 캔의 물은 파란색 선으로 그래프를 그려요.'},
   'note': ('<h3>결과 예 (지도서 265~266쪽, 원통 / 캔)</h3><p>처음 45.0 / 10.0, 1분 27.5 / 14.2, 2분 23.4 / 15.7, 3분 20.5 / 16.4, 4분 19.6 / 17.3, 5분 18.9 / 18.0 °C. 다른 예: 42.3→35.6 / 24.1→35.2 °C.</p>'
            '<h3>안전·정리 (지도서 268쪽)</h3><p>따뜻한 물은 안전 장갑을 끼고 다룹니다. 사용한 물은 맛보지 않고 정해진 곳에 버립니다. 표의 ‘예:’ 숫자는 입력 칸 안내 글자일 뿐 기록이 아닙니다.</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 4, 'g': 'touch', 'hd': '모둠별 결과를 모아 봐요',
   'ask': '모둠 단추를 누르고, 온도 변화를 고르고 처음·5분 뒤 온도를 써요. 다 넣으면 ‘반 전체’를 눌러요.',
   'note': ('<h3>예상 결과 (지도서 266쪽)</h3><p>원통의 따뜻한 물은 온도가 낮아지고, 캔의 차가운 물은 온도가 높아집니다. 5분 뒤 두 물의 온도 차이가 처음보다 훨씬 작습니다.</p>'
            '<h3>값이 갈릴 때</h3><p>처음 물의 온도와 뚜껑을 덮은 정도에 따라 숫자는 모둠마다 다릅니다. 방향(높아짐·낮아짐)이 같은지 먼저 봅니다.</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 3, 'g': 'touch', 'hd': '우리 예상과 반 전체 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸의 까닭을 써서 붙여요.',
   'f': ['~의 온도는 예상과 달랐어요. 왜냐하면 ~', '모둠마다 ~이 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>발문 (지도서 266쪽)</h3><ul><li>시간이 지남에 따라 두 물의 온도는 어떻게 변했나요?</li><li>시간이 충분히 지나면 두 물의 온도는 어떻게 될까요? — 같아집니다(‘열평형’이라는 말은 쓰지 않음, 지도서 266·268쪽).</li></ul>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 5, 'g': 'touch', 'hd': '두 물의 온도가 변한 까닭을 추리해요',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 두 물의 온도가 왜 변했는지 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 자료를 보니', 'f2': '그래서 두 물의 온도가 변한 까닭은', 'ph': '온도가 ~ 물에서 온도가 ~ 물로 ~이 이동했기 때문이에요.',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 65쪽',
   'book': '이렇게 접촉한 두 물체의 온도가 변하는 까닭은 온도가 높은 물체에서 온도가 낮은 물체로 열이 이동하기 때문입니다.',
   'note': ('<h3>교과서 문장 전체 (「과학」 65쪽)</h3><p>온도가 다른 두 물체가 접촉하면 온도가 높은 물체는 온도가 점점 낮아지고, 온도가 낮은 물체는 온도가 점점 높아집니다. 이렇게 … 열이 이동하기 때문입니다. 시간이 충분히 지나면 두 물체의 온도는 같아집니다. (화면 상자에는 까닭 문장 하나만 둡니다 — 1366×680 한 화면.)</p>'
            '<h3>오개념 (지도서 266쪽)</h3><p>“차가운 물체의 냉기가 따뜻한 물체로 이동한다.” → 열은 온도가 높은 물체에서 낮은 물체로 이동합니다. 다음 단계와 확인 문제에서 다시 다룹니다.</p>')},
  {'k': 'cards', 't': '생활 속 예', 'min': 3, 'hd': '생활에서 열은 어디에서 어디로 이동할까요?',
   'ask': '카드를 읽고, 열이 어느 쪽에서 어느 쪽으로 이동하는지 짝에게 말해 봐요.',
   'cards': [
     {'e': ico('<rect x="40" y="20" width="40" height="60" rx="6" fill="#D7DDE3" stroke="#7E8A96" stroke-width="3"/><g fill="#FFFFFF" stroke="#9FC6DE" stroke-width="2"><rect x="20" y="78" width="16" height="16"/><rect x="40" y="84" width="16" height="12"/><rect x="62" y="80" width="16" height="16"/><rect x="84" y="82" width="16" height="14"/></g>'), 't': '얼음 속에 넣은 음료수 캔', 'd': '미지근한 캔을 얼음 속에 넣으면 시원해져요.', 's': '「과학」 65쪽'},
     {'e': ico('<path d="M20 34 h80 v40 q0 14 -14 14 h-52 q-14 0 -14 -14z" fill="#BFE0F5" stroke="#5F8FA0" stroke-width="3"/><path d="M30 50 q10 -6 20 0 q10 6 20 0 q10 -6 20 0" stroke="#F2DFA6" stroke-width="5" fill="none"/>'), 't': '얼음물에 담근 삶은 면', 'd': '갓 삶은 면을 얼음물에 담가요.', 's': '「과학」 65쪽'},
     {'e': ico('<circle cx="60" cy="54" r="34" fill="#F2D3B6" stroke="#C99A7A" stroke-width="3"/><rect x="40" y="26" width="40" height="18" rx="4" fill="#BFE0F5" stroke="#5F8FA0" stroke-width="2"/>'), 't': '이마에 붙인 냉각 시트', 'd': '열이 날 때 이마에 냉각 시트를 붙여요.', 's': '「과학」 65쪽'},
     {'e': ico('<rect x="36" y="30" width="48" height="40" rx="8" fill="#E0503B" stroke="#9A2A1A" stroke-width="3"/><path d="M20 74 q40 -20 80 0 v12 q-40 12 -80 0z" fill="#F2D3B6" stroke="#C99A7A" stroke-width="2"/>'), 't': '손에 쥔 손난로', 'd': '추운 날 손난로를 쥐면 손이 따뜻해져요.', 's': '「과학」 65쪽 생각이 한눈에'},
   ],
   'qs': ['손난로를 쥐면 손이 따뜻해지는 까닭을 ‘온도가 높은 쪽’, ‘온도가 낮은 쪽’, ‘열’이라는 말을 넣어 말해 봐요.'],
   'note': ('<h3>예상 반응 (지도서 266~267쪽)</h3><ul><li>미지근한 캔 → 얼음, 삶은 면 → 얼음물, 이마 → 냉각 시트, 손난로 → 손으로 열이 이동합니다.</li><li>“냉각 시트의 차가운 기운이 이마로 간다”는 말이 나오면, 열은 온도가 높은 이마에서 온도가 낮은 냉각 시트로 이동한다고 바로잡습니다.</li></ul>')},
  {'k': 'check', 't': '개념 확인', 'min': 3, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '온도가 다른 두 물체가 맞닿으면 열은 어떻게 이동할까요?', 'o': ['온도가 높은 물체에서 온도가 낮은 물체로', '온도가 낮은 물체에서 온도가 높은 물체로', '이동하지 않아요'], 'a': 0,
      'w': '그래서 높은 쪽은 온도가 낮아지고, 낮은 쪽은 온도가 높아져요. (「과학」 65쪽)'},
     {'q': '미지근한 음료수 캔을 얼음 속에 넣으면 시원해지는 까닭은?', 'o': ['캔에서 얼음으로 열이 이동하기 때문이에요.', '얼음의 차가운 기운이 캔으로 이동하기 때문이에요.', '캔의 음료수가 얼음과 섞이기 때문이에요.'], 'a': 0,
      'w': '‘차가운 기운이 이동한다’가 아니라, 온도가 높은 캔에서 온도가 낮은 얼음으로 열이 이동해요. (지도서 266쪽 오개념)'},
     {'q': '처음 원통의 물 45.0 °C, 캔의 물 10.0 °C였어요. 5분 뒤 온도로 알맞은 것은?', 'o': ['원통 18.9 °C, 캔 18.0 °C', '원통 50.2 °C, 캔 5.1 °C', '원통 45.0 °C, 캔 10.0 °C'], 'a': 0,
      'w': '원통의 물은 낮아지고 캔의 물은 높아져 두 온도가 가까워졌어요. (지도서 265~266쪽 예)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1번 「과학」 65쪽 생각이 한눈에 1, 2번 지도서 266쪽 오개념, 3번 265~266쪽 결과 예. 형성 평가 2(지도서 267쪽): 차가운 음료수 캔을 따뜻한 물이 든 통에 빠뜨렸더니 캔은 따뜻해지고 물은 미지근해졌다 — 따뜻한 물에서 캔으로 열이 이동했기 때문.</p>')},
 ],
},
# =====================================================================================
{
 'file': 'u3-l4.html', 'lessonKey': 'sci52-u3-l4', 'short': '4차시', 'soop': 'O1',
 'title': '🔥 고체에서는 열이 어떻게 이동할까?',
 'sub': SUB + '4차시 · 「과학」 66~67쪽 · 「실험관찰」 40~41쪽',
 'goal': '구리판의 한쪽 끝을 가열하며 붙임딱지의 색깔 변화를 관찰하고, 고체에서 열이 이동하는 방식을 알아봅시다.',
 'grids': {'cu': CU_GRID},
 'groups': 6,
 'photos': {
   'grill': {'svg': GRILL, 'name': '석쇠 위의 고기'},
   'pan': {'svg': PAN, 'name': '불 위의 프라이팬'},
   'longcu': {'svg': LONGCU, 'name': '열 변색 붙임딱지를 붙인 긴 구리판과 촛불'},
   'ucu': {'svg': UCU, 'name': '열 변색 붙임딱지를 붙인 ㄷ자 모양 구리판과 촛불'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>색이 변하는 차례를 먼저 예상합니다.</b> 특히 ㄷ자 구리판에서 ‘끊어진 곳 바로 건너편 끝(㉤)’이 언제 변할지가 핵심 질문입니다(지도서 274쪽 ㄷ자 구리판).</li>'
   '<li><b>안전하게 가열하는 방법을 아이들이 고릅니다.</b> 「과학」 66쪽·지도서 274~275쪽 안전과 유의점(다른 쪽 끝이 함께 가열되지 않게)을 설계 카드로 바꾸었습니다.</li>'
   '<li><b>모둠 결과를 모아</b> ‘구리판을 따라’ 열이 이동하고 끊어진 곳으로는 이동하지 않는다는 근거로 결론을 씁니다. ‘전도’라는 낱말은 교과서 문장에서 처음 만납니다.</li>'
   + flow(['보기-생각하기 3분', '실험 설계 4분', '예상하기 3분', '실험하기 12분', '우리 반 자료판 3분', '예상과 결과 비교 3분', '근거로 결론 4분', '생활 속 예 4분', '개념 확인 4분'], 40, '도입 5분·전개 30분·정리 5분, 273쪽') +
   '<li>진행 팁: 붙임딱지가 구리판 끝까지 다 변하지 않을 수 있습니다. ‘끝까지 변했나’보다 ‘변하는 방향’에 초점을 둡니다(「실험관찰」 40~41쪽 지도 길잡이).</li>'
   '<li>「과학」 66~67쪽 · 「실험관찰」 40~41쪽 · 지도서 272~283쪽</li></ul>'
   '<h3>학습 목표 (지도서 272쪽)</h3><ul><li>고체에서 열의 이동으로 나타나는 현상을 관찰할 수 있다.</li><li>고체에서 열이 이동하는 방식을 설명할 수 있다.</li></ul>'
   '<h3>준비물 (「과학」 66쪽 · 지도서 272쪽)</h3><ul><li>긴 구리판(폭 2 cm × 길이 15 cm), ㄷ자 모양 구리판(10 cm × 10 cm), 고온용 열 변색 붙임딱지(40 °C 이상에서 색이 변함), 집게 달린 스탠드, 초, 점화기</li><li>개인별: 실험복, 보안경, 안전 장갑</li></ul>'
   '<h3>차시 평가 (지도서 275쪽)</h3><ul><li>관찰 평가·구술 평가: 고체에서 열이 온도가 높은 곳에서 낮은 곳으로 물질을 따라 이동함을 설명할 수 있는지 본다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['03'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '보기-생각하기', 'min': 3, 'hd': '석쇠에 닿지 않은 고기 부위도 잘 익는 까닭은 무엇일까요?',
   'ask': '그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'grill', 'cap': '그림 ①', 'sub': '석쇠 위의 고기'}, {'p': 'pan', 'cap': '그림 ②', 'sub': '불 위의 프라이팬'},
             {'p': 'longcu', 'cap': '그림 ③', 'sub': '오늘 가열할 긴 구리판'}, {'p': 'ucu', 'cap': '그림 ④', 'sub': '오늘 가열할 ㄷ자 모양 구리판'}],
   'f': ['그림 ~에 ~이 보여요.', '불이 닿지 않은 곳도 ~할 것 같아요.', '한 부분을 가열하면 열은 ~?'],
   'note': ('<h3>발문 (지도서 273쪽 도입)</h3><ul><li>석쇠에 닿지 않은 고기의 부위도 잘 익는 까닭은 무엇일까요?</li><li>냄비나 프라이팬의 한 부분을 가열하면 열은 어떻게 이동할까요?</li></ul>'
            '<p>그림 ③·④의 보라색 칸은 색이 변하기 전 붙임딱지입니다. 변한 모습은 그리지 않았습니다.</p>')},
  {'k': 'design', 't': '실험 설계', 'min': 4, 'hd': '구리판의 한쪽 끝을 어떻게 가열하고 관찰할까요?',
   'ask': '해 볼 것과 안전하게 하려고 지킬 것을 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 무엇을 해 볼까요? (여러 개 골라요)',
      'items': [
        {'x': '구리판 윗면에 열 변색 붙임딱지를 붙이고 스탠드 집게로 고정하기', 'ok': True, 'w': '붙임딱지의 색 변화로 열의 이동을 볼 수 있어요. (「과학」 66쪽)'},
        {'x': '긴 구리판의 한쪽 끝을 촛불로 가열하기', 'ok': True, 'w': '가열한 곳에서 어디로 색이 변하는지 봐요. (「과학」 66쪽)'},
        {'x': 'ㄷ자 모양 구리판의 한쪽 끝을 가열하기', 'ok': True, 'w': '끊어진 곳이 있으면 어떻게 되는지 봐요. (「과학」 66쪽)'},
        {'x': '색이 변하는 방향을 화살표로 나타내기', 'ok': True, 'w': '방향을 기록해요. (「실험관찰」 40~41쪽)'},
        {'x': '손으로 구리판을 만져 어디가 뜨거운지 확인하기', 'ok': False, 'w': '가열한 구리판은 맨손으로 절대 만지지 않아요. (지도서 274쪽 안전)'},
      ]},
     {'q': '② 안전하고 바르게 하려면 무엇을 지킬까요? (여러 개 골라요)',
      'items': [
        {'x': '실험복·보안경·안전 장갑을 착용하기', 'ok': True, 'w': '불과 뜨거운 금속을 다뤄요. (「과학」 66쪽)'},
        {'x': 'ㄷ자 구리판은 다른 쪽 끝이 함께 가열되지 않게 촛불 위치 정하기', 'ok': True, 'w': '두 끝이 함께 가열되면 열이 어디로 이동했는지 알 수 없어요. (지도서 274쪽)'},
        {'x': '환기가 잘되는 곳에서 하고, 사용한 촛불은 끄기', 'ok': True, 'w': '불을 다룰 때 지켜요. (지도서 274쪽 안전)'},
        {'x': '실험이 끝나면 바로 구리판을 맨손으로 떼어 정리하기', 'ok': False, 'w': '촛불을 끈 뒤에도 구리판은 뜨거워요. 충분히 식힌 뒤 정리해요.'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>교과서 근거 (「과학」 66쪽 · 지도서 274~275쪽)</h3><ul><li>구리판에 열 변색 붙임딱지를 붙이고 스탠드 집게로 고정한 뒤 한쪽 끝을 촛불로 가열한다. 붙임딱지의 색이 변하는 방향을 화살표로 나타낸다.</li>'
            '<li>ㄷ자 구리판은 다른 쪽 끝이 함께 가열되지 않도록 한다. 붙임딱지는 보이지 않는 열의 이동을 색으로 보여 주는 도구이고, 붙이지 않아도 열은 이동한다.</li></ul>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 3, 'g': 'cu', 'hd': '㉠ 끝을 가열하면 붙임딱지의 색은 어떤 차례로 변할까요?',
   'ask': '보기-생각하기의 그림 ③·④를 떠올려 칸을 눌러 골라요. 그렇게 예상한 까닭도 붙여요.',
   'ph': 'ㄷ자 구리판의 ㉤은 ~ 변할 것 같아요. 왜냐하면 ~',
   'tip': 'ㄷ자 구리판에서 ㉠과 ㉤은 가깝지만, 그 사이는 끊어져 있어요.',
   'note': ('<h3>발문 (지도서 273쪽 전개)</h3><ul><li>구리판의 한쪽 끝을 가열하면 붙임딱지의 색깔은 어떻게 변할지 예상해 볼까요?</li><li>ㄷ자 구리판에서 끊어진 곳 건너편은 언제 변할까요?</li></ul>'
            '<p>㉠~㉤은 보기-생각하기 그림 ③·④의 붙임딱지 자리입니다(교과서 버전 앱과 같은 기호). 실물 구리판에도 같은 기호를 붙여 두면 좋습니다(이 자료).</p>')},
  {'k': 'lab', 't': '실험하기', 'min': 12, 'hd': '두 구리판의 한쪽 끝을 가열하며 관찰해요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 색이 변한 차례를 표에 써요.',
   'list': ['① 구리판 윗면에 열 변색 붙임딱지를 붙여요.',
            '② 긴 구리판을 스탠드 집게로 고정하고 ㉠ 끝을 촛불로 가열해요.',
            '③ 붙임딱지의 색이 변하는 차례를 보고 화살표로 나타내요.',
            '④ ㄷ자 구리판도 ㉠ 끝만 가열하며 관찰해요.',
            '⑤ 촛불을 끄고 구리판이 충분히 식은 뒤 정리해요.'],
   'safe': [SAFE_LAB, '가열한 구리판은 맨손으로 만지지 않아요.', '환기가 잘되는 곳에서 하고, 촛불은 반드시 꺼요.'],
   'table': {'corner': '구리판', 'cols': ['색이 변한 차례(㉠~㉤)', '본 것'], 'rows': ['긴 구리판', 'ㄷ자 모양 구리판'],
             'ph': ['예: ㉠→…', '본 그대로 써요'], 'note': '끝까지 변하지 않아도 괜찮아요. 변하는 방향을 봐요.'},
   'note': ('<h3>결과 예 (지도서 273~274쪽)</h3><ul><li>긴 구리판: 가열한 ㉠에서 먼 쪽(㉡→㉢→㉣→㉤)으로 차례로 색이 변한다.</li><li>ㄷ자 구리판: ㉠에서 구리판을 따라 ㉡→㉢→㉣→㉤ 차례로 변하고, 끊어진 곳을 건너 ㉤이 먼저 변하지 않는다.</li></ul>'
            '<h3>더 알아보기 (지도서 276쪽)</h3><p>ㄹ자 구리판, 긴 구멍이 있는 구리판의 한가운데를 가열하면 끊어진 곳을 돌아서 색이 변합니다. 시간이 남으면 보여 주세요.</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 3, 'g': 'cu', 'hd': '모둠별 결과를 모아 봐요',
   'ask': '모둠 단추를 누르고 결과 칸을 눌러 골라요. 다 넣으면 ‘반 전체’를 눌러요.',
   'note': ('<h3>예상 결과 (지도서 273~274쪽)</h3><p>두 구리판 모두 ‘㉠에서 먼 쪽으로’, ㉤은 ‘가장 나중에’ 변합니다(시간 안에 끝까지 변하지 않으면 ‘가장 나중에’로 고르게 합니다).</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 3, 'g': 'cu', 'hd': '우리 예상과 반 전체 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸의 까닭을 써서 붙여요.',
   'f': ['ㄷ자 구리판의 ㉤은 예상과 달랐어요. 왜냐하면 ~', '모둠마다 ~이 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>진행 팁</h3><p>‘㉤이 가까우니 먼저 변한다’고 예상한 모둠에게 끊어진 곳으로는 열이 이동하지 않았다는 점을 결과 그림으로 짚어 줍니다.</p>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 4, 'g': 'cu', 'hd': '고체에서 열은 어떻게 이동할까요?',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 고체에서 열이 어떻게 이동하는지 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 자료를 보니', 'f2': '그래서 고체에서 열은', 'ph': '온도가 ~ 부분에서 ~ 부분으로, 고체 물질을 ~ 이동해요.',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 67쪽',
   'book': '이처럼 온도가 높은 부분에서 온도가 낮은 부분으로 고체 물질을 따라 열이 이동하는 방식을 전도라고 합니다.',
   'note': ('<h3>교과서 문장 전체 (「과학」 67쪽)</h3><p>고체의 한 부분을 가열하면 그 부분의 온도가 높아지고, 가열한 부분에서 온도가 낮은 주변으로 열이 이동해 주변의 온도도 높아집니다. 이처럼 … 전도라고 합니다. (화면 상자에는 마지막 문장만 둡니다.)</p>'
            '<h3>오개념 (지도서 274쪽)</h3><p>“종류가 다른 고체끼리는 열이 이동하지 않는다.” → 맞닿아 있거나 연결되어 있으면 이동합니다. 확인 문제 2번에서 다룹니다.</p>')},
  {'k': 'cards', 't': '생활 속 예', 'min': 4, 'hd': '생활에서 전도를 찾아봐요',
   'ask': '카드를 읽고, 열이 어디에서 어디로 고체를 따라 이동하는지 짝에게 말해 봐요.',
   'cards': [
     {'e': ico(I_SPOON), 't': '국에 담근 금속 숟가락', 'd': '뜨거운 국에 담가 두면 손잡이까지 뜨거워져요.', 's': '「과학」 67쪽 생각이 한눈에'},
     {'e': ico('<ellipse cx="54" cy="64" rx="40" ry="10" fill="#3B3B3B"/><ellipse cx="54" cy="60" rx="34" ry="7" fill="#5A5A5A"/><path d="M92 60 L116 50" stroke="#3B3B3B" stroke-width="6" stroke-linecap="round"/><g fill="#F2A23A"><path d="M40 90 q6 -14 12 0z M58 90 q6 -14 12 0z"/></g>'), 't': '불 위의 철판', 'd': '불이 닿지 않은 곳까지 철판 전체가 뜨거워져요.', 's': '지도서 275쪽 형성 평가'},
     {'e': ico(I_IRON), 't': '다리미', 'd': '뜨거운 바닥이 옷에 닿아 주름을 펴요.', 's': '「과학」 74쪽'},
   ],
   'qs': ['냄비 손잡이를 나무나 플라스틱으로 만드는 까닭을 생각해 봐요.'],
   'note': ('<h3>예상 반응 (지도서 274~275쪽)</h3><p>금속 숟가락: 국에서 숟가락으로, 숟가락을 따라 손잡이 쪽으로 열이 이동합니다. 철판: 불이 닿은 부분에서 주변으로 전도로 이동합니다. 냄비 손잡이 질문은 9차시(단열)와 이어집니다(이 자료).</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 4, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '긴 구리판의 왼쪽 끝을 가열할 때 붙임딱지의 색이 변하는 방향은?', 'o': ['가열한 왼쪽 끝에서 오른쪽으로', '오른쪽 끝에서 가열한 왼쪽 끝으로', '가운데에서 양쪽 끝으로'], 'a': 0,
      'w': '가열한 부분에서 온도가 낮은 먼 쪽으로 열이 이동해요. (지도서 275쪽 형성 평가 1)'},
     {'q': '구리판과 맞닿은 나무 막대처럼 종류가 다른 고체끼리는 열이 이동할까요?', 'o': ['맞닿아 있거나 연결되어 있으면 이동해요.', '같은 종류의 고체끼리만 이동해요.', '고체끼리는 이동하지 않아요.'], 'a': 0,
      'w': '종류가 달라도 맞닿아 있으면 열이 이동해요. (지도서 274쪽 오개념)'},
     {'q': 'ㄷ자 구리판의 한쪽 끝을 가열했어요. 끊어진 곳 바로 건너편 끝은 언제 색이 변할까요?', 'o': ['구리판을 따라 돌아서 가장 나중에', '가까우니까 가장 먼저', '가열한 ㉠과 같은 때에'], 'a': 0,
      'w': '끊어진 곳으로는 열이 이동하지 않고, 구리판을 따라 이동해요. (지도서 274쪽)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1번 형성 평가 1(정답 ㉠ 방향), 2번 오개념, 3번 ㄷ자 구리판 결과. 형성 평가 2(지도서 275쪽): 불 위에 놓은 철판은 전도로 전체가 뜨거워진다.</p>')},
 ],
},
# =====================================================================================
{
 'file': 'u3-l56.html', 'lessonKey': 'sci52-u3-l56', 'short': '5~6차시', 'soop': 'O1',
 'title': '♨️ 액체와 기체에서는 열이 어떻게 이동할까?',
 'sub': SUB + '5~6차시(80분) · 「과학」 68~69쪽 · 「실험관찰」 42~43쪽',
 'goal': '물과 공기를 아래에서 데울 때 잉크의 움직임과 붙임딱지의 색 변화를 관찰하고, 액체와 기체에서 열이 이동하는 방식을 알아봅시다.',
 'grids': {'fluid': FLUID_GRID},
 'groups': 6,
 'photos': {
   'steamer': {'svg': STEAMER, 'name': '불 위의 찜기'},
   'kettle': {'svg': KETTLE, 'name': '바닥만 가열하는 주전자'},
   'inkbox': {'svg': INKBOX, 'name': '물이 든 사각 통 바닥의 잉크와 밀어 넣을 뜨거운 물 컵'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>실험 ①(물)과 실험 ②(공기)를 한 예상 표로 예상합니다.</b> ‘데워진 쪽은 어디로 갈까?’, ‘위쪽에서 먼저 변화가 일어날까?’를 고릅니다(줄 이름·보기는 실험 결과를 말하지 않게 이 자료에서 정함).</li>'
   '<li><b>장치를 차례대로 만들고 조심할 점을 아이들이 고릅니다.</b> 「과학」 68~69쪽·지도서 286~289쪽 차례와 안전(물이 잔잔할 때 잉크를 천천히, 아크릴 통 구멍을 막지 않기)을 설계 카드로 바꾸었습니다.</li>'
   '<li><b>두 실험 결과를 자료판에 모아</b> 결론을 쓰고 ‘대류’라는 낱말을 교과서 문장에서 만납니다. 이어서 냉방기·난로를 어디에 둘지 나눕니다.</li>'
   + flow(['보기-생각하기 5분', '실험 설계 6분', '예상하기 4분', '실험 ① 물 17분', '실험 ② 공기 17분', '우리 반 자료판 5분', '예상과 결과 비교 6분', '근거로 결론 7분', '생활 속 대류 7분', '개념 확인 6분'], 80, '도입 10분·전개 60분·정리 10분, 285쪽') +
   '<li>진행 팁: 뜨거운 물(60~70 °C)은 실험 ① 직전에 나눠 줍니다. 실험 ②는 붙임딱지 길이(2 cm × 32 cm)를 미리 잘라 두면 시간이 줄어듭니다.</li>'
   '<li>「과학」 68~69쪽 · 「실험관찰」 42~43쪽 · 지도서 284~295쪽</li></ul>'
   '<h3>학습 목표 (지도서 284쪽)</h3><ul><li>액체와 기체에서 열의 이동으로 나타나는 현상을 관찰할 수 있다.</li><li>액체와 기체에서 열이 이동하는 방식을 설명할 수 있다.</li></ul>'
   '<h3>준비물 (「과학」 68~69쪽 · 지도서 284쪽)</h3><ul><li>실험 ①: 투명한 사각 통(12 × 6 × 7 cm), 컵 3개, 필름 2장, 물, 뜨거운 물(60~70 °C), 스포이트, 보라색 도장용 잉크(약 0.2 mL)</li>'
   '<li>실험 ②: 고온용 열 변색 붙임딱지(2 × 32 cm), 구멍 뚫린 아크릴 통, 초, 점화기</li><li>개인별: 실험복, 보안경, 안전 장갑</li></ul>'
   '<h3>차시 평가 (지도서 288쪽)</h3><ul><li>관찰 평가·구술 평가: 온도가 높아진 물질은 위로 올라가고 낮은 물질은 아래로 내려오며 열이 이동함을 설명할 수 있는지 본다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['03'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '보기-생각하기', 'min': 5, 'hd': '아래에서만 불을 지펴도 찜기 위층 만두까지, 주전자의 물 전체가 뜨거워지는 까닭은?',
   'ask': '그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'steamer', 'cap': '그림 ①', 'sub': '불 위의 찜기'}, {'p': 'kettle', 'cap': '그림 ②', 'sub': '바닥만 가열하는 주전자'},
             {'p': 'inkbox', 'cap': '그림 ③', 'sub': '실험 ① 장치'}],
   'f': ['그림 ~에 ~이 보여요.', '아래에서 데우면 ~할 것 같아요.', '물이나 공기에서 열은 ~?'],
   'note': ('<h3>발문 (지도서 285쪽 도입)</h3><ul><li>찜기 안의 만두가 골고루 잘 익을 수 있는 까닭은 무엇일까요?</li><li>주전자의 바닥만 가열해도 물 전체가 끓는 까닭은 무엇일까요?</li></ul>'
            '<p>그림 ③은 이 자료에서 그린 실험 ① 장치 그림입니다. 잉크가 움직인 모습은 그리지 않았습니다. 실험 ② 아크릴 통은 실물로 보여 주세요(화면 한 쪽에 그림 넷이 들어가지 않아 뺌).</p>')},
  {'k': 'design', 't': '실험 설계', 'min': 6, 'hd': '물과 공기를 아래에서 데우며 어떻게 관찰할까요?',
   'ask': '실험 ①과 ②에서 할 것을 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 실험 ① 물: 무엇을 어떻게 할까요? (여러 개 골라요)',
      'items': [
        {'x': '필름 위에 컵 두 개를 뒤집어 받침대를 만들고 사각 통에 물을 ¾쯤 넣기', 'ok': True, 'w': '통 아래로 뜨거운 물 컵을 밀어 넣을 자리를 만들어요. (「과학」 68쪽)'},
        {'x': '물이 흔들리지 않을 때 스포이트로 바닥 한가운데에 잉크를 천천히 조금 넣기', 'ok': True, 'w': '물이 흔들리면 잉크가 저절로 퍼져 관찰하기 어려워요. (지도서 285쪽)'},
        {'x': '잉크 바로 아래에 뜨거운 물이 든 컵을 밀어 넣기', 'ok': True, 'w': '잉크가 있는 곳의 물만 데워요. (「과학」 68쪽)'},
        {'x': '잉크를 넣고 유리 막대로 저어 섞기', 'ok': False, 'w': '저으면 데워서 생긴 움직임인지 알 수 없어요.'},
      ]},
     {'q': '② 실험 ② 공기: 무엇을 어떻게 할까요? (여러 개 골라요)',
      'items': [
        {'x': '붙임딱지를 접어 아크릴 통 안쪽 벽에 닿지 않게 끝부분만 붙이기', 'ok': True, 'w': '벽이 아니라 공기의 온도 변화를 봐요. (「과학」 69쪽)'},
        {'x': '촛불을 통 한가운데에 두고 통을 움직이지 않기', 'ok': True, 'w': '촛불 위 공기의 움직임을 봐요. (지도서 286쪽)'},
        {'x': '열이 새지 않게 아크릴 통의 구멍을 막기', 'ok': False, 'w': '구멍을 막으면 촛불이 꺼져요. 구멍은 막지 않아요. (지도서 286쪽)'},
        {'x': '실험복·보안경·안전 장갑을 착용하고, 촛불은 반드시 끄기', 'ok': True, 'w': '불과 뜨거운 물을 다뤄요. (「과학」 68~69쪽)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>교과서 근거 (「과학」 68~69쪽 · 지도서 285~286쪽)</h3><ul><li>실험 ①: 필름 위에 컵 두 개를 뒤집어 받침대를 만들고, 사각 통에 물을 ¾ 정도 넣는다. 물이 흔들리지 않을 때 스포이트로 바닥 한가운데에 잉크를 천천히 넣고, 잉크 바로 아래에 뜨거운 물이 든 컵을 밀어 넣는다.</li>'
            '<li>실험 ②: 열 변색 붙임딱지를 접어 구멍 뚫린 아크릴 통 안쪽 벽에 닿지 않도록 끝만 붙이고, 촛불을 한가운데에 둔다. 구멍은 막지 않는다(촛불이 타는 데 공기가 필요함).</li></ul>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 4, 'g': 'fluid', 'hd': '물과 공기를 아래에서 데우면 어떻게 될까요?',
   'ask': '두 실험 모두 칸을 눌러 예상을 골라요. 그렇게 예상한 까닭도 붙여요.',
   'ph': '데워진 물(공기)은 ~할 것 같아요. 왜냐하면 ~',
   'tip': '그림 ①의 찜기 위층과 그림 ②의 주전자를 떠올려 봐요.',
   'note': ('<h3>발문 (지도서 285쪽 전개 1)</h3><ul><li>잉크 바로 아래에 뜨거운 물이 든 컵을 밀어 넣으면 잉크는 어떻게 움직일지 예상해 볼까요?</li><li>촛불을 켜면 아크릴 통 안 붙임딱지의 어느 부분 색이 먼저 변할지 예상해 볼까요?</li></ul>'
            '<p>‘위에서 먼저 일어나는 일’ 칸: 실험 ①은 잉크가 위쪽에 먼저 닿는지, 실험 ②는 붙임딱지 윗부분 색이 먼저 변하는지로 결과를 넣습니다(이 자료).</p>')},
  {'k': 'lab', 't': '실험 ① 물', 'min': 17, 'hd': '실험 ① 뜨거운 물 컵을 밀어 넣고 잉크의 움직임을 관찰해요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 잉크가 움직인 모습을 표에 써요.',
   'list': ['① 필름 위에 컵 두 개를 뒤집어 받침대를 만들어요.',
            '② 사각 통에 물을 ¾쯤 넣고 받침대에 올려요.',
            '③ 물이 흔들리지 않을 때 바닥 한가운데에 잉크를 천천히 조금 넣어요.',
            '④ 잉크 바로 아래에 뜨거운 물이 든 컵을 밀어 넣어요.',
            '⑤ 잉크가 움직이는 모습을 화살표로 나타내요.'],
   'safe': [SAFE_LAB, '뜨거운 물을 다룰 때 화상에 조심해요.', '잉크가 눈이나 피부에 튀면 흐르는 물로 씻어요.'],
   'table': {'corner': '관찰한 때', 'cols': ['잉크의 움직임'], 'rows': ['컵을 밀어 넣은 직후', '조금 지난 뒤'],
             'ph': ['본 그대로 써요'], 'note': '「실험관찰」 42쪽에 화살표로도 나타내요.'},
   'note': ('<h3>결과 예 (지도서 286쪽)</h3><p>잉크가 위로 올라가 수면 가까이에서 옆으로 퍼지고, 시간이 지나면 다시 아래로 내려옵니다. 온도가 높아진 물이 위로 올라가고, 온도가 낮은 물이 아래로 밀려 내려오면서 물 전체로 열이 이동합니다.</p>'
            '<h3>오개념 (지도서 287쪽)</h3><p>“잉크의 움직임과 붙임딱지의 색 변화가 열이다.” → 열은 눈에 보이지 않습니다. 잉크는 물의 움직임을 보여 주는 도구입니다.</p>'
            '<h3>참고 (지도서 289쪽)</h3><p>뜨거운 물·차가운 물 컵을 양쪽에 두고 두 색의 잉크를 넣는 활동을 더 해 볼 수 있습니다.</p>')},
  {'k': 'lab', 't': '실험 ② 공기', 'min': 17, 'hd': '실험 ② 촛불을 켜고 아크릴 통 안 붙임딱지의 색 변화를 관찰해요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 색이 변한 차례를 표에 써요.',
   'list': ['① 붙임딱지를 접어 아크릴 통 안쪽 벽에 닿지 않게 끝만 붙여요.',
            '② 초를 통 한가운데에 놓고 불을 붙여요.',
            '③ 아크릴 통을 덮고 움직이지 않아요.',
            '④ 붙임딱지의 어느 부분 색이 먼저 변하는지 관찰해요.',
            '⑤ 촛불을 끄고 통이 식은 뒤 정리해요.'],
   'safe': [SAFE_LAB, '아크릴 통의 구멍은 막지 않아요.', '환기가 잘되는 곳에서 하고, 촛불은 반드시 꺼요.'],
   'table': {'corner': '붙임딱지', 'cols': ['색이 변한 차례'], 'rows': ['윗부분', '가운데', '아랫부분'],
             'ph': ['예: 첫째'], 'note': '「실험관찰」 43쪽에도 써요.'},
   'note': ('<h3>결과 예 (지도서 286쪽, 291쪽 탐구 결과 그림)</h3><p>붙임딱지 윗부분의 색이 먼저 변하고 점점 아래로 변합니다(차례는 교과서 버전 앱·탐구 실험관과 같게 적음 — 지도서 글에는 화살표 그림만 있음). 촛불 위 온도가 높아진 공기가 위로 올라가고, 온도가 낮은 공기가 아래로 밀려 내려오면서 통 안 공기 전체로 열이 이동합니다.</p>'
            '<h3>참고 (지도서 288쪽)</h3><p>향 연기를 넣은 상자로 공기의 움직임을 보여 줄 수도 있습니다.</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 5, 'g': 'fluid', 'hd': '두 실험의 모둠별 결과를 모아 봐요',
   'ask': '모둠 단추를 누르고 두 줄의 결과 칸을 눌러 골라요. 다 넣으면 ‘반 전체’를 눌러요.',
   'note': ('<h3>예상 결과 (지도서 286쪽)</h3><p>두 실험 모두 ‘위로 올라가요’, ‘있어요’. 잉크가 옆으로 퍼진 것을 먼저 본 모둠은 ‘옆으로만 퍼져요’를 고를 수 있습니다 — 퍼지기 전에 어디로 움직였는지 다시 떠올리게 합니다.</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 6, 'g': 'fluid', 'hd': '우리 예상과 반 전체 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸의 까닭을 써서 붙여요.',
   'f': ['~은 예상과 달랐어요. 왜냐하면 ~', '모둠마다 ~이 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>진행 팁</h3><p>물과 공기의 결과가 같은 모양이라는 점(데워진 쪽이 위로, 차가운 쪽이 아래로)을 묶어 보게 하면 결론으로 바로 이어집니다.</p>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 7, 'g': 'fluid', 'hd': '액체와 기체에서 열은 어떻게 이동할까요?',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 물과 공기에서 열이 어떻게 이동하는지 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 자료를 보니', 'f2': '그래서 액체와 기체에서 열은', 'ph': '온도가 높아진 물질이 ~ 올라가고, 온도가 낮은 물질이 ~ 내려오면서 이동해요.',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 69쪽',
   'book': '액체나 기체와 같은 물질을 가열할 때, 온도가 높아진 물질이 위로 올라가고 온도가 낮은 물질이 아래로 내려가면서 열이 이동하는 방식을 대류라고 합니다.',
   'note': ('<h3>발문 (지도서 287쪽 정리)</h3><ul><li>액체와 기체에서 열은 어떻게 이동하나요? — 온도가 높아진 물질이 위로 올라가고 온도가 낮은 물질이 아래로 내려가는 과정을 되풀이하며 열이 이동합니다.</li></ul>'
            '<p>「과학」 69쪽 생각이 한눈에 1번 정답은 ‘대류’입니다.</p>')},
  {'k': 'sort', 't': '생활 속 대류', 'routine': '우리 주변에서 찾기', 'min': 7, 'hd': '방 전체를 따뜻하게(시원하게) 하려면 어디에 두면 좋을까요?',
   'ask': '카드를 읽고 알맞은 칸을 눌러요. 데워진 공기와 차가워진 공기가 어디로 가는지 떠올려요.',
   'items': [
     {'e': sico(I_AIRCON), 'x': '거실의 냉방기', 'k': 'top', 'w': '차가워진 공기가 아래로 내려가 방 전체가 시원해져요. (「과학」 69쪽 생각이 한눈에 2)'},
     {'e': sico(I_HEATER), 'x': '거실의 전기난로', 'k': 'bot', 'w': '데워진 공기가 위로 올라가 방 전체가 따뜻해져요. (이 자료, 지도서 287쪽 형성 평가 1과 이어서)'},
     {'e': sico(I_POT), 'x': '냄비의 물을 끓일 때 가열하는 곳', 'k': 'bot', 'w': '아래에서 데운 물이 위로 올라가 물 전체가 끓어요. (지도서 287쪽 형성 평가 2)'},
     {'e': sico(I_STEAM), 'x': '찜기에서 불을 지피는 곳', 'k': 'bot', 'w': '아래에서 데워진 수증기가 위로 올라가 위층까지 익어요. (지도서 285쪽)'},
   ],
   'bins': [{'k': 'top', 'n': '위쪽에 두면 좋아요', 'e': '', 'c': '#2F74E0', 'c2': '높은 곳'},
            {'k': 'bot', 'n': '아래쪽에 두면 좋아요', 'e': '', 'c': '#B4610F', 'c2': '낮은 곳'}],
   'note': ('<h3>근거 (「과학」 69쪽 · 지도서 287쪽)</h3><p>냉방기를 위쪽에 설치하는 까닭: 온도가 낮아진 공기는 아래로 내려가고 온도가 높은 공기는 위로 올라가며 방 전체가 시원해진다. 전기난로를 바닥 가까이에 두는 카드는 이 자료에서 더한 것입니다.</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 6, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '방 안에서 전기난로를 켰을 때의 설명으로 옳지 않은 것은?', 'o': ['따뜻해진 공기가 계속 아래로 내려가요.', '따뜻해진 공기는 위로 올라가요.', '시간이 지나면 방 안 전체가 따뜻해져요.'], 'a': 0,
      'w': '온도가 높아진 공기는 위로 올라가요. (지도서 287쪽 형성 평가 1)'},
     {'q': '실험에서 본 잉크의 움직임과 붙임딱지의 색 변화는 무엇일까요?', 'o': ['보이지 않는 열의 이동을 보여 주는 도구예요.', '눈에 보이는 열 그 자체예요.', '열과 아무 관계가 없어요.'], 'a': 0,
      'w': '열은 눈에 보이지 않아요. 잉크와 붙임딱지는 열의 이동을 보여 줘요. (지도서 287쪽 오개념)'},
     {'q': '냄비의 물을 빨리 끓이려면 어디를 가열해야 할까요?', 'o': ['냄비의 아랫부분', '냄비의 윗부분', '어디를 가열해도 똑같아요'], 'a': 0,
      'w': '아래에서 데워진 물이 위로 올라가고 차가운 물이 내려오며 물 전체가 데워져요. (지도서 287쪽 형성 평가 2)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1번 형성 평가 1(정답 ④ ‘따뜻한 공기가 계속 아래로’), 2번 오개념(287쪽), 3번 형성 평가 2(냄비 아랫부분 가열)입니다.</p>')},
 ],
},
# =====================================================================================
{
 'file': 'u3-l7.html', 'lessonKey': 'sci52-u3-l7', 'short': '7차시', 'soop': 'O1',
 'title': '☀️ 빛에 의해 열이 이동할 수 있을까?',
 'sub': SUB + '7차시 · 「과학」 70~73쪽 · 「실험관찰」 44~45쪽',
 'goal': '햇빛이 비치는 곳과 비치지 않는 곳에서 검은색 판의 온도를 재어 견주고, 빛에 의해 열이 이동하는 방식을 알아봅시다.',
 'grids': {'sun': SUN_GRID},
 'groups': 6,
 'photos': {
   'sunny': {'svg': SUNNY, 'name': '햇빛이 강한 날 운동장'},
   'panels': {'svg': PANELS, 'name': '검은색 판 두 장 ㉮·㉯와 그늘'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>두 판의 처음 온도를 그늘에서 같게 맞추고</b>, 1분 뒤 온도를 직접 재어 견줍니다.</li>'
   '<li><b>공정하게 견주는 방법을 아이들이 고릅니다.</b> 「과학」 70쪽 차례와 지도서 296·298쪽 유의점(그림자가 판을 가리지 않게, 같은 시간)을 설계 카드로 바꾸었습니다.</li>'
   '<li><b>모둠 결과와 여러 장소 측정을 모아</b> 결론을 쓰고 ‘복사’라는 낱말을 교과서 문장에서 만납니다.</li>'
   + flow(['보기-생각하기 3분', '실험 설계 4분', '예상하기 3분', '실험하기 12분', '우리 반 자료판 3분', '예상과 결과 비교 3분', '근거로 결론 4분', '복사로 열이 이동하는 예 4분', '개념 확인 4분'], 40, '도입 5분·전개 30분·정리 5분, 297쪽') +
   '<li>진행 팁: 비가 오면 열 전구로 대신합니다(지도서 301쪽 예: 처음 23.4 °C → 1분 뒤 빛을 받은 판 41.9 °C, 받지 않은 판 23.4 °C). 「과학」 72~73쪽 과학관·지능형 과학실 ON 체험은 과제로 안내할 수 있습니다.</li>'
   '<li>「과학」 70~73쪽 · 「실험관찰」 44~45쪽 · 지도서 296~303쪽</li></ul>'
   '<h3>학습 목표 (지도서 296쪽)</h3><ul><li>빛에 의해 열이 이동하는 현상을 관찰할 수 있다.</li><li>빛에 의해 열이 이동하는 방식을 설명할 수 있다.</li></ul>'
   '<h3>준비물 (「과학」 70쪽)</h3><ul><li>검은색 판 2장, 적외선 온도계, 초시계, 햇빛 보안경</li></ul>'
   '<h3>차시 평가 (지도서 300쪽)</h3><ul><li>실험·실습 평가: 검은색 판의 온도를 바르게 재고, 온도 차이를 빛에 의한 열의 이동으로 설명할 수 있는지 본다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['03'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '보기-생각하기', 'min': 3, 'hd': '햇빛이 강한 날은 왜 더울까요?',
   'ask': '그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'sunny', 'cap': '그림 ①', 'sub': '햇빛이 강한 날 운동장'}, {'p': 'panels', 'cap': '그림 ②', 'sub': '오늘 쓸 검은색 판 두 장'}],
   'f': ['그림 ~에 ~이 보여요.', '햇빛을 받으면 ~할 것 같아요.', '햇빛과 열은 ~?'],
   'note': ('<h3>발문 (지도서 297쪽 도입)</h3><ul><li>햇빛이 강한 날은 왜 더울까요? — 햇빛이 열의 이동과 관련 있는 것 같습니다.</li></ul>')},
  {'k': 'design', 't': '실험 설계', 'min': 4, 'hd': '햇빛이 비치는 곳과 비치지 않는 곳의 검은색 판 온도를 어떻게 견줄까요?',
   'ask': '해 볼 것과 공정하게 견주려고 지킬 것을 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 무엇을 해 볼까요? (여러 개 골라요)',
      'items': [
        {'x': '그늘에서 두 판의 처음 온도 재기', 'ok': True, 'w': '처음 온도가 같아야 견줄 수 있어요. (「과학」 70쪽)'},
        {'x': '판 ㉮는 햇빛이 비치는 곳에서, 판 ㉯는 그늘에서 들기', 'ok': True, 'w': '햇빛을 받는지만 다르게 해요. (「과학」 70쪽)'},
        {'x': '1분 뒤 적외선 온도계로 두 판의 온도 재기', 'ok': True, 'w': '같은 시간이 지난 뒤 견줘요. (「과학」 70쪽)'},
        {'x': '햇빛을 맨눈으로 보며 판의 방향 맞추기', 'ok': False, 'w': '햇빛을 직접 보지 않아요. 햇빛 보안경을 써요. (지도서 298쪽 안전)'},
      ]},
     {'q': '② 공정하게 견주려면 무엇을 지킬까요? (여러 개 골라요)',
      'items': [
        {'x': '두 판을 같은 시간(1분) 동안 들기', 'ok': True, 'w': '시간이 다르면 햇빛 때문인지 알 수 없어요. (「과학」 70쪽)'},
        {'x': '내 그림자가 판 ㉮를 가리지 않게 들기', 'ok': True, 'w': '그림자가 가리면 햇빛을 받지 못해요. (지도서 296쪽)'},
        {'x': '판 ㉮만 바닥에 내려놓고, 판 ㉯는 손으로 들기', 'ok': False, 'w': '두 판을 같은 방법으로 들어요. 바닥의 온도가 판에 영향을 줄 수 있어요.'},
        {'x': '다시 할 때는 두 판을 그늘에 두어 온도를 같게 하기', 'ok': True, 'w': '처음 온도를 다시 맞춰요. (지도서 296쪽)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>교과서 근거 (「과학」 70쪽 · 지도서 296·298쪽)</h3><ul><li>그늘에서 두 판의 온도를 잰 뒤, 한 장은 햇빛이 비치는 곳에서, 한 장은 비치지 않는 곳에서 들고 1분 뒤 두 판의 온도를 잰다.</li>'
            '<li>그림자가 판을 가리지 않게 하고, 다시 실험할 때는 두 판을 그늘에 두어 온도가 같아지게 한다. ‘판 ㉮만 바닥에’ 카드는 이 자료에서 더한 것입니다.</li></ul>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 3, 'g': 'sun', 'hd': '1분 뒤 두 판의 온도는 어떻게 될까요?',
   'ask': '표의 칸을 눌러 예상을 골라요. 그렇게 예상한 까닭도 붙여요.',
   'ph': '판 ㉮는 ~, 판 ㉯는 ~할 것 같아요. 왜냐하면 ~',
   'tip': '여름날 햇볕 아래와 나무 그늘에 서 있었던 때를 떠올려 봐요.',
   'note': ('<h3>발문 (지도서 297쪽 전개)</h3><ul><li>햇빛이 비치는 곳과 비치지 않는 곳에서 든 검은색 판의 온도는 어떻게 다를지 예상해 볼까요?</li></ul>')},
  {'k': 'lab', 't': '실험하기', 'min': 12, 'hd': '두 판의 온도를 재고, 여러 장소의 온도도 재요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 잰 온도를 표에 써요.',
   'list': ['① 그늘에서 두 판의 처음 온도를 재요.',
            '② 판 ㉮는 햇빛이 비치는 곳, 판 ㉯는 그늘에서 들어요.',
            '③ 1분 뒤 두 판의 온도를 적외선 온도계로 재요.',
            '④ 운동장 바닥·계단·건물 벽에서 햇빛이 비치는 곳과 비치지 않는 곳의 온도를 재요.'],
   'safe': ['햇빛을 직접 바라보지 않고 햇빛 보안경을 써요.', '적외선 온도계의 레이저 빛이 사람의 눈을 향하지 않게 해요.', '장소를 옮길 때 뛰지 않고 질서 있게 움직여요.'],
   'table': {'corner': '잰 곳', 'cols': ['햇빛이 비치는 곳(°C)', '비치지 않는 곳(°C)'], 'rows': ['검은색 판(1분 뒤)', '운동장 바닥', '계단', '건물 벽'],
             'ph': ['예: 20.5', '예: 20.5'], 'note': '측정 시각과 장소에 따라 모둠마다 값이 달라요. 잰 값을 그대로 써요.'},
   'note': ('<h3>결과 예 (지도서 298~299쪽)</h3><ul><li>그늘에서 두 판 17.5 °C → 1분 뒤 햇빛 26.7 °C, 그늘 17.8 °C</li><li>운동장 바닥 25.1 / 17.3, 계단 26.3 / 17.7, 건물 벽 25.4 / 17.5 °C(햇빛 / 그늘)</li></ul>'
            '<h3>안전 (지도서 298쪽)</h3><p>햇빛을 직접 보지 않게 하고, 레이저 빛이 눈을 향하지 않게 합니다. 교실 밖으로 이동할 때 모둠끼리 질서 있게 움직입니다.</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 3, 'g': 'sun', 'hd': '모둠별 결과를 모아 봐요',
   'ask': '모둠 단추를 누르고, 온도 변화를 고르고 처음·1분 뒤 온도를 써요. 다 넣으면 ‘반 전체’를 눌러요.',
   'note': ('<h3>예상 결과 (지도서 298쪽)</h3><p>판 ㉮는 온도가 높아지고(17.5 → 26.7 °C), 판 ㉯는 거의 그대로입니다(17.5 → 17.8 °C).</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 3, 'g': 'sun', 'hd': '우리 예상과 반 전체 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸의 까닭을 써서 붙여요.',
   'f': ['판 ~은 예상과 달랐어요. 왜냐하면 ~', '모둠마다 ~이 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>진행 팁</h3><p>판 ㉯도 조금(0.3 °C쯤) 높아질 수 있습니다. 판 ㉮와 얼마나 차이가 나는지 견주게 합니다.</p>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 4, 'g': 'sun', 'hd': '햇빛이 비친 판의 온도가 높아진 까닭은 무엇일까요?',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 판 ㉮의 온도가 높아진 까닭을 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 자료를 보니', 'f2': '그래서 판 ㉮의 온도가 높아진 까닭은', 'ph': '~에 의해 열이 이동했기 때문이에요.',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 71쪽',
   'book': '햇빛을 받으면 그늘에 있을 때보다 몸이 더 따뜻해집니다. 이것은 햇빛에 의해 열이 이동했기 때문입니다. 이처럼 빛에 의해 열이 이동하는 방식을 복사라고 합니다.',
   'note': ('<h3>진행 팁</h3><p>전도·대류는 물질을 따라 열이 이동하지만, 복사는 물질 없이 빛에 의해 열이 이동한다는 점을 견주어 줍니다(지도서 299쪽 오개념). 「과학」 71쪽 생각이 한눈에 1번 정답은 ‘빛’입니다.</p>')},
  {'k': 'sort', 't': '복사로 열이 이동하는 예', 'routine': '우리 주변에서 찾기', 'min': 4, 'hd': '빛에 의해 열이 이동하는 예를 찾아요',
   'ask': '카드를 읽고 알맞은 칸을 눌러요.',
   'items': [
     {'e': sico(I_SUNWIN), 'x': '햇빛이 비친 곳이 따뜻해져요', 'k': 'yes', 'w': '햇빛에 의해 열이 이동해요. (「과학」 71쪽)'},
     {'e': sico(I_BULB), 'x': '보온 등 아래 음식이 따뜻하게 유지돼요', 'k': 'yes', 'w': '보온 등의 빛에 의해 열이 이동해요. (「과학」 71쪽)'},
     {'e': sico(I_FIRE), 'x': '모닥불 가까이 가면 따뜻해요', 'k': 'yes', 'w': '모닥불의 빛에 의해 열이 이동해요. (지도서 300쪽 형성 평가 2)'},
     {'e': sico(I_SPOON), 'x': '국에 담근 숟가락 손잡이가 뜨거워져요', 'k': 'no', 'w': '숟가락(고체)을 따라 열이 이동해요. 전도예요. (4차시)'},
     {'e': sico(I_KETTLE), 'x': '주전자의 물 전체가 끓어요', 'k': 'no', 'w': '데워진 물이 위로 올라가며 열이 이동해요. 대류예요. (5~6차시)'},
   ],
   'bins': [{'k': 'yes', 'n': '빛에 의해 이동해요', 'e': '', 'c': '#B4610F', 'c2': '복사'},
            {'k': 'no', 'n': '물질을 따라 이동해요', 'e': '', 'c': '#2F74E0', 'c2': '전도·대류'}],
   'note': ('<h3>근거 (「과학」 71쪽 · 지도서 299·300쪽)</h3><p>복사로 열이 이동하는 예: 햇빛, 보온 등, 난로. 열 전구의 빛이 비치는 곳이 따뜻해지는 것도 복사입니다(생각이 한눈에 2).</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 4, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '복사를 바르게 설명한 것은?', 'o': ['빛에 의해 열이 이동하는 방식이에요.', '고체 물질을 따라 열이 이동하는 방식이에요.', '데워진 공기가 위로 올라가며 열이 이동하는 방식이에요.'], 'a': 0,
      'w': '복사는 빛에 의해 열이 이동하는 방식이에요. (「과학」 71쪽)'},
     {'q': '열 전구의 빛이 비치는 부분이 따뜻해지는 까닭은?', 'o': ['열 전구의 빛에 의해 열이 이동하기 때문이에요.', '열 전구 주변 공기가 아래로 내려가기 때문이에요.', '열 전구와 판이 맞닿아 있기 때문이에요.'], 'a': 0,
      'w': '빛에 의해 열이 이동하는 복사예요. (「과학」 71쪽 생각이 한눈에 2)'},
     {'q': '검은색 판 실험에서 공정하게 견주려고 지킨 것은?', 'o': ['두 판을 같은 시간 동안 들기', '판 ㉮만 오래 들기', '판 ㉮에 그림자를 드리우기'], 'a': 0,
      'w': '햇빛을 받는지만 다르게 하고 나머지는 같게 해요. (「과학」 70쪽)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1번 형성 평가 1(지도서 300쪽 — 원래 ‘옳은 것 두 가지(④·⑤)’ 문항을 정답 하나인 문항으로 바꿈), 2번 생각이 한눈에 2, 3번 실험 차례. 형성 평가 2: 모닥불 근처가 따뜻한 까닭 — 모닥불의 빛에 의해 열이 이동(복사).</p>')},
 ],
},
# =====================================================================================
{
 'file': 'u3-l8.html', 'lessonKey': 'sci52-u3-l8', 'short': '8차시', 'soop': 'O2',
 'title': '🔄 여러 방식으로 이동하는 열',
 'sub': SUB + '8차시 · 「과학」 74~75쪽 · 「실험관찰」 46~47쪽',
 'goal': '생활 속 현상을 전도·대류·복사로 나누고, 열이 이동하는 여러 방식의 특징을 견주어 다양한 방법으로 발표해 봅시다.',
 'grids': {'show': SHOW_GRID},
 'groups': 6,
 'photos': {
   'oven': {'svg': OVEN, 'name': '화덕에서 굽는 생선'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>그림 여섯 장을 전도·대류·복사로 나눕니다</b>(「실험관찰」 46쪽 붙임딱지 활동, 77쪽 붙임딱지).</li>'
   '<li><b>세 방식의 특징을 모둠이 직접 표로 정리하고</b>, 표현 방법(글쓰기·그림·역할놀이)을 골라 발표합니다.</li>'
   '<li><b>발표를 들으며 어떤 방식이 드러났는지 자료판에 모아</b> ‘열은 여러 방식으로 이동한다’는 결론을 씁니다.</li>'
   + flow(['보기-생각하기 3분', '그림 나누기 7분', '특징 비교 7분', '발표 방법 정하기 3분', '발표 준비 7분', '발표·자료판 5분', '근거로 결론 4분', '개념 확인 4분'], 40, '도입 5분·전개 30분·정리 5분, 305쪽') +
   '<li>진행 팁: 열은 한꺼번에 두세 가지 방식으로 이동하는 때가 많습니다. 나누기에서는 그림에서 강조한 모습을 보고 고르게 하고, 다른 방식을 말하는 학생의 생각도 근거가 맞으면 인정합니다(지도서 304쪽 유의점·305쪽 지도 길잡이 1).</li>'
   '<li>「과학」 74~75쪽 · 「실험관찰」 46~47쪽 · 지도서 304~311쪽</li></ul>'
   '<h3>학습 목표 (지도서 304쪽)</h3><ul><li>열이 이동하는 여러 방식의 특징을 비교할 수 있다.</li><li>열이 이동하는 방식이 다양함을 설명할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 304쪽)</h3><ul><li>열의 이동 방식 붙임딱지(「실험관찰」 77쪽), 발표에 쓸 종이·색연필 등</li></ul>'
   '<h3>차시 평가 (지도서 308쪽)</h3><ul><li>구술·발표 평가, 동료 평가: 전도·대류·복사의 특징을 견주어 설명하고 여러 방법으로 표현할 수 있는지 본다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['03'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '보기-생각하기', 'min': 3, 'hd': '화덕에서 생선을 구울 때 열은 어떤 방식으로 이동할까요?',
   'ask': '그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'oven', 'cap': '그림 ①', 'sub': '화덕에서 굽는 생선'}],
   'f': ['그림에서 ~이 보여요.', '생선은 ~에 의해 익을 것 같아요.', '열은 한 가지 방식으로만 ~?'],
   'note': ('<h3>발문 (지도서 305쪽 도입)</h3><ul><li>화덕에서 생선을 구울 때 열은 어떤 방식으로 이동할까요? — 화덕에서는 복사로 열이 이동해 생선이 구워집니다(지도서 예상 반응). 뜨거운 공기가 움직이는 대류를 말하는 학생도 있으면 인정합니다(이 자료).</li></ul>')},
  {'k': 'sort', 't': '그림 나누기', 'routine': '우리 주변에서 찾기', 'min': 7, 'hd': '그림 속 현상에서 열은 어떤 방식으로 이동할까요?',
   'ask': '카드를 하나 누른 뒤 알맞은 칸을 눌러요. 그림에서 강조한 모습을 보고 골라요.',
   'items': [
     {'e': sico(I_IRON), 'x': '다리미로 옷의 주름을 펴요', 'k': 'c', 'w': '뜨거운 다리미 바닥에서 맞닿은 옷으로 열이 이동해요. (「실험관찰」 46쪽)'},
     {'e': sico(I_KETTLE), 'x': '전기 주전자로 물 전체를 데워요', 'k': 'v', 'w': '데워진 물이 위로 올라가며 물 전체로 열이 이동해요. (지도서 305쪽)'},
     {'e': sico(I_SUNWIN), 'x': '창가에 햇빛이 들어 따뜻해요', 'k': 'r', 'w': '햇빛에 의해 열이 이동해요. (「실험관찰」 46쪽)'},
     {'e': sico(I_ICEPACK), 'x': '손목에 얼음주머니를 대요', 'k': 'c', 'w': '손목에서 맞닿은 얼음주머니로 열이 이동해요. (「실험관찰」 46쪽)'},
     {'e': sico(I_STEAM), 'x': '찜기로 만두를 쪄요', 'k': 'v', 'w': '데워진 수증기가 위로 올라가며 열이 이동해요. (「실험관찰」 46쪽)'},
     {'e': sico(I_BULB), 'x': '열 전구를 켜고 가까이 가요', 'k': 'r', 'w': '열 전구의 빛에 의해 열이 이동해요. (지도서 305쪽)'},
   ],
   'bins': [{'k': 'c', 'n': '전도', 'e': '', 'c': '#B4610F', 'c2': '고체를 따라'},
            {'k': 'v', 'n': '대류', 'e': '', 'c': '#2F74E0', 'c2': '액체·기체가 움직이며'},
            {'k': 'r', 'n': '복사', 'e': '', 'c': '#1F8060', 'c2': '빛에 의해'}],
   'note': ('<h3>근거 (「실험관찰」 46쪽 · 지도서 305쪽)</h3><p>다리미(전도), 전기 주전자(대류), 창가 햇빛(복사), 손목 얼음주머니(전도), 찜기(대류), 열 전구(복사). 그림은 이 자료에서 직접 그린 작은 그림입니다.</p>')},
  {'k': 'talk', 't': '특징 비교', 'routine': '견주어 정리하기', 'min': 7, 'hd': '전도·대류·복사의 특징을 견주어 봐요',
   'ask': '모둠에서 의논해 방식마다 ‘어디에서·무엇에 의해’ 열이 이동하는지와 특징을 써서 붙여요.',
   'cols': ['🟧 전도', '🟦 대류', '🟩 복사'],
   'frames': ['전도는 ~에서 ~을 따라 열이 이동해요.', '대류는 ~에서 ~이 움직이며 열이 이동해요.', '복사는 ~에 의해 열이 이동해요.'], 'toBoard': False,
   'note': ('<h3>예상 반응 (지도서 305·306쪽)</h3><ul><li>전도: 고체에서, 온도가 높은 곳에서 낮은 곳으로 물질을 따라 열이 이동한다.</li><li>대류: 액체·기체에서, 온도가 높아진 물질이 위로 올라가고 낮은 물질이 내려오며 이동한다.</li><li>복사: 물질을 거치지 않고 빛에 의해 열이 이동한다.</li></ul>'
            '<h3>이어서 볼 오개념 (7차시, 지도서 299쪽)</h3><p>전도와 대류는 고체·액체·기체를 따라 열이 이동하지만, 복사는 물질 없이 빛에 의해 열이 이동합니다. 복사는 ‘빛에 의해 열이 직접 이동’한다고 정리합니다(지도서 306쪽).</p>')},
  {'k': 'design', 't': '발표 방법 정하기', 'min': 3, 'hd': '어떤 방법으로 발표할까요?',
   'ask': '우리 모둠이 쓸 방법과 지킬 것을 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 어떤 방법으로 표현할 수 있을까요? (여러 개 골라요)',
      'items': [
        {'x': '과학 글쓰기', 'ok': True, 'w': '열의 이동 방식이 나오는 이야기나 일기를 써요. (「실험관찰」 47쪽)'},
        {'x': '그림 그리기', 'ok': True, 'w': '열이 이동하는 모습을 화살표와 함께 그려요. (「실험관찰」 47쪽)'},
        {'x': '역할놀이', 'ok': True, 'w': '친구들이 물질이나 열이 되어 움직임으로 보여 줘요. (「실험관찰」 47쪽)'},
      ]},
     {'q': '② 무엇을 지킬까요? (여러 개 골라요)',
      'items': [
        {'x': '전도·대류·복사 가운데 두 가지 이상의 특징이 드러나게 하기', 'ok': True, 'w': '특징을 견주어 표현해요. (「실험관찰」 47쪽)'},
        {'x': '꾸미기보다 특징이 잘 드러나게 하기', 'ok': True, 'w': '발표의 중심은 열이 이동하는 방식이에요. (이 자료)'},
        {'x': '다른 모둠 발표 때 잘한 점을 구체적으로 칭찬하기', 'ok': True, 'w': '다른 모둠이 어떻게 표현했는지 집중해 들어요. (지도서 306쪽)'},
        {'x': '예쁘게 꾸미는 데 시간을 가장 많이 쓰기', 'ok': False, 'w': '특징이 드러나는지가 더 중요해요.'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>지도서 근거</h3><p>「실험관찰」 47쪽 발표해요: 열이 이동하는 여러 방식의 특징을 과학 글쓰기, 그림 그리기, 역할놀이 등 다양한 방법으로 발표하고, 다른 모둠의 발표에서 잘한 점을 이야기한다(지도서 306쪽).</p>')},
  {'k': 'task', 't': '발표 준비', 'routine': '모둠 발표 준비', 'min': 7, 'hd': '모둠에서 정한 방법으로 발표를 준비해요',
   'ask': '준비하며 한 일에 ☑ 표시해요.',
   'list': ['① 표현할 열의 이동 방식 두 가지 이상을 정해요.', '② 생활 속 예를 하나씩 골라요.', '③ 글·그림·역할을 나누어 준비해요.', '④ 특징이 잘 드러나는지 모둠원과 함께 살펴요.'],
   'tip': '예: “나는 프라이팬! 불에 닿은 부분에서 내 몸을 따라 열이 전해져요.”',
   'note': ('<h3>예상 반응 (지도서 306쪽)</h3><p>우리 모둠은 전도·대류·복사를 모두 그림으로 표현했습니다. 프라이팬(전도), 주전자(대류), 햇빛(복사)을 하루 일기로 썼습니다. 역할놀이 예시는 이 자료에서 만든 것입니다.</p>')},
  {'k': 'board', 't': '발표·자료판', 'min': 5, 'g': 'show', 'hd': '발표를 들으며 어떤 방식이 드러났는지 모아요',
   'ask': '한 모둠이 발표하면 그 모둠의 표현 방법 줄에서 드러난 방식 칸을 눌러요.',
   'note': ('<h3>진행 방법</h3><p>발표를 들은 모둠들이 함께 판단해 넣습니다(이 자료). 한 모둠이 여러 방식을 드러냈으면 여러 칸을 ‘드러났어요’로 넣습니다.</p>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 4, 'g': 'show', 'hd': '우리 생활에서 열은 어떤 방식으로 이동할까요?',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 열이 이동하는 방식을 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 발표를 보니', 'f2': '그래서 열은', 'ph': '~, ~, ~와 같은 여러 방식으로 이동해요.',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 74~75쪽',
   'book': '프라이팬에서는 전도로 열이 이동하여 음식을 익힙니다. 전기 주전자에서는 대류로 물 전체를 데웁니다. 열 전구를 켜고 가까이 가면 복사로 따뜻함을 느낍니다. 이처럼 열이 이동하는 방식은 다양합니다.',
   'evs': ['다리미·얼음주머니는 맞닿은 고체를 따라 열이 이동해요', '전기 주전자·찜기는 데워진 물·수증기가 위로 올라가며 열이 이동해요', '햇빛·열 전구는 빛에 의해 열이 이동해요'],
   'note': ('<h3>교과서 문장 (「과학」 74~75쪽)</h3><p>일상생활에서 열이 이동하는 방식을 다양하게 찾아볼 수 있습니다. 프라이팬에서는 … 이처럼 열이 이동하는 방식은 다양합니다. (화면 상자에는 첫 문장을 뺀 나머지를 둡니다.) 「과학」 74쪽 도입 글 ‘전도, 대류, 복사는 모두 열이 이동하는 방식입니다.’ 지도서 306쪽 정리 예상 반응: 열은 전도, 대류, 복사와 같은 여러 가지 방식으로 이동한다. 생각이 한눈에 1번 정답은 ‘대류’, ‘복사’.</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 4, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '프라이팬이 뜨겁게 달궈져 전이 익는 것은 어떤 방식일까요?', 'o': ['전도', '대류', '복사'], 'a': 0,
      'w': '불에 닿은 프라이팬을 따라, 맞닿은 전으로 열이 이동해요. (지도서 307쪽 형성 평가 2)'},
     {'q': '커튼을 열자 햇빛이 거실을 비추어 따뜻해졌어요. 어떤 방식일까요?', 'o': ['복사', '전도', '대류'], 'a': 0,
      'w': '햇빛에 의해 열이 이동했어요. (지도서 307쪽 형성 평가 2)'},
     {'q': '대류를 바르게 설명한 것은?', 'o': ['액체나 기체에서 데워진 물질이 위로 올라가며 열이 이동해요.', '고체 물질을 따라 열이 이동해요.', '빛에 의해 열이 이동해요.'], 'a': 0,
      'w': '대류는 액체와 기체에서 열이 이동하는 방식이에요. (「과학」 69쪽)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>형성 평가 1(지도서 307쪽)은 O/X 네 문항(× ○ × ○), 형성 평가 2는 일기의 ㉠ 프라이팬(전도)·㉡ 햇빛(복사)입니다. 화면에서는 정답이 하나인 고르기 문항으로 바꾸었습니다.</p>')},
 ],
},
# =====================================================================================
{
 'file': 'u3-l9.html', 'lessonKey': 'sci52-u3-l9', 'short': '9차시', 'soop': 'O2',
 'title': '🧤 열의 이동을 어떻게 막을까?',
 'sub': SUB + '9차시 · 「과학」 76~77쪽 · 「실험관찰」 48~49쪽',
 'goal': '일상생활에서 단열을 이용하는 사례를 조사해 공유하고, 단열이 우리 생활에 어떻게 쓰이는지 알아봅시다.',
 'grids': {'ins': INS_GRID},
 'groups': 6,
 'photos': {
   'window': {'svg': WINDOW, 'name': '추운 날 닫힌 창문'},
   'flask': {'svg': FLASK, 'name': '보온병과 따뜻한 차·차가운 물'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>조사할 사례와 방법을 아이들이 정합니다.</b> 검색어(단열·보온·단열을 이용하는 예)와 출처 밝히기, 믿을 만한 자료 고르기를 설계 카드로 확인합니다(「과학」 76쪽, 지도서 313쪽).</li>'
   '<li><b>조사 결과를 자료판에 모아</b> 반 전체가 찾은 사례와 단열 재료 수를 보고, 댓글로 새로 안 점을 나눕니다.</li>'
   '<li><b>단열이 잘되는 재료를 직접 고릅니다</b>(냄비 받침대·주방 장갑 재료).</li>'
   + flow(['보기-생각하기 3분', '조사 설계 4분', '조사하기 12분', '공유·자료판 5분', '댓글·새로 안 점 4분', '근거로 결론 4분', '단열이 잘되는 재료 4분', '개념 확인 4분'], 40, '도입 5분·전개 30분·정리 5분, 313쪽') +
   '<li>진행 팁: 조사 결과가 모둠마다 비슷하게 나오기 쉬우므로 검색어·검색 누리집을 다양하게 쓰게 합니다(지도서 313쪽). 단열은 원리보다 ‘생활에서 얻는 쓸모’에 초점을 둡니다. 단열을 전도·대류·복사 가운데 하나로 딱 나누게 하지 않습니다.</li>'
   '<li>「과학」 76~77쪽 · 「실험관찰」 48~49쪽 · 지도서 312~319쪽</li></ul>'
   '<h3>학습 목표 (지도서 312쪽)</h3><ul><li>일상생활에서 단열을 이용하는 사례를 조사하고 설명할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 312쪽)</h3><ul><li>모둠별: 스마트 기기, 학급 공유 플랫폼(「과학」 110쪽 사용법)</li></ul>'
   '<h3>차시 평가 (지도서 315쪽)</h3><ul><li>구술·발표 평가, 자기 평가·동료 평가: 단열을 이용하는 사례를 조사해 설명할 수 있는지 본다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['04'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '보기-생각하기', 'min': 3, 'hd': '추울 때 창문을 닫으면, 보온병을 쓰면 어떤 점이 좋을까요?',
   'ask': '그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'window', 'cap': '그림 ①', 'sub': '추운 날 닫힌 창문'}, {'p': 'flask', 'cap': '그림 ②', 'sub': '보온병과 따뜻한 차·차가운 물'}],
   'f': ['그림 ~에 ~이 보여요.', '창문을 닫으면 ~할 것 같아요.', '보온병은 ~도 ~?'],
   'note': ('<h3>발문 (지도서 313쪽 도입)</h3><ul><li>추울 때 창문을 닫으면 어떤 점이 좋을까요? — 차가운 공기가 실내로 들어오는 것을 막을 수 있습니다.</li><li>보온병을 사용하면 좋은 점은? — 따뜻한 물은 오랫동안 따뜻하게, 차가운 물은 오랫동안 차갑게 마실 수 있습니다.</li><li>열의 이동을 막는 것을 단열이라고 합니다(교과서 차례대로 도입에서 알려 줌).</li></ul>')},
  {'k': 'design', 't': '조사 설계', 'min': 4, 'hd': '단열을 이용하는 사례를 무엇을, 어떻게 조사할까요?',
   'ask': '조사할 것과 조사하는 방법을 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 무엇을 조사할까요? (여러 개 골라요)',
      'items': [
        {'x': '단열을 이용하는 물건이나 장소', 'ok': True, 'w': '생활 속 사례를 찾아요. (「과학」 76쪽)'},
        {'x': '그 사례가 우리 생활에 주는 쓸모', 'ok': True, 'w': '단열로 어떤 유용함을 얻는지에 초점을 둬요. (지도서 313쪽)'},
        {'x': '쓰인 단열 재료', 'ok': True, 'w': '단열이 잘되는 재료를 함께 찾아요. (「과학」 77쪽)'},
        {'x': '자료를 찾은 곳(출처)', 'ok': True, 'w': '출처를 꼭 적어요. (지도서 313쪽)'},
      ]},
     {'q': '② 어떻게 조사할까요? (여러 개 골라요)',
      'items': [
        {'x': '‘단열’, ‘보온’, ‘단열을 이용하는 예’로 검색하기', 'ok': True, 'w': '교과서 추천 검색어예요. (「과학」 76쪽)'},
        {'x': '조사한 내용이 정확한지 확인하기', 'ok': True, 'w': '믿을 만한 자료인지 살펴요. (지도서 313쪽)'},
        {'x': '찾은 글과 사진을 허락 없이 그대로 가져다 쓰기', 'ok': False, 'w': '다른 사람의 창작물을 허락 없이 이용하지 않아요. (「과학」 76쪽)'},
        {'x': '스마트 기기가 뜨거워지거나 타는 냄새가 나도 계속 쓰기', 'ok': False, 'w': '즉시 멈추고 선생님께 알려요. (「과학」 76쪽 안전)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>지도서 근거 (「과학」 76쪽 · 지도서 313쪽)</h3><ul><li>검색어: 단열, 보온, 단열을 이용하는 예 등. 공유 플랫폼 사용법은 「과학」 110쪽.</li><li>단열의 원리보다 일상생활에서 단열을 이용해 어떤 유용함을 얻을 수 있는지에 초점을 두어 조사하게 한다. 모둠 결과를 비슷한 내용끼리 모아 공유할 수 있다.</li></ul>')},
  {'k': 'lab', 't': '조사하기', 'routine': '조사하고 공유 플랫폼에 올리기', 'min': 12, 'hd': '단열을 이용하는 사례를 조사해요',
   'ask': '스마트 기기로 조사해 표에 쓰고, 공유 플랫폼에 올려요. 한 일에 ☑ 표시해요.',
   'list': ['① 검색어로 단열을 이용하는 사례를 찾아요.', '② 어떻게 열의 이동을 막는지, 어떤 쓸모가 있는지 내 말로 정리해요.', '③ 쓰인 단열 재료와 출처를 적어요.', '④ 공유 플랫폼에 올려요.'],
   'safe': ['유해 사이트에 들어가지 않아요.', '스마트 기기에서 열이 나거나 타는 냄새가 나면 바로 멈추고 선생님께 알려요.', '이름·얼굴 같은 개인 정보는 올리지 않아요.'],
   'table': {'corner': '내가 조사한 사례', 'cols': ['조사한 내용'], 'rows': ['사례 이름', '우리 생활에 주는 쓸모', '쓰인 단열 재료', '출처'],
             'ph': ['찾은 것을 써요'], 'note': '「실험관찰」 48쪽에도 써요.'},
   'note': ('<h3>예시 (지도서 313쪽)</h3><ul><li>보온 도시락 — 밥이나 국을 오랫동안 따뜻하게 먹을 수 있다.</li><li>이중창 — 건물 안과 밖 사이의 열의 이동을 막아 건물 안의 온도를 유지하도록 돕는다.</li><li>소방 보호 장비(장갑·방열복·헬멧) — 단열재로 뜨거운 열로부터 소방관을 보호한다.</li><li>아이스박스 — 음료의 온도를 오랫동안 차갑게 유지한다.</li></ul>'
            '<p>조사를 어려워하는 학생은 모둠원의 도움을 받아 함께 조사하게 합니다(지도서 313쪽).</p>')},
  {'k': 'board', 't': '공유·자료판', 'min': 5, 'g': 'ins', 'hd': '모둠별로 조사한 사례를 모아요',
   'ask': '모둠 단추를 누르고, 조사한 사례 줄의 칸을 누른 뒤 찾은 단열 재료 수를 써요. ‘반 전체’에서 많이 조사한 사례를 봐요.',
   'note': ('<h3>진행 방법</h3><p>첫 줄은 음식·음료의 온도를 유지하는 물건을 한데 묶은 것입니다. 줄에 없는 사례(잠수복·겹쳐 입은 옷·주방 장갑·냄비 받침대 등)는 ‘그 밖의 사례’에 넣습니다(이 자료). 단열 재료 예: 스타이로폼, 솜, 공기층, 고무, 나무, 실리콘.</p>')},
  {'k': 'talk', 't': '댓글·새로 안 점', 'min': 4, 'hd': '다른 모둠 자료에 댓글을 달고, 새로 안 점을 써요',
   'ask': '다른 모둠 자료를 보고 바르고 고운 말로 댓글과 새로 알게 된 점을 써서 붙여요.',
   'cols': ['💬 다른 모둠 자료에 단 댓글', '✨ 새롭게 알게 된 점'],
   'frames': ['~이 ~하다는 점이 자세히 적혀 있어 도움이 되었어요.', '~에도 단열이 쓰인다는 것을 새로 알았어요.'], 'toBoard': True,
   'note': ('<h3>예상 반응 (지도서 314쪽)</h3><ul><li>댓글: 아이스박스로 음료수·과일을 차갑게 유지할 수 있다는 점이 자세하게 적혀 있어 도움이 되었다.</li><li>새로 안 점: 소방관이 입는 보호 장비에 단열 기능이 있다는 것을 알게 되었다.</li></ul>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 4, 'g': 'ins', 'hd': '우리는 단열을 어떻게 이용할까요?',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 단열이 무엇이고 생활에서 어떻게 이용하는지 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 조사를 보니', 'f2': '그래서 단열은', 'ph': '열의 ~을 막는 것이고, 예를 들어 ~에 이용해요.',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 76쪽',
   'book': '보온병에 따뜻한 물을 담으면 오랫동안 따뜻하게, 차가운 물을 담으면 오랫동안 차갑게 마실 수 있습니다. 이처럼 열의 이동을 막는 것을 단열이라고 합니다.',
   'note': ('<h3>정리 (지도서 314쪽)</h3><ul><li>창문을 닫아 공기의 움직임을 막고, 여름에는 양산으로 햇빛을 가리며, 겨울에는 옷을 겹쳐 입어 몸의 열이 빠져나가는 것을 막는다.</li><li>냄비 받침대는 냄비의 열이 식탁으로 이동하는 것을 막는다. 잠수복은 몸의 열이 차가운 바닷물로 이동하지 않게 한다.</li></ul>')},
  {'k': 'sort', 't': '단열이 잘되는 재료', 'min': 4, 'hd': '냄비 받침대나 주방 장갑을 만들기 알맞은 재료는?',
   'ask': '카드를 읽고 알맞은 칸을 눌러요.',
   'items': [
     {'e': sico(I_WOOD), 'x': '나무', 'k': 'yes', 'w': '전도가 잘되지 않아 단열이 잘돼요. (지도서 314쪽)'},
     {'e': sico(I_RUBBER), 'x': '고무', 'k': 'yes', 'w': '전도가 잘되지 않아 단열이 잘돼요. (지도서 314쪽)'},
     {'e': sico(I_SILICON), 'x': '실리콘', 'k': 'yes', 'w': '전도가 잘되지 않아 단열이 잘돼요. (지도서 314쪽)'},
     {'e': sico(I_COPPER), 'x': '구리판', 'k': 'no', 'w': '구리판은 열이 잘 이동해요(4차시). 냄비 받침대로 쓰면 식탁이 뜨거워져요.'},
     {'e': sico(I_STEEL), 'x': '금속 숟가락', 'k': 'no', 'w': '금속은 열이 잘 이동해요(4차시).'},
   ],
   'bins': [{'k': 'yes', 'n': '알맞아요', 'e': '', 'c': '#1F8060', 'c2': '열의 이동을 막아요'},
            {'k': 'no', 'n': '알맞지 않아요', 'e': '', 'c': '#B4610F', 'c2': '열이 잘 이동해요'}],
   'note': ('<h3>근거 (지도서 314쪽)</h3><p>고무, 나무, 실리콘 등 전도가 잘되지 않는 재료들이 단열이 잘된다. 금속 숟가락 카드는 이 자료에서 더한 것입니다.</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 4, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '일상생활에서 단열을 이용하는 사례가 아닌 것은?', 'o': ['열이 날 때 얼음주머니를 이마에 대요.', '보온병에 따뜻한 물을 담아요.', '겨울철에 옷을 여러 벌 겹쳐 입어요.'], 'a': 0,
      'w': '얼음주머니는 이마의 열을 옮겨 가게 하는 것이에요. 열의 이동을 막는 것이 아니에요. (지도서 315쪽 형성 평가 1)'},
     {'q': '보온병에 얼음물을 담으면 어떻게 될까요?', 'o': ['오랫동안 차갑게 유지돼요.', '따뜻한 것만 유지되니 금방 미지근해져요.', '얼음물이 따뜻해져요.'], 'a': 0,
      'w': '보온병은 열의 이동을 막아 따뜻한 것도 차가운 것도 오랫동안 유지해요. (지도서 314쪽 오개념)'},
     {'q': '열의 이동을 막는 것을 무엇이라고 할까요?', 'o': ['단열', '대류', '복사'], 'a': 0,
      'w': '「과학」 77쪽 생각이 한눈에 1'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1번 형성 평가 1(정답 ④ 얼음주머니), 2번 오개념(보온병은 따뜻한 것만 유지한다), 3번 생각이 한눈에 1. 형성 평가 2(그림에서 단열 사례 찾기): 겹쳐 입은 옷, 냄비 받침대.</p>')},
 ],
},
# =====================================================================================
{
 'file': 'u3-l1011.html', 'lessonKey': 'sci52-u3-l1011', 'short': '10~11차시', 'soop': 'P',
 'title': '🍠 창의가 팡팡 · 온도를 오랫동안 일정하게 유지하는 장치 만들기',
 'sub': SUB + '10~11차시(80분) · 창의가 팡팡 · 「과학」 78~79쪽 · 「실험관찰」 50~51쪽',
 'goal': '단열이 잘되는 재료를 골라 온도를 오랫동안 일정하게 유지하는 장치를 설계해 만들고, 온도가 유지되는지 확인해 봅시다.',
 'grids': {'keep': KEEP_GRID},
 'groups': 6,
 'photos': {
   'goguma': {'svg': GOGUMA, 'name': '따끈한 군고구마와 아이스크림'},
   'boxdev': {'svg': BOXDEV, 'name': '단열재를 채운 상자 장치'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>재료와 까닭, 설계를 모둠이 정합니다</b>(「실험관찰」 50쪽 계획하기·해 보기 1).</li>'
   '<li><b>장치가 잘 작동하는지 확인하는 방법을 아이들이 고릅니다.</b> 고구마 하나는 장치에, 하나는 그냥 두고 30분 뒤 만져 봅니다(지도서 322쪽 예). 온도계로 재는 것은 선택입니다(지도서 320쪽 유의점).</li>'
   '<li><b>확인 결과를 자료판에 모아</b> 결론을 쓰고, 장치를 소개하며 서로 칭찬합니다.</li>'
   + flow(['보기-생각하기 5분', '재료와 까닭 8분', '확인 방법 정하기 7분', '설계도 10분', '예상하기 3분', '만들고 확인하기 27분', '확인 결과 자료판 6분', '근거로 결론 6분', '소개·칭찬 8분'], 80, '도입 5분·계획하기 30분·해 보기 30분·나누기 15분, 321쪽') +
   '<li>진행 팁: 장치를 다 만든 모둠부터 고구마를 넣고 30분을 잽니다. 기다리는 동안 설계도를 다듬고 소개 글을 씁니다. 뜨거운 고구마 대신 따뜻한 물을 담은 병, 차갑게 유지하기(음료수 캔)로 바꿔도 됩니다(지도서 322쪽 예시 2).</li>'
   '<li>「과학」 78~79쪽 · 「실험관찰」 50~51쪽 · 지도서 320~325쪽</li></ul>'
   '<h3>학습 목표 (지도서 320쪽)</h3><ul><li>온도를 오랫동안 일정하게 유지하는 장치를 창의적으로 만들 수 있다.</li></ul>'
   '<h3>준비물 (「과학」 78쪽 · 지도서 320쪽)</h3><ul><li>모둠별: 이중 골판지 상자 또는 지퍼 달린 두꺼운 가방, 뚜껑 있는 통, 단열재(공기를 채운 포장재·스타이로폼·솜·옥수수 전분 포장재·수면 양말 등), 가위, 테이프, 뜨거운 고구마 2개(이 자료 — 또는 따뜻한 물이 든 병), 온도계(선택)</li></ul>'
   '<h3>차시 평가 (지도서 323쪽)</h3><ul><li>프로젝트 평가, 자기 평가·동료 평가: 장치가 온도를 오랫동안 유지하는 까닭을 단열과 이어 설명하고, 창의적으로 설계했는지 본다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['04'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '보기-생각하기', 'min': 5, 'hd': '군고구마는 오랫동안 따뜻하게, 아이스크림은 오랫동안 녹지 않게 하려면?',
   'ask': '그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'goguma', 'cap': '그림 ①', 'sub': '군고구마와 아이스크림'}, {'p': 'boxdev', 'cap': '그림 ②', 'sub': '단열재를 채운 상자'}],
   'f': ['그림 ~에 ~이 보여요.', '~으로 감싸면 ~할 것 같아요.', '온도를 오랫동안 유지하려면 ~?'],
   'note': ('<h3>발문 (지도서 321쪽 도입)</h3><ul><li>온도를 오랫동안 유지하는 장치가 있다면 어떤 점이 좋을까요? — 길에서 산 군고구마를 집에서도 따뜻하게 먹을 수 있습니다. 아이스크림을 녹지 않게 먼 곳까지 배달할 수 있습니다.</li></ul>')},
  {'k': 'talk', 't': '재료와 까닭', 'routine': '재료 고르기', 'min': 8, 'hd': '단열이 잘될 것 같은 재료와 고른 까닭을 써요',
   'ask': '모둠에서 의논해 단열이 잘될 것 같은 재료를 3가지 이상 고르고, 고른 까닭을 써서 붙여요.',
   'cols': ['🧰 고른 재료', '💭 고른 까닭'],
   'frames': ['우리는 ~, ~, ~을 쓸 거예요.', '~은 ~해서 열의 이동을 막을 것 같아요.'], 'toBoard': False,
   'note': ('<h3>예시 (「과학」 78쪽 · 지도서 321쪽)</h3><p>이중 골판지 상자, 공기를 채운 포장재(뽁뽁이), 스타이로폼, 솜, 뚜껑 있는 통. 단열재란 단열을 하기 위해 쓰는 재료입니다. 주변에서 구할 수 있는 재료를 재활용하게 합니다.</p>')},
  {'k': 'design', 't': '확인 방법 정하기', 'min': 7, 'hd': '우리 장치가 온도를 잘 유지하는지 어떻게 확인할까요?',
   'ask': '확인 방법과 좋은 장치의 조건을 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 어떻게 확인할까요? (여러 개 골라요)',
      'items': [
        {'x': '뜨거운 고구마 하나는 장치에 넣고, 하나는 그냥 두기', 'ok': True, 'w': '장치가 있을 때와 없을 때를 견줘요. (지도서 322쪽)'},
        {'x': '두 고구마를 같은 시간(30분)이 지난 뒤 만져 보기', 'ok': True, 'w': '같은 시간이 지난 뒤 견줘요. (지도서 322쪽)'},
        {'x': '처음에 두 고구마가 비슷하게 뜨겁도록 준비하기', 'ok': True, 'w': '처음이 달라도 결과가 달라져요. (이 자료)'},
        {'x': '온도계로 재어 숫자로 확인하기', 'ok': True, 'w': '온도계로 재면 더 정확하게 견줄 수 있어요. (지도서 320쪽)'},
        {'x': '장치에 넣은 고구마만 만져 보기', 'ok': False, 'w': '견줄 것이 없으면 장치 덕분인지 알 수 없어요.'},
      ]},
     {'q': '② 좋은 장치가 되려면? (여러 개 골라요)',
      'items': [
        {'x': '틈새를 메워 열이 빠져나가지 않게 하기', 'ok': True, 'w': '틈으로 공기가 드나들면 열이 이동해요. (「실험관찰」 51쪽 예)'},
        {'x': '뚜껑을 만들어 열고 닫을 때도 온도가 잘 유지되게 하기', 'ok': True, 'w': '뚜껑을 닫으면 열어 두었을 때보다 온도를 유지하기 좋아요. (지도서 321~322쪽)'},
        {'x': '단열재를 될수록 많이 채워 아주 크게 만들기', 'ok': False, 'w': '단열재를 지나치게 많이 쓰면 생활에서 쓰기 어려워요. (지도서 321쪽)'},
        {'x': '가지고 다니기 쉽게 손잡이를 달기', 'ok': True, 'w': '생활에서 쓸 수 있게 생각해요. (「실험관찰」 50쪽)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>근거 (지도서 320~322쪽)</h3><ul><li>예: 뜨거운 고구마를 하나는 장치에 넣고 다른 하나는 그냥 두었다. 30분 뒤에 두 고구마를 만져 보니 장치에 든 고구마가 더 따뜻했다.</li><li>온도계로 재어 확인할 수도 있다. 기존 장치를 그대로 베끼지 않게 한다. ‘처음에 비슷하게 뜨겁도록’ 카드는 이 자료에서 더한 것입니다.</li></ul>')},
  {'k': 'talk', 't': '설계도', 'routine': '그림과 글로 설계하기', 'min': 10, 'hd': '장치를 그림과 글로 설계해요',
   'ask': '모둠에서 정한 것을 칸에 써서 붙이고, 「실험관찰」 50쪽에 전체 모습과 안쪽 모습을 그려요.',
   'cols': ['🏷️ 장치 이름과 유지할 것', '📦 바깥 상자와 단열재', '✨ 창의적인 부분'],
   'frames': ['우리 장치 ‘~’은 ~을 ~하게 유지해요.', '바깥은 ~, 사이에는 ~을 채워요.', '~해서 다른 장치와 달라요.'], 'toBoard': False,
   'note': ('<h3>예시 (「과학」 78~79쪽 · 지도서 322쪽)</h3><p>예시 1 군고구마를 따뜻하게: 재료 준비 → 통을 단열재로 감싸기 → 상자 안에 단열이 잘되는 재료를 넣어 완성. 예시 2 음료수를 차갑게: 용기를 여러 가지 단열재로 감싸고 가방 안에 단열이 잘되는 재료(수면 양말·솜 등)를 넣어 완성.</p>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 3, 'g': 'keep', 'hd': '30분 뒤 두 고구마를 만지면 어떨까요?',
   'ask': '표의 칸을 눌러 예상을 골라요. 그렇게 예상한 까닭도 붙여요.',
   'ph': '장치에 넣은 고구마는 ~할 것 같아요. 왜냐하면 ~',
   'tip': '우리 장치의 단열재가 열의 이동을 얼마나 막을지 생각해 봐요.',
   'note': ('<p>온도계로 잰 온도 칸은 온도계로 확인한 모둠만 자료판에서 채웁니다(선택).</p>')},
  {'k': 'task', 't': '만들고 확인하기', 'routine': '장치 만들기', 'min': 27, 'hd': '역할을 나누어 장치를 만들고, 온도가 유지되는지 확인해요',
   'ask': '만들며 한 일에 ☑ 표시해요.',
   'list': ['① 역할을 나눠요(감싸기·채우기·뚜껑과 손잡이·시간 재기).', '② 통을 단열재로 감싸요.', '③ 상자 안에 단열이 잘되는 재료를 넣어 완성해요.',
            '④ 고구마 하나는 장치에, 하나는 그냥 두고 30분을 재요(기다리며 소개할 내용을 정해요).', '⑤ 30분 뒤 두 고구마를 만져 보고(온도계로 재고) 기록해요.'],
   'tip': '가위·칼을 쓸 때 다치지 않게 조심하고, 뜨거운 고구마는 장갑을 끼고 다뤄요.',
   'note': ('<h3>교과서 활동 (「과학」 78~79쪽 · 「실험관찰」 51쪽)</h3><ol><li>역할을 나누어 장치를 만든다.</li><li>만든 장치에 물체를 넣어 온도가 오랫동안 일정하게 유지되는지 확인한다.</li></ol>'
            '<h3>안전 (지도서 320쪽)</h3><p>가위·칼 같은 날카로운 도구를 조심해서 씁니다. 뜨거운 고구마·뜨거운 물은 장갑을 끼고 다룹니다.</p>')},
  {'k': 'board', 't': '확인 결과 자료판', 'min': 6, 'g': 'keep', 'hd': '모둠별 확인 결과를 모아 봐요',
   'ask': '모둠 단추를 누르고 두 고구마를 만져 본 느낌을 골라요. 온도계로 쟀으면 숫자도 써요. 다 넣으면 ‘반 전체’를 눌러요.',
   'note': ('<h3>예상 결과 (지도서 322쪽 예)</h3><p>장치에 든 고구마가 그냥 둔 고구마보다 더 따뜻합니다. 차이가 작은 모둠은 틈새·뚜껑·단열재 두께를 함께 살펴보게 합니다.</p>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 6, 'g': 'keep', 'hd': '우리 장치가 온도를 유지한 까닭은 무엇일까요?',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 장치가 온도를 유지할 수 있었던 까닭을 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 자료를 보니', 'f2': '그래서 우리 장치는', 'ph': '~으로 열의 이동을 막아 ~의 온도를 오랫동안 유지했어요.',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 76쪽',
   'book': '열의 이동을 막는 것을 단열이라고 합니다.',
   'note': ('<h3>진행 팁</h3><p>결론에 ‘재료 + 열의 이동을 막음 + 견준 결과’가 들어갔는지 확인합니다 — 차시 평가(장치가 온도를 유지하는 까닭을 설명, 지도서 323쪽). 이 차시에는 새 교과서 결론 문장이 없어 9차시 단열의 뜻을 다시 둡니다(이 자료).</p>')},
  {'k': 'talk', 't': '소개·칭찬', 'min': 8, 'hd': '장치를 소개하고 다른 모둠의 창의적인 부분을 칭찬해요',
   'ask': '우리 장치를 소개하는 말과, 다른 모둠 장치의 창의적인 부분을 칭찬하는 말을 써서 붙여요.',
   'cols': ['📣 우리 장치 소개(재료와 까닭)', '👏 다른 모둠 칭찬(창의적인 부분)'],
   'frames': ['우리 장치는 ~으로 ~해서 온도를 유지해요.', '~ 모둠은 ~해서 창의적이에요.'], 'toBoard': True,
   'note': ('<h3>예상 반응 (「실험관찰」 51쪽 · 지도서 322쪽)</h3><p>통을 여러 겹으로 싸서 만들었다. 열이 빠져나가지 않도록 틈새를 모두 메웠다. 장치를 열고 닫을 때도 온도가 잘 유지되도록 설계했다.</p>'
            '<h3>평가하기 (「실험관찰」 51쪽)</h3><p>장치가 온도를 오랫동안 일정하게 유지할 수 있는 까닭을 설명했나요? 장치를 설계했나요? 창의성이 잘 드러났나요?</p>')},
 ],
},
]
