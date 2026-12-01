"""「수학 원리 돋보기」 2학년 18화 — 뼘과 클립으로 재기 (2-1 4단원 길이 재기 3차시, 화 코드 2-1-4-b)

뼘·발걸음·클립·지우개로 재기 → 책상 가로가 뼘으로 6번 → 같은 길이를 클립과 지우개로(단위가 짧을수록 잰 횟수가 많다)
→ 잰 횟수로 길이 비교하기 / 해 볼까요 2문제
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
                    tens_ones, unit1)


def span_icon(w=1.0):
    from manim import ArcBetweenPoints
    return VGroup(ArcBetweenPoints([0, 0, 0], [w, 0, 0], angle=-1.2, color=ORANGE, stroke_width=6),
                  Circle(radius=0.06, fill_color=ORANGE, fill_opacity=1, stroke_width=0).move_to([0, 0, 0]),
                  Circle(radius=0.06, fill_color=ORANGE, fill_opacity=1, stroke_width=0).move_to([w, 0, 0]))


class G2Ep18(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 18
    EP_TITLE = "뼘과 클립으로 재기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.units()
        self.desk()
        self.many()
        self.compare()
        self.qa("해 볼까요?", "같은 길이를 클립과 연필로 재었어요.\n어느 것으로 잰 횟수가 더 많을까요?", "잰 횟수가 더 많은 것은?",
                "해 볼까요? 같은 길이를 클립과 연필로 재었어요. 어느 것으로 잰 횟수가 더 많을까요?",
                f"더 짧은 {g('클립')}", f"{g('클립')}", "단위가 짧을수록 여러 번 재야 해요. 클립이 연필보다 짧으니까 클립으로 잰 횟수가 더 많아요.", qsize=56)
        self.qa("해 볼까요? 2", "칠판은 내 뼘으로 9번, 책상은 내 뼘으로 5번이에요.\n어느 것이 더 길까요?", "어느 것이 더 길까요?",
                "하나 더 해 볼까요? 칠판은 내 뼘으로 9번, 책상은 내 뼘으로 5번이에요. 어느 것이 더 길까요?",
                f"같은 뼘으로 더 많이 잰 {g('칠판')}", f"{g('칠판')}", "같은 사람의 뼘으로 재었으니 잰 횟수가 많은 칠판이 더 길어요.", qsize=50, last=True)
        self.closing(f"몸이나 물건을 {b('단위')}로 하여 몇 번인지 세어 길이를 재요\n단위가 짧을수록 잰 횟수가 많아요",
                     next_preview="2학년 19화 · 왜 같은 단위가 필요할까?")
        self.wait(0.5)

    def units(self):
        self.section("무엇으로 잴까요?")
        hand = VGroup(span_icon(1.6), T("뼘", 40, INK)).arrange(DOWN, buff=0.3)
        foot = VGroup(RoundedRectangle(width=0.6, height=1.3, corner_radius=0.3, fill_color="#E9C9A8", fill_opacity=1, stroke_color=INK, stroke_width=3), T("발걸음", 40, INK)).arrange(DOWN, buff=0.3)
        clip = VGroup(RoundedRectangle(width=1.0, height=0.3, corner_radius=0.15, stroke_color="#7A8899", stroke_width=6), T("클립", 40, INK)).arrange(DOWN, buff=0.3)
        er = VGroup(Rectangle(width=1.2, height=0.5, fill_color="#F3A6B5", fill_opacity=1, stroke_color=INK, stroke_width=3), T("지우개", 40, INK)).arrange(DOWN, buff=0.3)
        row = VGroup(hand, foot, clip, er).arrange(RIGHT, buff=1.2, aligned_edge=DOWN).move_to([0, 0.8, 0])
        self.say("우리 몸과 물건", "자가 없을 때는 무엇으로 길이를 잴 수 있을까요? 뼘, 발걸음 같은 몸의 부분이나 클립, 지우개 같은 물건으로 잴 수 있어요.")
        self.play(LaggedStart(*[FadeIn(x, shift=UP * 0.2) for x in row], lag_ratio=0.25), run_time=1.4)
        t = M("엄지와 새끼손가락을 쫙 편 길이가 '한 뼘'", 46).move_to([0, -1.4, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def desk(self):
        self.section("뼘으로 재기")
        desk = Rectangle(width=9.6, height=0.6, fill_color="#C9965F", fill_opacity=1, stroke_color=INK, stroke_width=4).move_to([0, 0.6, 0])
        l = T("책상의 가로", 40, INK).next_to(desk, DOWN, buff=0.3)
        self.say("책상의 가로", "책상의 가로를 뼘으로 재어 볼까요? 끝에서부터 빈틈없이 이어서 재요.")
        self.play(FadeIn(desk), FadeIn(l), run_time=0.6)
        for k in range(6):
            sp = span_icon(1.6).move_to([-4.0 + 1.6 * k, 1.1, 0])
            n = T(str(k + 1), 34, ORANGE).move_to([-4.0 + 1.6 * k, 1.75, 0])
            self.play(Create(sp[0]), FadeIn(sp[1:]), FadeIn(n), run_time=0.35)
        t = M(f"책상의 가로는 뼘으로 {o('6번')}", 56).move_to([0, -1.4, 0])
        self.say("뼘으로 6번", "한 뼘, 두 뼘 … 여섯 뼘. 책상의 가로는 뼘으로 6번이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def many(self):
        self.section("단위에 따라 잰 횟수가 달라요")
        stick = bar(9.0, "#C9965F", 0.4).move_to([0, 1.6, 0])
        er = VGroup(*[Rectangle(width=1.5, height=0.4, fill_color="#F3A6B5", fill_opacity=1, stroke_color=INK, stroke_width=2) for _ in range(6)]).arrange(RIGHT, buff=0).next_to(stick, DOWN, buff=0.15).align_to(stick, LEFT)
        cl = VGroup(*[RoundedRectangle(width=0.75, height=0.26, corner_radius=0.13, stroke_color="#7A8899", stroke_width=5) for _ in range(12)]).arrange(RIGHT, buff=0).next_to(er, DOWN, buff=0.25).align_to(stick, LEFT)
        self.say("지우개와 클립", "같은 막대를 지우개와 클립으로 재어 볼까요?")
        self.play(FadeIn(stick), run_time=0.4)
        self.play(LaggedStart(*[FadeIn(x) for x in er], lag_ratio=0.15), run_time=0.9)
        self.play(LaggedStart(*[FadeIn(x) for x in cl], lag_ratio=0.08), run_time=1.0)
        t = M(f"지우개 {b('6번')} · 클립 {o('12번')}", 58).move_to([0, -0.7, 0])
        t2 = M("단위가 짧을수록 잰 횟수가 많아요", 50).move_to([0, -1.6, 0])
        self.say("짧은 단위는 여러 번", "지우개로는 6번, 클립으로는 12번이에요. 클립이 더 짧아서 더 여러 번 재야 해요.")
        self.play(FadeIn(t), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def compare(self):
        self.section("잰 횟수로 비교하기")
        t1 = M("같은 클립으로 재었어요", 52).move_to([0, 1.7, 0])
        r1 = VGroup(T("필통", 40, INK), VGroup(*[RoundedRectangle(width=0.7, height=0.26, corner_radius=0.13, stroke_color="#7A8899", stroke_width=5) for _ in range(8)]).arrange(RIGHT, buff=0), T("8번", 40, BLUE)).arrange(RIGHT, buff=0.4)
        r2 = VGroup(T("공책", 40, INK), VGroup(*[RoundedRectangle(width=0.7, height=0.26, corner_radius=0.13, stroke_color="#7A8899", stroke_width=5) for _ in range(6)]).arrange(RIGHT, buff=0), T("6번", 40, ORANGE)).arrange(RIGHT, buff=0.4)
        rows = VGroup(r1, r2).arrange(DOWN, buff=0.45, aligned_edge=LEFT).move_to([0, 0.4, 0])
        self.say("필통 8번, 공책 6번", "같은 클립으로 재었더니 필통은 8번, 공책은 6번이에요.")
        self.play(FadeIn(t1), FadeIn(rows), run_time=0.8)
        t = M(f"같은 단위로 재면 횟수가 많은 {b('필통')}이 더 길어요", 48).move_to([0, -1.4, 0])
        self.say("필통이 더 길어요", "같은 단위로 재었으니 잰 횟수가 많은 필통이 더 길어요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)
