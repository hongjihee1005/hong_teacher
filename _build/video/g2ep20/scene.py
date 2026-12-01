"""「수학 원리 돋보기」 2학년 20화 — 자로 길이 재기 (2-1 4단원 길이 재기 5차시, 화 코드 2-1-4-d)

자 살펴보기(눈금, 0, 1 cm) → 재는 방법(한쪽 끝을 0에 맞추고 다른 쪽 끝 눈금 읽기)
→ 0이 아닌 눈금에서 시작하면 1 cm가 몇 번인지 세기 → 자로 선 긋기 / 해 볼까요 2문제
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


class G2Ep20(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 20
    EP_TITLE = "자로 길이 재기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.look()
        self.measure()
        self.not_zero()
        self.draw()
        self.practice()
        self.practice2()
        self.closing(f"물건의 한쪽 끝을 자의 {b('0')}에 맞추고\n다른 쪽 끝의 {o('눈금')}을 읽어요",
                     next_preview="2학년 21화 · 눈금 사이에 있으면? '약'")
        self.wait(0.5)

    def look(self):
        self.section("자 살펴보기")
        r = ruler(10, 1.1, -5.5, 0.6, 30, 0.9)
        self.say("자의 눈금", "자를 자세히 볼까요? 0부터 숫자가 차례로 쓰여 있고, 큰 눈금 한 칸의 길이가 1 센티미터예요.")
        self.play(FadeIn(r), run_time=0.7)
        hl = Line([r.x(0), r.top + 0.15, 0], [r.x(1), r.top + 0.15, 0], color=RED, stroke_width=10)
        lab = T("1 cm", 40, RED).next_to(hl, UP, buff=0.1)
        self.play(Create(hl), FadeIn(lab), run_time=0.6)
        t = M("0에서 1까지, 1에서 2까지 … 모두 1 cm", 50).move_to([0, -1.2, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def measure(self):
        self.section("자로 재는 방법")
        r = ruler(10, 1.1, -5.5, -0.2, 30, 0.9)
        cr = bar(1.1 * 7, ORANGE, 0.45).move_to([0, 1.2, 0])
        self.play(FadeIn(r), FadeIn(cr), run_time=0.6)
        self.say("0에 맞추어요", "크레파스의 길이를 재 볼까요? 크레파스의 한쪽 끝을 자의 0 눈금에 맞추어요.")
        self.play(cr.animate.align_to([r.x(0), 0, 0], LEFT).set_y(r.top + 0.35), run_time=0.8)
        ln = Line([r.x(7), r.top + 0.7, 0], [r.x(7), r.top - 0.4, 0], color=GREEN, stroke_width=5)
        self.say("다른 쪽 끝의 눈금", "다른 쪽 끝이 가리키는 눈금을 읽어요. 7이에요.")
        self.play(Create(ln), r[2][7].animate.set_color(GREEN).scale(1.4), run_time=0.6)
        t = M(f"크레파스의 길이는 {g('7 cm')}", 58).move_to([0, -1.6, 0])
        self.say(f"{g('7 cm')}", "크레파스의 길이는 7 센티미터예요. 자를 쓰면 1 센티미터를 하나하나 세지 않아도 돼요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def not_zero(self):
        self.section("0에 맞추지 않았다면?")
        r = ruler(10, 1.1, -5.5, -0.2, 30, 0.9)
        cr = bar(1.1 * 5, BLUE, 0.45)
        cr.align_to([r.x(2), 0, 0], LEFT).set_y(r.top + 0.35)
        self.play(FadeIn(r), FadeIn(cr), run_time=0.6)
        self.say("2에서 7까지", "연필의 한쪽 끝이 2에, 다른 쪽 끝이 7에 있어요. 길이가 7 센티미터일까요?")
        self.wait(0.6)
        for k in range(5):
            seg = Line([r.x(2 + k), r.top + 0.75, 0], [r.x(3 + k), r.top + 0.75, 0], color=RED if k % 2 == 0 else ORANGE, stroke_width=10)
            self.play(Create(seg), FadeIn(T(str(k + 1), 30, RED).next_to(seg, UP, buff=0.08)), run_time=0.3)
        t = M(f"1 cm가 5번 → {g('5 cm')}  (7 − 2 = 5)", 56).move_to([0, -1.6, 0])
        self.say(f"{g('5 cm')}", "1 센티미터가 몇 번 들어가는지 세면 5번이에요. 연필의 길이는 5 센티미터예요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def draw(self):
        self.section("자로 선 긋기")
        r = ruler(10, 1.1, -5.5, -0.4, 30, 0.9)
        self.play(FadeIn(r), run_time=0.5)
        p0 = Circle(radius=0.09, fill_color=INK, fill_opacity=1, stroke_width=0).move_to([r.x(0), r.top + 0.25, 0])
        p1 = Circle(radius=0.09, fill_color=INK, fill_opacity=1, stroke_width=0).move_to([r.x(4), r.top + 0.25, 0])
        self.say("4 cm 선 긋기", "4 센티미터인 선을 그어 볼까요? 0 눈금과 4 눈금에 점을 찍어요.")
        self.play(FadeIn(p0), FadeIn(p1), run_time=0.5)
        ln = Line(p0.get_center(), p1.get_center(), color=GREEN, stroke_width=8)
        self.say("자를 대고 이어요", "자를 대고 두 점을 곧게 이으면 4 센티미터인 선이 돼요.")
        self.play(Create(ln), run_time=0.8)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        r = ruler(10, 1.1, -5.5, 0.2, 30, 0.9)
        cr = bar(1.1 * 6, GREEN, 0.45)
        cr.align_to([r.x(0), 0, 0], LEFT).set_y(r.top + 0.35)
        q = M("색 테이프의 길이는 몇 cm일까요?", 56).move_to([0, -0.9, 0])
        self.say("몇 cm일까요?", "해 볼까요? 색 테이프의 길이는 몇 센티미터일까요?")
        self.play(FadeIn(r), FadeIn(cr), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"0에서 6까지 → {g('6 cm')}", 60).move_to([0, -1.8, 0])
        self.say(f"{g('6 cm')}", "한쪽 끝이 0에 맞추어져 있고 다른 쪽 끝이 6이니까 6 센티미터예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        r = ruler(10, 1.1, -5.5, 0.2, 30, 0.9)
        cr = bar(1.1 * 4, ORANGE, 0.45)
        cr.align_to([r.x(3), 0, 0], LEFT).set_y(r.top + 0.35)
        q = M("지우개의 길이는 몇 cm일까요?", 56).move_to([0, -0.9, 0])
        self.say("몇 cm일까요?", "하나 더 해 볼까요? 지우개의 길이는 몇 센티미터일까요? 끝이 어디에 있는지 잘 보세요.")
        self.play(FadeIn(r), FadeIn(cr), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"3에서 7까지 1 cm가 4번 → {g('4 cm')}", 60).move_to([0, -1.8, 0])
        self.say(f"{g('4 cm')}", "3에서 7까지 1 센티미터가 4번 들어가요. 7 센티미터가 아니라 4 센티미터예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
