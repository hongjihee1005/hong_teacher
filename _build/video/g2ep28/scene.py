"""「수학 원리 돋보기」 2학년 28화 — 네 자리 수와 자릿값 (2-2 1단원 네 자리 수 4~5차시, 화 코드 2-2-1-c)

1000이 2개, 100이 3개, 10이 5개, 1이 4개 → 2354(이천삼백오십사) → 0이 있는 수 읽기(3070)
→ 자리마다 나타내는 값 → 같은 숫자도 자리에 따라(5555) → 몇천 + 몇백 + 몇십 + 몇 → 수 카드 놀이 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, PI, Arrow, Circle, Create, Cross, FadeIn, FadeOut, Indicate, LaggedStart, Line, Polygon,
                   Rectangle, RoundedRectangle, Square, SurroundingRectangle, Transform, Triangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import (LowScene, RED, PURPLE, YELLOW, blocks, bar, cube, cubes, dot, dots, flat100, kid, number_line, poly, ruler, stick10,
                    tens_ones, unit1, cube1000, place_table, vcalc, clock, ten_frame)


CL = [PURPLE, GREEN, BLUE, ORANGE]
HEADS = ["천의 자리", "백의 자리", "십의 자리", "일의 자리"]


class G2Ep28(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 28
    EP_TITLE = "네 자리 수와 자릿값"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.model()
        self.zero()
        self.places()
        self.same()
        self.expand()
        self.qa("해 볼까요?", "1000이 5개, 100이 2개, 1이 7개인 수는?", "어떤 수일까요?",
                "해 볼까요? 1000이 5개, 100이 2개, 1이 7개인 수를 쓰고 읽어 보세요. 10은 없어요.",
                f"{g('5207')} (오천이백칠)", f"{g('5207')}", "십의 자리에는 0을 써요. 5207, 오천이백칠이라고 읽어요.", qsize=56)
        self.qa("해 볼까요? 2", f"6384에서 숫자 {o('3')}은 얼마를 나타낼까요?", "3은 얼마를 나타낼까요?",
                "하나 더 해 볼까요? 6384에서 숫자 3은 얼마를 나타낼까요?",
                f"백의 자리 숫자 → {g('300')}", f"{g('300')}", "3은 백의 자리 숫자라서 300을 나타내요. 6384는 6000과 300과 80과 4예요.", qsize=60, last=True)
        self.closing(f"네 자리 수는 {b('천')} · {g('백')} · {b('십')} · {o('일')}의 자리로 되어 있어요\n같은 숫자라도 자리에 따라 값이 달라요",
                     next_preview="2학년 29화 · 뛰어 세기")
        self.wait(0.5)

    def model(self):
        self.section("수 모형으로")
        cs = VGroup(*[cube1000(1.0) for _ in range(2)]).arrange(RIGHT, buff=0.3)
        fl = VGroup(*[flat100(GREEN, 0.85) for _ in range(3)]).arrange(RIGHT, buff=0.1)
        st = VGroup(*[stick10(BLUE, 0.1, 0.85) for _ in range(5)]).arrange(RIGHT, buff=0.08)
        un = VGroup(*[unit1(ORANGE, 0.14) for _ in range(4)]).arrange(RIGHT, buff=0.05)
        grp = VGroup(cs, fl, st, un).arrange(RIGHT, buff=0.45, aligned_edge=DOWN).move_to([0, 1.3, 0])
        self.say("천·백·십·일 모형", "천 모형 2개, 백 모형 3개, 십 모형 5개, 일 모형 4개가 있어요. 모두 얼마일까요?")
        self.play(LaggedStart(*[FadeIn(x) for x in grp], lag_ratio=0.3), run_time=1.4)
        t = M(f"{b('2000')} + {g('300')} + {b('50')} + {o('4')} = 2354", 58).move_to([0, -0.4, 0])
        t2 = M("이천삼백오십사", 60).move_to([0, -1.4, 0])
        self.say("2354", "2000과 300과 50과 4, 2354예요. 이천삼백오십사라고 읽어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def zero(self):
        self.section("0이 있는 수")
        tb = place_table([3, 0, 7, 0], HEADS, CL).move_to([0, 1.0, 0])
        self.say("3070", "1000이 3개, 10이 7개인 수는 어떻게 쓸까요? 백 모형과 일 모형이 없으면 그 자리에 0을 써요.")
        self.play(FadeIn(tb, lag_ratio=0.15), run_time=1.0)
        t = M(f"3070 → 읽기: {g('삼천칠십')}", 60).move_to([0, -1.1, 0])
        self.say("삼천칠십", "3070이에요. 읽을 때는 0인 자리는 읽지 않고 삼천칠십이라고 읽어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def places(self):
        self.section("자리마다 나타내는 값")
        tb = place_table([2, 3, 5, 4], HEADS, CL).move_to([0, 1.1, 0])
        self.say("자리 이름", "2354를 자리마다 나누어 볼까요? 2는 천의 자리, 3은 백의 자리, 5는 십의 자리, 4는 일의 자리 숫자예요.")
        self.play(FadeIn(tb, lag_ratio=0.15), run_time=1.0)
        vals = VGroup(*[T(v, 50, c) for v, c in zip(["2000", "300", "50", "4"], CL)])
        for k in range(4):
            vals[k].next_to(tb[k], DOWN, buff=0.3)
        self.say("나타내는 값", "2는 2000을, 3은 300을, 5는 50을, 4는 4를 나타내요.")
        self.play(LaggedStart(*[FadeIn(v, shift=DOWN * 0.2) for v in vals], lag_ratio=0.35), run_time=1.2)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def same(self):
        self.section("같은 숫자, 다른 값")
        n = VGroup(*[T("5", 150, c) for c in CL]).arrange(RIGHT, buff=0.15).move_to([0, 1.2, 0])
        labs = VGroup(*[T(v, 46, c) for v, c in zip(["5000", "500", "50", "5"], CL)])
        for k in range(4):
            labs[k].next_to(n[k], DOWN, buff=0.3)
        self.say("5555", "5555에는 숫자 5가 네 번 있어요. 천의 자리 5는 5000, 백의 자리 5는 500, 십의 자리 5는 50, 일의 자리 5는 5를 나타내요.")
        self.play(FadeIn(n), run_time=0.5)
        self.play(LaggedStart(*[FadeIn(l_) for l_ in labs], lag_ratio=0.3), run_time=1.2)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def expand(self):
        self.section("몇천 + 몇백 + 몇십 + 몇")
        t1 = M(f"2354 = {b('2000')} + {g('300')} + {b('50')} + {o('4')}", 66).move_to([0, 1.2, 0])
        t2 = M(f"3070 = {b('3000')} + {b('70')}", 66).move_to([0, 0.0, 0])
        self.say("더하기로", "네 자리 수는 몇천, 몇백, 몇십, 몇을 더한 식으로 나타낼 수 있어요. 3070은 3000 더하기 70이에요.")
        self.play(FadeIn(t1), run_time=0.6)
        self.play(FadeIn(t2), run_time=0.6)
        t3 = M("수 카드 놀이: 친구가 말한 값을 나타내는 카드를 찾아요", 42).move_to([0, -1.3, 0])
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
