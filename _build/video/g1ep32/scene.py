"""「수학 원리 돋보기」 1학년 32화 — 세 수의 덧셈 (1-2 2단원 덧셈과 뺄셈(1) 2차시, 화 코드 1-2-2-a)

바구니에 귤 2개, 3개, 4개를 차례로 담기 → 2 + 3 + 4 = 9 (앞의 두 수부터 차례로)
→ 계산 과정 쓰기(2 + 3 = 5, 5 + 4 = 9) → 알게 된 점 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Arrow, Brace, Create, FadeIn, FadeOut, Indicate, LaggedStart, RoundedRectangle, SurroundingRectangle,
                   VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, dot, dots


def basket(w=6.4, h=1.6):
    return RoundedRectangle(width=w, height=h, corner_radius=0.35, fill_color="#F3D9A8", fill_opacity=1, stroke_color=INK, stroke_width=5)


class G1Ep32(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 32
    EP_TITLE = "세 수의 덧셈"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.story()
        self.steps()
        self.write()
        self.another()
        self.practice()
        self.practice2()
        self.closing(f"세 수의 덧셈은 {b('앞의 두 수')}를 먼저 더하고\n그 합에 {o('나머지 수')}를 더해요",
                     next_preview="1학년 33화 · 세 수의 뺄셈")
        self.wait(0.5)

    def story(self):
        self.section("귤을 세 번 담아요")
        bk = basket().move_to([0, 0.6, 0])
        self.say("바구니에 귤을 담아요", "바구니에 귤을 담아요. 엄마가 2개, 아빠가 3개, 내가 4개를 담았어요. 귤은 모두 몇 개일까요?")
        self.play(FadeIn(bk), run_time=0.5)
        groups = [dots(2, ORANGE, cols=2, step=0.55, r=0.22), dots(3, ORANGE, cols=3, step=0.55, r=0.22), dots(4, ORANGE, cols=4, step=0.55, r=0.22)]
        xs = [-2.2, -0.1, 2.0]
        labs = ["엄마 2개", "아빠 3개", "나 4개"]
        for k, (gr, x) in enumerate(zip(groups, xs)):
            gr.move_to([x, 0.6, 0])
            lab = T(labs[k], 36, INK).move_to([x, 1.9, 0])
            self.play(FadeIn(gr, shift=DOWN * 0.5), FadeIn(lab), run_time=0.6)
        eq = M(f"2 + 3 + 4 = {o('?')}", 90).move_to([0, -1.4, 0])
        self.say("2 + 3 + 4", "이것을 식으로 쓰면 2 더하기 3 더하기 4예요. 세 수를 더하는 식이에요.")
        self.play(Write(eq), run_time=0.8)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def steps(self):
        self.section("앞에서부터 차례로")
        eq = VGroup(T("2", 100, BLUE), T("+", 90, INK), T("3", 100, BLUE), T("+", 90, INK), T("4", 100, ORANGE), T("=", 90, INK), T("?", 100, GREEN)).arrange(RIGHT, buff=0.35).move_to([0, 1.5, 0])
        self.play(FadeIn(eq), run_time=0.5)
        br = Brace(VGroup(eq[0], eq[2]), DOWN, color=BLUE)
        five = T("5", 80, BLUE).next_to(br, DOWN, buff=0.15)
        self.say(f"먼저 2 + 3 = {b('5')}", "앞에서부터 차례로 더해요. 먼저 앞의 두 수 2와 3을 더하면 5.")
        self.play(Create(br), FadeIn(five), run_time=0.7)
        nxt = VGroup(T("5", 100, BLUE), T("+", 90, INK), T("4", 100, ORANGE), T("=", 90, INK), T("9", 100, GREEN)).arrange(RIGHT, buff=0.35).move_to([0, -1.1, 0])
        self.say(f"그다음 5 + 4 = {g('9')}", "그다음 5에 나머지 수 4를 더하면 9. 귤은 모두 9개예요.")
        self.play(FadeIn(nxt), run_time=0.7)
        self.play(eq[6].animate.become(T("9", 100, GREEN).move_to(eq[6])), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def write(self):
        self.section("계산 과정 쓰기")
        lines = VGroup(M(f"2 + 3 + 4", 70), M(f"= {b('5')} + 4", 70), M(f"= {g('9')}", 70)).arrange(DOWN, buff=0.35, aligned_edge=LEFT).move_to([-1.8, 0.4, 0])
        note = M(f"앞의 두 수의 합을\n먼저 써 두면\n틀리지 않아요", 46).move_to([3.6, 0.4, 0])
        self.say("과정을 써 보아요", "계산 과정을 이렇게 써 볼 수 있어요. 2 더하기 3 더하기 4는, 5 더하기 4, 그래서 9.")
        self.play(LaggedStart(*[FadeIn(l, shift=RIGHT * 0.2) for l in lines], lag_ratio=0.5), run_time=1.6)
        self.play(FadeIn(note), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def another(self):
        self.section("다른 세 수")
        lines = VGroup(M(f"1 + 5 + 2", 70), M(f"= {b('6')} + 2", 70), M(f"= {g('8')}", 70)).arrange(DOWN, buff=0.35, aligned_edge=LEFT).move_to([0, 0.4, 0])
        self.say("1 + 5 + 2", "하나 더 볼까요? 1 더하기 5 더하기 2. 1과 5를 먼저 더하면 6, 6에 2를 더하면 8이에요.")
        self.play(LaggedStart(*[FadeIn(l, shift=RIGHT * 0.2) for l in lines], lag_ratio=0.5), run_time=1.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = T("3 + 2 + 4 = ?", 100, INK).move_to([0, 1.0, 0])
        self.say("3 + 2 + 4는?", "해 볼까요? 3 더하기 2 더하기 4는 얼마일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"3 + 2 = {b('5')}, 5 + 4 = {g('9')}", 66).move_to([0, -1.0, 0])
        self.say(f"{g('9')}", "3과 2를 먼저 더하면 5, 5에 4를 더하면 9예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"새가 1마리, 3마리, 2마리 날아왔어요.\n모두 몇 마리일까요?", 60).move_to([0, 1.0, 0])
        self.say("새는 모두 몇 마리?", "하나 더 해 볼까요? 나무에 새가 1마리, 3마리, 2마리 차례로 날아왔어요. 모두 몇 마리일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"1 + 3 + 2 = {b('4')} + 2 = {g('6')}", 66).move_to([0, -1.2, 0])
        self.say(f"{g('6')}마리", "1 더하기 3 더하기 2. 1과 3을 먼저 더하면 4, 4에 2를 더하면 6. 모두 6마리예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
