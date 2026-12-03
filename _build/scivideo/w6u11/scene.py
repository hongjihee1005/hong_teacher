"""「과학 낱말 사전」 6학년 1학기 1단원 — 산과 염기
(낱말 11개: 분류 기준, 지시약, 리트머스 시험지, 페놀프탈레인 용액, 산성 용액, 염기성 용액, 붉은 양배추 용액,
 산성화, 산성비, 해양 산성화, 토양 산성화)

바탕: grade6/science/sem1/u1-1 ~ u1-6.html (원본 grade6/science/_build_tb/src/u1-*.html)
  분류 기준(u1-1 '분류 기준은 관찰 결과를 바탕으로 객관적이고 명확한 질문으로 세워요', 여섯 용액, 친구와 비교),
  지시약(u1-2 '어떤 용액을 만났을 때 그 용액의 성질에 따라 색깔이 변하는 물질'),
  리트머스 시험지 · 페놀프탈레인 용액 · 산성 용액 · 염기성 용액(u1-2 정리 표), 붉은 양배추 용액(u1-2 색깔 변화표),
  산성·염기성 용액의 성질(u1-3 탄산 칼슘·단백질), 섞기(u1-4), 생활 속 이용(u1-5),
  산성화 · 산성비 · 해양 산성화 · 토양 산성화(u1-6).
실제 그림: photos/w6u11/ (WANT.md)
미리보기: MEDIA=media_p/w6u11 ./render.sh w6u11 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w6u11
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, FadeIn, FadeOut, Indicate, SurroundingRectangle, Transform, VGroup)

from series_style import BLUE, GREEN, INK, ORANGE, SOFT, T, M, g, o
from scikit import RED, clear_stage
import kit_s6u11 as K
import kit_s5u24 as Q
import firstkit as F
from kit_w3u2 import WordScene, text_card


def b_(s):
    return f'<span foreground="{BLUE}">{s}</span>'


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


WORDS = ["분류 기준", "지시약", "리트머스 시험지", "페놀프탈레인 용액", "산성 용액", "염기성 용액", "붉은 양배추 용액",
         "산성화", "산성비", "해양 산성화", "토양 산성화"]


def lines_(xs, size=26, col=INK, buff=0.14):
    return VGroup(*[T(x, size, col) for x in xs]).arrange(DOWN, buff=buff)


class W6U11(WordScene):
    GRADE, SEM = 6, 1
    UNIT = 1
    EP_TITLE = "산과 염기"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(WORDS,
                   "오늘은 산과 염기 단원의 낱말 열한 개를 배워요. 분류 기준, 지시약, 리트머스 시험지, 페놀프탈레인 용액, "
                   "산성 용액, 염기성 용액, 붉은 양배추 용액, 산성화, 산성비, 해양 산성화, 토양 산성화예요.",
                   per_row=4)
        self.w_criteria()
        self.w_indicator()
        self.w_litmus()
        self.w_phenol()
        self.w_acid()
        self.w_base()
        self.w_cabbage()
        self.mix()
        self.life()
        self.w_acidify()
        self.w_rain()
        self.w_sea()
        self.w_soil()
        self.quiz([
            (["어떤 용액을 만났을 때 그 용액의 성질에 따라", "색깔이 변하는 물질"], "ㅈㅅㅇ", "지시약",
             "어떤 용액을 만났을 때 그 용액의 성질에 따라 색깔이 변하는 물질은 무엇일까요?", "정답은 지시약이에요."),
            (["어떤 물질이 원래의 성질에서", "점차 산성으로 변하는 것"], "ㅅㅅㅎ", "산성화",
             "어떤 물질이 원래의 성질에서 점차 산성으로 변하는 것을 무엇이라고 할까요?", "정답은 산성화예요."),
            (["대기 중의 오염 물질이 빗물에 녹아", "일반적인 비보다 더 산성을 띠는 비"], "ㅅㅅㅂ", "산성비",
             "대기 중의 오염 물질이 빗물에 녹아 일반적인 비보다 더 산성을 띠는 비는 무엇일까요?", "정답은 산성비예요."),
            (["바닷물이 산성을 띠는 현상"], "ㅎㅇ ㅅㅅㅎ", "해양 산성화",
             "바닷물이 산성을 띠는 현상은 무엇일까요?", "정답은 해양 산성화예요."),
        ])
        self.closing(f"{r_('산성 용액')}과 {b_('염기성 용액')}은 {o('지시약')}으로 분류해요\n산성화를 줄이려고 {g('함께')} 노력해요",
                     next_preview="과학 낱말 사전 6학년 1학기 · 물체의 운동")
        self.wait(0.5)

    # ── 1. 분류 기준 ──
    def w_criteria(self):
        self.word_intro(1, "분류 기준", ["분류 기준은 관찰 결과를 바탕으로", "객관적이고 명확한 질문으로 세워요"],
                        "첫 번째 낱말은 분류 기준이에요. 분류 기준.",
                        "여러 가지 용액의 색깔, 투명한 정도, 그 밖의 특징을 관찰하고 비슷한 점과 다른 점을 찾아 분류 기준을 세워요. "
                        "분류 기준은 관찰 결과를 바탕으로 객관적이고 명확한 질문으로 세워요.",
                        sub_mean=f"{o('객관적')}이고 {o('명확한')} 질문")
        bots = VGroup(*[K.dropper_bottle(s, 1.25, size=24) for s in K.SOL]).arrange(RIGHT, buff=0.55, aligned_edge=DOWN)
        bots.move_to([0, 0.15, 0])
        self.say("여섯 가지 용액을 관찰해요",
                 "식초, 레몬즙, 빨랫비누 물, 석회수, 묽은 염산, 묽은 수산화 나트륨 용액의 색깔, 투명한 정도, 그 밖의 특징을 관찰해요.")
        self.play(FadeIn(bots, lag_ratio=0.15), run_time=1.0)
        self.settle()
        clear_stage(self, keep=(self.head,))
        good = Q.res_bin("알맞은 분류 기준", 6.2, 3.6, GREEN, size=32)
        bad = Q.res_bin("알맞지 않은 분류 기준", 6.2, 3.6, RED, size=32)
        VGroup(good, bad).arrange(RIGHT, buff=0.4).move_to([0, -0.05, 0])
        gt = lines_(["색깔이 있는가?", "투명한가?", "흔든 뒤 5초 이상", "거품이 유지되는가?"], 28).move_to(good.box.get_center() + DOWN * 0.3)
        bt = lines_(["용액이 예쁜가?", "좋은 냄새가 나는가?", "사람들이 많이 쓰는", "인기 있는 용액인가?"], 28).move_to(bad.box.get_center() + DOWN * 0.3)
        self.say(f"누가 보아도 같은 답이 나오는 {o('질문')}",
                 "색깔이 있는가, 투명한가, 흔든 뒤 5초 이상 거품이 유지되는가는 알맞은 분류 기준이에요. "
                 "용액이 예쁜가, 좋은 냄새가 나는가, 사람들이 많이 쓰는 인기 있는 용액인가는 사람마다 생각이 달라서 알맞은 분류 기준이 아니에요.")
        self.play(FadeIn(good), FadeIn(gt), run_time=0.6)
        self.play(FadeIn(bad), FadeIn(bt), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        q = Q.chip_card("색깔이 있는가?", col=ORANGE, size=34).move_to([0, 1.7, 0])
        yes = Q.res_bin("그렇다", 6.0, 2.6, GREEN, size=30)
        no = Q.res_bin("그렇지 않다", 6.0, 2.6, BLUE, size=30)
        VGroup(yes, no).arrange(RIGHT, buff=0.4).move_to([0, -0.6, 0])
        yt = lines_(["식초, 레몬즙,", "빨랫비누 물"], 30).move_to(yes.box.get_center() + DOWN * 0.25)
        nt = lines_(["석회수, 묽은 염산,", "묽은 수산화 나트륨 용액"], 30).move_to(no.box.get_center() + DOWN * 0.25)
        self.say("분류 기준에 따라 분류해요",
                 "색깔이 있는가를 기준으로 분류하면 식초, 레몬즙, 빨랫비누 물은 그렇다, "
                 "석회수, 묽은 염산, 묽은 수산화 나트륨 용액은 그렇지 않다로 나뉘어요.")
        self.play(FadeIn(q), run_time=0.4)
        self.play(FadeIn(yes), FadeIn(yt), FadeIn(no), FadeIn(nt), run_time=0.8)
        self.settle()
        self.say(f"겉보기 성질이 비슷하면 {r_('구분하기 어려워요')}",
                 "겉보기 성질이 비슷한 석회수, 묽은 염산, 묽은 수산화 나트륨 용액은 쉽게 구분되지 않아요.")
        self.play(Indicate(nt, color=RED, scale_factor=1.06), run_time=1.0)
        self.settle()
        self.repeat("분류 기준")

    # ── 2. 지시약 ──
    def w_indicator(self):
        self.word_intro(2, "지시약", ["어떤 용액을 만났을 때 그 용액의 성질에 따라", "색깔이 변하는 물질"],
                        "두 번째 낱말은 지시약이에요. 지시약.",
                        "지시약은 어떤 용액을 만났을 때 그 용액의 성질에 따라 색깔이 변하는 물질이에요.",
                        sub_mean=f"성질에 따라 {o('색깔')}이 변해요")
        lit = VGroup(K.litmus(K.LIT_B, 0.42, 1.7), K.litmus(K.LIT_R, 0.42, 1.7)).arrange(RIGHT, buff=0.25)
        c1 = Q.icard(lit, "리트머스 시험지", w=3.8, h=3.4, size=28)
        c2 = Q.icard(K.dropper_bottle(None, 1.3, col=K.CLEAR, op=0.5), "페놀프탈레인 용액", w=3.8, h=3.4, size=28)
        c3 = Q.icard(K.dropper_bottle(None, 1.3, col=K.CAB_SOL, op=0.9), "붉은 양배추 용액", w=3.8, h=3.4, size=28)
        row = VGroup(c1, c2, c3).arrange(RIGHT, buff=0.4).move_to([0, 0.3, 0])
        self.say("색깔이 없고 투명한 용액도 분류할 수 있어요",
                 "색깔이 없고 투명한 용액은 눈으로 보아서는 구분하기 어려워요. 용액의 성질에 따라 색깔이 변하는 물질, 지시약을 넣어 봐요. "
                 "리트머스 시험지, 페놀프탈레인 용액, 붉은 양배추 용액이 지시약이에요.")
        self.play(FadeIn(row, lag_ratio=0.3), run_time=1.0)
        self.settle()
        self.repeat("지시약")

    # ── 3. 리트머스 시험지 ──
    def w_litmus(self):
        self.word_intro(3, "리트머스 시험지", ["리트머스이끼에서 뽑은 액에", "종이를 담갔다가 말려 만들어요"],
                        "세 번째 낱말은 리트머스 시험지예요. 리트머스 시험지.",
                        "리트머스 시험지는 리트머스이끼에서 뽑은 액에 종이를 담갔다가 말려 만들어요. 푸른색과 붉은색 리트머스 시험지가 있어요.",
                        sub_mean=f"{b_('푸른색')}과 {r_('붉은색')} 시험지")
        P_ = K.SpotPlate(6, 1, gap=2.05, r=0.62, center=(0, 0.35), names=[s["sh"] for s in K.SOL], size=22)
        for i, s in enumerate(K.SOL):
            P_.liq[i].set_fill(s["c"], opacity=s["op"] * 0.9)
        blue = VGroup(*[K.litmus(K.LIT_B).rotate(-0.2).move_to(P_.center(i) + [-0.22, 0.25, 0]) for i in range(6)])
        red = VGroup(*[K.litmus(K.LIT_R).rotate(0.2).move_to(P_.center(i) + [0.22, 0.25, 0]) for i in range(6)])
        self.say("홈판의 용액에 리트머스 시험지를 넣어요",
                 "홈판의 각 홈에 용액을 넣고, 푸른색 리트머스 시험지와 붉은색 리트머스 시험지를 넣어 색깔 변화를 관찰해요.")
        self.play(FadeIn(P_.all()), run_time=0.6)
        self.play(FadeIn(blue), FadeIn(red), run_time=0.6)
        self.settle()
        anims = []
        for i, s in enumerate(K.SOL):
            if s["acid"]:
                anims.append(blue[i].animate.set_fill(K.LIT_R))
            else:
                anims.append(red[i].animate.set_fill(K.LIT_B))
        nt = text_card([f"{b_('푸른색')} 리트머스 시험지가 {r_('붉은색')}으로 변하는 용액",
                        f"{r_('붉은색')} 리트머스 시험지가 {b_('푸른색')}으로 변하는 용액"], size=30).move_to([0, -1.75, 0])
        self.say("색깔이 변하는 시험지가 용액마다 달라요",
                 "식초, 레몬즙, 묽은 염산에서는 푸른색 리트머스 시험지가 붉은색으로 변해요. "
                 "빨랫비누 물, 석회수, 묽은 수산화 나트륨 용액에서는 붉은색 리트머스 시험지가 푸른색으로 변해요.")
        self.play(*anims, run_time=1.4)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        self.repeat("리트머스 시험지")

    # ── 4. 페놀프탈레인 용액 ──
    def w_phenol(self):
        self.word_intro(4, "페놀프탈레인 용액", ["색깔이 없고 투명한 지시약", "어떤 용액에서는 붉은색으로 변해요"],
                        "네 번째 낱말은 페놀프탈레인 용액이에요. 페놀프탈레인 용액.",
                        "페놀프탈레인 용액은 색깔이 없고 투명한 지시약이에요. 어떤 용액에 떨어뜨리면 붉은색으로 변해요.",
                        sub_mean=f"색깔이 없다가 {r_('붉은색')}으로", head_size=50)
        P_ = K.SpotPlate(6, 1, gap=2.05, r=0.62, center=(0, 0.1), names=[s["sh"] for s in K.SOL], size=22)
        for i, s in enumerate(K.SOL):
            P_.liq[i].set_fill(s["c"], opacity=s["op"] * 0.9)
        bot = K.dropper_bottle(None, 1.0, col=K.CLEAR, op=0.5).rotate(3.1416).move_to([P_.xs[0], 1.75, 0])
        self.say("각 홈에 한두 방울씩 떨어뜨려요",
                 "각 홈에 용액을 넣은 뒤 페놀프탈레인 용액을 한두 방울씩 떨어뜨려요.")
        self.play(FadeIn(P_.all()), FadeIn(bot), run_time=0.6)
        self.play(bot.animate.set_x(P_.xs[5]), run_time=1.2)
        self.play(FadeOut(bot), run_time=0.3)
        anims = [P_.liq[i].animate.set_fill(K.PINK, opacity=0.85) for i, s in enumerate(K.SOL) if not s["acid"]]
        nt = text_card([f"빨랫비누 물, 석회수, 묽은 수산화 나트륨 용액 → {r_('붉은색')}",
                        "식초, 레몬즙, 묽은 염산 → 변화 없음"], size=30).move_to([0, -1.75, 0])
        self.say(f"세 용액에서 {r_('붉은색')}으로 변해요",
                 "빨랫비누 물, 석회수, 묽은 수산화 나트륨 용액에서는 페놀프탈레인 용액이 붉은색으로 변하고, "
                 "식초, 레몬즙, 묽은 염산에서는 변하지 않아요.")
        self.play(*anims, run_time=1.2)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        self.repeat("페놀프탈레인 용액")

    # ── 5. 산성 용액 ──
    def w_acid(self):
        self.word_intro(5, "산성 용액", ["푸른색 리트머스 시험지가 붉은색으로 변하고,", "페놀프탈레인 용액이 변하지 않는 용액"],
                        "다섯 번째 낱말은 산성 용액이에요. 산성 용액.",
                        "푸른색 리트머스 시험지가 붉은색으로 변하고, 페놀프탈레인 용액이 변하지 않는 용액을 산성 용액이라고 해요.",
                        sub_mean=f"푸른색 리트머스 → {r_('붉은색')}")
        bots = VGroup(*[K.dropper_bottle(K.SOL[i], 1.4, size=26) for i in (0, 1, 4)]).arrange(RIGHT, buff=0.7, aligned_edge=DOWN)
        bots.move_to([-3.3, 0.3, 0])
        tab = text_card(["푸른색 리트머스 시험지 → " + r_("붉은색"), "페놀프탈레인 용액 → 변화 없음"], size=30, w=6.2).move_to([3.3, 0.3, 0])
        self.say("식초, 레몬즙, 묽은 염산은 산성 용액이에요",
                 "식초, 레몬즙, 묽은 염산은 산성 용액이에요. 푸른색 리트머스 시험지를 붉은색으로 변하게 하고, 페놀프탈레인 용액의 색깔은 변하지 않아요.")
        self.play(FadeIn(bots, lag_ratio=0.2), run_time=0.8)
        self.play(FadeIn(tab), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        mats = VGroup(Q.icard(K.eggshell(2.4), "달걀 껍데기", w=3.2, h=2.8, size=28),
                      Q.icard(K.clamshell(2.4), "조개껍데기", w=3.2, h=2.8, size=28)).arrange(RIGHT, buff=0.35).move_to([-3.2, 0.85, 0])
        nt = text_card([f"주요 성분: {o('탄산 칼슘')}", f"산성 용액에 넣으면 {r_('기포가 발생하며 녹아요')}"], size=30, w=6.0).move_to([3.3, 0.85, 0])
        nt2 = text_card(["대리암 조각도 주요 성분이 탄산 칼슘이라", "묽은 염산에서 녹아요"], size=28).move_to([0, -1.55, 0])
        self.say(f"산성 용액은 {o('탄산 칼슘')}을 녹여요",
                 "달걀 껍데기와 조개껍데기의 주요 성분은 탄산 칼슘이에요. 묽은 염산에 넣으면 기포가 발생하며 녹아요. "
                 "산성 용액은 탄산 칼슘을 녹이는 성질이 있어요. 대리암 조각도 주요 성분이 탄산 칼슘이라 묽은 염산에서 녹아요.")
        self.play(FadeIn(mats), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.play(FadeIn(nt2), run_time=0.5)
        self.settle()
        self.repeat("산성 용액")

    # ── 6. 염기성 용액 ──
    def w_base(self):
        self.word_intro(6, "염기성 용액", ["붉은색 리트머스 시험지가 푸른색으로 변하고,", "페놀프탈레인 용액이 붉은색으로 변하는 용액"],
                        "여섯 번째 낱말은 염기성 용액이에요. 염기성 용액.",
                        "붉은색 리트머스 시험지가 푸른색으로 변하고, 페놀프탈레인 용액이 붉은색으로 변하는 용액을 염기성 용액이라고 해요.",
                        sub_mean=f"붉은색 리트머스 → {b_('푸른색')}")
        bots = VGroup(*[K.dropper_bottle(K.SOL[i], 1.4, size=26) for i in (2, 3, 5)]).arrange(RIGHT, buff=0.7, aligned_edge=DOWN)
        bots.move_to([-3.3, 0.3, 0])
        tab = text_card(["붉은색 리트머스 시험지 → " + b_("푸른색"), "페놀프탈레인 용액 → " + r_("붉은색")], size=30, w=6.2).move_to([3.3, 0.3, 0])
        self.say("빨랫비누 물, 석회수, 묽은 수산화 나트륨 용액은 염기성 용액이에요",
                 "빨랫비누 물, 석회수, 묽은 수산화 나트륨 용액은 염기성 용액이에요. 붉은색 리트머스 시험지를 푸른색으로, 페놀프탈레인 용액을 붉은색으로 변하게 해요.")
        self.play(FadeIn(bots, lag_ratio=0.2), run_time=0.8)
        self.play(FadeIn(tab), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        mats = VGroup(Q.icard(K.egg_white(2.4), "삶은 달걀흰자", w=3.2, h=2.8, size=28),
                      Q.icard(K.chicken(2.4), "삶은 닭 가슴살", w=3.2, h=2.8, size=28)).arrange(RIGHT, buff=0.35).move_to([-3.2, 0.85, 0])
        nt = text_card([f"주요 성분: {o('단백질')}", f"염기성 용액에 넣으면 {b_('흐물흐물해지며 녹아요')}"], size=30, w=6.0).move_to([3.3, 0.85, 0])
        nt2 = text_card(["두부도 주요 성분이 단백질이라", "묽은 수산화 나트륨 용액에서 녹아요"], size=28).move_to([0, -1.55, 0])
        self.say(f"염기성 용액은 {o('단백질')}을 녹여요",
                 "삶은 달걀흰자와 삶은 닭 가슴살의 주요 성분은 단백질이에요. 묽은 수산화 나트륨 용액에 넣고 시간이 지나면 녹아요. "
                 "염기성 용액은 단백질을 녹이는 성질이 있어요. 두부도 주요 성분이 단백질이라 묽은 수산화 나트륨 용액에서 녹아요.")
        self.play(FadeIn(mats), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.play(FadeIn(nt2), run_time=0.5)
        self.settle()
        self.repeat("염기성 용액")

    # ── 7. 붉은 양배추 용액 ──
    def w_cabbage(self):
        self.word_intro(7, "붉은 양배추 용액", ["산성 용액에서는 붉은색 계열,", "염기성 용액에서는 푸른색이나 노란색 계열"],
                        "일곱 번째 낱말은 붉은 양배추 용액이에요. 붉은 양배추 용액.",
                        "붉은 양배추 용액도 지시약으로 쓸 수 있어요. 붉은 양배추 용액은 산성 용액에서는 붉은색 계열, "
                        "염기성 용액에서는 푸른색이나 노란색 계열로 변해요.",
                        sub_mean=f"산성은 {r_('붉은색')}, 염기성은 {b_('푸른색')}·노란색", head_size=50)
        ph = F.photo("w6u11/red_cabbage", width=6.0).move_to([-3.4, 0.35, 0])
        c1 = F.caption(ph, "붉은 양배추", size=30)
        bot = K.dropper_bottle(None, 1.5, col=K.CAB_SOL, op=0.9)
        nt = text_card(["붉은 양배추를 잘게 잘라", "뜨거운 물에 우려낸 뒤 거르면", f"{o('보라색')} 용액이 돼요"], size=30, w=5.0)
        right = VGroup(bot, nt).arrange(DOWN, buff=0.3).move_to([3.4, 0.3, 0])
        self.say("붉은 양배추 용액도 지시약이에요",
                 "붉은 양배추를 잘게 잘라 뜨거운 물을 붓고 색깔이 우러나면, 식힌 뒤 체로 걸러요. 보라색 붉은 양배추 용액이 완성돼요. 붉은 양배추 용액도 지시약으로 쓸 수 있어요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(right), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        P_ = K.SpotPlate(6, 1, gap=2.05, r=0.62, center=(0, 1.0), names=[s["sh"] for s in K.SOL], size=22)
        for i in range(6):
            P_.liq[i].set_fill(K.CAB_SOL, opacity=0.85)
        bar = K.color_bar(11.0, 0.5, size=26).move_to([0, -1.6, 0])
        self.say("산성 용액은 붉은색 계열로 변해요",
                 "각 홈에 붉은 양배추 용액을 다섯 방울씩 떨어뜨리면 식초, 레몬즙, 묽은 염산은 붉은색 계열로, "
                 "빨랫비누 물과 석회수는 푸른색 계열로, 묽은 수산화 나트륨 용액은 노란색 계열로 변해요.")
        self.play(FadeIn(P_.all()), run_time=0.6)
        self.play(*[P_.liq[i].animate.set_fill(K.CAB[s["cab"]], opacity=0.9) for i, s in enumerate(K.SOL)], run_time=1.4)
        self.play(FadeIn(bar), run_time=0.6)
        self.settle()
        self.say("리트머스 시험지와 분류한 결과가 같아요",
                 "붉은 양배추 용액으로 분류한 결과는 리트머스 시험지와 페놀프탈레인 용액으로 분류한 결과와 같아요. "
                 "붉은 양배추 용액의 색깔은 농도나 만든 때에 따라 조금씩 다를 수 있어서 비슷한 계열의 색깔로 분류해요.")
        self.play(Indicate(bar, scale_factor=1.03), run_time=1.0)
        self.settle()
        self.repeat("붉은 양배추 용액")

    # ── 섞으면 ──
    def mix(self):
        self.section("산성 용액과 염기성 용액을 섞으면")
        P_ = K.SpotPlate(6, 1, gap=1.75, r=0.55, center=(0, 1.0), names=["0방울", "5방울", "10방울", "15방울", "20방울", "25방울"], size=22)
        for i in range(6):
            P_.liq[i].set_fill(K.MIX_A[0], opacity=0.9)
        cap = T("묽은 염산 + 붉은 양배추 용액에 묽은 수산화 나트륨 용액을 넣어요", 28, INK).next_to(P_.base, UP, buff=0.2)
        self.say("묽은 염산에 묽은 수산화 나트륨 용액을 넣어요",
                 "묽은 염산에 붉은 양배추 용액을 떨어뜨리고, 묽은 수산화 나트륨 용액을 홈마다 다른 방울 수만큼 넣어요.")
        self.play(FadeIn(P_.all()), FadeIn(cap), run_time=0.6)
        self.play(*[P_.liq[i].animate.set_fill(K.MIX_A[i], opacity=0.9) for i in range(6)], run_time=1.6)
        nt = text_card([f"{r_('산성')}이 점점 약해지다가 {b_('염기성')}으로 변해요",
                        "산성 용액과 염기성 용액이 만나면 용액의 성질이 변해요"], size=32).move_to([0, -1.45, 0])
        self.say(f"산성이 약해지다가 {b_('염기성')}으로 변해요",
                 "묽은 수산화 나트륨 용액을 많이 넣을수록 붉은 양배추 용액의 색깔은 붉은색 계열에서 푸른색 계열로 변해요. "
                 "산성이 점점 약해지다가 염기성으로 변해요. 산성 용액과 염기성 용액이 만나면 용액의 성질이 변해요. "
                 "반대로 염기성 용액에 산성 용액을 계속 넣으면 염기성이 약해지다가 산성으로 변해요.")
        self.play(FadeIn(nt), run_time=0.6)
        self.settle()
        clear_stage(self)

    # ── 생활 속 이용 ──
    def life(self):
        self.section("생활 속 산성 용액과 염기성 용액")
        a = Q.res_bin("산성 용액", 6.2, 3.0, RED, size=34)
        b = Q.res_bin("염기성 용액", 6.2, 3.0, BLUE, size=34)
        VGroup(a, b).arrange(RIGHT, buff=0.4).move_to([0, 0.35, 0])
        at = lines_(["레몬즙, 식초,", "변기 청소용 세제, 구연산 용액"], 28).move_to(a.box.get_center() + DOWN * 0.25)
        bt = lines_(["제산제, 제빵 소다 용액,", "욕실 청소용 표백제, 하수구 세정제"], 28).move_to(b.box.get_center() + DOWN * 0.25)
        self.say("우리 주변의 산성 용액과 염기성 용액",
                 "레몬즙, 식초, 변기 청소용 세제, 구연산 용액은 산성 용액이고, 제산제, 제빵 소다 용액, 욕실 청소용 표백제, 하수구 세정제는 염기성 용액이에요.")
        self.play(FadeIn(a), FadeIn(at), run_time=0.6)
        self.play(FadeIn(b), FadeIn(bt), run_time=0.6)
        self.settle()
        clear_stage(self)
        ph = F.photo("w6u11/lemon_fish", width=5.6).move_to([-3.6, 0.55, 0])
        c1 = F.caption(ph, "생선 요리와 레몬", size=28)
        cards = VGroup(
            text_card(["레몬즙(산성)을 뿌려", "생선 요리의 비린내를 약하게 해요"], size=26, w=6.4),
            text_card(["위액(산성)이 많이 나와 속이 쓰릴 때", "염기성인 제산제를 먹어요"], size=26, w=6.4),
            text_card(["머리카락의 단백질을 녹이는", "염기성인 하수구 세정제로 하수구를 뚫어요"], size=26, w=6.4),
        ).arrange(DOWN, buff=0.18).move_to([3.15, 0.25, 0])
        self.say("성질을 이용하거나 섞었을 때의 변화를 이용해요",
                 "생선 요리에 레몬즙을 뿌려 비린내를 약하게 해요. 위액이 많이 나와 속이 쓰릴 때 염기성인 제산제를 먹어 속 쓰림을 약하게 해요. "
                 "머리카락의 주요 성분인 단백질을 녹이는 염기성 용액인 하수구 세정제로 막힌 하수구를 뚫어요. "
                 "산성 용액과 염기성 용액은 각각의 성질을 이용하기도 하고, 섞었을 때 성질이 변하는 것을 이용하기도 해요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(cards, lag_ratio=0.35), run_time=1.2)
        self.settle()
        clear_stage(self)

    # ── 8. 산성화 ──
    def w_acidify(self):
        self.word_intro(8, "산성화", ["어떤 물질이 원래의 성질에서", "점차 산성으로 변하는 것"],
                        "여덟 번째 낱말은 산성화예요. 산성화.",
                        "어떤 물질이 원래의 성질에서 점차 산성으로 변하는 것을 산성화라고 해요.",
                        sub_mean=f"점차 {r_('산성')}으로 변해요")
        c1 = Q.icard(K.rain_cloud(2.2), "산성비", w=3.8, h=3.2, size=32)
        c2 = Q.icard(K.coral_reef(True, 1.0), "해양 산성화", w=3.8, h=3.2, size=32)
        c3 = Q.icard(K.soil(True, 2.2), "토양 산성화", w=3.8, h=3.2, size=32)
        row = VGroup(c1, c2, c3).arrange(RIGHT, buff=0.4).move_to([0, 0.55, 0])
        nt = text_card(["산성화는 생태계에 큰 피해를 주고 있어요"], size=32).move_to([0, -1.75, 0])
        self.say("산성비, 해양 산성화, 토양 산성화",
                 "산성비, 해양 산성화, 토양 산성화 등 산성화는 생태계에 큰 피해를 주고 있어요.")
        self.play(FadeIn(row, lag_ratio=0.3), run_time=1.0)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        self.repeat("산성화")

    # ── 9. 산성비 ──
    def w_rain(self):
        self.word_intro(9, "산성비", ["대기 중의 오염 물질이 빗물에 녹아", "일반적인 비보다 더 산성을 띠는 비"],
                        "아홉 번째 낱말은 산성비예요. 산성비.",
                        "대기 중의 오염 물질이 빗물에 녹아 일반적인 비보다 더 산성을 띠는 비를 산성비라고 해요.",
                        sub_mean=f"오염 물질이 빗물에 {r_('녹아요')}")
        fac = K.fit(K.factory(1.0), 3.4, 2.6).move_to([-4.6, 0.2, 0])
        rc = K.fit(K.rain_cloud(2.6), 3.2, 2.0).move_to([-1.2, 1.1, 0])
        arr = K.arrow_right(-2.9, -2.4, 0.9)
        nt = text_card(["공장이나 자동차, 발전소 등에서 나오는", "연기 속의 오염 물질이", f"녹아 {r_('산성비')}가 돼요"], size=28, w=5.6).move_to([3.6, 0.6, 0])
        self.say("연기 속의 오염 물질이 녹아 산성비가 돼요",
                 "공장이나 자동차, 발전소 등에서 나오는 연기 속의 오염 물질이 빗물에 녹아 산성비가 돼요.")
        self.play(FadeIn(fac), run_time=0.5)
        self.play(FadeIn(arr), FadeIn(rc), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        row = VGroup(Q.icard(K.tree(1.6, dry=True), "숲의 나무가 말라\n숲이 황폐해져요", w=3.9, h=3.6, size=26),
                     Q.icard(K.lake(2.6, dead=True), "호수나 강의 물고기,\n플랑크톤 등이 죽기도 해요", w=3.9, h=3.6, size=26),
                     Q.icard(K.statue(1.0, damaged=True), "대리암 조각상이나\n건축물이 훼손돼요", w=3.9, h=3.6, size=26))
        row.arrange(RIGHT, buff=0.35).move_to([0, 0.2, 0])
        self.say("산성비의 피해",
                 "산성비가 내리면 숲의 나무가 말라 숲이 황폐해지고, 호수나 강이 산성화되어 물고기, 플랑크톤 등이 죽기도 해요. "
                 "대리암으로 만든 조각상이나 건축물이 점점 훼손돼요.")
        self.play(FadeIn(row, lag_ratio=0.3), run_time=1.0)
        self.settle()
        self.repeat("산성비")

    # ── 10. 해양 산성화 ──
    def w_sea(self):
        self.word_intro(10, "해양 산성화", ["바닷물이 산성을 띠는 현상"],
                        "열 번째 낱말은 해양 산성화예요. 해양 산성화.",
                        "바닷물이 산성을 띠는 현상을 해양 산성화라고 해요.",
                        sub_mean=f"{b_('바닷물')}이 산성을 띠어요")
        r1 = K.coral_reef(False, 1.35).move_to([-4.9, 0.55, 0])
        r2 = K.coral_reef(True, 1.35).move_to([-1.75, 0.55, 0])
        ar = K.arrow_right(-3.35, -3.15, 0.55)
        ph = VGroup(r1, ar, r2)
        c1 = VGroup(T("건강한 산호", 26, INK).next_to(r1, DOWN, buff=0.2),
                    T("하얗게 변한 산호", 26, INK).next_to(r2, DOWN, buff=0.2))
        nt = text_card(["조개껍데기가 얇아져요", f"산호가 하얗게 변하는 {o('백화 현상')}", "바다 생물의 다양성이 줄어들어요"], size=28, w=5.8).move_to([3.4, 0.9, 0])
        nt2 = text_card(["껍데기·뼈대의 주요 성분인", f"{o('탄산 칼슘')}이 산성 용액에 녹아요"], size=28, w=5.8).move_to([3.4, -1.25, 0])
        self.say(f"산호가 하얗게 변하는 {o('백화 현상')}",
                 "해양 산성화로 조개껍데기가 얇아지고, 산호가 하얗게 변하는 백화 현상이 일어나며, 바다 생물의 다양성이 줄어들어요. "
                 "조개와 산호의 껍데기와 뼈대의 주요 성분인 탄산 칼슘이 산성 용액에 녹기 때문이에요. "
                 "해양 산성화의 주된 원인은 바닷물에 많이 녹아든 이산화 탄소예요.")
        self.play(FadeIn(ph), FadeIn(c1), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.play(FadeIn(nt2), run_time=0.5)
        self.settle()
        self.repeat("해양 산성화")

    # ── 11. 토양 산성화 ──
    def w_soil(self):
        self.word_intro(11, "토양 산성화", ["흙이 산성을 띠는 현상"],
                        "열한 번째 낱말은 토양 산성화예요. 토양 산성화.",
                        "흙이 산성을 띠는 현상을 토양 산성화라고 해요.",
                        sub_mean=f"{o('흙')}이 산성을 띠어요")
        s1 = K.fit(K.soil(False, 2.6), 3.2, 2.4)
        s2 = K.fit(K.soil(True, 2.6), 3.2, 2.4)
        pair = VGroup(s1, s2).arrange(RIGHT, buff=0.6).move_to([-3.3, 0.5, 0])
        arr = K.arrow_right(s1.get_right()[0] + 0.05, s2.get_left()[0] - 0.05, s1.get_center()[1])
        nt = text_card(["식물이 잘 자라지 못해요", "흙 속 미생물의 활동이 줄어들어요", "숲이 황폐해지기도 해요"], size=28, w=5.8).move_to([3.5, 0.9, 0])
        nt2 = text_card(["화학 비료나 농약을 지나치게 쓰고,", f"{r_('산성비')}가 내려서 일어나요"], size=28, w=5.8).move_to([3.5, -1.25, 0])
        self.say("식물이 잘 자라지 못해요",
                 "토양 산성화가 일어나면 식물이 잘 자라지 못하고, 흙 속 미생물의 활동이 줄어들며, 숲이 황폐해지기도 해요. "
                 "화학 비료나 농약의 과도한 사용과 산성비 등으로 토양 산성화가 일어나요.")
        self.play(FadeIn(pair), FadeIn(arr), run_time=0.6)
        self.play(FadeIn(nt), run_time=0.5)
        self.play(FadeIn(nt2), run_time=0.5)
        self.settle()
        self.say(f"산성화를 줄이려면 {g('함께')} 노력해요",
                 "산성화를 일으키는 주요 원인인 환경 오염 물질을 줄이려고 노력해야 해요. "
                 "자전거나 대중교통을 이용해 자동차 이용을 줄이고, 친환경 에너지를 더 많이 써야 해요.")
        self.settle()
        self.repeat("토양 산성화")
