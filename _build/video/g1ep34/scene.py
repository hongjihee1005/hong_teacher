"""「수학 원리 돋보기」 1학년 34화 — 더해서 10이 되는 두 수 (1-2 2단원 덧셈과 뺄셈(1) 4~5차시, 화 코드 1-2-2-c)

10칸 틀에서 빨강과 파랑 → 1 + 9, 2 + 8 … 9 + 1 → 두 수를 바꾸어 더해도 10(3 + 7 = 7 + 3)
→ □ + 6 = 10 → 수 카드로 10 만들기 놀이 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, RoundedRectangle, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, ten_frame


def card(v, c=BLUE, w=1.2, h=1.6):
    r = RoundedRectangle(width=w, height=h, corner_radius=0.15, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=4)
    return VGroup(r, T(str(v), 76, c).move_to(r))


class G1Ep34(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 34
    EP_TITLE = "더해서 10이 되는 두 수"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.frames()
        self.swap()
        self.missing()
        self.game()
        self.practice()
        self.practice2()
        self.closing(f"더해서 10이 되는 짝: {b('1과 9')} · {b('2와 8')} · {b('3과 7')} · {b('4와 6')} · {b('5와 5')}\n두 수를 바꾸어 더해도 10",
                     next_preview="1학년 35화 · 10에서 빼기")
        self.wait(0.5)

    def frames(self):
        self.section("10칸 틀로 찾기")
        fs = VGroup()
        for a in range(1, 6):
            f = ten_frame(10, colors=[RED] * a + [BLUE] * (10 - a), cell=0.42)
            fs.add(VGroup(f, M(f"{a} + {10 - a} = {g('10')}", 40)).arrange(DOWN, buff=0.2))
        fs.arrange_in_grid(rows=2, buff=(0.7, 0.35)).move_to([0, 0.5, 0])
        self.say("10칸 틀을 두 색으로 채워요", "10칸 틀을 빨강과 파랑으로 채워 볼까요? 빨강이 하나씩 늘면 파랑은 하나씩 줄어요.")
        self.play(LaggedStart(*[FadeIn(x, shift=UP * 0.2) for x in fs], lag_ratio=0.3), run_time=2.0)
        self.say("1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5", "1 더하기 9, 2 더하기 8, 3 더하기 7, 4 더하기 6, 5 더하기 5. 모두 10이에요.")
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def swap(self):
        self.section("바꾸어 더해도")
        a = VGroup(ten_frame(10, colors=[RED] * 3 + [BLUE] * 7, cell=0.6), M(f"3 + 7 = {g('10')}", 54)).arrange(DOWN, buff=0.3).move_to([-3.2, 0.6, 0])
        c = VGroup(ten_frame(10, colors=[BLUE] * 7 + [RED] * 3, cell=0.6), M(f"7 + 3 = {g('10')}", 54)).arrange(DOWN, buff=0.3).move_to([3.2, 0.6, 0])
        self.say("3 + 7과 7 + 3", "3 더하기 7과 7 더하기 3을 견주어 볼까요?")
        self.play(FadeIn(a), FadeIn(c), run_time=0.8)
        t = M(f"두 수를 {b('바꾸어 더해도')} 합은 {g('똑같이 10')}", 54).move_to([0, -1.9, 0])
        self.say("바꾸어 더해도 10", "두 수의 순서를 바꾸어 더해도 합은 똑같이 10이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def missing(self):
        self.section("□ + 6 = 10")
        f = ten_frame(6, colors=[BLUE] * 6, cell=0.8).move_to([-3.0, 0.6, 0])
        eq = M(f"{o('□')} + 6 = 10", 90).move_to([2.8, 0.6, 0])
        self.say("6에 얼마를 더하면 10?", "6에 어떤 수를 더하면 10이 될까요? 10칸 틀의 빈 칸을 세어 봐요.")
        self.play(FadeIn(f), FadeIn(eq), run_time=0.7)
        box = SurroundingRectangle(VGroup(*f[0][6:]), color=ORANGE, buff=0.05)
        t = M(f"빈 칸 {o('4')}개 → 4 + 6 = 10", 56).move_to([0, -1.6, 0])
        self.say(f"빈 칸 {o('4')}개", "빈 칸이 4개예요. 4 더하기 6은 10. 네모는 4예요.")
        self.play(Create(box), FadeIn(t), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def game(self):
        self.section("10 만들기 놀이")
        hand = VGroup(*[card(v) for v in [4, 9, 5, 6, 1, 5]]).arrange(RIGHT, buff=0.3).move_to([0, 1.2, 0])
        self.say("합이 10이 되는 두 장을 찾아요", "수 카드 놀이예요. 합이 10이 되는 카드 두 장을 찾아 짝을 지어 봐요.")
        self.play(LaggedStart(*[FadeIn(c_, shift=UP * 0.2) for c_ in hand], lag_ratio=0.15), run_time=1.0)
        cols = [GREEN, PURPLE, ORANGE]
        for (i, j), c_ in zip([(0, 3), (1, 4), (2, 5)], cols):
            self.play(Create(SurroundingRectangle(hand[i], color=c_, buff=0.08)), Create(SurroundingRectangle(hand[j], color=c_, buff=0.08)), run_time=0.5)
        t = M(f"4와 6 · 9와 1 · 5와 5", 60).move_to([0, -1.0, 0])
        self.say("세 쌍을 찾았어요", "4와 6, 9와 1, 5와 5. 세 쌍 모두 합이 10이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = M(f"2 + {o('□')} = 10", 100).move_to([0, 1.0, 0])
        self.say("2 + □ = 10", "해 볼까요? 2에 어떤 수를 더하면 10이 될까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"2와 {g('8')}이 10의 짝 → {g('8')}", 64).move_to([0, -1.0, 0])
        self.say(f"{g('8')}", "2와 8을 더하면 10이에요. 네모는 8이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"{o('□')} + 3 = 10", 100).move_to([0, 1.0, 0])
        self.say("□ + 3 = 10", "하나 더 해 볼까요? 어떤 수에 3을 더하면 10이 될까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"{g('7')} + 3 = 10", 80).move_to([0, -1.0, 0])
        self.say(f"{g('7')}", "7과 3을 더하면 10. 네모는 7이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
