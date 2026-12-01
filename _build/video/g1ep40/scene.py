"""「수학 원리 돋보기」 1학년 40화 — (몇) + (몇) = (십몇) (1-2 4단원 덧셈과 뺄셈(2) 2~4차시, 화 코드 1-2-4-a)

8 + 5: 더 오는 상황(첨가)·합치는 상황(합병) → 이어 세기 → 10 만들기(5를 2와 3으로 갈라 8 + 2 = 10, 10 + 3 = 13)
→ 앞의 수를 갈라 10 만들기(8 + 5 = 3 + 5 + 5) → 덧셈 빙고 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, Line, RoundedRectangle, Square, SurroundingRectangle,
                   VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, dot, dots, ten_frame
from conceptkit import pair_card


class G1Ep40(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 40
    EP_TITLE = "(몇) + (몇) = (십몇)"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.story()
        self.count_on()
        self.make_ten()
        self.other_way()
        self.bingo()
        self.practice()
        self.practice2()
        self.closing(f"(몇) + (몇)은 {b('10을 먼저 만들면')} 쉬워요\n8 + 5: 5를 2와 3으로 → 8 + 2 = 10 → 10 + 3 = 13",
                     next_preview="1학년 41화 · 더하는 수가 1 커지면 합은?")
        self.wait(0.5)

    def story(self):
        self.section("구슬이 몇 개일까요?")
        a = dots(8, RED, cols=8, step=0.6, r=0.24).move_to([-1.9, 1.3, 0])
        c = dots(5, BLUE, cols=5, step=0.6, r=0.24).move_to([3.6, 1.3, 0])
        self.say("빨간 구슬 8개, 파란 구슬 5개", "빨간 구슬 8개와 파란 구슬 5개가 있어요. 모두 몇 개일까요?")
        self.play(FadeIn(a), FadeIn(c), run_time=0.7)
        eq = M(f"8 + 5 = {o('?')}", 100).move_to([0, -0.6, 0])
        self.say("8 + 5", "식으로 쓰면 8 더하기 5예요. 합이 10보다 커져요. 어떻게 구할까요?")
        self.play(Write(eq), run_time=0.7)
        self.wait(1.0)
        self.settle()
        clear_stage(self, 0.5)

    def count_on(self):
        self.section("방법 1: 이어 세기")
        big8 = T("8", 110, RED).move_to([-4.2, 0.6, 0])
        bs = VGroup(*[dot(BLUE, 0.3) for _ in range(5)]).arrange(RIGHT, buff=0.7).move_to([0.8, 0.6, 0])
        nums = ["아홉", "열", "열하나", "열둘", "열셋"]
        self.say("8에서 5번 이어 세요", "8을 머리에 두고 5번 이어 세어 볼까요?")
        self.play(FadeIn(big8), FadeIn(bs), run_time=0.6)
        for k, d in enumerate(bs):
            n = T(nums[k], 36, BLUE).next_to(d, DOWN, buff=0.25)
            self.play(Indicate(d, scale_factor=1.3), FadeIn(n), run_time=0.45)
        t = M(f"아홉, 열, 열하나, 열둘, 열셋 → {g('13')}", 54).move_to([0, -1.5, 0])
        self.say(f"{g('13')}", "아홉, 열, 열하나, 열둘, 열셋. 8 더하기 5는 13이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def make_ten(self):
        self.section("방법 2: 10을 만들어 더하기")
        f1 = ten_frame(8, colors=[RED] * 8, cell=0.75).move_to([-3.0, 1.1, 0])
        f2 = ten_frame(5, colors=[BLUE] * 5, cell=0.75).move_to([3.0, 1.1, 0])
        self.say("10칸 틀 두 개", "10칸 틀 두 개에 8과 5를 넣었어요. 왼쪽 틀에 빈 칸이 2개 있어요.")
        self.play(FadeIn(f1), FadeIn(f2), run_time=0.7)
        moving = VGroup(f2[1][3], f2[1][4])
        self.say("2개를 옮겨 10을 만들어요", "파란 구슬 2개를 옮겨 왼쪽 틀을 꽉 채우면 10이 돼요.")
        self.play(moving[0].animate.move_to(f1[0][8]), moving[1].animate.move_to(f1[0][9]), run_time=1.0)
        card = pair_card(5, 2, 3, size=60).scale(0.7).move_to([-3.6, -1.3, 0])
        t = M(f"8 + 2 = {b('10')} → 10 + 3 = {g('13')}", 56).move_to([2.2, -1.3, 0])
        self.say(f"5를 2와 3으로 갈라요", "5를 2와 3으로 갈라서, 8에 2를 더해 10을 만들고, 10에 남은 3을 더하면 13이에요.")
        self.play(FadeIn(card), FadeIn(t), run_time=0.8)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def other_way(self):
        self.section("방법 3: 앞의 수를 갈라요")
        card = pair_card(8, 3, 5, size=60).scale(0.75).move_to([-3.6, 0.6, 0])
        lines = VGroup(M(f"8 + 5", 64), M(f"= 3 + {b('5 + 5')}", 64), M(f"= 3 + 10 = {g('13')}", 64)).arrange(DOWN, buff=0.3, aligned_edge=LEFT).move_to([2.0, 0.6, 0])
        self.say("8을 3과 5로", "앞의 수 8을 3과 5로 갈라도 돼요. 5와 5를 더해 10, 10에 3을 더하면 13.")
        self.play(FadeIn(card), run_time=0.6)
        self.play(LaggedStart(*[FadeIn(l, shift=RIGHT * 0.2) for l in lines], lag_ratio=0.5), run_time=1.6)
        t = M(f"어떤 방법이든 {b('10을 먼저')} 만들면 쉬워요", 52).move_to([0, -1.9, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def bingo(self):
        self.section("덧셈 빙고")
        vals = [11, 14, 12, 16, 13, 15, 17, 12, 14]
        cells = VGroup()
        for v in vals:
            sq = Square(1.1, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=3)
            cells.add(VGroup(sq, T(str(v), 50, INK).move_to(sq)))
        cells.arrange_in_grid(rows=3, buff=0.05).move_to([-3.0, 0.4, 0])
        calls = VGroup(M("9 + 4", 52), M("7 + 6", 52), M("6 + 7", 52)).arrange(DOWN, buff=0.4).move_to([2.8, 0.6, 0])
        self.say("덧셈 빙고 놀이", "덧셈 빙고 놀이예요. 선생님이 덧셈식을 부르면 그 합을 찾아 지워요.")
        self.play(FadeIn(cells), run_time=0.6)
        for k, idx in enumerate([4, 4, 4]):
            self.play(FadeIn(calls[k]), run_time=0.4)
        self.say("9 + 4 = 13", "9 더하기 4는 13, 7 더하기 6도 13, 6 더하기 7도 13이에요. 합이 같은 식이 여러 개예요.")
        self.play(cells[4][0].animate.set_fill(GREEN, opacity=0.5), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = T("9 + 6 = ?", 110, INK).move_to([0, 1.0, 0])
        self.say("9 + 6은?", "해 볼까요? 9 더하기 6은 얼마일까요? 10을 먼저 만들어 보세요.")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"6을 1과 5로 → 9 + 1 = 10 → 10 + 5 = {g('15')}", 54).move_to([0, -1.0, 0])
        self.say(f"{g('15')}", "6을 1과 5로 갈라 9에 1을 더하면 10, 10에 5를 더하면 15예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"닭장에 닭 7마리, 오리 8마리. 모두 몇 마리?", 58).move_to([0, 1.0, 0])
        self.say("모두 몇 마리?", "하나 더 해 볼까요? 닭장에 닭 7마리와 오리 8마리가 있어요. 모두 몇 마리일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"7 + 8 → 8 + 2 = 10, 10 + 5 = {g('15')}", 58).move_to([0, -1.0, 0])
        self.say(f"{g('15')}마리", "7 더하기 8. 7을 2와 5로 갈라 8에 2를 더하면 10, 10에 5를 더하면 15. 모두 15마리예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
