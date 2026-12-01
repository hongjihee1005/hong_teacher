"""「수학 원리 돋보기」 1학년 25화 — 50까지 수의 순서 (1-1 5단원 50까지의 수 8차시, 화 코드 1-1-5-e)

1만큼 더 큰 수·1만큼 더 작은 수(29 다음 30) → 1부터 50까지 수 배열표(오른쪽으로 1씩, 아래로 10씩)
→ 사이에 있는 수 → 수 이어 가기 놀이 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, CurvedArrow, FadeIn, FadeOut, Indicate, LaggedStart, Rectangle, Square, SurroundingRectangle,
                   VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, PAPER, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, kid


def board(cell=0.62):
    cells = VGroup()
    for v in range(1, 51):
        r, c = divmod(v - 1, 10)
        sq = Square(cell, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=2).move_to([c * cell, -r * cell, 0])
        cells.add(VGroup(sq, T(str(v), int(cell * 46), INK).move_to(sq)))
    return cells


class G1Ep25(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 25
    EP_TITLE = "50까지 수의 순서"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.one_more()
        self.table()
        self.between()
        self.game()
        self.practice()
        self.practice2()
        self.closing(f"수 배열표: 오른쪽으로 {b('1씩')}, 아래로 {o('10씩')} 커져요\n29보다 1만큼 더 큰 수는 30",
                     next_preview="1학년 26화 · 어느 수가 더 클까? 묶음부터")
        self.wait(0.5)

    def one_more(self):
        self.section("1만큼 더 큰 수, 더 작은 수")
        nums = VGroup(*[T(str(v), 90, c) for v, c in [(28, ORANGE), (29, INK), (30, BLUE)]]).arrange(RIGHT, buff=1.6).move_to([0, 0.8, 0])
        self.say("29의 앞뒤", "29를 볼까요? 29보다 1만큼 더 작은 수와 1만큼 더 큰 수는 무엇일까요?")
        self.play(FadeIn(nums[1]), run_time=0.4)
        a1 = CurvedArrow(nums[1].get_top() + UP * 0.1, nums[2].get_top() + UP * 0.1, angle=-1.3, color=BLUE, stroke_width=6)
        a2 = CurvedArrow(nums[1].get_bottom() + DOWN * 0.1, nums[0].get_bottom() + DOWN * 0.1, angle=-1.3, color=ORANGE, stroke_width=6)
        self.play(Create(a1), FadeIn(nums[2]), run_time=0.6)
        self.play(Create(a2), FadeIn(nums[0]), run_time=0.6)
        t = M(f"29보다 1 큰 수 {b('30')} · 1 작은 수 {o('28')}", 54).move_to([0, -1.7, 0])
        self.say(f"{b('30')}과 {o('28')}", "29보다 1만큼 더 큰 수는 30, 1만큼 더 작은 수는 28이에요. 29에 하나를 더하면 10개씩 묶음이 하나 더 생겨 30이 돼요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def table(self):
        self.section("수 배열표")
        bd = board(0.82).move_to([0, 0.4, 0])
        self.say("1부터 50까지 수 배열표", "1부터 50까지 수를 순서대로 늘어놓은 수 배열표예요.")
        self.play(FadeIn(bd, lag_ratio=0.01), run_time=1.6)
        row = SurroundingRectangle(VGroup(*bd[20:30]), color=BLUE, buff=0.05)
        col = SurroundingRectangle(VGroup(*[bd[k] for k in (4, 14, 24, 34, 44)]), color=ORANGE, buff=0.05)
        self.say(f"오른쪽으로 {b('1씩')}", "오른쪽으로 한 칸 갈 때마다 1씩 커져요. 21, 22, 23 …")
        self.play(Create(row), run_time=0.6)
        self.wait(0.8)
        self.say(f"아래로 {o('10씩')}", "아래로 한 칸 갈 때마다 10씩 커져요. 5, 15, 25, 35, 45.")
        self.play(Create(col), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def between(self):
        self.section("사이에 있는 수")
        nums = VGroup(*[T(str(v), 80, INK) for v in range(36, 42)]).arrange(RIGHT, buff=0.7).move_to([0, 0.8, 0])
        self.play(FadeIn(nums), run_time=0.6)
        box = SurroundingRectangle(VGroup(nums[1], nums[2], nums[3]), color=GREEN, buff=0.15)
        t = M(f"36과 40 사이의 수 → {g('37, 38, 39')}", 56).move_to([0, -1.2, 0])
        self.say(f"36과 40 사이 → {g('37, 38, 39')}", "36과 40 사이에 있는 수는 37, 38, 39예요. 36과 40은 들어가지 않아요.")
        self.play(Create(box), FadeIn(t), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def game(self):
        self.section("수 이어 가기 놀이")
        kids = VGroup(*[kid(c, 1.3) for c in [BLUE, ORANGE, GREEN, RED]]).arrange(RIGHT, buff=1.6).move_to([0, 0.9, 0])
        says = ["17", "18", "19", "20"]
        self.say("차례로 다음 수를 말해요", "수 이어 가기 놀이예요. 친구들이 차례로 다음 수를 말해요.")
        self.play(FadeIn(kids, lag_ratio=0.1), run_time=0.6)
        for k, sv in enumerate(says):
            bub = T(sv, 64, BLUE if sv != "20" else GREEN).next_to(kids[k], DOWN, buff=0.35)
            self.play(FadeIn(bub, scale=1.3), run_time=0.5)
        t = M(f"19 다음은 {g('20')} — 낱개가 10개 되면 묶음이 하나 늘어요", 48).move_to([0, -1.6, 0])
        self.say(f"19 다음 {g('20')}", "17, 18, 19, 그리고 20. 19 다음에서 헷갈리지 않게 조심해요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = M(f"39보다 1만큼 더 큰 수는?", 72).move_to([0, 1.0, 0])
        self.say("39보다 1만큼 더 큰 수는?", "해 볼까요? 39보다 1만큼 더 큰 수는 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"39 다음 → {g('40')}", 70).move_to([0, -1.0, 0])
        self.say(f"{g('40')}", "39 다음 수, 40이에요. 낱개 9개에 하나를 더하면 10개씩 묶음이 하나 더 생겨요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"25 → 26 → {o('□')} → 28 → {o('□')}", 90).move_to([0, 1.0, 0])
        self.say("□에 알맞은 수는?", "하나 더 해 볼까요? 25, 26, 네모, 28, 네모. 네모에 알맞은 수는 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"{g('27')}, {g('29')}", 80).move_to([0, -1.0, 0])
        self.say(f"{g('27')}, {g('29')}", "1씩 커지고 있으니 27과 29예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
