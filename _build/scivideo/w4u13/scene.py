"""「과학 낱말 사전」 4학년 1학기 3단원 — 땅의 변화 (낱말 8개: 침식 작용, 운반 작용, 퇴적 작용, 강 상류와 강 하류, 화산,
화산 분출물, 화성암(화강암·현무암), 규모)

바탕: grade4/science/sem1/u3-1 ~ u3-8.html (원본 grade4/science/_build_tb/src/u3-*.html)
  침식·운반·퇴적 작용(u3-1 잇기 '물이 흘러가며 바위나 돌을 깎아 내는 것' · '돌이나 흙을 다른 곳으로 이동시키는 것' ·
    '운반된 돌이나 흙이 쌓이는 것', 한눈에 쏙 '흐르는 물은 침식 작용, 운반 작용, 퇴적 작용을 하여 땅의 모습을 변화시킵니다',
    흙 언덕 위쪽이 깎이고 커피 찌꺼기가 옮겨져 아래쪽에 쌓임),
  강 상류와 강 하류(u3-2 '산에 가까운 곳을 강 상류, 바다에 가까운 곳을 강 하류', 강폭·경사·바위·모래, 한눈에 쏙
    '강 상류에서는 침식 작용이 활발하게 일어나고, 강 하류에서는 퇴적 작용이 활발하게 일어납니다'),
  화산(u3-3 한눈에 쏙 '땅속의 마그마가 지표면의 약한 부분을 뚫고 나오는 화산 활동으로 만들어진 지형을 화산',
    잇기 마그마·용암·분화구, 한라산 백록담, 화산섬 제주도·울릉도·독도),
  화산 분출물(u3-3 '화산 활동으로 나오는 물질을 화산 분출물', '기체인 화산 가스, 액체인 용암, 고체인 화산재와 화산 암석 조각',
    u3-6 화산재 '오랜 시간이 지나면 땅을 기름지게 해요', 온천·지열 발전),
  화성암(u3-5 '마그마가 식어 만들어진 암석을 화성암', '화강암은 색깔이 밝고 알갱이의 크기가 커요. 현무암은 색깔이 어둡고 알갱이의 크기가 작아요',
    '땅속 깊은 곳은 천천히, 지표 가까이는 빨리 식어요', 돌하르방),
  규모(u3-7 '지진의 세기는 규모로 나타내요', 규모의 숫자가 클수록 세기가 커요, 튀르키예 사례 '도로가 갈라지고 끊어졌으며',
    학교 대처 '책상 아래로 들어가 책상 다리를 꼭 잡아요 … 흔들림이 멈추면 질서를 지키며 운동장으로 대피해요').
  '지진' 낱말 자체의 뜻 문장은 앱에 없어 앱 문장('지진의 세기는 규모로 나타내요')이 있는 '규모'를 낱말로 삼음.
실제 그림: photos/w4u13/ (WANT.md)
미리보기: MEDIA=media_p/w4u13 ./render.sh w4u13 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w4u13
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

import numpy as np
from manim import (DOWN, LEFT, PI, RIGHT, UP, Arrow, Create, FadeIn, FadeOut, GrowArrow, Indicate, ValueTracker,
                   VGroup, always_redraw, linear)

from series_style import BLUE, GREEN, INK, ORANGE, PAPER, SOFT, M, T, g, o
from scikit import RED, clear_stage
import kit_s4u13 as K
import firstkit as F
from kit_w3u2 import WordScene, text_card

P = {
    "up_rock": (350, 300), "up_narrow": (1000, 500),
    "down_sand": (300, 780), "down_wide": (1100, 550),
    "crater": (900, 330), "ash": (860, 200), "lava": (1180, 560),
    "granite": (500, 280), "basalt": (1400, 280),
    "crack": (1150, 690),
}


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


def volc(o_, gw=12.4):
    """화산 단면(앱 u3-3 volcano(o)를 본뜬 kit_s4u13 부품)"""
    gg = VGroup(K.rect(gw, 0.85, "#8A7458", y=-2.02, sw=0))
    if o_.get("under"):
        gg.add(K.magma_chamber(o_["under"]))
    gg.add(K.volcano_body(7.0, 3.0, -1.6))
    if o_.get("under"):
        gg.add(K.P([(-0.12, -1.6), (-0.08, 1.3), (0.08, 1.3), (0.12, -1.6)], K.MAGMA, K.MAGMA, 0, op=0.35 + 0.6 * o_["under"]))
    if o_.get("lava"):
        gg.add(K.lava(o_["lava"]))
    if o_.get("gas"):
        gg.add(K.gas_puffs(0.3, o_["gas"]))
    if o_.get("ash"):
        gg.add(K.ash_cloud(o_["ash"]))
    if o_.get("bomb"):
        gg.add(K.bombs(0.4, o_["bomb"]))
    return gg


class W4U13(WordScene):
    GRADE, SEM = 4, 1
    UNIT = 3
    EP_TITLE = "땅의 변화"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(["침식 작용", "운반 작용", "퇴적 작용", "강 상류 · 강 하류", "화산", "화산 분출물", "화성암", "규모"],
                   "오늘은 땅의 변화 단원의 낱말 여덟 개를 배워요. 침식 작용, 운반 작용, 퇴적 작용, 강 상류와 강 하류, "
                   "화산, 화산 분출물, 화성암, 규모예요.", per_row=4)
        self.w_erosion()
        self.w_transport()
        self.w_deposit()
        self.w_river()
        self.w_volcano()
        self.w_ejecta()
        self.w_igneous()
        self.w_magnitude()
        self.quiz([
            (["물이 흘러가며", "바위나 돌을 깎아 내는 것"], "ㅊㅅ ㅈㅇ", "침식 작용",
             "물이 흘러가며 바위나 돌을 깎아 내는 것을 무엇이라고 할까요?", "정답은 침식 작용이에요."),
            (["운반된 돌이나 흙이", "쌓이는 것"], "ㅌㅈ ㅈㅇ", "퇴적 작용",
             "운반된 돌이나 흙이 쌓이는 것을 무엇이라고 할까요?", "정답은 퇴적 작용이에요."),
            (["화산 활동으로", "나오는 물질"], "ㅎㅅ ㅂㅊㅁ", "화산 분출물",
             "화산 활동으로 나오는 물질을 무엇이라고 할까요?", "정답은 화산 분출물이에요."),
            (["색깔이 어둡고", "알갱이의 크기가 작은 화성암"], "ㅎㅁㅇ", "현무암",
             "색깔이 어둡고 알갱이의 크기가 작은 화성암은 무엇일까요?", "정답은 현무암이에요."),
        ])
        self.closing(f"흐르는 물은 {o('침식 · 운반 · 퇴적')} 작용으로,\n화산 활동과 지진도 땅의 모습을 바꿔요",
                     next_preview="과학 낱말 사전 4학년 · 다양한 생물과 우리 생활")
        self.wait(0.5)

    # ── 흙 언덕 ──
    def hill_at(self, p, cp, x=0.0, s=0.8):
        grp = VGroup(K.ground_strip(), K.hill(p, 1), K.paper_cup(), K.coffee(cp, p, 1))
        return grp

    def _place(self, m):
        return m.scale(0.8).shift(UP * 0.55)

    # ── 1. 침식 작용 ──
    def w_erosion(self):
        self.word_intro(1, "침식 작용", ["물이 흘러가며", "바위나 돌을 깎아 내는 것"],
                        "첫 번째 낱말은 침식 작용이에요. 침식 작용.",
                        "물이 흘러가며 바위나 돌을 깎아 내는 것을 침식 작용이라고 해요.",
                        sub_mean=f"물이 흘러가며 바위나 돌을 {o('깎아 내는 것')}")
        p = ValueTracker(0.0)
        S, U = 0.8, UP * 0.55

        def scene_now():
            v = p.get_value()
            gg = VGroup(K.ground_strip(), K.hill(v, 1), K.paper_cup(), K.coffee(v, v, 1))
            if 0.0 < v < 1.0:
                gg.add(K.water_line(v, 1, upto=420 + 280 * min(1, v * 4)))
            return gg.scale(S, about_point=np.array([0, 0, 0])).shift(U)

        live = always_redraw(scene_now)
        self.say("흙 언덕에 물을 흘려 보내요", "흙 언덕 꼭대기에 종이컵을 넣고, 커피 찌꺼기를 뿌린 뒤 물을 천천히 부어 흘려 보내요.")
        self.add(live)
        self.play(FadeIn(live), run_time=0.5)
        self.play(p.animate.set_value(1.0), run_time=5.0, rate_func=linear)
        live.clear_updaters()
        ghost = K.hill_ghost().scale(S, about_point=np.array([0, 0, 0])).shift(U)
        self.play(Create(ghost), run_time=0.8)
        top = np.array([K._hx(470), K._hy(K.hill_y(470, 1)) + 0.05, 0]) * S + U
        a1 = Arrow(top + np.array([1.7, 1.2, 0]), top + np.array([0.1, 0.1, 0]), color=RED, stroke_width=8, buff=0.05)
        l1 = M(r_("위쪽 흙이 깎였어요"), 34).next_to(a1.get_start(), UP, buff=0.08)
        self.say(f"흙 언덕 {r_('위쪽')}의 흙이 깎였어요 — {o('침식')}",
                 "흙 언덕의 위쪽에서 흙이 많이 깎였어요. 이렇게 흐르는 물이 깎아 내는 것이 침식 작용이에요.")
        self.play(GrowArrow(a1), FadeIn(l1), run_time=0.6)
        self.settle()
        self.keep = (live, ghost)
        self.repeat("침식 작용")

    # ── 2. 운반 작용 ──
    def w_transport(self):
        self.word_intro(2, "운반 작용", ["돌이나 흙을", "다른 곳으로 이동시키는 것"],
                        "두 번째 낱말은 운반 작용이에요. 운반 작용.",
                        "돌이나 흙을 다른 곳으로 이동시키는 것을 운반 작용이라고 해요.",
                        sub_mean=f"돌이나 흙을 {o('다른 곳으로 이동시키는 것')}")
        S, U = 0.8, UP * 0.55
        cp = ValueTracker(0.0)
        base = VGroup(K.ground_strip(), K.hill(1, 1), K.paper_cup()).scale(S, about_point=np.array([0, 0, 0])).shift(U)
        cf = always_redraw(lambda: K.coffee(cp.get_value(), 1, 1).scale(S, about_point=np.array([0, 0, 0])).shift(U))
        self.say("커피 찌꺼기가 물을 따라 옮겨졌어요", "커피 찌꺼기를 잘 보세요. 물을 따라 위에서 아래로 옮겨졌어요.")
        self.play(FadeIn(base), FadeIn(cf), run_time=0.5)
        self.play(cp.animate.set_value(1.0), run_time=3.0)
        cf.clear_updaters()
        self.say(f"흙과 돌을 옮기는 것 — {o('운반')}", "흐르는 물이 흙과 돌을 다른 곳으로 옮기는 것이 운반 작용이에요.")
        self.play(Indicate(cf, color=ORANGE, scale_factor=1.1), run_time=1.0)
        self.settle()
        self.repeat("운반 작용")

    # ── 3. 퇴적 작용 ──
    def w_deposit(self):
        self.word_intro(3, "퇴적 작용", ["운반된 돌이나 흙이 쌓이는 것"],
                        "세 번째 낱말은 퇴적 작용이에요. 퇴적 작용.",
                        "운반된 돌이나 흙이 쌓이는 것을 퇴적 작용이라고 해요.",
                        sub_mean=f"운반된 돌이나 흙이 {o('쌓이는 것')}")
        S, U = 0.8, UP * 0.55
        o0 = np.array([0, 0, 0])
        base = VGroup(K.ground_strip(), K.hill(1, 1), K.paper_cup(), K.coffee(1, 1, 1)).scale(S, about_point=o0).shift(U)
        ghost = K.hill_ghost().scale(S, about_point=o0).shift(U)
        self.play(FadeIn(base), FadeIn(ghost), run_time=0.5)
        bot = np.array([K._hx(625), K._hy(K.hill_y(625, 1)), 0]) * S + U
        a2 = Arrow(bot + np.array([1.3, 1.2, 0]), bot + np.array([0.1, 0.1, 0]), color=GREEN, stroke_width=8, buff=0.05)
        l2 = M(g("아래쪽에 쌓였어요"), 34).next_to(a2.get_start(), UP, buff=0.08)
        self.say(f"흙 언덕 {g('아래쪽')}에 흙이 쌓였어요 — {o('퇴적')}",
                 "흙 언덕의 아래쪽에 흙이 많이 쌓였어요. 옮겨진 흙이 쌓이는 것이 퇴적 작용이에요.")
        self.play(GrowArrow(a2), FadeIn(l2), run_time=0.6)
        self.settle()
        self.repeat("퇴적 작용")
        self.section("견주어 봐요")
        cards = VGroup(*[text_card([o(a), b], size=32, w=4.1) for a, b in
                         [("침식 작용", "깎아 내요"), ("운반 작용", "옮겨요"), ("퇴적 작용", "쌓아요")]])
        cards.arrange(RIGHT, buff=0.35).move_to([0, 0.9, 0])
        nt = text_card([f"흐르는 {o('물')}은 세 가지 일로 땅의 모습을 변화시켜요"], size=34).move_to([0, -1.3, 0])
        self.say("흐르는 물이 하는 세 가지 일",
                 "흐르는 물은 침식 작용, 운반 작용, 퇴적 작용을 하여 땅의 모습을 변화시켜요. 깎고, 옮기고, 쌓아요.")
        self.play(FadeIn(cards, lag_ratio=0.2), run_time=0.9)
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        clear_stage(self)

    # ── 4. 강 상류와 강 하류 ──
    def w_river(self):
        self.word_intro(4, "강 상류 · 강 하류", ["산에 가까운 곳을 강 상류,", "바다에 가까운 곳을 강 하류라고 해요"],
                        "네 번째 낱말은 강 상류와 강 하류예요. 강 상류, 강 하류.",
                        "산에 가까운 곳을 강 상류, 바다에 가까운 곳을 강 하류라고 해요.", head_size=52)
        p1 = F.photo("w4u13/river_up", width=6.3).move_to([-3.35, 0.35, 0])
        p2 = F.photo("w4u13/river_down", width=6.3).move_to([3.35, 0.35, 0])
        c1 = F.caption(p1, o("강 상류"), size=38)
        c2 = F.caption(p2, b_("강 하류"), size=38)
        self.play(FadeIn(p1), FadeIn(c1), run_time=0.6)
        self.say(f"{o('강 상류')}: 강폭이 좁고 경사가 급해요",
                 "강 상류는 강폭이 좁고 강의 경사가 급해요. 물이 빠르게 흐르고, 커다란 바위와 모난 돌이 많아요.")
        a1, t1 = F.callout(p1, P["up_rock"], "커다란 바위", to=(1.5, -1.0), size=30)
        self.play(GrowArrow(a1), FadeIn(t1), run_time=0.5)
        self.settle()
        self.play(FadeIn(p2), FadeIn(c2), run_time=0.6)
        self.say(f"{b_('강 하류')}: 강폭이 넓고 경사가 완만해요",
                 "강 하류는 강폭이 넓고 강의 경사가 완만해요. 물이 느리게 흐르고, 고운 모래와 흙이 넓게 쌓여 있어요.")
        a2, t2 = F.callout(p2, P["down_sand"], "넓게 쌓인 모래", to=(1.4, 1.2), size=30, color=BLUE)
        self.play(GrowArrow(a2), FadeIn(t2), run_time=0.5)
        self.settle()
        self.say(f"상류는 {o('침식')}, 하류는 {b_('퇴적')} 작용이 활발해요",
                 "강 상류에서는 침식 작용이 활발하게 일어나고, 강 하류에서는 퇴적 작용이 활발하게 일어나요.")
        self.settle()
        self.repeat("강 상류, 강 하류", "다시 한번 말해 봐요. 강 상류, 강 하류.")

    # ── 5. 화산 ──
    def w_volcano(self):
        self.word_intro(5, "화산", ["땅속의 마그마가 지표면의 약한 부분을 뚫고 나오는", "화산 활동으로 만들어진 지형"],
                        "다섯 번째 낱말은 화산이에요. 화산.",
                        "땅속의 마그마가 지표면의 약한 부분을 뚫고 나오는 화산 활동으로 만들어진 지형을 화산이라고 해요.",
                        sub_mean=f"화산 활동으로 만들어진 {o('지형')}")
        v = volc({"under": 1, "lava": 0.8}).scale(0.8).shift(UP * 0.35)
        self.say(f"땅속의 {r_('마그마')}가 뚫고 나와요",
                 "땅속 깊은 곳에는 암석이 녹아 있는 물질인 마그마가 있어요. 마그마가 지표면의 약한 부분으로 올라와요.")
        self.play(FadeIn(v), run_time=0.8)
        lm = F.name_tag("마그마", 32, INK, stroke=RED).move_to([-4.0, -0.6, 0])
        lv = F.name_tag("용암", 32, INK, stroke=ORANGE).move_to([3.4, 1.0, 0])
        lc = F.name_tag("분화구", 32, INK, stroke=SOFT).move_to([-2.0, 2.05, 0])
        am = F.arrow(lm.get_right(), [-1.25, -1.3, 0], color=RED)
        av = F.arrow(lv.get_left(), [1.2, 0.62, 0], color=ORANGE)
        ac = F.arrow(lc.get_right(), [-0.3, 1.5, 0], color=SOFT)
        self.play(FadeIn(lm), GrowArrow(am), run_time=0.4)
        self.say(f"마그마가 지표면으로 흘러나온 것은 {o('용암')}", "마그마가 지표면으로 흘러나온 것을 용암이라고 해요.")
        self.play(FadeIn(lv), GrowArrow(av), run_time=0.4)
        self.say(f"화산 꼭대기의 움푹 파인 곳은 {o('분화구')}",
                 "화산 꼭대기의 움푹 파인 곳은 분화구예요. 분화구에 물이 고여 호수가 생기기도 해요. 한라산의 백록담이 그런 곳이에요.")
        self.play(FadeIn(lc), GrowArrow(ac), run_time=0.4)
        self.settle()
        self.say(f"우리나라의 화산섬: {o('제주도 · 울릉도 · 독도')}",
                 "화산 활동으로 바다에 화산섬이 생기기도 해요. 우리나라의 제주도, 울릉도, 독도는 화산섬이에요.")
        self.settle()
        self.repeat("화산")

    # ── 6. 화산 분출물 ──
    def w_ejecta(self):
        self.word_intro(6, "화산 분출물", ["화산 활동으로 나오는 물질"],
                        "여섯 번째 낱말은 화산 분출물이에요. 화산 분출물.",
                        "화산 활동으로 나오는 물질을 화산 분출물이라고 해요.")
        ph = F.photo("w4u13/volcano", height=4.5).move_to([0, 0.05, 0])
        self.say("화산 활동으로 여러 가지 물질이 나와요", "화산 활동으로 여러 가지 물질이 나와요.")
        self.play(FadeIn(ph), run_time=0.6)
        a1, t1 = F.callout(ph, P["ash"], "화산 가스 · 화산재", to=(-2.9, -0.3), size=32, color=SOFT)
        a2, t2 = F.callout(ph, P["lava"], "용암", to=(2.0, -0.9), size=34, color=RED)
        self.play(GrowArrow(a1), FadeIn(t1), GrowArrow(a2), FadeIn(t2), run_time=0.7)
        self.settle()
        clear_stage(self, keep=(self.head,))
        cards = VGroup(*[text_card([o(a)] + b, size=34, w=4.1) for a, b in
                         [("기체", ["화산 가스"]), ("액체", ["용암"]), ("고체", ["화산재", "화산 암석 조각"])]])
        cards.arrange(RIGHT, buff=0.35, aligned_edge=UP)
        cards.move_to([0, 0.55, 0])
        self.say(f"{o('기체 · 액체 · 고체')}로 나누어 봐요",
                 "화산 분출물에는 기체인 화산 가스, 액체인 용암, 고체인 화산재와 화산 암석 조각 등이 있어요.")
        self.play(FadeIn(cards, lag_ratio=0.2), run_time=0.9)
        self.settle()
        nt = text_card(["화산재는 피해를 주지만,", f"오랜 시간이 지나면 {g('땅을 기름지게')} 해요"], size=32).move_to([0, -1.6, 0])
        self.say(f"피해를 주지만 {g('이로운 점')}도 있어요",
                 "화산재는 마을을 뒤덮거나 비행기 운항을 어렵게 하지만, 오랜 시간이 지나면 땅을 기름지게 해요. 땅속의 열로 온천과 지열 발전도 해요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.6)
        self.settle()
        self.repeat("화산 분출물")

    # ── 7. 화성암 (화강암 · 현무암) ──
    def w_igneous(self):
        self.word_intro(7, "화성암", ["마그마가 식어 만들어진 암석"],
                        "일곱 번째 낱말은 화성암이에요. 화성암.",
                        "마그마가 식어 만들어진 암석을 화성암이라고 해요. 대표적인 화성암에는 화강암과 현무암이 있어요.")
        ph = F.photo("w4u13/rocks", height=4.5).move_to([0, 0.05, 0])
        self.say(f"대표적인 화성암: {o('화강암')}과 {b_('현무암')}", "왼쪽은 화강암, 오른쪽은 현무암이에요.")
        self.play(FadeIn(ph), run_time=0.6)
        a1, t1 = F.callout(ph, P["granite"], "화강암", to=(-1.9, 0.5), size=36)
        a2, t2 = F.callout(ph, P["basalt"], "현무암", to=(1.9, 0.5), size=36, color=BLUE)
        self.play(GrowArrow(a1), FadeIn(t1), GrowArrow(a2), FadeIn(t2), run_time=0.7)
        self.settle()
        clear_stage(self, keep=(self.head,))
        self.section("견주어 봐요")
        z1 = K.zoom_view("granite", 1.2).move_to([-4.7, 0.4, 0])
        z2 = K.zoom_view("basalt", 1.2).move_to([1.5, 0.4, 0])
        c1 = text_card([o("화강암"), "색깔이 밝아요", "알갱이가 커요"], size=32, w=3.4).next_to(z1, RIGHT, buff=0.3)
        c2 = text_card([b_("현무암"), "색깔이 어두워요", "알갱이가 작아요"], size=32, w=3.4).next_to(z2, RIGHT, buff=0.3)
        self.say("화강암과 현무암을 견주어 봐요",
                 "화강암은 색깔이 밝고 알갱이의 크기가 커요. 현무암은 색깔이 어둡고 알갱이의 크기가 작아요.")
        self.play(FadeIn(z1), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(z2), FadeIn(c2), run_time=0.6)
        self.settle()
        self.say(f"{o('천천히')} 식으면 알갱이가 커요",
                 "마그마가 땅속 깊은 곳에서 천천히 식으면 알갱이가 큰 화강암이, 지표 가까이에서 빨리 식으면 알갱이가 작은 현무암이 만들어져요. 석가탑은 화강암, 제주도의 돌하르방은 현무암으로 만들었어요.")
        self.settle()
        self.repeat("화성암")

    # ── 8. 규모 ──
    def w_magnitude(self):
        self.word_intro(8, "규모", ["지진의 세기는 규모로 나타내요"],
                        "마지막 여덟 번째 낱말은 규모예요. 규모.", "지진의 세기는 규모로 나타내요.")
        n1 = text_card([f"규모의 숫자가 {o('클수록')}", "지진의 세기가 커요"], size=36, w=6.0).move_to([0, 0.9, 0])
        n2 = text_card(["규모가 작은 지진은", "사람이 느끼지 못하는 경우가 많아요"], size=32, w=6.4).move_to([0, -1.1, 0])
        self.say(f"숫자가 {o('클수록')} 지진의 세기가 커요",
                 "규모의 숫자가 클수록 지진의 세기가 커요. 규모가 작은 지진은 사람이 느끼지 못하는 경우가 많아요.")
        self.play(FadeIn(n1, shift=UP * 0.2), run_time=0.6)
        self.play(FadeIn(n2, shift=UP * 0.2), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        ph = F.photo("w4u13/cracked_road", height=4.5).move_to([0, 0.05, 0])
        self.say(f"큰 규모의 지진은 {r_('큰 피해')}를 줘요",
                 "큰 규모의 지진이 일어나면 땅이 갈라지고 건물이 무너지기도 해요. 2023년 튀르키예와 시리아에서 일어난 규모 7.8의 지진으로 도로가 갈라지고 끊어졌어요.")
        self.play(FadeIn(ph), run_time=0.6)
        a, t = F.callout(ph, P["crack"], "갈라진 도로", to=(1.5, -1.0), size=34, color=RED)
        self.play(GrowArrow(a), FadeIn(t), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        steps = VGroup(*[text_card([f"{i}. {s}"], size=34, w=9.6) for i, s in
                         enumerate(["책상 아래로 들어가 책상 다리를 꼭 잡아요", "흔들림이 멈출 때까지 안내 방송을 들어요",
                                    "흔들림이 멈추면 질서를 지키며 운동장으로 대피해요"], 1)])
        steps.arrange(DOWN, buff=0.25).move_to([0, 0.35, 0])
        self.say("학교에서 지진이 나면", "학교에서 지진이 나면 책상 아래로 들어가 책상 다리를 꼭 잡고 머리와 몸을 보호해요. 흔들림이 멈추면 승강기 대신 계단으로, 질서를 지키며 운동장으로 대피해요.")
        self.play(FadeIn(steps, lag_ratio=0.3), run_time=1.2)
        self.settle()
        self.repeat("규모")


class w4u13(W4U13):
    """render.sh가 폴더 이름을 장면 이름으로 넘기므로 같은 장면을 이 이름으로도 둠"""
    pass
