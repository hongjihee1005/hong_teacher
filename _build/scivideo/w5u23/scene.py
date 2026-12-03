"""「과학 낱말 사전」 5학년 2학기 3단원 — 열과 우리 생활 (낱말 7개: 온도, 온도계, 열의 이동, 전도, 대류, 복사, 단열)

바탕: grade5/science/sem2/u3-1 ~ u3-8.html (원본 grade5/science/_build_tb/src2/u3-*.html)
  온도(u3-1 '온도는 물체의 따뜻하거나 차가운 정도를 나타내고, 온도계를 사용하여 측정해요', 단위 °C(섭씨도), 20.5 °C 읽기),
  온도계(u3-1 '온도계를 사용하면 온도를 정확하게 측정할 수 있다', 탐침·적외선·알코올 온도계, 안전),
  열의 이동(u3-2 '온도가 높은 물체에서 온도가 낮은 물체로 열이 이동', 원통·캔 실험 45.0→18.9 · 10.0→18.0, 다른 모둠 42.3→35.6 · 24.1→35.2, 손난로),
  전도(u3-3 '온도가 높은 부분에서 온도가 낮은 부분으로 고체 물질을 따라 열이 이동하는 방식을 전도', 구리판 붙임딱지, 숟가락),
  대류(u3-4 '…온도가 높아진 물질이 위로 올라가고 온도가 낮은 물질이 아래로 내려가면서 열이 이동하는 방식을 대류', 물 끓이기, 난로·냉방기),
  복사(u3-5 '빛에 의해 열이 이동하는 방식을 복사', 검은색 판 17.8 · 26.7 °C, '햇빛을 받으면 그늘에 있을 때보다 몸이 더 따뜻해집니다'),
  비교(u3-6 '열은 전도, 대류, 복사의 여러 방식으로 이동해요', 생각 바로잡기),
  단열(u3-7 '열의 이동을 막는 것을 단열이라고 해요', 보온병·이중창·보온 도시락, 나무·고무·실리콘).
실제 그림: photos/w5u23/ (WANT.md)
미리보기: MEDIA=media_p/w5u23 ./render.sh w5u23 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w5u23
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

import numpy as np
from manim import (DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, GrowArrow, Line, Transform, ValueTracker, VGroup,
                   linear)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, T, M, g, o
from scikit import RED, clear_stage
import kit_s5u23 as K
import firstkit as F
from kit_w3u2 import WordScene, text_card


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


class W5U23(WordScene):
    GRADE, SEM = 5, 2
    UNIT = 3
    EP_TITLE = "열과 우리 생활"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(["온도", "온도계", "열의 이동", "전도", "대류", "복사", "단열"],
                   "오늘은 열과 우리 생활 단원의 낱말 일곱 개를 배워요. 온도, 온도계, 열의 이동, 전도, 대류, 복사, 단열이에요.",
                   per_row=4)
        self.w_temp()
        self.w_thermo()
        self.w_move()
        self.w_conduct()
        self.w_convect()
        self.w_radiate()
        self.compare()
        self.w_insulate()
        self.quiz([
            (["물체의 따뜻하거나 차가운 정도"], "ㅇㄷ", "온도",
             "물체의 따뜻하거나 차가운 정도를 무엇이라고 할까요?", "정답은 온도예요."),
            (["온도가 높은 부분에서 온도가 낮은 부분으로", "고체 물질을 따라 열이 이동하는 방식"], "ㅈㄷ", "전도",
             "온도가 높은 부분에서 온도가 낮은 부분으로 고체 물질을 따라 열이 이동하는 방식은 무엇일까요?", "정답은 전도예요."),
            (["빛에 의해 열이 이동하는 방식"], "ㅂㅅ", "복사",
             "빛에 의해 열이 이동하는 방식은 무엇일까요?", "정답은 복사예요."),
            (["열의 이동을 막는 것"], "ㄷㅇ", "단열",
             "열의 이동을 막는 것을 무엇이라고 할까요?", "정답은 단열이에요."),
        ])
        self.closing(f"열은 {r_('온도가 높은 곳')}에서 {b_('낮은 곳')}으로 이동해요\n{o('전도')} · {o('대류')} · {o('복사')}, 막는 것은 {g('단열')}",
                     next_preview="과학 낱말 사전 5학년 2학기 · 자원과 에너지")
        self.wait(0.5)

    # ── 1. 온도 ──
    def w_temp(self):
        self.word_intro(1, "온도", ["물체의 따뜻하거나", "차가운 정도"],
                        "첫 번째 낱말은 온도예요. 온도.",
                        "온도는 물체의 따뜻하거나 차가운 정도를 나타내요.",
                        sub_mean=f"따뜻하거나 {b_('차가운')} 정도")
        a = K.cup("#F7B2A5", "끓는 물", steam=True).scale(1.3).move_to([-4.2, 0.0, 0])
        b = K.cup("#A9D4F2", "얼음물", ice=True).scale(1.3).move_to([-1.6, 0.0, 0])
        nt = text_card([f"온도의 단위는 {o('°C')}(섭씨도)", "20.5 °C는", "‘섭씨 이십 점 오 도’라고 읽어요"],
                       size=32, w=6.2).move_to([3.3, 0.3, 0])
        self.say(f"온도의 단위는 {o('°C')}(섭씨도)",
                 "온도의 단위는 섭씨도를 사용해요. 20.5 °C는 섭씨 이십 점 오 도라고 읽어요.")
        self.play(FadeIn(a), FadeIn(b), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt2 = text_card(["손으로 만져서는 물과 주스가", "몇 °C인지 정확하게 말하기 어려워요",
                         f"온도계를 사용해 {o('측정')}해요"], size=36).move_to([0, 0.3, 0])
        self.say(f"온도는 {o('온도계')}를 사용해 측정해요",
                 "손으로 만져서는 물과 주스가 몇 도인지 정확하게 말하기 어려워요. 온도는 온도계를 사용하여 측정해요.")
        self.play(FadeIn(nt2, scale=0.95), run_time=0.6)
        self.settle()
        self.repeat("온도")

    # ── 2. 온도계 ──
    def w_thermo(self):
        self.word_intro(2, "온도계", ["온도계를 사용하면", "온도를 정확하게 측정할 수 있어요"],
                        "두 번째 낱말은 온도계예요. 온도계.",
                        "온도계를 사용하면 온도를 정확하게 측정할 수 있어요.",
                        sub_mean=f"온도를 {o('정확하게')} 측정해요")
        p = K.probe_thermo("30.1", on=True, probe=1.4, s=0.95)
        i = K.ir_gun("19.8").scale(0.95)
        a = K.alcohol_thermo(25, h=3.2)
        cols = VGroup()
        for pic, name, use in ((p, "탐침 온도계", "물·주스 같은 액체"), (i, "적외선 온도계", "벽·계단 같은 물체 표면"),
                               (a, "알코올 온도계", "교실 안 공기")):
            K.fit(pic, 3.2, 2.6)
            nm = T(name, 32, INK)
            us = T(use, 26, SOFT)
            cols.add(VGroup(pic, nm, us).arrange(DOWN, buff=0.2))
        cols.arrange(RIGHT, buff=0.7, aligned_edge=DOWN).move_to([0, 0.2, 0])
        self.say("탐침 온도계, 적외선 온도계, 알코올 온도계",
                 "온도계에는 탐침 온도계, 적외선 온도계, 알코올 온도계 등이 있어요. 재려는 대상에 알맞은 온도계를 골라 써요.")
        self.play(FadeIn(cols, lag_ratio=0.25), run_time=1.2)
        self.settle()
        clear_stage(self, keep=(self.head,))
        safe = VGroup(K.safety_note("탐침 온도계의 뾰족한 부분이 사람을 향하지 않도록 주의해요.", w=12.0, size=30),
                      K.safety_note("적외선 온도계의 레이저 빛이 사람의 눈을 향하지 않도록 주의해요.", w=12.0, size=30)
                      ).arrange(DOWN, buff=0.35).move_to([0, 0.3, 0])
        self.say("온도계는 안전하게 사용해요",
                 "탐침 온도계의 뾰족한 부분이 사람을 향하지 않도록, 적외선 온도계의 레이저 빛이 사람의 눈을 향하지 않도록 주의해요.")
        self.play(FadeIn(safe, lag_ratio=0.3), run_time=0.8)
        self.settle()
        self.repeat("온도계")

    # ── 3. 열의 이동 ──
    def w_move(self):
        self.word_intro(3, "열의 이동", ["온도가 높은 물체에서", "온도가 낮은 물체로 열이 이동해요"],
                        "세 번째 낱말은 열의 이동이에요. 열의 이동.",
                        "온도가 다른 두 물체가 접촉하면 온도가 높은 물체에서 온도가 낮은 물체로 열이 이동해요.",
                        sub_mean=f"{r_('높은')} 쪽에서 {b_('낮은')} 쪽으로")
        HOT, COLD = K.HOT_T, K.COLD_T
        dev = K.cyl_can(HOT[0], COLD[0], w=4.0, h=2.8).move_to([-3.6, -1.5, 0], aligned_edge=DOWN)
        t1 = T(f"원통 {HOT[0]:.1f} °C", 32, K.HOT).move_to([-3.6, 1.9, 0])
        t2 = T(f"캔 {COLD[0]:.1f} °C", 32, K.COLD).next_to(t1, DOWN, buff=0.15)
        self.say("따뜻한 물이 든 원통에 차가운 물이 든 캔을 넣어요",
                 "따뜻한 물이 든 원통에 차가운 물이 든 알루미늄 캔을 넣고 1분마다 두 물의 온도를 재요.")
        self.play(FadeIn(dev), FadeIn(t1), FadeIn(t2), run_time=0.7)
        self.settle()
        gr = K.temp_graph(W=6.4, H=3.9).place([3.2, 0.2, 0])
        self.say(f"원통의 물은 {r_('낮아지고')}, 캔의 물은 {b_('높아져요')}",
                 "원통에 든 물은 45도에서 18.9도로 점점 낮아지고, 캔에 든 물은 10도에서 18도로 점점 높아졌어요. 온도는 지도서의 예시 값이에요.")
        self.play(FadeIn(gr), run_time=0.5)
        self.play(Create(gr.hot), Create(gr.cold),
                  Transform(dev, K.cyl_can(HOT[5], COLD[5], w=4.0, h=2.8, arrows=True).move_to(dev)),
                  Transform(t1, T(f"원통 {HOT[5]:.1f} °C", 32, K.HOT).move_to(t1)),
                  Transform(t2, T(f"캔 {COLD[5]:.1f} °C", 32, K.COLD).move_to(t2)), run_time=2.2)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt = text_card([f"{r_('온도가 높은 물체')}에서 {b_('온도가 낮은 물체')}로", f"{g('열')}이 이동해요",
                        f"시간이 충분히 지나면 두 물체의 온도가 {o('같아져요')}"], size=36).move_to([0, 0.9, 0])
        nt2 = text_card(["손난로를 쥐면 손이 따뜻해져요", "뜨거운 손난로에서 손으로 열이 이동하기 때문이에요"], size=30).move_to([0, -1.3, 0])
        self.say(f"시간이 지나면 두 물체의 온도가 {o('같아져요')}",
                 "온도가 높은 물체에서 온도가 낮은 물체로 열이 이동해서 두 물체의 온도가 변해요. 시간이 충분히 지나면 두 물체의 온도가 같아져요. "
                 "손난로를 쥐면 손이 따뜻해지는 것도 뜨거운 손난로에서 손으로 열이 이동하기 때문이에요.")
        self.play(FadeIn(nt, scale=0.95), run_time=0.6)
        self.play(FadeIn(nt2), run_time=0.5)
        self.settle()
        self.repeat("열의 이동")

    # ── 4. 전도 ──
    def heat(self, plate, to, run_time=4.0):
        vt = ValueTracker(-1)
        plate.add_updater(lambda m: m.set_front(vt.get_value()))
        self.play(vt.animate.set_value(to), run_time=run_time, rate_func=linear)
        plate.clear_updaters()

    def w_conduct(self):
        self.word_intro(4, "전도", ["온도가 높은 부분에서 온도가 낮은 부분으로", "고체 물질을 따라 열이 이동하는 방식"],
                        "네 번째 낱말은 전도예요. 전도.",
                        "온도가 높은 부분에서 온도가 낮은 부분으로 고체 물질을 따라 열이 이동하는 방식을 전도라고 해요.",
                        sub_mean=f"{o('고체')}를 따라 이동해요")
        pl = K.Plate(K.long_rows(32, 2), cs=0.32, heat=(1, 31)).move_to([0, 1.0, 0])
        cd = K.candle(True, 1.0).move_to(pl.at(1, 31) + DOWN * 1.05)
        name = T("열 변색 붙임딱지를 붙인 긴 구리판", 28, INK).next_to(pl, UP, buff=0.25)
        self.say("긴 구리판의 한쪽 끝을 가열해요",
                 "긴 구리판에 열 변색 붙임딱지를 붙이고 한쪽 끝을 가열해요. 가열한 끝부분부터 점점 먼 쪽으로 색깔이 변해요.")
        self.play(FadeIn(pl), FadeIn(name), FadeIn(cd), run_time=0.6)
        self.heat(pl, pl.max * 0.93, 4.5)
        ar = K.heat_arrow((pl.get_right()[0] - 0.3, pl.get_bottom()[1] - 0.45), (pl.get_left()[0] + 0.5, pl.get_bottom()[1] - 0.45), sw=9)
        self.play(GrowArrow(ar), run_time=0.7)
        card = text_card([f"구리판을 {g('따라')} 열이 이동해요"], size=36).move_to([0, -1.4, 0])
        self.play(FadeIn(card), run_time=0.4)
        self.settle()
        clear_stage(self, keep=(self.head,))
        ph = F.photo("w5u23/frying_pan", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "불 위에서 달궈진 프라이팬", size=30)
        sp = K.soup_spoon().scale(1.05).move_to([3.3, 1.1, 0])
        t2 = text_card(["뜨거운 국에 담근 금속 숟가락", f"{o('전도')}에 의해 숟가락의 온도가 높아져요"], size=28, w=6.2).move_to([3.3, -0.9, 0])
        self.say(f"프라이팬과 숟가락도 {o('전도')}로 뜨거워져요",
                 "불 위에 놓은 프라이팬은 불이 닿은 부분에서 팬을 따라 열이 이동해 전체가 뜨거워져요. "
                 "뜨거운 국에 담근 금속 숟가락도 전도에 의해 숟가락의 온도가 높아져요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(sp), FadeIn(t2), run_time=0.5)
        self.settle()
        self.repeat("전도")

    # ── 5. 대류 ──
    def w_convect(self):
        self.word_intro(5, "대류", ["액체나 기체에서 온도가 높아진 물질이 위로 올라가고", "온도가 낮은 물질이 아래로 내려가면서 열이 이동하는 방식"],
                        "다섯 번째 낱말은 대류예요. 대류.",
                        "액체나 기체와 같은 물질을 가열할 때, 온도가 높아진 물질이 위로 올라가고 온도가 낮은 물질이 아래로 내려가면서 "
                        "열이 이동하는 방식을 대류라고 해요.",
                        sub_mean=f"{r_('위로')} 올라가고 {b_('아래로')} 내려가요", head_size=54)
        cx, y0, W, H = -3.3, -1.5, 4.6, 3.0
        tk = K.tank(W, H, 0.75).move_to([cx, y0 + H / 2 - 0.38, 0])
        tk.shift([cx, y0, 0] - np.array([tk[-1].get_center()[0], tk[-1].get_bottom()[1], 0]))
        bot, top = y0 + 0.14, y0 + H * 0.75 - 0.3
        cup = K.hot_cup(1.1, 0.72).move_to([cx, y0 - 0.38, 0])
        lp = K.loops(cx, top, bot, cx - W / 2 + 0.35, cx + W / 2 - 0.35, col=K.HOT, sw=6)
        card = text_card([f"온도가 높아진 물은 {r_('위로')} 올라가고,", f"온도가 낮은 물은 {b_('아래로')} 내려오면서",
                          "물 전체로 열이 이동해요"], w=6.6, size=32).move_to([3.4, 0.4, 0])
        self.say("사각 통 바닥의 잉크 아래에 뜨거운 물 컵을 넣으면?",
                 "물이 든 사각 통 바닥에 잉크를 조금 넣고, 그 아래에 뜨거운 물이 든 컵을 넣어요. 잉크는 위로 올라가 양옆으로 퍼진 뒤, 벽을 따라 아래로 내려와요.")
        self.play(FadeIn(tk), FadeIn(cup), run_time=0.6)
        self.play(Create(lp), run_time=1.5)
        self.play(FadeIn(card, shift=LEFT * 0.2), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        ph = F.photo("w4u12/boiling", width=5.4).move_to([-3.7, 0.3, 0])
        c1 = F.caption(ph, "물 끓이기", size=30)
        a = K.room(heater="low", tint="warm", W=3.6, H=2.6).move_to([2.6, 0.1, 0])
        la = T("전기난로: 바닥 가까이", 28, K.HOT).next_to(a, UP, buff=0.15)
        y0r, y1r = a.get_bottom()[1] + 0.65, a.get_top()[1] - 0.35
        lpa = K.rect_loop(a.get_left()[0] + 1.0, a.get_right()[0] - 0.4, y0r, y1r, col=K.HOT, sw=6)
        nt = T("따뜻해진 공기가 위로 올라가며 순환해요", 26, INK).next_to(a, DOWN, buff=0.2)
        self.say(f"물을 끓일 때, 방을 데울 때도 {o('대류')}",
                 "물을 끓일 때 대류로 물이 순환하면서 물 전체가 뜨거워져요. 전기난로를 바닥 가까이에 두면 따뜻해진 공기가 위로 올라가며 순환해 "
                 "방 안 전체가 따뜻해져요. 기체에서도 액체와 같이 대류로 열이 이동해요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(a), FadeIn(la), run_time=0.5)
        self.play(Create(lpa), FadeIn(nt), run_time=1.2)
        self.settle()
        self.repeat("대류")

    # ── 6. 복사 ──
    def w_radiate(self):
        self.word_intro(6, "복사", ["빛에 의해 열이", "이동하는 방식"],
                        "여섯 번째 낱말은 복사예요. 복사.",
                        "빛에 의해 열이 이동하는 방식을 복사라고 해요.",
                        sub_mean=f"{o('빛')}에 의해 이동해요")
        ph = F.photo("w5u12/sun_rays", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "햇빛", size=30)
        nt = text_card(["햇빛을 받으면", "그늘에 있을 때보다", f"몸이 더 {r_('따뜻해져요')}"], size=34, w=5.6).move_to([3.4, 0.4, 0])
        self.say("햇빛을 받으면 몸이 더 따뜻해져요",
                 "햇빛을 받으면 그늘에 있을 때보다 몸이 더 따뜻해져요. 햇빛에 의해 열이 이동하기 때문이에요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        pa = K.black_plate(1.6, 1.2).move_to([-4.0, -0.3, 0])
        pb = K.black_plate(1.6, 1.2).move_to([-1.2, -0.3, 0])
        sun = K.sun_hot(0.45).move_to([0.2, 1.8, 0])
        rays = VGroup(*[Line(sun.get_center() + np.array([-0.35 - k * 0.05, -0.4, 0]), pb.get_top() + np.array([-0.5 + k * 0.5, 0, 0]),
                             stroke_color=K.SUNY, stroke_width=6) for k in range(3)])
        la = T("그늘", 30, SOFT).next_to(pa, UP, buff=0.2)
        ta = T("17.8 °C", 34, K.COLD).next_to(pa, DOWN, buff=0.2)
        tb = T("26.7 °C", 34, K.HOT).next_to(pb, DOWN, buff=0.2)
        lb = T("햇빛", 30, ORANGE).next_to(pb, LEFT, buff=0.1).shift(UP * 0.9)
        nt2 = text_card(["검은색 판 두 장을 1분 뒤에 재면", f"햇빛이 비치는 곳의 판이 {r_('더 높아요')}",
                         f"복사는 {o('물질 없이')} 빛에 의해", "열이 직접 이동해요"], size=30, w=6.4).move_to([3.5, 0.2, 0])
        self.say(f"햇빛이 비치는 곳의 판이 {r_('더 따뜻해요')}",
                 "검은색 판 하나는 그늘에, 하나는 햇빛이 비치는 곳에 1분 동안 두었어요. 그늘의 판은 17.8도, 햇빛이 비치는 곳의 판은 26.7도예요. "
                 "복사는 고체, 액체, 기체 같은 물질 없이 빛에 의해 열이 직접 이동해요.")
        self.play(FadeIn(pa), FadeIn(pb), FadeIn(sun), FadeIn(la), run_time=0.6)
        self.play(*[Create(x) for x in rays], FadeIn(lb), run_time=0.6)
        self.play(FadeIn(ta), FadeIn(tb), run_time=0.5)
        self.play(FadeIn(nt2), run_time=0.5)
        self.settle()
        self.repeat("복사")

    # ── 전도 · 대류 · 복사 비교 ──
    def compare(self):
        self.section("전도 · 대류 · 복사")
        rows = VGroup(*[text_card([o(n), a, b], size=32, w=4.0) for n, a, b in
                        (("전도", "고체 물질을 따라", "열이 이동해요"),
                         ("대류", "액체나 기체에서", "물질이 위아래로 움직이며"),
                         ("복사", "빛에 의해", "열이 직접 이동해요"))])
        rows.arrange(RIGHT, buff=0.3).move_to([0, 0.9, 0])
        nt = text_card([f"열은 {o('전도')}, {o('대류')}, {o('복사')}의", "여러 방식으로 이동해요"], size=38).move_to([0, -1.3, 0])
        self.say(f"열은 {o('전도')}, {o('대류')}, {o('복사')}의 여러 방식으로 이동해요",
                 "전도는 고체 물질을 따라, 대류는 액체나 기체에서 물질이 직접 움직이며, 복사는 빛에 의해 열이 이동해요. "
                 "열은 전도, 대류, 복사의 여러 방식으로 이동해요.")
        self.play(FadeIn(rows, lag_ratio=0.25), run_time=1.0)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        clear_stage(self)

    # ── 7. 단열 ──
    def w_insulate(self):
        self.word_intro(7, "단열", ["열의 이동을 막는 것"],
                        "마지막 일곱 번째 낱말은 단열이에요. 단열.",
                        "열의 이동을 막는 것을 단열이라고 해요.",
                        sub_mean=f"열의 이동을 {o('막아요')}")
        ph = F.photo("w5u23/thermos", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "보온병", size=30)
        nt = text_card(["따뜻한 물은 따뜻하게,", "차가운 물은 차갑게", f"{o('오랫동안')} 유지할 수 있어요"], size=34, w=5.6).move_to([3.4, 0.4, 0])
        self.say("보온병은 따뜻한 물도, 차가운 물도 오랫동안 유지해요",
                 "보온병을 사용하면 따뜻한 물은 따뜻하게, 차가운 물은 차갑게 오랫동안 유지할 수 있어요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        win = K.window_closed().scale(1.1).move_to([-4.0, 0.9, 0])
        w1 = text_card(["이중창", "건물 안과 밖 사이의 열의 이동을 막아", "건물 안의 온도를 일정하게 유지해요"], size=28, w=6.6).move_to([2.9, 1.2, 0])
        st = VGroup(K.pot_on_stand(), K.mitt().shift(RIGHT * 1.7)).scale(0.9).move_to([-4.0, -1.2, 0])
        w2 = text_card(["냄비 받침대 · 주방 장갑", f"단열이 잘되는 {o('나무')}, {o('고무')}, {o('실리콘')}으로 만들어요"], size=28, w=6.6).move_to([2.9, -1.1, 0])
        self.say("이중창, 냄비 받침대, 주방 장갑",
                 "이중창은 건물 안과 밖 사이의 열의 이동을 막아 건물 안의 온도를 일정하게 유지하도록 도와요. "
                 "냄비 받침대나 주방 장갑은 단열이 잘되는 나무, 고무, 실리콘 같은 재료로 만들어요.")
        self.play(FadeIn(win), FadeIn(w1), run_time=0.6)
        self.play(FadeIn(st), FadeIn(w2), run_time=0.6)
        self.settle()
        self.repeat("단열")


class w5u23(W5U23):
    """render.sh가 폴더 이름을 장면 이름으로 넘기므로 같은 장면을 이 이름으로도 둠"""
    pass
