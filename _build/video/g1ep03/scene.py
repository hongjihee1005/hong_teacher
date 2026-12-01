"""「수학 원리 돋보기」 1학년 3화 — 몇째일까? 수의 순서 (1-1 1단원 9까지의 수 6~7차시, 화 코드 1-1-1-c)

복도에 줄 선 친구들 → 앞에서부터 첫째·둘째 … 아홉째 → 왼쪽에서·오른쪽에서 세면 몇째가 달라짐
→ '셋'(개수)과 '셋째'(차례)의 차이 → 1부터 9까지 수의 순서, 거꾸로 세기 / 해 볼까요: 오른쪽에서 둘째
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, SurroundingRectangle, VGroup, Write

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, kid
from manim import Arrow, Circle, RoundedRectangle

ORD = ["첫째", "둘째", "셋째", "넷째", "다섯째", "여섯째", "일곱째", "여덟째", "아홉째"]
COLS = [BLUE, ORANGE, GREEN, RED, PURPLE, BLUE, ORANGE, GREEN, RED]


def line_of(n=9, s=1.05, y=1.0, buff=0.75):
    return VGroup(*[kid(COLS[k], s) for k in range(n)]).arrange(RIGHT, buff=buff).move_to([0, y, 0])


class G1Ep03(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 3
    EP_TITLE = "몇째일까? 수의 순서"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.order()
        self.two_sides()
        self.count_vs_order()
        self.sequence()
        self.follow()
        self.cards()
        self.practice()
        self.practice2()
        self.closing(f"차례는 {o('첫째, 둘째, 셋째')} …로 나타내요\n어느 쪽에서 세는지에 따라 몇째가 달라져요",
                     next_preview="1학년 4화 · 1만큼 더 큰 수, 1만큼 더 작은 수")
        self.wait(0.5)

    def order(self):
        self.section("줄 서기")
        kids = line_of()
        front = T("앞 ◀", 40, SOFT).next_to(kids, LEFT, buff=0.35)
        self.say("복도에 줄을 섰어요", "학교 탐방을 가려고 친구들이 복도에 줄을 섰어요. 앞에서부터 차례를 세어 볼까요?")
        self.play(LaggedStart(*[FadeIn(k, shift=LEFT * 0.3) for k in kids], lag_ratio=0.1), FadeIn(front), run_time=1.4)
        labs = VGroup(*[T(ORD[k], 30, GREEN).next_to(kids[k], DOWN, buff=0.3) for k in range(9)])
        self.say(f"{o('첫째, 둘째, 셋째')} …", "첫째, 둘째, 셋째, 넷째, 다섯째, 여섯째, 일곱째, 여덟째, 아홉째.")
        self.play(LaggedStart(*[FadeIn(l, shift=UP * 0.15) for l in labs], lag_ratio=0.18), run_time=2.2)
        self.wait(1.0)
        self.settle()
        clear_stage(self, 0.5)

    def two_sides(self):
        self.section("왼쪽에서? 오른쪽에서?")
        kids = line_of(6, 1.2, 0.8, 0.95)
        star = kids[1]
        mark = SurroundingRectangle(star, color=ORANGE, buff=0.12)
        self.say("이 친구는 몇째일까요?", "주황색 옷을 입은 친구는 몇째일까요?")
        self.play(FadeIn(kids, lag_ratio=0.1), run_time=0.8)
        self.play(Create(mark), run_time=0.5)
        lefts = VGroup(*[T(ORD[k], 34, BLUE).next_to(kids[k], DOWN, buff=0.3) for k in range(2)])
        rights = VGroup(*[T(ORD[k], 32, GREEN).next_to(kids[5 - k], UP, buff=0.3) for k in range(5)])
        t1 = M(f"왼쪽에서 {b('둘째')}", 54).move_to([-3.2, -2.0, 0])
        t2 = M(f"오른쪽에서 {g('다섯째')}", 54).move_to([3.2, -2.0, 0])
        self.say(f"왼쪽에서 세면 {b('둘째')}", "왼쪽에서 세면 첫째, 둘째. 왼쪽에서 둘째예요.")
        self.play(LaggedStart(*[FadeIn(l) for l in lefts], lag_ratio=0.4), FadeIn(t1), run_time=1.0)
        self.say(f"오른쪽에서 세면 {g('다섯째')}", "오른쪽에서 세면 첫째, 둘째, 셋째, 넷째, 다섯째. 오른쪽에서 다섯째예요. 어느 쪽에서 세는지 꼭 말해야 해요.")
        self.play(LaggedStart(*[FadeIn(l) for l in rights], lag_ratio=0.3), FadeIn(t2), run_time=1.4)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def count_vs_order(self):
        self.section("셋과 셋째")
        kids = line_of(6, 1.2, 1.2, 0.95)
        three = SurroundingRectangle(VGroup(*kids[:3]), color=BLUE, buff=0.15)
        third = SurroundingRectangle(kids[2], color=ORANGE, buff=0.06, stroke_width=8)
        self.play(FadeIn(kids, lag_ratio=0.1), run_time=0.7)
        t1 = M(f"왼쪽에서 {b('셋')} → 세 명 모두", 52).move_to([0, -0.6, 0])
        self.say(f"{b('셋')}은 세 명 모두", "왼쪽에서 셋은 첫째, 둘째, 셋째 친구 세 명 모두예요.")
        self.play(Create(three), FadeIn(t1), run_time=0.8)
        self.wait(0.8)
        t2 = M(f"왼쪽에서 {o('셋째')} → 한 명만", 52).move_to([0, -1.6, 0])
        self.say(f"{o('셋째')}는 한 명만", "왼쪽에서 셋째는 세 번째에 선 친구 한 명만이에요. 셋은 몇 명인지, 셋째는 몇 번째인지를 나타내요.")
        self.play(Create(third), FadeIn(t2), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def sequence(self):
        self.section("수의 순서")
        nums = VGroup(*[T(str(k), 80, BLUE) for k in range(1, 10)]).arrange(RIGHT, buff=0.55).move_to([0, 0.9, 0])
        self.say("1부터 9까지 순서대로", "수에도 순서가 있어요. 1, 2, 3, 4, 5, 6, 7, 8, 9.")
        self.play(LaggedStart(*[FadeIn(n, shift=UP * 0.2) for n in nums], lag_ratio=0.15), run_time=1.6)
        back = VGroup(*[T(str(k), 80, ORANGE) for k in range(9, 0, -1)]).arrange(RIGHT, buff=0.55).move_to([0, -1.2, 0])
        self.say(f"거꾸로 세면 {o('9, 8, 7')} …", "거꾸로 세어 볼까요? 9, 8, 7, 6, 5, 4, 3, 2, 1.")
        self.play(LaggedStart(*[FadeIn(n, shift=UP * 0.2) for n in back], lag_ratio=0.15), run_time=1.6)
        self.wait(1.0)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        kids = line_of(7, 1.15, 1.1, 0.8)
        q = M(f"오른쪽에서 {o('둘째')} 친구는 무슨 색 옷?", 56).move_to([0, -1.0, 0])
        self.say("오른쪽에서 둘째는?", "해 볼까요? 오른쪽에서 둘째 친구는 무슨 색 옷을 입었을까요?")
        self.play(FadeIn(kids, lag_ratio=0.1), FadeIn(q), run_time=0.9)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        labs = VGroup(*[T(ORD[k], 34, GREEN).next_to(kids[6 - k], UP, buff=0.3) for k in range(2)])
        box = SurroundingRectangle(kids[5], color=ORANGE, buff=0.1, stroke_width=8)
        a = M(f"오른쪽에서 첫째, 둘째 → {b('파란색')}", 54).move_to([0, -2.2, 0])
        self.say(f"{b('파란색')}", "오른쪽에서부터 첫째, 둘째. 둘째 친구는 파란색 옷을 입었어요.")
        self.play(FadeIn(labs, lag_ratio=0.3), Create(box), FadeIn(a), run_time=1.0)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()

    def follow(self):
        self.section("수 따라가기 놀이")
        import random
        rnd = random.Random(3)
        pos = [(-5.0, 1.6), (-3.2, -0.4), (-1.6, 1.8), (-0.2, -0.2), (1.4, 1.6), (2.4, -0.9), (3.8, 1.2), (5.0, -0.5), (5.6, 1.9)]
        nodes = VGroup(*[VGroup(Circle(radius=0.42, fill_color="#FFFFFF", fill_opacity=1, stroke_color=INK, stroke_width=4),
                                T(str(k + 1), 46, BLUE)).move_to([x, y, 0]) for k, (x, y) in enumerate(pos)])
        for nd in nodes:
            nd[1].move_to(nd[0])
        self.say("1부터 9까지 차례로 따라가요", "수 따라가기 놀이예요. 1부터 9까지 수의 순서대로 길을 따라가 볼까요?")
        self.play(FadeIn(nodes, lag_ratio=0.08), run_time=1.0)
        arrows = VGroup()
        for k in range(8):
            ar = Arrow(nodes[k].get_center(), nodes[k + 1].get_center(), buff=0.48, color=ORANGE, stroke_width=6, max_tip_length_to_length_ratio=0.18)
            arrows.add(ar)
            self.play(Create(ar), Indicate(nodes[k + 1], color=GREEN, scale_factor=1.2), run_time=0.45)
        self.say("1, 2, 3 … 9 도착!", "1, 2, 3, 4, 5, 6, 7, 8, 9. 수의 순서를 알면 길을 잃지 않아요.")
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def cards(self):
        self.section("수 카드 놓기")
        vals = [1, 2, 3, None, 5, 6, None, 8, 9]
        cards = VGroup()
        for v in vals:
            box = RoundedRectangle(width=1.05, height=1.4, corner_radius=0.15, fill_color="#FFFFFF", fill_opacity=1,
                                   stroke_color=INK if v else ORANGE, stroke_width=4)
            cards.add(VGroup(box, T(str(v) if v else "?", 60, BLUE if v else ORANGE).move_to(box)))
        cards.arrange(RIGHT, buff=0.28).move_to([0, 0.8, 0])
        self.say("빈 곳에 들어갈 수 카드는?", "수 카드를 순서대로 놓았는데 두 장이 비었어요. 빈 곳에 들어갈 수는 무엇일까요?")
        self.play(LaggedStart(*[FadeIn(c, shift=UP * 0.2) for c in cards], lag_ratio=0.1), run_time=1.2)
        self.wait(0.8)
        for i, v in ((3, 4), (6, 7)):
            new = T(str(v), 60, GREEN).move_to(cards[i][0])
            self.play(cards[i][1].animate.become(new), cards[i][0].animate.set_stroke(GREEN), run_time=0.5)
        t = M(f"3 다음은 {g('4')}, 6 다음은 {g('7')}", 56).move_to([0, -1.5, 0])
        self.say(f"3 다음 {g('4')}, 6 다음 {g('7')}", "3 다음은 4, 6 다음은 7이에요. 앞의 수 바로 다음 수를 넣으면 돼요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.5)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"5 → 6 → {o('□')} → 8 → 9", 90).move_to([0, 1.0, 0])
        q2 = M(f"{o('□')}에 들어갈 수는?", 56).move_to([0, -0.6, 0])
        self.say("□에 들어갈 수는?", "하나 더 해 볼까요? 5, 6, 네모, 8, 9. 네모에 들어갈 수는 무엇일까요?")
        self.play(FadeIn(q), FadeIn(q2), run_time=0.7)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"6 다음, 8 앞 → {g('7')}", 64).move_to([0, -2.0, 0])
        self.say(f"{g('7')}", "6 바로 다음이고 8 바로 앞이니까 7이에요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
