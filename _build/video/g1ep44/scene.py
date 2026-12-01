"""「수학 원리 돋보기」 1학년 44화 — 무늬에서 규칙 찾기 (1-2 5단원 규칙 찾기 2차시, 화 코드 1-2-5-a)

생활 속 반복(신호등·횡단보도·목걸이) → 되풀이되는 마디 찾기(빨강·파랑, 빨강·파랑 …) → 규칙 말로 설명하기
→ 다음에 올 것 알아맞히기 → 규칙에 따라 늘어놓기 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Circle, Create, FadeIn, FadeOut, Indicate, LaggedStart, Rectangle, Square, SurroundingRectangle, Triangle,
                   VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW, dot


def bead(c, r=0.32):
    return dot(c, r)


def shape(k, s=0.7):
    if k == "s":
        return Square(s, fill_color=ORANGE, fill_opacity=0.9, stroke_color=INK, stroke_width=3)
    if k == "t":
        return Triangle(fill_color=BLUE, fill_opacity=0.9, stroke_color=INK, stroke_width=3).scale(s * 0.55)
    return Circle(radius=s * 0.45, fill_color=GREEN, fill_opacity=0.9, stroke_color=INK, stroke_width=3)


class G1Ep44(LowScene):
    GRADE, SEM = 1, 2
    EP_NO = 44
    EP_TITLE = "무늬에서 규칙 찾기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.life()
        self.necklace()
        self.next_one()
        self.arrange()
        self.practice()
        self.practice2()
        self.closing(f"규칙은 {b('되풀이되는 마디')}를 찾으면 보여요\n마디를 알면 {o('다음에 올 것')}을 알 수 있어요",
                     next_preview="1학년 45화 · 나만의 규칙 만들기")
        self.wait(0.5)

    def life(self):
        self.section("생활 속 규칙")
        cross = VGroup(*[Rectangle(width=0.6, height=2.2, fill_color="#FFFFFF" if k % 2 == 0 else "#444444", fill_opacity=1, stroke_width=0) for k in range(10)]).arrange(RIGHT, buff=0).move_to([-2.8, 0.6, 0])
        light = VGroup(*[Circle(radius=0.38, fill_color=c, fill_opacity=1, stroke_color=INK, stroke_width=3) for c in (RED, YELLOW, GREEN)]).arrange(RIGHT, buff=0.2)
        frame = Rectangle(width=light.width + 0.4, height=1.1, fill_color=INK, fill_opacity=1, stroke_width=0).move_to(light)
        tl = VGroup(frame, light).move_to([3.6, 0.6, 0])
        l1 = T("횡단보도", 38, INK).next_to(cross, DOWN, buff=0.3)
        l2 = T("신호등", 38, INK).next_to(tl, DOWN, buff=0.3)
        self.say("우리 주변의 규칙", "우리 주변에는 일정하게 되풀이되는 것이 많아요. 횡단보도는 흰색과 검은색이 되풀이되고, 신호등은 빨강, 노랑, 초록 불이 차례로 켜져요.")
        self.play(FadeIn(cross), FadeIn(l1), run_time=0.7)
        self.play(FadeIn(tl), FadeIn(l2), run_time=0.7)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def necklace(self):
        self.section("되풀이되는 마디")
        cols = [RED, BLUE] * 6
        bs = VGroup(*[bead(c) for c in cols]).arrange(RIGHT, buff=0.22).move_to([0, 1.0, 0])
        self.say("목걸이 구슬", "목걸이의 구슬을 볼까요? 빨강, 파랑, 빨강, 파랑 …")
        self.play(LaggedStart(*[FadeIn(x) for x in bs], lag_ratio=0.08), run_time=1.2)
        boxes = VGroup(*[SurroundingRectangle(VGroup(bs[k], bs[k + 1]), color=GREEN, buff=0.08) for k in range(0, 12, 2)])
        t = M(f"{o('빨강')}, {b('파랑')}이 {g('되풀이')}돼요", 56).move_to([0, -0.6, 0])
        self.say("빨강, 파랑이 되풀이돼요", "빨강과 파랑 두 개가 한 묶음이 되어 계속 되풀이돼요. 이렇게 되풀이되는 묶음을 찾으면 규칙이 보여요.")
        self.play(LaggedStart(*[Create(x) for x in boxes], lag_ratio=0.15), FadeIn(t), run_time=1.2)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def next_one(self):
        self.section("다음에 올 것은?")
        seq = "stcstcstc"
        objs = VGroup(*[shape(k) for k in seq]).arrange(RIGHT, buff=0.3).move_to([-0.8, 1.0, 0])
        q = Square(0.8, stroke_color=ORANGE, stroke_width=5).next_to(objs, RIGHT, buff=0.3)
        qm = T("?", 60, ORANGE).move_to(q)
        self.say("□, △, ○이 되풀이돼요", "네모, 세모, 동그라미, 네모, 세모, 동그라미 … 다음에 올 모양은 무엇일까요?")
        self.play(FadeIn(objs, lag_ratio=0.1), FadeIn(q), FadeIn(qm), run_time=1.2)
        self.wait(1.2)
        ans = shape("s").move_to(q)
        t = M(f"□ △ ○ 다음은 다시 {o('□')}", 56).move_to([0, -0.8, 0])
        self.say("다시 □", "네모, 세모, 동그라미가 한 묶음이니까 그다음은 다시 네모예요.")
        self.play(FadeOut(qm), FadeIn(ans, scale=1.4), FadeIn(t), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def arrange(self):
        self.section("규칙에 따라 늘어놓기")
        rule = M(f"규칙: {o('노랑')}, {o('노랑')}, {b('보라')}", 56).move_to([0, 1.8, 0])
        cols = [YELLOW, YELLOW, PURPLE] * 4
        bs = VGroup(*[bead(c, 0.34) for c in cols]).arrange(RIGHT, buff=0.22).move_to([0, 0.3, 0])
        self.say("노랑, 노랑, 보라를 되풀이해요", "이번에는 규칙을 정해서 구슬을 늘어놓아 볼까요? 노랑, 노랑, 보라를 되풀이해요.")
        self.play(FadeIn(rule), run_time=0.5)
        self.play(LaggedStart(*[FadeIn(x, shift=DOWN * 0.2) for x in bs], lag_ratio=0.12), run_time=1.6)
        t = M(f"세 개가 한 묶음 → 4번 되풀이했어요", 50).move_to([0, -1.4, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        cols = [GREEN, GREEN, RED, GREEN, GREEN, RED, GREEN]
        bs = VGroup(*[bead(c) for c in cols]).arrange(RIGHT, buff=0.25).move_to([-0.6, 1.0, 0])
        q = Square(0.75, stroke_color=ORANGE, stroke_width=5).next_to(bs, RIGHT, buff=0.25)
        t = M(f"{o('□')}에 올 구슬은 무슨 색?", 60).move_to([0, -0.7, 0])
        self.say("□에 올 구슬은?", "해 볼까요? 네모에 올 구슬은 무슨 색일까요?")
        self.play(FadeIn(bs), FadeIn(q), FadeIn(t), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"초록, 초록, 빨강이 되풀이 → {g('초록')}", 58).move_to([0, -1.8, 0])
        self.say(f"{g('초록')}", "초록, 초록, 빨강이 되풀이돼요. 초록 다음에 초록이 한 번 더 오니까 초록이에요.")
        self.play(FadeIn(bead(GREEN).move_to(q)), FadeIn(a), run_time=0.6)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        seq = "ttcttct"
        objs = VGroup(*[shape(k) for k in seq]).arrange(RIGHT, buff=0.3).move_to([0, 1.0, 0])
        t = M(f"되풀이되는 마디를 말해 보세요", 58).move_to([0, -0.6, 0])
        self.say("규칙을 말해 보세요", "하나 더 해 볼까요? 이 무늬에서 되풀이되는 마디를 말로 설명해 보세요.")
        self.play(FadeIn(objs, lag_ratio=0.1), FadeIn(t), run_time=0.8)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"{b('△, △, ○')}가 되풀이돼요", 62).move_to([0, -1.8, 0])
        self.say("세모, 세모, 동그라미", "세모, 세모, 동그라미가 되풀이돼요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
