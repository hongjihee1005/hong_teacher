"""「수학 원리 돋보기」 1학년 47화 — 받아올림 없는 두 자리 수 덧셈 (1-2 6단원 덧셈과 뺄셈(3) 2~3차시, 화 코드 1-2-6-a)

(몇십) + (몇): 30 + 5 = 35 → (몇십) + (몇십): 20 + 30 = 50(묶음끼리) → (몇십몇) + (몇십몇): 23 + 14
→ 묶음은 묶음끼리, 낱개는 낱개끼리(수 모형) → 세로로 써서 자리 맞추기 → 여러 방법 이야기 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, Line, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, tens_ones


def vertical(a, c, res=None, size=90):
    """세로셈: 자리 맞춰 쓰기"""
    def row(v, sign=""):
        s = f"{v:>2}"
        sg = T(sign or "+", size, INK)
        if not sign:
            sg.set_opacity(0)
        return VGroup(sg, T(s[0], size, BLUE), T(s[1], size, ORANGE)).arrange(RIGHT, buff=0.25)
    r1, r2 = row(a), row(c, "+")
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


class G1Ep47(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 47
    EP_TITLE = "받아올림 없는 두 자리 수 덧셈"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.tens_plus_one()
        self.tens_plus_tens()
        self.two_digit()
        self.column()
        self.practice()
        self.practice2()
        self.closing(f"두 자리 수 덧셈은 {b('묶음은 묶음끼리')}, {o('낱개는 낱개끼리')} 더해요\n23 + 14 = 37",
                     next_preview="1학년 48화 · 받아내림 없는 두 자리 수 뺄셈")
        self.wait(0.5)

    def tens_plus_one(self):
        self.section("(몇십) + (몇)")
        a = tens_ones(3, 0, h=1.8).move_to([-3.4, 0.9, 0])
        c = tens_ones(0, 5, h=1.8).move_to([0.0, 0.9, 0])
        self.say("30 + 5", "구슬 30개와 5개를 더해 볼까요? 30 더하기 5.")
        self.play(FadeIn(a), FadeIn(c), run_time=0.7)
        t = M(f"묶음 3개와 낱개 5개 → 30 + 5 = {g('35')}", 54).move_to([0, -1.4, 0])
        self.say(f"{g('35')}", "10개씩 묶음 3개와 낱개 5개니까 35예요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def tens_plus_tens(self):
        self.section("(몇십) + (몇십)")
        a = tens_ones(2, 0, h=1.8).move_to([-3.2, 0.9, 0])
        c = tens_ones(3, 0, h=1.8).move_to([1.2, 0.9, 0])
        self.say("20 + 30", "20 더하기 30은 어떨까요?")
        self.play(FadeIn(a), FadeIn(c), run_time=0.7)
        t = M(f"묶음 2개 + 묶음 3개 = 묶음 {b('5개')} → {g('50')}", 52).move_to([0, -1.4, 0])
        self.say(f"묶음끼리 → {g('50')}", "10개씩 묶음 2개와 3개를 더하면 묶음 5개, 50이에요. 2 더하기 3을 생각하면 돼요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def two_digit(self):
        self.section("(몇십몇) + (몇십몇)")
        a = tens_ones(2, 3, h=1.7).move_to([-3.4, 1.1, 0])
        c = tens_ones(1, 4, h=1.7).move_to([2.6, 1.1, 0])
        la = T("23", 64, INK).next_to(a, DOWN, buff=0.2)
        lc = T("14", 64, INK).next_to(c, DOWN, buff=0.2)
        self.say("23 + 14", "23 더하기 14를 수 모형으로 계산해 볼까요?")
        self.play(FadeIn(a), FadeIn(c), FadeIn(la), FadeIn(lc), run_time=0.8)
        t1 = M(f"묶음끼리: 2 + 1 = {b('3')}", 50).move_to([-3.0, -1.3, 0])
        t2 = M(f"낱개끼리: 3 + 4 = {o('7')}", 50).move_to([3.0, -1.3, 0])
        self.say(f"묶음끼리 {b('3')}, 낱개끼리 {o('7')}", "묶음끼리 더하면 2 더하기 1은 3, 낱개끼리 더하면 3 더하기 4는 7.")
        self.play(FadeIn(t1), Indicate(a[0], color=BLUE), Indicate(c[0], color=BLUE), run_time=0.8)
        self.play(FadeIn(t2), Indicate(a[1], color=ORANGE), Indicate(c[1], color=ORANGE), run_time=0.8)
        t3 = M(f"23 + 14 = {g('37')}", 64).move_to([0, -2.1, 0])
        self.say(f"{g('37')}", "묶음 3개와 낱개 7개, 37이에요.")
        self.play(FadeIn(t3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def column(self):
        self.section("세로로 쓰기")
        v = vertical(23, 14, 37).move_to([-2.4, 0.3, 0])
        note = M(f"{b('묶음 자리')}끼리, {o('낱개 자리')}끼리\n줄을 맞추어 써요", 48).move_to([3.0, 0.5, 0])
        self.say("자리를 맞추어 세로로", "세로로 써서 계산할 수도 있어요. 묶음 자리는 묶음 자리끼리, 낱개 자리는 낱개 자리끼리 줄을 맞추어 써요.")
        self.play(FadeIn(v[0]), Create(v[1]), run_time=0.8)
        self.play(FadeIn(note), run_time=0.5)
        self.say("낱개부터 더해요", "낱개끼리 3 더하기 4는 7, 묶음끼리 2 더하기 1은 3. 답은 37이에요.")
        self.play(FadeIn(v[2][2]), run_time=0.5)
        self.play(FadeIn(v[2][1]), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = T("42 + 35 = ?", 110, INK).move_to([0, 1.0, 0])
        self.say("42 + 35는?", "해 볼까요? 42 더하기 35는 얼마일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"묶음 4 + 3 = 7, 낱개 2 + 5 = 7 → {g('77')}", 58).move_to([0, -1.0, 0])
        self.say(f"{g('77')}", "묶음끼리 4 더하기 3은 7, 낱개끼리 2 더하기 5는 7. 그래서 77이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"줄넘기를 어제 31번, 오늘 26번 했어요.\n모두 몇 번일까요?", 58).move_to([0, 1.0, 0])
        self.say("모두 몇 번?", "하나 더 해 볼까요? 줄넘기를 어제 31번, 오늘 26번 했어요. 모두 몇 번 했을까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"31 + 26 = {g('57')}", 80).move_to([0, -1.1, 0])
        self.say(f"{g('57')}번", "31 더하기 26. 묶음끼리 3 더하기 2는 5, 낱개끼리 1 더하기 6은 7. 모두 57번이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
