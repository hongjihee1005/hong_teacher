"""「수학 원리 돋보기」 2학년 3화 — 세 자리 수와 자릿값 (2-1 1단원 세 자리 수 4~5차시, 화 코드 2-1-1-c)

100이 2개, 10이 4개, 1이 3개 → 243(이백사십삼) → 자리마다 숫자가 나타내는 값(200, 40, 3)
→ 같은 숫자도 자리에 따라 값이 달라요(333) → 243 = 200 + 40 + 3 → 세 자리 수 만들기 놀이 / 해 볼까요 2문제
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


def place_table(digits, size=90):
    heads = ["백의 자리", "십의 자리", "일의 자리"]
    cols = [GREEN, BLUE, ORANGE]
    g_ = VGroup()
    for k in range(3):
        box = Rectangle(width=2.4, height=1.5, stroke_color=INK, stroke_width=3)
        hd = Rectangle(width=2.4, height=0.6, fill_color=cols[k], fill_opacity=0.25, stroke_color=INK, stroke_width=3).next_to(box, UP, buff=0)
        g_.add(VGroup(hd, T(heads[k], 34, INK).move_to(hd), box, T(str(digits[k]), size, cols[k]).move_to(box)))
    return g_.arrange(RIGHT, buff=0)


class G2Ep03(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 3
    EP_TITLE = "세 자리 수와 자릿값"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.model()
        self.places()
        self.same_digit()
        self.expand()
        self.game()
        self.qa("해 볼까요?", f"100이 4개, 10이 6개, 1이 8개인 수는?", "어떤 수일까요?",
                "해 볼까요? 100이 4개, 10이 6개, 1이 8개인 수를 쓰고 읽어 보세요.",
                f"{g('468')} (사백육십팔)", f"{g('468')}", "400과 60과 8, 468이에요. 사백육십팔이라고 읽어요.", qsize=58)
        self.qa("해 볼까요? 2", f"529에서 {o('2')}는 얼마를 나타낼까요?", "2는 얼마를 나타낼까요?",
                "하나 더 해 볼까요? 529에서 숫자 2는 얼마를 나타낼까요?",
                f"십의 자리 숫자 → {g('20')}", f"{g('20')}", "2는 십의 자리 숫자라서 20을 나타내요. 529는 500과 20과 9예요.",
                qsize=62, last=True)
        self.closing(f"세 자리 수는 {g('백의 자리')} · {b('십의 자리')} · {o('일의 자리')}로 되어 있어요\n같은 숫자라도 자리에 따라 나타내는 값이 달라요",
                     next_preview="2학년 4화 · 뛰어 세기와 수의 순서")
        self.wait(0.5)

    def model(self):
        self.section("100이 2개, 10이 4개, 1이 3개")
        bl = blocks(2, 4, 3, 1.4).move_to([0, 1.1, 0])
        self.say("수 모형으로", "백 모형 2개, 십 모형 4개, 일 모형 3개가 있어요. 모두 얼마일까요?")
        self.play(FadeIn(bl[0]), run_time=0.5)
        self.play(FadeIn(bl[1]), run_time=0.5)
        self.play(FadeIn(bl[2]), run_time=0.5)
        t = M(f"{g('200')}과 {b('40')}과 {o('3')} → 243", 60).move_to([0, -0.9, 0])
        t2 = M("이백사십삼", 60, ).move_to([0, -1.8, 0])
        self.say("243, 이백사십삼", "100이 2개면 200, 10이 4개면 40, 1이 3개면 3. 모두 243이에요. 이백사십삼이라고 읽어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def places(self):
        self.section("자리마다 나타내는 값")
        tb = place_table([2, 4, 3]).move_to([0, 1.0, 0])
        self.say("자리 이름", "243을 자리마다 나누어 볼까요? 2는 백의 자리, 4는 십의 자리, 3은 일의 자리 숫자예요.")
        self.play(FadeIn(tb, lag_ratio=0.2), run_time=1.0)
        vals = VGroup(T("200", 54, GREEN), T("40", 54, BLUE), T("3", 54, ORANGE))
        for k in range(3):
            vals[k].next_to(tb[k], DOWN, buff=0.35)
        self.say("200 · 40 · 3", "백의 자리 숫자 2는 200을, 십의 자리 숫자 4는 40을, 일의 자리 숫자 3은 3을 나타내요.")
        self.play(LaggedStart(*[FadeIn(v, shift=DOWN * 0.2) for v in vals], lag_ratio=0.4), run_time=1.2)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def same_digit(self):
        self.section("같은 숫자, 다른 값")
        n = VGroup(T("3", 150, GREEN), T("3", 150, BLUE), T("3", 150, ORANGE)).arrange(RIGHT, buff=0.15).move_to([0, 1.2, 0])
        self.say("333", "333을 볼까요? 숫자 3이 세 번 있어요. 세 3은 모두 같은 값일까요?")
        self.play(FadeIn(n), run_time=0.6)
        labs = VGroup(T("300", 52, GREEN), T("30", 52, BLUE), T("3", 52, ORANGE))
        for k in range(3):
            labs[k].next_to(n[k], DOWN, buff=0.3)
        self.play(LaggedStart(*[FadeIn(l_) for l_ in labs], lag_ratio=0.4), run_time=1.2)
        t = M(f"자리가 다르면 {o('나타내는 값')}이 달라요", 54).move_to([0, -1.5, 0])
        self.say("자리에 따라 달라요", "아니에요. 백의 자리 3은 300, 십의 자리 3은 30, 일의 자리 3은 3을 나타내요. 같은 숫자도 자리에 따라 값이 달라요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def expand(self):
        self.section("몇백 + 몇십 + 몇")
        t1 = M(f"243 = {g('200')} + {b('40')} + {o('3')}", 76).move_to([0, 1.0, 0])
        t2 = M(f"605 = {g('600')} + {o('5')}", 76).move_to([0, -0.4, 0])
        self.say("더하기로 나타내기", "세 자리 수는 몇백, 몇십, 몇을 더한 식으로 나타낼 수 있어요. 243은 200 더하기 40 더하기 3이에요.")
        self.play(FadeIn(t1), run_time=0.6)
        self.wait(0.6)
        self.say("0이 있으면?", "605처럼 십의 자리가 0이면 그 자리는 나타내는 값이 없어요. 605는 600 더하기 5, 육백오라고 읽어요.")
        self.play(FadeIn(t2), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def game(self):
        self.section("세 자리 수 만들기 놀이")
        cards = VGroup(*[VGroup(RoundedRectangle(width=1.2, height=1.6, corner_radius=0.12, fill_color="#FFFFFF", fill_opacity=1,
                                                 stroke_color=INK, stroke_width=3), T(str(d), 80, INK)) for d in (5, 1, 8)])
        for c in cards:
            c[1].move_to(c[0])
        cards.arrange(RIGHT, buff=0.4).move_to([0, 1.2, 0])
        self.say("숫자 카드 5, 1, 8", "숫자 카드 5, 1, 8을 한 번씩 써서 세 자리 수를 만들어 볼까요?")
        self.play(FadeIn(cards, lag_ratio=0.2), run_time=0.8)
        t = M(f"가장 큰 수: {g('851')} · 가장 작은 수: {b('158')}", 56).move_to([0, -0.7, 0])
        self.say("가장 큰 수, 가장 작은 수", "가장 큰 수를 만들려면 큰 숫자를 백의 자리에 놓아요. 851이에요. 가장 작은 수는 작은 숫자부터 놓아 158이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)
