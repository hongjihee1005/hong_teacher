"""「과학 낱말 사전」 6학년 2학기 4단원 — 과학과 나의 진로 (시리즈 마지막 편)
(낱말 8개: 인구 문제, 환경 문제, 윤리 문제, 과학만능주의, 과학적 요소, 과학적 탐구 과정, 진로 목표, 진로 계획)

바탕: grade6/science/sem2/u4-1 ~ u4-5.html (원본 grade6/science/_build_tb/src2/u4-*.html)
  인구·환경·윤리 문제(u4-1 현재 사회의 모습 (가)~(다), 인구 구조 그래프 — 저출산고령사회위원회·지도서 343쪽, 생각의 사슬, 형성 평가 1),
  과학만능주의(u4-2 문제별 과학이 기여하는 방법, 형성 평가 2 '과학이 모든 문제를 해결할 수 있다고 믿는 사고방식', 유전자 편집),
  과학적 요소·과학적 탐구 과정(u4-3 '직업을 잘 수행하기 위해 필요한 과학 지식과, 직업을 수행하면서 겪는 문제를 해결하는 과학적 탐구 과정',
  스마트 팜 운영자·소방관, 물 주는 방식만 다르게), 진로 목표·진로 계획(u4-4 '진로 목표는 장기적인 지향점, 진로 계획은 목표를 이루기 위한
  구체적인 행동', 우주 비행사 현재 → 10년 뒤 → 20년 뒤), u4-5(타자수·전화 교환원 → 새 직업, 도심 항공 교통관제사).
시리즈 마지막 편이라 마무리에 '다음 영상' 대신 시리즈를 마치는 인사를 넣음(closing을 이 편에서 덮어씀).
실제 그림: photos/w6u24/ (WANT.md)
미리보기: MEDIA=media_p/w6u24 ./render.sh w6u24 preview
최종: TTS_SPEED=1.0 ./make_voice.sh w6u24
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from manim import (DOWN, LEFT, RIGHT, UP, DL, Arrow, Create, FadeIn, FadeOut, GrowFromEdge, Indicate, Circumscribe,
                   RoundedRectangle, VGroup)

from series_style import GREEN, INK, ORANGE, PAPER, SOFT, T, M, g, o, plain
from scikit import RED, clear_stage
import kit_s6u24 as K
import firstkit as F
from kit_w3u2 import WordScene, text_card

BLUE2 = "#2F6FD6"


def r_(s):
    return f'<span foreground="{RED}">{s}</span>'


def bl(s):
    return f'<span foreground="{BLUE2}">{s}</span>'


def v_(s):
    return f'<span foreground="{K.P_COL[2]}">{s}</span>'


WORDS = ["인구 문제", "환경 문제", "윤리 문제", "과학만능주의", "과학적 요소", "과학적 탐구 과정", "진로 목표", "진로 계획"]


def photo_or(name, width, fallback):
    p = os.path.join(os.path.dirname(HERE), "photos", name + ".jpg")
    if os.path.exists(p):
        return F.photo(name, width=width)
    fallback.frame = fallback
    return fallback


class W6U24(WordScene):
    GRADE, SEM = 6, 2
    UNIT = 4
    EP_TITLE = "과학과 나의 진로"
    OUT_DIR = HERE

    def construct(self):
        self.opening()
        self.today(WORDS,
                   "오늘은 과학과 나의 진로 단원의 낱말 여덟 개를 배워요. 인구 문제, 환경 문제, 윤리 문제, 과학만능주의, "
                   "과학적 요소, 과학적 탐구 과정, 진로 목표, 진로 계획이에요.",
                   per_row=4)
        self.w_pop()
        self.w_env()
        self.w_ethic()
        self.w_almighty()
        self.w_elem()
        self.w_inquiry()
        self.w_goal()
        self.w_plan()
        self.quiz([
            (["기후 위기, 환경오염과 같은 문제"], "ㅎㄱ ㅁㅈ", "환경 문제",
             "기후 위기, 환경오염과 같은 문제를 무엇이라고 할까요?", "정답은 환경 문제예요."),
            (["과학이 모든 문제를 해결할 수 있다고", "믿는 사고방식"], "ㄱㅎㅁㄴㅈㅇ", "과학만능주의",
             "과학이 모든 문제를 해결할 수 있다고 믿는 사고방식을 무엇이라고 할까요?", "정답은 과학만능주의예요."),
            (["직업을 수행하면서 겪는 문제를", "해결하는 과정"], "ㄱㅎㅈ ㅌㄱ ㄱㅈ", "과학적 탐구 과정",
             "직업을 수행하면서 겪는 문제를 해결하는 과정을 무엇이라고 할까요?", "정답은 과학적 탐구 과정이에요."),
            (["목표를 이루기 위한 구체적인 행동"], "ㅈㄹ ㄱㅎ", "진로 계획",
             "목표를 이루기 위한 구체적인 행동을 무엇이라고 할까요?", "정답은 진로 계획이에요."),
        ])
        self.series_end()
        self.closing(f"과학은 미래 사회의 문제를 해결하는 데 {o('기여')}할 수 있고\n"
                     f"{g('나의 진로')}와도 이어져 있어요")
        self.wait(0.5)

    # ── 1. 인구 문제 ──
    def w_pop(self):
        self.word_intro(1, "인구 문제", ["출생아 수가 줄어 노동력이 부족해지거나", "인구가 늘어 자원이 부족해지는 문제"],
                        "첫 번째 낱말은 인구 문제예요. 인구 문제.",
                        "미래 사회에는 여러 문제가 일어날 수 있어요. 국내에서는 저출산으로 인한 노동력 부족 문제가, "
                        "전 세계적으로는 인구 증가로 인한 자원 부족 문제가 일어날 수 있어요. 이런 문제를 인구 문제라고 해요.",
                        sub_mean=f"{o('노동력')} 부족 · {o('자원')} 부족")
        c = K.icon_card(K.crib(), "(가)", ["출생아 수가", "줄어들고 있어요"], w=3.6, h=3.4, col=K.P_COL[0], size=26, head=30, pic_h=1.4)
        c.move_to([-4.4, -0.3, 0])
        self.say(f"출생아 수가 {o('줄어들고')} 있어요",
                 "비어 있는 신생아 침대처럼, 우리나라는 출생아 수가 줄어들고 있어요.")
        self.play(FadeIn(c, shift=UP * 0.2), run_time=0.6)
        self.settle()
        ch = K.pop_chart(W=6.6, row=0.34, gap=0.1, size=20).move_to([2.35, -0.25, 0])
        src = T("자료: 저출산고령사회위원회", 18, SOFT).next_to(ch.note, LEFT, buff=0.4)
        self.say("우리나라 인구 구조를 나이대별 비율로 살펴봐요",
                 "우리나라 인구 구조를 나이대별 비율 그래프로 살펴봐요. 2040년과 2070년은 앞으로를 예상한 값이에요.")
        self.play(FadeIn(ch.legend), *[FadeIn(nm) for nm, _, _ in ch.rows], FadeIn(ch.note), FadeIn(src), run_time=0.6)
        for nm, bars, nums in ch.rows:
            self.play(*[GrowFromEdge(b_, LEFT) for b_ in bars], run_time=0.3)
            self.add(nums)
        self.settle()
        old = VGroup(*[row[1][2] for row in ch.rows])
        mid = VGroup(*[row[1][1] for row in ch.rows[3:]])
        self.say(f"만 65세 이상은 늘고, 일하는 나이의 비율은 줄어요 → {r_('노동력 부족')}",
                 "만 65세 이상의 비율은 점점 늘어나고, 일을 많이 하는 만 15세에서 64세의 비율은 2020년 뒤 줄어들어요. "
                 "그러면 경제 활동을 할 수 있는 노동력이 부족해질 수 있어요.")
        self.play(*[Circumscribe(b_, color=RED, buff=0.03) for b_ in old], run_time=1.0)
        self.play(*[Indicate(b_, color=RED, scale_factor=1.05) for b_ in mid], run_time=0.9)
        self.settle()
        clear_stage(self, keep=(self.head,))
        t = text_card([f"전 세계적으로는 인구가 {o('증가')}하고 있어요",
                       f"→ 인간이 쓸 수 있는 {r_('자원과 에너지가 부족')}해질 수 있어요"], w=11.0, size=32).move_to([0, -0.2, 0])
        self.say(f"전 세계적으로는 인구 증가 → {r_('자원과 에너지 부족')}",
                 "한편 전 세계적으로는 인구가 증가하고 있어서, 인간이 쓸 수 있는 자원과 에너지가 부족해질 수 있어요.")
        self.play(FadeIn(t), run_time=0.6)
        self.settle()
        self.repeat("인구 문제")

    # ── 2. 환경 문제 ──
    def w_env(self):
        self.word_intro(2, "환경 문제", ["기후 위기, 환경오염과 같은 문제"],
                        "두 번째 낱말은 환경 문제예요. 환경 문제.",
                        "기후 위기, 환경오염과 같은 문제를 환경 문제라고 해요.",
                        sub_mean=f"{g('기후 위기')} · {g('환경오염')}")
        heads = ["현재 사회의 모습", "미래 사회의 문제", "영향 1", "영향 2"]
        ch = K.chain(["이산화 탄소\n배출량이 증가", "기후 위기로\n살기 어려운 환경", "기후 난민이\n생길 수 있어요",
                      "자연재해가 많아지고\n생태계가 파괴돼요"],
                     K.P_COL[1], w=2.75, h=1.55, size=24, gap=0.6, heads=heads).move_to([0, 0.15, 0])
        self.say(f"이산화 탄소 배출량이 {o('증가')}하고 있어요",
                 "전 세계적으로 이산화 탄소 배출량이 증가하고 있어요. 이대로 계속되면 어떻게 될까요?")
        self.play(FadeIn(ch.boxes[0]), run_time=0.6)
        self.settle()
        self.say("기후 위기 → 기후 난민·자연재해·생태계 파괴",
                 "기후 위기로 살기 어려운 환경이 될 수 있어요. 많은 사람이 삶의 터전을 잃고 기후 난민이 될 수 있고, "
                 "자연재해가 많아지고 생태계가 파괴될 수 있어요.")
        for i in range(3):
            self.play(Create(ch.arrows[i]), FadeIn(ch.boxes[i + 1], shift=RIGHT * 0.2), run_time=0.6)
        self.settle()
        note = text_card([f"환경 문제는 일부 나라만이 아니라 {o('전 세계')}가 함께 겪는 문제예요"], w=11.6, size=28).move_to([0, -2.0, 0])
        self.say(f"일부 나라가 아니라 {o('전 세계')}가 함께 겪어요",
                 "미래 사회의 문제는 또 다른 문제를 연쇄적으로 일으킬 수 있어요. 환경 문제는 일부 국가에서만 겪는 문제가 아니에요.")
        self.play(FadeIn(note), run_time=0.5)
        self.settle()
        self.repeat("환경 문제")

    # ── 3. 윤리 문제 ──
    def w_ethic(self):
        self.word_intro(3, "윤리 문제", ["과학 기술이 범죄에 악용되거나", "인간의 존엄성을 침해하는 문제"],
                        "세 번째 낱말은 윤리 문제예요. 윤리 문제.",
                        "과학 기술이 범죄에 악용되거나, 인간의 존엄성을 침해하거나 차별을 일으키는 문제를 윤리 문제라고 해요.",
                        sub_mean=f"과학 기술의 {v_('범죄 악용')} · 존엄성 침해")
        c = K.icon_card(K.expo(), "(다)", ["인공지능 기술 등 과학 기술이", "빠르게 발전하고 있어요"], w=4.6, h=3.4,
                        col=K.P_COL[2], size=24, head=30, pic_h=1.4).move_to([-3.6, -0.3, 0])
        self.say(f"과학 기술이 {o('빠르게')} 발전하고 있어요",
                 "인공지능 기술을 비롯한 과학 기술이 빠른 속도로 발전하고 있어요.")
        self.play(FadeIn(c, shift=UP * 0.2), run_time=0.6)
        self.settle()
        t = text_card(["관련 제도가 늦게 만들어지면", f"과학 기술이 {v_('범죄에 악용')}될 수 있어요", f"예: {v_('개인 정보 유출')}"],
                      w=5.6, size=28).move_to([3.2, -0.3, 0])
        self.say(f"제도가 늦으면 과학 기술이 {v_('범죄에 악용')}될 수 있어요",
                 "과학 기술의 발전 속도에 비해 관련 제도가 늦게 만들어지면, 과학 기술이 범죄에 악용될 수 있어요. 개인 정보 유출도 그 예예요.")
        self.play(FadeIn(t, shift=LEFT * 0.2), run_time=0.6)
        self.settle()
        self.repeat("윤리 문제")

    # ── 4. 과학만능주의 ──
    def w_almighty(self):
        self.word_intro(4, "과학만능주의", ["과학이 모든 문제를 해결할 수 있다고", "믿는 사고방식"],
                        "네 번째 낱말은 과학만능주의예요. 과학만능주의.",
                        "과학만능주의는 과학이 모든 문제를 해결할 수 있다고 믿는 사고방식이에요.",
                        sub_mean=f"과학이 {r_('모든')} 문제를 해결한다고 믿어요")
        ys = [1.15, -0.25, -1.65]
        tags = VGroup(*[K.prob_tag(i, 28).move_to([-4.85, y, 0]) for i, y in enumerate(ys)])
        pics = [K.robot_icon(), K.solar_panel(), K.lock_icon()]
        mains = ["로봇·인공지능 기술로 일을 자동화해요", "친환경적인 재생 에너지를 생산해요", "정보 보안 기술로 해킹을 예방해요"]
        rows = VGroup()
        for i, y in enumerate(ys):
            box = K.rr(9.2, 1.15, PAPER, x=2.25, y=y, stroke=K.P_COL[i], r=0.16)
            pic = K.fit(pics[i], 0.95, 0.85).move_to([-1.75, y, 0])
            m1 = T(mains[i], 28, INK)
            if m1.width > 7.4:
                m1.scale_to_fit_width(7.4)
            m1.move_to([-1.05, y, 0], aligned_edge=LEFT)
            arr = Arrow([tags[i].get_right()[0], y, 0], [box.get_left()[0], y, 0], buff=0.08, stroke_width=6, color=K.P_COL[i],
                        max_tip_length_to_length_ratio=0.4)
            rows.add(VGroup(arr, box, pic, m1))
        self.say(f"과학은 미래 사회의 문제를 해결하는 데 {g('기여')}할 수 있어요",
                 "과학은 미래 사회의 문제를 해결하는 데 기여할 수 있어요. 노동력 부족에는 로봇과 인공지능으로 자동화하고, "
                 "기후 위기에는 재생 에너지를 생산하고, 범죄 악용에는 정보 보안 기술을 써요.")
        self.play(FadeIn(tags, lag_ratio=0.2), run_time=0.6)
        for row in rows:
            self.play(Create(row[0]), FadeIn(VGroup(*row[1:])), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        q = text_card(["그렇다면 미래 사회의 모든 문제를 과학만으로 해결할 수 있을까요?"], w=12.4, size=30).move_to([0, 1.2, 0])
        self.say("모든 문제를 과학만으로 해결할 수 있을까요?",
                 "그렇다면 미래 사회의 모든 문제를 과학만으로 해결할 수 있을까요?")
        self.play(FadeIn(q), run_time=0.5)
        self.settle()
        gene = text_card([f"유전자를 편집해 유전병을 치료하는 기술 → 인간에게 {g('유용')}해요",
                          f"하지만 인간의 존엄성을 침해하거나 차별을 일으키는 {r_('윤리적 문제')}가 생길 수 있어요"],
                         w=12.4, size=27).move_to([0, -0.2, 0])
        self.say(f"아니요 — 유전자 편집 기술처럼 {r_('윤리적 문제')}가 생길 수 있어요",
                 "아니요. 유전자를 편집해 유전병을 치료하는 기술은 인간에게 유용하지만, 인간의 존엄성을 침해하거나 "
                 "차별을 일으키는 윤리적 문제가 생길 수 있어요.")
        self.play(FadeIn(gene), run_time=0.6)
        self.settle()
        tip = text_card([f"과학만으로는 한계가 있어요 → {o('다양한 측면')}에서 {o('종합적')}으로 생각해요"],
                        w=12.4, size=29, stroke=ORANGE).move_to([0, -1.65, 0])
        self.say(f"과학만으로는 한계 → {o('다양한 측면')}에서 함께 생각해요",
                 "과학만으로는 한계가 있어요. 그래서 다양한 측면에서 종합적으로 생각해 문제를 해결하려는 자세가 필요해요.")
        self.play(FadeIn(tip), run_time=0.5)
        self.settle()
        self.repeat("과학만능주의")

    # ── 5. 과학적 요소 ──
    def w_elem(self):
        self.word_intro(5, "과학적 요소", ["직업을 잘 수행하기 위해 필요한 과학 지식과", "문제를 해결하는 과학적 탐구 과정"],
                        "다섯 번째 낱말은 과학적 요소예요. 과학적 요소.",
                        "직업과 관련된 과학적 요소에는 직업을 잘 수행하기 위해 필요한 과학 지식과, "
                        "직업을 수행하면서 겪는 문제를 해결하는 과학적 탐구 과정이 있어요.",
                        sub_mean=f"{bl('과학 지식')} + {g('과학적 탐구 과정')}")
        fb = VGroup(K.rr(5.4, 3.0, "#E3F2DC", stroke=SOFT, r=0.15))
        ph = photo_or("w6u24/smart_farm", 5.6, fb).move_to([-3.4, 0.0, 0])
        cap = F.caption(ph, "스마트 팜", 24)
        kn = text_card([f"{bl('과학 지식')}", "식물의 한살이", "식물이 잘 자라는 조건"], w=5.4, size=28).move_to([3.4, 0.95, 0])
        inq = text_card([f"{g('과학적 탐구 과정')}", "물 주는 방식을 다르게 해서", "어느 쪽이 잘 자라는지 확인해요"], w=5.4, size=26).move_to([3.4, -1.42, 0])
        self.say(f"스마트 팜 운영자에게 필요한 {bl('과학 지식')}",
                 "스마트 팜 운영자를 예로 들어 볼까요? 식물의 한살이, 식물이 잘 자라는 조건 같은 과학 지식을 알아야 해요.")
        self.play(FadeIn(ph), FadeIn(cap), FadeIn(kn), run_time=0.7)
        self.settle()
        self.say(f"그리고 {g('과학적 탐구 과정')}을 거쳐요",
                 "그리고 물 주는 방식을 다르게 해 어느 쪽이 잘 자라는지 비교하는 과학적 탐구 과정을 거쳐요.")
        self.play(FadeIn(inq), run_time=0.5)
        self.settle()
        clear_stage(self, keep=(self.head,))
        head = K.label("소방관", RED, 32).move_to([0, 1.55, 0])
        a = text_card([f"{bl('과학 지식')}", "연소의 조건", "이산화 탄소의 성질"], w=4.8, size=28).move_to([-3.3, -0.3, 0])
        b_ = text_card([f"{g('과학적 탐구 과정')}", "발화점 아래로 빠르게 온도를 낮추려면", "소방 헬기와 호스로 동시에 물을 뿌려야겠어"],
                       w=7.0, size=26)
        VGroup(a, b_).arrange(RIGHT, buff=0.4).move_to([0, -0.3, 0])
        self.say(f"소방관도, 요리사도 — {o('다양한 직업')}에서 과학적 요소를 찾을 수 있어요",
                 "소방관은 연소의 조건, 이산화 탄소의 성질 같은 지식을 알고, 불을 빨리 끄는 방법을 탐구해요. "
                 "과학자만이 아니라 다양한 직업에서 과학적 요소를 찾을 수 있어요.")
        self.play(FadeIn(head), FadeIn(a), FadeIn(b_), run_time=0.7)
        self.settle()
        self.repeat("과학적 요소")

    # ── 6. 과학적 탐구 과정 ──
    def w_inquiry(self):
        self.word_intro(6, "과학적 탐구 과정", ["직업을 수행하면서 겪는 문제를", "해결하는 과정"],
                        "여섯 번째 낱말은 과학적 탐구 과정이에요. 과학적 탐구 과정.",
                        "직업을 수행하면서 겪는 문제를 해결하는 과정을 과학적 탐구 과정이라고 해요.",
                        sub_mean=f"직업에서 겪는 {o('문제를 해결')}하는 과정")
        q = text_card(["“식물에 물을 주는 방식을 다르게 해서", "어느 쪽이 잘 자라는지 확인해 보자.”"], w=9.4, size=28).move_to([0, 1.1, 0])
        diff = K.bin_box("다르게 할 조건", 4.6, 2.6, ORANGE, 30)
        same = K.bin_box("같게 할 조건", 6.6, 2.6, BLUE2, 30)
        VGroup(diff, same).arrange(RIGHT, buff=0.3).move_to([0, -1.15, 0])
        dw = K.word_card("물을 주는 방식", 4.0, 0.75, size=26).move_to(diff.box.get_center() + DOWN * 0.25)
        sws = VGroup(*[K.word_card(t, 3.0, 0.7, size=24) for t in ("식물의 종류와 크기", "햇빛을 받는 양", "온도", "흙의 종류와 양")])
        sws.arrange_in_grid(2, 2, buff=0.15).move_to(same.box.get_center() + DOWN * 0.25)
        self.say("공정하게 비교하려면 무엇을 다르게, 무엇을 같게 할까요?",
                 "스마트 팜 운영자가 물 주는 방식에 따라 어느 쪽이 잘 자라는지 알아보려고 해요. 공정하게 비교하려면 무엇을 다르게 하고 무엇을 같게 해야 할까요?")
        self.play(FadeIn(q), FadeIn(diff), FadeIn(same), run_time=0.7)
        self.settle()
        self.say(f"알아보려는 것만 {o('다르게')}, 나머지는 모두 {bl('같게')}",
                 "알아보려는 물을 주는 방식만 다르게 하고, 식물의 종류와 크기, 햇빛을 받는 양, 온도, 흙의 종류와 양은 모두 같게 해요.")
        self.play(FadeIn(dw, shift=DOWN * 0.2), run_time=0.5)
        self.play(FadeIn(sws, lag_ratio=0.2), run_time=0.8)
        self.settle()
        clear_stage(self, keep=(self.head,))
        t = text_card([f"요리사: 재료를 익히는 {o('시간만 다르게')} 해 음식을 만들고", "맛을 비교해요"], w=11.0, size=30).move_to([0, 0.3, 0])
        t2 = text_card([f"조건을 맞추어 비교하는 것이 직업에서 겪는 문제를 해결하는 {g('과학적 탐구 과정')}이에요"], w=12.4, size=26).move_to([0, -1.4, 0])
        self.say(f"요리사도 익히는 {o('시간만 다르게')} 해 비교해요",
                 "요리사도 음식을 맛있게 하려면 재료를 익히는 시간만 다르게 해 음식을 만들고 맛을 비교해요. "
                 "이렇게 조건을 맞추어 비교하는 것이 직업에서 겪는 문제를 해결하는 과학적 탐구 과정이에요.")
        self.play(FadeIn(t), run_time=0.5)
        self.play(FadeIn(t2), run_time=0.5)
        self.settle()
        self.repeat("과학적 탐구 과정")

    # ── 7. 진로 목표 ──
    def w_goal(self):
        self.word_intro(7, "진로 목표", ["장기적인 지향점"],
                        "일곱 번째 낱말은 진로 목표예요. 진로 목표.",
                        "진로 목표는 장기적인 지향점이에요. 앞으로 오랫동안 바라보며 나아갈 방향이에요.",
                        sub_mean=f"{o('장기적인')} 지향점")
        t = text_card(["“나는 우주 비행사가 되어 우주를 탐사하고", "우주 연구를 하고 싶다.”"], w=10.4, size=32).move_to([0, 0.3, 0])
        lab = K.label("진로 목표의 예", GREEN, 28).next_to(t, UP, buff=0.2)
        t2 = text_card([f"과학 기술이 발달해 {o('우주 비행사')} 같은 진로가 가능해졌어요"], w=10.4, size=28).move_to([0, -1.6, 0])
        self.say("“우주 비행사가 되어 우주를 탐사하고 싶다” — 진로 목표",
                 "우주 비행사가 되고 싶은 친구의 진로 목표예요. 나는 우주 비행사가 되어 우주를 탐사하고 우주 연구를 하고 싶다.")
        self.play(FadeIn(lab), FadeIn(t), run_time=0.6)
        self.settle()
        self.say(f"과학 기술의 발달로 이런 진로가 {o('가능')}해졌어요",
                 "이런 진로가 가능해진 까닭은 과학 기술이 발달했기 때문이에요. 과학 기술의 발달은 진로에도 큰 영향을 미쳐요.")
        self.play(FadeIn(t2), run_time=0.5)
        self.settle()
        self.repeat("진로 목표")

    # ── 8. 진로 계획 ──
    def w_plan(self):
        self.word_intro(8, "진로 계획", ["목표를 이루기 위한 구체적인 행동"],
                        "여덟 번째 낱말은 진로 계획이에요. 진로 계획.",
                        "진로 계획은 진로 목표를 이루기 위한 구체적인 행동이에요.",
                        sub_mean=f"목표를 이루기 위한 {o('구체적인 행동')}")
        heads = ["현재", "10년 뒤", "20년 뒤"]
        ch = K.chain(["태양계와 행성, 별의 특징을\n공부해 과학 지식을 익혀요", "관련 학과에 진학해\n우주 항공 기술을 공부해요",
                      "우주 정거장에서 우주를\n관찰하며 탐사 계획을 세우고\n기술을 개발해요"],
                     GREEN, w=3.95, h=2.2, size=25, gap=0.45, heads=heads).move_to([0, 0.05, 0])
        self.say("우주 비행사가 되고 싶은 친구의 진로 계획",
                 "우주 비행사가 되고 싶은 친구의 진로 계획이에요. 지금은 태양계와 행성, 별의 특징을 공부해 과학 지식을 익혀요.")
        self.play(FadeIn(ch.boxes[0]), run_time=0.6)
        self.settle()
        self.say(f"현재 → 10년 뒤 → 20년 뒤, {o('차례대로')} 행동해요",
                 "10년 뒤에는 관련 학과에 진학해 우주 항공 기술을 공부하고, 20년 뒤에는 우주 정거장에서 우주를 관찰하며 "
                 "탐사 계획을 세우고 관련 기술을 개발해요.")
        for i in range(2):
            self.play(Create(ch.arrows[i]), FadeIn(ch.boxes[i + 1], shift=RIGHT * 0.2), run_time=0.6)
        self.settle()
        clear_stage(self, keep=(self.head,))
        rows = [("타자수", "컴퓨터 기술의 발전", "프로그래머, 하드웨어 개발자"),
                ("전화 교환원", "통신 기술의 발전", "모바일 앱 개발자, 스마트폰 개발자")]
        grp = VGroup()
        for i, (old, tech, new) in enumerate(rows):
            y = 1.3 - i * 1.25
            a = K.word_card(old, 2.9, 0.85, col=SOFT, size=28).move_to([-4.9, y, 0])
            b_ = K.word_card(new, 6.6, 0.85, col=GREEN, size=28).move_to([3.15, y, 0])
            arr = Arrow(a.get_right(), b_.get_left(), buff=0.1, stroke_width=6, color=ORANGE, max_tip_length_to_length_ratio=0.2)
            t = T(tech, 22, ORANGE).next_to(arr, UP, buff=0.04)
            grp.add(VGroup(a, arr, t, b_))
        fut = text_card([f"미래 직업 예: {o('도심 항공 교통관제사')}"], w=8.4, size=30).move_to([0, -1.55, 0])
        self.say("과학 기술이 발달하면 새로운 직업이 생겨요",
                 "과학 기술이 발달하면서 직업도 바뀌어 왔어요. 타자수와 전화 교환원 대신 프로그래머, 스마트폰 개발자 같은 직업이 생겼어요. "
                 "미래에는 도심 항공 교통관제사 같은 직업이 생길 거예요.")
        for row in grp:
            self.play(FadeIn(row[0]), Create(row[1]), FadeIn(row[2]), run_time=0.5)
            self.play(FadeIn(row[3], shift=RIGHT * 0.2), run_time=0.4)
        self.play(FadeIn(fut), run_time=0.5)
        self.settle()
        self.say(f"그래서 {g('나의 진로')}와 과학을 관련지어 생각해요",
                 "과학 기술의 발달은 미래 사회의 모습에 영향을 미치므로, 나의 진로와 과학을 관련지어 생각하는 것이 중요해요.")
        self.play(Indicate(fut, color=GREEN, scale_factor=1.03), run_time=0.8)
        self.settle()
        self.repeat("진로 계획")

    # ── 시리즈를 마치며 ──
    def series_end(self):
        self.section("마치며")
        self.clear_sub()
        t = T("「과학 낱말 사전」을 마쳐요", 60, self.accent).move_to([0, 1.6, 0])
        c = text_card(["3학년부터 6학년까지, 과학 시간에 만난 낱말을", "하나씩 뜻과 함께 익혔어요",
                       f"낱말의 뜻을 알면 {o('과학이 더 잘 보여요')}"], w=11.6, size=36).move_to([0, -0.5, 0])
        self.say("3학년부터 6학년까지 과학 낱말을 모두 익혔어요",
                 "이 영상으로 과학 낱말 사전의 마지막 편을 마쳐요. 3학년부터 6학년까지, 과학 시간에 만난 낱말을 하나씩 뜻과 함께 익혔어요.")
        self.play(FadeIn(t, shift=DOWN * 0.2), run_time=0.7)
        self.play(FadeIn(c), run_time=0.7)
        self.settle()
        self.say(f"궁금한 것이 생기면 {o('낱말의 뜻')}부터 찾아보세요",
                 "낱말의 뜻을 알면 과학이 더 잘 보여요. 앞으로도 궁금한 것이 생기면 낱말의 뜻부터 찾아보고, 과학자처럼 탐구해 보세요. "
                 "함께해 주어 고마워요.")
        self.play(Circumscribe(c, color=self.accent), run_time=1.0)
        self.settle()
        clear_stage(self)

    # ── 마무리: '다음 영상' 대신 시리즈 마침 인사 ──
    def closing(self, summary_markup, next_preview=""):
        self.settle()
        t0 = self.now()
        self._section = "마무리"
        self.clear_sub()
        self.hide_chip()
        head = T("오늘의 핵심", 64, self.accent)
        body = M(summary_markup, 58)
        if body.width > 12.4:
            body.scale_to_fit_width(12.4)
        card = RoundedRectangle(corner_radius=0.35, width=13.2, height=body.height + 1.3,
                                fill_color=PAPER, fill_opacity=1, stroke_color=self.accent, stroke_width=6)
        body.move_to(card)
        box = VGroup(card, body)
        end_sub = f"「{self.SERIES}」 3~6학년 모든 편 끝 · 함께해 주어 고마워요!"
        end = M(f"「{self.SERIES}」 3~6학년 {o('모든 편 끝')} · 함께해 주어 고마워요!", 40)
        if end.width > 12.4:
            end.scale_to_fit_width(12.4)
        VGroup(head, box, end).arrange(DOWN, buff=0.45).move_to([0, 0.35, 0])
        mag = self.icon(0.32)
        series = T(f"「{self.SERIES}」 {self.ep_label()}", 34, SOFT)
        logo = VGroup(mag, series).arrange(RIGHT, buff=0.3).to_corner(DL, buff=0.45)
        from series_style import VOICE, voice_time
        end_say = "과학 낱말 사전, 3학년부터 6학년까지 모든 편을 마쳤어요. 함께해 주어 고마워요."
        self._log.append((t0, "마무리", plain(summary_markup), plain(summary_markup)))
        t_next = max(4.5, voice_time(plain(summary_markup)) + 0.1) if VOICE else 4.5
        self._log.append((t0 + t_next, "마무리", end_sub, end_say))
        total = max(10.0, t_next + voice_time(end_say) + 1.0) if VOICE else 10.0
        self.play(FadeIn(head, shift=DOWN * 0.2), FadeIn(logo), run_time=0.6)
        self.play(FadeIn(box, scale=0.95), run_time=0.9)
        self.wait(max(0.0, t_next - 0.6 - (self.now() - t0)))
        self.play(FadeIn(end, shift=UP * 0.2), run_time=0.6)
        self.wait(max(0.0, total - 0.8 - (self.now() - t0)))
        self.play(FadeOut(VGroup(head, box, end, logo)), run_time=0.8)


class w6u24(W6U24):
    pass
