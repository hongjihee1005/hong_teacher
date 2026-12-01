"""「수학 원리 돋보기」 1학년 35화 — 10에서 빼기 (1-2 2단원 덧셈과 뺄셈(1) 6차시, 화 코드 1-2-2-d)

달걀 10개 중 3개를 쓰면 → 10칸 틀에서 지우기 → 10 − 3 = 7 → 10의 짝(3과 7)을 떠올리면 빠름
→ 10에서 빼는 뺄셈식 만들고 비교(10 − 1 … 10 − 9: 빼는 수가 커지면 차는 작아짐) / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, Cross, Ellipse, FadeIn, FadeOut, Indicate, LaggedStart, RoundedRectangle, SurroundingRectangle,
                   VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, ten_frame
from conceptkit import pair_card


def eggs():
    tray = RoundedRectangle(width=5.4, height=2.2, corner_radius=0.3, fill_color="#D9C3A0", fill_opacity=1, stroke_color=INK, stroke_width=4)
    es = VGroup(*[Ellipse(width=0.62, height=0.8, fill_color="#FFF8EC", fill_opacity=1, stroke_color=INK, stroke_width=3) for _ in range(10)]).arrange_in_grid(rows=2, buff=(0.35, 0.2)).move_to(tray)
    return VGroup(tray, es)


class G1Ep35(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 35
    EP_TITLE = "10에서 빼기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.egg()
        self.pair()
        self.table()
        self.practice()
        self.practice2()
        self.closing(f"10에서 빼기는 {b('10의 짝')}을 떠올려요\n10 − 3 = 7 (3과 7이 10의 짝) · 빼는 수가 커지면 차는 작아져요",
                     next_preview="1학년 36화 · 10을 만들어 세 수 더하기")
        self.wait(0.5)

    def egg(self):
        self.section("달걀 10개")
        e = eggs().move_to([0, 1.0, 0])
        self.say("달걀 10개 중 3개를 썼어요", "달걀 한 판에 10개가 있어요. 요리하느라 3개를 썼어요. 남은 달걀은 몇 개일까요?")
        self.play(FadeIn(e), run_time=0.7)
        self.play(*[e[1][k].animate.set_opacity(0.1) for k in (7, 8, 9)], run_time=0.8)
        eq = M(f"10 − 3 = {g('7')}", 90).move_to([0, -1.3, 0])
        self.say(f"10 − 3 = {g('7')}", "남은 달걀을 세면 7개. 10 빼기 3은 7이에요.")
        self.play(Write(eq), run_time=0.8)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def pair(self):
        self.section("10의 짝으로 생각하기")
        card = pair_card(10, 3, "?", size=80).move_to([-3.0, 0.5, 0])
        t = M(f"10은 3과 {g('7')}로 가를 수 있어요\n그래서 10 − 3 = {g('7')}", 56).move_to([2.8, 0.5, 0])
        self.say("10은 3과 7", "하나씩 세지 않아도 돼요. 10은 3과 7로 가를 수 있으니, 10에서 3을 빼면 7이 남아요.")
        self.play(FadeIn(card), run_time=0.6)
        self.play(card[4][1].animate.become(T("7", 80, GREEN).move_to(card[4][0])), FadeIn(t), run_time=0.8)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def table(self):
        self.section("10에서 빼는 식 늘어놓기")
        rows = VGroup()
        for a in range(1, 10):
            f = ten_frame(10 - a, colors=[BLUE] * (10 - a), cell=0.26)
            rows.add(VGroup(M(f"10 − {o(str(a))} = {g(str(10 - a))}", 38), f).arrange(RIGHT, buff=0.3))
        left = VGroup(*rows[:5]).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
        right = VGroup(*rows[5:]).arrange(DOWN, buff=0.12, aligned_edge=LEFT)
        VGroup(left, right).arrange(RIGHT, buff=1.2, aligned_edge=UP).move_to([0, 0.4, 0])
        self.say("10 − 1부터 10 − 9까지", "10에서 빼는 뺄셈식을 차례로 만들어 볼까요? 10 빼기 1은 9, 10 빼기 2는 8 …")
        self.play(LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.15), run_time=2.2)
        t = M(f"빼는 수가 {o('1씩 커지면')} 차는 {b('1씩 작아져요')}", 50).move_to([0, -2.0, 0])
        self.say("빼는 수가 커지면 차는 작아져요", "빼는 수가 1씩 커지면 남는 수, 차는 1씩 작아져요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        q = T("10 − 6 = ?", 110, INK).move_to([0, 1.0, 0])
        self.say("10 − 6은?", "해 볼까요? 10 빼기 6은 얼마일까요? 10의 짝을 떠올려 보세요.")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"6과 {g('4')}가 10의 짝 → {g('4')}", 66).move_to([0, -1.0, 0])
        self.say(f"{g('4')}", "6과 4가 모여 10이 되니, 10 빼기 6은 4예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"10 − {o('□')} = 2", 100).move_to([0, 1.0, 0])
        self.say("10 − □ = 2", "하나 더 해 볼까요? 10에서 어떤 수를 빼면 2가 남을까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"2와 {g('8')}이 10의 짝 → {g('8')}", 66).move_to([0, -1.0, 0])
        self.say(f"{g('8')}", "2와 8이 10의 짝이에요. 10에서 8을 빼면 2가 남아요. 네모는 8이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
