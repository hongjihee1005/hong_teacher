"""「과학 낱말 사전」 5학년 2학기 1단원 — 혼합물의 분리 (낱말 7개: 혼합물, 혼합물의 분리, 체, 흡착포, 거름, 증발, 해수 담수화)

바탕: grade5/science/sem2/u1-1 ~ u1-6.html (원본 grade5/science/_build_tb/src2/u1-*.html)
  혼합물(u1-1 '두 가지 이상의 물질이 각각의 성질이 변하지 않은 채 섞여 있는 것을 혼합물', 소금물·설탕물·공기·사탕수수,
    바닷물 → 소금 · 금광석 → 금 · 고무나무 → 천연고무액 · 사탕수수 → 설탕, 분리하는 까닭),
  혼합물의 분리(u1-4 '혼합물 속의 각 물질은 성질이 변하지 않은 채로 섞여 있으므로, 각 물질의 성질을 이용해 분리할 수 있어요',
    u1-1 생각 바로잡기 '소금의 성질은 그대로예요'),
  체(u1-2 '체(거르는 도구)', '눈 크기보다 큰 알갱이는 체에 남고, 작은 알갱이는 빠져나가요', 모래 ＜ 체의 눈 ＜ 자갈, 좁쌀 ＜ 쌀 ＜ 팥, 해변 쓰레기 수거 장비),
  흡착포(u1-3 '흡착포: 바다에 유출된 기름을 제거하는 데 이용하는 종이', 기름은 위쪽·물은 아래쪽, 스포이트, '물 위의 기름이 흡착포에 흡수돼요'),
  거름(u1-4 '물에 녹는 물질과 녹지 않는 물질을 걸러서 분리하는 방법을 거름', 거름종이 위 모래 · 빠져나간 소금물),
  증발(u1-4 증발 장치, 가열하는 동안·끝난 후 관찰, '소금물에서 물이 증발했기 때문', 염전·말린 과일),
  해수 담수화(u1-5 '해수 담수화란 바닷물에서 소금 성분을 제거하여 생활용수로 사용할 수 있도록 만드는 과정', 정수기·마스크).
실제 그림: photos/w5u21/ (WANT.md)
미리보기: MEDIA=media_p/w5u21 ./render.sh w5u21 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w5u21
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, Arrow, FadeIn, FadeOut, GrowArrow, Transform, VGroup)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, T, g, o
from scikit import RED, clear_stage
import kit_s5u21 as K
import firstkit as F
from kit_w3u2 import WordScene, text_card


def desal_diagram():
    """해수 담수화 장치 그림(사진 대신): 바닷물 → 필터 관 → 생활용수, 소금이 많은 물은 따로 나감"""
    import numpy as np
    from manim import Circle, Line, Rectangle, RoundedRectangle
    rng = np.random.default_rng(5)
    g_ = VGroup()
    sea = Rectangle(width=1.8, height=1.7, fill_color="#3D8BD4", fill_opacity=1, stroke_color=INK, stroke_width=4).move_to([-2.6, 0, 0])
    dots = VGroup(*[Circle(radius=0.045, fill_color="#FFFFFF", fill_opacity=1, stroke_color="#A9A9A9", stroke_width=1.5)
                    .move_to([-2.6 + rng.uniform(-0.75, 0.75), rng.uniform(-0.7, 0.7), 0]) for _ in range(26)])
    fresh = Rectangle(width=1.8, height=1.7, fill_color="#CFE9F8", fill_opacity=1, stroke_color=INK, stroke_width=4).move_to([2.6, 0, 0])
    tubes = VGroup(*[RoundedRectangle(width=2.0, height=0.36, corner_radius=0.17, fill_color="#F4F6F8", fill_opacity=1,
                                      stroke_color="#59636E", stroke_width=3).move_to([0, 0.55 - 0.42 * i, 0]) for i in range(4)])
    p1 = Arrow([-1.65, 0, 0], [-1.05, 0, 0], buff=0, color="#3D8BD4", stroke_width=10, max_tip_length_to_length_ratio=0.45)
    p2 = Arrow([1.05, 0, 0], [1.65, 0, 0], buff=0, color="#7FC1E8", stroke_width=10, max_tip_length_to_length_ratio=0.45)
    p3 = Arrow([0, -1.0, 0], [0, -1.65, 0], buff=0, color="#2E6BA8", stroke_width=10, max_tip_length_to_length_ratio=0.45)
    l1 = T("바닷물", 34, INK).next_to(sea, UP, buff=0.15)
    l2 = T("필터 관", 34, INK).next_to(tubes, UP, buff=0.15)
    l3 = T("생활용수", 34, INK).next_to(fresh, UP, buff=0.15)
    l4 = T("소금이 많이 남은 물", 28, SOFT).next_to(p3, DOWN, buff=0.08)
    g_.add(sea, dots, fresh, tubes, p1, p2, p3, l1, l2, l3, l4)
    return g_


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


class W5U21(WordScene):
    GRADE, SEM = 5, 2
    UNIT = 1
    EP_TITLE = "혼합물의 분리"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(["혼합물", "혼합물의 분리", "체", "흡착포", "거름", "증발", "해수 담수화"],
                   "오늘은 혼합물의 분리 단원의 낱말 일곱 개를 배워요. 혼합물, 혼합물의 분리, 체, 흡착포, 거름, 증발, 해수 담수화예요.",
                   per_row=4)
        self.w_mixture()
        self.w_separate()
        self.w_sieve()
        self.w_pad()
        self.w_filter()
        self.w_evap()
        self.compare()
        self.w_desal()
        self.quiz([
            (["두 가지 이상의 물질이 각각의 성질이", "변하지 않은 채 섞여 있는 것"], "ㅎㅎㅁ", "혼합물",
             "두 가지 이상의 물질이 각각의 성질이 변하지 않은 채 섞여 있는 것은 무엇일까요?", "정답은 혼합물이에요."),
            (["바다에 유출된 기름을", "제거하는 데 이용하는 종이"], "ㅎㅊㅍ", "흡착포",
             "바다에 유출된 기름을 제거하는 데 이용하는 종이는 무엇일까요?", "정답은 흡착포예요."),
            (["물에 녹는 물질과 녹지 않는 물질을", "걸러서 분리하는 방법"], "ㄱㄹ", "거름",
             "물에 녹는 물질과 녹지 않는 물질을 걸러서 분리하는 방법은 무엇일까요?", "정답은 거름이에요."),
            (["바닷물에서 소금 성분을 제거하여", "생활용수로 사용할 수 있도록 만드는 과정"], "ㅎㅅ ㄷㅅㅎ", "해수 담수화",
             "바닷물에서 소금 성분을 제거하여 생활용수로 사용할 수 있도록 만드는 과정은 무엇일까요?", "정답은 해수 담수화예요."),
        ])
        self.closing(f"{o('혼합물')} 속 물질의 성질을 이용해 {g('분리')}해요\n분리해야 필요한 물질을 얻을 수 있어요",
                     next_preview="과학 낱말 사전 5학년 2학기 · 날씨와 우리 생활")
        self.wait(0.5)

    # ── 1. 혼합물 ──
    def w_mixture(self):
        self.word_intro(1, "혼합물", ["두 가지 이상의 물질이 각각의 성질이", "변하지 않은 채 섞여 있는 것"],
                        "첫 번째 낱말은 혼합물이에요. 혼합물.",
                        "두 가지 이상의 물질이 각각의 성질이 변하지 않은 채 섞여 있는 것을 혼합물이라고 해요.",
                        sub_mean=f"성질이 {o('변하지 않은 채')} 섞여 있어요")
        ph = F.photo("w5u21/sugar_cane", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "사탕수수", size=30)
        nt = text_card(["혼합물의 예", "소금물, 설탕물과 같은 용액,", "공기, 사탕수수 등"], size=32, w=5.8).move_to([3.4, 0.6, 0])
        self.say("혼합물의 예",
                 "혼합물의 예에는 소금물, 설탕물과 같은 용액이나 공기, 사탕수수 등이 있어요. 우리 주변의 바닷물, 공기, 우유, 탄산음료도 혼합물이에요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        pairs = (("바닷물", K.sea_pic(1.9, 1.3), "소금"), ("금광석", K.ore_pic(), "금"),
                 ("고무나무", K.rubber_pic(), "천연고무액"), ("사탕수수", K.cane_pic(), "설탕"))
        cols = VGroup()
        for name, pic, got in pairs:
            card = K.pic_card(pic, name, w=2.7, h=2.3, size=28)
            ar = T("↓ 분리", 28, SOFT)
            res = text_card([o(got)], size=32, w=2.7)
            cols.add(VGroup(card, ar, res).arrange(DOWN, buff=0.18))
        cols.arrange(RIGHT, buff=0.35).move_to([0, 0.25, 0])
        if cols.height > 4.3:
            cols.scale_to_fit_height(4.3)
        self.say(f"분리해야 {o('필요한 물질')}을 얻어요",
                 "바닷물에서 소금, 금광석에서 금, 고무나무에서 천연고무액, 사탕수수에서 설탕을 분리해 얻을 수 있어요. "
                 "혼합물에는 여러 가지 물질이 섞여 있어서, 분리해야 필요한 물질을 얻을 수 있기 때문이에요.")
        self.play(FadeIn(cols, lag_ratio=0.2), run_time=1.0)
        self.settle()
        self.repeat("혼합물")

    # ── 2. 혼합물의 분리 ──
    def w_separate(self):
        self.word_intro(2, "혼합물의 분리", ["혼합물 속의 각 물질은 성질이 변하지 않은 채로 섞여 있으므로,",
                                          "각 물질의 성질을 이용해 분리할 수 있어요"],
                        "두 번째 낱말은 혼합물의 분리예요. 혼합물의 분리.",
                        "혼합물 속의 각 물질은 성질이 변하지 않은 채로 섞여 있으므로, 각 물질의 성질을 이용해 분리할 수 있어요.",
                        sub_mean=f"각 물질의 {o('성질')}을 이용해요", head_size=54)
        rows = VGroup(*[text_card(l, size=32, w=3.9) for l in
                        ([o("알갱이의 크기"), "모래와 자갈"], [o("위아래 위치"), "물과 기름"], [o("물에 녹는 성질"), "소금과 모래"])])
        rows.arrange(RIGHT, buff=0.3).move_to([0, 0.9, 0])
        nt = text_card(["소금물에서 소금을 분리해도", f"소금의 성질은 {o('그대로예요')}"], size=34).move_to([0, -1.2, 0])
        self.say("성질의 차이를 이용해요",
                 "모래와 자갈은 알갱이의 크기, 물과 기름은 위아래 위치, 소금과 모래는 물에 녹는 성질의 차이를 이용해 분리해요. "
                 "소금물에서 소금을 분리하면 소금의 성질이 바뀔까요? 아니요, 소금의 성질은 그대로예요.")
        self.play(FadeIn(rows, lag_ratio=0.2), run_time=0.8)
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        self.repeat("혼합물의 분리")

    # ── 3. 체 ──
    def w_sieve(self):
        self.word_intro(3, "체", ["거르는 도구", "알갱이의 크기 차이를 이용해 분리해요"],
                        "세 번째 낱말은 체예요. 체.",
                        "체는 거르는 도구예요. 알갱이의 크기 차이를 이용해 체로 분리해요.",
                        sub_mean=f"알갱이의 {o('크기')} 차이")
        S = K.Sieve(-3.2, 0.2, 4.6, 1.0)
        body = S.body()
        sand, grav = S.inside(150, 11, 1, (0.16, 0.24))
        tr = K.tray(-3.2, -1.9, 5.4)
        nt = text_card(["눈 크기보다 큰 알갱이는 체에 남고,", "작은 알갱이는 빠져나가요"], size=32, w=6.0).move_to([3.4, 1.0, 0])
        self.say(f"큰 알갱이는 {o('남고')}, 작은 알갱이는 빠져나가요",
                 "모래와 자갈의 혼합물을 체에 붓고 흔들면, 체의 눈 크기보다 큰 알갱이는 체에 남고, 작은 알갱이는 빠져나가요.")
        self.play(FadeIn(body), FadeIn(tr), FadeIn(sand), FadeIn(grav), FadeIn(nt), run_time=0.7)
        moving = VGroup(body, sand, grav)
        for _ in range(2):
            self.play(moving.animate.shift(RIGHT * 0.15), run_time=0.12)
            self.play(moving.animate.shift(LEFT * 0.3), run_time=0.18)
            self.play(moving.animate.shift(RIGHT * 0.15), run_time=0.12)
        fallen = K.sand_dots(-5.4, -1.0, -1.75, -1.6, 150, 2)
        self.play(Transform(sand, fallen), run_time=0.9)
        tags = VGroup(T("자갈 — 체에 남아요", 28).next_to(body, UP, buff=0.2), T("모래 — 빠져나가요", 28).next_to(tr, DOWN, buff=0.15))
        eq = text_card(["모래 알갱이의 크기", "＜ 체의 눈 크기", "＜ 자갈 알갱이의 크기"], size=30, w=5.8).move_to([3.4, -1.1, 0])
        self.say("모래 ＜ 체의 눈 ＜ 자갈",
                 "모래는 체를 빠져나가고, 자갈은 체에 남아요. 체의 눈 크기는 모래 알갱이보다 크고 자갈 알갱이보다 작아야 해요.")
        self.play(FadeIn(tags), FadeIn(eq), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        bowls = VGroup(K.grain_bowl(["z"], name="좁쌀", size=28), K.grain_bowl(["r"], name="쌀", size=28),
                       K.grain_bowl(["p"], name="팥", size=28)).arrange(RIGHT, buff=0.8).move_to([0, 0.9, 0])
        lt = VGroup(T("＜", 44).move_to((bowls[0].get_right() + bowls[1].get_left()) / 2 + UP * 0.1),
                    T("＜", 44).move_to((bowls[1].get_right() + bowls[2].get_left()) / 2 + UP * 0.1))
        nt2 = text_card(["체로 모래와 조개 분리하기, 해변 쓰레기 수거 장비,", "마스크로 황사 걸러 내기도 크기 차이를 이용해요"],
                        size=30).move_to([0, -1.5, 0])
        self.say("좁쌀 ＜ 쌀 ＜ 팥",
                 "좁쌀, 쌀, 팥이 섞인 혼합물도 알갱이의 크기가 달라서 눈 크기가 다른 체로 차례로 분리할 수 있어요. "
                 "체로 모래와 조개를 분리하거나, 해변 쓰레기 수거 장비로 모래와 쓰레기를 분리하거나, 마스크로 황사를 걸러 내는 것도 크기 차이를 이용한 예예요.")
        self.play(FadeIn(bowls, lag_ratio=0.2), FadeIn(lt), run_time=0.8)
        self.play(FadeIn(nt2), run_time=0.5)
        self.settle()
        self.repeat("체")

    # ── 4. 흡착포 ──
    def w_pad(self):
        self.word_intro(4, "흡착포", ["바다에 유출된 기름을", "제거하는 데 이용하는 종이"],
                        "네 번째 낱말은 흡착포예요. 흡착포.",
                        "흡착포는 바다에 유출된 기름을 제거하는 데 이용하는 종이예요.",
                        sub_mean=f"기름을 {o('흡수')}하는 종이")
        G = K.Glass(-3.4, -2.0, 2.4, 3.2, "beaker")
        liq = K.layered(G, 1.9, 0.5)
        gl = G.glass()
        l1 = T("기름", 28).move_to([-1.6, -2.0 + 2.15, 0])
        l2 = T("물", 28).move_to([-1.6, -2.0 + 0.9, 0])
        nt = text_card([f"기름은 {o('위쪽')}에, 물은 {b_('아래쪽')}에 있어요", "세게 흔들어도 시간이 지나면", "다시 층을 이루어요"],
                       size=30, w=6.2).move_to([3.3, 0.8, 0])
        self.say(f"기름은 {o('위쪽')}, 물은 {b_('아래쪽')}",
                 "물과 기름의 혼합물을 살펴보면 기름은 위쪽에, 물은 아래쪽에 있어요. 세게 흔들어도 시간이 지나면 다시 층을 이루어요. "
                 "그래서 위에 있는 기름을 스포이트로 뽑아 옮기거나 흡착포로 흡수해 분리해요.")
        self.play(FadeIn(liq), FadeIn(gl), FadeIn(l1), FadeIn(l2), FadeIn(nt), run_time=0.7)
        pd = K.pad().move_to([-3.4, -2.0 + 2.45, 0])
        self.play(FadeIn(pd, shift=DOWN * 0.4), run_time=0.5)
        self.play(Transform(liq, K.layered(G, 1.9, 0.12)), Transform(pd, K.pad(K.OIL).move_to(pd.get_center())), run_time=1.2)
        self.settle()
        clear_stage(self, keep=(self.head,))
        ph = F.photo("w4u22/oil_spill", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "바다에 유출된 기름", size=30)
        nt2 = text_card(["물 위의 기름이", f"흡착포에 {o('흡수')}돼요", "국 위에 뜬 기름 떠내기도", "섞이지 않는 액체 혼합물의 분리예요"],
                        size=30, w=6.0).move_to([3.4, 0.4, 0])
        self.say("바다에 유출된 기름을 흡착포로 제거해요",
                 "흡착포를 대면 물 위의 기름이 흡착포에 흡수돼요. 바다에 유출된 기름을 흡착포로 제거하거나, 국 위에 뜬 기름을 떠내는 것도 "
                 "섞이지 않는 액체 혼합물을 분리하는 예예요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(nt2), run_time=0.5)
        self.settle()
        self.repeat("흡착포")

    # ── 5. 거름 ──
    def w_filter(self):
        self.word_intro(5, "거름", ["물에 녹는 물질과 녹지 않는 물질을", "걸러서 분리하는 방법"],
                        "다섯 번째 낱말은 거름이에요. 거름.",
                        "물에 녹는 물질과 녹지 않는 물질을 걸러서 분리하는 방법을 거름이라고 해요.",
                        sub_mean=f"걸러서 분리하는 {o('거름')}")
        R = K.FilterRig(-2.4, 1.4, -2.3)
        stand, fun, paper = R.stand(), R.funnel(), R.paper()
        bk = R.bk.glass()
        rod = R.rod()
        self.say("소금과 모래의 혼합물을 물에 넣고 저어 거름 장치로 걸러요",
                 "소금과 모래의 혼합물을 물에 넣고 유리 막대로 저은 뒤, 거름 장치에 유리 막대를 타고 흐르도록 천천히 부어요.")
        self.play(FadeIn(stand), FadeIn(fun), FadeIn(paper), FadeIn(bk), FadeIn(rod), run_time=0.7)
        res = R.residue()
        liq = R.liquid_in(0.8)
        self.play(FadeIn(liq), FadeIn(res), run_time=0.5)
        drip = R.drip(0.5)
        fil = R.filtrate(0.5)
        self.play(FadeIn(drip), FadeIn(fil), Transform(liq, R.liquid_in(0.2)), run_time=1.2)
        tip_paper = [R.cx + 0.2, R.top - 0.75, 0]
        t1 = text_card([o("모래"), "거름종이 위에 남아요"], size=28, w=4.2).move_to([3.4, 1.3, 0])
        t2 = text_card([b_("소금물"), "거름종이를 빠져나가요"], size=28, w=4.2).move_to([3.4, -1.0, 0])
        a1 = Arrow(t1.get_left(), tip_paper, color=ORANGE, stroke_width=6, buff=0.1)
        a2 = Arrow(t2.get_left(), R.bk.glass().get_right() + LEFT * 0.1, color=BLUE, stroke_width=6, buff=0.1)
        self.say(f"모래는 {o('남고')}, 소금물은 {b_('빠져나가요')}",
                 "거름종이 위에는 물에 녹지 않는 모래가 남고, 거름종이를 빠져나간 소금물에는 물에 녹은 소금이 들어 있어요.")
        self.play(FadeIn(t1), GrowArrow(a1), FadeIn(t2), GrowArrow(a2), run_time=0.7)
        self.settle()
        nt = text_card(["전통 장을 만들 때 메주를 건져 낸", "혼합물을 천으로 걸러 내요"], size=30, w=6.0).move_to([3.4, -0.75, 0])
        self.say("생활 속 거름",
                 "전통 장을 만들 때 메주를 건져 낸 혼합물을 천으로 걸러 내는 것도 거름이에요.")
        self.play(FadeOut(t2), FadeOut(a2), FadeIn(nt), run_time=0.5)
        self.settle()
        self.repeat("거름")

    # ── 6. 증발 ──
    def w_evap(self):
        self.word_intro(6, "증발", ["소금물을 가열하면 물이 증발하고", "하얀색 알갱이(소금)가 남아요"],
                        "여섯 번째 낱말은 증발이에요. 증발.",
                        "소금물을 증발 접시에 붓고 가열하면 물이 증발하고, 하얀색 알갱이인 소금이 남아요.",
                        sub_mean=f"물이 {o('증발')}하고 소금이 남아요")
        hp = K.hot_plate_on(False, 5.0).move_to([-3.2, -1.85, 0])
        D = K.EvapDish(-3.2, -1.62, 3.8)
        dish = D.body()
        wat = D.water(1.0)
        nt = text_card(["가열하기 전: 아무 변화가 없어요"], size=28, w=6.4).move_to([3.3, 1.5, 0])
        self.say("증발 장치로 소금물에서 소금을 분리해요",
                 "거름종이를 빠져나간 소금물을 증발 접시에 절반 정도 붓고, 보안경과 면장갑을 착용한 뒤 가열판을 약하게 켜요. 가열하기 전에는 아무 변화가 없어요.")
        self.play(FadeIn(hp), FadeIn(dish), FadeIn(wat), FadeIn(nt), run_time=0.6)
        self.play(Transform(hp, K.hot_plate_on(True, 5.0).move_to([-3.2, -1.85, 0])), run_time=0.4)
        stm = D.steam()
        nt2 = text_card(["가열하는 동안: 김이 나면서 물이 끓고,", "물의 양이 점점 줄어요.",
                         "하얀색 알갱이가 생기고 사방으로 튀어요."], size=28, w=6.4).move_to([3.3, 0.1, 0])
        s1 = D.salt(20, 3)
        self.say("김이 나면서 물의 양이 점점 줄어요",
                 "가열하는 동안에는 김이 나면서 물이 끓고, 물의 양이 점점 줄어요. 하얀색 알갱이가 생기고 사방으로 튀어요.")
        self.play(FadeIn(stm), Transform(wat, D.water(0.45)), FadeIn(s1), FadeIn(nt2), run_time=1.2)
        s2 = D.salt(46, 3)
        nt3 = text_card(["가열이 끝난 후: 물이 거의 보이지 않고,", "하얀색 알갱이의 양이 많아져요."], size=28, w=6.4).move_to([3.3, -1.6, 0])
        self.say(f"하얀색 알갱이는 {o('소금')}이에요",
                 "가열이 끝난 후에는 물이 거의 보이지 않고, 하얀색 알갱이의 양이 많아져요. 증발 접시에 남은 하얀색 알갱이는 소금이에요. "
                 "소금물에서 물이 증발했기 때문이에요.")
        self.play(FadeOut(stm), FadeOut(wat), Transform(s1, s2), FadeIn(nt3),
                  Transform(hp, K.hot_plate_on(False, 5.0).move_to([-3.2, -1.85, 0])), run_time=1.0)
        self.settle()
        clear_stage(self, keep=(self.head,))
        ph = F.photo("w3u22/salt_pan", width=6.4).move_to([-3.2, 0.3, 0])
        c1 = F.caption(ph, "염전", size=30)
        nt4 = text_card(["염전에서 바닷물을 모아", f"햇빛과 바람으로 {o('소금')}을 얻어요", "과일을 말려 말린 과일을 만들 때도",
                         "물을 증발시켜요"], size=30, w=6.0).move_to([3.4, 0.4, 0])
        self.say("생활 속 증발",
                 "염전에서는 바닷물을 모아 햇빛과 바람으로 물을 증발시켜 소금을 얻어요. 과일을 건조해 말린 과일을 만들 때도 과일 속 물을 증발시켜요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(nt4), run_time=0.5)
        self.settle()
        self.repeat("증발")

    # ── 거름 · 증발 견주기 ──
    def compare(self):
        self.section("견주어 봐요")
        a = text_card([o("거름"), "물에 녹지 않는 모래를", "거름종이로 걸러요"], size=34, w=5.0)
        b = text_card([b_("증발"), "소금물에서 물을 증발시켜", "소금을 얻어요"], size=34, w=5.0)
        row = VGroup(a, T("→", 60), b).arrange(RIGHT, buff=0.4).move_to([0, 0.9, 0])
        top = T("소금과 모래의 혼합물 + 물", 34).next_to(row, UP, buff=0.35)
        nt = text_card(["소금과 모래가 섞인 혼합물은 물에 녹인 뒤 거름 장치를 이용하여 모래를 분리한 다음,",
                        "증발 장치를 이용하여 소금을 분리합니다"], size=28).move_to([0, -1.6, 0])
        self.say("거름 다음에 증발",
                 "소금과 모래가 섞인 혼합물은 물에 녹인 뒤 거름 장치를 이용하여 모래를 분리한 다음, 증발 장치를 이용하여 소금을 분리해요.")
        self.play(FadeIn(top), FadeIn(row, lag_ratio=0.3), run_time=0.9)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        clear_stage(self)

    # ── 7. 해수 담수화 ──
    def w_desal(self):
        self.word_intro(7, "해수 담수화", ["바닷물에서 소금 성분을 제거하여", "생활용수로 사용할 수 있도록 만드는 과정"],
                        "마지막 일곱 번째 낱말은 해수 담수화예요. 해수 담수화.",
                        "해수 담수화란 바닷물에서 소금 성분을 제거하여 생활용수로 사용할 수 있도록 만드는 과정이에요.",
                        sub_mean=f"바닷물을 {b_('생활용수')}로")
        ph = desal_diagram().scale_to_fit_width(6.6).move_to([-3.3, 0.1, 0])
        c1 = VGroup()
        nt = text_card(["바닷물은 소금 등이 녹아 있어", "바로 사용하기 어려워요", f"해수 담수화 장치는 바닷물에서", f"소금 등을 {o('걸러 내요')}"],
                       size=30, w=6.0).move_to([3.4, 0.4, 0])
        self.say("바닷물에서 소금 등을 걸러 내요",
                 "바닷물은 소금 등 여러 가지 물질이 섞여 있어 그대로 마실 수 없어요. 해수 담수화 장치는 바닷물에서 소금 등을 걸러 내어 "
                 "식수나 생활용수로 사용할 수 있게 해요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt2 = text_card([f"물이나 공기 속 오염 물질을 {o('분리')}해", "깨끗한 자원을 얻을 수 있습니다"], size=38).move_to([0, 0.9, 0])
        nt3 = text_card(["정수기, 마스크, 인공지능 폐기물 선별 장치도", "혼합물의 분리 기술을 이용한 장치예요"], size=32).move_to([0, -1.1, 0])
        self.say(f"오염 물질을 {o('분리')}해 깨끗한 자원을 얻어요",
                 "물이나 공기 속 오염 물질을 분리해 깨끗한 자원을 얻을 수 있어요. 정수기, 마스크, 인공지능 폐기물 선별 장치도 "
                 "혼합물의 분리 기술을 이용한 장치예요.")
        self.play(FadeIn(nt2), run_time=0.5)
        self.play(FadeIn(nt3, shift=UP * 0.2), run_time=0.5)
        self.settle()
        self.repeat("해수 담수화")


class w5u21(W5U21):
    """render.sh가 폴더 이름을 장면 이름으로 넘기므로 같은 장면을 이 이름으로도 둠"""
    pass
