"""「수학 원리 돋보기」 1학년 29화 — 1만큼 더 큰 수, 1만큼 더 작은 수 (1-2 1단원 100까지의 수 6차시, 화 코드 1-2-1-c)

58보다 1 큰 수·1 작은 수 → 69 다음은 70(낱개 10개 → 묶음 1개) → 99보다 1만큼 더 큰 수 100(백)
→ 1부터 100까지 수 배열표(오른쪽 1씩, 아래 10씩) → 빈칸 채우기 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, CurvedArrow, FadeIn, FadeOut, Indicate, LaggedStart, Square, SurroundingRectangle, VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, stick10, tens_ones


def board(cell=0.48):
    cells = VGroup()
    for v in range(1, 101):
        r, c = divmod(v - 1, 10)
        sq = Square(cell, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=2).move_to([c * cell, -r * cell, 0])
        cells.add(VGroup(sq, T(str(v), int(cell * 42), INK).move_to(sq)))
    return cells


class G1Ep29(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 29
    EP_TITLE = "1만큼 더 큰 수, 1만큼 더 작은 수"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.around58()
        self.carry()
        self.hundred()
        self.table()
        self.practice()
        self.practice2()
        self.closing(f"1만큼 더 큰 수는 {b('바로 다음 수')}, 1만큼 더 작은 수는 {o('바로 앞 수')}\n99보다 1만큼 더 큰 수는 {g('100')}(백)",
                     next_preview="1학년 30화 · 크기 비교와 부등호")
        self.wait(0.5)

    def around58(self):
        self.section("58의 앞뒤")
        nums = VGroup(*[T(str(v), 100, c) for v, c in [(57, ORANGE), (58, INK), (59, BLUE)]]).arrange(RIGHT, buff=1.8).move_to([0, 0.8, 0])
        self.play(FadeIn(nums[1]), run_time=0.4)
        a1 = CurvedArrow(nums[1].get_top() + UP * 0.1, nums[2].get_top() + UP * 0.1, angle=-1.2, color=BLUE, stroke_width=6)
        a2 = CurvedArrow(nums[1].get_bottom() + DOWN * 0.1, nums[0].get_bottom() + DOWN * 0.1, angle=-1.2, color=ORANGE, stroke_width=6)
        self.say("58보다 1 큰 수, 1 작은 수", "58보다 1만큼 더 큰 수는 바로 다음 수 59, 1만큼 더 작은 수는 바로 앞 수 57이에요.")
        self.play(Create(a1), FadeIn(nums[2]), run_time=0.6)
        self.play(Create(a2), FadeIn(nums[0]), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def carry(self):
        self.section("69 다음은?")
        grp = tens_ones(6, 9, h=1.8).move_to([-2.6, 0.8, 0])
        self.say("69에 하나를 더하면?", "69는 10개씩 묶음 6개와 낱개 9개예요. 낱개를 하나 더하면 어떻게 될까요?")
        self.play(FadeIn(grp), run_time=0.7)
        new = tens_ones(7, 0, h=1.8).move_to([-2.6, 0.8, 0])
        t = M(f"낱개 10개 → 묶음 1개 → {g('70')}", 56).move_to([2.8, 0.8, 0])
        self.say(f"낱개 10개는 묶음 하나 → {g('70')}", "낱개가 10개가 되면 10개씩 묶음 하나로 바꿀 수 있어요. 묶음 7개, 70이 돼요.")
        self.play(grp.animate.become(new), FadeIn(t), run_time=1.2)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def hundred(self):
        self.section("99 다음은 100")
        bs = VGroup(*[stick10(BLUE, 0.26, 1.8) for _ in range(10)]).arrange(RIGHT, buff=0.1).move_to([-2.4, 0.8, 0])
        self.say("10개씩 묶음 10개", "99보다 1만큼 더 큰 수는 무엇일까요? 99에 하나를 더하면 10개씩 묶음이 10개가 돼요.")
        self.play(FadeIn(bs, lag_ratio=0.1), run_time=1.0)
        n = T("100", 140, GREEN).move_to([3.4, 1.0, 0])
        r = M(f"{g('백')}이라고 읽어요", 56).next_to(n, DOWN, buff=0.3)
        self.say(f"{g('100')}: 백", "10개씩 묶음 10개는 100이에요. 백이라고 읽어요. 99보다 1만큼 더 큰 수가 100이에요.")
        self.play(Write(n), FadeIn(r), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def table(self):
        self.section("100까지 수 배열표")
        bd = board(0.46).move_to([-2.0, 0.35, 0])
        self.say("1부터 100까지", "1부터 100까지 수를 늘어놓은 수 배열표예요.")
        self.play(FadeIn(bd, lag_ratio=0.005), run_time=1.6)
        row = SurroundingRectangle(VGroup(*bd[60:70]), color=BLUE, buff=0.03)
        col = SurroundingRectangle(VGroup(*[bd[k] for k in range(7, 100, 10)]), color=ORANGE, buff=0.03)
        t1 = M(f"→ 오른쪽: {b('1씩')} 커져요", 44).move_to([4.4, 1.2, 0])
        t2 = M(f"↓ 아래: {o('10씩')} 커져요", 44).move_to([4.4, 0.2, 0])
        self.say("오른쪽 1씩, 아래 10씩", "오른쪽으로 가면 1씩, 아래로 가면 10씩 커져요. 61, 62, 63 … 그리고 8, 18, 28 …")
        self.play(Create(row), FadeIn(t1), run_time=0.6)
        self.play(Create(col), FadeIn(t2), run_time=0.6)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = M(f"80보다 1만큼 더 작은 수는?", 72).move_to([0, 1.0, 0])
        self.say("80보다 1만큼 더 작은 수는?", "해 볼까요? 80보다 1만큼 더 작은 수는 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"80 바로 앞 수 → {g('79')}", 66).move_to([0, -1.0, 0])
        self.say(f"{g('79')}", "80 바로 앞 수는 79예요. 묶음 하나를 풀면 묶음 7개와 낱개 9개가 돼요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"수 배열표에서 45 바로 아래 칸의 수는?", 62).move_to([0, 1.0, 0])
        self.say("45 바로 아래 칸은?", "하나 더 해 볼까요? 수 배열표에서 45 바로 아래 칸에 있는 수는 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"아래로 한 칸 → 10 커져요 → {g('55')}", 62).move_to([0, -1.0, 0])
        self.say(f"{g('55')}", "아래로 한 칸 가면 10만큼 커지니까 55예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
