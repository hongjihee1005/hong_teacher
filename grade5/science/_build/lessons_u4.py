# 5-1 과학 4단원 「우리 몸의 구조와 기능」 · 홍지희 선생님 버전 (실험·탐구 중심)
# 지도서: 「과학 5-1」 교사용 지도서 4단원(지도서 324~397쪽). 틀은 4학년 홍지희 버전(grade4/science/_build/lessons2_u3.py)과 같습니다.
# 넣은 차시: 2 · 3 · 4 · 5 · 6 · 7 · 8차시 · 9~10차시 창의가 팡팡(80분)
#   (1차시 열려라 과학, 11~12차시 과학이 톡톡·배움이 탄탄은 넣지 않음)
# 값은 교과서 버전 앱(_build_tb/src/u4-*)·탐구 실험관(_build/explore/g5body/src/data.js)과 같게:
#   운동 전·직후·5분 쉰 뒤 체온 36.5·36.8·36.6 °C, 1분 맥박 수 65·103·68회(「실험관찰」 61쪽 예, 지도서 379쪽).
# 사진 대신 직접 그린 그림(SVG)을 씁니다. 그림에는 답(줄어들어요·부풀어요 등)을 쓰지 않습니다.
# 학생 화면에는 동맥·정맥·모세혈관·수축·이완·소화액·대장·소장·기관지·신장·땀샘 같은 말을 쓰지 않습니다
# (교과서 낱말: 큰창자·작은창자·숨관·숨관가지·콩팥·‘소화를 돕는 액체’, 지도서 344·354·362·372쪽 유의점).

TOPIC = {
    'key': 'sci51u4',
    'name': '4단원 우리 몸의 구조와 기능',
    'bq': '우리 몸은 어떻게 움직이고, 음식물·혈액·공기·노폐물은 몸속에서 어떻게 이동할까? 건강하게 지내려면 어떻게 해야 할까?',
}

STD = {
    '01': '[6과04-01] 뼈와 근육의 생김새를 관찰하고 모형을 만들어 몸이 움직이는 원리를 설명할 수 있다.',
    '02': '[6과04-02] 소화, 순환, 호흡, 배설기관의 구조와 기능을 알아보고, 우리 몸의 여러 기관이 서로 관련되어 있음을 설명할 수 있다.',
    '03': '[6과04-03] 우리 몸의 여러 기관과 관련된 질병을 조사하고, 건강을 유지하기 위한 생활 방식을 실천할 수 있다.',
}

UNIT_NOTES = ('<h3>단원 지도상의 유의점 (지도서 328쪽)</h3><ul>'
              '<li>우리 몸의 기관은 실제로 관찰할 수 없으므로 그림이나 모형을 활용하여 구조를 알아보고, 기관 하나하나의 세부 기능보다는 기관계의 역할을 중심으로 지도한다.</li>'
              '<li>스마트 기기를 활용하면 우리 몸의 기관을 입체적으로 관찰할 수 있다.</li>'
              '<li>운동할 때 우리 몸에서 일어나는 변화를 관찰하여 여러 기관이 서로 관련되어 있음을 이해하도록 한다.</li>'
              '<li>여러 기관과 관련된 질병은 스마트 기기나 참고 도서를 활용해 조사하도록 한다.</li>'
              '<li>건강한 생활 방식 점검표를 만들어 실천하는 활동은 실천 의지를 갖는 데 초점을 둔다.</li></ul>'
              '<p>이 자료에서 지킨 것: 학생 화면에는 동맥·정맥·모세혈관(지도서 354쪽 ‘이름은 지도하지 않음’), 수축·이완, 소화액, 대장·소장, 기관지, 신장, 땀샘(372쪽 ‘다루지 않음’) 같은 말을 쓰지 않고 교과서 낱말(근육이 줄어들거나 늘어나요, 소화를 돕는 액체, 큰창자·작은창자, 숨관·숨관가지, 콩팥)만 씁니다. '
              '호흡은 코·숨관·숨관가지·폐로 공기가 드나드는 것(외호흡)만 다룹니다(362쪽). 몸 활동(숨 불어 넣기·운동)은 학생마다 건강 상태가 다르므로 아프거나 불편한 학생은 무리하게 참여시키지 않습니다(이 자료·지도서 362·378쪽).</p>')


def flow(items, total, guide):
    return '<li>흐름(' + str(total) + '분): ' + ' → '.join(items) + ' (지도서 수업 흐름: ' + guide + ')</li>'


SUB = '5학년 1학기 과학 4단원 · '


# ===== 그림 (직접 그림, viewBox 200x140) =====
def pic(body, bg='#EAF4FB'):
    return '<svg viewBox="0 0 200 140"><rect width="200" height="140" fill="' + bg + '"/>' + body + '</svg>'


def ico(body, vb='0 0 120 100'):  # 자료 카드용 작은 그림
    return '<svg viewBox="' + vb + '" style="width:min(110px,55%);height:auto" role="img" aria-hidden="true">' + body + '</svg>'


def sico(body):  # 분류 카드 안 작은 그림
    return '<svg viewBox="0 0 120 100" style="width:1.8em;height:1.5em" role="img" aria-hidden="true">' + body + '</svg>'


SKIN = '#FFD9B0'
SKIN_L = '#B9875E'


def kid(x, y, shirt='#2F74E0', arms='down'):  # 서 있는 아이(머리 중심 x,y)
    a = ('<path d="M' + str(x) + ' ' + str(y + 18) + ' l-14 16 M' + str(x) + ' ' + str(y + 18) + ' l14 16" stroke="' + SKIN_L + '" stroke-width="5" stroke-linecap="round"/>') if arms == 'down' else \
        ('<path d="M' + str(x) + ' ' + str(y + 18) + ' l-16 -8 M' + str(x) + ' ' + str(y + 18) + ' l16 -8" stroke="' + SKIN_L + '" stroke-width="5" stroke-linecap="round"/>')
    return ('<circle cx="' + str(x) + '" cy="' + str(y) + '" r="10" fill="' + SKIN + '" stroke="' + SKIN_L + '" stroke-width="2"/>'
            '<path d="M' + str(x - 10) + ' ' + str(y - 3) + ' q10 -12 20 0" fill="#3B2A20"/>'
            '<rect x="' + str(x - 9) + '" y="' + str(y + 11) + '" width="18" height="26" rx="5" fill="' + shirt + '"/>' + a +
            '<path d="M' + str(x - 5) + ' ' + str(y + 37) + ' v22 M' + str(x + 5) + ' ' + str(y + 37) + ' v22" stroke="#44536A" stroke-width="6" stroke-linecap="round"/>')


# ----- 2차시 -----
GIRAFFE = pic('<rect y="122" width="200" height="18" fill="#E7D3B0"/>'
              '<g stroke="#6F6A60" stroke-width="2" fill="#FBFAF6">'
              '<path d="M150 22 q14 -6 22 4 q2 6 -6 8 l-16 2 q-6 -6 0 -14z"/>'
              + ''.join('<ellipse cx="' + str(146 - i * 5) + '" cy="' + str(36 + i * 9) + '" rx="4" ry="4.5"/>' for i in range(6)) +
              '<path d="M118 86 q-30 -6 -64 0 q-6 2 -8 6" fill="none" stroke-width="4"/>'
              + ''.join('<path d="M' + str(66 + i * 10) + ' 88 q-2 14 4 22" fill="none"/>' for i in range(5)) +
              '<path d="M48 92 q-10 4 -14 18" fill="none" stroke-width="2.5"/>'
              '<path d="M60 92 l-4 30 M70 92 l-2 30 M110 90 l4 32 M120 88 l6 34" fill="none" stroke-width="4"/>'
              '</g>'
              '<g fill="#6F6A60"><circle cx="156" cy="27" r="2"/></g>', '#F4F1EA')
XRAY = pic('<rect x="40" y="10" width="120" height="120" rx="6" fill="#18222E"/>'
           '<g fill="#E8EEF4" opacity=".92">'
           '<rect x="80" y="96" width="12" height="30" rx="5"/><rect x="96" y="96" width="12" height="30" rx="5"/>'
           '<rect x="84" y="80" width="30" height="16" rx="6"/>'
           '<rect x="78" y="56" width="8" height="22" rx="4"/><rect x="77" y="36" width="7" height="18" rx="3.5"/><rect x="76" y="22" width="6" height="12" rx="3"/>'
           '<rect x="90" y="54" width="8" height="24" rx="4"/><rect x="90" y="32" width="7" height="20" rx="3.5"/><rect x="90" y="18" width="6" height="12" rx="3"/>'
           '<rect x="102" y="56" width="8" height="22" rx="4"/><rect x="103" y="36" width="7" height="18" rx="3.5"/><rect x="104" y="22" width="6" height="12" rx="3"/>'
           '<rect x="113" y="62" width="7" height="18" rx="3.5"/><rect x="115" y="46" width="6" height="14" rx="3"/><rect x="116" y="35" width="5" height="10" rx="2.5"/>'
           '<rect x="66" y="74" width="8" height="18" rx="4" transform="rotate(-35 70 83)"/><rect x="56" y="62" width="7" height="14" rx="3.5" transform="rotate(-35 60 69)"/><rect x="50" y="52" width="6" height="11" rx="3" transform="rotate(-35 53 57)"/>'
           '</g><g fill="#8FA3B5" opacity=".35"><path d="M70 130 q-6 -40 6 -60 q-14 -20 -6 -40 q20 -10 50 6 q10 30 4 60 q2 20 -4 34z"/></g>', '#2B3A44')
ARMMODEL = pic('<rect y="118" width="200" height="22" fill="#E7D3B0"/>'
               '<rect x="26" y="64" width="74" height="14" rx="7" fill="#FFFFFF" stroke="#7A7268" stroke-width="2"/>'
               '<rect x="104" y="64" width="64" height="12" rx="6" fill="#FFFFFF" stroke="#7A7268" stroke-width="2"/>'
               '<circle cx="102" cy="71" r="4" fill="#B8C2CC" stroke="#5E6873" stroke-width="1.5"/>'
               '<path d="M40 82 q30 10 76 2" stroke="#E0506B" stroke-width="7" fill="none" stroke-linecap="round" opacity=".75"/>'
               '<path d="M40 58 q36 -10 74 2" stroke="#2F74E0" stroke-width="7" fill="none" stroke-linecap="round" opacity=".75"/>'
               '<rect x="168" y="62" width="18" height="16" rx="4" fill="#F6C76A" stroke="#B98A2E" stroke-width="2"/>'
               '<g fill="#B8C2CC" stroke="#5E6873" stroke-width="1.2"><circle cx="40" cy="82" r="3"/><circle cx="116" cy="84" r="3"/><circle cx="40" cy="58" r="3"/><circle cx="114" cy="60" r="3"/></g>'
               '<path d="M20 30 h52 M20 38 h40" stroke="#C8BFB3" stroke-width="3"/><rect x="128" y="22" width="48" height="24" rx="3" fill="#FFFFFF" stroke="#C8BFB3" stroke-width="2"/>', '#FFF8EE')

I_SKULL = '<ellipse cx="60" cy="44" rx="32" ry="30" fill="#FBFAF6" stroke="#6F6A60" stroke-width="3"/><path d="M40 70 h40 v16 h-40z" fill="#FBFAF6" stroke="#6F6A60" stroke-width="3"/><circle cx="48" cy="46" r="7" fill="#6F6A60"/><circle cx="72" cy="46" r="7" fill="#6F6A60"/><path d="M50 78 v8 M60 78 v8 M70 78 v8" stroke="#6F6A60" stroke-width="2"/>'
I_RIBS = '<path d="M60 8 v84" stroke="#6F6A60" stroke-width="6"/>' + ''.join('<path d="M60 ' + str(18 + i * 13) + ' q-40 4 -40 22 M60 ' + str(18 + i * 13) + ' q40 4 40 22" fill="none" stroke="#6F6A60" stroke-width="4"/>' for i in range(5))
I_SPINE = ''.join('<rect x="46" y="' + str(4 + i * 12) + '" width="28" height="9" rx="3" fill="#FBFAF6" stroke="#6F6A60" stroke-width="2.5"/>' for i in range(8))
I_LEGBONE = '<path d="M44 10 q-10 -4 -10 6 q0 8 10 8 l2 52 q-10 2 -8 10 q4 8 14 2 q10 6 14 -2 q2 -8 -8 -10 l-2 -52 q10 0 10 -8 q0 -10 -10 -6z" fill="#FBFAF6" stroke="#6F6A60" stroke-width="3"/><path d="M84 30 v56" stroke="#6F6A60" stroke-width="7" stroke-linecap="round"/><path d="M94 30 v56" stroke="#6F6A60" stroke-width="5" stroke-linecap="round"/>'

