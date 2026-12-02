"""「과학 낱말 사전」 5학년 1학기 1단원 — 지층과 화석 (낱말 6개: 지층, 퇴적암, 이암 · 사암 · 역암, 화석,
산호 화석 · 고사리 화석, 화석 산지)

바탕: grade5/science/sem1/u1-1 ~ u1-7.html (원본 grade5/science/_build_tb/src/u1-*.html)
  지층(u1-1 '자갈, 모래, 진흙 등의 다양한 퇴적물이 쌓여 층을 이루는 것을 지층이라고 해요', '산비탈이나 바닷가의 절벽',
    수평인·휘어진·끊어진 지층, 한눈에 쏙 '여러 층으로 이루어져 줄무늬가 보이고, 모양이 다양', u1-2 '아래에 있는 층은 위에 있는 층보다 먼저'),
  퇴적암(u1-3 '오랜 시간에 걸쳐 지층이 만들어질 때 퇴적물은 굳어져 암석이 돼요. 이 암석을 퇴적암', '지층은 주로 퇴적암으로',
    '퇴적물이 눌려 알갱이 사이가 좁아지고, 물에 녹아 있는 물질이 알갱이를 붙게 해'),
  이암·사암·역암(u1-3 '알갱이의 크기에 따라 이암, 사암, 역암으로 분류', 이암 진흙·사암 모래·역암 큰 자갈에 모래나 진흙),
  화석(u1-4 '옛날에 살았던 생물의 몸체나 흔적이 지층 속에 남아 있는 것을 화석', 발자국·배설물, u1-5 만들어지는 과정),
  산호 화석·고사리 화석(u1-6 따뜻하고 깊이가 얕은 바다 / 따뜻하고 습기가 많은 육지, 공룡 발자국으로 알 수 있는 것),
  화석 산지(u1-6 '화석이 많이 발견되는 곳을 화석 산지라고 해요', u1-7 상족암·채석강·고정리·가진리).
실제 그림: photos/w5u11/ (WANT.md)
미리보기: MEDIA=media_p/w5u11 ./render.sh w5u11 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w5u11
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

import numpy as np
from manim import (DOWN, LEFT, RIGHT, UP, FadeIn, FadeOut, GrowArrow, Group, Transform, VGroup)

from series_style import BLUE, GREEN, INK, ORANGE, PAPER, SOFT, M, T, g, o
from scikit import RED, clear_stage
import kit_s5u11 as K
import firstkit as F
from kit_w3u2 import WordScene, text_card

P = {
    "layer": (700, 420),
    "ammonite": (960, 540),
    "track": (960, 600),
    "fern": (960, 540),
}


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


class W5U11(WordScene):
    GRADE, SEM = 5, 1
    UNIT = 1
    EP_TITLE = "지층과 화석"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(["지층", "퇴적암", "이암 · 사암 · 역암", "화석", "산호 화석 · 고사리 화석", "화석 산지"],
                   "오늘은 지층과 화석 단원의 낱말 여섯 개를 배워요. 지층, 퇴적암, 이암과 사암과 역암, 화석, "
                   "산호 화석과 고사리 화석, 화석 산지예요.", per_row=3)
        self.w_strata()
        self.w_sedrock()
        self.w_three()
        self.w_fossil()
        self.w_env()
        self.w_site()
        self.quiz([
            (["자갈, 모래, 진흙 등의 다양한 퇴적물이", "쌓여 층을 이루는 것"], "ㅈㅊ", "지층",
             "자갈, 모래, 진흙 등의 다양한 퇴적물이 쌓여 층을 이루는 것은 무엇일까요?", "정답은 지층이에요."),
            (["지층이 만들어질 때", "퇴적물이 굳어져 된 암석"], "ㅌㅈㅇ", "퇴적암",
             "오랜 시간에 걸쳐 지층이 만들어질 때 퇴적물이 굳어져 된 암석은 무엇일까요?", "정답은 퇴적암이에요."),
            (["옛날에 살았던 생물의 몸체나 흔적이", "지층 속에 남아 있는 것"], "ㅎㅅ", "화석",
             "옛날에 살았던 생물의 몸체나 흔적이 지층 속에 남아 있는 것은 무엇일까요?", "정답은 화석이에요."),
            (["화석이 많이 발견되는 곳"], "ㅎㅅ ㅅㅈ", "화석 산지",
             "화석이 많이 발견되는 곳을 무엇이라고 할까요?", "정답은 화석 산지예요."),
        ])
        self.closing(f"{o('지층')}은 주로 {o('퇴적암')}으로 이루어져 있고\n{g('화석')}은 과거 지구에 관한 많은 정보를 알려 줘요",
                     next_preview="과학 낱말 사전 5학년 · 빛의 성질")
        self.wait(0.5)

    # ── 1. 지층 ──
    def w_strata(self):
        self.word_intro(1, "지층", ["자갈, 모래, 진흙 등의 다양한 퇴적물이", "쌓여 층을 이루는 것"],
                        "첫 번째 낱말은 지층이에요. 지층.",
                        "자갈, 모래, 진흙 등의 다양한 퇴적물이 쌓여 층을 이루는 것을 지층이라고 해요.",
                        sub_mean=f"퇴적물이 쌓여 {o('층')}을 이뤄요")
        ph = F.photo("w5u11/strata_cliff", height=4.5).move_to([0, 0.05, 0])
        self.say("바닷가 절벽의 지층", "지층은 산비탈이나 바닷가의 절벽 등에서 볼 수 있어요.")
        self.play(FadeIn(ph), run_time=0.6)
        a, t = F.callout(ph, P["layer"], "줄무늬", to=(2.0, 1.55), size=34)
        self.play(GrowArrow(a), FadeIn(t), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        cards = VGroup(*[VGroup(K.strata(k, w=3.4, h=2.2), T(n, 30)).arrange(DOWN, buff=0.2)
                         for k, n in (("flat", "수평인 지층"), ("fold", "휘어진 지층"), ("fault", "끊어진 지층"))])
        cards.arrange(RIGHT, buff=0.5).move_to([0, 0.4, 0])
        self.say(f"모양이 {o('다양')}해요",
                 "지층은 여러 층으로 이루어져 줄무늬가 보이고, 모양이 다양해요. 수평인 지층, 휘어진 지층, 끊어진 지층이 있어요.")
        self.play(FadeIn(cards, lag_ratio=0.25), run_time=0.9)
        self.settle()
        clear_stage(self, keep=(self.head,))
        nt = text_card([f"지층의 아래에 있는 층은", f"위에 있는 층보다 {o('먼저')} 만들어졌어요"], size=40).move_to([0, 0.4, 0])
        self.say(f"아래층이 {o('먼저')}", "지층의 아래에 있는 층은 위에 있는 층보다 먼저 만들어진 것이에요.")
        self.play(FadeIn(nt, shift=UP * 0.2), run_time=0.5)
        self.settle()
        self.repeat("지층")

    # ── 2. 퇴적암 ──
    def w_sedrock(self):
        self.word_intro(2, "퇴적암", ["오랜 시간에 걸쳐 지층이 만들어질 때", "퇴적물이 굳어져 된 암석"],
                        "두 번째 낱말은 퇴적암이에요. 퇴적암.",
                        "오랜 시간에 걸쳐 지층이 만들어질 때 퇴적물은 굳어져 암석이 돼요. 이 암석을 퇴적암이라고 해요.",
                        sub_mean=f"퇴적물이 굳어진 {o('퇴적암')}")
        gr = K.grains(0.0, 0.0, w=6.0).move_to([0, 0.5, 0])
        self.say("퇴적물 알갱이를 크게 그린 그림", "퇴적물 알갱이를 크게 그린 그림이에요.")
        self.play(FadeIn(gr), run_time=0.6)
        self.say(f"눌리고, {o('붙어요')}",
                 "퇴적물이 눌려 알갱이 사이가 좁아지고, 물에 녹아 있는 물질이 알갱이를 붙게 해 오랜 시간에 걸쳐 퇴적암이 돼요.")
        self.play(Transform(gr, K.grains(1.0, 0.0, w=6.0).move_to([0, 0.5, 0])), run_time=1.2)
        self.play(Transform(gr, K.grains(1.0, 1.0, w=6.0).move_to([0, 0.5, 0])), run_time=1.2)
        self.settle()
        nt = text_card([f"지층은 주로 {o('퇴적암')}으로 이루어져 있어요"], size=36).move_to([0, -1.9, 0])
        self.say("지층과 퇴적암", "지층은 주로 퇴적암으로 이루어져 있어요.")
        self.play(FadeIn(nt), run_time=0.4)
        self.settle()
        self.repeat("퇴적암")

    # ── 3. 이암 · 사암 · 역암 ──
    def w_three(self):
        self.word_intro(3, "이암 · 사암 · 역암", ["퇴적암은 알갱이의 크기에 따라", "이암, 사암, 역암으로 분류할 수 있어요"],
                        "세 번째 낱말은 이암, 사암, 역암이에요. 이암, 사암, 역암.",
                        "퇴적암은 암석을 이루고 있는 알갱이의 크기에 따라 이암, 사암, 역암으로 분류할 수 있어요.",
                        sub_mean=f"{o('알갱이의 크기')}에 따라 나눠요", head_size=52)
        cols = VGroup()
        for kind, name, size, desc in (("mud", "이암", "작음", "진흙"), ("sand", "사암", "중간", "모래"),
                                       ("gravel", "역암", "큼", "자갈 + 모래 · 진흙")):
            cols.add(VGroup(K.zoom_rock(kind, 1.2), T(name, 40, INK), T(f"알갱이: {size}", 30, ORANGE),
                            T(desc, 28, SOFT)).arrange(DOWN, buff=0.18))
        cols.arrange(RIGHT, buff=1.0).move_to([0, 0.55, 0])
        self.say(f"{o('이암')}(작음) · {o('사암')}(중간) · {o('역암')}(큼)",
                 "이암은 진흙이나 갯벌의 흙처럼 크기가 매우 작은 알갱이로 이루어져 있어요. 사암은 주로 모래로 이루어져 있어요. "
                 "역암은 자갈로만 이루어진 것이 아니에요. 큰 자갈에 모래나 진흙 등이 섞여 있어요.")
        self.play(FadeIn(cols, lag_ratio=0.3), run_time=1.2)
        self.settle()
        nt = text_card([f"색깔이 아니라 {o('알갱이의 크기')}로 나눠요"], size=32).move_to([0, -2.0, 0])
        self.say("색깔이 아니라 알갱이의 크기로", "색깔이 아니라 알갱이의 크기로 나눠요.")
        self.play(FadeIn(nt), run_time=0.4)
        self.settle()
        self.repeat("이암, 사암, 역암", "다시 한번 말해 봐요. 이암, 사암, 역암.")

    # ── 4. 화석 ──
    def w_fossil(self):
        self.word_intro(4, "화석", ["옛날에 살았던 생물의 몸체나 흔적이", "지층 속에 남아 있는 것"],
                        "네 번째 낱말은 화석이에요. 화석.",
                        "옛날에 살았던 생물의 몸체나 흔적이 지층 속에 남아 있는 것을 화석이라고 해요.",
                        sub_mean=f"생물의 {o('몸체')}나 {o('흔적')}")
        p1 = F.photo("w5u11/ammonite", width=6.2).move_to([-3.25, 0.3, 0])
        c1 = F.caption(p1, "암모나이트 화석 (몸체)", size=30)
        p2 = K.slab("dino_foot", 4.6, 3.4).move_to([3.25, 0.45, 0])
        c2 = T("공룡 발자국 화석 (흔적)", 30).next_to(p2, DOWN, buff=0.25)
        self.say(f"생물의 {o('몸체')}가 남은 화석", "암모나이트 화석은 생물의 몸체가 남은 화석이에요.")
        self.play(FadeIn(p1), FadeIn(c1), run_time=0.6)
        self.settle()
        self.say(f"생물의 {o('흔적')}도 화석이 돼요",
                 "생물의 몸체뿐만 아니라 발자국, 배설물 같은 생물의 흔적도 화석이 될 수 있어요.")
        self.play(FadeIn(p2), FadeIn(c2), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        fs = K.fossil_section(1, w=9.0, h=4.2).move_to([0, 0.15, 0])
        steps = ["생물의 몸체나 흔적 등이 바다나 호수에 가라앉아요.",
                 "생물의 몸체나 흔적 위로 퇴적물이 빠르게 쌓여요.",
                 "오랜 시간에 걸쳐 퇴적물이 계속 쌓여 지층이 만들어지고, 지층 속 생물은 화석이 돼요.",
                 "물 밖으로 드러난 지층이 점점 깎여요.",
                 "지층이 더 많이 깎이면서 지층 속에 있던 화석이 발견돼요."]
        subs = ["① 가라앉아요", f"② {o('퇴적물')}이 빠르게 쌓여요", "③ 화석이 돼요", "④ 깎여요", "⑤ 발견돼요"]
        self.say("화석이 만들어지는 과정", "화석이 만들어지는 과정을 살펴봐요.")
        self.play(FadeIn(fs), run_time=0.6)
        for i in range(5):
            if i:
                self.play(Transform(fs, K.fossil_section(i + 1, w=9.0, h=4.2).move_to([0, 0.15, 0])), run_time=0.8)
            self.say(subs[i], steps[i])
            self.settle()
        self.repeat("화석")

    # ── 5. 산호 화석 · 고사리 화석 ──
    def w_env(self):
        self.word_intro(5, "산호 화석 · 고사리 화석", ["화석으로 화석이 발견된 곳의", "과거 환경을 알 수 있어요"],
                        "다섯 번째 낱말은 산호 화석과 고사리 화석이에요. 산호 화석, 고사리 화석.",
                        "화석을 이용하면 옛날에 살았던 생물의 생김새와 생활 모습, 화석이 발견된 곳의 과거 환경을 알 수 있어요.",
                        sub_mean=f"화석으로 {o('과거 환경')}을 알아요", head_size=48)
        c1 = VGroup(K.slab("coral", 2.4, 2.0), K.warm_sea(3.4, 2.0)).arrange(RIGHT, buff=0.25)
        c1.scale_to_fit_width(6.0)
        l1 = text_card([b_("산호 화석"), "따뜻하고 깊이가 얕은 바다"], size=30, w=6.0)
        g1 = VGroup(c1, l1).arrange(DOWN, buff=0.25).move_to([-3.3, 0.3, 0])
        p2 = F.photo("w5u11/fern_fossil", width=5.0)
        l2 = text_card([g("고사리 화석"), "따뜻하고 습기가 많은 육지"], size=30, w=6.0)
        g2 = Group(p2, l2).arrange(DOWN, buff=0.25).move_to([3.4, 0.3, 0])
        self.say(f"{b_('산호 화석')}: 따뜻하고 깊이가 얕은 바다",
                 "산호 화석이 발견된 곳은 과거에 따뜻하고 깊이가 얕은 바다였어요. 산호는 식물이 아니라 동물이에요.")
        self.play(FadeIn(g1), run_time=0.7)
        self.settle()
        self.say(f"{g('고사리 화석')}: 따뜻하고 습기가 많은 육지",
                 "고사리는 오늘날 따뜻하고 습기가 많은 곳에서 잘 자라요. 그래서 고사리 화석이 발견된 곳은 과거에 따뜻하고 습기가 많은 육지였어요.")
        self.play(FadeIn(g2), run_time=0.7)
        self.settle()
        clear_stage(self, keep=(self.head,))
        tw = K.trackway(w=9.0, h=3.0)[0].move_to([0, 0.6, 0])
        nt = text_card(["공룡 발자국 화석으로 공룡의 크기, 움직임, 종류, 무게 등을 추리할 수 있어요"], size=30).move_to([0, -1.75, 0])
        self.say("공룡 발자국 화석으로 알 수 있는 것",
                 "공룡 발자국 화석으로 공룡의 크기, 움직임, 종류, 무게 등을 추리할 수 있어요. 이처럼 화석은 과거 지구에 관한 많은 정보를 "
                 "알려 줘요. 그래서 화석은 소중히 보존해야 해요.")
        self.play(FadeIn(tw), FadeIn(nt), run_time=0.7)
        self.settle()
        self.repeat("산호 화석, 고사리 화석", "다시 한번 말해 봐요. 산호 화석, 고사리 화석.")

    # ── 6. 화석 산지 ──
    def w_site(self):
        self.word_intro(6, "화석 산지", ["화석이 많이 발견되는 곳"],
                        "마지막 여섯 번째 낱말은 화석 산지예요. 화석 산지.",
                        "우리나라에서는 주로 강가나 바닷가 지층에서 화석이 많이 발견돼요. 화석이 많이 발견되는 곳을 화석 산지라고 해요.")
        rows = VGroup(text_card([f"{o('경기도 화성시 고정리 화석 산지')}: 공룡알 화석"], size=32),
                      text_card([f"{o('경상남도 진주시 가진리 화석 산지')}: 새 발자국 화석"], size=32))
        rows.arrange(DOWN, buff=0.35).move_to([0, 0.4, 0])
        self.say("우리나라의 화석 산지",
                 "경기도 화성시 고정리 화석 산지에서는 공룡알 화석을, 경상남도 진주시 가진리 화석 산지에서는 새 발자국 화석을 볼 수 있어요.")
        self.play(FadeIn(rows, lag_ratio=0.3), run_time=0.8)
        self.settle()
        nt = text_card(["지구의 과거 환경을 알려 주는 지층과 화석을 소중히 보전해요"], size=32).move_to([0, -1.75, 0])
        self.say(f"지층과 화석을 {g('소중히 보전')}해요", "지구의 과거 환경을 알려 주는 지층과 화석을 소중히 보전해요.")
        self.play(FadeIn(nt), run_time=0.4)
        self.settle()
        self.repeat("화석 산지")


class w5u11(W5U11):
    """render.sh가 폴더 이름을 장면 이름으로 넘기므로 같은 장면을 이 이름으로도 둠"""
    pass
