"""「수학 원리 돋보기」 1학년 11화 — 덧셈은 언제 할까? (1-1 3단원 덧셈과 뺄셈 5차시, 화 코드 1-1-3-c)

늘어나는 상황(첨가: 버스에 3명 + 2명 더 탐) · 합치는 상황(합병: 빨간 꽃 3, 노란 꽃 2) → 둘 다 덧셈
→ 덧셈식 3 + 2 = 5 쓰기 → 읽기 두 가지('3 더하기 2는 5와 같습니다', '3과 2의 합은 5입니다') / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Circle, Create, FadeIn, FadeOut, Indicate, LaggedStart, Line, Rectangle, RoundedRectangle,
                   SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, dot, dots, kid


def bus():
    body = RoundedRectangle(width=6.2, height=2.0, corner_radius=0.35, fill_color=YELLOW, fill_opacity=1, stroke_color=INK, stroke_width=5)
    wins = VGroup(*[Rectangle(width=0.9, height=0.7, fill_color="#DDF1FF", fill_opacity=1, stroke_color=INK, stroke_width=3) for _ in range(5)]).arrange(RIGHT, buff=0.22).move_to(body.get_center() + UP * 0.35)
    w1 = Circle(radius=0.32, fill_color=INK, fill_opacity=1).move_to(body.get_corner(DOWN + LEFT) + RIGHT * 1.2)
    w2 = Circle(radius=0.32, fill_color=INK, fill_opacity=1).move_to(body.get_corner(DOWN + RIGHT) + LEFT * 1.2)
    return VGroup(body, wins, w1, w2)


def flower(c):
    petals = VGroup(*[Circle(radius=0.16, fill_color=c, fill_opacity=1, stroke_color=INK, stroke_width=2).move_to([0.2 * x, 0.2 * y, 0])
                      for x, y in [(1, 0), (-1, 0), (0, 1), (0, -1)]])
    mid = Circle(radius=0.12, fill_color=YELLOW, fill_opacity=1, stroke_color=INK, stroke_width=2)
    stem = Line([0, -0.25, 0], [0, -0.9, 0], color=GREEN, stroke_width=6)
    return VGroup(stem, petals, mid)


class G1Ep11(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 11
    EP_TITLE = "덧셈은 언제 할까?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.add_on()
        self.put_together()
        self.equation()
        self.read()
        self.practice()
        self.practice2()
        self.closing(f"{b('더 늘어날 때')}와 {b('합칠 때')} 덧셈을 해요\n3 + 2 = 5 → 3 더하기 2는 5와 같습니다 · 3과 2의 합은 5",
                     next_preview="1학년 12화 · 덧셈을 여러 방법으로")
        self.wait(0.5)

    def add_on(self):
        self.section("늘어날 때")
        bs = bus().move_to([0, 1.0, 0])
        heads = VGroup(*[Circle(radius=0.2, fill_color="#FFE2C4", fill_opacity=1, stroke_color=INK, stroke_width=2).move_to(bs[1][k]) for k in range(5)])
        self.say("버스에 3명이 타고 있어요", "버스에 3명이 타고 있어요.")
        self.play(FadeIn(bs), FadeIn(VGroup(*heads[:3])), run_time=0.8)
        self.say("2명이 더 탔어요", "다음 정류장에서 2명이 더 탔어요. 버스에 탄 사람은 몇 명이 되었을까요?")
        self.play(LaggedStart(*[FadeIn(h, shift=UP * 0.5) for h in heads[3:]], lag_ratio=0.4), run_time=0.9)
        t = M(f"3명에서 2명이 {b('늘어나')} → {b('5명')}", 56).move_to([0, -1.5, 0])
        self.say(f"늘어나면 {b('5명')}", "3명에서 2명이 늘어나 5명이 되었어요. 원래 있던 것에 더 늘어날 때 덧셈을 해요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def put_together(self):
        self.section("합칠 때")
        f1 = VGroup(*[flower(RED) for _ in range(3)]).arrange(RIGHT, buff=0.5).move_to([-3.0, 1.0, 0])
        f2 = VGroup(*[flower(YELLOW) for _ in range(2)]).arrange(RIGHT, buff=0.5).move_to([2.8, 1.0, 0])
        self.say("빨간 꽃 3송이, 노란 꽃 2송이", "꽃밭에 빨간 꽃 3송이와 노란 꽃 2송이가 피었어요.")
        self.play(FadeIn(f1, lag_ratio=0.2), FadeIn(f2, lag_ratio=0.2), run_time=0.8)
        box = SurroundingRectangle(VGroup(f1, f2), color=BLUE, buff=0.3)
        t = M(f"두 묶음을 {b('합치면')} → 꽃은 모두 {b('5송이')}", 54).move_to([0, -1.5, 0])
        self.say(f"합치면 {b('5송이')}", "빨간 꽃과 노란 꽃을 합하면 모두 5송이예요. 두 묶음을 합칠 때도 덧셈을 해요.")
        self.play(Create(box), FadeIn(t), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def equation(self):
        self.section("덧셈식 쓰기")
        d1 = dots(3, RED, cols=3, step=0.6, r=0.26).move_to([-3.4, 1.4, 0])
        d2 = dots(2, ORANGE, cols=2, step=0.6, r=0.26).move_to([-0.6, 1.4, 0])
        self.play(FadeIn(d1), FadeIn(d2), run_time=0.6)
        parts = VGroup(T("3", 120, RED), T("+", 110, INK), T("2", 120, ORANGE), T("=", 110, INK), T("5", 120, BLUE)).arrange(RIGHT, buff=0.45).move_to([0, -0.4, 0])
        self.say(f"3 {b('+')} 2 {b('=')} 5", "이것을 식으로 써 볼까요? 3에 2를 더하면 5. 3 더하기 2는 5라고 써요.")
        for p in parts:
            self.play(Write(p), run_time=0.45)
        labs = VGroup(T("더하기", 34, SOFT).next_to(parts[1], DOWN, buff=0.25), T("같아요", 34, SOFT).next_to(parts[3], DOWN, buff=0.25))
        self.say(f"{b('+')}는 더하기, {b('=')}는 같다", "+는 더하기를 나타내는 기호이고, =는 양쪽이 같다는 기호예요.")
        self.play(FadeIn(labs), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def read(self):
        self.section("덧셈식 읽기")
        eq = T("3 + 2 = 5", 120, INK).move_to([0, 1.3, 0])
        r1 = M(f"3 {b('더하기')} 2는 5와 {b('같습니다')}", 60).move_to([0, -0.2, 0])
        r2 = M(f"3과 2의 {g('합')}은 5입니다", 60).move_to([0, -1.3, 0])
        self.say("덧셈식은 두 가지로 읽어요", "덧셈식은 두 가지로 읽을 수 있어요.")
        self.play(FadeIn(eq), run_time=0.5)
        self.say(f"3 더하기 2는 5와 같습니다", "3 더하기 2는 5와 같습니다.")
        self.play(FadeIn(r1), run_time=0.5)
        self.say(f"3과 2의 {g('합')}은 5", "또는, 3과 2의 합은 5입니다. 더해서 나온 수를 합이라고 해요.")
        self.play(FadeIn(r2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        ds = VGroup(dots(4, BLUE, cols=4, step=0.6, r=0.26), dots(3, GREEN, cols=3, step=0.6, r=0.26)).arrange(RIGHT, buff=1.0).move_to([0, 1.5, 0])
        q = M(f"파란 공 4개와 초록 공 3개. 덧셈식으로 나타내면?", 52).move_to([0, 0.0, 0])
        self.say("덧셈식으로 나타내면?", "해 볼까요? 파란 공 4개와 초록 공 3개가 있어요. 모두 몇 개인지 덧셈식으로 나타내 보세요.")
        self.play(FadeIn(ds), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"4 + 3 = {g('7')}", 90).move_to([0, -1.5, 0])
        self.say(f"4 + 3 = {g('7')}", "4 더하기 3은 7과 같습니다. 공은 모두 7개예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = T("2 + 6 = 8", 120, INK).move_to([0, 1.2, 0])
        q2 = M("이 덧셈식을 두 가지로 읽어 보세요", 54).move_to([0, -0.2, 0])
        self.say("두 가지로 읽어 보세요", "하나 더 해 볼까요? 2 더하기 6은 8. 이 덧셈식을 두 가지로 읽어 보세요.")
        self.play(FadeIn(q), FadeIn(q2), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"2 {b('더하기')} 6은 8과 같습니다\n2와 6의 {g('합')}은 8입니다", 54).move_to([0, -1.6, 0])
        self.say("더하기·합", "2 더하기 6은 8과 같습니다. 2와 6의 합은 8입니다.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
