"""「수학 원리 돋보기」 2학년 54화 — 무늬의 규칙: 반복과 돌리기 (2-2 6단원 규칙 찾기 2~3차시, 화 코드 2-2-6-a)

반복 규칙(색·모양이 되풀이) → 규칙을 수로 바꾸기(빨강 1, 노랑 2) → 색과 모양이 섞인 무늬
→ 돌리기 규칙(시계 방향으로 90°씩) → 늘어나는 규칙 → 나만의 무늬 / 해 볼까요 2문제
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


class G2Ep54(LowScene):
    GRADE, SEM = 2, 2
    EP_NO = 54
    EP_TITLE = "무늬의 규칙: 반복과 돌리기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.repeat()
        self.numbers()
        self.mixed()
        self.rotate_()
        self.grow()
        self.qa("해 볼까요?", "빨강 · 빨강 · 파랑이 되풀이돼요.\n12번째는 무슨 색일까요?", "12번째는?",
                "해 볼까요? 빨강, 빨강, 파랑이 되풀이되는 무늬에서 12번째는 무슨 색일까요?",
                f"3개씩 묶음 → 12는 3의 4배, 묶음의 끝 → {g('파랑')}", f"{g('파랑')}", "세 개씩 한 묶음이에요. 12번째는 넷째 묶음의 마지막이니까 파랑이에요.", qsize=52, asize=50)
        self.practice2()
        self.closing(f"무늬에는 {b('되풀이되는')} 규칙, {o('돌아가는')} 규칙, {g('늘어나는')} 규칙이 있어요\n규칙을 찾으면 다음 무늬를 알 수 있어요",
                     next_preview="2학년 55화 · 쌓은 모양의 규칙")
        self.wait(0.5)

    def repeat(self):
        self.section("되풀이되는 규칙")
        cols = [RED, YELLOW, YELLOW] * 4
        row = VGroup(*[Square(0.7, fill_color=c, fill_opacity=0.9, stroke_color=INK, stroke_width=3) for c in cols]).arrange(RIGHT, buff=0.08).move_to([0, 1.2, 0])
        self.say("빨강, 노랑, 노랑", "바닥 타일 무늬를 볼까요? 빨강, 노랑, 노랑이 되풀이돼요.")
        self.play(LaggedStart(*[FadeIn(x) for x in row], lag_ratio=0.08), run_time=1.0)
        boxes = VGroup(*[SurroundingRectangle(VGroup(*row[k:k + 3]), color=GREEN, buff=0.06) for k in range(0, 12, 3)])
        self.play(Create(boxes), run_time=0.8)
        t = M(f"되풀이되는 마디: {o('빨강 · 노랑 · 노랑')}", 52).move_to([0, -0.5, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def numbers(self):
        self.section("규칙을 수로")
        cols = [RED, YELLOW, YELLOW] * 3
        row = VGroup(*[Square(0.7, fill_color=c, fill_opacity=0.9, stroke_color=INK, stroke_width=3) for c in cols]).arrange(RIGHT, buff=0.08).move_to([0, 1.3, 0])
        nums = VGroup(*[T("1" if c == RED else "2", 50, INK).next_to(row[k], DOWN, buff=0.25) for k, c in enumerate(cols)])
        self.say("빨강은 1, 노랑은 2", "빨강을 1, 노랑을 2로 바꾸면 1, 2, 2, 1, 2, 2 … 규칙을 수로 나타낼 수 있어요.")
        self.play(FadeIn(row), run_time=0.5)
        self.play(LaggedStart(*[FadeIn(n) for n in nums], lag_ratio=0.12), run_time=1.2)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def mixed(self):
        self.section("색과 모양이 함께")
        def sh(k, c):
            if k == "c":
                return Circle(radius=0.36, fill_color=c, fill_opacity=0.9, stroke_color=INK, stroke_width=3)
            return Triangle(fill_color=c, fill_opacity=0.9, stroke_color=INK, stroke_width=3).scale(0.42)
        seq = [("c", BLUE), ("t", BLUE), ("c", ORANGE), ("t", ORANGE)] * 3
        row = VGroup(*[sh(k, c) for k, c in seq]).arrange(RIGHT, buff=0.18).move_to([0, 1.2, 0])
        self.say("모양과 색이 함께 바뀌어요", "이 무늬는 동그라미와 세모가 번갈아 나오고, 색은 파랑 두 개, 주황 두 개씩 바뀌어요.")
        self.play(LaggedStart(*[FadeIn(x) for x in row], lag_ratio=0.08), run_time=1.2)
        t = M(f"모양: ○ △ 되풀이 · 색: {b('파랑 파랑')} {o('주황 주황')} 되풀이", 46).move_to([0, -0.4, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def tile(self):
        sq = Square(1.0, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=3)
        tri = Polygon([-0.5, 0.5, 0], [0.5, 0.5, 0], [-0.5, -0.5, 0], fill_color=GREEN, fill_opacity=0.9, stroke_color=INK, stroke_width=2)
        return VGroup(sq, tri)

    def rotate_(self):
        self.section("돌아가는 규칙")
        ts = VGroup(*[self.tile().rotate(-PI / 2 * k) for k in range(6)]).arrange(RIGHT, buff=0.3).move_to([0, 1.2, 0])
        self.say("시계 방향으로", "이 무늬는 초록 부분이 시계 방향으로 한 번에 직각만큼씩 돌아가요. 네 번 돌면 처음 모양으로 돌아와요.")
        self.play(LaggedStart(*[FadeIn(x) for x in ts], lag_ratio=0.2), run_time=1.2)
        arrows = VGroup(*[Arrow(ts[k].get_top() + UP * 0.05, ts[k + 1].get_top() + UP * 0.05, buff=0.05, color=ORANGE, stroke_width=3, max_tip_length_to_length_ratio=0.25).shift(UP * 0.2) for k in range(5)])
        self.play(FadeIn(arrows), run_time=0.5)
        t = M(f"시계 방향으로 {o('한 칸씩')} 돌아가요 → 4번마다 처음 모양", 46).move_to([0, -0.4, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def grow(self):
        self.section("늘어나는 규칙")
        grp = VGroup()
        for n in range(1, 5):
            grp.add(VGroup(*[Circle(radius=0.2, fill_color=PURPLE, fill_opacity=0.9, stroke_color=INK, stroke_width=2) for _ in range(n)]).arrange(UP, buff=0.06))
        grp.arrange(RIGHT, buff=0.9, aligned_edge=DOWN).move_to([0, 1.0, 0])
        labs = VGroup(*[T(str(n), 40, INK).next_to(grp[n - 1], DOWN, buff=0.25) for n in range(1, 5)])
        labs.align_to(labs[0], DOWN)
        self.say("하나씩 늘어나요", "구슬이 1개, 2개, 3개, 4개로 하나씩 늘어나는 규칙도 있어요. 다음에는 5개가 오겠지요?")
        self.play(LaggedStart(*[FadeIn(x) for x in grp], lag_ratio=0.3), FadeIn(labs), run_time=1.2)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice2(self):
        self.section("해 볼까요? 2")
        ts = VGroup(*[self.tile().rotate(-PI / 2 * k) for k in range(3)])
        q = Square(1.0, stroke_color=ORANGE, stroke_width=5)
        row = VGroup(*ts, q).arrange(RIGHT, buff=0.3).move_to([0, 1.2, 0])
        qt = M(f"{o('□')}에 올 모양은?", 58).move_to([0, -0.3, 0])
        self.say("다음 모양은?", "하나 더 해 볼까요? 돌아가는 규칙이에요. 네모에 올 모양은 어떤 모양일까요?")
        self.play(FadeIn(row), FadeIn(qt), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        ans = self.tile().rotate(-PI / 2 * 3).move_to(q)
        a = M(f"한 번 더 시계 방향으로 → 초록이 {g('왼쪽 아래')}", 52).move_to([0, -1.4, 0])
        self.say("한 칸 더 돌아가요", "시계 방향으로 한 번 더 돌린 모양이에요. 초록 부분이 왼쪽 아래로 가요.")
        self.play(FadeIn(ans), FadeIn(a), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
