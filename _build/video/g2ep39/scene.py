"""「수학 원리 돋보기」 2학년 39화 — 1 m는 몇 cm? (2-2 3단원 길이 재기 2차시, 화 코드 2-2-3-a)

30 cm 자로 칠판 재기는 불편해요 → 100 cm = 1 m(1 미터) → 1 m 20 cm = 120 cm
→ 몇 m 몇 cm ↔ 몇 cm 바꾸기 → 1 m 어림(양팔 벌린 길이쯤) / 해 볼까요 2문제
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




class G2Ep39(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 39
    EP_TITLE = "1 m는 몇 cm?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.why()
        self.meter()
        self.mixed()
        self.convert()
        self.qa("해 볼까요?", f"1 m 45 cm = {o('□')} cm", "몇 cm일까요?", "해 볼까요? 1 미터 45 센티미터는 몇 센티미터일까요?",
                f"100 cm + 45 cm = {g('145 cm')}", f"{g('145 cm')}", "1 미터는 100 센티미터이니까 100과 45를 더해 145 센티미터예요.", qsize=84)
        self.qa("해 볼까요? 2", f"308 cm = {o('□')} m {o('□')} cm", "몇 m 몇 cm일까요?",
                "하나 더 해 볼까요? 308 센티미터는 몇 미터 몇 센티미터일까요?",
                f"300 cm = 3 m → {g('3 m 8 cm')}", f"{g('3 m 8 cm')}", "300 센티미터는 3 미터, 남은 8 센티미터. 3 미터 8 센티미터예요.", qsize=84, last=True)
        self.closing(f"{g('100 cm = 1 m')}, 1 m는 1 미터라고 읽어요\n1 m 20 cm = 120 cm",
                     next_preview="2학년 40화 · 줄자로 재기")
        self.wait(0.5)

    def why(self):
        self.section("긴 길이를 잴 때")
        board = Rectangle(width=10.0, height=1.6, fill_color="#2F5D50", fill_opacity=1, stroke_color="#8B5A2B", stroke_width=8).move_to([0, 1.2, 0])
        self.say("칠판의 길이", "칠판의 긴 쪽을 30 센티미터 자로 재면 여러 번 옮겨 재야 해서 불편하고 틀리기 쉬워요.")
        self.play(FadeIn(board), run_time=0.5)
        for k in range(8):
            r = Rectangle(width=1.2, height=0.3, fill_color="#F7E7B4", fill_opacity=1, stroke_color=INK, stroke_width=2).move_to([-4.4 + 1.2 * k, 0.15, 0])
            self.play(FadeIn(r), run_time=0.18)
        t = M(f"긴 길이는 더 긴 단위로 → {g('m')}", 56).move_to([0, -1.3, 0])
        self.say("더 긴 단위", "그래서 긴 길이를 잴 때는 더 긴 단위를 써요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.0)
        self.settle()
        clear_stage(self, 0.5)

    def meter(self):
        self.section("1 m")
        segs = VGroup(*[Rectangle(width=1.0, height=0.5, fill_color=BLUE if k % 2 == 0 else "#9CC3F0", fill_opacity=0.9, stroke_color=INK, stroke_width=2) for k in range(10)]).arrange(RIGHT, buff=0).move_to([0, 1.3, 0])
        labs = VGroup(*[T(str(10 * (k + 1)), 26, INK).next_to(segs[k], DOWN, buff=0.1).align_to(segs[k], RIGHT) for k in range(10)])
        self.say("10 cm가 10번", "10 센티미터가 10번이면 100 센티미터예요.")
        self.play(LaggedStart(*[FadeIn(s_) for s_ in segs], lag_ratio=0.1), FadeIn(labs), run_time=1.2)
        t = M(f"{g('100 cm = 1 m')}", 84).move_to([0, -0.2, 0])
        t2 = M("쓰기: 1 m · 읽기: 1 미터", 52).move_to([0, -1.4, 0])
        self.say("1 미터", "100 센티미터를 1 미터라고 해요. 1 엠이라고 쓰고 1 미터라고 읽어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def mixed(self):
        self.section("1 m보다 긴 길이")
        a = Rectangle(width=6.0, height=0.5, fill_color=BLUE, fill_opacity=0.9, stroke_color=INK, stroke_width=2)
        c = Rectangle(width=1.2, height=0.5, fill_color=ORANGE, fill_opacity=0.9, stroke_color=INK, stroke_width=2)
        bar_ = VGroup(a, c).arrange(RIGHT, buff=0).move_to([0, 1.4, 0])
        la = T("1 m", 36, "#FFFFFF").move_to(a)
        lc = T("20 cm", 28, INK).next_to(c, DOWN, buff=0.1)
        self.say("1 m와 20 cm", "책장의 길이가 1 미터보다 20 센티미터 더 길어요.")
        self.play(FadeIn(bar_), FadeIn(la), FadeIn(lc), run_time=0.7)
        t1 = M(f"{b('1 m')} {o('20 cm')} (1 미터 20 센티미터)", 58).move_to([0, 0.0, 0])
        t2 = M(f"= {b('100 cm')} + {o('20 cm')} = {g('120 cm')}", 58).move_to([0, -1.1, 0])
        self.say("120 cm", "1 미터 20 센티미터라고 해요. 1 미터는 100 센티미터이니까 120 센티미터와 같아요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def convert(self):
        self.section("바꾸어 나타내기")
        t1 = M(f"2 m 35 cm = 200 cm + 35 cm = {g('235 cm')}", 56).move_to([0, 1.3, 0])
        t2 = M(f"164 cm = 100 cm + 64 cm = {g('1 m 64 cm')}", 56).move_to([0, 0.1, 0])
        self.say("몇 cm로, 몇 m 몇 cm로", "2 미터 35 센티미터는 235 센티미터, 164 센티미터는 1 미터 64 센티미터로 바꿀 수 있어요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        t3 = M("두 팔을 벌린 길이가 약 1 m쯤이에요", 48).move_to([0, -1.2, 0])
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
