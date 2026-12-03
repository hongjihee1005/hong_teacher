"""「과학 낱말 사전」 5학년 2학기 2단원 — 날씨와 우리 생활
(낱말 10개: 기상 요소, 풍향, 응결, 이슬, 안개, 구름, 기압, 고기압 · 저기압, 바람, 해풍 · 육풍)

바탕: grade5/science/sem2/u2-1 ~ u2-6.html (원본 grade5/science/_build_tb/src2/u2-*.html)
  기상 요소(u2-1 '날씨를 표현할 때 쓰는 것을 기상 요소라고 해요', 📌 '기상 요소에는 기온, 바람, 습도, 구름의 양, 강수량 등이 있어요',
    날씨 애플리케이션 화면), 풍향(u2-1 '풍향은 바람이 불어오는 방향이에요', 북동풍 = 북동쪽에서 불어오는 바람),
  응결(u2-3 '응결(수증기가 물로 변하는 현상)'), 이슬·안개·구름(u2-3 분류 카드 문장, 캔·집기병 실험, 새벽 안개, 공통점·차이점),
  기압(u2-4 '일정한 넓이에 작용하는 공기의 무게를 기압이라고 해요. 기압은 지역이나 시간에 따라 달라져요'),
  고기압·저기압(u2-4 '주변보다 상대적으로 기압이 높은 곳을 고기압, … 낮은 곳을 저기압', 📌 날씨 특징, 기상 위성 사진),
  바람(u2-5 '두 지역 사이에 기압 차이가 생기면 공기가 이동하는데, 이것을 바람이라고 해요', 모형실험 모래 20 °C · 따뜻한 물 34 °C),
  해풍·육풍(u2-5 '육지는 바다보다 빨리 가열되고, 빨리 식어요', 낮 바다 → 육지 해풍, 밤 육지 → 바다 육풍).
실제 그림: photos/w5u22/ (WANT.md)
미리보기: MEDIA=media_p/w5u22 ./render.sh w5u22 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w5u22
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, FadeIn, FadeOut, GrowArrow, Indicate, Transform, ValueTracker, VGroup,
                   always_redraw, linear)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, T, M, g, o
from scikit import RED, clear_stage
import kit_s5u22 as K
import firstkit as F
from kit_w3u2 import WordScene, text_card


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


def hi(s):
    return f'<span foreground="{K.HIGH}">{s}</span>'


def lo(s):
    return f'<span foreground="{K.LOW}">{s}</span>'


class W5U22(WordScene):
    GRADE, SEM = 5, 2
    UNIT = 2
    EP_TITLE = "날씨와 우리 생활"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(["기상 요소", "풍향", "응결", "이슬", "안개", "구름", "기압", "고기압 · 저기압", "바람", "해풍 · 육풍"],
                   "오늘은 날씨와 우리 생활 단원의 낱말 열 개를 배워요. 기상 요소, 풍향, 응결, 이슬, 안개, 구름, 기압, "
                   "고기압과 저기압, 바람, 해풍과 육풍이에요.",
                   per_row=5)
        self.w_elements()
        self.w_winddir()
        self.w_condense()
        self.w_dew()
        self.w_fog()
        self.w_cloud()
        self.compare()
        self.w_pressure()
        self.w_highlow()
        self.w_wind()
        self.w_seabreeze()
        self.quiz([
            (["날씨를 표현할 때 쓰는 것", "기온, 바람, 습도, 구름의 양, 강수량 등"], "ㄱㅅ ㅇㅅ", "기상 요소",
             "날씨를 표현할 때 쓰는 것을 무엇이라고 할까요?", "정답은 기상 요소예요."),
            (["공기 중의 수증기가 차가워진 물체 표면에 닿아", "응결해 물방울로 맺힌 것"], "ㅇㅅ", "이슬",
             "공기 중의 수증기가 차가워진 물체 표면에 닿아 응결해 물방울로 맺힌 것은 무엇일까요?", "정답은 이슬이에요."),
            (["일정한 넓이에 작용하는", "공기의 무게"], "ㄱㅇ", "기압",
             "일정한 넓이에 작용하는 공기의 무게를 무엇이라고 할까요?", "정답은 기압이에요."),
            (["맑은 날 바닷가에서 낮에", "바다에서 육지 쪽으로 부는 바람"], "ㅎㅍ", "해풍",
             "맑은 날 바닷가에서 낮에 바다에서 육지 쪽으로 부는 바람은 무엇일까요?", "정답은 해풍이에요."),
        ])
        self.closing(f"이슬, 안개, 구름은 수증기가 {o('응결')}해 생기고\n바람은 {hi('고기압')}에서 {lo('저기압')}으로 불어요",
                     next_preview="과학 낱말 사전 5학년 2학기 · 열과 우리 생활")
        self.wait(0.5)

    # ── 1. 기상 요소 ──
    def w_elements(self):
        self.word_intro(1, "기상 요소", ["날씨를 표현할 때 쓰는 것을", "기상 요소라고 해요"],
                        "첫 번째 낱말은 기상 요소예요. 기상 요소.",
                        "날씨를 표현할 때 쓰는 것을 기상 요소라고 해요.",
                        sub_mean=f"날씨를 {o('표현')}할 때 써요")
        app = K.weather_app()
        K.fit(app, 5.8, 4.0).move_to([-3.75, -0.05, 0])
        rows = VGroup(*[text_card([f"{o(n)}  {d}"], size=30, w=6.6) for n, d in
                        (("기온", "따뜻하고 차가운 정도"), ("바람", "풍향 · 풍속"), ("습도", "공기 중 수증기가 포함된 정도"),
                         ("구름의 양", "맑음 · 흐림"), ("강수량", "비나 눈 등이 내린 정도"))])
        rows.arrange(DOWN, buff=0.14).move_to([3.3, -0.05, 0])
        if rows.height > 4.4:
            rows.scale_to_fit_height(4.4)
        self.say(f"기온, 바람, 습도, 구름의 양, 강수량",
                 "기상 요소에는 기온, 바람, 습도, 구름의 양, 강수량 등이 있어요. 날씨 애플리케이션 화면에서도 기상 요소를 찾을 수 있어요.")
        self.play(FadeIn(app, scale=0.95), run_time=0.7)
        self.play(FadeIn(rows, lag_ratio=0.25), run_time=1.4)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt = text_card([f"날씨는 우리 생활과 {o('밀접한 관계')}가 있어요",
                        "기상 요소는 실제로 여러 가지 기상 장비로 측정한 값이에요"], size=36, w=12.8).move_to([0, 0.4, 0])
        self.say(f"날씨는 우리 생활과 {o('밀접한 관계')}가 있어요",
                 "날씨에 따라 옷차림을 정하고, 야외 활동을 할지 정하기도 해요. 이처럼 날씨는 우리 생활과 밀접한 관계가 있어요. "
                 "기상 요소는 실제로 여러 가지 기상 장비로 측정한 값이에요.")
        self.play(FadeIn(nt, scale=0.95), run_time=0.6)
        self.settle()
        self.repeat("기상 요소")

    # ── 2. 풍향 ──
    def w_winddir(self):
        self.word_intro(2, "풍향", ["풍향은 바람이", "불어오는 방향이에요"],
                        "두 번째 낱말은 풍향이에요. 풍향.",
                        "풍향은 바람이 불어오는 방향이에요.",
                        sub_mean=f"바람이 {o('불어오는')} 방향")
        cp = K.compass(1.35).move_to([-3.4, 0.45, 0])
        self.say("북동풍은 어느 쪽에서 불어오는 바람일까요?",
                 "그림처럼 부는 바람을 북동풍이라고 해요. 북동풍은 어느 쪽에서 불어오는 바람일까요?")
        self.play(FadeIn(VGroup(*cp[:-1])), run_time=0.6)
        self.play(GrowArrow(cp.arrow), run_time=1.0)
        name = T("북동풍", 40, "#1C6FA8").next_to(cp, DOWN, buff=0.3)
        self.play(FadeIn(name), run_time=0.4)
        self.pause_screen(4, "북동풍은 어디에서 불어올까요?")
        c1 = text_card([f"{o('북동쪽에서')} 불어오는 바람"], size=34, w=5.8).move_to([3.3, 1.0, 0])
        c2 = text_card(["바람 이름은 바람이", f"{g('불어오는 쪽')}을 따서 붙여요"], size=30, w=5.8).move_to([3.3, -0.7, 0])
        self.say(f"북동풍은 {o('북동쪽에서')} 불어오는 바람이에요",
                 "북동풍은 북동쪽에서 불어오는 바람이에요. 풍향은 바람이 불어가는 쪽이 아니라 불어오는 쪽이에요.")
        self.play(FadeIn(c1, shift=LEFT * 0.2), run_time=0.5)
        self.play(FadeIn(c2), run_time=0.5)
        self.settle()
        self.repeat("풍향")

    # ── 3. 응결 ──
    def w_condense(self):
        self.word_intro(3, "응결", ["수증기가 물로 변하는 현상"],
                        "세 번째 낱말은 응결이에요. 응결.",
                        "응결은 수증기가 물로 변하는 현상이에요.",
                        sub_mean=f"수증기 → {o('물')}")
        cup = K.cup_tissue(True).scale(1.35).move_to([-3.4, 0.35, 0])
        nt = VGroup(text_card(["얼음을 넣은 차가운 컵 밑의", "휴지가 젖었어요"], size=28, w=6.0),
                    text_card(["공기 중의 수증기가", "차가운 컵 표면에서", f"{o('응결')}해 물방울이 되었어요"], size=28, w=6.0)
                    ).arrange(DOWN, buff=0.2).move_to([3.3, -0.15, 0])
        self.say("차가운 컵 밑의 휴지가 왜 젖었을까요?",
                 "얼음을 넣은 차가운 컵 밑의 휴지가 젖었어요. 공기 중의 수증기가 차가운 컵 표면에서 응결해 물방울이 되었기 때문이에요.")
        self.play(FadeIn(cup), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt2 = text_card([f"이슬, 안개, 구름은 모두 공기 중의 {o('수증기')}와", "관련 있는 자연 현상이에요"], size=36).move_to([0, 0.4, 0])
        self.say(f"이슬, 안개, 구름은 모두 {o('수증기')}와 관련 있어요",
                 "이슬, 안개, 구름은 모두 공기 중의 수증기와 관련 있는 자연 현상이에요. 하나씩 알아볼까요?")
        self.play(FadeIn(nt2, scale=0.95), run_time=0.6)
        self.settle()
        self.repeat("응결")

    # ── 4. 이슬 ──
    def w_dew(self):
        self.word_intro(4, "이슬", ["공기 중의 수증기가 차가워진 물체 표면에 닿아", "응결해 물방울로 맺힌 것"],
                        "네 번째 낱말은 이슬이에요. 이슬.",
                        "이슬은 공기 중의 수증기가 차가워진 물체 표면에 닿아 응결해 물방울로 맺힌 것이에요.",
                        sub_mean=f"{o('물체 표면')}에 맺힌 물방울")
        ph = F.photo("w5u22/dew_grass", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "풀잎에 맺힌 이슬", size=30)
        nt = text_card(["밤에 차가워진 풀잎 표면에", f"수증기가 {o('응결')}해 맺혀요"], size=30, w=5.8).move_to([3.4, 0.4, 0])
        self.say(f"풀잎에 맺힌 이슬",
                 "이른 아침 풀잎에 작은 물방울이 맺혀 있어요. 차가워진 풀잎 표면에 공기 중의 수증기가 응결해 맺힌 이슬이에요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        can = K.can_on_towel(0).scale(1.5).move_to([-3.5, 0.2, 0])
        nt2 = text_card(["차가운 캔 표면에 물방울이 맺혔어요", "물방울은 색깔 없이 투명해요",
                         f"→ 음료수가 {r_('아니에요')}", f"→ {g('이슬')}이 생기는 모습과 비슷해요"], size=31, w=6.8).move_to([3.1, 0.25, 0])
        self.say(f"차가운 캔 표면에 물방울이 맺혀요",
                 "냉장고에 넣어 둔 차가운 캔을 마른 수건 위에 놓으면 캔 표면에 작은 물방울이 맺히고 점점 커져요. "
                 "물방울은 색깔 없이 투명해서 음료수가 아니에요. 캔 주변 공기 중의 수증기가 차가운 캔 표면에 닿아 응결한 거예요. "
                 "이것은 이슬이 생기는 모습과 비슷해요.")
        self.play(FadeIn(can), run_time=0.5)
        for stg in (1, 2, 3):
            self.play(Transform(can, K.can_on_towel(stg).scale(1.5).move_to(can, aligned_edge=DOWN)), run_time=0.8)
        self.play(FadeIn(nt2), run_time=0.5)
        self.settle()
        self.repeat("이슬")

    # ── 5. 안개 ──
    def w_fog(self):
        self.word_intro(5, "안개", ["공기 중의 수증기가 지표면 가까이에서", "응결해 물방울로 떠 있는 것"],
                        "다섯 번째 낱말은 안개예요. 안개.",
                        "안개는 공기 중의 수증기가 지표면 가까이에서 응결해 물방울로 떠 있는 것이에요.",
                        sub_mean=f"{o('지표면 가까이')} 떠 있는 물방울")
        ph = F.photo("w5u22/fog", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "새벽에 낀 안개", size=30)
        nt = text_card([f"새벽에는 기온이 {b_('낮아')}", "공기 중의 수증기가", f"잘 {o('응결')}해요"], size=32, w=5.6).move_to([3.4, 0.4, 0])
        self.say(f"새벽에는 기온이 낮아 수증기가 잘 {o('응결')}해요",
                 "새벽에 안개가 잘 생기는 까닭은 기온이 낮아 공기 중의 수증기가 잘 응결하기 때문이에요. 특히 가을과 겨울철에 안개가 잘 생겨요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        jar = K.fog_jar(0.15, 0.8, True, 0.0).scale(1.15).move_to([-3.4, 0.0, 0])
        nt2 = text_card(["따뜻한 물을 조금 넣고", "향 연기를 넣은 집기병 위에", "얼음 지퍼 백을 올려요",
                         "→ 집기병 안이 뿌옇게 흐려져요"], size=31, w=6.6).move_to([2.9, 0.3, 0])
        self.say(f"집기병 안이 뿌옇게 흐려져요",
                 "따뜻한 물을 조금 넣고 향 연기를 넣은 집기병 위에 얼음 지퍼 백을 올려요. 집기병 안이 뿌옇게 흐려져요. "
                 "집기병 안 공기 중의 수증기가 응결해 작은 물방울로 떠 있기 때문이에요. 이것은 안개가 생기는 모습과 비슷해요.")
        self.play(FadeIn(jar), FadeIn(nt2), run_time=0.6)
        self.play(Transform(jar, K.fog_jar(0.15, 0.3, True, 1.0).scale(1.15).move_to(jar)), run_time=1.6)
        self.settle()
        mis = text_card(["집기병 안 공기 중의 수증기가", f"응결해 {o('작은 물방울')}로 떠 있어요",
                         f"안개는 수증기가 {r_('아니라')}", f"{g('작은 물방울')}이에요"], size=31, w=6.6).move_to([2.9, 0.3, 0])
        self.say(f"안개는 수증기가 응결해 생긴 {g('작은 물방울')}이에요",
                 "안개는 수증기가 응결해 생긴 작은 물방울이에요. 수증기는 눈에 보이지 않아요.")
        self.play(FadeOut(nt2), FadeIn(mis), run_time=0.6)
        self.settle()
        self.repeat("안개")

    # ── 6. 구름 ──
    def w_cloud(self):
        self.word_intro(6, "구름", ["공기 중의 수증기가 응결해 지표면으로부터", "높은 곳에 작은 물방울로 떠 있는 것"],
                        "여섯 번째 낱말은 구름이에요. 구름.",
                        "구름은 공기 중의 수증기가 응결해 지표면으로부터 높은 곳에 작은 물방울로 떠 있는 것이에요.",
                        sub_mean=f"{o('높은 곳')}에 떠 있는 물방울")
        ph = F.photo("w5u22/clouds", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "하늘에 떠 있는 구름", size=30)
        nt = text_card([f"구름에서는 {b_('비')}나 {b_('눈')}이", "내릴 수 있어요"], size=34, w=5.6).move_to([3.4, 0.4, 0])
        self.say(f"구름에서는 비나 눈이 내릴 수 있어요",
                 "구름은 높은 곳에 떠 있는 작은 물방울이에요. 구름에서는 비나 눈이 내릴 수 있어요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        self.repeat("구름")

    # ── 이슬 · 안개 · 구름 비교 ──
    def compare(self):
        self.section("이슬 · 안개 · 구름")
        sc = K.sky_heights("dew", 12.8, 4.6).move_to([0, 0.3, 0])
        self.say(f"{o('이슬')}은 물체의 표면에 맺혀요",
                 "이슬, 안개, 구름을 한 그림에서 비교해 봐요. 이슬은 물체의 표면에 맺혀요.")
        self.play(FadeIn(sc), run_time=0.7)
        l1 = K.label("이슬 (물체의 표면)", "#1C6FA8", 30).move_to([3.4, sc.base + 1.25, 0])
        self.play(Indicate(sc.dew, color=K.WATER_D, scale_factor=1.6), FadeIn(l1), run_time=1.2)
        self.settle()
        l2 = K.label("안개 (지표면 가까이)", "#5B6B78", 30).move_to([-2.2, sc.base + 1.0, 0])
        self.say(f"{o('안개')}는 지표면 가까이에 떠 있어요",
                 "안개는 지표면 가까이에 떠 있어요.")
        sc.fog.set_fill(opacity=0.6)
        self.play(FadeIn(sc.fog), FadeIn(l2), run_time=1.0)
        self.bring_to_front(l1, l2)
        self.settle()
        l3 = K.label("구름 (높은 곳)", "#2F6FD6", 30).move_to([-4.65, 0.95, 0])
        self.say(f"{o('구름')}은 지표면으로부터 높은 곳에 떠 있어요",
                 "구름은 지표면으로부터 높은 곳에 떠 있어요.")
        self.play(FadeIn(sc.clouds, shift=DOWN * 0.2), FadeIn(l3), run_time=1.0)
        self.settle()
        clear_stage(self)
        card = text_card([f"공통점: 모두 공기 중의 수증기가", f"{o('응결')}해 나타나는 현상이에요",
                          f"차이점: 생기는 {g('위치')}가 달라요",
                          "이슬은 물체의 표면에, 안개는 지표면 가까이에,", "구름은 지표면으로부터 높은 곳에 있어요"],
                         size=36).move_to([0, 0.2, 0])
        self.say(f"공통점은 {o('응결')}, 차이점은 생기는 {g('위치')}",
                 "이슬, 안개, 구름은 모두 공기 중의 수증기가 응결해 나타나는 현상이에요. 생기는 위치는 달라요. "
                 "이슬은 물체의 표면에, 안개는 지표면 가까이에, 구름은 지표면으로부터 높은 곳에 있어요.")
        self.play(FadeIn(card, scale=0.95), run_time=0.7)
        self.settle()
        clear_stage(self)

    # ── 7. 기압 ──
    def w_pressure(self):
        self.word_intro(7, "기압", ["일정한 넓이에 작용하는", "공기의 무게"],
                        "일곱 번째 낱말은 기압이에요. 기압.",
                        "일정한 넓이에 작용하는 공기의 무게를 기압이라고 해요.",
                        sub_mean=f"공기의 {o('무게')}")
        col = K.air_column(2.8, 3.4).move_to([-3.6, 0.35, 0])
        t1 = T("일정한 넓이", 28, ORANGE).next_to(col.area, DOWN, buff=0.45)
        nt = text_card([f"기압은 {o('지역')}이나", f"{o('시간')}에 따라 달라져요"], size=36, w=5.6).move_to([3.3, 0.4, 0])
        self.say(f"일정한 넓이를 누르는 {o('공기의 무게')}",
                 "공기에도 무게가 있어요. 일정한 넓이 위에 있는 공기가 누르는 무게가 기압이에요. 기압은 지역이나 시간에 따라 달라져요.")
        self.play(FadeIn(col), FadeIn(t1), run_time=0.7)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        self.repeat("기압")

    # ── 8. 고기압 · 저기압 ──
    def w_highlow(self):
        self.word_intro(8, "고기압 · 저기압", ["주변보다 상대적으로 기압이 높은 곳을 고기압,",
                                            "주변보다 상대적으로 기압이 낮은 곳을 저기압"],
                        "여덟 번째 낱말은 고기압과 저기압이에요. 고기압, 저기압.",
                        "주변보다 상대적으로 기압이 높은 곳을 고기압, 주변보다 상대적으로 기압이 낮은 곳을 저기압이라고 해요.",
                        sub_mean=f"{o('주변')}보다 높은지 낮은지", head_size=54)
        A = K.pressure_map([1006, 1004, 1005, 1006]).move_to([-3.4, 0.55, 0])
        B = K.pressure_map([1018, 1020, 1019, 1020]).move_to([3.4, 0.55, 0])
        ta = M(f"‘가’는 {hi('고기압')}", 34).next_to(A, DOWN, buff=0.2)
        tb = M(f"‘가’는 {lo('저기압')}", 34).next_to(B, DOWN, buff=0.2)
        self.say("두 곳의 ‘가’ 기압은 똑같이 1012예요",
                 "두 그림에서 ‘가’ 지역의 기압은 똑같이 1012예요. 그런데 왼쪽은 주변보다 기압이 높고, 오른쪽은 주변보다 기압이 낮아요.")
        self.play(FadeIn(A), FadeIn(B), run_time=0.7)
        self.settle()
        self.say(f"주변과 비교해 {hi('고기압')}, {lo('저기압')}을 정해요",
                 "그래서 왼쪽의 ‘가’는 고기압, 오른쪽의 ‘가’는 저기압이에요. 고기압과 저기압은 주변 기압과 비교해 정해요. 정해진 기준값은 없어요.")
        self.play(FadeIn(ta), FadeIn(tb), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        s1 = K.satellite("oct12", 3.8).move_to([-3.1, 0.85, 0])
        s2 = K.satellite("oct22", 3.8).move_to([3.1, 0.85, 0])
        n1 = text_card([f"{hi('고기압')}: 대체로 구름이 없거나", "적고 날씨가 맑아요"], size=30, w=5.6).next_to(s1, DOWN, buff=0.15)
        n2 = text_card([f"{lo('저기압')}: 대체로 구름이 많아", "비나 눈이 내릴 수 있어요"], size=30, w=5.6).next_to(s2, DOWN, buff=0.15)
        self.say(f"{hi('고기압')}은 대체로 맑고, {lo('저기압')}은 구름이 많아요",
                 "고기압이 위치한 지역은 저기압이 위치한 지역보다 대체로 구름이 없거나 적고 날씨가 맑아요. "
                 "저기압이 위치한 지역은 고기압이 위치한 지역보다 대체로 구름이 많아 비나 눈이 내릴 수 있어요. 또 습도가 높게 나타날 수 있어요.")
        self.play(FadeIn(s1), FadeIn(s2), run_time=0.7)
        self.play(FadeIn(n1), FadeIn(n2), run_time=0.6)
        self.settle()
        self.repeat("고기압 · 저기압", narr="고기압, 저기압.")

    # ── 9. 바람 ──
    def w_wind(self):
        self.word_intro(9, "바람", ["두 지역 사이에 기압 차이가 생기면", "공기가 이동하는데, 이것을 바람이라고 해요"],
                        "아홉 번째 낱말은 바람이에요. 바람.",
                        "두 지역 사이에 기압 차이가 생기면 공기가 이동하는데, 이것을 바람이라고 해요.",
                        sub_mean=f"기압 차이로 {o('공기가 이동')}해요")
        wb = K.WindBox(10.0)
        UPS = DOWN * 0.05
        box = wb.box().shift(UPS)
        bowls = wb.bowls().shift(UPS)
        inc = wb.incense(lid=False, smoke=True).shift(UPS)
        self.say("모래 20도, 따뜻한 물 34도",
                 "바람 발생 모형실험을 해요. 모래는 20도, 따뜻한 물은 34도예요. 두 그릇 사이에 향 연기를 넣고 움직임을 관찰해요.")
        self.play(FadeIn(box), FadeIn(bowls), FadeIn(inc), run_time=0.8)
        t = ValueTracker(0.0)
        smoke = always_redraw(lambda: wb.puffs(t.get_value()).shift(UPS))
        self.add(smoke)
        self.play(t.animate.set_value(0.6), run_time=3.0, rate_func=linear)
        arr = wb.flow_arrow().shift(UPS)
        self.say(f"향 연기는 {o('모래 쪽')}에서 {o('따뜻한 물 쪽')}으로",
                 "향 연기는 바닥 가까이에서 모래 쪽에서 따뜻한 물 쪽으로 움직였어요. 향 연기의 움직임은 눈에 보이지 않는 공기의 움직임을 보여 줘요.")
        self.play(t.animate.set_value(0.9), FadeIn(arr), run_time=2.4, rate_func=linear)
        smoke.clear_updaters()
        b1 = K.hl_badge(True, 0.42).move_to(wb.P(235, 150) + UPS + UP * 0.45)
        b2 = K.hl_badge(False, 0.42).move_to(wb.P(565, 150) + UPS + UP * 0.45)
        self.play(FadeIn(b1, scale=0.6), FadeIn(b2, scale=0.6), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        rule = VGroup(text_card(["따뜻한 공기는 상대적으로 가벼워 → " + lo("저기압"),
                                 "차가운 공기는 상대적으로 무거워 → " + hi("고기압")], size=36),
                      text_card([f"바람은 {hi('고기압')}에서 {lo('저기압')}으로 불어요"], size=42)
                      ).arrange(DOWN, buff=0.35).move_to([0, 0.2, 0])
        self.say(f"바람은 {hi('고기압')}에서 {lo('저기압')}으로 불어요",
                 "태양에 의해 가열된 따뜻한 공기는 주변보다 상대적으로 가벼워 저기압이 되고, 차가운 공기는 상대적으로 무거워 고기압이 돼요. "
                 "바람은 고기압에서 저기압으로 불어요.")
        self.play(FadeIn(rule, scale=0.95), run_time=0.6)
        self.settle()
        self.repeat("바람")

    # ── 10. 해풍 · 육풍 ──
    def sea_scene(self, night):
        sc = K.sea_land(night, 11.8, 4.2).move_to([0, 0.0, 0])
        top = sc.get_top()[1]
        lb = K.hl_badge(night, 0.4).move_to([sc.land_x, top - 1.0, 0])
        sb = K.hl_badge(not night, 0.4).move_to([sc.sea_x, top - 1.0, 0])
        y = top - 2.6
        if night:
            arr = K.wind_arrow(2.7, -2.7, y, sw=20)
            name = M(f"{o('육풍')} (육지 → 바다)", 34)
        else:
            arr = K.wind_arrow(-2.7, 2.7, y, sw=20)
            name = M(f"{o('해풍')} (바다 → 육지)", 34)
        name.next_to(arr, DOWN, buff=0.12)
        name_bg = K.R(name.width + 0.3, name.height + 0.2, "#FFFFFF", name.get_x(), name.get_y(), rad=0.1, sw=0, op=0.85)
        return sc, VGroup(lb, sb), VGroup(arr, name_bg, name)

    def w_seabreeze(self):
        self.word_intro(10, "해풍 · 육풍", ["바다에서 부는 바람은 해풍,", "육지에서 부는 바람은 육풍이에요"],
                        "마지막 열 번째 낱말은 해풍과 육풍이에요. 해풍, 육풍.",
                        "바다에서 부는 바람은 해풍, 육지에서 부는 바람은 육풍이에요.",
                        sub_mean=f"{o('낮')}에는 해풍, {b_('밤')}에는 육풍")
        rule = text_card([f"육지는 바다보다 {o('빨리 가열')}되고,", f"{o('빨리 식어요')}"], size=44).move_to([0, 0.3, 0])
        self.say(f"육지는 바다보다 빨리 가열되고, 빨리 식어요",
                 "육지와 바다는 태양에 의해 똑같이 가열되어도 온도가 높아지는 정도가 달라요. 육지는 바다보다 빨리 가열되고, 빨리 식어요.")
        self.play(FadeIn(rule, scale=0.95), run_time=0.6)
        self.settle()
        self.play(FadeOut(rule), run_time=0.4)
        sc, badges, wind = self.sea_scene(False)
        self.say(f"낮: 바다 → 육지 {o('해풍')}",
                 "낮에는 육지가 빨리 가열되어 육지 위는 저기압, 바다 위는 고기압이 돼요. 그래서 바다에서 육지 쪽으로 해풍이 불어요.")
        self.play(FadeIn(sc), run_time=0.6)
        self.play(FadeIn(badges, scale=0.6), run_time=0.5)
        self.play(GrowArrow(wind[0]), FadeIn(wind[1:]), run_time=0.9)
        self.settle()
        self.play(FadeOut(VGroup(sc, badges, wind)), run_time=0.4)
        sc, badges, wind = self.sea_scene(True)
        self.say(f"밤: 육지 → 바다 {o('육풍')}",
                 "밤에는 육지가 빨리 식어 육지 위는 고기압, 바다 위는 저기압이 돼요. 그래서 육지에서 바다 쪽으로 육풍이 불어요.")
        self.play(FadeIn(sc), run_time=0.6)
        self.play(FadeIn(badges, scale=0.6), run_time=0.5)
        self.play(GrowArrow(wind[0]), FadeIn(wind[1:]), run_time=0.9)
        self.settle()
        self.repeat("해풍 · 육풍", narr="해풍, 육풍.")


class w5u22(W5U22):
    """render.sh가 폴더 이름을 장면 이름으로 넘기므로 같은 장면을 이 이름으로도 둠"""
    pass
