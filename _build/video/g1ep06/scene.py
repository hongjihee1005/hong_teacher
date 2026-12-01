"""「수학 원리 돋보기」 1학년 6화 — 어느 수가 더 클까? (1-1 1단원 9까지의 수 10차시, 화 코드 1-1-1-f)

모둠별 고리 던지기(고리 수 비교) → 하나씩 짝 짓기, 남는 쪽이 더 많음 → '6은 4보다 큽니다 / 4는 6보다 작습니다'
→ 수의 순서로 비교(뒤에 오는 수가 더 큼) → 색판 뒤집기 놀이 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Circle, Create, FadeIn, FadeOut, Indicate, LaggedStart, Line, Rotate, Square, SurroundingRectangle,
                   VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE


def ring(c):
    return Circle(radius=0.32, stroke_color=c, stroke_width=12)


class G1Ep06(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 6
    EP_TITLE = "어느 수가 더 클까?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.rings()
        self.say_it()
        self.order()
        self.flip()
        self.practice()
        self.practice2()
        self.closing(f"하나씩 짝 지어 {b('남는 쪽')}이 더 큰 수\n수의 순서에서 {o('뒤에 오는 수')}가 더 커요",
                     next_preview="1학년 7화 · 상자·둥근기둥·공 모양")
        self.wait(0.5)

    def rings(self):
        self.section("고리 던지기")
        a = VGroup(*[ring(BLUE) for _ in range(6)]).arrange(RIGHT, buff=0.35).move_to([0.8, 1.2, 0])
        bb = VGroup(*[ring(ORANGE) for _ in range(4)]).arrange(RIGHT, buff=0.35)
        bb.align_to(a, LEFT).set_y(-0.4)
        la = T("파랑 모둠", 44, BLUE).next_to(a, LEFT, buff=0.6)
        lb = T("주황 모둠", 44, ORANGE).next_to(bb, LEFT, buff=0.6).align_to(la, LEFT)
        self.say("고리를 더 많이 넣은 모둠은?", "모둠별로 고리 던지기를 했어요. 파랑 모둠은 6개, 주황 모둠은 4개를 넣었어요. 어느 모둠이 더 많이 넣었을까요?")
        self.play(FadeIn(la), LaggedStart(*[FadeIn(r) for r in a], lag_ratio=0.1), run_time=1.0)
        self.play(FadeIn(lb), LaggedStart(*[FadeIn(r) for r in bb], lag_ratio=0.1), run_time=0.9)
        lines = VGroup(*[Line(a[k].get_bottom(), bb[k].get_top(), color=SOFT, stroke_width=4) for k in range(4)])
        self.say("하나씩 짝 지어 봐요", "하나씩 짝을 지어 볼까요? 파랑 고리와 주황 고리를 하나씩 이어요.")
        self.play(LaggedStart(*[Create(l) for l in lines], lag_ratio=0.2), run_time=1.2)
        extra = SurroundingRectangle(VGroup(a[4], a[5]), color=GREEN, buff=0.12)
        t = M(f"파랑이 {g('2개')} 남아요 → 파랑 모둠이 더 많아요", 50).move_to([0, -2.0, 0])
        self.say(f"남는 쪽이 {b('더 많아요')}", "짝을 짓고 나니 파랑 고리 2개가 남아요. 남는 쪽이 더 많아요. 파랑 모둠이 더 많이 넣었어요.")
        self.play(Create(extra), FadeIn(t), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def say_it(self):
        self.section("크다, 작다")
        n6 = T("6", 160, BLUE).move_to([-3.6, 0.6, 0])
        n4 = T("4", 160, ORANGE).move_to([3.6, 0.6, 0])
        t1 = M(f"{b('6')}은 {o('4')}보다 {b('큽니다')}", 60).move_to([0, -1.1, 0])
        t2 = M(f"{o('4')}는 {b('6')}보다 {o('작습니다')}", 60).move_to([0, -2.0, 0])
        self.say("수로 말해 볼까요?", "고리 6개와 4개를 수로 비교해 말해 볼까요?")
        self.play(FadeIn(n6), FadeIn(n4), run_time=0.6)
        self.say(f"6은 4보다 크다, 4는 6보다 작다", "6은 4보다 큽니다. 4는 6보다 작습니다. 같은 두 수를 두 가지로 말할 수 있어요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def order(self):
        self.section("수의 순서로 비교")
        nums = VGroup(*[T(str(k), 80, INK) for k in range(0, 10)]).arrange(RIGHT, buff=0.55).move_to([0, 0.7, 0])
        arrow = M(f"작은 수 ────────▶ 큰 수", 40).next_to(nums, DOWN, buff=0.45)
        self.say("수의 순서에서 뒤에 오는 수가 커요", "0부터 9까지 순서대로 놓으면, 뒤로 갈수록 수가 커져요.")
        self.play(FadeIn(nums, lag_ratio=0.08), run_time=1.0)
        self.play(FadeIn(arrow), run_time=0.5)
        b3 = SurroundingRectangle(nums[3], color=ORANGE, buff=0.12)
        b8 = SurroundingRectangle(nums[8], color=BLUE, buff=0.12)
        t = M(f"8은 3보다 뒤에 있으니 {b('8이 더 커요')}", 52).move_to([0, -1.9, 0])
        self.say(f"8이 3보다 커요", "3과 8을 비교해 볼까요? 8이 3보다 뒤에 있으니까 8이 더 커요. 8은 3보다 큽니다.")
        self.play(Create(b3), Create(b8), FadeIn(t), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def flip(self):
        self.section("색판 뒤집기 놀이")
        tiles = VGroup(*[Square(0.85, fill_color=BLUE, fill_opacity=1, stroke_color=INK, stroke_width=3) for _ in range(9)]).arrange_in_grid(rows=3, buff=0.15).move_to([-2.6, 0.3, 0])
        self.say("빨강과 파랑, 어느 색이 더 많을까요?", "색판 뒤집기 놀이를 했어요. 한쪽은 파랑, 뒤집으면 빨강이에요. 놀이가 끝났을 때 어느 색이 더 많을까요?")
        self.play(FadeIn(tiles, lag_ratio=0.05), run_time=0.8)
        for k in (0, 2, 4, 5, 7):
            self.play(tiles[k].animate.set_fill(RED), run_time=0.25)
        cnt = M(f"빨강 {o('5')}장 · 파랑 {b('4')}장", 56).move_to([3.0, 0.9, 0])
        res = M(f"5는 4보다 크니까\n{o('빨강')}이 더 많아요", 52).move_to([3.0, -0.6, 0])
        self.say(f"빨강 5장, 파랑 4장 → {o('빨강')}", "세어 보니 빨강 5장, 파랑 4장이에요. 5는 4보다 크니까 빨강이 더 많아요.")
        self.play(FadeIn(cnt), run_time=0.5)
        self.play(FadeIn(res), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = M(f"{b('7')}과 {o('9')} 중에서 더 큰 수는?", 72).move_to([0, 1.0, 0])
        self.say("7과 9 중에서 더 큰 수는?", "해 볼까요? 7과 9 가운데 더 큰 수는 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"9는 7보다 뒤에 와요 → {g('9')}가 더 커요", 58).move_to([0, -1.0, 0])
        self.say(f"{g('9')}", "수의 순서에서 9가 7보다 뒤에 오니까 9가 더 커요. 9는 7보다 큽니다.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"2, 5, 0 중에서 {o('가장 작은 수')}는?", 72).move_to([0, 1.0, 0])
        self.say("2, 5, 0 중에서 가장 작은 수는?", "하나 더 해 볼까요? 2, 5, 0 가운데 가장 작은 수는 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"0 → 2 → 5 차례 → 가장 작은 수 {g('0')}", 58).move_to([0, -1.0, 0])
        self.say(f"{g('0')}", "작은 수부터 놓으면 0, 2, 5. 가장 작은 수는 아무것도 없다는 뜻의 0이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