# ----- 3차시 -----
TRAY = pic('<rect y="116" width="200" height="24" fill="#D9B68C"/>'
           '<rect x="22" y="26" width="156" height="92" rx="10" fill="#DCE3EA" stroke="#8A97A6" stroke-width="3"/>'
           '<rect x="32" y="36" width="40" height="30" rx="6" fill="#A8D08D" stroke="#6E9A55" stroke-width="2"/>'
           '<rect x="80" y="36" width="40" height="30" rx="6" fill="#F6C76A" stroke="#B98A2E" stroke-width="2"/>'
           '<rect x="128" y="36" width="40" height="30" rx="6" fill="#F28B6B" stroke="#B9583E" stroke-width="2"/>'
           '<rect x="32" y="74" width="62" height="36" rx="8" fill="#FFFFFF" stroke="#B9B2A6" stroke-width="2"/>'
           '<g fill="#F4F0E6" stroke="#D8CFBF" stroke-width="1">' + ''.join('<ellipse cx="' + str(40 + (i % 6) * 9) + '" cy="' + str(84 + (i // 6) * 8) + '" rx="3.5" ry="2.5"/>' for i in range(18)) + '</g>'
           '<rect x="102" y="74" width="66" height="36" rx="8" fill="#F1B860" stroke="#B98A2E" stroke-width="2"/><path d="M110 92 q26 -12 50 0" stroke="#D97A2E" stroke-width="3" fill="none"/>', '#FFF8EE')
CHEW = pic('<rect y="112" width="200" height="28" fill="#D9B68C"/>'
           '<circle cx="100" cy="56" r="30" fill="' + SKIN + '" stroke="' + SKIN_L + '" stroke-width="3"/><path d="M70 50 q30 -34 60 0 q-6 -30 -30 -30 q-24 0 -30 30z" fill="#3B2A20"/>'
           '<circle cx="90" cy="54" r="3" fill="#3B2A20"/><circle cx="110" cy="54" r="3" fill="#3B2A20"/>'
           '<ellipse cx="100" cy="72" rx="10" ry="6" fill="#C9463B"/><path d="M93 70 h14" stroke="#FFFFFF" stroke-width="2"/>'
           '<path d="M124 96 l26 -30" stroke="#8A6A3C" stroke-width="4"/><path d="M128 98 l26 -30" stroke="#8A6A3C" stroke-width="4"/>'
           '<rect x="64" y="98" width="72" height="16" rx="8" fill="#FFFFFF" stroke="#B9B2A6" stroke-width="2"/>', '#FFF8EE')
BODYQ = pic('<path d="M100 14 a14 14 0 1 1 0 28 a14 14 0 1 1 0 -28z" fill="' + SKIN + '" stroke="' + SKIN_L + '" stroke-width="2"/>'
            '<path d="M76 46 q24 -6 48 0 l8 46 q-32 8 -64 0z" fill="' + SKIN + '" stroke="' + SKIN_L + '" stroke-width="2"/>'
            '<path d="M76 48 l-18 40 M124 48 l18 40 M86 92 l-4 40 M114 92 l4 40" stroke="' + SKIN_L + '" stroke-width="7" stroke-linecap="round"/>'
            '<circle cx="100" cy="72" r="15" fill="#FFFFFF" stroke="#8E6BC7" stroke-width="2.5" stroke-dasharray="4 3"/>'
            '<text x="100" y="79" text-anchor="middle" font-size="20" font-weight="700" fill="#8E6BC7">?</text>', '#EEF5FB')

# ----- 4차시 -----
AED = pic('<rect y="118" width="200" height="22" fill="#CFC6B8"/><rect x="50" y="16" width="100" height="98" rx="10" fill="#1F9E63" stroke="#14704A" stroke-width="3"/>'
          '<rect x="62" y="28" width="76" height="60" rx="6" fill="#FFFFFF"/>'
          '<path d="M100 78 q-26 -16 -26 -32 q0 -12 12 -12 q10 0 14 10 q4 -10 14 -10 q12 0 12 12 q0 16 -26 32z" fill="#E0506B"/>'
          '<path d="M98 44 l-8 14 h10 l-6 14" stroke="#FFD34D" stroke-width="3.5" fill="none" stroke-linejoin="round"/>'
          '<rect x="78" y="94" width="44" height="10" rx="3" fill="#FFFFFF" opacity=".8"/>', '#EEF5FB')
PUMPSET = pic('<rect y="118" width="200" height="22" fill="#D9B68C"/>'
              '<path d="M22 64 h80 v50 q0 4 -4 4 h-72 q-4 0 -4 -4z" fill="#EAF6FD" stroke="#5F8FA0" stroke-width="3"/>'
              '<path d="M23.5 80 V114 q0 2.5 2.5 2.5 h72 q2.5 0 2.5 -2.5 V80z" fill="#E87D8E" opacity=".85"/>'
              '<path d="M60 110 V44 q0 -14 18 -14 h40" stroke="#9AA3AD" stroke-width="5" fill="none"/>'
              '<ellipse cx="134" cy="30" rx="20" ry="13" fill="#2B3A44"/>'
              '<path d="M154 30 h12 q14 0 14 14 v30" stroke="#9AA3AD" stroke-width="5" fill="none"/>'
              '<rect x="172" y="74" width="16" height="40" rx="3" fill="#F4F9FC" stroke="#5F8FA0" stroke-width="2"/>', '#FFF8EE')
CHESTHAND = pic('<path d="M60 140 q0 -46 40 -52 q40 6 40 52z" fill="#7FB3E0" stroke="#3E6E9A" stroke-width="2"/>'
                '<circle cx="100" cy="56" r="24" fill="' + SKIN + '" stroke="' + SKIN_L + '" stroke-width="2"/><path d="M76 50 q24 -30 48 0 q-4 -24 -24 -24 q-20 0 -24 24z" fill="#3B2A20"/>'
                '<circle cx="92" cy="56" r="2.5" fill="#3B2A20"/><circle cx="108" cy="56" r="2.5" fill="#3B2A20"/><path d="M94 66 q6 4 12 0" stroke="#8A4A3C" stroke-width="2" fill="none"/>'
                '<path d="M118 108 q-8 -6 -18 -2 q-6 4 -2 10 q8 6 22 2z" fill="' + SKIN + '" stroke="' + SKIN_L + '" stroke-width="2"/>'
                '<path d="M140 96 q10 -8 16 2 M146 108 q10 -6 14 4" stroke="#E0506B" stroke-width="2.5" fill="none"/>', '#EEF5FB')

# ----- 5차시 -----
SWIM = pic('<rect y="60" width="200" height="80" fill="#5FA9D6"/><path d="M0 62 q12 -6 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0" stroke="#DDF3FF" stroke-width="3" fill="none"/>'
           '<circle cx="104" cy="54" r="14" fill="' + SKIN + '" stroke="' + SKIN_L + '" stroke-width="2"/><path d="M90 50 q14 -18 28 0" fill="#E0506B"/>'
           '<rect x="96" y="49" width="16" height="6" rx="3" fill="#2B3A44" opacity=".8"/>'
           '<path d="M118 62 q20 -24 40 -8" stroke="' + SKIN_L + '" stroke-width="7" fill="none" stroke-linecap="round"/>'
           '<path d="M60 76 q20 -6 34 -14" stroke="' + SKIN_L + '" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>'
           '<g fill="none" stroke="#DDF3FF" stroke-width="2"><circle cx="80" cy="82" r="3"/><circle cx="72" cy="94" r="2"/></g>', '#CFE9F8')
BAGMODEL = pic('<rect y="118" width="200" height="22" fill="#D9B68C"/>'
               '<path d="M48 70 q-6 0 -6 8 v34 q0 6 6 6 h34 q6 0 6 -6 v-34 q0 -8 -6 -8z" fill="#E2C79A" stroke="#9A7A4A" stroke-width="2.5"/>'
               '<path d="M118 70 q-6 0 -6 8 v34 q0 6 6 6 h34 q6 0 6 -6 v-34 q0 -8 -6 -8z" fill="#E2C79A" stroke="#9A7A4A" stroke-width="2.5"/>'
               '<path d="M66 72 V50 q0 -8 14 -10 h16 M134 72 V50 q0 -8 -14 -10 h-16" stroke="#F4F7FA" stroke-width="7" fill="none"/>'
               '<path d="M66 72 V50 q0 -8 14 -10 h16 M134 72 V50 q0 -8 -14 -10 h-16" stroke="#E0506B" stroke-width="1.5" fill="none" stroke-dasharray="3 3"/>'
               '<path d="M100 40 V8" stroke="#F4F7FA" stroke-width="9"/><path d="M100 40 V8" stroke="#2F74E0" stroke-width="1.5" stroke-dasharray="3 3"/>'
               '<rect x="92" y="32" width="16" height="12" rx="2" fill="#CFE6F7" stroke="#5F8FA0" stroke-width="1.5"/>', '#FFF8EE')
BREATHKID = pic('<path d="M56 140 q0 -50 44 -56 q44 6 44 56z" fill="#F6C76A" stroke="#B98A2E" stroke-width="2"/>'
                '<circle cx="100" cy="50" r="24" fill="' + SKIN + '" stroke="' + SKIN_L + '" stroke-width="2"/><path d="M76 44 q24 -30 48 0 q-4 -24 -24 -24 q-20 0 -24 24z" fill="#3B2A20"/>'
                '<path d="M90 50 q3 -3 6 0 M104 50 q3 -3 6 0" stroke="#3B2A20" stroke-width="2" fill="none"/><circle cx="100" cy="62" r="2.5" fill="#8A4A3C"/>'
                '<path d="M80 104 q-6 -4 -2 -10 q10 -4 20 2 q4 6 -2 10z M120 104 q6 -4 2 -10 q-10 -4 -20 2 q-4 6 2 10z" fill="' + SKIN + '" stroke="' + SKIN_L + '" stroke-width="2"/>', '#EEF5FB')

# ----- 6차시 -----
BEANS = pic('<rect y="108" width="200" height="32" fill="#E7D3B0"/>'
            '<ellipse cx="70" cy="40" rx="50" ry="20" fill="none" stroke="#C8BFB3" stroke-width="2"/>'
            + ''.join('<path d="M' + str(x) + ' ' + str(y) + ' q14 -10 26 2 q4 10 -6 12 q-6 0 -8 6 q-14 2 -14 -10z" fill="#9C2F3A" stroke="#5E1A22" stroke-width="1.5"/>' for x, y in [(36, 38), (66, 30), (86, 44)]) +
            '<ellipse cx="150" cy="40" rx="34" ry="20" fill="none" stroke="#C8BFB3" stroke-width="2"/>'
            + ''.join('<ellipse cx="' + str(x) + '" cy="' + str(y) + '" rx="7" ry="5" fill="#8E2A2A" stroke="#4E1616" stroke-width="1.2"/><circle cx="' + str(x - 2) + '" cy="' + str(y - 1) + '" r="1.4" fill="#F4E3CF"/>' for x, y in [(134, 38), (148, 34), (160, 42), (146, 46), (166, 32)]) +
            '<path d="M70 72 v10 M150 72 v10" stroke="#9AA3AD" stroke-width="2"/>'
            '<text x="70" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#5E5246">강낭콩</text>'
            '<text x="150" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#5E5246">팥</text>', '#FFF8EE')
BACKQ = pic('<path d="M100 12 a13 13 0 1 1 0 26 a13 13 0 1 1 0 -26z" fill="#3B2A20"/>'
            '<path d="M74 42 q26 -6 52 0 l6 56 q-32 8 -64 0z" fill="' + SKIN + '" stroke="' + SKIN_L + '" stroke-width="2"/>'
            '<path d="M100 44 v50" stroke="' + SKIN_L + '" stroke-width="1.5" stroke-dasharray="3 3"/>'
            '<path d="M74 44 l-14 44 M126 44 l14 44 M84 98 l-2 38 M116 98 l2 38" stroke="' + SKIN_L + '" stroke-width="7" stroke-linecap="round"/>'
            '<circle cx="86" cy="76" r="9" fill="#FFFFFF" stroke="#8E6BC7" stroke-width="2" stroke-dasharray="3 3"/><circle cx="114" cy="76" r="9" fill="#FFFFFF" stroke="#8E6BC7" stroke-width="2" stroke-dasharray="3 3"/>'
            '<text x="86" y="81" text-anchor="middle" font-size="13" font-weight="700" fill="#8E6BC7">?</text><text x="114" y="81" text-anchor="middle" font-size="13" font-weight="700" fill="#8E6BC7">?</text>', '#EEF5FB')
TOILETSIGN = pic('<rect x="40" y="20" width="120" height="100" rx="12" fill="#2F74E0"/>'
                 '<circle cx="76" cy="44" r="9" fill="#FFFFFF"/><path d="M66 56 h20 v28 h-6 v24 h-8 v-24 h-6z" fill="#FFFFFF"/>'
                 '<circle cx="124" cy="44" r="9" fill="#FFFFFF"/><path d="M124 54 l14 32 h-8 v22 h-12 v-22 h-8z" fill="#FFFFFF"/>'
                 '<path d="M100 34 v74" stroke="#FFFFFF" stroke-width="3"/>', '#EEF5FB')

# ----- 7차시 -----
RUN = pic('<rect y="96" width="200" height="44" fill="#D9734E"/><path d="M0 112 h200 M0 126 h200" stroke="#FFFFFF" stroke-width="2"/>'
          '<rect width="200" height="96" fill="#CFE9F8"/><path d="M0 96 q50 -20 100 -6 q50 -16 100 2 v4 h-200z" fill="#8DB87A"/>'
          '<circle cx="70" cy="44" r="9" fill="' + SKIN + '" stroke="' + SKIN_L + '" stroke-width="2"/><path d="M68 54 l-4 22 M66 60 l-14 4 M66 60 l12 -8 M64 76 l-12 16 M64 76 l12 14" stroke="#2F74E0" stroke-width="5" stroke-linecap="round" fill="none"/>'
          '<circle cx="130" cy="40" r="9" fill="' + SKIN + '" stroke="' + SKIN_L + '" stroke-width="2"/><path d="M128 50 l-4 22 M126 56 l-14 6 M126 56 l12 -8 M124 72 l-10 18 M124 72 l14 12" stroke="#E0506B" stroke-width="5" stroke-linecap="round" fill="none"/>', '#CFE9F8')
TOOLS = pic('<rect y="118" width="200" height="22" fill="#D9B68C"/>'
            '<path d="M30 40 h40 q10 0 10 10 v8 q0 8 -8 8 h-14 l-4 40 q-1 6 -7 6 h-2 q-6 0 -6 -6 l-2 -40 q-7 -2 -7 -10 v-6 q0 -10 10 -10z" fill="#F4F7FA" stroke="#5E6873" stroke-width="2.5"/>'
            '<rect x="36" y="46" width="28" height="12" rx="2" fill="#2B3A44"/>'
            '<rect x="108" y="24" width="56" height="92" rx="10" fill="#2B3A44"/><rect x="113" y="32" width="46" height="74" rx="4" fill="#E8F1F8"/>'
            '<path d="M118 70 h8 l4 -12 l6 24 l5 -16 l3 4 h10" stroke="#E0506B" stroke-width="2.5" fill="none" stroke-linejoin="round"/>'
            '<circle cx="136" cy="48" r="7" fill="none" stroke="#5E6873" stroke-width="2"/><path d="M136 48 v-4 M136 48 l3 2" stroke="#5E6873" stroke-width="1.5"/>', '#FFF8EE')
JUMP = pic('<rect y="116" width="200" height="24" fill="#CFC6B8"/>'
           + kid(70, 44, '#1F9E63', 'up') +
           '<path d="M58 106 h24" stroke="#9AA3AD" stroke-width="2" stroke-dasharray="3 3"/>'
           + kid(140, 52, '#E8832E', 'down') +
           '<path d="M70 18 v-6 M60 22 l-4 -4 M80 22 l4 -4" stroke="#9AA3AD" stroke-width="2"/>', '#EEF5FB')

I_ARMM = '<path d="M14 70 q10 -20 40 -18 l30 -30 q8 -6 14 2 q4 8 -4 14 l-28 30 q-8 16 -34 16 q-14 0 -18 -14z" fill="' + SKIN + '" stroke="' + SKIN_L + '" stroke-width="3"/><path d="M30 58 q14 -14 28 -4" stroke="#E0506B" stroke-width="5" fill="none"/>'
I_STOM = '<path d="M50 8 v20 q-2 10 10 12 q30 4 34 26 q4 24 -22 26 q-20 2 -30 -10 q-10 -12 -2 -22" fill="#F4A6A0" stroke="#B9583E" stroke-width="3"/><path d="M40 90 q-14 4 -24 -4" stroke="#B9583E" stroke-width="3" fill="none"/>'
I_HEART = '<path d="M60 88 q-44 -26 -44 -52 q0 -20 20 -20 q16 0 24 16 q8 -16 24 -16 q20 0 20 20 q0 26 -44 52z" fill="#E0506B" stroke="#A0324A" stroke-width="3"/><path d="M52 18 v-12 M68 18 v-12" stroke="#2F74E0" stroke-width="5"/>'
I_LUNGS = '<path d="M60 6 v34 M60 40 l-12 10 M60 40 l12 10" stroke="#8A97A6" stroke-width="5" fill="none"/><path d="M46 30 q-30 6 -32 44 q0 18 14 18 q20 0 22 -22 v-28z" fill="#F4A6B8" stroke="#B9586E" stroke-width="3"/><path d="M74 30 q30 6 32 44 q0 18 -14 18 q-20 0 -22 -22 v-28z" fill="#F4A6B8" stroke="#B9586E" stroke-width="3"/>'
I_KIDNEY = '<path d="M24 20 q-16 6 -14 30 q2 24 18 28 q12 2 12 -12 q-6 -10 2 -18 q8 -10 0 -22 q-6 -10 -18 -6z" fill="#B9583E" stroke="#7A3424" stroke-width="3"/><path d="M96 20 q16 6 14 30 q-2 24 -18 28 q-12 2 -12 -12 q6 -10 -2 -18 q-8 -10 0 -22 q6 -10 18 -6z" fill="#B9583E" stroke="#7A3424" stroke-width="3"/><path d="M40 52 q20 10 20 40 M80 52 q-20 10 -20 40" stroke="#E8C26A" stroke-width="3" fill="none"/>'

# ----- 8차시 -----
HOSPITAL = pic('<rect x="30" y="10" width="140" height="120" rx="8" fill="#F4F7FA" stroke="#5E6873" stroke-width="3"/>'
               '<rect x="30" y="10" width="140" height="22" rx="8" fill="#1F9E63"/><path d="M92 21 h16 M100 14 v14" stroke="#FFFFFF" stroke-width="4"/>'
               + ''.join('<rect x="40" y="' + str(40 + i * 22) + '" width="22" height="16" rx="3" fill="#2F74E0"/><text x="51" y="' + str(52 + i * 22) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">' + str(4 - i) + 'F</text><rect x="68" y="' + str(43 + i * 22) + '" width="' + str(w) + '" height="10" rx="3" fill="#C9D3DC"/>' for i, w in enumerate([70, 84, 60, 78])), '#EEF5FB')
BOOKMAKE = pic('<rect y="116" width="200" height="24" fill="#D9B68C"/>'
               '<path d="M30 30 h68 v80 h-68z" fill="#FFFFFF" stroke="#8A97A6" stroke-width="2.5"/><path d="M102 30 h68 v80 h-68z" fill="#FFFFFF" stroke="#8A97A6" stroke-width="2.5"/>'
               '<path d="M98 30 q2 -4 4 0 v80 q-2 4 -4 0z" fill="#C9D3DC"/>'
               '<rect x="38" y="38" width="52" height="26" rx="3" fill="#F6C76A"/><path d="M38 74 h52 M38 84 h44 M38 94 h48" stroke="#9AA3AD" stroke-width="3"/>'
               '<circle cx="136" cy="54" r="16" fill="#A8D08D"/><path d="M110 82 h52 M110 92 h40 M110 102 h46" stroke="#9AA3AD" stroke-width="3"/>'
               '<path d="M160 20 l18 -6 l-4 18z" fill="#E0506B"/>', '#FFF8EE')
TABLETS = pic('<rect y="116" width="200" height="24" fill="#D9B68C"/>'
              '<rect x="20" y="28" width="96" height="70" rx="8" fill="#2B3A44"/><rect x="26" y="34" width="84" height="58" rx="3" fill="#E8F1F8"/>'
              '<rect x="32" y="40" width="40" height="26" rx="3" fill="#F6C76A"/><path d="M78 44 h26 M78 52 h20 M32 74 h72 M32 82 h56" stroke="#9AA3AD" stroke-width="3"/>'
              '<rect x="128" y="40" width="54" height="70" rx="6" fill="#FFFFFF" stroke="#8A97A6" stroke-width="2"/>'
              '<path d="M136 52 h38 M136 62 h30 M136 76 h38 M136 86 h26 M136 98 h34" stroke="#C9D3DC" stroke-width="3"/>'
              '<circle cx="174" cy="40" r="10" fill="#2F74E0"/><path d="M170 40 l3 3 l6 -6" stroke="#FFFFFF" stroke-width="2.5" fill="none"/>', '#EEF5FB')

# ----- 9~10차시 -----
DOGRUN = pic('<rect y="100" width="200" height="40" fill="#A8D08D"/><rect width="200" height="100" fill="#CFE9F8"/><circle cx="168" cy="26" r="13" fill="#FFB43C"/>'
             '<path d="M0 100 q60 -16 120 -2 q40 -10 80 0" fill="#8DB87A"/>'
             '<circle cx="70" cy="48" r="9" fill="' + SKIN + '" stroke="' + SKIN_L + '" stroke-width="2"/><path d="M68 58 l-4 22 M66 64 l-14 4 M66 64 l12 -8 M64 80 l-12 16 M64 80 l12 14" stroke="#E0506B" stroke-width="5" stroke-linecap="round" fill="none"/>'
             '<ellipse cx="124" cy="92" rx="18" ry="9" fill="#C98A4E"/><circle cx="144" cy="84" r="8" fill="#C98A4E"/><path d="M146 78 l4 -8 l2 10" fill="#8A5A2E"/>'
             '<path d="M110 96 l-6 12 M118 98 l-2 12 M130 98 l2 12 M138 96 l6 12 M106 90 l-10 -6" stroke="#8A5A2E" stroke-width="3" stroke-linecap="round"/>', '#CFE9F8')
SUNNY = pic('<rect y="100" width="200" height="40" fill="#E7D3B0"/><circle cx="160" cy="28" r="16" fill="#FFB43C"/>'
            '<g stroke="#FFB43C" stroke-width="3" stroke-linecap="round"><path d="M134 28 h-8 M160 2 v-0 M140 10 l-5 -5 M140 46 l-5 5"/></g>'
            '<rect x="40" y="84" width="70" height="8" rx="3" fill="#8A6A3C"/><path d="M46 92 v14 M104 92 v14" stroke="#8A6A3C" stroke-width="4"/>'
            '<circle cx="62" cy="58" r="10" fill="' + SKIN + '" stroke="' + SKIN_L + '" stroke-width="2"/><path d="M52 54 q10 -12 20 0" fill="#D8D8D8"/><rect x="54" y="68" width="16" height="18" rx="5" fill="#8E6BC7"/>'
            '<circle cx="92" cy="64" r="8" fill="' + SKIN + '" stroke="' + SKIN_L + '" stroke-width="2"/><path d="M84 60 q8 -10 16 0" fill="#3B2A20"/><rect x="85" y="72" width="14" height="14" rx="4" fill="#F6C344"/>', '#DDF3FF')
CHECKSHEET = pic('<rect x="26" y="12" width="148" height="118" rx="6" fill="#FFFFFF" stroke="#8A97A6" stroke-width="2.5"/>'
                 '<rect x="26" y="12" width="148" height="18" rx="6" fill="#1F9E63"/>'
                 + ''.join('<rect x="' + str(70 + j * 14) + '" y="36" width="12" height="9" rx="2" fill="#C9E7D8"/>' for j in range(7)) +
                 ''.join('<circle cx="40" cy="' + str(56 + i * 16) + '" r="5" fill="#F6C76A"/><rect x="48" y="' + str(53 + i * 16) + '" width="18" height="6" rx="2" fill="#C9D3DC"/>' + ''.join('<rect x="' + str(70 + j * 14) + '" y="' + str(50 + i * 16) + '" width="12" height="12" rx="2" fill="none" stroke="#9AA3AD" stroke-width="1.5"/>' for j in range(7)) for i in range(5)), '#FFF8EE')


# ===== 우리 반 자료판 표 =====
ARM_GRID = {
    'corner': '뼈와 근육 모형',
    'rows': [{'n': '① 손잡이를 잡아당길 때'}, {'n': '② 손잡이를 밀 때'}],
    'cols': [{'n': '안쪽 근육 도안', 'opts': ['줄어들어요', '늘어나요', '변화 없어요'], 'ev': '안쪽 근육 도안이'},
             {'n': '바깥쪽 근육 도안', 'opts': ['줄어들어요', '늘어나요', '변화 없어요'], 'ev': '바깥쪽 근육 도안이'},
             {'n': '아래팔뼈 도안', 'opts': ['올라가요', '내려가요', '그대로예요'], 'ev': '아래팔뼈 도안이'}],
}

DIG_GRID = {
    'corner': '소화기관',
    'rows': [{'n': '식도'}, {'n': '위'}, {'n': '작은창자'}, {'n': '큰창자'}, {'n': '간'}],
    'cols': [{'n': '음식물이 지나가나요?', 'o': '지나가요', 'x': '지나가지 않아요', 'ev': '음식물이'},
             {'n': '흡수하는 것', 'opts': ['영양소와 수분', '수분', '흡수하지 않아요'], 'ev': '흡수하는 것:'}],
}

PUMP_GRID = {
    'corner': '펌프 쥐었다 펴기',
    'rows': [{'n': '① 천천히'}, {'n': '② 빠르게'}],
    'cols': [{'n': '색소 물이 나오는 호스', 'opts': ['잠기지 않은 호스', '물에 잠긴 호스', '나오지 않아요'], 'ev': '색소 물이 나오는 곳:'},
             {'n': '색소 물이 나오는 모습', 'opts': ['느리게 조금씩', '빠르게 많이'], 'ev': '나오는 모습:'},
             {'n': '10초 동안 쥔 횟수', 'type': 'num', 'unit': '번', 'ev': '10초 동안 쥔 횟수'}],
}

BREATH_GRID = {
    'corner': '숨 쉬기와 모형',
    'rows': [{'n': '① 숨을 들이마실 때 (가슴)'}, {'n': '② 숨을 내쉴 때 (가슴)'}, {'n': '③ 모형에 공기를 불어 넣을 때 (봉투)'}],
    'cols': [{'n': '가슴·봉투의 모습', 'opts': ['부풀어요', '원래대로 돌아와요', '변화 없어요'], 'ev': '모습:'},
             {'n': '공기는 어느 쪽으로?', 'opts': ['안으로 들어가요', '밖으로 나가요'], 'ev': '공기가'}],
}

EXC_GRID = {
    'corner': '기관',
    'rows': [{'n': '콩팥'}, {'n': '오줌관'}, {'n': '방광'}, {'n': '큰창자'}],
    'cols': [{'n': '배설기관인가요?', 'o': '배설기관이에요', 'x': '아니에요', 'ev': ''},
             {'n': '하는 일', 'opts': ['노폐물을 걸러 오줌을 만들어요', '오줌이 지나는 통로예요', '오줌을 모았다 내보내요', '찌꺼기의 수분을 흡수해요'], 'ev': '하는 일:'}],
}

EX_GRID = {
    'corner': '잰 때',
    'rows': [{'n': '운동 전'}, {'n': '운동 직후'}, {'n': '5분 쉰 뒤'}],
    'cols': [{'n': '체온', 'type': 'num', 'unit': '°C', 'ev': '체온'},
             {'n': '1분 동안의 맥박 수', 'type': 'num', 'unit': '회', 'ev': '1분 동안의 맥박 수'},
             {'n': '숨 쉬기', 'opts': ['편안해요', '가빠요'], 'ev': '숨 쉬기:'},
             {'n': '땀', 'o': '났어요', 'x': '안 났어요', 'ev': '땀이'}],
}

DIS_GRID = {
    'corner': '조사한 기관',
    'rows': [{'n': '소화기관'}, {'n': '순환기관'}, {'n': '호흡기관'}, {'n': '배설기관'}],
    'cols': [{'n': '우리 모둠이 조사했나요?', 'o': '조사했어요', 'x': '다른 모둠', 'ev': ''},
             {'n': '찾은 질병', 'type': 'num', 'unit': '가지', 'sum': True, 'ev': '찾은 질병'},
             {'n': '찾은 예방법', 'type': 'num', 'unit': '가지', 'sum': True, 'ev': '찾은 예방법'}],
}

PRAC_GRID = {
    'corner': '건강한 생활 방식',
    'rows': [{'n': '손 씻기'}, {'n': '음식 골고루 먹기'}, {'n': '규칙적으로 운동하기'}, {'n': '물 충분히 마시기'}],
    'cols': [{'n': '점검표에 넣었나요?', 'o': '넣었어요', 'x': '안 넣었어요', 'ev': ''},
             {'n': '일주일 동안 지킨 날', 'type': 'num', 'unit': '일', 'ev': '일주일 동안 지킨 날'}],
}


SAFE_BODY = '몸이 아프거나 불편하면 무리하지 말고 선생님께 말해요.'

LESSONS = [
# ===================================================================== 2차시
{
 'file': 'u4-l2.html', 'lessonKey': 'sci51-u4-l2', 'short': '2차시', 'soop': 'S',
 'title': '💪 우리 몸은 어떻게 움직일까?',
 'sub': SUB + '2차시 · 「과학」 90~91쪽 · 「실험관찰」 52~53쪽',
 'goal': '뼈와 근육의 생김새와 하는 일을 알아보고, 뼈와 근육 모형으로 우리 몸이 움직이는 원리를 설명해 봅시다.',
 'grids': {'arm': ARM_GRID},
 'groups': 6,
 'photos': {
   'giraffe': {'svg': GIRAFFE, 'name': '어떤 동물의 뼈'},
   'xray': {'svg': XRAY, 'name': '손의 엑스선 사진(그림)'},
   'model': {'svg': ARMMODEL, 'name': '뼈와 근육 모형 도안'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>모형으로 무엇을 볼지 아이들이 먼저 고릅니다.</b> 손잡이를 잡아당길 때와 밀 때, 안쪽·바깥쪽 근육 도안과 아래팔뼈 도안을 본다는 것(지도서 335쪽 활동해요 3)을 카드 고르기로 바꾸었습니다.</li>'
   '<li><b>예상 표 → 모형 → 우리 반 자료판</b>: 모둠마다 손잡이를 잡아당기고 밀 때의 변화를 자료판에 넣고, ‘뼈가 스스로 움직인다’는 오개념(335쪽)을 반 전체 결과로 확인합니다.</li>'
   '<li>모형 결과를 <b>내 팔</b>을 구부렸다 펴는 느낌과 견주고, 결론은 근거로 쓴 뒤 교과서 문장(「실험관찰」 53쪽 정리해요)과 견줍니다.</li>'
   + flow(['보기-생각하기 3분', '내 팔 만져 보기 3분', '뼈와 근육 알아보기 3분', '실험 설계 3분', '예상 3분', '모형 만들고 관찰 9분', '우리 반 자료판 3분', '예상과 결과 비교 3분', '근거로 결론 5분', '개념 확인 5분'], 40, '도입 5분·전개 30분·정리 5분, 334쪽') +
   '<li>모형은 단원을 마칠 때까지 보관해 다시 씁니다(지도서 341쪽 보관). 도안은 「실험관찰」 79·81쪽이라 수업 전에 뜯어 두면 시간이 줄어듭니다(이 자료 제안).</li>'
   '<li>「과학」 90~91쪽 · 「실험관찰」 52~53쪽 · 지도서 334~343쪽(발견 학습 과정안 342~343쪽)</li></ul>'
   '<h3>학습 목표 (지도서 334쪽)</h3><ul><li>뼈와 근육 모형실험으로 우리 몸이 움직이는 원리를 설명할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 334쪽)</h3><ul><li>개인별: 뼈와 근육 도안(「실험관찰」 79쪽, 81쪽), 똑딱단추 6개</li>'
   '<li>안전(지도서 336쪽): 똑딱단추 대신 할핀을 이용할 경우에는 손을 다치지 않도록 조심한다.</li></ul>'
   '<h3>차시 평가 (지도서 338쪽)</h3><ul><li>평가 목표: 뼈와 근육의 생김새를 관찰하고 모형을 만들어 우리 몸이 움직이는 원리를 설명할 수 있다. 평가 방법: 실험·실습, 구술·발표 평가</li>'
   '<li>지식·이해 — 우리 몸이 움직이는 원리를 설명할 수 있다. / 과정·기능 — 뼈와 근육 모형을 만들어 뼈 도안의 움직임과 근육 도안의 변화를 관찰할 수 있다. / 가치·태도 — 뼈와 근육 모형을 만드는 활동에 흥미를 가지고 적극적으로 참여했다. (도달·미도달 피드백은 338쪽)</li>'
   '<li>형성 평가(지도서 336쪽): ① 뼈는 심장, 폐, 뇌 등 몸속 기관을 (보호)합니다. ② 의자에 앉을 때와 일어설 때 다리뼈와 다리 근육의 변화 — 넓적다리 뒤쪽 근육이 줄어들고 앞쪽 근육이 늘어나면서 다리뼈가 구부러져 앉고, 앞쪽 근육이 줄어들고 뒤쪽 근육이 늘어나면서 다리뼈가 펴져 일어선다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['01'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '보기-생각하기', 'min': 3, 'hd': '이 뼈는 어떤 동물의 뼈일까요? 우리 몸의 뼈는 어떻게 생겼을까요?',
   'ask': '세 그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'giraffe', 'cap': '그림 ①', 'sub': '어떤 동물의 뼈'}, {'p': 'xray', 'cap': '그림 ②', 'sub': '손의 엑스선 사진(그림)'},
             {'p': 'model', 'cap': '그림 ③', 'sub': '오늘 만들 모형 도안'}],
   'f': ['그림 ~에서 ~이 보여요.', '~뼈가 길어서 ~의 뼈 같아요.', '뼈는 어떻게 ~?'],
   'note': ('<h3>발문 (지도서 335쪽 도입)</h3><ul><li>『과학』 90쪽의 그림에 있는 동물 뼈의 생김새를 이야기해 볼까요? 이 뼈는 어떤 동물의 뼈일까요?</li><li>동물의 뼈를 보고 어떤 동물인지 알 수 있는 까닭은 무엇일까요? 우리 몸의 뼈는 어떻게 생겼는지 이야기해 볼까요?</li></ul>'
            '<h3>예상 반응 (지도서 335쪽)</h3><ul><li>목뼈와 다리뼈가 길어서 기린의 뼈 같습니다. 꼬리뼈가 있습니다.</li><li>뼈를 보면 동물의 윤곽을 짐작할 수 있기 때문입니다.</li><li>팔과 다리를 만져 보면 단단한 뼈가 만져집니다.</li></ul>'
            '<h3>지도 길잡이 (지도서 335쪽)</h3><p>엑스선 사진을 보여 주며 뼈의 모습은 우리 몸의 형태와 관련이 있다는 것을 안내할 수 있다. 실제 기린의 뼈 사진을 보여 줄 수도 있다. 이 자료의 그림은 교과서 사진 대신 간단히 그린 것입니다.</p>')},
  {'k': 'lab', 't': '내 팔 만져 보기', 'routine': '몸으로 느껴 보기', 'min': 3, 'hd': '팔을 자유롭게 움직이며 뼈와 근육을 만져 봐요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 느낀 것을 표에 써요.',
   'list': ['① 한 손으로 다른 팔의 위쪽(위팔)을 감싸 쥐어요.', '② 살살 눌러 말랑한 부분과 단단한 부분을 찾아요.', '③ 팔을 천천히 구부렸다 펴며 손에 닿는 느낌을 살펴요.'],
   'safe': ['친구 팔은 세게 누르거나 꼬집지 않아요.'],
   'table': {'corner': '내 팔', 'cols': ['느낀 것'], 'rows': ['말랑한 부분', '단단한 부분', '구부렸다 펼 때'], 'ph': ['느낀 그대로 써요']},
   'note': ('<h3>활동해요 1 (「과학」 91쪽, 지도서 335쪽)</h3><p>팔을 자유롭게 움직이며 뼈와 근육을 관찰해 볼까요? — 팔에 근육이 만져집니다. 근육 안쪽으로 딱딱한 뼈가 만져집니다. 팔을 구부렸다 펴면 근육의 변화가 느껴집니다.</p>'
            '<h3>진행 팁</h3><p>여기서는 느낌만 적고, ‘어느 쪽 근육이 어떻게 된다’는 모형실험 뒤에 다시 팔로 확인합니다(이 자료).</p>')},
  {'k': 'cards', 't': '뼈와 근육 알아보기', 'routine': '자료 살펴보기', 'min': 3, 'hd': '우리 몸의 뼈와 근육은 어떻게 생겼고 무슨 일을 할까요?',
   'ask': '자료 카드를 읽고, 내 몸에서 그 뼈가 있는 곳을 손으로 짚어 봐요.',
   'cards': [
     {'e': ico(I_SKULL), 't': '머리뼈', 'd': '동그랗게 생겼어요. 목뼈와 이어져 있어요. 뇌를 보호해요.', 's': '「과학」 90쪽 · 지도서 335쪽'},
     {'e': ico(I_RIBS), 't': '갈비뼈', 'd': '둥그런 활 모양이에요. 심장과 폐를 보호해요.', 's': '「과학」 90쪽 · 지도서 335쪽'},
     {'e': ico(I_SPINE), 't': '척추뼈', 'd': '뼈 여러 개가 세로로 이어져 있어요. 몸을 지탱해요.', 's': '「과학」 90쪽 · 지도서 335쪽'},
     {'e': ico(I_LEGBONE), 't': '팔뼈와 다리뼈', 'd': '길이가 길어요. 뼈에는 근육이 이어져 있어요.', 's': '「과학」 90쪽 · 지도서 335쪽'},
   ],
   'qs': ['뼈는 우리 몸에서 어떤 일을 할까요?', '근육은 뼈와 어떻게 이어져 있을까요?'],
   'note': ('<h3>전개 1 발문과 예상 반응 (지도서 335쪽)</h3><ul><li>뼈의 종류와 생김새: 머리뼈는 동그랗고, 목뼈는 머리뼈와 이어져 있습니다. 갈비뼈는 둥그런 활 모양입니다. 척추뼈는 뼈 여러 개가 세로로 연결되어 있습니다. 팔뼈와 다리뼈는 길이가 깁니다.</li>'
            '<li>뼈의 기능: 몸의 형태를 만들고 몸을 지탱합니다. 심장, 폐, 뇌 등 몸속 기관을 보호합니다.</li><li>근육은 뼈에 연결되어 있습니다. 몸의 부위에 따라 근육의 모양과 크기가 다양합니다.</li></ul>'
            '<h3>지도 길잡이 (지도서 335쪽)</h3><p>이전 차시의 인체 골격 모형이나 「과학」 90쪽의 뼈와 근육 그림을 보며 특징을 찾게 한다. 스마트 기기로 증강 현실(AR)이나 가상 현실(VR)로 뼈와 근육을 관찰할 수도 있다. 카드의 ‘하는 일’은 지도서 예상 반응을 뼈마다 나눠 적은 것입니다(이 자료).</p>')},
  {'k': 'design', 't': '실험 설계', 'min': 3, 'hd': '뼈와 근육 모형으로 몸이 움직이는 원리를 어떻게 알아볼까요?',
   'ask': '무엇을 해 보고 무엇을 볼지 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 모형으로 무엇을 해 볼까요? (여러 개 골라요)',
      'items': [
        {'x': '도안을 똑딱단추로 차례대로 이어 모형 만들기', 'ok': True, 'w': '교과서 순서대로 네 번에 걸쳐 이어요. (「과학」 91쪽)'},
        {'x': '손잡이를 잡아당겨 보기', 'ok': True, 'w': '근육 도안이 어떻게 되는지 봐요. (「과학」 91쪽)'},
        {'x': '손잡이를 밀어 보기', 'ok': True, 'w': '잡아당길 때와 견줘 봐요. (「과학」 91쪽)'},
        {'x': '아래팔뼈 도안을 손으로 직접 들어 올려 보기', 'ok': False, 'w': '오늘은 손잡이만 잡아당기거나 밀면서 모형이 어떻게 되는지 봐요. 뼈 도안은 손으로 움직이지 않아요.'},
      ]},
     {'q': '② 무엇을 살펴볼까요? (여러 개 골라요)',
      'items': [
        {'x': '안쪽 근육 도안이 어떻게 되는지', 'ok': True, 'w': '줄어드는지 늘어나는지 봐요. (지도서 335쪽)'},
        {'x': '바깥쪽 근육 도안이 어떻게 되는지', 'ok': True, 'w': '안쪽과 견줘 봐요. (지도서 335쪽)'},
        {'x': '아래팔뼈 도안이 어떻게 움직이는지', 'ok': True, 'w': '올라가는지 내려가는지 봐요. (지도서 335쪽)'},
        {'x': '도안의 색깔이 바뀌는지', 'ok': False, 'w': '모형의 색깔은 바뀌지 않아요. 오늘 볼 것은 근육과 뼈의 움직임이에요.'},
        {'x': '똑딱단추를 끼울 때 손가락이 끼지 않게 하기', 'ok': None, 'w': '안전을 위해 지켜요. 할핀을 쓰면 더 조심해요. (지도서 336쪽)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>탐구 활동 (「과학」 91쪽, 지도서 335쪽 활동해요 2·3)</h3><p>뼈와 근육 모형을 만들고, 손잡이를 잡아당겼다 밀면서 안쪽 근육 도안·바깥쪽 근육 도안·아래팔뼈 도안에 나타나는 변화를 관찰합니다.</p>'
            '<p>‘변인 통제’라는 말은 쓰지 않습니다. ‘아래팔뼈를 직접 들어 올리기’ 카드는 오개념 ‘뼈가 스스로 움직여 몸이 움직인다’(지도서 335쪽)를 짚으려고 이 자료에서 더한 것입니다.</p>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 3, 'g': 'arm', 'hd': '손잡이를 잡아당기거나 밀면 모형은 어떻게 될까요?',
   'ask': '표의 칸을 눌러 예상을 골라요. 누를 때마다 바뀌어요. 그렇게 예상한 까닭도 붙여요.',
   'ph': '손잡이를 잡아당기면 안쪽 근육 도안이 ~할 것 같아요. 왜냐하면 ~',
   'tip': '내 팔을 구부릴 때 위팔 안쪽이 어떻게 느껴졌는지 떠올려 봐요. 예상은 틀려도 괜찮아요.',
   'note': ('<h3>진행 팁</h3><p>예상은 채점하지 않습니다. 이 표는 ‘예상과 결과 비교’에서 다시 나옵니다. ‘아래팔뼈가 스스로 올라간다’처럼 뼈가 움직임을 만든다고 보는 예상이 나오면 바로잡지 말고 모형 결과로 확인합니다(지도서 335쪽 오개념).</p>')},
  {'k': 'lab', 't': '모형 만들고 관찰하기', 'min': 9, 'hd': '뼈와 근육 모형을 만들어 손잡이를 잡아당겼다 밀어 봐요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 본 것은 표와 「실험관찰」 53쪽에 써요.',
   'list': ['① 아래팔뼈 도안을 위팔뼈 도안 사이에 끼워 똑딱단추로 이어요.',
            '② 아래팔뼈 도안과 손잡이를 안쪽 근육 도안 사이에 끼워 이어요.',
            '③ 위팔뼈 도안을 안쪽 근육 도안 사이에 끼워 이어요.',
            '④ 바깥쪽 근육 도안을 위팔뼈·아래팔뼈 도안에 각각 이어요.',
            '⑤ 손잡이를 잡아당겼다 밀며 살펴보고, 내 팔과도 견줘요.'],
   'safe': ['똑딱단추·할핀에 손가락이 끼거나 찔리지 않게 조심해요.'],
   'table': {'corner': '뼈와 근육 모형', 'cols': ['본 것'], 'rows': ['잡아당길 때', '밀 때', '내 팔을 구부릴 때'], 'ph': ['본 그대로 써요'], 'note': '안쪽 근육 · 바깥쪽 근육 · 아래팔뼈를 모두 써요.'},
   'note': ('<h3>교과서 순서 (「과학」 91쪽 · 「실험관찰」 52~53쪽, 지도서 335쪽)</h3><ol><li>아래팔뼈 도안을 위팔뼈 도안 사이에 끼우고 똑딱단추로 연결합니다.</li><li>아래팔뼈 도안을 안쪽 근육 도안 사이에 끼우고 똑딱단추로 연결한 다음, 손잡이도 안쪽 근육 도안 사이에 끼우고 똑딱단추로 연결합니다.</li><li>위팔뼈 도안을 안쪽 근육 도안 사이에 끼우고 똑딱단추로 연결합니다.</li><li>바깥쪽 근육 도안을 위팔뼈와 아래팔뼈 도안에 똑딱단추로 각각 연결합니다.</li></ol>'
            '<h3>결과 (지도서 335쪽 · 「실험관찰」 53쪽)</h3><ul><li>손잡이를 잡아당겼을 때: 안쪽 근육은 줄어든다. 바깥쪽 근육은 늘어난다. 아래팔뼈가 올라간다.</li><li>손잡이를 밀었을 때: 안쪽 근육은 늘어난다. 바깥쪽 근육은 줄어든다. 아래팔뼈가 내려간다.</li>'
            '<li>팔을 구부렸을 때: 팔 안쪽 근육이 줄어들고, 팔 바깥쪽 근육이 늘어나면서 아래팔뼈가 따라 올라가 팔이 구부러집니다. 팔을 펼 때는 반대입니다.</li></ul>'
            '<h3>지도 길잡이 (지도서 335·341쪽)</h3><p>실제 팔을 구부렸다 펴 보면서 근육의 변화를 모형실험과 비교하도록 지도한다. 손잡이를 잡아당겼다가 미는 것은 근육이 줄어들거나 늘어나는 상황을 의미한다는 것을 안내한다. 완성한 모형은 단원을 마무리할 때까지 보관하고, 폐기할 때는 종이·투명 필름·똑딱단추를 재질에 따라 분리배출한다.</p>'
            '<h3>참고 (지도서 338쪽)</h3><p>비닐봉지에 공기를 넣어 근육 모형을 만드는 방법도 있습니다.</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 3, 'g': 'arm', 'hd': '모둠별 관찰 결과를 모아 봐요',
   'ask': '모둠 단추를 누르고 ①②의 결과 칸을 눌러 본 것을 골라요. 다 넣으면 ‘반 전체’를 눌러요.',
   'note': ('<h3>입력 방법</h3><ul><li>모형에서 본 그대로 고릅니다. 자료는 이 기기 브라우저에 저장되므로 다른 반에서 쓰기 전에는 저장 내용을 지우거나 시크릿 창을 쓰세요.</li></ul>'
            '<h3>예상 결과 (지도서 335쪽)</h3><p>① 잡아당길 때 안쪽 근육 줄어들어요 · 바깥쪽 근육 늘어나요 · 아래팔뼈 올라가요 / ② 밀 때 안쪽 근육 늘어나요 · 바깥쪽 근육 줄어들어요 · 아래팔뼈 내려가요.</p>'
            '<h3>결과가 갈릴 때</h3><p>똑딱단추를 다른 구멍에 끼웠거나 ②·③ 순서가 바뀌면 근육 도안이 움직이지 않습니다. ‘틀린 것’이 아니라 ‘다시 볼 거리’로, 잘 된 모둠의 모형과 견주게 하세요. 반 전체를 보고 ‘안쪽과 바깥쪽 근육은 늘 서로 반대로 움직였나요?’를 물어보세요(이 자료).</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 3, 'g': 'arm', 'hd': '우리 예상과 반 전체 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸의 까닭을 써서 붙여요.',
   'f': ['~할 때 ~ 도안은 예상과 달랐어요. 왜냐하면 ~', '한 모둠은 결과가 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>발문</h3><ul><li>예상과 다른 칸은 어디인가요? 안쪽 근육과 바깥쪽 근육은 어떤 관계로 움직였나요?</li><li>아래팔뼈 도안을 움직인 것은 무엇이었나요?</li></ul>'
            '<h3>오개념 (지도서 335쪽)</h3><p>“뼈가 스스로 움직여 몸이 움직인다.” → 뼈는 스스로 움직일 수 없으며, 뼈에 연결되어 있는 근육이 줄어들거나 늘어나면서 뼈를 움직이게 하여 우리 몸이 움직인다.</p>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 5, 'g': 'arm', 'hd': '우리 반 자료로 몸이 움직이는 원리를 써요',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 우리 몸이 어떻게 움직이는지 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 자료를 보니', 'f2': '그래서 우리 몸은', 'ph': '근육이 ~하면서 뼈를 ~ 몸이 움직여요.',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「실험관찰」 53쪽 정리해요',
   'book': '근육이 줄어들거나 늘어나면서 뼈를 움직여 우리 몸이 움직인다.',
   'note': ('<h3>정리해요 발문 (지도서 336쪽)</h3><ul><li>뼈와 근육의 기능을 설명해 볼까요? — 뼈는 몸의 형태를 만들고 몸을 지탱하며, 심장, 폐, 뇌 등 몸속 기관을 보호합니다. 근육은 뼈에 연결되어 있으며, 뼈를 움직입니다.</li>'
            '<li>우리 몸이 움직이는 원리를 설명해 볼까요? — 뼈와 근육은 우리 몸을 움직이게 합니다. 근육이 줄어들거나 늘어나면서 뼈를 움직여 몸이 움직입니다.</li></ul>'
            '<h3>진행 팁</h3><p>근거 단추는 자료판에서 자동으로 만들어집니다. 학생 결론에 ‘수축·이완’ 같은 말을 쓰면 교과서 낱말 ‘줄어들거나 늘어나요’로 바꿔 말하게 하세요(이 자료).</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 5, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '뼈는 심장, 폐, 뇌 등 몸속 기관을 어떻게 할까요?', 'o': ['보호해요.', '움직이게 해요.', '소화해요.'], 'a': 0,
      'w': '뼈는 몸의 형태를 만들고 몸을 지탱하며, 몸속 기관을 보호해요. (지도서 336쪽 형성 평가 1)'},
     {'q': '팔을 구부릴 때 팔 안쪽 근육은 어떻게 될까요?', 'o': ['줄어들어요.', '늘어나요.', '변화 없어요.'], 'a': 0,
      'w': '팔 안쪽 근육이 줄어들고 바깥쪽 근육이 늘어나면서 아래팔뼈가 올라가요. (지도서 335쪽)'},
     {'q': '우리 몸이 움직이는 까닭으로 알맞은 것은?', 'o': ['근육이 줄어들거나 늘어나면서 뼈를 움직이기 때문이에요.', '뼈가 스스로 움직이기 때문이에요.', '뼈와 근육이 따로따로 움직이기 때문이에요.'], 'a': 0,
      'w': '뼈는 스스로 움직일 수 없어요. 뼈에 이어진 근육이 뼈를 움직여요. (지도서 335쪽 오개념)'},
     {'q': '의자에서 일어설 때 넓적다리 앞쪽 근육은 어떻게 될까요?', 'o': ['줄어들어요.', '늘어나요.', '변화 없어요.'], 'a': 0,
      'w': '앞쪽 근육이 줄어들고 뒤쪽 근육이 늘어나면서 다리뼈가 펴져 일어설 수 있어요. (지도서 336쪽 형성 평가 2)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1번 지도서 336쪽 형성 평가 1(보호), 2번 335쪽 활동해요 4, 3번 335쪽 오개념, 4번 336쪽 형성 평가 2(넓적다리 뒤쪽 근육이 줄어들고 앞쪽 근육이 늘어나면서 다리뼈가 구부러져 앉을 수 있고, 앞쪽 근육이 줄어들고 뒤쪽 근육이 늘어나면서 다리뼈가 펴져 일어설 수 있다)입니다.</p>'
            '<h3>지도 길잡이 (지도서 336쪽 정리)</h3><p>자리에서 일어나고 앉는 동작을 해 보며 다리 앞쪽과 뒤쪽 근육의 변화를 느껴 보게 하세요.</p>')},
 ],
},
# ===================================================================== 3차시
{
 'file': 'u4-l3.html', 'lessonKey': 'sci51-u4-l3', 'short': '3차시', 'soop': 'O2',
 'title': '🍚 우리가 먹은 음식물은 어떻게 될까?',
 'sub': SUB + '3차시 · 「과학」 92~93쪽 · 「실험관찰」 54~55쪽',
 'goal': '소화기관의 구조와 기능을 조사하고, 소화 과정 모형으로 음식물이 소화되는 과정을 관찰해 봅시다.',
 'grids': {'dig': DIG_GRID},
 'groups': 6,
 'photos': {
   'tray': {'svg': TRAY, 'name': '급식판'},
   'chew': {'svg': CHEW, 'name': '음식을 먹는 친구'},
   'bodyq': {'svg': BODYQ, 'name': '음식물은 몸속 어디로?'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>조사하기 전에 먼저 예상합니다.</b> 식도·위·작은창자·큰창자·간 가운데 음식물이 지나가는 곳과 흡수하는 것을 예상 표에 고른 뒤, 소화기관 도안과 스마트 기기로 조사합니다.</li>'
   '<li><b>조사 결과를 우리 반 자료판에 모아</b> 예상과 견주고, ‘간은 음식물이 지나가지 않지만 소화기관’(지도서 346쪽 오개념)을 반 전체 결과로 확인합니다.</li>'
   '<li>소화 과정 모형을 만들어 막대를 천천히 내리며 음식물이 어떻게 변하는지 보고, 결론은 근거로 쓴 뒤 교과서 문장과 견줍니다.</li>'
   + flow(['보기-생각하기 3분', '예상 3분', '조사 계획 3분', '소화기관 조사 8분', '우리 반 자료판 3분', '예상과 결과 비교 3분', '소화 과정 모형 7분', '근거로 결론 5분', '개념 확인 5분'], 40, '도입 5분·전개 30분·정리 5분, 344쪽') +
   '<li>「과학」 92~93쪽 · 「실험관찰」 54~55쪽 · 지도서 344~353쪽</li></ul>'
   '<h3>학습 목표 (지도서 344쪽)</h3><ul><li>소화기관의 구조와 기능을 조사하고, 소화 과정 모형으로 음식물이 소화되는 과정을 관찰할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 344쪽)</h3><ul><li>모둠별: 색연필, 스마트 기기, 셀로판테이프, 풀</li><li>개인별: 소화기관 도안(「실험관찰」 83쪽), 소화 과정 막대(「실험관찰」 85쪽)</li>'
   '<li>준비물 길잡이: 도안과 막대를 뜯을 때 찢어지지 않도록 주의한다. 스마트 기기의 고장·충전 여부를 미리 확인하고, 소화기관 자료를 찾을 누리집이나 콘텐츠를 미리 알려 준다. 유해 사이트에 접속하지 않도록 지도한다.</li></ul>'
   '<h3>차시 평가 (지도서 348쪽)</h3><ul><li>평가 목표: 소화기관의 구조와 기능을 설명할 수 있다. 평가 방법: 관찰 평가, 구술·발표 평가</li>'
   '<li>지식·이해 — 소화기관의 구조와 기능을 설명할 수 있다. / 과정·기능 — 소화 과정 모형을 만들어 소화기관에서 음식물이 소화되는 과정을 관찰할 수 있다. / 가치·태도 — 소화기관의 구조와 기능에 흥미와 호기심을 가졌다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['02'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '보기-생각하기', 'min': 3, 'hd': '아침에 먹은 음식물은 몸속에서 어떻게 되었을까요? 똥은 어떻게 만들어질까요?',
   'ask': '세 그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'tray', 'cap': '그림 ①', 'sub': '오늘의 급식'}, {'p': 'chew', 'cap': '그림 ②', 'sub': '음식을 먹는 친구'},
             {'p': 'bodyq', 'cap': '그림 ③', 'sub': '음식물은 어디로 갈까?'}],
   'f': ['그림 ~에 ~이 보여요.', '먹은 음식물은 ~할 것 같아요.', '음식물은 몸속에서 ~?'],
   'note': ('<h3>발문 (지도서 345쪽 도입)</h3><ul><li>똥은 어떻게 만들어질까요? 음식물을 먹어야 하는 까닭은 무엇일까요?</li><li>소화와 소화기관이란 무엇일까요?</li></ul>'
            '<h3>예상 반응 (지도서 345쪽)</h3><ul><li>소화되고 남은 음식물 찌꺼기가 똥이 됩니다.</li><li>우리는 음식물에서 몸에 필요한 영양소를 얻기 때문입니다.</li><li>음식물 속의 영양소를 몸에서 흡수할 수 있도록 음식물을 잘게 쪼개는 과정을 소화라고 하며, 이를 담당하는 기관을 소화기관이라고 합니다.</li></ul>'
            '<p>그림은 이 자료에서 직접 그린 것입니다. 그림 ③에는 소화기관을 그리지 않았습니다(조사 전에 답이 보이지 않게).</p>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 3, 'g': 'dig', 'hd': '음식물은 어디를 지나가고, 어디에서 흡수될까요?',
   'ask': '표의 칸을 눌러 예상을 골라요. 누를 때마다 바뀌어요. 그렇게 예상한 까닭도 붙여요.',
   'ph': '~에는 음식물이 ~ 것 같아요. 왜냐하면 ~',
   'tip': '소화는 음식물 속의 영양소를 흡수할 수 있게 잘게 쪼개는 과정이에요. 예상은 틀려도 괜찮아요.',
   'note': ('<h3>진행 팁</h3><p>예상은 채점하지 않습니다. ‘간에도 음식물이 지나간다’, ‘위에서 영양소를 흡수한다’ 같은 예상이 나와도 바로잡지 말고 조사 결과로 확인합니다. 이 표는 ‘예상과 결과 비교’에서 다시 나옵니다.</p>')},
  {'k': 'design', 't': '조사 계획', 'min': 3, 'hd': '소화기관의 구조와 기능을 어떻게 조사할까요?',
   'ask': '무엇으로 조사하고 무엇을 지킬지 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 무엇으로 조사할까요? (여러 개 골라요)',
      'items': [
        {'x': '소화기관 도안을 보고 그림과 이름을 색연필로 잇기', 'ok': True, 'w': '「실험관찰」 54쪽 순서예요. (지도서 345쪽)'},
        {'x': '스마트 기기로 소화기관이 하는 일 찾기', 'ok': True, 'w': '조사한 것을 그대로 옮기지 말고 정리해서 써요. (지도서 345쪽)'},
        {'x': '「과학」 92쪽 그림 살펴보기', 'ok': True, 'w': '소화기관의 생김새와 위치를 확인해요.'},
        {'x': '친구가 말한 것을 확인하지 않고 그대로 쓰기', 'ok': False, 'w': '올바른 정보인지 확인해야 해요. (지도서 345쪽)'},
      ]},
     {'q': '② 무엇을 조사할까요? 무엇을 지킬까요? (여러 개 골라요)',
      'items': [
        {'x': '소화기관마다 생김새 알아보기', 'ok': True, 'w': '긴 관, 주머니, 구불구불한 관 … (지도서 346쪽)'},
        {'x': '소화기관마다 하는 일 알아보기', 'ok': True, 'w': '음식물을 쪼개는지, 흡수하는지 찾아요. (지도서 345쪽)'},
        {'x': '유해 사이트에 들어가지 않기', 'ok': None, 'w': '스마트 기기를 쓸 때 지켜요(안전). (지도서 344·346쪽)'},
        {'x': '도안을 뜯을 때 찢어지지 않게 하기', 'ok': None, 'w': '준비물 길잡이예요. (지도서 344쪽)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>지도 길잡이 (지도서 345쪽)</h3><ul><li>소화기관 도안에서 관찰한 내용을 떠올리면서 소화기관의 기능을 조사하도록 한다.</li><li>조사한 자료를 그대로 쓰는 것이 아니라 정리해서 쓰도록 안내한다.</li><li>누리망 자료를 활용할 때에는 올바른 정보인지 확인할 수 있도록 안내한다.</li></ul>'
            '<p>안전(지도서 346쪽): 조사 활동을 할 때 학생들의 수준에 맞지 않거나 유해한 정보를 접하지 않도록 주의한다.</p>')},
  {'k': 'lab', 't': '소화기관 조사하기', 'routine': '조사하고 정리하기', 'min': 8, 'hd': '소화기관의 생김새와 하는 일을 조사해요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 찾은 것은 표와 「실험관찰」 54쪽에 써요.',
   'list': ['① 소화기관 도안을 보고 그림과 이름을 색연필로 이어요.',
            '② 스마트 기기와 교과서로 소화기관마다 하는 일을 찾아요.',
            '③ 음식물이 지나가는 곳인지, 무엇을 흡수하는지도 찾아요.',
            '④ 찾은 것을 내 말로 줄여 표에 써요.'],
   'safe': ['유해 사이트에 들어가지 않아요.', '찾은 정보가 올바른지 교과서와 견줘요.'],
   'table': {'corner': '소화기관', 'cols': ['생김새', '하는 일'], 'rows': ['식도', '위', '작은창자', '큰창자', '간'],
             'ph': ['모양', '내 말로 짧게']},
   'note': ('<h3>교과서 (「과학」 92쪽 활동해요 1 · 「실험관찰」 54쪽)</h3><p>소화기관 도안과 스마트 기기를 이용해 소화기관의 구조와 기능을 알아봅시다. ① 소화기관 도안을 관찰해 소화기관 그림과 이름을 색연필로 연결해 봅시다. ② 소화기관의 기능을 조사해 써 봅시다.</p>'
            '<h3>예상 결과 (지도서 345~346쪽)</h3><ul><li>입: 음식물을 이로 잘게 부수고, 혀로 침과 섞어 물러지게 합니다. 식도: 음식물이 위로 이동하는 통로입니다(긴 관 모양).</li>'
            '<li>위: 소화를 돕는 액체를 분비해 음식물을 잘게 쪼갭니다(볼록한 주머니 모양).</li><li>작은창자: 소화를 돕는 액체를 분비해 음식물을 더 잘게 쪼개고, 영양소와 대부분의 수분을 흡수합니다(가늘고 구불구불한 관).</li>'
            '<li>큰창자: 음식물 찌꺼기에서 수분을 흡수합니다(굵은 관, 작은창자의 바깥쪽). 항문: 음식물 찌꺼기를 몸 밖으로 내보냅니다.</li><li>간, 쓸개, 이자도 소화를 돕습니다(음식물이 지나가지 않음).</li></ul>'
            '<p>표에는 입·항문을 넣지 않고 다섯 기관만 두었습니다(화면 크기, 이 자료). 입·항문은 「실험관찰」에 함께 씁니다.</p>'
            '<h3>지도상의 유의점 (지도서 345쪽)</h3><p>이 차시에서는 음식물이 지나가는 기관을 중심으로 다루고, 간, 쓸개, 이자처럼 소화를 돕는 기관이나 영양소의 흡수에 관한 내용은 자세히 다루지 않는다. 표의 ‘간’ 줄은 ‘음식물이 지나가지 않지만 소화를 돕는 기관’(346쪽 오개념)을 확인하는 데만 쓰고, 간이 하는 일을 자세히 조사하게 하지는 않습니다(이 자료). ‘흡수하는 것’ 칸도 교과서 수준(작은창자 영양소와 대부분의 수분, 큰창자 수분)까지만 다룹니다.</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 3, 'g': 'dig', 'hd': '모둠별 조사 결과를 모아 봐요',
   'ask': '모둠 단추를 누르고 결과 칸을 눌러 조사한 것을 골라요. 다 넣으면 ‘반 전체’를 눌러요.',
   'note': ('<h3>예상 결과 (지도서 345~346쪽)</h3><p>식도 지나가요 · 흡수하지 않아요 / 위 지나가요 · 흡수하지 않아요 / 작은창자 지나가요 · 영양소와 수분 / 큰창자 지나가요 · 수분 / 간 지나가지 않아요 · 흡수하지 않아요.</p>'
            '<h3>결과가 갈릴 때</h3><p>‘위에서 흡수한다’로 고른 모둠이 있으면 교과서가 위의 일을 무엇이라고 했는지 다시 찾아보게 하세요(위: 소화를 돕는 액체를 분비해 음식물을 잘게 쪼갬). 수분은 소화되지 않고 대부분 작은창자에서 흡수됩니다(지도서 347쪽 유의점). 흡수 과정은 자세히 다루지 않습니다.</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 3, 'g': 'dig', 'hd': '우리 예상과 반 전체 조사 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸의 까닭을 써서 붙여요.',
   'f': ['~은 예상과 달랐어요. 왜냐하면 ~', '모둠마다 고른 것이 달랐던 칸은 ~예요. ~ 때문인 것 같아요.'],
   'note': ('<h3>발문</h3><ul><li>음식물이 지나가지 않는데도 소화기관인 것은 무엇인가요? 왜 소화기관일까요?</li></ul>'
            '<h3>오개념 (지도서 346쪽)</h3><ul><li>간, 쓸개, 이자는 음식물이 지나가지 않지만, 소화를 돕는 액체를 만들거나 분비하므로 소화기관에 포함된다는 것을 지도한다.</li>'
            '<li>“음식물을 먹고 바로 똥이 나오면 소화가 잘된 것이다.” → 먹은 직후에 똥을 누고 싶은 것은 위에 음식물이 들어오면 큰창자를 자극해 쌓여 있던 찌꺼기를 내보내도록 신호를 보내는 것이다. 일반적으로 먹은 음식물이 소화기관을 통과해 찌꺼기가 되려면 16시간 이상 걸린다.</li></ul>')},
  {'k': 'lab', 't': '소화 과정 모형', 'routine': '모형으로 관찰하기', 'min': 7, 'hd': '소화 과정 모형을 만들어 막대를 천천히 내려 봐요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 음식물이 어떻게 변하는지 표에 써요.',
   'list': ['① 소화기관 도안에 구멍을 낸 다음, 도안을 반으로 접어요.',
            '② 소화 과정 막대를 도안 안에 넣고 셀로판테이프나 풀로 붙여요.',
            '③ 구멍으로 음식물이 잘 보이는지 확인해요.',
            '④ 막대를 천천히 내리며 음식물이 지나는 기관과 모습을 살펴요.'],
   'safe': ['도안과 막대가 찢어지지 않게 천천히 다뤄요.'],
   'table': {'corner': '막대를 내릴 때', 'cols': ['본 것'], 'rows': ['음식물이 지나간 차례', '음식물의 모습 변화'], 'ph': ['본 그대로 써요']},
   'note': ('<h3>교과서 순서 (「과학」 93쪽 · 「실험관찰」 55쪽, 지도서 346~347쪽)</h3><ol><li>소화기관 도안에 구멍을 낸 다음, 소화기관 도안을 반으로 접습니다.</li><li>소화 과정 막대를 소화기관 도안 안에 넣은 다음 셀로판테이프나 풀로 붙입니다.</li><li>소화 과정 막대를 내리면서 음식물이 소화되는 과정을 관찰해 봅시다. — 음식물은 소화기관을 이동하면서 (잘게) 쪼개집니다.</li></ol>'
            '<h3>탐구 활동 시 유의점 (지도서 345쪽)</h3><p>소화 과정 막대를 천천히 내리면서 음식물이 어떤 소화기관을 거치며 어떤 모습으로 변하는지 관찰하도록 지도한다. 구멍으로 음식물이 제대로 보이는지 확인한 뒤 붙이도록 안내한다(「실험관찰」 55쪽 지도 길잡이).</p>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 5, 'g': 'dig', 'hd': '우리 반 자료로 음식물이 소화되는 과정을 써요',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 음식물이 어떻게 소화되는지 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 자료를 보니', 'f2': '그래서 우리가 먹은 음식물은', 'ph': '음식물은 ~을 거치며 ~되고, 남은 찌꺼기는 ~',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 93쪽 정리해요',
   'book': '음식물은 입, 식도, 위, 작은창자, 큰창자를 거치며 소화되고, 남은 음식물 찌꺼기는 항문을 통해 몸 밖으로 배출됩니다.',
   'note': ('<h3>정리 발문 (지도서 346쪽)</h3><ul><li>소화기관의 종류와 기능을 정리해 볼까요? — 소화기관에는 입, 식도, 위, 작은창자, 큰창자, 항문 등이 있습니다. 소화기관은 음식물을 잘게 쪼개 음식물 속의 영양소를 몸속으로 흡수합니다.</li>'
            '<li>음식물의 소화 과정을 설명해 볼까요? — 소화 과정에서 음식물이 잘게 쪼개져 영양소와 수분은 몸속으로 흡수되고, 나머지는 항문을 통해 몸 밖으로 배출됩니다.</li></ul>'
            '<p>교과서 문장 상자에는 정리해요 문장 하나만 두었습니다(화면 크기). 학생 결론에 ‘소화액·소장·대장’이 나오면 교과서 낱말로 바꿔 말하게 하세요.</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 5, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '음식물을 잘게 쪼개 영양소를 몸속으로 흡수하는 기관을 무엇이라고 할까요?', 'o': ['소화기관', '배설기관', '호흡기관'], 'a': 0,
      'w': '소화를 담당하는 기관을 소화기관이라고 해요. (지도서 346쪽 형성 평가 1)'},
     {'q': '영양소와 대부분의 수분을 흡수하는 소화기관은?', 'o': ['작은창자', '식도', '간'], 'a': 0,
      'w': '작은창자는 음식물을 더 잘게 쪼개고, 영양소와 대부분의 수분을 흡수해요. (지도서 345쪽)'},
     {'q': '음식물이 지나가지 않지만 소화를 돕는 기관은?', 'o': ['간', '큰창자', '위'], 'a': 0,
      'w': '간·쓸개·이자는 음식물이 지나가지 않지만 소화를 도와 소화기관에 들어가요. (지도서 346쪽)'},
     {'q': '음식물을 꼭꼭 씹어 먹어야 하는 까닭으로 알맞은 것은?', 'o': ['음식물을 잘게 부수어 소화가 잘되게 하려고요.', '음식물이 식도를 지나가지 않게 하려고요.', '큰창자에서 영양소를 모두 흡수하게 하려고요.'], 'a': 0,
      'w': '꼭꼭 씹을수록 위에서 음식물을 잘게 부수는 데 도움이 되어 소화가 잘돼요. (지도서 346쪽 형성 평가 2)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1번 지도서 346쪽 형성 평가 1, 2·3번 345~346쪽 전개 2, 4번 346쪽 형성 평가 2(서술형: 입의 기능과 꼭꼭 씹어 먹어야 하는 까닭을 모두 옳게 쓰면 상, 한 가지만 쓰면 중)를 고르기로 바꾼 것입니다.</p>')},
 ],
},
# ===================================================================== 4차시
{
 'file': 'u4-l4.html', 'lessonKey': 'sci51-u4-l4', 'short': '4차시', 'soop': 'O1',
 'title': '❤️ 혈액은 어떻게 온몸을 돌까?',
 'sub': SUB + '4차시 · 「과학」 94~95쪽 · 「실험관찰」 56~57쪽',
 'goal': '순환기관의 구조와 기능을 조사하고, 순환기관 모형실험으로 혈액이 몸속에서 어떻게 순환하는지 설명해 봅시다.',
 'grids': {'pump': PUMP_GRID},
 'groups': 6,
 'photos': {
   'aed': {'svg': AED, 'name': '자동 심장 충격기 표시'},
   'chest': {'svg': CHESTHAND, 'name': '가슴에 손을 얹은 친구'},
   'pump': {'svg': PUMPSET, 'name': '수조와 호스가 달린 펌프'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>모형실험에서 무엇을 다르게 할지 아이들이 정합니다.</b> 지도서 354쪽 유의점(펌프를 빠르게 쥐었다 폈을 때와 느리게 쥐었다 폈을 때 붉은 색소 물의 빠르기를 비교)을 실험 설계로 바꾸었습니다.</li>'
   '<li><b>10초 동안 쥔 횟수</b>를 세어 자료판에 넣고, 빠르기와 견줍니다(10초 동안 세기는 이 자료에서 더한 기록).</li>'
   '<li>붉은 색소 물·호스·펌프가 우리 몸의 무엇과 같은지 근거로 결론을 쓴 뒤 교과서 문장과 견줍니다.</li>'
   + flow(['보기-생각하기 3분', '순환기관 조사 6분', '실험 설계 3분', '예상 3분', '순환기관 모형실험 8분', '우리 반 자료판 3분', '예상과 결과 비교 3분', '근거로 결론 5분', '개념 확인 6분'], 40, '도입 5분·전개 30분·정리 5분, 354쪽') +
   '<li>「과학」 94~95쪽 · 「실험관찰」 56~57쪽 · 지도서 354~361쪽</li></ul>'
   '<h3>학습 목표 (지도서 354쪽)</h3><ul><li>순환기관의 구조와 기능을 조사하고, 순환기관 모형실험으로 혈액이 우리 몸속에서 어떻게 순환하는지 설명할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 354쪽)</h3><ul><li>모둠별: 순환기관 모형, 색연필, 스마트 기기, 물이 든 수조, 식용 색소(붉은색), 호스가 달린 펌프</li><li>개인별: 실험복, 보안경, 실험용 장갑</li>'
   '<li>준비물 길잡이: 호스가 너무 길면 끝을 미리 잘라 준비한다. 물에 잠기지 않는 쪽 호스를 짧게 하면 관찰하기 편리하다. 붉은 색소 물이 튈 수 있으므로 실험복과 보안경을 준비한다.</li></ul>'
   '<h3>차시 평가 (지도서 358쪽)</h3><ul><li>평가 목표: 순환기관의 구조와 기능을 설명할 수 있다. 평가 방법: 관찰 평가, 서술·논술 평가</li>'
   '<li>지식·이해 — 순환기관의 구조와 기능을 설명할 수 있다. / 과정·기능 — 순환기관 모형실험으로 혈액이 몸속에서 어떻게 순환하는지 관찰할 수 있다(도달 피드백: 펌프를 쥐었다 펴는 속도를 다르게 해 보며 실제 순환기관이 하는 일과 비교). / 가치·태도 — 모둠원과 협력하면서 참여했다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['02'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '보기-생각하기', 'min': 3, 'hd': '응급 상황에 쓰는 도구에 왜 심장 표시가 있을까요?',
   'ask': '세 그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'aed', 'cap': '그림 ①', 'sub': '자동 심장 충격기 표시'}, {'p': 'chest', 'cap': '그림 ②', 'sub': '가슴에 손을 얹은 친구'},
             {'p': 'pump', 'cap': '그림 ③', 'sub': '오늘 쓸 실험 장치'}],
   'f': ['그림 ~에 ~이 보여요.', '심장은 ~ 일을 할 것 같아요.', '혈액은 몸속에서 ~?'],
   'note': ('<h3>도입 (지도서 354~355쪽)</h3><p>응급 상황에 사용하는 도구의 심장 표시를 관찰합니다. 자동 심장 충격기는 심장 제세동기라고도 하며, 심장이 멈춘 경우 전극을 통해 심장에 전기 충격을 주어 정상 심장박동을 회복시켜 주는 기계이다. 인공호흡과 심장 마사지로 호흡과 심장박동을 회복시키는 심폐 소생술을 할 때 쓰인다.</p>'
            '<p>그림은 이 자료에서 직접 그린 것입니다. 그림 ②는 내 심장의 위치와 뛰는 것을 느껴 보는 장면입니다(지도서 356쪽 지도 길잡이: 주먹을 쥐고 왼쪽 가슴에 대 보며 크기 가늠).</p>')},
  {'k': 'lab', 't': '순환기관 조사하기', 'routine': '조사하고 정리하기', 'min': 6, 'hd': '심장과 혈관의 생김새와 하는 일을 조사해요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 찾은 것은 표와 「실험관찰」 56쪽에 써요.',
   'list': ['① 순환기관 모형을 보고 그림과 이름을 색연필로 이어요.',
            '② 주먹을 쥐고 왼쪽 가슴에 대어 심장의 크기와 위치를 가늠해요.',
            '③ 스마트 기기와 교과서로 심장과 혈관이 하는 일을 찾아요.'],
   'safe': ['유해 사이트에 들어가지 않아요.'],
   'table': {'corner': '순환기관', 'cols': ['생김새·위치', '하는 일'], 'rows': ['심장', '혈관'], 'ph': ['모양·있는 곳', '내 말로 짧게']},
   'note': ('<h3>교과서 (「과학」 94쪽 활동해요 · 「실험관찰」 56쪽)</h3><p>순환기관 모형과 스마트 기기를 이용해 순환기관의 구조와 기능을 알아봅시다. ① 순환기관 모형을 관찰해 그림과 이름을 색연필로 연결해 봅시다. ② 순환기관의 기능을 조사해 써 봅시다.</p>'
            '<h3>예상 결과 (지도서 355쪽)</h3><ul><li>심장은 자신의 주먹만 한 크기이며, 둥근 주머니 모양입니다. 가슴 중앙에서 왼쪽으로 약간 치우쳐 있습니다. 펌프 작용으로 혈액을 온몸으로 순환시킵니다.</li><li>혈관은 가늘고 긴 관 모양이며 복잡하게 얽혀 있고 온몸에 퍼져 있습니다. 혈액이 이동하는 통로입니다.</li></ul>'
            '<h3>오개념·유의점 (지도서 355~356쪽)</h3><p>그림의 붉은색과 푸른색 혈관은 서로 연결되어 있지 않다(×) — 구분하려고 색을 다르게 나타낸 것일 뿐 연결되어 있다. 동맥·정맥의 이름은 지도하지 않는다(학생 화면에도 쓰지 않음).</p>')},
  {'k': 'design', 't': '실험 설계', 'min': 3, 'hd': '순환기관 모형으로 혈액이 순환하는 모습을 어떻게 알아볼까요?',
   'ask': '어떻게 해 볼지, 무엇을 다르게 하고 무엇을 같게 할지 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 어떻게 해 볼까요? (여러 개 골라요)',
      'items': [
        {'x': '붉은 색소 물에 한쪽 호스만 넣고, 다른 쪽 호스는 물에 잠기지 않게 펌프 잡기', 'ok': True, 'w': '「과학」 95쪽 순서예요.'},
        {'x': '펌프를 손으로 쥐었다 폈다 하며 색소 물이 움직이는 모습 보기', 'ok': True, 'w': '「과학」 95쪽 순서예요.'},
        {'x': '펌프를 천천히 쥘 때와 빠르게 쥘 때를 견주기', 'ok': True, 'w': '쥐는 빠르기만 바꿔 붉은 색소 물의 모습을 견줘요. (지도서 354쪽 유의점)'},
        {'x': '호스 두 개를 모두 수조 밖으로 빼서 쥐기', 'ok': False, 'w': '한쪽 호스는 붉은 색소 물에 넣어야 물이 펌프로 들어와요.'},
      ]},
     {'q': '② 공정하게 견주려면, 안전하게 하려면? (여러 개 골라요)',
      'items': [
        {'x': '같은 펌프와 같은 호스로 하기', 'ok': True, 'w': '쥐는 빠르기만 달라야 공정하게 견줄 수 있어요.'},
        {'x': '10초 동안 쥔 횟수를 세어 두기', 'ok': None, 'w': '천천히·빠르게가 얼마나 달랐는지 숫자로 남겨요. (이 자료)'},
        {'x': '실험복·보안경·실험용 장갑 쓰기', 'ok': None, 'w': '색소 물이 튈 수 있어요(안전). (지도서 354·357쪽)'},
        {'x': '쥘 때 다른 친구가 호스를 잡아 주기', 'ok': None, 'w': '물을 수조 밖으로 흘리지 않게 협동해요(안전). (지도서 356쪽)'},
        {'x': '색소 물이 어떤 맛인지 살짝 맛보기', 'ok': False, 'w': '실험에 쓰는 물질은 맛보지 않아요(안전). (「실험관찰」 57쪽)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>지도서 근거</h3><ul><li>모형실험을 할 때 펌프를 빠르게 쥐었다 폈을 때와 느리게 쥐었다 폈을 때 붉은 색소 물의 빠르기를 비교해 실제 혈액도 심장의 박동에 따라 빠르기가 달라진다는 것을 알 수 있도록 지도한다(지도서 354쪽 유의점·361쪽 지도 길잡이).</li>'
            '<li>펌프에 물이 이동하는 방향이 표시되어 있다는 것을 안내한다(355쪽).</li><li>펌프를 쥐었다 폈다 하는 역할을 돌아가면서 하도록 한다(356쪽).</li></ul>'
            '<p>‘변인 통제’라는 말은 쓰지 않습니다. ‘10초 동안 쥔 횟수’는 이 자료에서 더한 기록입니다.</p>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 3, 'g': 'pump', 'hd': '펌프를 쥐었다 펴면 붉은 색소 물은 어떻게 될까요?',
   'ask': '표의 칸을 눌러 예상을 골라요. 누를 때마다 바뀌어요. 그렇게 예상한 까닭도 붙여요.',
   'ph': '펌프를 쥐면 색소 물이 ~ 쪽으로 나올 것 같아요. 왜냐하면 ~',
   'tip': '숫자 칸(10초 동안 쥔 횟수)은 실험하면서 세요. 예상은 틀려도 괜찮아요.',
   'note': ('<h3>진행 팁</h3><p>예상은 채점하지 않습니다. 이 표는 ‘예상과 결과 비교’에서 다시 나옵니다.</p>')},
  {'k': 'lab', 't': '순환기관 모형실험', 'min': 8, 'hd': '펌프를 천천히, 빠르게 쥐었다 펴며 붉은 색소 물을 살펴요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 10초 동안 쥔 횟수도 세어 표에 써요.',
   'list': ['① 실험복·보안경·실험용 장갑을 써요.',
            '② 식용 색소를 녹인 물에 한쪽 호스를 넣고, 다른 쪽 호스는 물에 잠기지 않게 펌프를 잡아요.',
            '③ 10초 동안 펌프를 천천히 쥐었다 펴며 횟수를 세고, 색소 물을 살펴요.',
            '④ 10초 동안 펌프를 빠르게 쥐었다 펴며 횟수를 세고, 색소 물을 살펴요.',
            '⑤ 역할을 바꿔 한 번 더 해요.'],
   'safe': ['붉은 색소 물이 눈에 튀지 않게 조심해요.', '실험에 쓰는 물질은 맛보지 않아요.', '물로 장난치지 않고, 수조 밖으로 흘리지 않아요.'],
   'table': {'corner': '펌프', 'cols': ['기록'], 'rows': ['천천히: 10초 동안 쥔 횟수', '천천히: 색소 물의 모습', '빠르게: 10초 동안 쥔 횟수', '빠르게: 색소 물의 모습'],
             'ph': ['본 그대로 써요']},
   'note': ('<h3>교과서 순서 (「과학」 95쪽 실험해요 · 「실험관찰」 57쪽, 지도서 355쪽)</h3><ol><li>식용 색소를 녹인 물에 한쪽 호스를 넣고, 다른 쪽 호스는 물에 잠기지 않게 펌프를 잡습니다.</li><li>펌프를 손으로 쥐었다 폈다 하며 붉은 색소 물이 이동하는 모습을 관찰해 봅시다.</li></ol>'
            '<h3>결과 (지도서 355쪽)</h3><p>펌프를 손으로 쥐면 물에 잠기지 않은 호스 쪽으로 붉은 색소 물이 나가고, 펌프를 쥔 손을 펴면 물에 잠긴 호스 쪽의 붉은 색소 물이 펌프로 들어갑니다. 빠르게 쥐었다 펴면 색소 물이 더 빠르게 이동합니다(지도서 354쪽 유의점의 비교).</p>'
            '<h3>안전·정리 (지도서 356·361쪽, 「실험관찰」 57쪽)</h3><p>물을 이용해 장난치지 않도록, 붉은 색소 물을 맛보지 않도록 지도한다. 개인차가 있으므로 모둠원에게 도움을 받을 수 있음을 안내한다. 수조·펌프는 씻어서 보관하고, 붉은 색소 물은 선생님 안내에 따라 개수대에 버린다.</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 3, 'g': 'pump', 'hd': '모둠별 실험 결과를 모아 봐요',
   'ask': '모둠 단추를 누르고 ①②의 칸을 눌러 본 것을 고르고, 10초 동안 쥔 횟수를 숫자로 써요. 다 넣으면 ‘반 전체’를 눌러요.',
   'note': ('<h3>예상 결과 (지도서 355쪽)</h3><p>① 천천히 · ② 빠르게 모두 색소 물은 물에 잠기지 않은 호스로 나옵니다. 빠르게 쥘수록 더 빠르게 많이 나옵니다. 10초 동안 쥔 횟수는 모둠마다 다릅니다(이 자료의 기록).</p>'
            '<h3>결과가 갈릴 때</h3><p>‘물에 잠긴 호스로 나온다’가 나오면 펌프에 표시된 물이 이동하는 방향(지도서 355쪽)을 확인하게 하고, 호스를 바꿔 끼웠는지 살피세요. 반 전체를 보고 ‘쥔 횟수가 많을수록 어떠했나요?’를 물어보세요.</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 3, 'g': 'pump', 'hd': '우리 예상과 반 전체 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 숫자 칸에는 모둠들이 센 횟수가 나와요. 다른 칸의 까닭을 써서 붙여요.',
   'f': ['~할 때 색소 물은 예상과 달랐어요. 왜냐하면 ~', '모둠마다 쥔 횟수가 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>발문 (지도서 355~356쪽)</h3><ul><li>붉은 색소 물, 호스, 펌프는 우리 몸의 어떤 부분과 같은 역할을 하는지 이야기해 볼까요? — 붉은 색소 물은 혈액, 호스는 혈관, 펌프는 심장과 같은 역할을 합니다.</li>'
            '<li>실험 장치와 실제 우리 몸의 순환기관에는 어떤 차이가 있을까요?(지도서 356쪽 유의점)</li></ul>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 5, 'g': 'pump', 'hd': '우리 반 자료로 혈액이 순환하는 까닭을 써요',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 심장과 혈관이 하는 일을 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 자료를 보니', 'f2': '그래서 우리 몸의 심장은', 'ph': '심장이 ~ 작용을 하여 혈액이 혈관을 통해 ~',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 95쪽 정리해요',
   'book': '심장의 펌프 작용으로 혈액이 혈관을 통해 온몸을 순환합니다.',
   'note': ('<h3>정리 발문 (지도서 356~357쪽)</h3><ul><li>순환기관에는 심장과 혈관이 있습니다. 심장은 펌프 작용으로 혈액을 온몸으로 순환시킵니다. 혈관은 혈액이 이동하는 통로입니다.</li>'
            '<li>심장에서 나온 혈액은 혈관을 따라 이동하며 영양소와 산소를 온몸에 운반하고, 다시 심장으로 돌아오는 순환 과정을 반복합니다.</li></ul>'
            '<h3>오개념 (지도서 356쪽)</h3><p>“우리 몸의 혈액은 각 세포와 직접 연결되어 있다.” → 혈액은 혈관 안에서만 순환한다(학생에게는 ‘혈액은 혈관을 따라 이동한다’ 정도로만, 혈관 이름은 쓰지 않음).</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 6, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '순환기관 모형실험에서 펌프는 우리 몸의 무엇과 같은 역할을 할까요?', 'o': ['심장', '혈관', '혈액'], 'a': 0,
      'w': '펌프는 심장, 호스는 혈관, 붉은 색소 물은 혈액과 같은 역할을 해요. (지도서 355쪽)'},
     {'q': '순환기관에 관한 설명으로 옳은 것은?', 'o': ['혈관은 혈액이 이동하는 통로예요.', '혈관은 몸의 중심 부위에만 퍼져 있어요.', '심장은 가슴 중앙에서 오른쪽으로 치우쳐 있어요.'], 'a': 0,
      'w': '혈관은 온몸에 퍼져 있고, 심장은 가슴 중앙에서 왼쪽으로 약간 치우쳐 있어요. (지도서 357쪽 정리 O·X)'},
     {'q': '펌프를 빠르게 쥐었다 펴면 붉은 색소 물은 어떻게 될까요?', 'o': ['더 빠르게 이동해요.', '더 느리게 이동해요.', '이동하지 않아요.'], 'a': 0,
      'w': '실제 혈액도 심장이 빠르게 뛰면 더 빠르게 이동해요. (지도서 354쪽 유의점)'},
     {'q': '심장박동이 멈추었을 때 빠른 시간 안에 심폐 소생술을 해야 하는 까닭은?', 'o': ['온몸에 영양소와 산소를 공급하지 못하기 때문이에요.', '혈관이 모두 사라지기 때문이에요.', '뼈가 움직이지 않기 때문이에요.'], 'a': 0,
      'w': '심장박동이 멈춰 온몸에 영양소와 산소를 공급하지 못하면 몸이 제 기능을 할 수 없어요. (지도서 357쪽 형성 평가 2)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1번 지도서 355쪽 전개 2, 2번 357쪽 정리 O·X 문제(⑴ 심장과 혈관은 연결되어 있다 ○ ⑵ 혈관은 혈액이 이동하는 통로이다 ○ ⑶ 혈관은 몸의 중심 부위에만 퍼져 있다 × ⑷ 심장은 … 오른쪽으로 치우쳐 있다 ×), 3번 354쪽 유의점, 4번 357쪽 형성 평가 2입니다. 형성 평가 1: 순환기관은 (혈액)이 온몸을 순환하도록 합니다.</p>')},
 ],
},
# ===================================================================== 5차시
{
 'file': 'u4-l5.html', 'lessonKey': 'sci51-u4-l5', 'short': '5차시', 'soop': 'O1',
 'title': '🫁 숨을 쉴 때 어떤 일이 일어날까?',
 'sub': SUB + '5차시 · 「과학」 96~97쪽 · 「실험관찰」 58~59쪽',
 'goal': '호흡기관의 구조와 기능을 조사하고, 숨을 쉴 때 가슴과 호흡기관 모형의 변화를 관찰해 공기가 이동하는 경로를 설명해 봅시다.',
 'grids': {'breath': BREATH_GRID},
 'groups': 6,
 'photos': {
   'swim': {'svg': SWIM, 'name': '수영하는 친구'},
   'kid': {'svg': BREATHKID, 'name': '가슴에 두 손을 얹은 친구'},
   'bag': {'svg': BAGMODEL, 'name': '종이봉투와 주름 빨대'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>내 가슴과 모형 두 가지를 직접 관찰합니다.</b> 가슴에 두 손을 얹고 숨을 들이마시고 내쉴 때(지도서 363쪽 유의점)와, 호흡기관 모형에 공기를 불어 넣을 때를 한 표에서 견줍니다.</li>'
   '<li>모둠별 결과를 자료판에 모아 예상과 견주고, 공기가 이동하는 경로를 근거로 결론을 쓴 뒤 교과서 문장과 견줍니다.</li>'
   '<li><b>몸 활동 안전</b>: 숨을 크게 쉬거나 불어 넣을 때 무리하지 않고, 어지러우면 바로 멈춥니다(「실험관찰」 59쪽). 몸이 불편한 학생은 관찰·기록을 맡깁니다(이 자료).</li>'
   + flow(['보기-생각하기 3분', '호흡기관 조사 6분', '실험 설계 3분', '예상 3분', '숨 쉬기와 모형 관찰 8분', '우리 반 자료판 3분', '예상과 결과 비교 3분', '근거로 결론 5분', '개념 확인 6분'], 40, '도입 5분·전개 30분·정리 5분, 362쪽') +
   '<li>「과학」 96~97쪽 · 「실험관찰」 58~59쪽 · 지도서 362~371쪽(순환 학습 과정안 370~371쪽)</li></ul>'
   '<h3>학습 목표 (지도서 362쪽)</h3><ul><li>호흡기관의 구조와 기능을 조사하고, 호흡할 때 공기가 이동하는 경로를 설명할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 362쪽)</h3><ul><li>모둠별: 호흡기관 모형, 색연필, 스마트 기기, 셀로판테이프</li><li>개인별: 종이봉투 2장, 주름 빨대 2개, 호흡기관 붙임딱지(「실험관찰」 73쪽)</li>'
   '<li>준비물 길잡이: 종이봉투 대신 너무 크지 않은 비닐봉지도 된다. 모둠별로 만들 수도 있지만 바람을 불어 넣는 주름 빨대는 하나이므로 위생상 한 명이 불어 넣도록 한다. 주름 빨대 대신 고무관과 주사기로 공기를 넣었다 빼는 실험도 할 수 있다.</li></ul>'
   '<h3>차시 평가 (지도서 366쪽)</h3><ul><li>평가 목표: 호흡기관의 구조와 기능을 설명할 수 있다. 평가 방법: 관찰 평가, 구술·발표 평가</li>'
   '<li>지식·이해 — 호흡기관의 구조와 기능을 설명할 수 있다. / 과정·기능 — 호흡기관 모형을 만들어 모형에 공기를 불어 넣으면 어떤 변화가 일어나는지 관찰할 수 있다. / 가치·태도 — 호흡기관에 흥미를 가지고 모형을 만드는 활동에 적극적으로 참여했다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['02'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '보기-생각하기', 'min': 3, 'hd': '수영할 때 왜 얼굴을 물 위로 내밀까요?',
   'ask': '세 그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'swim', 'cap': '그림 ①', 'sub': '수영하는 친구'}, {'p': 'kid', 'cap': '그림 ②', 'sub': '가슴에 두 손을 얹은 친구'},
             {'p': 'bag', 'cap': '그림 ③', 'sub': '오늘 만들 모형 재료'}],
   'f': ['그림 ~에서 ~이 보여요.', '숨을 쉬려면 ~ 것 같아요.', '숨을 쉴 때 몸속에서는 ~?'],
   'note': ('<h3>발문 (지도서 362쪽 도입)</h3><ul><li>수영할 때 숨을 어떻게 쉬었는지, 얼굴을 물 위로 내밀고 숨을 쉬는 까닭을 이야기해 볼까요?</li><li>호흡과 호흡기관이란 무엇일까요?</li></ul>'
            '<h3>예상 반응 (지도서 362쪽)</h3><ul><li>사람은 물속에서 숨을 쉬지 못하기 때문에 수영 중에 얼굴을 물 위로 내밀어 코로 숨을 들이마셔야 합니다.</li><li>숨을 들이마시고 내쉬는 활동을 호흡이라고 합니다. 호흡을 담당하는 기관을 호흡기관이라고 합니다.</li></ul>'
            '<p>수영 경험을 떠올리며 이야기할 때 친구의 이야기를 경청하고 배려하는 태도를 기르도록 지도한다(지도서 362쪽 인성). 그림은 이 자료에서 직접 그린 것입니다.</p>')},
  {'k': 'lab', 't': '호흡기관 조사하기', 'routine': '조사하고 정리하기', 'min': 6, 'hd': '호흡기관의 생김새와 하는 일을 조사해요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 찾은 것은 표와 「실험관찰」 58쪽에 써요.',
   'list': ['① 호흡기관 모형을 보고 그림과 이름을 색연필로 이어요.',
            '② 스마트 기기와 교과서로 호흡기관이 하는 일을 찾아요.',
            '③ 찾은 것을 내 말로 줄여 표에 써요.'],
   'safe': ['유해 사이트에 들어가지 않아요.'],
   'table': {'corner': '호흡기관', 'cols': ['생김새', '하는 일'], 'rows': ['코', '숨관', '숨관가지', '폐'], 'ph': ['모양·있는 곳', '내 말로 짧게']},
   'note': ('<h3>교과서 (「과학」 96쪽 활동해요 1 · 「실험관찰」 58쪽)</h3><p>호흡기관 모형과 스마트 기기를 이용해 호흡기관의 구조와 기능을 알아봅시다. ① 그림과 이름을 색연필로 연결 ② 기능을 조사해 쓰기.</p>'
            '<h3>예상 결과 (지도서 363~364쪽)</h3><ul><li>코: 얼굴 가운데, 콧속은 가는 털과 끈끈한 액체로 덮여 있음 / 공기가 드나드는 곳입니다.</li><li>숨관: 굵은 관 모양, 코에 연결 / 공기가 이동하는 통로입니다.</li>'
            '<li>숨관가지: 숨관과 폐를 연결하며 여러 개의 가지로 갈라져 있음 / 공기가 이동하는 통로입니다.</li><li>폐: 가슴의 좌우 양쪽에 한 개씩 / 공기 중의 산소를 받아들이고, 몸속에서 생긴 이산화 탄소를 몸 밖으로 내보냅니다.</li></ul>')},
  {'k': 'design', 't': '실험 설계', 'min': 3, 'hd': '숨을 쉴 때 일어나는 변화를 어떻게 관찰할까요?',
   'ask': '무엇을 해 보고 무엇을 지킬지 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 무엇을 해 볼까요? (여러 개 골라요)',
      'items': [
        {'x': '가슴에 두 손을 얹고 숨을 크게 들이마시고 내쉬기', 'ok': True, 'w': '손의 위치가 어떻게 변하는지 살펴요. (지도서 363쪽 유의점)'},
        {'x': '주름 빨대와 종이봉투로 호흡기관 모형 만들기', 'ok': True, 'w': '「과학」 97쪽 순서예요.'},
        {'x': '모형에 공기를 불어 넣고 봉투 살펴보기', 'ok': True, 'w': '불어 넣는 것은 숨을 들이마실 때에 해당해요. (지도서 363쪽)'},
        {'x': '숨을 오래 참으며 누가 오래 버티는지 겨루기', 'ok': False, 'w': '위험해요. 오늘 할 일은 숨을 쉴 때의 변화를 관찰하는 거예요.'},
      ]},
     {'q': '② 무엇을 지킬까요? (여러 개 골라요)',
      'items': [
        {'x': '빨대와 봉투 사이를 셀로판테이프로 빈틈없이 감기', 'ok': True, 'w': '공기가 새면 봉투가 잘 부풀지 않아요. (지도서 363쪽 지도 길잡이)'},
        {'x': '내 모형에는 나만 불어 넣기', 'ok': None, 'w': '위생을 위해 한 명만 불어요(안전). (지도서 362쪽)'},
        {'x': '무리하지 않고, 어지러우면 바로 멈추기', 'ok': None, 'w': '안전을 위해 꼭 지켜요. (「실험관찰」 59쪽)'},
        {'x': '종이봉투나 빨대로 장난치지 않기', 'ok': None, 'w': '안전을 위해 지켜요. (지도서 363쪽)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>지도서 근거</h3><ul><li>숨을 들이마시고 내쉴 때 코로 공기가 드나들며 가슴이 오르내리는 것을 관찰하게 한다. 가슴에 양손을 얹고 숨을 크게 들이마시고 내쉬면서 손의 위치가 어떻게 변하는지 주의 깊게 관찰하도록 한다(363쪽).</li>'
            '<li>호흡기관 모형에 공기를 불어 넣는 것은 우리가 숨을 들이마실 때에 해당한다는 것을 알려 준다(363쪽).</li></ul>'
            '<p>몸이 불편하거나 호흡이 힘든 학생은 크게 숨쉬기·불어 넣기를 하지 않고 관찰·기록을 맡게 합니다(이 자료, 학생마다 건강 상태 확인).</p>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 3, 'g': 'breath', 'hd': '숨을 쉴 때 가슴과 모형은 어떻게 될까요?',
   'ask': '표의 칸을 눌러 예상을 골라요. 누를 때마다 바뀌어요. 그렇게 예상한 까닭도 붙여요.',
   'ph': '숨을 들이마시면 가슴이 ~할 것 같아요. 왜냐하면 ~',
   'tip': '가슴과 봉투의 모습, 공기가 들어가는지 나가는지를 따로 생각해 봐요. 예상은 틀려도 괜찮아요.',
   'note': ('<h3>진행 팁</h3><p>예상은 채점하지 않습니다. 이 표는 ‘예상과 결과 비교’에서 다시 나옵니다.</p>')},
  {'k': 'lab', 't': '숨 쉬기와 모형 관찰', 'min': 8, 'hd': '내 가슴과 호흡기관 모형의 변화를 살펴요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 본 것은 표와 「실험관찰」 59쪽에 써요.',
   'list': ['① 가슴에 두 손을 얹고 숨을 크게 들이마셨다 내쉬며 손의 위치를 살펴요.',
            '② 주름 빨대 두 개의 긴 쪽을 셀로판테이프로 감아요.',
            '③ 짧은 쪽을 각각 종이봉투 안쪽에 넣고 셀로판테이프로 빈틈없이 감아요.',
            '④ 호흡기관 붙임딱지를 각 기관의 위치에 맞게 붙여요.',
            '⑤ 빨대로 공기를 천천히 불어 넣으며 봉투를 살펴요.'],
   'safe': ['무리하게 불지 않아요. 어지러우면 바로 멈춰요.', '내 모형에는 나만 불어 넣어요.', SAFE_BODY],
   'table': {'corner': '관찰', 'cols': ['본 것'], 'rows': ['숨을 들이마실 때 손', '숨을 내쉴 때 손', '공기를 불어 넣을 때 봉투'], 'ph': ['본 그대로 써요']},
   'note': ('<h3>교과서 순서 (「과학」 96~97쪽 · 「실험관찰」 59쪽, 지도서 363쪽)</h3><ol><li>숨을 들이마시고 내쉴 때 우리 몸에서 어떤 변화가 일어나는지 관찰해 볼까요? — 숨을 들이마시면 가슴이 부풀어 오릅니다. 숨을 내쉬면 가슴이 원래의 위치로 돌아갑니다.</li>'
            '<li>호흡기관 모형 만들기: ① 주름 빨대 두 개의 긴 쪽을 셀로판테이프로 감습니다. ② 짧은 쪽을 각각 종이봉투 안쪽에 넣고 셀로판테이프로 감습니다. ③ 호흡기관 붙임딱지를 각 기관의 위치에 맞게 붙입니다.</li>'
            '<li>모형에 공기를 불어 넣으면 — 종이봉투가 부풀어 오릅니다.</li></ol>'
            '<h3>지도 길잡이 (지도서 364쪽)</h3><p>모형은 공기를 불어 넣어 봉투가 부풀지만, 실제 호흡에서는 갈비뼈가 올라가고 가로막이 내려가며 공기가 몸속으로 들어온다. 모형과 실제 호흡의 차이점을 알려 준다(학생 화면에는 쓰지 않음).</p>'
            '<h3>안전 (「실험관찰」 59쪽, 지도서 362·363쪽)</h3><p>호흡기관 모형에 공기를 불어 넣을 때 무리하지 않도록 조심하며, 어지럼증을 느끼면 활동을 중단하도록 합니다. 종이봉투나 주름 빨대로 장난치지 않도록 지도한다.</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 3, 'g': 'breath', 'hd': '모둠별 관찰 결과를 모아 봐요',
   'ask': '모둠 단추를 누르고 ①②③의 칸을 눌러 본 것을 골라요. 다 넣으면 ‘반 전체’를 눌러요.',
   'note': ('<h3>예상 결과 (지도서 363쪽)</h3><p>① 들이마실 때 가슴 부풀어요 · 공기가 안으로 들어가요 / ② 내쉴 때 가슴 원래대로 돌아와요 · 밖으로 나가요 / ③ 불어 넣을 때 봉투 부풀어요 · 안으로 들어가요.</p>'
            '<h3>결과가 갈릴 때</h3><p>③에서 ‘변화 없어요’가 나오면 테이프 사이로 공기가 샜을 수 있습니다(363쪽). 가슴 변화가 작게 느껴진 모둠은 숨을 더 천천히 크게 쉬어 보게 하되, 무리하지 않게 하세요.</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 3, 'g': 'breath', 'hd': '우리 예상과 반 전체 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸의 까닭을 써서 붙여요.',
   'f': ['~할 때 ~은 예상과 달랐어요. 왜냐하면 ~', '모둠마다 결과가 달랐던 칸은 ~예요. ~ 때문인 것 같아요.'],
   'note': ('<h3>발문</h3><ul><li>모형의 종이봉투는 우리 몸의 무엇을 나타낼까요? 모형에 공기를 불어 넣는 것은 숨을 들이마실 때와 내쉴 때 가운데 어느 쪽에 해당할까요?(지도서 363쪽)</li></ul>'
            '<h3>오개념 (지도서 364쪽)</h3><p>“숨을 들이마실 때 우리 몸속으로 산소만 들어오고, 숨을 내쉴 때 이산화 탄소만 나간다.” → 들이마시고 내쉬는 것은 모두 여러 가지 기체가 섞인 공기이며, 내쉬는 공기에는 이산화 탄소의 비율이 더 높다.</p>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 5, 'g': 'breath', 'hd': '우리 반 자료로 숨을 쉴 때 공기가 이동하는 경로를 써요',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 숨을 들이마시고 내쉴 때 공기가 어디를 지나가는지 써요. 다 쓰면 교과서와 견줘요.',
   'f1': '우리 반 자료를 보니', 'f2': '그래서 숨을 들이마실 때 공기는', 'ph': '공기는 코 → ~ → ~ → ~로 들어가고, 내쉴 때는 ~',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 97쪽 정리해요',
   'book': '숨을 들이마실 때: 코 → 숨관 → 숨관가지 → 폐 / 숨을 내쉴 때: 폐 → 숨관가지 → 숨관 → 코',
   'note': ('<h3>정리 (지도서 364~365쪽)</h3><ul><li>호흡기관에는 코, 숨관, 숨관가지, 폐 등이 있습니다. 호흡기관은 우리 몸에 필요한 산소를 받아들이고, 몸속에서 생긴 이산화 탄소를 내보내는 일을 합니다.</li>'
            '<li>코로 숨을 들이마시면 공기가 숨관, 숨관가지를 거쳐 폐로 들어갑니다. 숨을 내쉬면 몸속에서 생긴 이산화 탄소를 포함한 공기가 폐, 숨관가지, 숨관, 코를 거쳐 몸 밖으로 나갑니다.</li></ul>'
            '<p>공기가 드나드는 것(외호흡)만 다루고 몸속 세포에서 일어나는 일은 다루지 않습니다(지도서 362쪽).</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 6, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '호흡기관에 해당하지 않는 것은?', 'o': ['심장', '숨관가지', '폐'], 'a': 0,
      'w': '심장은 순환기관이에요. 호흡기관에는 코, 숨관, 숨관가지, 폐가 있어요. (지도서 365쪽 정리 문제)'},
     {'q': '숨을 들이마시면 공기가 코, 숨관, 숨관가지를 거쳐 어디로 들어갈까요?', 'o': ['폐', '위', '심장'], 'a': 0,
      'w': '공기는 폐로 들어가요. (지도서 365쪽 형성 평가 1)'},
     {'q': '공기 중의 산소를 받아들이고 이산화 탄소를 몸 밖으로 내보내는 기관은?', 'o': ['폐', '숨관', '코'], 'a': 0,
      'w': '코·숨관·숨관가지는 공기가 드나들거나 이동하는 곳이고, 폐가 산소를 받아들여요. (지도서 363쪽)'},
     {'q': '입으로도 숨을 쉴 수 있는 까닭은?', 'o': ['코와 입이 연결되어 있기 때문이에요.', '입 안에 폐가 있기 때문이에요.', '입으로는 이산화 탄소만 나가기 때문이에요.'], 'a': 0,
      'w': '코와 입은 연결되어 있어 입으로 숨을 쉬어도 공기가 숨관가지로 이동해요. (지도서 365쪽 형성 평가 2)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1번 지도서 365쪽 정리 문제(③ 심장), 2번 365쪽 형성 평가 1(들이마시면), 3번 363쪽 전개 2, 4번 365쪽 형성 평가 2입니다.</p>')},
 ],
},
# ===================================================================== 6차시
{
 'file': 'u4-l6.html', 'lessonKey': 'sci51-u4-l6', 'short': '6차시', 'soop': 'O2',
 'title': '🫘 노폐물은 어떻게 몸 밖으로 나갈까?',
 'sub': SUB + '6차시 · 「과학」 98~101쪽 · 「실험관찰」 60쪽',
 'goal': '배설기관의 구조와 기능을 조사해 생각 그물로 나타내고, 노폐물이 몸 밖으로 나가는 과정을 설명해 봅시다.',
 'grids': {'exc': EXC_GRID},
 'groups': 6,
 'photos': {
   'beans': {'svg': BEANS, 'name': '강낭콩과 팥'},
   'back': {'svg': BACKQ, 'name': '등허리 쪽에서 본 몸'},
   'sign': {'svg': TOILETSIGN, 'name': '화장실 표지'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>조사하기 전에 먼저 예상합니다.</b> 콩팥·오줌관·방광·큰창자 가운데 배설기관은 무엇이고 각각 무슨 일을 하는지 예상 표에 고릅니다. 큰창자 줄은 ‘똥을 내보내는 것도 배설이다’라는 오개념(지도서 373쪽)을 확인하려고 넣었습니다(이 자료).</li>'
   '<li>배설기관 모형과 스마트 기기로 조사해 <b>생각 그물</b>로 나타내고 발표합니다(지도서 374쪽). 모둠별 결과를 자료판에 모아 예상과 견주고, 근거로 결론을 쓴 뒤 교과서 문장과 견줍니다.</li>'
   + flow(['보기-생각하기 3분', '예상 3분', '조사 계획 3분', '조사하고 생각 그물 12분', '생각 그물 발표 4분', '우리 반 자료판 3분', '예상과 결과 비교 3분', '근거로 결론 5분', '개념 확인 4분'], 40, '도입 5분·전개 30분·정리 5분, 372쪽') +
   '<li>「과학」 98~101쪽(100~101쪽은 ‘체험 더하기’) · 「실험관찰」 60쪽 · 지도서 372~377쪽</li>'
   '<li>체험 더하기(「과학」 100~101쪽, 지도서 373쪽): ‘지능형 과학실 ON’ 누리집(science-on.kosac.re.kr) 학습 자료실에서 ‘우리 몸의 각 기관이 하는 일’을 검색해 식사할 때·잠을 잘 때·소변을 볼 때의 상황을 골라 각 기관을 3D로 관찰합니다. 이 화면에는 넣지 않았으니 시간이 남거나 다음 차시 도입에 쓰세요. 유해 사이트 접속, 기기에서 냄새·열이 나면 사용을 멈추도록 지도합니다.</li></ul>'
   '<h3>학습 목표 (지도서 372쪽)</h3><ul><li>배설기관의 구조와 기능을 조사해 발표할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 372쪽)</h3><ul><li>모둠별: 배설기관 모형, 색연필, 스마트 기기, 흰 종이</li><li>준비물 길잡이: 배설기관의 구조와 기능을 알 수 있는 참고 도서를 미리 읽어 오거나 가져오게 할 수도 있다. 스마트 기기의 고장·충전 여부를 미리 확인한다.</li></ul>'
   '<h3>차시 평가 (지도서 376쪽)</h3><ul><li>평가 목표: 배설기관의 구조와 기능을 설명할 수 있다. 평가 방법: 구술·발표, 서술·논술 평가</li>'
   '<li>지식·이해 — 배설기관의 구조와 기능을 설명할 수 있다. / 과정·기능 — 배설기관의 구조와 기능을 조사하여 발표할 수 있다. / 가치·태도 — 배설기관의 구조와 기능에 흥미를 갖고 탐구 활동에 적극적으로 참여했다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['02'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '보기-생각하기', 'min': 3, 'hd': '콩팥은 왜 ‘콩팥’이라는 이름이 붙었을까요?',
   'ask': '세 그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'beans', 'cap': '그림 ①', 'sub': '강낭콩과 팥'}, {'p': 'back', 'cap': '그림 ②', 'sub': '등허리 쪽에서 본 몸'},
             {'p': 'sign', 'cap': '그림 ③', 'sub': '화장실 표지'}],
   'f': ['그림 ~에서 ~이 보여요.', '콩팥은 ~처럼 생겼을 것 같아요.', '몸에 필요 없는 것은 ~?'],
   'note': ('<h3>발문 (지도서 373쪽 도입)</h3><ul><li>강낭콩, 팥, 콩팥의 생김새를 비교하여 이야기해 볼까요? 콩팥을 콩팥이라고 부르는 까닭은 무엇일까요?</li><li>우리 몸에 노폐물이 생기는 까닭은 무엇일까요? 배설과 배설기관이란 무엇일까요?</li></ul>'
            '<h3>예상 반응 (지도서 373쪽)</h3><ul><li>콩팥은 팥과 비슷한 색깔에 강낭콩처럼 길쭉하면서 약간 둥급니다. 강낭콩과 모양이 비슷하고 팥과 색깔이 비슷해서 콩팥이라고 부르는 것 같습니다.</li>'
            '<li>우리 몸에서 영양소가 쓰이면서 몸에 필요 없는 노폐물이 만들어지기 때문입니다.</li><li>노폐물을 걸러 내어 몸 밖으로 내보내는 과정을 배설이라고 합니다. 배설을 담당하는 기관을 배설기관이라고 합니다.</li></ul>'
            '<p>그림은 이 자료에서 직접 그린 것입니다(교과서 사진 아님). 그림 ②의 ‘?’는 콩팥이 있는 곳을 짐작해 보게 하려는 표시입니다.</p>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 3, 'g': 'exc', 'hd': '배설기관은 무엇이고, 각각 무슨 일을 할까요?',
   'ask': '표의 칸을 눌러 예상을 골라요. 누를 때마다 바뀌어요. 그렇게 예상한 까닭도 붙여요.',
   'ph': '~은 배설기관일 것 같아요. 왜냐하면 ~',
   'tip': '배설은 노폐물을 걸러 내어 몸 밖으로 내보내는 거예요. 예상은 틀려도 괜찮아요.',
   'note': ('<h3>진행 팁</h3><p>예상은 채점하지 않습니다. 큰창자를 배설기관으로 고르는 예상이 나와도 바로잡지 말고 조사·발표 뒤 ‘예상과 결과 비교’에서 다룹니다.</p>')},
  {'k': 'design', 't': '조사 계획', 'min': 3, 'hd': '배설기관을 어떻게 조사하고 나타낼까요?',
   'ask': '무엇을 조사하고 어떻게 나타낼지 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 무엇을 조사할까요? (여러 개 골라요)',
      'items': [
        {'x': '배설기관 모형을 보고 그림과 이름을 색연필로 잇기', 'ok': True, 'w': '「실험관찰」 60쪽 순서예요. (지도서 373쪽)'},
        {'x': '배설기관마다 생김새와 있는 곳 알아보기', 'ok': True, 'w': '강낭콩 모양, 긴 관, 작은 공 모양 … (지도서 374쪽)'},
        {'x': '배설기관마다 하는 일 알아보기', 'ok': True, 'w': '스마트 기기와 교과서로 찾아요. (지도서 373쪽)'},
        {'x': '콩팥 속의 아주 작은 구조까지 모두 외우기', 'ok': False, 'w': '콩팥의 세부 구조는 다루지 않아요. (지도서 377쪽)'},
      ]},
     {'q': '② 어떻게 나타낼까요? (여러 개 골라요)',
      'items': [
        {'x': '흰 종이에 생각 그물로 정리하기', 'ok': True, 'w': '가운데에 ‘배설기관’, 가지에 기관 이름·생김새·하는 일을 써요. (지도서 374쪽)'},
        {'x': '생김새는 그림으로도 나타내기', 'ok': True, 'w': '배설기관의 생김새를 그림으로 표현해요. (지도서 374쪽 예상 반응)'},
        {'x': '찾은 글을 그대로 길게 옮겨 쓰기', 'ok': False, 'w': '내 말로 짧게 정리해야 생각 그물이 한눈에 보여요.'},
        {'x': '유해 사이트에 들어가지 않기', 'ok': None, 'w': '스마트 기기를 쓸 때 지켜요(안전). (지도서 373쪽)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>탐구 활동 시 유의점 (지도서 373쪽)</h3><ul><li>평면적인 배설기관 모형을 보고 인체 구조에 관한 오개념이 생기지 않도록 다양한 시청각 자료를 활용한다.</li><li>재활용품이나 간단한 재료를 이용해 모형을 만들어 보는 활동을 제안할 수도 있다.</li></ul>'
            '<p>배설기관 모형을 관찰할 때 콩팥의 세부 구조는 다루지 않도록 한다(377쪽). 땀샘은 이 차시에서 다루지 않습니다(단원 유의점).</p>')},
  {'k': 'lab', 't': '조사하고 생각 그물', 'routine': '조사하고 생각 그물로 나타내기', 'min': 12, 'hd': '배설기관을 조사해 생각 그물로 나타내요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 찾은 것은 표에 짧게 쓰고, 흰 종이에 생각 그물을 그려요.',
   'list': ['① 배설기관 모형을 보고 그림과 이름을 색연필로 이어요.',
            '② 스마트 기기와 교과서로 배설기관의 생김새·있는 곳·하는 일을 찾아요.',
            '③ 흰 종이 가운데에 ‘배설기관’을 쓰고, 기관마다 가지를 뻗어요.',
            '④ 가지에 생김새(그림)와 하는 일을 써요.',
            '⑤ 노폐물이 지나가는 차례를 화살표로 이어요.'],
   'safe': ['유해 사이트에 들어가지 않아요.', '스마트 기기에서 냄새가 나거나 뜨거우면 바로 멈추고 선생님께 말해요.'],
   'table': {'corner': '배설기관', 'cols': ['생김새·있는 곳', '하는 일'], 'rows': ['콩팥', '오줌관', '방광'], 'ph': ['모양·있는 곳', '내 말로 짧게']},
   'note': ('<h3>교과서 (「과학」 98~99쪽 활동해요 · 「실험관찰」 60쪽)</h3><p>배설기관 모형과 스마트 기기를 이용해 배설기관의 구조와 기능을 알아봅시다. ① 그림과 이름을 색연필로 연결 ② 기능을 조사해 쓰기. 정리해요: 배설기관의 구조와 기능을 생각 그물로 표현해 볼까요?(지도서 374쪽)</p>'
            '<h3>예상 결과 (지도서 374쪽)</h3><ul><li>콩팥: 강낭콩 모양으로, 등허리 좌우에 한 개씩 있습니다. 혈액 속의 노폐물을 걸러 내어 오줌을 만듭니다.</li><li>오줌관: 두 개의 긴 관 모양입니다. 콩팥에서 만들어진 오줌이 이동하는 통로입니다.</li>'
            '<li>방광: 작은 공 모양으로, 오줌관에 연결되어 있습니다. 오줌을 모아 두었다가 몸 밖으로 내보냅니다.</li></ul>'
            '<h3>지도 길잡이 (지도서 374쪽)</h3><p>이전 차시에서 배운 뼈와 근육·소화·순환·호흡기관 등에서 영양소가 쓰이면서 노폐물이 만들어진다는 것을 이해하도록 지도한다. 콩팥에서 노폐물을 거르고 깨끗해진 혈액은 다시 순환기관을 통해 온몸을 순환한다는 것을 안내한다. 정리: 배설기관 모형은 정해진 곳에 보관, 스마트 기기는 전원을 끄고 정리(377쪽).</p>')},
  {'k': 'talk', 't': '생각 그물 발표', 'min': 4, 'hd': '모둠의 생각 그물을 발표하고, 노폐물이 나가는 길을 이야기해요',
   'ask': '다른 모둠의 생각 그물을 듣고, 노폐물이 지나가는 차례와 새로 알게 된 점을 써서 붙여요.',
   'cols': ['🧭 노폐물이 지나가는 차례', '💡 새로 알게 된 점'],
   'frames': ['혈액 속의 노폐물은 ~ → ~ → ~을 지나 몸 밖으로 나가요.', '~ 모둠의 생각 그물에서 ~을 새로 알았어요.'], 'toBoard': True,
   'note': ('<h3>발문 (지도서 374쪽 정리해요 2·3)</h3><ul><li>완성한 생각 그물을 발표해 봅시다.</li><li>배설기관에서 노폐물을 걸러 내어 몸 밖으로 내보내는 경로를 이야기해 볼까요?</li></ul>'
            '<h3>예상 반응 (지도서 374쪽)</h3><p>콩팥에서 혈액 속의 노폐물을 걸러 내어 오줌을 만들고, 오줌은 오줌관을 지나 방광에 모였다가 몸 밖으로 나갑니다. 발표를 들을 때 친구의 의견을 경청하게 하세요.</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 3, 'g': 'exc', 'hd': '모둠별 조사 결과를 모아 봐요',
   'ask': '모둠 단추를 누르고 결과 칸을 눌러 조사한 것을 골라요. 다 넣으면 ‘반 전체’를 눌러요.',
   'note': ('<h3>예상 결과 (지도서 373~374쪽)</h3><p>콩팥 배설기관 · 노폐물을 걸러 오줌을 만들어요 / 오줌관 배설기관 · 오줌이 지나는 통로 / 방광 배설기관 · 모았다 내보내요 / 큰창자 아니에요(소화기관) · 찌꺼기의 수분을 흡수해요.</p>'
            '<h3>결과가 갈릴 때</h3><p>큰창자를 배설기관으로 고른 모둠이 있으면 3차시 소화 과정 모형을 떠올리게 하세요. 똥은 소화되고 남은 음식물 찌꺼기이고, 오줌은 노폐물을 걸러 낸 것입니다(지도서 373쪽 오개념).</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 3, 'g': 'exc', 'hd': '우리 예상과 반 전체 조사 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸의 까닭을 써서 붙여요.',
   'f': ['~은 예상과 달랐어요. 왜냐하면 ~', '모둠마다 고른 것이 달랐던 칸은 ~예요. ~ 때문인 것 같아요.'],
   'note': ('<h3>오개념 (지도서 373쪽)</h3><p>“오줌과 똥을 몸 밖으로 내보내는 것을 배설이라고 한다.” → 똥은 소화기관에서 소화되고 남은 음식물 찌꺼기이며, 생명 활동의 결과로 생긴 노폐물을 배설기관에서 걸러 낸 것은 오줌이다. 오줌만 배설에 해당하며, 똥을 내보내는 것은 배출에 해당한다.</p>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 5, 'g': 'exc', 'hd': '우리 반 자료로 노폐물이 몸 밖으로 나가는 과정을 써요',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 노폐물이 어떻게 몸 밖으로 나가는지 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 자료를 보니', 'f2': '그래서 혈액 속의 노폐물은', 'ph': '콩팥에서 ~ 오줌을 만들고, 오줌은 ~',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 99쪽 정리해요',
   'book': '콩팥에서 혈액 속의 노폐물을 걸러 내어 오줌을 만들면, 오줌은 오줌관을 지나 방광에 모였다가 몸 밖으로 나갑니다.',
   'note': ('<h3>정리 (지도서 375쪽)</h3><ul><li>배설기관에는 콩팥, 오줌관, 방광 등이 있습니다. 배설기관은 혈액 속의 노폐물을 걸러 내어 몸 밖으로 내보냅니다.</li><li>노폐물이 걸러진 혈액은 콩팥에서 나와 다시 온몸을 순환합니다(374쪽).</li></ul>'
            '<h3>형성 평가 2 (지도서 375쪽)</h3><p>콩팥이 노폐물을 제대로 걸러 내지 못한다면? — 혈액 속의 노폐물을 제대로 걸러 내지 못해 몸속에 노폐물이 쌓여 병에 걸릴 수 있습니다.</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 4, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '콩팥에 관한 설명으로 옳은 것은?', 'o': ['혈액 속의 노폐물을 걸러 내요.', '오줌이 모이는 곳이에요.', '가슴의 양쪽에 한 개씩 있어요.'], 'a': 0,
      'w': '콩팥은 등허리 좌우에 한 개씩 있고, 혈액 속의 노폐물을 걸러 내어 오줌을 만들어요. 오줌이 모이는 곳은 방광이에요. (지도서 376쪽 정리 문제 1)'},
     {'q': '혈액 속의 노폐물이 몸 밖으로 나가는 차례로 알맞은 것은?', 'o': ['콩팥 → 오줌관 → 방광 → 몸 밖', '방광 → 오줌관 → 콩팥 → 몸 밖', '오줌관 → 콩팥 → 방광 → 몸 밖'], 'a': 0,
      'w': '노폐물이 콩팥을 거치며 오줌이 되고, 오줌관을 지나 방광에 모였다가 몸 밖으로 나가요. (지도서 376쪽 정리 문제 2)'},
     {'q': '배설기관이 아닌 것은?', 'o': ['큰창자', '방광', '오줌관'], 'a': 0,
      'w': '큰창자는 음식물 찌꺼기에서 수분을 흡수하는 소화기관이에요. 똥을 내보내는 것은 배설이 아니라 배출이에요. (지도서 373쪽 오개념)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1번 지도서 376쪽 정리 문제 1(③ 혈액 속의 노폐물을 걸러 낸다), 2번 376쪽 정리 문제 2(㉣ → ㉡ → ㉠ → ㉢), 3번 373쪽 오개념입니다. 형성 평가 1: 배설기관에는 콩팥, 오줌관, (방광) 등이 있습니다.</p>')},
 ],
},
# ===================================================================== 7차시
{
 'file': 'u4-l7.html', 'lessonKey': 'sci51-u4-l7', 'short': '7차시', 'soop': 'O1',
 'title': '🏃 운동할 때 우리 몸에서 어떤 변화가 일어날까?',
 'sub': SUB + '7차시 · 「과학」 102~103쪽 · 「실험관찰」 61쪽',
 'goal': '운동하기 전과 후의 체온과 맥박 수를 재어 견주고, 우리 몸의 여러 기관이 서로 관련되어 있음을 설명해 봅시다.',
 'grids': {'ex': EX_GRID},
 'groups': 6,
 'photos': {
   'run': {'svg': RUN, 'name': '달리기하는 친구들'},
   'jump': {'svg': JUMP, 'name': '제자리 뛰기'},
   'tools': {'svg': TOOLS, 'name': '체온계와 스마트 기기'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>언제·무엇을 잴지 아이들이 고르고</b>, 운동 전·운동 직후·5분 쉰 뒤에 체온과 1분 동안의 맥박 수를 재어 자료판에 숫자로 모읍니다(「과학」 102쪽).</li>'
   '<li>숨 쉬기와 땀도 함께 기록해, 반 전체 숫자를 근거로 ‘여러 기관이 서로 영향을 주고받는다’는 결론을 씁니다.</li>'
   '<li><b>건강 상태 확인이 먼저</b>: 수업 전에 몸이 아프거나 불편한 학생, 운동을 피해야 하는 학생이 있는지 확인하고, 그 학생은 운동하지 않고 재기·기록을 맡깁니다(지도서 378쪽 지도상의 유의점 ‘몸이 아프거나 불편한 학생을 미리 조사해 무리하게 참여하지 않도록 한다’, 이 자료).</li>'
   + flow(['보기-생각하기 3분', '실험 설계 4분', '예상 3분', '운동 전후 재기 13분', '우리 반 자료판 3분', '예상과 결과 비교 3분', '각 기관이 하는 일 3분', '근거로 결론 5분', '개념 확인 3분'], 40, '도입 5분·전개 30분·정리 5분, 378쪽') +
   '<li>5분 쉬는 동안 운동 직후 숫자를 자료판에 넣으면 시간이 맞습니다(이 자료 제안). 운동은 실내에서 제자리 뛰기나 앉았다 일어나기 같은 가벼운 운동(지도서 379쪽), 약 2분은 이 자료에서 정한 시간입니다.</li>'
   '<li>「과학」 102~103쪽 · 「실험관찰」 61쪽 · 지도서 378~383쪽(맥박 재는 법 382쪽)</li></ul>'
   '<h3>학습 목표 (지도서 378쪽)</h3><ul><li>운동할 때 몸에서 일어나는 변화를 관찰하고, 우리 몸의 여러 기관이 서로 관련되어 있음을 설명할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 378쪽)</h3><ul><li>모둠별: 스마트 기기, 체온계</li><li>준비물 길잡이: 운동의 종류를 미리 정해 필요한 물품을 준비한다. 스마트 기기에 맥박 수 측정 애플리케이션을 미리 설치한다. 초시계 기능으로 시간을 잰다.</li></ul>'
   '<h3>차시 평가 (지도서 380쪽)</h3><ul><li>평가 목표: 운동할 때 우리 몸에서 일어나는 변화를 관찰하고, 우리 몸의 여러 기관이 서로 관련되어 있음을 설명할 수 있다. 평가 방법: 관찰 평가, 구술·발표 평가</li>'
   '<li>지식·이해 — 우리 몸의 여러 기관이 서로 관련되어 있음을 설명할 수 있다. / 과정·기능 — 운동할 때 우리 몸에서 일어나는 변화를 관찰할 수 있다. / 가치·태도 — 운동할 때 몸의 변화에 흥미를 가지고 체온과 맥박 수 측정에 적극적으로 참여했다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['02'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '보기-생각하기', 'min': 3, 'hd': '달리기를 하기 전과 후, 친구들의 모습은 어떤 점이 다를까요?',
   'ask': '세 그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'run', 'cap': '그림 ①', 'sub': '달리기하는 친구들'}, {'p': 'jump', 'cap': '그림 ②', 'sub': '제자리 뛰기'},
             {'p': 'tools', 'cap': '그림 ③', 'sub': '체온계와 스마트 기기'}],
   'f': ['그림 ~에서 ~이 보여요.', '운동을 하면 몸이 ~할 것 같아요.', '운동할 때 몸속에서는 ~?'],
   'note': ('<h3>발문 (지도서 378쪽 도입)</h3><ul><li>달리기를 하기 전과 후의 친구들의 모습은 어떤 점이 다른지 이야기해 볼까요?</li><li>운동을 열심히 했을 때의 경험을 이야기해 볼까요?</li></ul>'
            '<h3>예상 반응 (지도서 378쪽)</h3><ul><li>달리기를 하기 전보다 호흡이 가빠졌습니다. 목이 말라 보였습니다. 땀이 났습니다.</li><li>줄넘기를 한 뒤 심장이 빨리 뛰고 숨이 찼습니다.</li></ul>'
            '<p>운동하고 난 뒤 몸의 변화를 이야기할 때 서로의 경험을 경청하고 배려해야 함을 알려 준다(지도서 378쪽 인성). 그림은 이 자료에서 직접 그린 것입니다.</p>')},
  {'k': 'design', 't': '실험 설계', 'min': 4, 'hd': '운동할 때 몸의 변화를 어떻게 잴까요?',
   'ask': '언제·무엇을 잴지, 안전하게 하려면 무엇을 지킬지 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 언제, 무엇을, 어떻게 잴까요? (여러 개 골라요)',
      'items': [
        {'x': '운동 전·운동 직후·5분 쉰 뒤에 체온과 1분 동안의 맥박 수 재기', 'ok': True, 'w': '「과학」 102쪽 순서예요.'},
        {'x': '운동을 마치자마자 바로 재기', 'ok': True, 'w': '시간이 지나면 몸이 운동 전처럼 돌아갈 수 있어요. (지도서 379쪽)'},
        {'x': '적외선 체온계를 이마나 귀 뒤쪽에 일직선이 되게 대기', 'ok': True, 'w': '체온계 쓰는 법이에요. (지도서 379쪽)'},
        {'x': '맥박 앱에 집게손가락 끝을 대거나, 손목·목에서 맥박 세기', 'ok': True, 'w': '앱이 어려우면 직접 세요. (지도서 378·382쪽)'},
        {'x': '운동하고 한참 쉰 다음에 ‘운동 직후’를 재기', 'ok': False, 'w': '시간이 지나면 몸이 처음처럼 돌아가 변화를 알 수 없어요. (지도서 379쪽)'},
      ]},
     {'q': '② 안전하게 하려면? (여러 개 골라요)',
      'items': [
        {'x': '운동 전에 간단한 준비 운동하기', 'ok': None, 'w': '다치지 않게 해요(안전). (「실험관찰」 61쪽)'},
        {'x': '친구와 부딪히지 않게 간격을 두기', 'ok': None, 'w': '안전을 위해 지켜요. (「실험관찰」 61쪽)'},
        {'x': '몸이 아프거나 불편한 친구는 운동하지 않고 재기·기록 맡기', 'ok': None, 'w': '안전을 위해 무리하게 참여하지 않아요. (지도서 378쪽)'},
        {'x': '누가 맥박이 가장 빠른지 겨루며 쉬지 않고 오래 뛰기', 'ok': False, 'w': '위험해요. 가벼운 운동을 정한 시간만 해요(안전). (지도서 379쪽)'},
        {'x': '아래층 교실에 방해되지 않게 쿵쿵 뛰지 않기', 'ok': None, 'w': '실내에서는 가볍게 해요(안전·배려). (지도서 378쪽)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>탐구 활동 시 유의점 (지도서 378~379쪽)</h3><ul><li>맥박 수 측정 앱을 실행한 뒤 집게손가락 끝을 스마트 기기의 후면 카메라에 대고 일정 시간이 지나면 맥박 수가 측정된다. 앱이 어려우면 382쪽의 맥박 수 측정법으로 직접 잰다(손목 안쪽이나 목에 손가락을 대고 1분 동안 셈).</li>'
            '<li>운동하는 동안 체온이 높아지더라도 땀이 나면 다시 낮아질 수 있으므로 체온은 운동 직후에 바로 잰다. 충분히 쉰 뒤 한 번 더 잰다.</li><li>실내에서는 제자리 뛰기나 앉았다 일어나기 등 가벼운 운동을 할 수 있다.</li></ul>'
            '<h3>안전 (지도서 378·379쪽, 「실험관찰」 61쪽)</h3><p>운동할 때 팔이나 발목을 다치지 않도록, 친구와 부딪히지 않도록 주의한다. 운동 전에 간단한 준비 운동을 한다. 몸이 아프거나 불편한 학생은 무리하게 참여하지 않도록 하고, 수업 전에 담임·보건 교사와 학생의 건강 상태(천식·심장 질환 등 운동을 조심해야 하는 학생)를 확인합니다(이 자료).</p>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 3, 'g': 'ex', 'hd': '운동하면 숨 쉬기와 땀은 어떻게 될까요?',
   'ask': '표의 칸을 눌러 예상을 골라요. 누를 때마다 바뀌어요. 그렇게 예상한 까닭도 붙여요. 체온·맥박 수는 숫자로 재요.',
   'ph': '운동 직후에는 체온과 맥박 수가 ~할 것 같아요. 왜냐하면 ~',
   'tip': '숫자 칸(체온·맥박 수)은 직접 재요. 까닭 칸에 체온과 맥박 수가 어떻게 될지도 함께 써 봐요.',
   'note': ('<h3>진행 팁</h3><p>예상은 채점하지 않습니다. 체온·맥박 수는 숫자 칸이라 예상 표에서는 고르지 않으므로, 까닭 칸에 ‘운동 직후 맥박 수가 많아질 것 같다’처럼 쓰게 하세요.</p>')},
  {'k': 'lab', 't': '운동 전후 재기', 'min': 13, 'hd': '운동하기 전과 후에 체온과 1분 동안의 맥박 수를 재요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 잰 숫자는 표와 「실험관찰」 61쪽에 써요.',
   'list': ['① 운동하기 전에 체온과 1분 동안의 맥박 수를 재요.',
            '② 간단한 준비 운동을 해요.',
            '③ 제자리 뛰기를 2분쯤 해요.',
            '④ 운동을 마치자마자 체온과 1분 동안의 맥박 수를 재요. 숨 쉬기와 땀도 살펴요.',
            '⑤ 5분쯤 쉰 뒤 한 번 더 재요.'],
   'safe': ['준비 운동을 하고, 친구와 부딪히지 않게 해요.', '팔이나 발목을 다치지 않게 조심해요.', SAFE_BODY],
   'table': {'corner': '나', 'cols': ['체온(°C)', '1분 맥박 수(회)'], 'rows': ['운동 전', '운동 직후', '5분 쉰 뒤'], 'ph': ['예: 36.5', '예: 65'],
             'note': '숨 쉬기·땀은 자료판에서 골라요. 숫자는 화면에 나온 그대로 써요.'},
   'note': ('<h3>교과서 순서 (「과학」 102쪽 활동해요 · 「실험관찰」 61쪽, 지도서 379쪽)</h3><ol><li>운동하기 전에 체온과 맥박 수를 측정해 봅시다.</li><li>운동한 후에 체온과 맥박 수를 측정하고, 5분 정도 휴식 후 한 번 더 측정해 봅시다.</li><li>체온과 맥박 수를 측정한 결과를 그래프로 나타내 보고, 알게 된 점을 이야기해 봅시다.</li></ol>'
            '<h3>결과 예 (지도서 379쪽 · 「실험관찰」 61쪽)</h3><p>체온 36.5 → 36.8 → 36.6 °C, 1분 동안의 맥박 수 65 → 103 → 68회. 운동할 때 맥박이 빨라지고, 체온이 올라갑니다. 어린이의 맥박 수는 1분에 약 70~110회입니다(지도서 382쪽).</p>'
            '<p>그래프 그리기(「실험관찰」 61쪽)는 반 자료판을 본 뒤 공책에 하게 하거나 숙제로 돌립니다(이 자료 제안). ‘제자리 뛰기 2분쯤’은 이 자료에서 정한 시간입니다.</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 3, 'g': 'ex', 'hd': '모둠별로 잰 숫자를 모아 봐요',
   'ask': '모둠 단추를 누르고 결과 칸에 모둠 대표 한 명의 체온·맥박 수를 숫자로 쓰고, 숨 쉬기·땀을 골라요. 다 넣으면 ‘반 전체’를 눌러요.',
   'note': ('<h3>입력 방법</h3><ul><li>모둠마다 한 명(대표)의 숫자를 넣습니다. 체온은 소수점 아래 첫째 자리까지, 맥박 수는 1분 동안 센 횟수입니다. 숫자는 사람마다 다르므로 ‘반 전체’에서는 같은 모둠의 운동 전·직후·쉰 뒤를 견주게 하세요.</li>'
            '<li>개인 건강 정보이므로 이름은 넣지 않고 모둠 번호로만 모읍니다(이 자료). 자료는 이 기기 브라우저에 저장됩니다.</li></ul>'
            '<h3>예상 결과 (지도서 379쪽)</h3><p>운동 직후에는 운동 전보다 체온이 올라가고 1분 동안의 맥박 수가 많아지며, 5분 쉰 뒤에는 운동 전과 비슷해집니다. 호흡이 빨라지고 땀이 나기도 합니다.</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 3, 'g': 'ex', 'hd': '우리 예상과 반 전체 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 숫자 칸에는 모둠들이 잰 값이 나와요. 다른 칸의 까닭을 써서 붙여요.',
   'f': ['~은 예상과 달랐어요. 왜냐하면 ~', '모둠마다 맥박 수가 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>발문</h3><ul><li>운동 직후 체온과 맥박 수는 운동 전과 견주어 어떠했나요? 5분 쉰 뒤에는 어떻게 되었나요?</li><li>맥박 수가 모둠마다 다른 까닭은 무엇일까요?(사람마다, 운동한 정도와 잰 때에 따라 다름)</li></ul>'
            '<h3>형성 평가 1 (지도서 380쪽)</h3><p>운동할 때 몸의 변화로 옳지 않은 것 — ④ 체온이 내려간다(땀이 난다·숨이 찬다·호흡이 빨라진다·심장이 빨리 뛴다는 옳음).</p>')},
  {'k': 'cards', 't': '각 기관이 하는 일', 'routine': '자료 살펴보기', 'min': 3, 'hd': '몸을 움직이기 위해 각 기관은 무슨 일을 할까요?',
   'ask': '자료 카드를 읽고, 우리 반 자료와 이어지는 기관을 찾아봐요.',
   'cards': [
     {'e': ico(I_ARMM), 't': '뼈와 근육', 'd': '산소와 영양소를 이용해 몸을 움직여요.', 's': '「과학」 103쪽'},
     {'e': ico(I_STOM), 't': '소화기관', 'd': '음식물을 소화해 영양소를 흡수해요.', 's': '「과학」 103쪽'},
     {'e': ico(I_HEART), 't': '순환기관', 'd': '산소와 영양소를 온몸에 운반하고, 이산화 탄소·노폐물을 호흡·배설기관으로 운반해요.', 's': '「과학」 103쪽'},
     {'e': ico(I_LUNGS), 't': '호흡기관', 'd': '산소를 받아들이고, 이산화 탄소를 몸 밖으로 내보내요.', 's': '「과학」 103쪽'},
     {'e': ico(I_KIDNEY), 't': '배설기관', 'd': '혈액 속의 노폐물을 걸러 몸 밖으로 내보내요.', 's': '「과학」 103쪽'},
   ],
   'qs': ['운동할 때 맥박 수가 많아지고 숨이 가빠진 것은 어느 기관들과 이어질까요?'],
   'note': ('<h3>몸을 움직이기 위해 각 기관이 하는 일 (지도서 379~380쪽 전개 2)</h3><p>몸을 움직일 때 각 기관이 개별적으로 작용하는 것이 아니라 여러 기관이 서로 영향을 주고받으며 작용한다는 것을 안내한다. 이전 차시에서 학습한 내용을 떠올리게 하세요.</p>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 5, 'g': 'ex', 'hd': '우리 반 자료로 운동할 때 몸의 변화를 여러 기관과 관련지어 써요',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 운동할 때 호흡기관·순환기관이 어떻게 되는지와 그 까닭을 써요. 다 쓰면 교과서와 견줘요.',
   'f1': '우리 반 자료를 보니', 'f2': '그래서 운동을 하면', 'ph': '운동을 하면 ~하기 위해 호흡이 ~지고, ~하기 위해 심장이 ~',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「실험관찰」 61쪽 정리해요',
   'book': '운동을 하면 산소를 많이 흡수하기 위해 호흡이 빨라지고, 산소와 영양소를 온몸에 빠르게 운반하기 위해 심장이 빠르게 뛴다.',
   'note': ('<h3>정리 (지도서 380쪽)</h3><ul><li>운동을 하면 뼈와 근육이 많이 움직이면서 열이 발생해 체온이 올라갑니다. 땀이 나기도 합니다.</li><li>이처럼 우리 몸의 각 기관은 서로 영향을 주고받으며 작용합니다.</li></ul>'
            '<p>교과서 문장 상자에는 정리해요 한 문장만 두었습니다(화면 크기).</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 3, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '운동할 때 우리 몸에서 일어나는 변화로 옳지 않은 것은?', 'o': ['체온이 내려가요.', '호흡이 빨라져요.', '심장이 빨리 뛰어요.'], 'a': 0,
      'w': '운동을 하면 체온이 올라가요. (지도서 380쪽 정리 문제 1)'},
     {'q': '운동할 때 콧구멍을 넓혀 주는 밴드를 붙이면 좋은 점은?', 'o': ['호흡하기 쉬워져요.', '심장이 느리게 뛰어요.', '땀이 나지 않아요.'], 'a': 0,
      'w': '콧구멍이 넓어져 호흡하기 편해지면 운동할 때 도움이 돼요. (지도서 379쪽 형성 평가 2)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1번 지도서 380쪽 정리 문제 1(④ 체온이 내려간다), 2번 379쪽 형성 평가 2입니다. 형성 평가 1: 운동을 하면 호흡이 (빨라지고), 심장이 (빠르게) 뜁니다. 서술형(380쪽): 몸을 움직이기 위해 각 기관이 하는 일을 두 가지 이상 쓰기(두 가지 모두 옳으면 상).</p>')},
 ],
},
# ===================================================================== 8차시
{
 'file': 'u4-l8.html', 'lessonKey': 'sci51-u4-l8', 'short': '8차시', 'soop': 'O2',
 'title': '🏥 우리 몸의 여러 기관과 관련 있는 질병을 찾아라!',
 'sub': SUB + '8차시 · 「과학」 104~105쪽 · 「실험관찰」 62~63쪽',
 'goal': '우리 몸의 여러 기관과 관련 있는 질병의 종류와 증상, 예방법을 조사해 발표 자료나 책으로 만들어 공유해 봅시다.',
 'grids': {'dis': DIS_GRID},
 'groups': 6,
 'photos': {
   'hosp': {'svg': HOSPITAL, 'name': '병원 층별 안내판'},
   'book': {'svg': BOOKMAKE, 'name': '모둠이 만든 책'},
   'tab': {'svg': TABLETS, 'name': '발표 자료와 공유'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>모둠이 조사할 기관과 만들 결과물(발표 자료·책)을 직접 고릅니다</b>(「과학」 104쪽 조사해요 1·3).</li>'
   '<li>찾은 질병과 예방법의 가짓수를 자료판에 모아 반 전체로 몇 가지를 찾았는지 보고, 공유한 자료에 알게 된 점을 댓글로 답니다.</li>'
   '<li>결론은 ‘질병을 예방하려면 어떻게 해야 할까’를 근거로 쓴 뒤 교과서 문장과 견줍니다. 이 차시의 예방법이 9~10차시 점검표의 재료가 됩니다.</li>'
   + flow(['보기-생각하기 3분', '조사 계획 4분', '질병 조사하기 10분', '발표 자료·책 만들기 9분', '우리 반 자료판 4분', '공유하고 댓글 3분', '근거로 결론 4분', '개념 확인 3분'], 40, '도입 5분·전개 30분·정리 5분, 384쪽') +
   '<li>만들기를 다 마치지 못하면 9~10차시 계획하기 전까지 마저 하게 하세요(이 자료 제안). 책은 교실에 일정 기간 전시해 함께 보게 합니다(지도서 385쪽).</li>'
   '<li>「과학」 104~105쪽 · 「실험관찰」 62~63쪽 · 지도서 384~391쪽(평가 390~391쪽)</li></ul>'
   '<h3>학습 목표 (지도서 384쪽)</h3><ul><li>우리 몸의 여러 기관과 관련 있는 질병과 예방법을 조사해 발표 자료나 책으로 만들 수 있다.</li></ul>'
   '<h3>준비물 (지도서 384쪽)</h3><ul><li>모둠별: 스마트 기기, 다양한 색의 종이, 그림 도구</li><li>참고 누리집: 질병관리청 국가건강정보포털(health.kdca.go.kr), 에듀넷</li></ul>'
   '<h3>차시 평가 (지도서 386쪽)</h3><ul><li>평가 목표: 우리 몸의 여러 기관과 관련 있는 질병의 종류와 증상, 예방법을 조사하고 발표 자료나 책으로 만들어 공유할 수 있다. 평가 방법: 구술·발표, 자기 평가·동료 평가</li>'
   '<li>지식·이해 — 질병의 종류와 증상, 예방법을 설명할 수 있다. / 과정·기능 — 질병의 종류와 증상, 예방법을 조사해 발표 자료나 책으로 만들 수 있다.</li>'
   '<li>평가상의 유의점(390쪽): 국가건강정보포털 등을 활용해 신뢰할 수 있는 정보를 조사하는지, 질병을 예방하고 건강을 유지하기 위한 생활 방식을 올바르게 이해하는지 평가한다.</li></ul>'
   '<h3>성취기준</h3><p>' + STD['03'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '보기-생각하기', 'min': 3, 'hd': '장염에 걸리면 병원의 몇 층으로 가야 할까요? 병원은 왜 여러 과로 나뉘어 있을까요?',
   'ask': '세 그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'hosp', 'cap': '그림 ①', 'sub': '병원 층별 안내판'}, {'p': 'book', 'cap': '그림 ②', 'sub': '모둠이 만든 책'},
             {'p': 'tab', 'cap': '그림 ③', 'sub': '발표 자료와 공유'}],
   'f': ['그림 ~에서 ~이 보여요.', '병원이 여러 과로 나뉜 것은 ~ 때문인 것 같아요.', '~ 기관과 관련 있는 질병에는 ~?'],
   'note': ('<h3>발문 (지도서 385쪽 도입)</h3><ul><li>몸이 아파서 병원에 갔던 경험을 이야기해 볼까요?</li><li>『과학』 104쪽의 그림처럼 장염에 걸리면 어느 층으로 가야 할지 이야기해 봅시다. 병원이 여러 종류인 까닭은 무엇일까요?</li></ul>'
            '<h3>예상 반응 (지도서 385쪽)</h3><ul><li>감기에 걸려서 이비인후과에 갔습니다. 장염이면 내과에 가야 하므로 2층으로 가야 합니다.</li><li>몸의 기관은 다양한데, 기관에 따라 걸리는 질병이 다르기 때문입니다.</li></ul>'
            '<p>이 자료의 안내판 그림은 층 표시만 있고 진료과 이름을 쓰지 않았습니다. 「과학」 104쪽 그림을 함께 보여 주세요. 아팠던 경험을 이야기할 때 다른 학생의 경험을 놀리지 않도록 지도한다(지도서 386쪽).</p>')},
  {'k': 'design', 't': '조사 계획', 'min': 4, 'hd': '어떤 기관의 질병을 무엇으로 조사하고, 어떻게 나타낼까요?',
   'ask': '모둠이 할 일과 지킬 것을 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 무엇을 조사할까요? (여러 개 골라요)',
      'items': [
        {'x': '소화·순환·호흡·배설기관 가운데 모둠이 한 가지 고르기', 'ok': True, 'w': '「과학」 104쪽 조사해요 1이에요.'},
        {'x': '고른 기관과 관련 있는 질병의 종류 찾기', 'ok': True, 'w': '「과학」 104쪽 조사해요 2예요.'},
        {'x': '그 질병의 증상과 예방법 찾기', 'ok': True, 'w': '「과학」 104쪽 조사해요 2예요.'},
        {'x': '발표 자료나 책 가운데 무엇으로 만들지 정하기', 'ok': True, 'w': '「과학」 104쪽 조사해요 3이에요.'},
      ]},
     {'q': '② 어디에서 찾고, 무엇을 지킬까요? (여러 개 골라요)',
      'items': [
        {'x': '국가건강정보포털처럼 믿을 수 있는 누리집에서 찾기', 'ok': True, 'w': '조사한 자료가 믿을 수 있는지 확인해요. (지도서 385쪽)'},
        {'x': '아무 광고 글이나 찾은 대로 그대로 옮기기', 'ok': False, 'w': '믿을 수 있는 내용인지 충분히 검토해야 해요. (지도서 385쪽)'},
        {'x': '유해 사이트에 들어가지 않기', 'ok': None, 'w': '학생 수준에 맞지 않거나 유해한 정보를 피해요(안전). (지도서 385쪽)'},
        {'x': '친구가 아팠던 이야기를 놀리지 않기', 'ok': None, 'w': '서로 배려하는 태도를 가져요. (지도서 386쪽)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>탐구 활동 시 유의점 (지도서 384쪽)</h3><ul><li>모둠별로 소화, 순환, 호흡, 배설기관 중 한 가지를 선택해 조사하거나, 한 모둠 안에서 기관을 하나씩 맡아 조사하게 할 수도 있다.</li><li>각자가 찾은 자료를 바탕으로 모둠 안에서 의견을 나누며 정보를 교환하는 의사소통의 기회를 제공한다.</li></ul>'
            '<p>여섯 모둠이면 네 기관을 고루 나누도록 미리 조정해 두면 자료판의 반 전체가 고르게 채워집니다(이 자료 제안).</p>')},
  {'k': 'lab', 't': '질병 조사하기', 'routine': '조사하고 정리하기', 'min': 10, 'hd': '고른 기관과 관련 있는 질병의 종류·증상·예방법을 조사해요',
   'ask': '순서대로 하며 한 일에 ☑ 표시해요. 찾은 것은 표와 「실험관찰」 62쪽에 써요.',
   'list': ['① 모둠이 고른 기관을 정해요.',
            '② 국가건강정보포털 등에서 그 기관과 관련 있는 질병을 찾아요.',
            '③ 질병 하나를 골라 증상과 예방법을 찾아요.',
            '④ 찾은 질병과 예방법이 몇 가지인지 세어 둬요.'],
   'safe': ['믿을 수 있는 누리집에서 찾고, 유해 사이트에 들어가지 않아요.'],
   'table': {'corner': '우리 모둠', 'cols': ['찾은 것'], 'rows': ['고른 기관', '질병의 종류', '고른 질병의 증상', '예방법'], 'ph': ['짧게 써요']},
   'note': ('<h3>교과서 (「과학」 104쪽 조사해요 · 「실험관찰」 62쪽)</h3><ol><li>모둠별로 소화, 순환, 호흡, 배설기관 중 한 가지를 골라 봅시다.</li><li>고른 기관과 관련 있는 질병의 종류와 증상, 예방법을 조사해 봅시다.</li></ol>'
            '<h3>질병의 예 (지도서 385·391쪽)</h3><ul><li>소화기관: 장염, 변비, 위염, 식도염, 식중독 등</li><li>순환기관: 심부전, 뇌졸중, 협심증 등(391쪽: 협심증, 저혈압, 고지질 혈증, 고혈압, 부정맥 등)</li><li>호흡기관: 감기, 비염, 천식, 독감, 폐렴 등</li><li>배설기관: 요로 감염, 방광염, 요로 결석, 신부전 등</li></ul>'
            '<h3>조사 예 (「실험관찰」 62쪽, 지도서 387쪽)</h3><p>장염 — 증상: 설사를 한다. 열이 난다. 배가 아프다. 구토를 한다. / 예방법: 손을 꼼꼼하게 씻는다. 너무 맵거나 찬 음식을 먹지 않는다. 상한 음식을 먹지 않는다. 익힌 음식을 먹는다.</p>')},
  {'k': 'task', 't': '발표 자료·책 만들기', 'min': 9, 'hd': '조사한 내용을 발표 자료나 책으로 만들어요',
   'ask': '계획한 대로 만들며 한 일에 ☑ 표시해요. 다 만들면 우리 모둠 결과물의 제목과 가장 알리고 싶은 예방법을 써서 붙여요.',
   'list': ['① 발표 자료(디자인 플랫폼 등)나 책 가운데 정한 것으로 만들어요.',
            '② 질병 이름·증상·예방법이 잘 보이게 나눠 써요.',
            '③ 그림이나 표를 넣어 한눈에 보이게 해요.',
            '④ 찾은 곳(누리집 이름)을 밝혀 써요.'],
   'col': '📘 우리 모둠 결과물 (제목 · 알리고 싶은 예방법)', 'colph': '예: 장염을 막자! · 손을 꼼꼼하게 씻어요',
   'note': ('<h3>교과서 (「과학」 104쪽 조사해요 3·4 · 「실험관찰」 63쪽)</h3><p>모둠별로 조사한 내용을 발표 자료나 책으로 어떻게 만들지 계획을 세워 봅시다. 계획한 대로 발표 자료나 책을 만들어 봅시다. 예: 디자인 플랫폼을 이용해 소화기관과 관련 있는 질병의 종류와 증상, 예방법을 발표 자료로 만들 것이다.</p>'
            '<h3>지도 길잡이 (지도서 385쪽)</h3><p>조사한 내용을 책으로 만든 경우에는 교실에 일정 기간 전시해 두고 여러 친구가 함께 볼 수 있도록 한다.</p>')},
  {'k': 'board', 't': '우리 반 자료판', 'min': 4, 'g': 'dis', 'hd': '모둠별로 찾은 질병과 예방법을 모아 봐요',
   'ask': '모둠 단추를 누르고 조사한 기관 줄에 ‘조사했어요’를 고른 뒤, 찾은 질병과 예방법의 가짓수를 숫자로 써요. 다 넣으면 ‘반 전체’를 눌러요.',
   'note': ('<h3>입력 방법</h3><ul><li>모둠이 조사한 기관 줄만 채우고 나머지 줄은 ‘다른 모둠’으로 둡니다. ‘반 전체’의 합계로 반 전체가 찾은 질병·예방법의 가짓수를 볼 수 있습니다(가짓수 세기는 이 자료에서 더한 기록, 같은 질병을 두 모둠이 찾으면 겹쳐 셀 수 있음).</li></ul>'
            '<h3>발문 (지도서 386쪽 전개 2)</h3><ul><li>우리 몸의 기관과 관련 있는 질병에는 어떤 것이 있는지 이야기해 볼까요?</li><li>질병을 예방하고 몸의 기관이 제대로 기능하기 위해서는 어떻게 해야 할까요? — 평소에 건강한 생활 방식을 가져야 합니다.</li></ul>')},
  {'k': 'talk', 't': '공유하고 댓글', 'min': 3, 'hd': '다른 모둠이 공유한 자료를 보고 알게 된 점을 댓글로 달아요',
   'ask': '공유 플랫폼에 올린 다른 모둠 자료를 보고, 알게 된 점과 따라 하고 싶은 예방법을 써서 붙여요.',
   'cols': ['💬 알게 된 점', '✅ 따라 하고 싶은 예방법'],
   'frames': ['~ 모둠 자료를 보고 ~과 관련 있는 ~을 알게 되었어요.', '~을 막으려고 ~을 해 보고 싶어요.'], 'toBoard': True,
   'note': ('<h3>교과서 (「과학」 105쪽 공유해요)</h3><ol><li>모둠별로 만든 발표 자료나 책을 공유 플랫폼에 올려 공유해 봅시다.</li><li>다른 모둠이 공유한 발표 자료나 책을 보고 알게 된 점을 댓글로 달아 봅시다.</li></ol>'
            '<h3>지도 길잡이 (지도서 386쪽)</h3><p>댓글을 달 때는 상대방을 배려하며 존중하는 말을 사용할 수 있도록 지도한다. 공유 플랫폼을 쓰기 어려우면 책을 돌려 보며 붙임쪽지로 댓글을 달게 해도 됩니다(이 자료 제안).</p>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 4, 'g': 'dis', 'hd': '질병을 예방하려면 어떻게 해야 할까요?',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 질병을 예방하는 방법을 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 자료를 보니', 'f2': '그래서 질병을 예방하려면', 'ph': '~, ~ 같은 건강한 생활 방식을 ~',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 105쪽',
   'book': '음식 골고루 먹기, 규칙적으로 운동하기, 손 씻기 등 건강한 생활 방식으로 여러 가지 질병을 예방할 수 있습니다.',
   'note': ('<h3>정리 (지도서 386쪽)</h3><ul><li>장염, 변비 등은 소화기관과 관련 있는 질병이고, 감기, 비염 등은 호흡기관과 관련 있는 질병입니다.</li><li>질병을 예방하고 몸의 기관이 제대로 기능하기 위해서는 평소에 건강한 생활 방식을 가져야 합니다.</li></ul>'
            '<p>건강한 생활 방식에 관해 서로 이야기를 나눠 보며 실천하고자 하는 의지를 다지도록 지도한다(지도서 386쪽 지도 길잡이).</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 3, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '감기는 우리 몸의 어느 기관과 관련 있는 질병일까요?', 'o': ['호흡기관', '배설기관', '소화기관'], 'a': 0,
      'w': '감기, 비염, 천식, 독감, 폐렴 등은 호흡기관과 관련 있어요. (지도서 386쪽 정리 문제)'},
     {'q': '방광염은 우리 몸의 어느 기관과 관련 있는 질병일까요?', 'o': ['배설기관', '순환기관', '호흡기관'], 'a': 0,
      'w': '요로 감염, 방광염, 요로 결석, 신부전 등은 배설기관과 관련 있어요. (지도서 386쪽 정리 문제)'},
     {'q': '여러 가지 질병을 예방하는 생활 방식으로 알맞지 않은 것은?', 'o': ['좋아하는 음식만 골라 먹기', '규칙적으로 운동하기', '손 꼼꼼하게 씻기'], 'a': 0,
      'w': '음식을 골고루 먹어야 해요. (「과학」 105쪽, 지도서 386쪽)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1·2번 지도서 386쪽 정리 문제 1(배설기관–방광염, 호흡기관–감기, 순환기관–협심증, 소화기관–장염 잇기), 3번 386쪽 서술형 2(규칙적으로 운동한다. 음식을 골고루 먹는다. 물을 충분히 마신다.)입니다. 형성 평가 1: 건강한 생활 방식으로 (질병)을 예방할 수 있습니다. 형성 평가 2: 내가 최근에 걸렸던 질병은 어느 기관과 관련 있는지 이야기하기.</p>')},
 ],
},
# ===================================================================== 9~10차시
{
 'file': 'u4-l910.html', 'lessonKey': 'sci51-u4-l910', 'short': '9~10차시', 'soop': 'P',
 'title': '✅ 건강한 생활 방식 점검표를 만들어 실천하기',
 'sub': SUB + '9~10차시(80분) · 창의가 팡팡 · 「과학」 106~107쪽 · 「실험관찰」 64~65쪽',
 'goal': '건강을 유지하기 위한 생활 방식 점검표를 만들어 일주일 동안 실천하고, 실천한 결과를 나눠 봅시다.',
 'grids': {'prac': PRAC_GRID},
 'groups': 6,
 'photos': {
   'dog': {'svg': DOGRUN, 'name': '반려동물과 달리기'},
   'sun': {'svg': SUNNY, 'name': '햇볕을 쬐는 할머니와 아이'},
   'sheet': {'svg': CHECKSHEET, 'name': '점검표 틀'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>점검표에 넣을 내용을 모둠이 직접 정합니다.</b> 8차시에 조사한 질병과 예방법을 떠올려, 실천할 수 있는 것만 고릅니다(지도서 393쪽).</li>'
   '<li>점검표를 만들어 소개하고 <b>일주일 동안 실천한 날을 세어</b> 자료판에 모읍니다(지킨 날 세기는 이 자료에서 더한 기록). 일주일 뒤 실천 결과를 근거로 느낀 점을 쓰고 다른 모둠을 칭찬합니다.</li>'
   + flow(['[9차시] 보기-생각하기 3분', '질병에 걸리면 2분', '예방법 떠올리기 6분', '점검표 기준 정하기 6분', '넣을 내용 정하기 5분', '만들기 계획 8분', '점검표 만들기 22분', '점검표 소개 8분', '실천 다짐 5분', '[일주일 뒤] 우리 반 자료판 5분', '근거로 결론 5분', '칭찬하기 5분'], 80, '도입 5분·계획하기 25분·해 보기 35분·나누기 15분, 392쪽') +
   '<li><b>오늘 65분 + 일주일 뒤 15분</b>: 점검표는 집이나 교실에 두고 일주일 정도 실천하며 습관화하도록 지도한다(지도서 392쪽 지도상의 유의점). 나누기(15분)는 일주일 뒤에 합니다.</li>'
   '<li>「과학」 106~107쪽 · 「실험관찰」 64~65쪽 · 지도서 392~397쪽</li></ul>'
   '<h3>학습 목표 (지도서 392쪽)</h3><ul><li>건강을 유지하기 위한 생활 방식 점검표를 만들어 실천할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 392쪽)</h3><ul><li>모둠별: 스마트 기기, 흰 종이, 그림 도구, 모둠별 준비물</li><li>준비물 길잡이: 디자인 플랫폼을 활용할 수도 있다. 교실에 두고 쓴다면 작은 화이트보드에 붙여 두고 점검할 수도 있다.</li></ul>'
   '<h3>차시 평가 (지도서 394쪽)</h3><ul><li>평가 목표: 건강을 유지하기 위한 건강한 생활 방식 점검표를 만들어 실천할 수 있다. 평가 방법: 프로젝트 평가, 자기 평가·동료 평가</li>'
   '<li>지식·이해 — 질병과 예방법을 알고 건강한 생활 방식을 설명할 수 있다. / 과정·기능 — 점검표를 만들고 건강을 유지하기 위한 생활 방식을 실천할 수 있다.</li>'
   '<li>협동 학습 역량 평가(「실험관찰」 65쪽): 의사소통 능력(계획에서 모둠원과 의사소통) · 협업 능력(만들 때 함께 협력) · 비판적 사고력(다른 모둠의 발표를 듣고 잘한 점을 칭찬).</li></ul>'
   '<h3>성취기준</h3><p>' + STD['03'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '[9차시] 보기-생각하기', 'min': 3, 'hd': '그림 속 사람들은 건강을 지키려고 무엇을 하고 있을까요?',
   'ask': '세 그림을 보고 보여요 · 생각해요 · 궁금해요 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'dog', 'cap': '그림 ①', 'sub': '반려동물과 달리기'}, {'p': 'sun', 'cap': '그림 ②', 'sub': '햇볕을 쬐는 할머니와 아이'},
             {'p': 'sheet', 'cap': '그림 ③', 'sub': '점검표 틀'}],
   'f': ['그림 ~에서 ~이 보여요.', '~을 하면 건강해질 것 같아요.', '건강을 지키려면 ~?'],
   'note': ('<h3>「과학」 106쪽 그림 설명 (지도서 393쪽)</h3><p>야외에서 반려동물과 함께 달리기를 하는 학생, 햇볕을 쬐고 있는 할머니와 아이를 나타낸 그림이다. 꾸준히 운동하기, 햇볕 쬐기 등의 건강한 생활 방식을 실천함으로써 질병에 걸리지 않고 건강한 삶을 살 수 있다는 것을 알 수 있게 했다. 이 자료의 그림은 간단히 그린 것입니다.</p>')},
  {'k': 'talk', 't': '[9차시] 질병에 걸리면', 'min': 2, 'hd': '질병에 걸리면 어떻게 되나요?',
   'ask': '질병에 걸렸을 때 불편했던 점과, 질병을 막으려면 어떻게 해야 할지 써서 붙여요.',
   'cols': ['🤒 질병에 걸리면', '🛡️ 질병을 막으려면'],
   'frames': ['질병에 걸리면 ~해서 ~하기 어려워요.', '질병을 막으려면 ~해야 해요.'], 'toBoard': True,
   'note': ('<h3>도입 발문 (지도서 393쪽)</h3><ul><li>우리 몸의 기관과 관련 있는 질병에는 어떤 것이 있는지 이야기해 볼까요?</li><li>질병에 걸리면 어떻게 되는지 이야기해 볼까요? — 열이 납니다. 몸이 아픕니다. 아파서 일상생활을 하기가 어렵습니다.</li><li>질병을 예방하기 위해서는 어떻게 해야 할까요? — 건강한 생활 방식을 실천해야 합니다. 꾸준히 운동하고 충분히 자야 합니다. 편식하지 않아야 합니다. 물을 충분히 마셔야 합니다.</li></ul>')},
  {'k': 'talk', 't': '[9차시] 예방법 떠올리기', 'min': 6, 'hd': '몸의 기관과 관련 있는 질병 하나를 골라, 예방하는 방법을 이야기해요',
   'ask': '8차시에 조사한 질병 하나를 골라 예방법을 써서 붙여요. 스마트 기기로 더 찾아도 돼요.',
   'cols': ['🦠 고른 질병 (관련 기관)', '🛡️ 예방하는 방법'],
   'frames': ['~ 기관과 관련 있는 ~을 골랐어요.', '~을 막으려면 ~, ~을 해요.'], 'toBoard': True,
   'note': ('<h3>계획하기 1 (「과학」 106쪽, 지도서 393쪽)</h3><ul><li>소화기관과 관련 있는 질병에는 장염이 있으며, 장염을 예방할 수 있는 방법에는 손 꼼꼼하게 씻기, 익힌 음식 먹기, 과식하지 않기, 끓인 물 마시기 등이 있습니다.</li>'
            '<li>호흡기관과 관련 있는 질병에는 감기가 있으며, 감기를 예방할 수 있는 방법에는 손 꼼꼼하게 씻기, 양치질 잘하기, 물 충분히 마시기, 실내 환기 자주 하기, 음식 골고루 먹기, 규칙적으로 운동하기 등이 있습니다.</li></ul>'
            '<p>이전 차시에서 조사했던 질병의 종류와 증상, 예방법을 떠올리면서 이야기해 보도록 지도한다. 스마트 기기를 이용해 구체적인 방법을 조사하게 하되, 해로운 정보는 습득하지 않도록 지도한다(393쪽).</p>')},
  {'k': 'design', 't': '[9차시] 점검표 기준 정하기', 'min': 6, 'hd': '좋은 건강한 생활 방식 점검표는 어떤 점검표일까요?',
   'ask': '점검표에 넣을 내용의 기준과 모양을 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 어떤 내용을 넣을까요? (여러 개 골라요)',
      'items': [
        {'x': '날마다 실제로 지킬 수 있는 내용', 'ok': True, 'w': '점검표에 들어갈 내용은 실천 가능한 것으로 구성해요. (지도서 393쪽)'},
        {'x': '조사한 질병을 막는 데 도움이 되는 내용', 'ok': True, 'w': '질병과 예방법을 바탕으로 만들어요. (지도서 392쪽 차시 구성 의도)'},
        {'x': '하루에 세 시간씩 달리기처럼 지키기 어려운 내용', 'ok': False, 'w': '실제로 지킬 수 없는 내용은 실천으로 이어지지 않아요. (지도서 392쪽)'},
        {'x': '친구의 건강 습관을 몰래 적어 두는 칸', 'ok': False, 'w': '점검표는 내가 실천했는지 스스로 점검하는 표예요.'},
      ]},
     {'q': '② 어떤 모양으로 만들까요? (여러 개 골라요)',
      'items': [
        {'x': '생활 방식이 잘 보이게 그림으로 그리기', 'ok': True, 'w': '「과학」 107쪽 예시처럼요.'},
        {'x': '요일마다 표시할 수 있는 칸 넣기', 'ok': True, 'w': '일주일 동안 실천하며 기록해요. (지도서 393쪽 해 보기 3)'},
        {'x': '자기 전에 하루를 되돌아보며 점검하기', 'ok': None, 'w': '「실험관찰」 65쪽 예시예요. 정하는 때는 모둠이 골라요.'},
        {'x': '흰 종이나 디자인 플랫폼 가운데 고르기', 'ok': None, 'w': '모둠이 고르면 돼요. (지도서 392쪽 준비물 길잡이)'},
      ]},
   ],
   'btn': '생각 확인하기',
   'note': ('<h3>지도상의 유의점 (지도서 392쪽)</h3><ul><li>건강한 생활 방식 점검표를 만들 때는 실제로 지킬 수 있는 내용으로 정하도록 한다.</li><li>점검표는 집이나 교실에 두고 일주일 정도 실천하면서 습관화하도록 지도한다.</li></ul>'
            '<p>‘좋은 점검표 기준 고르기’는 계획하기를 돕기 위해 이 자료에서 더한 단계입니다.</p>')},
  {'k': 'talk', 't': '[9차시] 넣을 내용 정하기', 'min': 5, 'hd': '모둠원과 함께 점검표에 넣을 내용을 정해요',
   'ask': '점검표에 넣기로 한 생활 방식과 그 까닭을 써서 붙여요.',
   'cols': ['📋 넣을 생활 방식', '💡 넣은 까닭'],
   'frames': ['우리 모둠은 ~을 넣기로 했어요.', '~을 막는 데 도움이 되고, 날마다 지킬 수 있기 때문이에요.'], 'toBoard': True,
   'note': ('<h3>계획하기 2 (「과학」 106쪽, 지도서 393쪽)</h3><p>꾸준히 운동합니다. 건강한 음식을 먹습니다. 손을 꼼꼼하게 씻습니다. 실내 환기를 자주 합니다. 끓인 물을 마십니다.</p>')},
  {'k': 'task', 't': '[9차시] 만들기 계획', 'min': 8, 'hd': '점검표를 어떻게 만들지 계획해요',
   'ask': '순서대로 정하며 ☑ 표시해요. 계획은 「실험관찰」 64쪽에 쓰고, 아래 칸에 한 줄로 붙여요.',
   'list': ['① 점검표의 모양(흰 종이·디자인 플랫폼)을 정해요.',
            '② 넣을 생활 방식 가운데 몇 가지를 넣을지 정해요.',
            '③ 요일 칸과 표시 방법(○, 붙임딱지 등)을 정해요.',
            '④ 모둠원마다 맡을 일(글·그림·꾸미기)을 나눠요.'],
   'col': '📝 우리 모둠 계획 (모양 · 넣을 것 · 역할)', 'colph': '예: 흰 종이 · 손 씻기, 물 마시기, 환기, 골고루 먹기 · 글/그림/꾸미기/표',
   'note': ('<h3>계획하기 3 (「과학」 106쪽)</h3><p>건강한 생활 방식 점검표를 어떻게 만들지 계획해 봅시다. 예: 점검표는 생활 방식이 잘 보이도록 그림으로 그려야겠어. 감기를 예방하기 위한 방법을 점검표에 넣으면 좋을 것 같아.(「과학」 107쪽 말풍선)</p>')},
  {'k': 'task', 't': '[10차시] 점검표 만들기', 'min': 22, 'hd': '모둠별로 건강한 생활 방식 점검표를 만들어요',
   'ask': '계획대로 만들며 한 일에 ☑ 표시해요. 다 만들면 우리 점검표에 넣은 생활 방식을 써서 붙여요.',
   'list': ['① 흰 종이(또는 디자인 플랫폼)에 제목을 써요.',
            '② 넣기로 한 생활 방식을 그림과 짧은 글로 나타내요.',
            '③ 요일마다 표시할 칸을 그려요.',
            '④ 모둠원 모두 같은 점검표를 한 장씩 갖도록 준비해요.'],
   'col': '✅ 우리 점검표에 넣은 생활 방식', 'colph': '예: 손 씻기 · 물 충분히 마시기 · 실내 환기 · 음식 골고루 먹기',
   'note': ('<h3>해 보기 1 (「과학」 107쪽, 지도서 395쪽)</h3><p>모둠별로 건강한 생활 방식 점검표를 만들어 볼까요? — 흰 종이에 건강한 생활 방식을 표현했습니다. 「실험관찰」 65쪽 예시: 자기 전에 하루를 되돌아보며 건강한 생활 방식을 실천했는지 점검해 봐요.</p>'
            '<p>④는 모둠원이 각자 실천하고 기록하도록 이 자료에서 더한 것입니다(교실 화이트보드에 한 장만 붙여 함께 써도 됨, 지도서 392쪽).</p>')},
  {'k': 'talk', 't': '[10차시] 점검표 소개', 'min': 8, 'hd': '우리 모둠의 점검표를 다른 모둠에게 소개해요',
   'ask': '다른 모둠의 점검표를 보고, 좋은 점과 우리 점검표에 더하고 싶은 것을 써서 붙여요.',
   'cols': ['👍 다른 모둠 점검표의 좋은 점', '➕ 우리도 더하고 싶은 것'],
   'frames': ['~ 모둠 점검표는 ~이 잘 보여서 좋아요.', '우리 점검표에도 ~을 더하고 싶어요.'], 'toBoard': True,
   'note': ('<h3>해 보기 2 (「과학」 107쪽, 지도서 395쪽)</h3><ul><li>손 씻기, 물 충분히 마시기, 실내 환기 자주 하기, 음식 골고루 먹기 등을 넣어 건강한 생활 방식 점검표를 만들었습니다.</li><li>손 씻기, 운동 꾸준히 하기, 3분 동안 양치질하기, 끓인 물 마시기 등을 넣어 건강한 생활 방식 점검표를 만들었습니다.</li></ul>')},
  {'k': 'pred', 't': '[10차시] 실천 다짐', 'min': 5, 'key': 'S', 'hd': '일주일 동안 점검표를 얼마나 지킬 수 있을까요?',
   'q': '점검표를 일주일 동안 실천해요. 나는 점검표의 생활 방식을 일주일에 며칠쯤 지킬 수 있을까요?',
   'opts': ['7일 모두 지킬 것 같아요.', '5~6일쯤 지킬 것 같아요.', '3~4일쯤 지킬 것 같아요.'],
   'ask': '위의 생각 중 하나를 누르면 ‘내 예상’ 칸에 들어가요. 그렇게 생각한 까닭과 다짐도 붙여요.',
   'f': ['나는 ~일쯤 지킬 것 같아요.', '~은 쉽지만 ~은 어려울 것 같아서 ~하겠다고 다짐해요.'],
   'tip': '점검표는 교실 책상 위나 집에 두고, 자기 전에 하루를 되돌아보며 표시해요.',
   'note': ('<h3>해 보기 3 (「과학」 107쪽, 지도서 395쪽)</h3><p>건강한 생활 방식 점검표를 일정한 기간 동안 실천해 볼까요? — 교실 책상 위에 두고 일주일 동안 실천하겠습니다. 모둠원과 함께 일주일 동안 실천하고 점검표에 기록하겠습니다. 활동이 끝난 뒤에도 건강한 생활 방식을 꾸준히 실천하겠습니다.</p>'
            '<p>여기까지 65분(도입 5·계획하기 25·해 보기 35)입니다. 나누기 15분은 일주일 뒤에 합니다. 예상은 채점하지 않습니다(이 자료에서 더한 다짐).</p>')},
  {'k': 'board', 't': '[일주일 뒤] 우리 반 자료판', 'min': 5, 'g': 'prac', 'hd': '일주일 동안 실천한 결과를 모아 봐요',
   'ask': '모둠 단추를 누르고, 점검표에 넣은 생활 방식 줄에 ‘넣었어요’를 고른 뒤 모둠에서 가장 많이 지킨 날 수를 써요. 다 넣으면 ‘반 전체’를 눌러요.',
   'note': ('<h3>입력 방법</h3><ul><li>점검표에 넣은 줄만 ‘넣었어요’로 고르고, 넣지 않은 줄은 ‘안 넣었어요’로 둡니다. 지킨 날은 0~7일입니다. 모둠원마다 다르면 모둠이 정한 방법(가장 많이 지킨 친구·대표 등)으로 하나만 씁니다(이 자료).</li>'
            '<li>표의 네 줄은 「과학」 105쪽과 지도서 393·395쪽 예시에 자주 나온 생활 방식입니다(화면 크기 때문에 네 줄만). 다른 생활 방식(잠 충분히 자기·양치질·환기 등)을 넣은 모둠은 「실험관찰」 65쪽에 기록하고 발표 때 말하게 하세요.</li></ul>'
            '<h3>나누기 발문 (지도서 395쪽)</h3><p>건강한 생활 방식 점검표를 실천한 결과를 되돌아보며 느낀 점을 발표해 볼까요? — 외출한 뒤 항상 손 씻기를 실천했습니다. 물을 충분히 마시려고 했는데 충분히 마시지 않았습니다. 음식을 골고루 먹으려고 노력했으나 제대로 실천하지 못했습니다.</p>')},
  {'k': 'claim', 't': '[일주일 뒤] 근거로 결론', 'min': 5, 'g': 'prac', 'hd': '일주일 동안 실천해 보니 어땠나요?',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 잘 지킨 것과 더 노력할 것, 앞으로의 다짐을 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 자료를 보니', 'f2': '그래서 나는 앞으로', 'ph': '~은 잘 지켰지만 ~은 어려웠어요. 앞으로 ~',
   'btn': '교과서 문장과 비교하기', 'bookLabel': '교과서 문장', 'src': '「과학」 106쪽',
   'book': '질병을 예방하기 위해서는 건강한 생활 방식을 실천해야 합니다.',
   'note': ('<h3>지도 길잡이 (지도서 395·397쪽)</h3><p>일주일 동안 실천한 결과를 되돌아보고 잘한 점과 고칠 점을 생각해 보면서 건강한 생활 습관을 가질 수 있도록 지도한다. 건강한 생활 방식을 지키고자 하는 실천 의지를 가지고 실제로 꾸준하게 실천하는 것이 중요하다는 것을 상기시킨다.</p>'
            '<p>지킨 날 수가 적은 학생을 비교하거나 탓하지 않도록 하고, ‘다음에 어떻게 하면 더 잘 지킬까’에 초점을 둡니다(이 자료).</p>')},
  {'k': 'talk', 't': '[일주일 뒤] 칭찬하기', 'min': 5, 'hd': '다른 모둠의 발표를 듣고 잘한 점을 칭찬해요',
   'ask': '다른 모둠의 실천 결과 발표를 듣고, 칭찬과 배울 점을 써서 붙여요.',
   'cols': ['🌟 칭찬해요', '📚 배울 점'],
   'frames': ['~ 모둠은 ~을 꾸준하게 실천해서 좋았어요.', '~ 모둠처럼 ~하면 더 잘 지킬 수 있을 것 같아요.'], 'toBoard': True,
   'note': ('<h3>나누기 2 (「과학」 107쪽, 지도서 395쪽)</h3><p>다른 모둠의 발표를 듣고 잘한 점을 칭찬해 볼까요? — 3 모둠이 실천할 수 있는 내용으로 잘 구성했으며, 꾸준하게 실천했습니다. 다른 친구가 실천한 내용을 경청하고 배울 점을 찾아보도록 지도한다.</p>'
            '<p>정리: 생활 방식 점검표를 폐기할 때에는 종이류로 분리배출한다(지도서 397쪽).</p>')},
 ],
},
]
