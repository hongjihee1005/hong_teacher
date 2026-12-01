"""「수학 원리 돋보기」 2학년 35화 — 7단 (2-2 2단원 곱셈구구 6차시, 화 코드 2-2-2-e)

일주일은 7일 → 7씩 뛰어 세기로 7단 만들기 → 아는 단으로 만들기(7 × 4 = 7 × 2 + 7 × 2)
→ 앞의 곱에 7 더하기(7 × 6 = 7 × 5 + 7) → 달력과 7단 / 해 볼까요 2문제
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


from conceptkit import table_rows, jumps


def groups(n, k, col, r=0.17):
    return VGroup(*[dots(n, col, cols=min(n, 5), step=0.4, r=r) for _ in range(k)]).arrange(RIGHT, buff=0.35)


class G2Ep35(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 35
    EP_TITLE = "7단"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.week()
        self.section("7단 만들기")
        rows = table_rows(7, 9, 36, PURPLE).move_to([-3.0, 0.15, 0])
        self.say("7씩 커져요", "7단은 7, 14, 21, 28, 35, 42, 49, 56, 63. 7씩 커져요.")
        self.play(LaggedStart(*[FadeIn(r, shift=RIGHT * 0.2) for r in rows], lag_ratio=0.18), run_time=2.2)
        t = M(f"7씩 뛰어 세면\n7단의 곱이 차례로", 52).move_to([3.4, 0.4, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)
        self.known()
        self.qa("해 볼까요?", "7 × 8 = ?", "7 × 8은?", "해 볼까요? 7 곱하기 8은 얼마일까요?",
                f"7 × 7 = 49에 7을 더해 → {g('56')}", f"{g('56')}", "7 곱하기 7은 49, 7을 더하면 56이에요.", qsize=110)
        self.qa("해 볼까요? 2", "하루에 줄넘기를 7번씩 했어요.\n일주일 동안 모두 몇 번 했을까요?", "모두 몇 번?",
                "하나 더 해 볼까요? 하루에 줄넘기를 7번씩 했어요. 일주일 동안 모두 몇 번 했을까요?",
                f"7 × 7 = {g('49')}", f"{g('49')}번", "일주일은 7일이니까 7번씩 7일, 7 곱하기 7은 49번이에요.", qsize=58, asize=80, last=True)
        self.closing(f"7단은 7씩 커져요: 7, 14, 21, 28, 35, 42, 49, 56, 63\n모르면 아는 단으로 나누어 생각해요",
                     next_preview="2학년 36화 · 9단")
        self.wait(0.5)

    def week(self):
        self.section("일주일은 7일")
        days = VGroup(*[VGroup(Square(0.7, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=2), T(d, 30, RED if d == "일" else INK)) for d in "일월화수목금토"])
        for d in days:
            d[1].move_to(d[0])
        wk = VGroup(*[days.copy() for _ in range(3)]).arrange(DOWN, buff=0.12).move_to([-1.8, 0.8, 0])
        for d in wk[0]:
            d[0].set_fill("#FFE9C7")
        self.say("3주일은 며칠?", "일주일은 7일이에요. 3주일은 모두 며칠일까요?")
        self.play(FadeIn(wk, lag_ratio=0.05), run_time=1.0)
        t = M(f"7씩 3묶음\n7 × 3 = {g('21')}", 60).move_to([3.6, 0.8, 0])
        self.say("21일", "7씩 3묶음, 7 곱하기 3은 21. 3주일은 21일이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def known(self):
        self.section("아는 단으로 생각하기")
        ds = VGroup(*[dots(7, PURPLE, cols=7, step=0.42, r=0.15) for _ in range(4)]).arrange(DOWN, buff=0.18).move_to([-3.4, 0.9, 0])
        line = Line(ds.get_left() + LEFT * 0.2, ds.get_right() + RIGHT * 0.2, color=RED, stroke_width=4).move_to(ds)
        self.say("7씩 4줄을 둘로", "7 곱하기 4를 모르면 7씩 4줄을 2줄씩 둘로 나누어 봐요.")
        self.play(FadeIn(ds), run_time=0.5)
        self.play(Create(line), run_time=0.4)
        t1 = M(f"7 × 4 = 7 × 2 + 7 × 2\n= 14 + 14 = {g('28')}", 54).move_to([2.8, 1.2, 0])
        self.say("14와 14", "7 곱하기 2는 14, 두 번 더하면 28이에요.")
        self.play(FadeIn(t1), run_time=0.6)
        t2 = M(f"7 × 6 = 7 × 5 + 7 = 35 + 7 = {g('42')}", 54).move_to([0, -1.3, 0])
        self.say("앞의 곱에 7 더하기", "7 곱하기 6은 7 곱하기 5인 35에 7을 더해 42로 구할 수도 있어요.")
        self.play(FadeIn(t2), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
