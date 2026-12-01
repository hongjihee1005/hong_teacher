"""「수학 원리 돋보기」 1학년 2화 — 6부터 9까지 어떻게 셀까? (1-1 1단원 9까지의 수 4~5차시, 화 코드 1-1-1-b)

학교 가는 길 친구 세기 → 10칸 틀에서 '5와 몇'(6 = 5와 1 …) → 6~9 쓰고 읽기(여섯·육 …)
→ 연결 모형으로 수 나타내기 / 해 볼까요: 10칸 틀의 구슬 8개
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import DOWN, LEFT, RIGHT, UP, FadeIn, Indicate, LaggedStart, SurroundingRectangle, Create, VGroup, Write

from series_style import BLUE, GREEN, INK, ORANGE, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, cubes, dot, dots, kid, ten_frame
from manim import RoundedRectangle, Star

NATIVE = ["하나", "둘", "셋", "넷", "다섯", "여섯", "일곱", "여덟", "아홉"]
SINO = ["일", "이", "삼", "사", "오", "육", "칠", "팔", "구"]


class G1Ep02(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 2
    EP_TITLE = "6부터 9까지 어떻게 셀까?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.road()
        self.five_and()
        self.read()
        self.clap()
        self.practice()
        self.practice2()
        self.closing(f"6, 7, 8, 9는 {b('5와 몇')}으로 보면 쉬워요\n6 여섯 · 7 일곱 · 8 여덟 · 9 아홉",
                     next_preview="1학년 3화 · 몇째일까? 수의 순서")
        self.wait(0.5)

    def road(self):
        self.section("학교 가는 길")
        kids = VGroup(*[kid([BLUE, ORANGE, GREEN, RED, BLUE, ORANGE, GREEN][k], 1.25) for k in range(7)]).arrange(RIGHT, buff=0.45).move_to([0, 1.5, 0])
        self.say("학교 가는 친구는 몇 명일까요?", "아침에 학교 가는 길이에요. 친구들이 몇 명인지 세어 볼까요?")
        self.play(LaggedStart(*[FadeIn(k, shift=RIGHT * 0.3) for k in kids], lag_ratio=0.15), run_time=1.4)
        nums = VGroup()
        for k, kd in enumerate(kids):
            n = T(NATIVE[k], 42, BLUE).next_to(kd, DOWN, buff=0.25)
            nums.add(n)
            self.play(Indicate(kd, scale_factor=1.15, color=GREEN), FadeIn(n), run_time=0.45)
        big = T("7", 130, BLUE).move_to([0, -1.25, 0])
        self.say(f"마지막에 센 수 {b('일곱')} → {b('7')}명", "하나부터 일곱까지 셌어요. 마지막에 센 수가 일곱이니까 친구는 7명이에요.")
        self.play(Write(big), run_time=0.6)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def five_and(self):
        self.section("5와 몇")
        frames = VGroup()
        for n in (6, 7, 8, 9):
            colors = [RED] * 5 + [BLUE] * (n - 5)
            f = ten_frame(n, colors=colors, cell=0.55)
            lab = VGroup(T(str(n), 80, BLUE), M(f"5와 {o(str(n - 5))}", 40)).arrange(DOWN, buff=0.15)
            frames.add(VGroup(f, lab).arrange(DOWN, buff=0.35))
        frames.arrange(RIGHT, buff=0.5).move_to([0, 0.3, 0])
        self.say(f"10칸 틀에 넣으면 {b('5와 몇')}", "구슬을 10칸 틀에 넣어 볼까요? 윗줄 다섯 칸이 꽉 차고, 아랫줄에 몇 개가 더 있는지 보면 돼요.")
        self.play(FadeIn(frames[0]), run_time=0.7)
        self.say(f"6은 5와 {o('1')}, 7은 5와 {o('2')} …", "6은 5와 1, 7은 5와 2, 8은 5와 3, 9는 5와 4예요.")
        for f in frames[1:]:
            self.play(FadeIn(f, shift=LEFT * 0.2), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def read(self):
        self.section("쓰고 읽기")
        cols = VGroup()
        for n in (6, 7, 8, 9):
            col = VGroup(T(str(n), 110, BLUE), T(NATIVE[n - 1], 46, INK), T(SINO[n - 1], 46, ORANGE)).arrange(DOWN, buff=0.25)
            cols.add(col)
        cols.arrange(RIGHT, buff=1.4).move_to([0, 0.3, 0])
        self.say(f"여섯·일곱·여덟·아홉, {o('육·칠·팔·구')}", "6, 7, 8, 9는 여섯, 일곱, 여덟, 아홉이라고 읽고, 육, 칠, 팔, 구라고도 읽어요.")
        self.play(LaggedStart(*[FadeIn(c, shift=UP * 0.2) for c in cols], lag_ratio=0.3), run_time=1.6)
        cs = cubes(8, GREEN, s=0.62).move_to([0, -2.2, 0])
        self.say("연결 모형 8개를 이어 볼까요?", "연결 모형으로 8을 만들어 볼까요? 하나, 둘, 셋 … 여덟. 8개를 이었어요.")
        self.play(LaggedStart(*[FadeIn(c, shift=DOWN * 0.2) for c in cs], lag_ratio=0.12), run_time=1.4)
        self.play(Indicate(cols[2], color=GREEN, scale_factor=1.12), run_time=0.7)
        self.wait(1.0)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        f = ten_frame(8, colors=[RED] * 5 + [BLUE] * 3, cell=0.9).move_to([0, 0.9, 0])
        q = M(f"구슬은 {b('몇 개')}일까요?", 64).move_to([0, -1.0, 0])
        self.say("구슬은 몇 개일까요?", "해 볼까요? 10칸 틀에 구슬이 있어요. 모두 몇 개일까요? 하나씩 세지 않고 알 수 있을까요?")
        self.play(FadeIn(f), FadeIn(q), run_time=0.8)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        top = SurroundingRectangle(VGroup(*f[1][:5]), color=RED, buff=0.08)
        a = M(f"윗줄 {b('5')}와 아랫줄 {o('3')} → {g('8개')}", 58).move_to([0, -2.1, 0])
        self.say(f"5와 3이면 {g('8')}", "윗줄은 꽉 찼으니까 5개, 아랫줄은 3개. 5와 3이면 8이에요. 구슬은 8개예요.")
        self.play(Create(top), FadeIn(a), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()

    def clap(self):
        self.section("손뼉 치기 놀이")
        card = VGroup(RoundedRectangle(width=2.4, height=3.0, corner_radius=0.25, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=6),
                      T("6", 150, BLUE)).move_to([-4.4, 0.4, 0])
        card[1].move_to(card[0])
        self.say("수 카드를 보고 그만큼 손뼉!", "손뼉 치기 놀이를 해 볼까요? 친구가 수 카드를 들면 그 수만큼 손뼉을 쳐요.")
        self.play(FadeIn(card, shift=UP * 0.2), run_time=0.6)
        claps = VGroup()
        for k in range(6):
            st = Star(n=8, outer_radius=0.42, inner_radius=0.2, fill_color=ORANGE, fill_opacity=1, stroke_color=INK, stroke_width=3)
            st.move_to([-1.2 + (k % 3) * 1.6, 1.3 - (k // 3) * 1.7, 0])
            lab = T(NATIVE[k], 40, BLUE).next_to(st, DOWN, buff=0.15)
            claps.add(VGroup(st, lab))
            self.play(FadeIn(st, scale=1.6), FadeIn(lab), run_time=0.45)
        t = M(f"짝 짝 짝 짝 짝 짝 → {b('6번')}", 56).move_to([1.0, -2.1, 0])
        self.say(f"여섯 번 치면 {b('6')}", "짝, 짝, 짝, 짝, 짝, 짝. 여섯 번 쳤어요. 손뼉 친 수를 세면서 6을 몸으로 느껴 봐요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def practice2(self):
        self.section("해 볼까요? 2")
        cs = cubes(9, PURPLE, s=0.72).move_to([0, 1.2, 0])
        q = M(f"연결 모형은 {b('몇 개')}? 어떻게 읽을까요?", 56).move_to([0, -0.6, 0])
        self.say("연결 모형은 몇 개일까요?", "하나 더 해 볼까요? 연결 모형이 몇 개인지 세어 보고, 두 가지 방법으로 읽어 보세요.")
        self.play(FadeIn(cs, lag_ratio=0.08), FadeIn(q), run_time=1.0)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"{b('9')}개 → {b('아홉')}, {o('구')}", 64).move_to([0, -2.0, 0])
        self.say(f"{b('9')}: 아홉, 구", "5개와 4개, 모두 9개예요. 9는 아홉 또는 구라고 읽어요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
