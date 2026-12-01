"""「수학 원리 돋보기」 2학년 15화 — 덧셈식을 뺄셈식으로 (2-1 3단원 덧셈과 뺄셈 11차시, 화 코드 2-1-3-g)

연결 모형 3개와 5개 → 3 + 5 = 8 ↔ 8 − 5 = 3, 8 − 3 = 5 → 두 자리 수(25 + 17 = 42)
→ 뺄셈식을 덧셈식으로(15 − 6 = 9 → 9 + 6 = 15, 6 + 9 = 15) → 세 수로 만드는 식 가족 / 해 볼까요 2문제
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
                    tens_ones, unit1)


class G2Ep15(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 15
    EP_TITLE = "덧셈식을 뺄셈식으로"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.blocks_()
        self.two_digit()
        self.sub_to_add()
        self.qa("해 볼까요?", "38 + 14 = 52\n뺄셈식 2개로 나타내 보세요", "뺄셈식 2개",
                "해 볼까요? 38 더하기 14는 52. 이 덧셈식을 뺄셈식 2개로 나타내 보세요.",
                f"52 − 14 = {g('38')} · 52 − 38 = {g('14')}", "뺄셈식 2개", "전체 52에서 한 부분을 빼면 다른 부분이 나와요. 52 빼기 14는 38, 52 빼기 38은 14예요.",
                qsize=66, asize=58)
        self.qa("해 볼까요? 2", "61 − 25 = 36\n덧셈식 2개로 나타내 보세요", "덧셈식 2개",
                "하나 더 해 볼까요? 61 빼기 25는 36. 이 뺄셈식을 덧셈식 2개로 나타내 보세요.",
                f"36 + 25 = {g('61')} · 25 + 36 = {g('61')}", "덧셈식 2개", "두 부분 36과 25를 더하면 전체 61이에요. 36 더하기 25는 61, 25 더하기 36도 61이에요.",
                qsize=66, asize=58, last=True)
        self.closing(f"덧셈식 하나로 {o('뺄셈식 2개')}, 뺄셈식 하나로 {b('덧셈식 2개')}를 만들 수 있어요\n세 수가 한 가족이에요",
                     next_preview="2학년 16화 · 모르는 수는 □로")
        self.wait(0.5)

    def blocks_(self):
        self.section("연결 모형으로")
        a = cubes(3, BLUE, 0.6)
        c = cubes(5, ORANGE, 0.6)
        row = VGroup(a, c).arrange(RIGHT, buff=0).move_to([0, 1.6, 0])
        self.say("3개와 5개", "파란 연결 모형 3개와 주황 연결 모형 5개를 이었어요. 모두 8개예요.")
        self.play(FadeIn(row), run_time=0.6)
        t0 = M(f"{b('3')} + {o('5')} = 8", 70).move_to([0, 0.4, 0])
        self.play(FadeIn(t0), run_time=0.5)
        t1 = M(f"8 − {o('5')} = {b('3')}", 64).move_to([-2.6, -0.9, 0])
        t2 = M(f"8 − {b('3')} = {o('5')}", 64).move_to([2.6, -0.9, 0])
        self.say("주황 5개를 떼면?", "8개에서 주황 5개를 떼어 내면 파랑 3개가 남아요. 8 빼기 5는 3.")
        self.play(c.animate.set_opacity(0.25), FadeIn(t1), run_time=0.7)
        self.say("파랑 3개를 떼면?", "파랑 3개를 떼어 내면 주황 5개가 남아요. 8 빼기 3은 5. 덧셈식 하나로 뺄셈식 2개를 만들었어요.")
        self.play(c.animate.set_opacity(1), a.animate.set_opacity(0.25), FadeIn(t2), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def two_digit(self):
        self.section("두 자리 수에서도")
        bar_ = VGroup(Rectangle(width=4.2, height=0.7, fill_color=BLUE, fill_opacity=0.6, stroke_color=INK, stroke_width=3),
                      Rectangle(width=2.9, height=0.7, fill_color=ORANGE, fill_opacity=0.6, stroke_color=INK, stroke_width=3)).arrange(RIGHT, buff=0).move_to([0, 1.5, 0])
        lb = VGroup(T("25", 40, INK).move_to(bar_[0]), T("17", 40, INK).move_to(bar_[1]))
        from manim import Brace
        br = Brace(bar_, UP, buff=0.1)
        tot = T("42", 40, INK).next_to(br, UP, buff=0.1)
        self.say("부분과 전체", "25와 17을 더하면 42. 막대로 나타내면 두 부분이 25와 17, 전체가 42예요.")
        self.play(FadeIn(bar_), FadeIn(lb), FadeIn(br), FadeIn(tot), run_time=0.8)
        t = M(f"25 + 17 = 42 → 42 − 17 = {b('25')}, 42 − 25 = {o('17')}", 54).move_to([0, -0.4, 0])
        self.say("전체에서 부분을 빼면", "전체 42에서 한 부분을 빼면 다른 부분이 나와요. 42 빼기 17은 25, 42 빼기 25는 17이에요.")
        self.play(FadeIn(t), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def sub_to_add(self):
        self.section("뺄셈식을 덧셈식으로")
        t0 = M("15 − 6 = 9", 84).move_to([0, 1.5, 0])
        t1 = M(f"9 + 6 = {g('15')}", 66).move_to([-2.6, 0.1, 0])
        t2 = M(f"6 + 9 = {g('15')}", 66).move_to([2.6, 0.1, 0])
        self.say("뺄셈식도 덧셈식으로", "거꾸로 뺄셈식도 덧셈식으로 나타낼 수 있어요. 15 빼기 6은 9이니까, 9 더하기 6은 15, 6 더하기 9도 15예요.")
        self.play(FadeIn(t0), run_time=0.5)
        self.play(FadeIn(t1), FadeIn(t2), run_time=0.6)
        t3 = M(f"세 수 {b('6')} · {o('9')} · {g('15')}로 식 4개를 만들어요", 50).move_to([0, -1.3, 0])
        self.say("세 수의 가족", "6, 9, 15 세 수로 덧셈식 2개와 뺄셈식 2개를 만들 수 있어요. 한 가족 같아요.")
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
