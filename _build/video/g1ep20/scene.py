"""「수학 원리 돋보기」 1학년 20화 — 어느 그릇에 더 많이 들어갈까? (1-1 4단원 비교하기 5차시, 화 코드 1-1-4-d)

담을 수 있는 양(들이) — 그릇 크기로 보기 → 한 그릇에 물을 가득 채워 다른 그릇에 옮겨 붓기(넘치면 처음 그릇이 더 많이)
→ '더 많다 / 더 적다' → 같은 그릇에 담긴 물의 높이로 견주기 → 세 그릇: 가장 많다·가장 적다 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, Line, Polygon, Rectangle, SurroundingRectangle,
                   VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, YELLOW

WATER = "#7EC8F0"


def cup(w, h, fill=0.0, x=0.0, y=0.0):
    """그릇(위가 열린 네모)과 물(fill: 0~1)"""
    wall = VGroup(Line([-w / 2, h / 2, 0], [-w / 2, -h / 2, 0]), Line([-w / 2, -h / 2, 0], [w / 2, -h / 2, 0]), Line([w / 2, -h / 2, 0], [w / 2, h / 2, 0]))
    wall.set_stroke(INK, 6)
    wat = Rectangle(width=w - 0.08, height=max(h * fill, 0.001), fill_color=WATER, fill_opacity=0.95 if fill > 0 else 0, stroke_width=0)
    wat.move_to([0, -h / 2 + h * fill / 2, 0])
    g_ = VGroup(wat, wall)
    g_.move_to([x, y, 0], aligned_edge=DOWN)
    return g_


class G1Ep20(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 20
    EP_TITLE = "어느 그릇에 더 많이 들어갈까?"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.eyes()
        self.pour()
        self.levels()
        self.three()
        self.practice()
        self.practice2()
        self.closing(f"들이는 {b('가득 채워 옮겨 부어')} 견주어요\n넘치면 처음 그릇이 더 많이 들어가요 · 더 많다 · 더 적다",
                     next_preview="1학년 21화 · 10은 어떤 수일까?")
        self.wait(0.5)

    def eyes(self):
        self.section("담을 수 있는 양")
        a = cup(2.6, 2.4, 0, -3.0, -1.9)
        c = cup(1.2, 1.2, 0, 3.0, -1.9)
        l1 = T("양동이", 40, INK).next_to(a, UP, buff=0.3)
        l2 = T("컵", 40, INK).next_to(c, UP, buff=0.3)
        self.say("어느 그릇에 물이 더 많이 들어갈까요?", "양동이와 컵이 있어요. 어느 그릇에 물을 더 많이 담을 수 있을까요?")
        self.play(FadeIn(a), FadeIn(c), FadeIn(l1), FadeIn(l2), run_time=0.7)
        t = M(f"양동이에 {b('더 많이')} 들어가요", 56).move_to([0, 2.2, 0])
        self.say(f"{b('더 많이')} 들어가요", "크기 차이가 크면 눈으로 보아도 알 수 있어요. 양동이에 물이 더 많이 들어가요. 컵에는 더 적게 들어가요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def pour(self):
        self.section("옮겨 부어 보기")
        a = cup(1.4, 2.6, 1.0, -3.0, -1.6)
        c = cup(2.2, 1.6, 0.0, 2.6, -1.6)
        l1 = T("가", 44, INK).next_to(a, UP, buff=0.3)
        l2 = T("나", 44, INK).next_to(c, UP, buff=0.3)
        self.say("모양이 달라 헷갈려요", "가는 길쭉하고, 나는 넓적해요. 어느 그릇에 더 많이 들어갈지 헷갈려요.")
        self.play(FadeIn(a), FadeIn(c), FadeIn(l1), FadeIn(l2), run_time=0.7)
        self.say("가에 물을 가득 채워 나에 부어요", "가에 물을 가득 채운 다음, 나에 옮겨 부어 볼까요?")
        a2 = cup(1.4, 2.6, 0.0, -3.0, -1.6)
        c2 = cup(2.2, 1.6, 1.0, 2.6, -1.6)
        spill = Polygon([3.7, -0.0, 0], [4.4, -1.6, 0], [3.7, -1.6, 0], fill_color=WATER, fill_opacity=0.8, stroke_width=0)
        self.play(a.animate.become(a2), c.animate.become(c2), run_time=1.4)
        self.play(FadeIn(spill), run_time=0.5)
        t = M(f"넘쳤어요 → {b('가')}에 더 많이 들어가요", 54).move_to([0, 2.2, 0])
        self.play(l1.animate.next_to(a2, UP, buff=0.2), l2.animate.next_to(c2, UP, buff=0.2), run_time=0.4)
        self.say(f"넘치면 {b('가')}가 더 많이", "나가 가득 차고 물이 넘쳤어요. 그러니까 가에 물이 더 많이 들어가요. 나에는 더 적게 들어가요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def levels(self):
        self.section("같은 그릇에 담긴 물")
        cups = VGroup(*[cup(1.4, 2.4, f, -3.0 + k * 3.0, -1.4) for k, f in enumerate([0.75, 0.35, 0.55])])
        labs = VGroup(*[T(n, 44, INK).next_to(cups[k], UP, buff=0.3) for k, n in enumerate(["가", "나", "다"])])
        self.say("똑같은 컵에 담긴 물", "똑같은 컵 세 개에 물이 담겨 있어요. 담긴 물의 양을 견주어 볼까요?")
        self.play(FadeIn(cups), FadeIn(labs), run_time=0.7)
        t = M(f"물의 높이가 높은 가가 {b('가장 많아요')} · 나가 {o('가장 적어요')}", 50).move_to([0, 2.3, 0])
        self.say(f"높이를 보면 알아요", "그릇이 똑같으면 물의 높이를 보면 돼요. 가가 가장 많고, 나가 가장 적어요.")
        self.play(FadeIn(t), Indicate(cups[0], color=BLUE), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def three(self):
        self.section("세 그릇 견주기")
        cups = VGroup(cup(1.0, 1.0, 0, -3.6, -1.4), cup(2.0, 2.2, 0, 0.0, -1.4), cup(1.4, 1.6, 0, 3.6, -1.4))
        labs = VGroup(*[T(n, 38, INK).next_to(cups[k], UP, buff=0.3) for k, n in enumerate(["요구르트 병", "냄비", "물병"])])
        self.say("세 그릇에 담을 수 있는 양", "요구르트 병, 냄비, 물병 가운데 어느 것에 물을 가장 많이 담을 수 있을까요?")
        self.play(FadeIn(cups), FadeIn(labs), run_time=0.7)
        t = M(f"냄비가 {b('가장 많이')} · 요구르트 병이 {o('가장 적게')} 들어가요", 48).move_to([0, 2.4, 0])
        self.say(f"{b('가장 많다')}, {o('가장 적다')}", "냄비에 가장 많이 들어가고, 요구르트 병에 가장 적게 들어가요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        a = cup(1.6, 2.0, 1.0, -3.0, -1.6)
        c = cup(1.6, 2.0, 0.6, 3.0, -1.6)
        l = VGroup(T("가 (가득 채움)", 36, INK).next_to(a, UP, buff=0.25), T("나 (가를 부었더니)", 36, INK).next_to(c, UP, buff=0.25))
        q = M(f"가의 물을 나에 모두 부었더니 덜 찼어요.\n더 많이 들어가는 그릇은?", 50).move_to([0, 1.9, 0])
        self.say("더 많이 들어가는 그릇은?", "해 볼까요? 가에 물을 가득 채워 나에 모두 부었더니, 나가 다 차지 않았어요. 어느 그릇에 더 많이 들어갈까요?")
        self.play(FadeIn(a), FadeIn(c), FadeIn(l), FadeIn(q), run_time=0.8)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        ans = M(f"아직 덜 찬 {g('나')}에 더 많이 들어가요", 54).move_to([0, -2.1, 0])
        self.say(f"{g('나')}", "가의 물을 모두 부어도 나가 다 차지 않았으니 나에 더 많이 들어가요.")
        self.play(FadeIn(ans), run_time=0.5)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"모양이 다른 두 그릇의 들이를 견주려면\n어떻게 하면 좋을까요?", 58).move_to([0, 1.0, 0])
        self.say("어떻게 견줄까요?", "하나 더 해 볼까요? 모양이 다른 두 그릇의 들이를 견주려면 어떻게 하면 좋을까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"한 그릇에 {b('가득 채워')} 다른 그릇에 {b('옮겨 부어')} 봐요", 54).move_to([0, -1.2, 0])
        self.say("가득 채워 옮겨 부어요", "한 그릇에 물을 가득 채워 다른 그릇에 옮겨 부어 봐요. 넘치면 처음 그릇에, 덜 차면 나중 그릇에 더 많이 들어가요.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
