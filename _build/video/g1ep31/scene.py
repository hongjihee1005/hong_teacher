"""「수학 원리 돋보기」 1학년 31화 — 짝수와 홀수 (1-2 1단원 100까지의 수 8차시, 화 코드 1-2-1-e)

신발 짝·둘씩 짝 짓기 → 남는 것이 없으면 짝수, 하나 남으면 홀수 → 2, 4, 6, 8, 10은 짝수 / 1, 3, 5, 7, 9는 홀수
→ 20까지에서 짝수·홀수 찾기(낱개의 수만 보면 돼요) / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, RoundedRectangle, SurroundingRectangle, Square, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, dot


def pairs(n, r=0.26, gap=0.75):
    """둘씩 짝 지은 구슬: 위아래 두 줄"""
    ds = VGroup(*[dot(BLUE if k % 2 == 0 else ORANGE, r) for k in range(n)])
    for k, d in enumerate(ds):
        d.move_to([(k // 2) * gap, 0.35 if k % 2 == 0 else -0.35, 0])
    return ds


class G1Ep31(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 31
    EP_TITLE = "짝수와 홀수"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.shoes()
        self.pair_up()
        self.lists()
        self.to20()
        self.practice()
        self.practice2()
        self.closing(f"둘씩 짝 지어 {b('남는 것이 없으면 짝수')}, {o('하나 남으면 홀수')}\n짝수 2, 4, 6, 8, 10 · 홀수 1, 3, 5, 7, 9",
                     next_preview="1학년 32화 · 세 수의 덧셈")
        self.wait(0.5)

    def shoes(self):
        self.section("둘씩 짝 짓기")
        ss = VGroup(*[RoundedRectangle(width=0.6, height=1.0, corner_radius=0.25, fill_color=[RED, RED, BLUE, BLUE, GREEN, GREEN][k], fill_opacity=1,
                                       stroke_color=INK, stroke_width=3) for k in range(6)])
        ss.arrange(RIGHT, buff=0.15)
        for k in range(1, 6, 2):
            ss[k].shift(LEFT * 0.05)
        for k in range(2, 6, 2):
            ss[k].shift(RIGHT * 0.25 * k)
        ss.move_to([0, 0.8, 0])
        self.say("신발은 둘씩 짝이 있어요", "신발은 왼쪽과 오른쪽 둘이 한 짝이에요. 신발 6짝을 둘씩 짝 지어 볼까요?")
        self.play(FadeIn(ss, lag_ratio=0.1), run_time=0.8)
        boxes = VGroup(*[SurroundingRectangle(VGroup(ss[k], ss[k + 1]), color=GREEN, buff=0.1) for k in (0, 2, 4)])
        t = M(f"6은 둘씩 짝 지어 {b('남는 것이 없어요')}", 54).move_to([0, -1.6, 0])
        self.say("남는 것이 없어요", "6짝은 둘씩 세 켤레가 되고 남는 것이 없어요.")
        self.play(Create(boxes), FadeIn(t), run_time=0.8)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def pair_up(self):
        self.section("짝수와 홀수")
        a = pairs(8).move_to([-3.0, 0.9, 0])
        c = pairs(7).move_to([3.0, 0.9, 0])
        la = T("8", 80, BLUE).next_to(a, DOWN, buff=0.4)
        lc = T("7", 80, ORANGE).next_to(c, DOWN, buff=0.4)
        self.say("8개와 7개를 둘씩 짝 지어요", "구슬 8개와 7개를 둘씩 짝 지어 볼까요?")
        self.play(FadeIn(a, lag_ratio=0.08), FadeIn(c, lag_ratio=0.08), FadeIn(la), FadeIn(lc), run_time=1.0)
        extra = SurroundingRectangle(c[6], color=RED, buff=0.1)
        t1 = M(f"8: 남는 것 없음 → {b('짝수')}", 44).move_to([-3.3, -1.6, 0])
        t2 = M(f"7: 하나 남음 → {o('홀수')}", 44).move_to([3.3, -1.6, 0])
        self.say(f"{b('짝수')}와 {o('홀수')}", "8은 둘씩 짝 지어 남는 것이 없어요. 이런 수를 짝수라고 해요. 7은 하나가 남아요. 이런 수를 홀수라고 해요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(Create(extra), FadeIn(t2), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def lists(self):
        self.section("1부터 10까지")
        cells = VGroup()
        for v in range(1, 11):
            sq = Square(1.0, fill_color=BLUE if v % 2 == 0 else ORANGE, fill_opacity=0.25, stroke_color=INK, stroke_width=3)
            cells.add(VGroup(sq, T(str(v), 56, INK).move_to(sq)))
        cells.arrange(RIGHT, buff=0.12).move_to([0, 1.2, 0])
        self.say("1부터 10까지", "1부터 10까지 수를 짝수와 홀수로 나누어 볼까요?")
        self.play(FadeIn(cells, lag_ratio=0.1), run_time=1.0)
        t1 = M(f"짝수: {b('2, 4, 6, 8, 10')}", 56).move_to([0, -0.3, 0])
        t2 = M(f"홀수: {o('1, 3, 5, 7, 9')}", 56).move_to([0, -1.2, 0])
        self.say("짝수와 홀수가 번갈아 나와요", "2, 4, 6, 8, 10은 짝수, 1, 3, 5, 7, 9는 홀수예요. 짝수와 홀수가 하나씩 번갈아 나와요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def to20(self):
        self.section("20까지에서 찾기")
        cells = VGroup()
        for v in range(11, 21):
            sq = Square(1.0, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=3)
            cells.add(VGroup(sq, T(str(v), 50, INK).move_to(sq)))
        cells.arrange(RIGHT, buff=0.12).move_to([0, 1.2, 0])
        self.say("11부터 20까지", "11부터 20까지는 어떨까요?")
        self.play(FadeIn(cells, lag_ratio=0.1), run_time=0.8)
        self.play(*[cells[k][0].animate.set_fill(BLUE if (11 + k) % 2 == 0 else ORANGE, opacity=0.25) for k in range(10)], run_time=0.8)
        t = M(f"낱개의 수(뒤의 수)가 {b('짝수')}이면 짝수, {o('홀수')}이면 홀수", 50).move_to([0, -0.6, 0])
        self.say("뒤의 수만 보면 돼요", "12, 14, 16, 18, 20은 짝수, 11, 13, 15, 17, 19는 홀수예요. 뒤의 수가 짝수인지 홀수인지만 보면 알 수 있어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        ds = pairs(9).move_to([0, 1.2, 0])
        q = M(f"구슬 9개는 짝수일까요, 홀수일까요?", 58).move_to([0, -0.5, 0])
        self.say("9는 짝수? 홀수?", "해 볼까요? 구슬 9개를 둘씩 짝 지었어요. 9는 짝수일까요, 홀수일까요?")
        self.play(FadeIn(ds, lag_ratio=0.08), FadeIn(q), run_time=0.8)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"하나가 남아요 → {o('홀수')}", 64).move_to([0, -1.7, 0])
        self.say(f"{o('홀수')}", "둘씩 짝 지으면 하나가 남아요. 9는 홀수예요.")
        self.play(FadeIn(a), Indicate(ds[8], color=RED), run_time=0.6)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"13, 16, 18, 19 중에서 {b('짝수')}를 모두 찾아요", 60).move_to([0, 1.0, 0])
        self.say("짝수를 모두 찾아요", "하나 더 해 볼까요? 13, 16, 18, 19 가운데 짝수를 모두 찾아보세요.")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"뒤의 수 6, 8은 짝수 → {g('16, 18')}", 62).move_to([0, -1.0, 0])
        self.say(f"{g('16, 18')}", "뒤의 수를 보면 3, 6, 8, 9. 6과 8이 짝수이니 16과 18이 짝수예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
