"""「과학 낱말 사전」 6학년 1학기 2단원 — 물체의 운동
(낱말 10개: 운동, 이동 거리, 걸린 시간, 속력, 속력의 단위, 안전 수칙, 안전장치, 안전띠, 에어백, 과속 방지턱)

바탕: grade6/science/sem1/u2-1 ~ u2-6.html (원본 grade6/science/_build_tb/src/u2-*.html)
  운동(u2-1 '시간이 지남에 따라 물체의 위치가 변할 때 물체가 운동한다고 해요', 교실·공원 사진),
  운동 표현(u2-2 꿀벌·정원판, 기차·승강기·코딩 로봇 '걸린 시간과 물체의 위치 변화로 표현'),
  이동 거리(u2-3 같은 시간 5초, 빨간색 135 cm·파란색 122 cm), 걸린 시간(u2-4 같은 거리 100 cm, 초록색 4.2초·노란색 5.8초),
  속력·속력의 단위(u2-5 '속력은 일정한 시간 동안 물체가 이동한 거리', 120 km ÷ 2 h, 교통수단 표),
  안전 수칙·안전장치·안전띠·에어백·과속 방지턱(u2-6 위험 상황, 수칙 잇기, 안전장치 카드 6장).
실제 그림: photos/w6u12/ (WANT.md)
미리보기: MEDIA=media_p/w6u12 ./render.sh w6u12 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w6u12
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, FadeIn, FadeOut, Indicate, VGroup, DashedLine)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, T, M, g, o
from scikit import RED, clear_stage
import kit_s6u12 as K
import kit_s5u24 as Q
import kit_s3u12 as Z
import firstkit as F
from kit_w3u2 import WordScene, text_card


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


WORDS = ["운동", "이동 거리", "걸린 시간", "속력", "속력의 단위", "안전 수칙", "안전장치", "안전띠", "에어백", "과속 방지턱"]


def lines_(xs, size=26, col=INK, buff=0.14):
    return VGroup(*[T(x, size, col) for x in xs]).arrange(DOWN, buff=buff)


def photo_or(name, width, fallback):
    p = os.path.join(os.path.dirname(HERE), "photos", name + ".jpg")
    if os.path.exists(p):
        return F.photo(name, width=width)
    fallback.frame = fallback
    return fallback


class W6U12(WordScene):
    GRADE, SEM = 6, 1
    UNIT = 2
    EP_TITLE = "물체의 운동"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(WORDS,
                   "오늘은 물체의 운동 단원의 낱말 열 개를 배워요. 운동, 이동 거리, 걸린 시간, 속력, 속력의 단위, "
                   "안전 수칙, 안전장치, 안전띠, 에어백, 과속 방지턱이에요.",
                   per_row=4)
        self.w_motion()
        self.w_distance()
        self.w_time()
        self.w_speed()
        self.w_unit()
        self.w_rule()
        self.w_device()
        self.w_belt()
        self.w_airbag()
        self.w_bump()
        self.quiz([
            (["시간이 지남에 따라", "물체의 위치가 변하는 것"], "ㅇㄷ", "운동",
             "시간이 지남에 따라 물체의 위치가 변하는 것을 무엇이라고 할까요?", "정답은 운동이에요."),
            (["일정한 시간 동안 물체가 이동한 거리"], "ㅅㄹ", "속력",
             "일정한 시간 동안 물체가 이동한 거리를 무엇이라고 할까요?", "정답은 속력이에요."),
            (["자동차가 충돌하거나 갑자기 멈출 때", "탑승자를 좌석에 고정해 줘요"], "ㅇㅈㄸ", "안전띠",
             "자동차가 충돌하거나 갑자기 멈출 때 탑승자를 좌석에 고정해 주는 안전장치는 무엇일까요?", "정답은 안전띠예요."),
            (["도로를 볼록하게 만들어", "운전자가 자동차의 속력을 줄이도록 해요"], "ㄱㅅ ㅂㅈㅌ", "과속 방지턱",
             "도로를 볼록하게 만들어 운전자가 자동차의 속력을 줄이도록 하는 안전장치는 무엇일까요?", "정답은 과속 방지턱이에요."),
        ])
        self.closing(f"물체의 빠르기는 {o('속력')}으로 비교해요\n{g('안전 수칙')}을 지키고 {b_('안전장치')}를 알아 두어요",
                     next_preview="과학 낱말 사전 6학년 1학기 · 식물의 구조와 기능")
        self.wait(0.5)

    # ── 1. 운동 ──
    def w_motion(self):
        self.word_intro(1, "운동", ["시간이 지남에 따라", "물체의 위치가 변하는 것"],
                        "첫 번째 낱말은 운동이에요. 운동.",
                        "과학에서는 시간이 지남에 따라 물체의 위치가 변할 때 물체가 운동한다고 해요.",
                        sub_mean=f"{o('위치')}가 변해요")
        # 공원: 처음과 얼마 뒤
        def park(moved):
            gr = K.R(5.6, 3.2, "#EAF6E2", 0, 0, rad=0.15, stroke=SOFT, sw=4)
            tr = K.tree(1.4).move_to([-1.9, 0.2, 0])
            bd = K.bird(1.0).move_to([-1.75, 0.75, 0]) if not moved else K.bird(1.0, fly=True).move_to([1.6, 1.0, 0])
            bl = K.ball(0.25).move_to([-0.3 if not moved else 1.8, -1.1, 0])
            bn = K.R(1.2, 0.25, "#A0673A", 0.9, -0.3, stroke=INK, sw=2)
            return VGroup(gr, tr, bn, bl, bd)
        a = park(False)
        b = park(True)
        VGroup(a, b).arrange(RIGHT, buff=0.5).move_to([0, 0.1, 0])
        ta = T("처음", 30, INK).next_to(a, UP, buff=0.12)
        tb = T("얼마 뒤", 30, INK).next_to(b, UP, buff=0.12)
        self.say("시간이 지났을 때 다른 위치에 있는 물체",
                 "공원의 처음 모습과 얼마 뒤 모습을 비교해 봐요. 나무와 의자는 같은 위치에 있지만, 새와 공은 다른 위치에 있어요.")
        self.play(FadeIn(a), FadeIn(ta), run_time=0.6)
        self.play(FadeIn(b), FadeIn(tb), run_time=0.6)
        self.play(Indicate(b[4], color=ORANGE), Indicate(b[3], color=ORANGE), run_time=1.0)
        self.settle()
        self.say(f"새와 공은 {o('운동')}하는 물체예요",
                 "운동하는 물체는 시간이 지났을 때 다른 위치에 있는 물체예요. 그래서 새와 공은 운동하는 물체예요.")
        self.settle()
        clear_stage(self, keep=(self.head,))
        # 정원판 꿀벌: 물체의 운동 표현
        gd = K.Garden(center=(-3.2, -0.15), cell=0.6, size=18)
        bee = Z.bee().scale(0.42).move_to(gd.pt(1, -1) + UP * 0.08)
        tm = T("걸린 시간 0초", 30, INK).move_to([3.2, 1.4, 0])
        self.say(f"걸린 시간과 {o('위치 변화')}로 표현해요",
                 "꿀벌이 한 칸 이동하는 데 1초가 걸려요. 꿀벌을 진달래꽃에서 유채꽃까지 움직여 봐요.")
        self.play(FadeIn(gd.group), FadeIn(bee), FadeIn(tm), run_time=0.8)
        path = [(2, -1), (2, 0), (2, 1), (2, 2), (2, 3)]
        for k, (x, y) in enumerate(path, 1):
            nt = T(f"걸린 시간 {k}초", 30, INK).move_to(tm)
            self.play(bee.animate.move_to(gd.pt(x, y) + UP * 0.08), FadeOut(tm), FadeIn(nt), run_time=0.45)
            tm = nt
        sent = text_card(["꿀벌은 5초 동안", "진달래꽃에서 유채꽃으로", "이동했습니다."], size=30, w=5.6).move_to([3.2, -0.6, 0])
        self.say("꿀벌은 5초 동안 진달래꽃에서 유채꽃으로",
                 "꿀벌은 5초 동안 진달래꽃에서 유채꽃으로 이동했습니다. "
                 "물체의 운동은 물체가 이동하는 데 걸린 시간과 물체의 위치 변화로 표현해요.")
        self.play(FadeIn(sent), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        c1 = Q.icard(K.train(2.2), "기차가 1시간 동안\n출발역에서 도착역으로\n이동했습니다.", w=4.0, h=3.6, size=26)
        c2 = Q.icard(K.lift(1.2), "승강기가 15초 동안\n1층에서 5층으로\n이동했습니다.", w=4.0, h=3.6, size=26)
        c3 = Q.icard(K.robot(1.6), "코딩 로봇이 10초 동안\n입구에서 출구로\n이동했습니다.", w=4.0, h=3.6, size=26)
        row = VGroup(c1, c2, c3).arrange(RIGHT, buff=0.35).move_to([0, 0.1, 0])
        self.say(f"{o('걸린 시간')}, 처음 위치, 나중 위치",
                 "기차가 1시간 동안 출발역에서 도착역으로 이동했습니다. 승강기가 15초 동안 1층에서 5층으로 이동했습니다. "
                 "코딩 로봇이 10초 동안 입구에서 출구로 이동했습니다. 물체의 운동을 표현할 때는 걸린 시간, 처음 위치, 나중 위치가 꼭 들어가요.")
        self.play(FadeIn(row, lag_ratio=0.25), run_time=1.0)
        self.settle()
        self.repeat("운동")

    # ── 2. 이동 거리 ──
    def w_distance(self):
        self.word_intro(2, "이동 거리", ["같은 시간 동안 이동한 물체는", "이동 거리가 길수록 더 빨라요"],
                        "두 번째 낱말은 이동 거리예요. 이동 거리.",
                        "같은 시간 동안 이동한 물체의 빠르기는 이동한 거리를 측정해 비교할 수 있으며, 이동 거리가 길수록 더 빨라요.",
                        sub_mean=f"이동 거리가 {o('길수록')} 더 빨라요")
        x0, per = -5.6, 0.068
        t1 = K.tape(x0, 0.35, cm_max=150, per_cm=per, every=20, minor=10, size=20)
        sl = K.R(0.08, 2.6, RED, x0, 0.55, stroke=None)
        red = K.car_top(K.CAR_RED, 0.9).shift([x0, 1.2, 0])
        blue = K.car_top(K.CAR_BLUE, 0.9).shift([x0, -0.55, 0])
        lab = T("같은 시간(5초) 동안", 32, INK).move_to([0, 2.0, 0])
        self.say("같은 시간(5초) 동안 달려요",
                 "빨간색 자동차와 파란색 태엽 자동차를 출발선에서 동시에 출발시키고, 5초 뒤 자동차 앞부분까지의 이동 거리를 줄자로 재요.")
        self.play(FadeIn(t1), FadeIn(sl), FadeIn(red), FadeIn(blue), FadeIn(lab), run_time=0.7)
        self.play(red.animate.shift([135 * per, 0, 0]), blue.animate.shift([122 * per, 0, 0]), run_time=2.5)
        m1 = T("135 cm", 30, RED).next_to(red, RIGHT, buff=0.2)
        m2 = T("122 cm", 30, BLUE).next_to(blue, RIGHT, buff=0.2)
        self.play(FadeIn(m1), FadeIn(m2), run_time=0.5)
        self.settle()
        res = text_card([f"{r_('빨간색 자동차')}가 더 빨라요", "5초 동안 이동한 거리가 더 길기 때문이에요"], size=28, w=8.6).move_to([0, -1.75, 0])
        self.say(f"이동 거리가 {o('길수록')} 더 빨라요",
                 "빨간색 자동차가 더 빨라요. 5초 동안 이동한 거리가 더 길기 때문이에요.")
        self.play(FadeIn(res), run_time=0.5)
        self.settle()
        self.repeat("이동 거리")

    # ── 3. 걸린 시간 ──
    def w_time(self):
        self.word_intro(3, "걸린 시간", ["같은 거리를 이동한 물체는", "걸린 시간이 짧을수록 더 빨라요"],
                        "세 번째 낱말은 걸린 시간이에요. 걸린 시간.",
                        "같은 거리를 이동한 물체의 빠르기는 걸린 시간을 측정해 비교할 수 있으며, 걸린 시간이 짧을수록 더 빨라요.",
                        sub_mean=f"걸린 시간이 {o('짧을수록')} 더 빨라요")
        x0, x1 = -5.0, 3.0
        start = K.R(0.08, 2.4, INK, x0, 0.4, stroke=None)
        fin = DashedLine([x1, 1.6, 0], [x1, -0.8, 0], stroke_color=RED, stroke_width=5, dash_length=0.12)
        ft = T("결승선 (100 cm)", 26, RED).move_to([x1, 1.85, 0])
        gr = K.car_top(K.CAR_GREEN, 0.9).shift([x0, 0.85, 0])
        ye = K.car_top(K.CAR_YEL, 0.9).shift([x0, -0.3, 0])
        self.say("같은 거리(100 cm)를 이동해요",
                 "초록색 자동차와 노란색 태엽 자동차가 100 센티미터를 이동하는 데 걸린 시간을 초시계로 재요.")
        self.play(FadeIn(start), FadeIn(fin), FadeIn(ft), FadeIn(gr), FadeIn(ye), run_time=0.7)
        self.play(gr.animate.shift([x1 - x0, 0, 0]), run_time=2.1)
        tg = T("4.2초", 32, GREEN).next_to(gr, RIGHT, buff=0.3)
        self.play(FadeIn(tg), ye.animate.shift([(x1 - x0) * 0.72, 0, 0]), run_time=0.8)
        self.play(ye.animate.shift([(x1 - x0) * 0.28, 0, 0]), run_time=0.8)
        ty = T("5.8초", 32, "#B7950B").next_to(ye, RIGHT, buff=0.3)
        self.play(FadeIn(ty), run_time=0.4)
        self.settle()
        res = text_card([f"{g('초록색 자동차')}가 더 빨라요", "결승선까지 이동하는 데 걸린 시간이 더 짧기 때문이에요"], size=28, w=10.0).move_to([0, -1.75, 0])
        self.say(f"걸린 시간이 {o('짧을수록')} 더 빨라요",
                 "초록색 자동차가 더 빨라요. 결승선까지 이동하는 데 걸린 시간이 더 짧기 때문이에요. "
                 "수영 경기에서도 출발선에서 결승선까지 이동하는 데 걸린 시간이 짧은 순서대로 순위를 정해요.")
        self.play(FadeIn(res), run_time=0.5)
        self.settle()
        self.repeat("걸린 시간")

    # ── 4. 속력 ──
    def w_speed(self):
        self.word_intro(4, "속력", ["일정한 시간 동안 물체가 이동한 거리"],
                        "네 번째 낱말은 속력이에요. 속력.",
                        "속력은 1초, 1분, 1시간과 같이 일정한 시간 동안 물체가 이동한 거리를 뜻해요.",
                        sub_mean=f"{o('일정한 시간')} 동안 이동한 거리")
        f = text_card([f"{o('속력')} = 이동 거리 ÷ 걸린 시간"], size=44).move_to([0, 1.4, 0])
        self.say(f"{o('속력')} = 이동 거리 ÷ 걸린 시간",
                 "이동 거리와 걸린 시간이 모두 다른 물체의 빠르기는 속력을 구해 비교해요. 속력은 이동 거리를 걸린 시간으로 나누어 구해요.")
        self.play(FadeIn(f), run_time=0.6)
        self.settle()
        car = K.car_side(K.CAR_RED, 1.6).move_to([-4.8, 0.25, 0])
        road = K.R(11.0, 0.12, K.ROAD, 0, -0.2, stroke=None)
        ex = T("2시간 동안 120 km", 32, INK).move_to([0, -0.8, 0])
        self.play(FadeIn(road), FadeIn(car), FadeIn(ex), run_time=0.5)
        self.play(car.animate.move_to([4.6, 0.25, 0]), run_time=2.0)
        ans = text_card([f"120 km ÷ 2 h = {o('60 km/h')}"], size=40).move_to([0, -1.2, 0])
        self.say(f"자동차의 속력 {o('60 km/h')}",
                 "2시간 동안 120 킬로미터를 달린 자동차의 속력은 120 킬로미터 나누기 2시간, 60 킬로미터 매 시예요.")
        self.play(FadeOut(ex), FadeIn(ans), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        items = [("🚲 자전거", 20, GREEN), ("🚢 배", 34.5, "#16A085"), ("🚗 자동차", 72.5, RED),
                 ("🚆 기차", 150, BLUE), ("✈️ 비행기", 900, ORANGE)]
        items = [(n.split(" ", 1)[1], v, c) for n, v, c in items]
        names, bs, vals = K.bars(items, 900, x0=-3.2, length=8.0, y0=1.0, dy=0.76, size=30, unit="km/h")
        cap = T("교통수단의 속력", 30, INK).move_to([0, 1.7, 0])
        self.say("속력을 나타내는 숫자가 클수록 더 빨라요",
                 "교통수단의 속력을 구해 비교해요. 자전거는 시속 20, 배는 34.5, 자동차는 72.5, 기차는 150, 비행기는 900 킬로미터 매 시예요. "
                 "속력의 단위가 같을 때 속력을 나타내는 숫자가 클수록 더 빨라요.")
        self.play(FadeIn(cap), FadeIn(names), run_time=0.5)
        self.play(*[FadeIn(b, shift=RIGHT * 0.3) for b in bs], run_time=1.0)
        self.play(FadeIn(vals), run_time=0.5)
        self.settle()
        self.repeat("속력")

    # ── 5. 속력의 단위 ──
    def w_unit(self):
        self.word_intro(5, "속력의 단위", ["km/h(킬로미터 매 시), m/s(미터 매 초) 등이 있어요"],
                        "다섯 번째 낱말은 속력의 단위예요. 속력의 단위.",
                        "속력의 단위에는 킬로미터 매 시, 미터 매 초 등이 있어요.",
                        sub_mean=f"{o('km/h')}와 {o('m/s')}")
        c1 = text_card([f"{o('60 km/h')}", "육십 킬로미터 매 시", "1시간 동안 60 km를", "이동한 것과 같은 빠르기"], size=30, w=6.2)
        c2 = text_card([f"{o('2 m/s')}", "이 미터 매 초", "1초 동안 2 m를", "이동한 것과 같은 빠르기"], size=30, w=6.2)
        VGroup(c1, c2).arrange(RIGHT, buff=0.35).move_to([0, 0.75, 0])
        self.say(f"{o('km/h')}는 킬로미터 매 시",
                 "60 km/h는 육십 킬로미터 매 시라고 읽고, 1시간 동안 60 킬로미터를 이동한 것과 같은 빠르기예요. "
                 "2 m/s는 이 미터 매 초라고 읽고, 1초 동안 2 미터를 이동한 것과 같은 빠르기예요.")
        self.play(FadeIn(c1), run_time=0.5)
        self.play(FadeIn(c2), run_time=0.5)
        self.settle()
        gg = K.gauge(60, 120, 0.9).move_to([0, -1.75, 0])
        self.say("자동차 계기판의 속력",
                 "자동차의 빠르기를 속력으로 나타내면, 계기판에 표시되는 속력을 보고 빠르기를 조절해 안전하게 운전할 수 있어요.")
        self.play(FadeIn(gg), run_time=0.5)
        self.settle()
        self.repeat("속력의 단위")

    # ── 6. 안전 수칙 ──
    def w_rule(self):
        self.word_intro(6, "안전 수칙", ["안전하게 생활하려고", "지켜야 할 약속"],
                        "여섯 번째 낱말은 안전 수칙이에요. 안전 수칙.",
                        "안전 수칙은 안전하게 생활하려고 지켜야 할 약속이에요.",
                        sub_mean=f"{g('안전')}하게 생활하려고")
        road = K.stop_line_road(y=0.35, stop_x=2.6, h=1.4)
        tl = K.traffic_light(True, 0.9).move_to([4.2, 1.55, 0])
        slow = K.car_side(K.CAR_BLUE, 1.3).move_to([-5.6, 0.65, 0])
        fast = K.car_side(K.CAR_RED, 1.3).move_to([-5.6, 0.05, 0])
        lt = VGroup(T("30 km/h", 26, BLUE).move_to([-3.9, 0.7, 0]), T("60 km/h", 26, RED).move_to([-3.9, 0.05, 0]))
        self.say("속력이 빠르면 바로 멈추기 어려워요",
                 "정지선 앞에서 신호가 빨간불로 바뀌었어요. 천천히 달린 자동차는 정지선 앞에서 멈췄지만, 빠르게 달린 자동차는 정지선을 넘어서야 멈췄어요.")
        self.play(FadeIn(road), FadeIn(tl), FadeIn(slow), FadeIn(fast), FadeIn(lt), run_time=0.6)
        self.play(slow.animate.move_to([1.6, 0.65, 0]), fast.animate.move_to([4.0, 0.05, 0]), FadeOut(lt), run_time=2.2)
        warn = text_card(["속력이 빠를수록, 길이 미끄러울수록", "멈출 때까지 움직이는 거리가 길어져요"], size=28, w=8.4).move_to([0, -1.5, 0])
        self.play(FadeIn(warn), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        pairs = [("계단을 오르내릴 때", "뛰지 않고 걸어서 오르내려요"),
                 ("자동차를 운전할 때", "어린이 보호 구역에서는 정해진 속력보다 천천히 운전해요"),
                 ("자동계단을 이용할 때", "손잡이를 잡고 서서 이용해요"),
                 ("자전거를 탈 때", "보호 장비를 착용하고 적당한 속력으로 타요"),
                 ("골목에서 나올 때", "잠깐 멈추고 좌우를 살펴요")]
        rows = VGroup()
        for s_, r in pairs:
            a = Q.chip_card(s_, col=BLUE, size=26, w=4.0, h=0.66)
            b = Q.chip_card(r, col=GREEN, size=26, w=8.6, h=0.66)
            rows.add(VGroup(a, b).arrange(RIGHT, buff=0.3))
        rows.arrange(DOWN, buff=0.22).move_to([0, 0.05, 0])
        self.say(f"상황에 맞는 {g('안전 수칙')}",
                 "계단을 오르내릴 때는 뛰지 않고 걸어서 오르내려요. 자동차를 운전할 때는 어린이 보호 구역에서 정해진 속력보다 천천히 운전해요. "
                 "자동계단을 이용할 때는 손잡이를 잡고 서서 이용해요. 자전거를 탈 때는 보호 장비를 착용하고 적당한 속력으로 타요. "
                 "골목에서 나올 때는 잠깐 멈추고 좌우를 살펴요.")
        self.play(FadeIn(rows, lag_ratio=0.2), run_time=1.4)
        self.settle()
        self.repeat("안전 수칙")

    # ── 7. 안전장치 ──
    def w_device(self):
        self.word_intro(7, "안전장치", ["속력이 빠를수록 안전사고의 위험이 커지므로", "자동차나 도로에 설치해요"],
                        "일곱 번째 낱말은 안전장치예요. 안전장치.",
                        "속력이 빠를수록 안전사고의 위험이 커지므로 자동차나 도로에는 안전장치를 설치해요.",
                        sub_mean=f"{o('자동차')}나 {b_('도로')}에 설치해요")
        car_bin = Q.res_bin("자동차", 6.3, 3.9, ORANGE, size=32)
        road_bin = Q.res_bin("도로", 6.3, 3.9, BLUE, size=32)
        VGroup(car_bin, road_bin).arrange(RIGHT, buff=0.4).move_to([0, -0.05, 0])

        def put(bin_, pics):
            cards = VGroup(*[Q.icard(p, n, w=1.95, h=2.6, size=22) for p, n in pics]).arrange(RIGHT, buff=0.1)
            cards.move_to(bin_.box.get_center() + DOWN * 0.3)
            return cards
        cc = put(car_bin, [(K.seatbelt(), "안전띠"), (K.airbag(), "에어백"), (K.gap_keep(), "차간 거리\n유지 장치")])
        rc = put(road_bin, [(K.speed_board(), "과속 경보\n시스템"), (K.speed_bump(), "과속 방지턱"), (K.guard_rail(), "안전 울타리")])
        self.say(f"{o('자동차')}와 {b_('도로')}의 안전장치",
                 "자동차에는 안전띠, 에어백, 차간 거리 유지 장치가 있고, 도로에는 과속 경보 시스템, 과속 방지턱, 안전 울타리가 있어요.")
        self.play(FadeIn(car_bin), FadeIn(cc, lag_ratio=0.2), run_time=0.9)
        self.play(FadeIn(road_bin), FadeIn(rc, lag_ratio=0.2), run_time=0.9)
        self.settle()
        clear_stage(self, keep=(self.head,))
        d1 = Q.icard(K.gap_keep(), "차간 거리 유지 장치", w=3.2, h=2.2, size=26)
        d2 = Q.icard(K.speed_board(), "과속 경보 시스템", w=3.2, h=2.2, size=26)
        d3 = Q.icard(K.guard_rail(), "안전 울타리", w=3.2, h=2.2, size=26)
        col = VGroup(d1, d2, d3).arrange(DOWN, buff=0.2).scale(0.64).move_to([-4.6, -0.1, 0])
        t1 = text_card(["자동차의 속력을 조절해 앞차가 갑자기 멈춰도", "속력을 줄일 수 있는 안전거리를 유지하게 해요"], size=24, w=8.2)
        t2 = text_card(["자동차의 속력을 실시간으로 재어 알려 줘서", "운전자가 스스로 속력을 줄이도록 도와줘요"], size=24, w=8.2)
        t3 = text_card(["속력이 빠른 자동차 등이 충돌했을 때", "충격을 흡수하고 보행자를 보호해요"], size=24, w=8.2)
        for t, d in ((t1, d1), (t2, d2), (t3, d3)):
            t.move_to([1.9, d.get_center()[1], 0])
        self.say("안전장치가 하는 일",
                 "차간 거리 유지 장치는 자동차의 속력을 조절해 앞차가 갑자기 멈춰도 속력을 줄일 수 있는 안전거리를 유지하게 해요. "
                 "과속 경보 시스템은 자동차의 속력을 실시간으로 재어 알려 줘서 운전자가 스스로 속력을 줄이도록 도와줘요. "
                 "안전 울타리는 속력이 빠른 자동차 등이 충돌했을 때 충격을 흡수하고 보행자를 보호해요.")
        for d, t in ((d1, t1), (d2, t2), (d3, t3)):
            self.play(FadeIn(d), FadeIn(t), run_time=0.5)
        self.settle()
        self.repeat("안전장치")

    # ── 8. 안전띠 ──
    def w_belt(self):
        self.word_intro(8, "안전띠", ["자동차가 충돌하거나 갑자기 멈출 때", "탑승자를 좌석에 고정해 줘요"],
                        "여덟 번째 낱말은 안전띠예요. 안전띠.",
                        "안전띠는 자동차가 충돌하거나 갑자기 멈출 때 탑승자를 좌석에 고정해 줘요.",
                        sub_mean=f"탑승자를 좌석에 {o('고정')}해요")
        pic = Q.icard(K.seatbelt(), "안전띠", w=4.6, h=4.2, size=32).move_to([-3.2, -0.1, 0])
        t = text_card(["자동차에 탈 때는", f"{o('안전띠')}를 꼭 매요"], size=34, w=5.6).move_to([3.0, -0.1, 0])
        self.say(f"자동차에 탈 때는 {o('안전띠')}를 매요",
                 "자동차가 갑자기 멈추면 몸이 앞으로 쏠려요. 안전띠가 탑승자를 좌석에 고정해 주므로 자동차에 탈 때는 안전띠를 꼭 매요.")
        self.play(FadeIn(pic), run_time=0.5)
        self.play(FadeIn(t), run_time=0.5)
        self.settle()
        self.repeat("안전띠")

    # ── 9. 에어백 ──
    def w_airbag(self):
        self.word_intro(9, "에어백", ["빠른 속력으로 충돌할 때 공기주머니를 부풀려", "탑승자가 받는 충격을 줄여 줘요"],
                        "아홉 번째 낱말은 에어백이에요. 에어백.",
                        "에어백은 빠른 속력으로 충돌할 때 공기주머니를 부풀려 탑승자가 받는 충격을 줄여 줘요.",
                        sub_mean=f"{o('공기주머니')}를 부풀려요")
        wheel = K.airbag()
        bag = wheel[1]
        wheel_only = wheel[0]
        grp = VGroup(wheel_only, bag).scale(2.0).move_to([-3.0, -0.1, 0])
        bag.save_state()
        bag.scale(0.05)
        cap = T("공기주머니가 부풀어요", 30, INK).move_to([-3.0, -2.1, 0])
        t = text_card(["충돌할 때 공기주머니가", f"부풀어 {o('충격')}을 줄여요"], size=34, w=5.6).move_to([3.0, -0.1, 0])
        self.say(f"공기주머니가 부풀어 {o('충격')}을 줄여요",
                 "자동차가 빠른 속력으로 충돌하면 운전대나 앞쪽에 들어 있던 공기주머니가 순식간에 부풀어 탑승자가 받는 충격을 줄여 줘요.")
        self.play(FadeIn(wheel_only), FadeIn(bag), run_time=0.4)
        self.play(bag.animate.restore(), run_time=0.5)
        self.play(FadeIn(cap), FadeIn(t), run_time=0.5)
        self.settle()
        self.repeat("에어백")

    # ── 10. 과속 방지턱 ──
    def w_bump(self):
        self.word_intro(10, "과속 방지턱", ["도로를 볼록하게 만들어", "운전자가 자동차의 속력을 줄이도록 해요"],
                        "열 번째 낱말은 과속 방지턱이에요. 과속 방지턱.",
                        "과속 방지턱은 도로를 볼록하게 만들어 운전자가 자동차의 속력을 줄이도록 해요.",
                        sub_mean=f"도로를 {o('볼록')}하게 만들어요")
        draw = K.speed_bump(4.4)
        ph = photo_or("w6u12/speed_bump", 6.0, draw).move_to([-3.3, 0.3, 0])
        c1 = F.caption(ph, "과속 방지턱", size=30)
        t1 = text_card(["과속 방지턱이 있으면", f"운전자가 {o('속력을 줄여서')} 운행해요"], size=30, w=5.8).move_to([3.4, 0.8, 0])
        t2 = text_card(["어린이 보호 구역에는", "지그재그 차선과 제한 속력 30 표지판도 있어요"], size=24, w=5.8).move_to([3.4, -1.1, 0])
        self.say(f"운전자가 {o('속력을 줄여요')}",
                 "과속 방지턱이 있으면 운전자가 속력을 줄여서 운행해요. "
                 "어린이 보호 구역의 지그재그로 그려진 차선도 운전자가 도로가 좁다고 느껴 속력을 줄이도록 하려고 그렸어요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.settle()
        self.repeat("과속 방지턱")
