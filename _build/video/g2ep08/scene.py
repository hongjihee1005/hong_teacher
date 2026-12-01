"""「수학 원리 돋보기」 2학년 8화 — 쌓기나무로 모양 만들기 (2-1 2단원 여러 가지 도형 6~7차시, 화 코드 2-1-2-c)

쌓기나무 살펴보기 → 위치를 나타내는 말(위·아래·앞·뒤·오른쪽·왼쪽) → 설명을 듣고 똑같이 쌓기
→ 쌓기나무 3개로 여러 가지 모양, 4개·5개로 만들고 설명하기 / 해 볼까요 2문제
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


def icube(x, y, z, col="#F2C230", s=0.8, origin=(0, 0)):
    """비스듬히 본 쌓기나무 한 개: x 오른쪽, y 뒤(오른쪽 위로), z 위"""
    dx, dy = 0.45 * s, 0.3 * s
    ox = origin[0] + x * s + y * dx
    oy = origin[1] + z * s + y * dy
    f = Square(s, fill_color=col, fill_opacity=1, stroke_color=INK, stroke_width=3).move_to([ox, oy, 0])
    top = poly([(ox - s / 2, oy + s / 2), (ox + s / 2, oy + s / 2), (ox + s / 2 + dx, oy + s / 2 + dy), (ox - s / 2 + dx, oy + s / 2 + dy)], col, 1, 3)
    top.set_fill(col, 1).set_color(INK).set_fill(col, 1)
    side = poly([(ox + s / 2, oy - s / 2), (ox + s / 2 + dx, oy - s / 2 + dy), (ox + s / 2 + dx, oy + s / 2 + dy), (ox + s / 2, oy + s / 2)], col, 1, 3)
    top.set_fill(opacity=1); side.set_fill(opacity=1)
    side.set_fill(col).set_sheen(-0.4, DOWN)
    return VGroup(side, top, f)


def stack(cells, s=0.8, origin=(0, 0), cols=None):
    """cells: [(x, y, z)] — 뒤·아래부터 그려야 가려짐이 맞음"""
    order = sorted(range(len(cells)), key=lambda k: (-cells[k][1], cells[k][2], cells[k][0]))
    g_ = VGroup()
    for k in order:
        c = cols[k] if cols else "#F2C230"
        g_.add(icube(*cells[k], col=c, s=s, origin=origin))
    return g_


class G2Ep08(LowScene):
    GRADE, SEM = 2, 1
    EP_NO = 8
    EP_TITLE = "쌓기나무로 모양 만들기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.look()
        self.words()
        self.listen()
        self.three()
        self.more()
        self.practice()
        self.qa("해 볼까요? 2", "빨간 쌓기나무의 위에 1개,\n오른쪽에 1개를 놓으면\n모두 몇 개일까요?", "설명대로 쌓으면?",
                "하나 더 해 볼까요? 빨간 쌓기나무가 하나 있어요. 그 위에 1개, 오른쪽에 1개를 놓으면 쌓기나무는 모두 몇 개일까요?",
                f"1 + 1 + 1 = {g('3')}개", f"{g('3')}개", "빨간 쌓기나무 1개, 위에 1개, 오른쪽에 1개. 모두 3개예요. ㄴ자를 거꾸로 한 모양이 돼요.",
                qsize=56, qy=0.9, ay=-1.4, last=True)
        self.closing(f"쌓기나무의 자리는 {b('위')} · {b('앞')} · {o('오른쪽')} · {o('왼쪽')}으로 설명해요\n설명을 잘 들으면 똑같이 쌓을 수 있어요",
                     next_preview="2학년 9화 · (두 자리 수) + (한 자리 수), 받아올림")
        self.wait(0.5)

    def look(self):
        self.section("쌓기나무 살펴보기")
        c = icube(0, 0, 0, s=1.8).move_to([-2.5, 0.6, 0])
        self.say("쌓기나무", "쌓기나무는 모든 면이 똑같은 정사각형인 나무 조각이에요. 위로, 옆으로 마음껏 쌓을 수 있어요.")
        self.play(FadeIn(c, scale=0.8), run_time=0.7)
        t = M("어느 쪽으로 놓아도\n모양이 똑같아요", 54).move_to([2.6, 0.6, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def words(self):
        self.section("위치를 나타내는 말")
        cells = [(0, 0, 0), (1, 0, 0), (-1, 0, 0), (0, 0, 1)]
        cols = [RED, BLUE, GREEN, ORANGE]
        st = stack(cells, 1.0, (0, 0.3), cols)
        st.move_to([-3.0, 0.6, 0])
        self.say("빨간 쌓기나무를 기준으로", "빨간 쌓기나무를 기준으로 다른 쌓기나무의 자리를 말해 볼까요?")
        self.play(FadeIn(st, lag_ratio=0.15), run_time=1.0)
        t = M(f"{b('파랑')}: 빨강의 오른쪽\n{g('초록')}: 빨강의 왼쪽\n{o('주황')}: 빨강의 위", 50).move_to([2.8, 0.6, 0])
        self.say("오른쪽, 왼쪽, 위", "파란 쌓기나무는 빨강의 오른쪽, 초록은 왼쪽, 주황은 위에 있어요. 오른쪽과 왼쪽은 쌓기나무를 보는 내 쪽을 기준으로 말해요. 내 쪽에 가까우면 앞, 먼 쪽은 뒤라고 해요.")
        self.play(FadeIn(t), run_time=0.6)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def listen(self):
        self.section("설명 듣고 쌓기")
        t = M("\"1층에 2개를 나란히 놓고,\n왼쪽 쌓기나무 위에 1개를 놓아요\"", 48).move_to([0, 1.6, 0])
        self.say("친구의 설명", "친구가 이렇게 설명했어요. 1층에 2개를 나란히 놓고, 왼쪽 쌓기나무 위에 1개를 놓아요.")
        self.play(FadeIn(t), run_time=0.6)
        steps = [[(0, 0, 0)], [(0, 0, 0), (1, 0, 0)], [(0, 0, 0), (1, 0, 0), (0, 0, 1)]]
        prev = None
        for cells in steps:
            st = stack(cells, 0.85, (0, 0)).move_to([0, -0.5, 0])
            st.align_to([0, -1.6, 0], DOWN)
            if prev is None:
                self.play(FadeIn(st), run_time=0.5)
            else:
                self.play(Transform(prev, st), run_time=0.6)
                st = prev
            prev = st
        self.say("똑같이 쌓았어요", "하나씩 따라 쌓으면 친구와 똑같은 모양이 돼요. 몇 층인지, 어느 쪽인지를 함께 말하면 설명이 분명해져요.")
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def three(self):
        self.section("쌓기나무 3개로")
        shapes = [[(0, 0, 0), (1, 0, 0), (2, 0, 0)], [(0, 0, 0), (0, 0, 1), (0, 0, 2)], [(0, 0, 0), (1, 0, 0), (0, 0, 1)], [(0, 0, 0), (1, 0, 0), (1, 1, 0)]]
        gs = VGroup(*[stack(c, 0.6) for c in shapes]).arrange(RIGHT, buff=1.5, aligned_edge=DOWN).move_to([0, 0.9, 0])
        names = ["옆으로 나란히", "위로 3층", "ㄴ 모양", "꺾인 모양"]
        labs = VGroup(*[T(names[k], 34, INK).move_to([gs[k].get_x(), -0.3, 0]) for k in range(4)])
        labs.align_to(labs[0], DOWN)
        self.say("여러 가지 모양", "쌓기나무 3개로도 여러 가지 모양을 만들 수 있어요. 옆으로 나란히, 위로 3층, ㄴ 모양, 꺾인 모양 …")
        self.play(LaggedStart(*[FadeIn(x) for x in gs], lag_ratio=0.3), FadeIn(labs), run_time=1.4)
        t = M("만든 모양을 위치를 나타내는 말로 설명해요", 48).move_to([0, -1.6, 0])
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def more(self):
        self.section("4개, 5개로")
        a = stack([(0, 0, 0), (1, 0, 0), (2, 0, 0), (1, 0, 1)], 0.7).move_to([-3.2, 0.8, 0])
        c = stack([(0, 0, 0), (1, 0, 0), (2, 0, 0), (0, 0, 1), (2, 0, 1)], 0.7).move_to([3.0, 0.8, 0])
        la = T("4개: 가운데 위에 1개", 36, INK).next_to(a, DOWN, buff=0.35)
        lc = T("5개: 양 끝 위에 1개씩", 36, INK).next_to(c, DOWN, buff=0.35)
        self.say("4개, 5개", "쌓기나무 4개, 5개로도 모양을 만들어 설명해 봐요. 여러 모양을 모아 마을을 꾸밀 수도 있어요.")
        self.play(FadeIn(a), FadeIn(la), run_time=0.7)
        self.play(FadeIn(c), FadeIn(lc), run_time=0.7)
        self.wait(1.6)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        st = stack([(0, 0, 0), (1, 0, 0), (2, 0, 0), (0, 0, 1), (0, 0, 2)], 0.75).move_to([0, 1.1, 0])
        q = M("쌓기나무는 모두 몇 개일까요?", 58).move_to([0, -0.8, 0])
        self.say("모두 몇 개?", "해 볼까요? 이 모양을 만드는 데 쌓기나무가 모두 몇 개 필요할까요?")
        self.play(FadeIn(st), FadeIn(q), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"1층 3개 + 위로 2개 = {g('5')}개", 58).move_to([0, -1.7, 0])
        self.say(f"{g('5')}개", "1층에 3개, 왼쪽 쌓기나무 위로 2개가 더 있어요. 모두 5개예요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
