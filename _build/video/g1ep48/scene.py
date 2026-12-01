"""「수학 원리 돋보기」 1학년 48화 — 받아내림 없는 두 자리 수 뺄셈 (1-2 6단원 덧셈과 뺄셈(3) 4~7차시, 화 코드 1-2-6-b)

(몇십) − (몇): 할 수 없는 경우는 다음에! → (몇십) − (몇십): 50 − 20 = 30 → (몇십몇) − (몇십몇): 47 − 23 = 24
→ 묶음은 묶음끼리, 낱개는 낱개끼리 덜어 내기 → 세로로 쓰기 → 그림 보고 덧셈·뺄셈 이야기를 식으로 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, Cross, FadeIn, FadeOut, Indicate, LaggedStart, Line, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, tens_ones


def vertical(a, c, res=None, size=90):
    def row(v, sign=""):
        s = f"{v:>2}"
        sg = T(sign or "−", size, INK)
        if not sign:
            sg.set_opacity(0)
        return VGroup(sg, T(s[0], size, BLUE), T(s[1], size, ORANGE)).arrange(RIGHT, buff=0.25)
    r1, r2 = row(a), row(c, "−")
    g_ = VGroup(r1, r2).arrange(DOWN, buff=0.15, aligned_edge=RIGHT)
    ln = Line(g_.get_corner(DOWN + LEFT) + DOWN * 0.15, g_.get_corner(DOWN + RIGHT) + DOWN * 0.15, color=INK, stroke_width=5)
    out = VGroup(g_, ln)
    if res is not None:
        r3 = row(res)
        for k in range(3):
            if k:
                r3[k].set_color(GREEN)
        r3.next_to(ln, DOWN, buff=0.2).align_to(g_, RIGHT)
        out.add(r3)
    return out


class G1Ep48(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 48
    EP_TITLE = "받아내림 없는 두 자리 수 뺄셈"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.tens_minus_tens()
        self.two_digit()
        self.column()
        self.story()
        self.practice()
        self.practice2()
        self.closing(f"두 자리 수 뺄셈도 {b('묶음은 묶음끼리')}, {o('낱개는 낱개끼리')} 빼요\n47 − 23 = 24",
                     next_preview="2학년 1화 · 99 다음은? 백")
        self.wait(0.5)

    def tens_minus_tens(self):
        self.section("(몇십) − (몇십)")
        a = tens_ones(5, 0, h=1.8).move_to([0, 1.0, 0])
        self.say("50 − 20", "구슬 50개 중에서 20개를 덜어 내면 몇 개가 남을까요? 50 빼기 20.")
        self.play(FadeIn(a), run_time=0.6)
        cr = VGroup(*[Cross(a[0][k], stroke_color=INK, stroke_width=6).scale(0.9) for k in (3, 4)])
        self.play(LaggedStart(*[Create(c) for c in cr], lag_ratio=0.3), run_time=0.7)
        t = M(f"묶음 5개 − 묶음 2개 = 묶음 {b('3개')} → {g('30')}", 52).move_to([0, -1.4, 0])
        self.say(f"묶음끼리 → {g('30')}", "10개씩 묶음 5개에서 2개를 빼면 묶음 3개, 30이 남아요. 5 빼기 2를 생각하면 돼요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def two_digit(self):
        self.section("(몇십몇) − (몇십몇)")
        a = tens_ones(4, 7, h=1.8).move_to([0, 1.0, 0])
        la = T("47", 64, INK).next_to(a, LEFT, buff=0.5)
        self.say("47 − 23", "47 빼기 23을 수 모형으로 계산해 볼까요? 47에서 23만큼 덜어 내요.")
        self.play(FadeIn(a), FadeIn(la), run_time=0.7)
        cr1 = VGroup(*[Cross(a[0][k], stroke_color=BLUE, stroke_width=6).scale(0.9) for k in (2, 3)])
        cr2 = VGroup(*[Cross(a[1][k], stroke_color=ORANGE, stroke_width=5).scale(0.8) for k in (4, 5, 6)])
        t1 = M(f"묶음끼리: 4 − 2 = {b('2')}", 50).move_to([-3.0, -1.2, 0])
        t2 = M(f"낱개끼리: 7 − 3 = {o('4')}", 50).move_to([3.0, -1.2, 0])
        self.say(f"묶음끼리 {b('2')}, 낱개끼리 {o('4')}", "묶음 4개에서 2개를 빼면 2개, 낱개 7개에서 3개를 빼면 4개가 남아요.")
        self.play(LaggedStart(*[Create(c) for c in cr1], lag_ratio=0.3), FadeIn(t1), run_time=0.8)
        self.play(LaggedStart(*[Create(c) for c in cr2], lag_ratio=0.2), FadeIn(t2), run_time=0.8)
        t3 = M(f"47 − 23 = {g('24')}", 64).move_to([0, -2.1, 0])
        self.say(f"{g('24')}", "묶음 2개와 낱개 4개, 24예요.")
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def column(self):
        self.section("세로로 쓰기")
        v = vertical(47, 23, 24).move_to([-2.4, 0.3, 0])
        note = M(f"자리를 맞추고\n{o('낱개')}부터 빼요", 50).move_to([3.0, 0.5, 0])
        self.say("세로로 써요", "세로로 써 볼까요? 자리를 맞추어 쓰고, 낱개끼리 7 빼기 3은 4, 묶음끼리 4 빼기 2는 2. 답은 24예요.")
        self.play(FadeIn(v[0]), Create(v[1]), FadeIn(note), run_time=0.8)
        self.play(FadeIn(v[2][2]), run_time=0.5)
        self.play(FadeIn(v[2][1]), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def story(self):
        self.section("이야기를 식으로")
        s1 = M(f"색종이 35장이 있었는데 12장을 썼어요.\n남은 색종이는? → 35 − 12 = {g('23')}", 48).move_to([0, 1.5, 0])
        s2 = M(f"색종이 35장에 12장을 더 받았어요.\n모두 몇 장? → 35 + 12 = {g('47')}", 48).move_to([0, -0.6, 0])
        self.say("덧셈 이야기와 뺄셈 이야기", "같은 수로도 덧셈 이야기와 뺄셈 이야기를 만들 수 있어요. 35장 중 12장을 쓰면 35 빼기 12, 23장이 남고, 12장을 더 받으면 35 더하기 12, 47장이 돼요.")
        self.play(FadeIn(s1), run_time=0.6)
        self.play(FadeIn(s2), run_time=0.6)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = T("68 − 25 = ?", 110, INK).move_to([0, 1.0, 0])
        self.say("68 − 25는?", "해 볼까요? 68 빼기 25는 얼마일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"묶음 6 − 2 = 4, 낱개 8 − 5 = 3 → {g('43')}", 58).move_to([0, -1.0, 0])
        self.say(f"{g('43')}", "묶음끼리 6 빼기 2는 4, 낱개끼리 8 빼기 5는 3. 그래서 43이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"동화책 59쪽 중에서 34쪽을 읽었어요.\n남은 쪽수는?", 58).move_to([0, 1.0, 0])
        self.say("남은 쪽수는?", "하나 더 해 볼까요? 동화책 59쪽 중에서 34쪽을 읽었어요. 남은 쪽수는 얼마일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"59 − 34 = {g('25')}", 80).move_to([0, -1.1, 0])
        self.say(f"{g('25')}쪽", "59 빼기 34. 묶음끼리 5 빼기 3은 2, 낱개끼리 9 빼기 4는 5. 25쪽이 남았어요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
