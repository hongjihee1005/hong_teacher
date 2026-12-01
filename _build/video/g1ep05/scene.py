"""「수학 원리 돋보기」 1학년 5화 — 아무것도 없으면? 0 (1-1 1단원 9까지의 수 9차시, 화 코드 1-1-1-e)

모둠 바구니의 공용 학용품을 친구들이 가져가 하나도 남지 않음 → 0(영) 쓰고 읽기
→ 학용품 수를 세어 쓰기(0 포함) → 하나 덜어 내기 놀이(3, 2, 1, 0) → 0은 1보다 1만큼 더 작은 수 / 해 볼까요 2문제
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, Indicate, LaggedStart, Rectangle, RoundedRectangle, SurroundingRectangle,
                   VGroup, Write)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, M, T, b, g, o
from division import clear_stage
from lowkit import LowScene, RED, PURPLE, dot, dots


def basket(w=3.2, h=1.6):
    return RoundedRectangle(width=w, height=h, corner_radius=0.3, fill_color="#F3D9A8", fill_opacity=1, stroke_color=INK, stroke_width=5)


def pencil(c):
    return Rectangle(width=0.2, height=1.2, fill_color=c, fill_opacity=1, stroke_color=INK, stroke_width=3)


class G1Ep05(LowScene):
    GRADE, SEM = 1, 1
    EP_NO = 5
    EP_TITLE = "아무것도 없으면? 0"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.share()
        self.write0()
        self.table()
        self.take_one()
        self.practice()
        self.practice2()
        self.closing(f"아무것도 없을 때는 {g('0')}이라 쓰고 {g('영')}이라고 읽어요\n0은 1보다 1만큼 더 작은 수",
                     next_preview="1학년 6화 · 어느 수가 더 클까?")
        self.wait(0.5)

    def share(self):
        self.section("모둠 바구니")
        bk = basket().move_to([-3.4, 0.2, 0])
        ps = VGroup(*[pencil(c) for c in [RED, BLUE, GREEN]]).arrange(RIGHT, buff=0.35).move_to(bk.get_center() + UP * 0.3)
        cnt = T("3", 120, BLUE).move_to([3.6, 0.3, 0])
        self.say("모둠 바구니에 색연필 3자루", "모둠 바구니에 함께 쓰는 색연필이 3자루 있어요.")
        self.play(FadeIn(bk), FadeIn(ps, lag_ratio=0.2), Write(cnt), run_time=1.0)
        for k, v in enumerate(["2", "1"]):
            self.say(f"친구가 하나 가져가면 {b(v)}", f"친구가 하나를 가져갔어요. 이제 {['두', '한'][k]} 자루예요.")
            self.play(FadeOut(ps[2 - k], shift=UP * 1.2), cnt.animate.become(T(v, 120, BLUE).move_to(cnt)), run_time=0.8)
            self.wait(0.4)
        self.say("마지막 하나도 가져가면?", "마지막 한 자루도 가져가면 바구니에는 몇 자루가 남을까요?")
        self.play(FadeOut(ps[0], shift=UP * 1.2), run_time=0.8)
        self.wait(1.0)
        self.say(f"하나도 없으면 {g('0')}", "하나도 없어요. 아무것도 없을 때는 0이라고 써요.")
        self.play(cnt.animate.become(T("0", 140, GREEN).move_to(cnt)), Indicate(bk, color=ORANGE), run_time=0.8)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def write0(self):
        self.section("0 쓰고 읽기")
        z = T("0", 220, GREEN).move_to([-2.5, 0.2, 0])
        r = M(f"쓰기: {g('0')}\n읽기: {g('영')}", 72).move_to([2.6, 0.2, 0])
        self.say(f"0은 {g('영')}이라고 읽어요", "0은 위에서 시작해 동그랗게 한 바퀴 돌려 써요. 그리고 영이라고 읽어요.")
        self.play(Write(z), run_time=1.4)
        self.play(FadeIn(r), run_time=0.6)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def table(self):
        self.section("세어서 써 보기")
        rows = [("가위", 2, ORANGE), ("풀", 0, GREEN), ("자", 1, BLUE)]
        objs = VGroup()
        for k, (nm, n, c) in enumerate(rows):
            lab = T(nm, 52, INK).move_to([-4.6, 1.6 - k * 1.4, 0])
            ds = dots(n, c, cols=3, step=0.8, r=0.3).move_to([-1.0, 1.6 - k * 1.4, 0]) if n else VGroup()
            box = basket(2.6, 1.0).move_to([-1.0, 1.6 - k * 1.4, 0])
            num = T(str(n), 90, GREEN if n == 0 else BLUE).move_to([3.6, 1.6 - k * 1.4, 0])
            objs.add(VGroup(lab, box, ds, num))
        self.say("바구니마다 몇 개일까요?", "바구니마다 학용품이 몇 개인지 세어서 수로 써 볼까요?")
        for row in objs:
            self.play(FadeIn(row[0]), FadeIn(row[1]), FadeIn(row[2]), run_time=0.5)
        self.say(f"풀은 하나도 없으니 {g('0')}", "가위는 2개, 풀은 하나도 없으니까 0, 자는 1개예요.")
        for row in objs:
            self.play(FadeIn(row[3], scale=1.3), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def take_one(self):
        self.section("하나 덜어 내기 놀이")
        ds = dots(3, RED, cols=3, step=1.1, r=0.42).move_to([0, 1.4, 0])
        nums = VGroup(*[T(v, 90, c) for v, c in [("3", BLUE), ("2", BLUE), ("1", BLUE), ("0", GREEN)]]).arrange(RIGHT, buff=1.0).move_to([0, -0.5, 0])
        self.say("하나씩 덜어 내며 수를 말해요", "하나 덜어 내기 놀이예요. 구슬을 하나씩 덜어 내며 남은 수를 말해 볼까요?")
        self.play(FadeIn(ds), FadeIn(nums[0]), run_time=0.7)
        for k in range(3):
            self.play(FadeOut(ds[2 - k], shift=DOWN * 0.6), FadeIn(nums[k + 1]), run_time=0.7)
        t = M(f"0은 1보다 {o('1만큼 더 작은 수')}", 56).move_to([0, -1.75, 0])
        self.say(f"0은 1보다 1만큼 더 작은 수", "3, 2, 1, 0. 1에서 하나를 덜어 내면 0이 돼요. 0은 1보다 1만큼 더 작은 수예요.")
        self.play(FadeIn(t), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.5)

    def practice(self):
        self.section("해 볼까요?")
        plates = VGroup()
        for n, c in [(2, RED), (0, BLUE), (4, GREEN)]:
            pl = basket(2.8, 1.4)
            ds = dots(n, c, cols=4, step=0.6, r=0.22).move_to(pl) if n else VGroup()
            plates.add(VGroup(pl, ds))
        plates.arrange(RIGHT, buff=0.8).move_to([0, 1.0, 0])
        q = M(f"아무것도 없는 바구니는 어느 것? 그 수는?", 54).move_to([0, -0.8, 0])
        self.say("아무것도 없는 바구니는?", "해 볼까요? 세 바구니 가운데 아무것도 없는 바구니는 어느 것일까요? 수로 쓰면 무엇일까요?")
        self.play(FadeIn(plates), FadeIn(q), run_time=0.8)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        box = SurroundingRectangle(plates[1], color=GREEN, buff=0.15)
        a = M(f"가운데 바구니 → {g('0')}(영)", 60).move_to([0, -2.0, 0])
        self.say(f"{g('0')}", "가운데 바구니에는 아무것도 없어요. 0이라 쓰고 영이라고 읽어요.")
        self.play(Create(box), FadeIn(a), run_time=0.7)
        self.wait(1.2)
        self.settle()
        clear_stage(self, 0.6)

    def practice2(self):
        self.section("해 볼까요? 2")
        q = M(f"{o('□')} → 1 → 2 → 3", 96).move_to([0, 1.0, 0])
        self.say("1 앞에 오는 수는?", "하나 더 해 볼까요? 수를 순서대로 놓았어요. 1 앞에 오는 수는 무엇일까요?")
        self.play(FadeIn(q), run_time=0.6)
        self.wait(0.6)
        self.pause_screen(5)
        self.settle()
        a = M(f"1보다 1만큼 더 작은 수 → {g('0')}", 60).move_to([0, -1.2, 0])
        self.say(f"{g('0')}", "1보다 1만큼 더 작은 수, 0이에요. 0, 1, 2, 3.")
        self.play(FadeIn(a), run_time=0.5)
        self.wait(1.4)
        self.settle()
        clear_stage(self, 0.6)
        self.hide_chip()
