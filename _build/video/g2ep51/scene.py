"""「수학 원리 돋보기」 2학년 51화 — 조사한 것을 표로 (2-2 5단원 표와 그래프 2~3차시, 화 코드 2-2-5-a)

친구들이 좋아하는 계절 조사(붙임딱지·손 들기) → 자료를 분류하여 세기(빠뜨리거나 두 번 세지 않게 ✓)
→ 표로 나타내기(합계) → 표의 좋은 점 / 해 볼까요 2문제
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
                    tens_ones, unit1, cube1000, place_table, vcalc, clock, ten_frame)


def table(heads, vals, w=1.6, w0=2.6, size=38, col=GREEN):
    top, bot = VGroup(), VGroup()
    for k, (hv, vv) in enumerate(zip(heads, vals)):
        ww = w0 if k == 0 else w
        r1 = Rectangle(width=ww, height=0.85, fill_color=col, fill_opacity=0.25, stroke_color=INK, stroke_width=3)
        r2 = Rectangle(width=ww, height=0.85, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=3)
        top.add(VGroup(r1, T(hv, size, INK).move_to(r1)))
        bot.add(VGroup(r2, T(vv, size, INK).move_to(r2)))
    top.arrange(RIGHT, buff=0); bot.arrange(RIGHT, buff=0)
    return VGroup(top, bot).arrange(DOWN, buff=0)


def ograph(names, counts, mark="○", cell=0.62, maxn=6, col=BLUE):
    """○ 그래프: 가로 이름, 세로 칸(아래에서부터)"""
    g_ = VGroup()
    cols = VGroup()
    for k, (nm, c) in enumerate(zip(names, counts)):
        x = k * max(cell * 2.0, 1.25)
        cells = VGroup(*[Square(cell, stroke_color=INK, stroke_width=2).move_to([x, (j + 0.5) * cell, 0]) for j in range(maxn)])
        ms = VGroup(*[T(mark, int(cell * 60), col).move_to([x, (j + 0.5) * cell, 0]) for j in range(c)])
        lab = T(nm, 28, INK).move_to([x, -0.35, 0])
        cols.add(VGroup(cells, ms, lab))
    ylab = VGroup(*[T(str(j + 1), 26, SOFT).move_to([-cell * 1.1, (j + 0.5) * cell, 0]) for j in range(maxn)])
    g_.add(cols, ylab)
    return g_


class G2Ep51(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 51
    EP_TITLE = "조사한 것을 표로"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.survey()
        self.count()
        self.make_table()
        self.good()
        self.qa("해 볼까요?", "표에서 가장 많은 친구가 좋아하는 계절은?", "가장 많은 계절은?",
                "해 볼까요? 표를 보고 가장 많은 친구가 좋아하는 계절을 찾아보세요.",
                f"6명이 좋아하는 {g('여름')}", f"{g('여름')}", "봄 4명, 여름 6명, 가을 3명, 겨울 5명. 가장 많은 친구가 좋아하는 계절은 여름이에요.",
                qsize=52, qy=-0.4, ay=-1.4, pic=table(["계절", "봄", "여름", "가을", "겨울", "합계"], ["학생 수(명)", "4", "6", "3", "5", "18"], 1.3, 2.6, 34).move_to([0, 1.4, 0]))
        self.qa("해 볼까요? 2", "조사한 학생이 모두 18명이에요.\n봄 4명, 여름 6명, 가을 3명이면 겨울은 몇 명?", "겨울은 몇 명?",
                "하나 더 해 볼까요? 조사한 학생이 모두 18명이에요. 봄 4명, 여름 6명, 가을 3명이면 겨울은 몇 명일까요?",
                f"18 − 4 − 6 − 3 = {g('5')}명", f"{g('5')}명", "합계 18에서 봄, 여름, 가을의 수를 빼면 돼요. 18 빼기 13은 5명이에요.", qsize=50, last=True)
        self.closing(f"자료를 {b('분류하여 세면')} 표로 나타낼 수 있어요\n표를 보면 {o('항목별 수')}와 {g('합계')}를 쉽게 알 수 있어요",
                     next_preview="2학년 52화 · ○로 그래프 그리기")
        self.wait(0.5)

    def survey(self):
        self.section("좋아하는 계절 조사")
        cols = {"봄": "#F4A7C0", "여름": BLUE, "가을": ORANGE, "겨울": "#9AA7B5"}
        data = ["봄", "여름", "겨울", "가을", "여름", "봄", "겨울", "여름", "가을", "여름", "겨울", "봄", "여름", "겨울", "가을", "여름", "봄", "겨울"]
        self.data = data
        stk = VGroup(*[VGroup(RoundedRectangle(width=1.0, height=0.6, corner_radius=0.1, fill_color=cols[d], fill_opacity=0.8, stroke_color=INK, stroke_width=2), T(d, 26, INK)) for d in data])
        for s_ in stk:
            s_[1].move_to(s_[0])
        stk.arrange_in_grid(rows=3, buff=0.15).move_to([0, 0.9, 0])
        self.stk = stk
        self.say("붙임딱지로 조사", "우리 반 친구들이 좋아하는 계절을 붙임딱지로 조사했어요. 손을 들거나 이름을 적어서 조사할 수도 있어요.")
        self.play(LaggedStart(*[FadeIn(s_) for s_ in stk], lag_ratio=0.05), run_time=1.6)
        t = M("이대로는 계절마다 몇 명인지 한눈에 알기 어려워요", 46).move_to([0, -1.4, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.0)
        self.settle()
        clear_stage(self, 0.5)

    def count(self):
        self.section("분류하여 세기")
        stk = self.stk.copy().scale(0.8).move_to([-2.4, 0.9, 0])
        self.add(stk)
        self.say("하나씩 표시하며", "계절별로 세어 볼까요? 센 것에 표시를 하면 빠뜨리거나 두 번 세는 일이 없어요.")
        ticks = VGroup()
        for k, d in enumerate(self.data):
            if d == "봄":
                ticks.add(T("✓", 30, RED).move_to(stk[k].get_corner(UP + RIGHT)))
        self.play(LaggedStart(*[FadeIn(t) for t in ticks], lag_ratio=0.2), run_time=0.8)
        t = M(f"봄 {o('4')}명 · 여름 {b('6')}명\n가을 {o('3')}명 · 겨울 {b('5')}명", 50).move_to([3.6, 0.9, 0])
        self.say("계절마다", "봄 4명, 여름 6명, 가을 3명, 겨울 5명이에요.")
        self.play(FadeIn(t), run_time=0.6)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def make_table(self):
        self.section("표로 나타내기")
        tb = table(["계절", "봄", "여름", "가을", "겨울", "합계"], ["학생 수(명)", "4", "6", "3", "5", "18"], 1.4, 2.6, 38).move_to([0, 1.0, 0])
        self.say("표", "센 결과를 표로 나타냈어요. 맨 끝 합계 칸에는 모두 더한 수, 18을 써요.")
        self.play(FadeIn(tb[0]), run_time=0.5)
        self.play(LaggedStart(*[FadeIn(c) for c in tb[1]], lag_ratio=0.15), run_time=1.0)
        t = M(f"합계 = 4 + 6 + 3 + 5 = {g('18')} (조사한 학생 수)", 50).move_to([0, -0.9, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def good(self):
        self.section("표의 좋은 점")
        t1 = M(f"계절마다 {b('몇 명')}인지 바로 알 수 있어요", 54).move_to([0, 1.0, 0])
        t2 = M(f"조사한 {g('전체 학생 수')}를 바로 알 수 있어요", 54).move_to([0, -0.1, 0])
        self.say("한눈에", "표로 나타내면 계절마다 몇 명인지, 조사한 학생이 모두 몇 명인지 바로 알 수 있어요. 다만 누가 어떤 계절을 좋아하는지는 표에 나타나지 않아요.")
        self.play(FadeIn(t1), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        t3 = M("(누가 좋아하는지는 처음 자료에서 알 수 있어요)", 42).move_to([0, -1.2, 0])
        self.play(FadeIn(t3), run_time=0.4)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
