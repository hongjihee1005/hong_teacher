#!/usr/bin/env python3
"""홍지희 선생님 버전 실험 단계 → 탐구 실험관 실험 바로 가기 (2026-12-07 선생님 '추천 순서대로' ③)
홍지희 버전 빌드(grade3/science/_build_hong·_build_hong2, grade4~6/science/_build 의 build.py)가 이 표를 읽어
lab 단계에 's.ex'를 넣고, 엔진(engine_science.js R.lab)이 '🔬 탐구 실험관에서 해 보기' 단추를 그립니다.
주소 끝 '#e3'은 그 실험을 바로 엽니다(덮개 content.js가 실험관 첫 화면의 [data-pick] 단추를 눌러 줌).
표: 차시 키 → {lab 단계 이름: (실험관 파일 이름, 실험 id)}. 실험 이름은 실험관 원본 data.js에서 읽어 넣음.
점검: python3 _build/explore/hong_links.py check  (실험관 html·실험 id·홍지희 버전 단계 이름이 모두 있는지)
"""
import os, re, sys
R = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(R, '..', '..')

# 실험관 파일 이름 → 원본 폴더(_build/explore/…) — 학년은 차시 키에서 읽음
SRC = {3: {'force': 'force', 'animal': 'animal', 'plant': 'plant', 'life': 'life', 'matter': 'matter', 'earth': 'earth',
           'sound': 'sound', 'germlab': 'germlab'}}
for g in (4, 5, 6):
    SRC[g] = {d[2:]: d for d in os.listdir(R) if d.startswith(f'g{g}') and os.path.isdir(os.path.join(R, d))}

L = {
 # 3학년 1학기
 'sci31-u1-l2': {'실험하고 기록하기': ('force', 'e1')},
 'sci31-u1-l3': {'실험하고 기록하기': ('force', 'e2')},
 'sci31-u1-l4': {'실험하고 기록하기': ('force', 'e3')},
 'sci31-u1-l5': {'실험하고 기록하기': ('force', 'e4')},
 'sci31-u1-l6': {'실험 1 지레': ('force', 'e5'), '실험 2 빗면': ('force', 'e5')},
 'sci31-u2-l34': {'허물 관찰하고 기록하기': ('animal', 'e1')},
 'sci31-u2-l5': {'실험하고 기록하기': ('animal', 'e2')},
 'sci31-u2-l6': {'실험하고 기록하기': ('animal', 'e3')},
 'sci31-u3-l2': {'잎 관찰하기': ('plant', 'e1'), '분류하기': ('plant', 'e1')},
 'sci31-u3-l4': {'관찰하고 기록하기': ('plant', 'e2')},
 'sci31-u3-l5': {'관찰하고 기록하기': ('plant', 'e3')},
 'sci31-u3-l8': {'관찰하고 기록하기': ('plant', 'e4')},
 'sci31-u4-l6': {'실험하고 기록하기': ('life', 'seed-water')},
 'sci31-u4-l7': {'실험하고 기록하기': ('life', 'kale-water')},
 # 3학년 2학기
 'sci32-u1-l2': {'막대 관찰': ('matter', 'e1'), '실험하기': ('matter', 'e1')},
 'sci32-u1-l4': {'실제로 확인하기': ('matter', 'e2')},
 'sci32-u1-l56': {'실험 ① 하기': ('matter', 'e3'), '실험 ② 하기': ('matter', 'e4')},
 'sci32-u2-l2': {'실험하기': ('earth', 'e1')},
 'sci32-u2-l34': {'붙임딱지 붙이기': ('earth', 'e2')},
 'sci32-u2-l5': {'두 물 관찰': ('earth', 'e3'), '가열 실험': ('earth', 'e3')},
 'sci32-u3-l2': {'실험하기': ('sound', 'e1')},
 'sci32-u3-l3': {'실험하기': ('sound', 'e2')},
 'sci32-u3-l4': {'실험하기': ('sound', 'e3')},
 'sci32-u3-l67': {'공기 실험': ('sound', 'e4'), '물·책상 실험': ('sound', 'e5')},
 'sci32-u4-l4': {'실험하기': ('germlab', 'e1')},
 'sci32-u4-l78': {'[오늘] 배지 준비': ('germlab', 'e2')},
 # 4학년 1학기
 'sci41-u1-l2': {'실험하기': ('magnet', 'e1')},
 'sci41-u1-l3': {'실험하기': ('magnet', 'e2')},
 'sci41-u1-l4': {'실험하기': ('magnet', 'e3')},
 'sci41-u1-l5': {'실험 ① 극 찾기': ('magnet', 'e4'), '실험 ② 하기': ('magnet', 'e4')},
 'sci41-u1-l6': {'실험하기': ('magnet', 'e5')},
 'sci41-u2-l2': {'물 관찰': ('water', 'e1'), '실험하기': ('water', 'e1')},
 'sci41-u2-l3': {'실험 ① 물이 얼 때': ('water', 'e2'), '실험 ② 얼음이 녹을 때': ('water', 'e2')},
 'sci41-u2-l45': {'물로 쓰는 종이 실험': ('water', 'e3'), '비커 놓기': ('water', 'e3'), '끓음 실험': ('water', 'e4')},
 'sci41-u2-l6': {'실험하기': ('water', 'e5')},
 'sci41-u3-l2': {'흙 언덕 실험': ('land', 'e1')},
 'sci41-u3-l56': {'모형 만들고 관찰하기': ('land', 'e2')},
 'sci41-u3-l7': {'디지털 현미경 관찰': ('land', 'e3')},
 'sci41-u4-l23': {'맨눈·돋보기 관찰': ('micro', 'e1'), '실체 현미경 관찰': ('micro', 'e2')},
 'sci41-u4-l4': {'해캄·짚신벌레 관찰': ('micro', 'e3')},
 # 4학년 2학기
 'sci42-u1-l2': {'관찰하고 그리기': ('sky', 'e1')},
 'sci42-u1-l3': {'준비 → 밤 관찰': ('sky', 'e2')},
 'sci42-u1-l78': {'프로그램으로 관찰': ('sky', 'e3'), '길이 재기': ('sky', 'e4')},
 'sci42-u2-l56': {'개구리 카드 빼 보기': ('eco', 'e1')},
 'sci42-u2-l7': {'[오늘] 무씨 실험 준비': ('eco', 'e2')},
 'sci42-u3-l2': {'실험 ① 공기를 넣을 때': ('gas', 'e1'), '실험 ② 공기를 뺄 때': ('gas', 'e2')},
 'sci42-u3-l3': {'실험하기': ('gas', 'e3')},
 'sci42-u3-l4': {'실험 ① 압력을 높일 때': ('gas', 'e4'), '실험 ② 압력을 낮출 때': ('gas', 'e5')},
 'sci42-u4-l45': {'장치 만들기': ('climate', 'e1'), '한 컵씩 붓기': ('climate', 'e1')},
 # 5학년 1학기
 'sci51-u1-l2': {'선 그어 관찰하기': ('strata', 'e1')},
 'sci51-u1-l3': {'지층 모형 만들기': ('strata', 'e2'), '다른 모둠 모형 추리': ('strata', 'e2')},
 'sci51-u1-l4': {'돋보기로 관찰': ('strata', 'e3')},
 'sci51-u1-l5': {'돋보기로 관찰': ('strata', 'e4')},
 'sci51-u1-l67': {'화석 모형 만들기': ('strata', 'e5'), '떼어 내어 관찰': ('strata', 'e5')},
 'sci51-u2-l23': {'어둠상자 실험': ('light', 'e1')},
 'sci51-u2-l4': {'실험 ① 햇빛': ('light', 'e2'), '실험 ② 레이저 지시기': ('light', 'e3')},
 'sci51-u2-l5': {'실험 ① 거울에 비추기': ('light', 'e4'), '실험 ② 모양판 맞히기': ('light', 'e4')},
 'sci51-u2-l6': {'실험 ① 렌즈': ('light', 'e5'), '실험 ② 물': ('light', 'e6')},
 'sci51-u3-l2': {'실험하기': ('solution', 'e1')},
 'sci51-u3-l3': {'실험하기': ('solution', 'e2')},
 'sci51-u3-l45': {'실험 ① 용질의 종류': ('solution', 'e3'), '실험 ② 물의 온도': ('solution', 'e4')},
 'sci51-u3-l67': {'실험 ① 황설탕 용액': ('solution', 'e5'), '실험 ② 방울토마토': ('solution', 'e6')},
 'sci51-u4-l2': {'내 팔 만져 보기': ('body', 'e1'), '모형 만들고 관찰하기': ('body', 'e1')},
 'sci51-u4-l3': {'소화 과정 모형': ('body', 'e2')},
 'sci51-u4-l4': {'순환기관 모형실험': ('body', 'e3')},
 'sci51-u4-l5': {'숨 쉬기와 모형 관찰': ('body', 'e4')},
 'sci51-u4-l7': {'운동 전후 재기': ('body', 'e5')},
 # 5학년 2학기
 'sci52-u1-l3': {'관찰하고 분리하기': ('mixture', 'e1')},
 'sci52-u1-l4': {'섞어 보고 분리하기': ('mixture', 'e2')},
 'sci52-u1-l56': {'실험 ① 거르기': ('mixture', 'e3'), '실험 ② 가열하기': ('mixture', 'e3')},
 'sci52-u2-l45': {'실험 ① 이슬': ('weather', 'e1'), '[5차시] 실험 ② 안개': ('weather', 'e2')},
 'sci52-u2-l7': {'실험하기': ('weather', 'e3')},
 'sci52-u3-l2': {'온도 재기': ('heat', 'e1')},
 'sci52-u3-l3': {'실험하기': ('heat', 'e2')},
 'sci52-u3-l4': {'실험하기': ('heat', 'e3')},
 'sci52-u3-l56': {'실험 ① 물': ('heat', 'e4'), '실험 ② 공기': ('heat', 'e5')},
 'sci52-u3-l7': {'실험하기': ('heat', 'e6')},
 'sci52-u4-l67': {'집 모형 만들기': ('energy', 'e1'), '데우고 온도 재기': ('energy', 'e1')},
 # 6학년 1학기
 'sci61-u1-l2': {'관찰하기': ('acid', 'e1')},
 'sci61-u1-l34': {'실험 1': ('acid', 'e2'), '실험 2': ('acid', 'e3')},
 'sci61-u1-l5': {'실험하기': ('acid', 'e4')},
 'sci61-u1-l6': {'실험하기': ('acid', 'e5')},
 'sci61-u2-l2': {'사진 찍고 관찰하기': ('motion', 'e1')},
 'sci61-u2-l4': {'실험하기': ('motion', 'e2')},
 'sci61-u2-l5': {'실험하기': ('motion', 'e3')},
 'sci61-u2-l6': {'우리 자동차 속력 구하기': ('motion', 'e4'), '교통수단 속력 구하기': ('motion', 'e4')},
 'sci61-u3-l2': {'표본 만들고 관찰하기': ('plant', 'e1')},
 'sci61-u3-l3': {'[오늘] 뿌리 관찰': ('plant', 'e2'), '[오늘] 장치 만들기': ('plant', 'e2')},
 'sci61-u3-l4': {'[오늘] 줄기 관찰': ('plant', 'e3'), '[오늘] 색소 물에 꽂기': ('plant', 'e3'), '[하루 뒤] 색깔 변화 관찰': ('plant', 'e3')},
 'sci61-u3-l5': {'[하루 전] 포일 씌우기': ('plant', 'e4'), '[오늘] 실험하기': ('plant', 'e4')},
 'sci61-u3-l6': {'실험하기': ('plant', 'e5')},
 'sci61-u3-l7': {'꽃 관찰하기': ('plant', 'e6')},
 'sci61-u4-l23': {'태양 관찰하기': ('earth', 'e1')},
 'sci61-u4-l4': {'역할놀이 하기': ('earth', 'e2')},
 'sci61-u4-l5': {'모형실험 하기': ('earth', 'e3')},
 'sci61-u4-l6': {'모형실험 하기': ('earth', 'e4')},
 # 6학년 2학기
 'sci62-u1-l2': {'막대 길이 바꿔 재기': ('season', 'e1')},
 'sci62-u1-l34': {'하루 동안 재기': ('season', 'e2'), '그래프로 나타내기': ('season', 'e2')},
 'sci62-u1-l7': {'모형실험 하기': ('season', 'e3')},
 'sci62-u1-l89': {'모형실험 하기': ('season', 'e4')},
 'sci62-u2-l2': {'실험하기': ('burn', 'e1')},
 'sci62-u2-l3': {'양초 관찰': ('burn', 'e2'), '알코올 관찰': ('burn', 'e3')},
 'sci62-u2-l45': {'실험 1': ('burn', 'e4'), '실험 2': ('burn', 'e5')},
 'sci62-u2-l6': {'실험하기': ('burn', 'e6')},
 'sci62-u3-l2': {'실험 1': ('elec', 'e1'), '실험 2': ('elec', 'e1')},
 'sci62-u3-l3': {'전구 견주기': ('elec', 'e2'), '전동기·버저 견주기': ('elec', 'e2')},
 'sci62-u3-l45': {'실험 1': ('elec', 'e4'), '실험 2': ('elec', 'e5')},
}


# 만들기 공방(gradeN/science/make/) 바로 가기: 차시 키 → {단계 이름: (파일, 이름)}
MAKE = {
 'sci31-u2-l89': {'해 보기': ('animal', '동물의 특징을 이용한 생활용품 · 종이 모형')},
 'sci31-u3-l9': {'해 보기': ('plant', '식물의 특징을 이용한 생활용품 · 종이 모형')},
 'sci32-u1-l89': {'설계하기': ('matter', '알맞은 물질로 만든 물체 · 종이 모형')},
 'sci62-u1-l2': {'측정기 만들기': ('sun', '태양 고도 측정기')},
 'sci31-u1-l910': {'해 보기': ('mobile', '나를 소개하는 모빌')},
 'sci32-u3-l67': {'물·책상 실험': ('phone', '실 전화기')},
 'sci41-u1-l89': {'설계도 그리기': ('magnet', '자석을 이용한 장치')},
 'sci41-u2-l89': {'장치 만들기': ('water', '물을 얻는 장치')},
 'sci42-u1-l56': {'모형 만들기': ('planet', '태양계 행성 모형')},
 'sci42-u3-l910': {'장치 만들기·시험': ('gas', '기체로 움직이는 장치')},
 'sci51-u2-l89': {'장치 만들기·시험': ('light', '거울과 렌즈 장치')},
 'sci52-u3-l1011': {'만들고 확인하기': ('heat', '온도를 오래 유지하는 장치')},
 'sci61-u4-l89': {'체험 장치 만들기': ('earth', '지구의 운동 체험관')},
}


def names(g, f):
    """그 실험관 원본 data.js에서 {실험 id: 이름}"""
    d = SRC[g].get(f)
    if not d:
        return {}
    s = open(os.path.join(R, d, 'src', 'data.js'), encoding='utf-8').read()
    out = {m.group(1): m.group(3) for m in re.finditer(r"\b(e\d+):\{no:(\d+),[^}]*?name:'([^']*)'", s)}
    if f == 'life':  # 생물의 한살이는 실험 id가 다름(첫 화면 실험 1·2)
        out.update({'seed-water': '씨가 싹 트는 데 필요한 조건', 'kale-water': '식물이 잘 자라는 데 필요한 조건'})
    return out


def get(key):
    """차시 키 → {단계 이름: {'href','n'}} (홍지희 버전 폴더에서 본 상대 주소)"""
    g = int(key[3])
    out = {}
    for t, (f, e) in L.get(key, {}).items():
        nm = names(g, f).get(e)
        if not nm:
            continue
        out[t] = {'href': f'../explore/{f}.html#{e}', 'n': nm, 'no': (e[1:] if re.fullmatch(r'e\d+', e) else '')}
    return out


def apply(lessons):
    """빌드 도우미: LESSONS 목록의 lab 단계에 ex를 넣음"""
    for Ls in lessons:
        m = get(Ls['lessonKey'])
        mk = MAKE.get(Ls['lessonKey'], {})
        for s in Ls['steps']:
            if s.get('k') == 'lab' and s['t'] in m:
                s['ex'] = m[s['t']]
            if s['t'] in mk:
                s['mk'] = {'href': '../make/%s.html' % mk[s['t']][0], 'n': mk[s['t']][1]}


if __name__ == '__main__' and sys.argv[1:2] == ['check']:
    import glob, importlib.util
    bad = 0
    seen = set()
    mseen = set()
    for f in glob.glob(os.path.join(ROOT, 'grade[3-6]/science/_build*/lessons*_u*.py')):
        if '_build_tb' in f:
            continue
        sp = importlib.util.spec_from_file_location('m' + str(abs(hash(f))), f)
        M = importlib.util.module_from_spec(sp)
        sys.path.insert(0, os.path.dirname(f))
        sp.loader.exec_module(M)
        for Ls in M.LESSONS:
            k = Ls['lessonKey']
            for t, (f, n) in MAKE.get(k, {}).items():
                mseen.add(k)
                if t not in {s['t'] for s in Ls['steps'] if s.get('k') in ('lab', 'task')} or not os.path.exists(os.path.join(ROOT, 'grade%s/science/make/%s.html' % (k[3], f))):
                    print('[문제] 만들기 공방', k, t, f); bad += 1
            if k not in L:
                continue
            seen.add(k)
            labs = {s['t'] for s in Ls['steps'] if s.get('k') == 'lab'}
            for t, (fn, e) in L[k].items():
                g = int(k[3])
                if t not in labs:
                    print('[문제] 단계 없음', k, t); bad += 1
                if not os.path.exists(os.path.join(ROOT, f'grade{g}/science/explore/{fn}.html')):
                    print('[문제] 실험관 없음', k, fn); bad += 1
                if e not in names(g, fn):
                    print('[문제] 실험 id 없음', k, fn, e); bad += 1
    for k in set(L) - seen:
        print('[문제] 차시 없음', k); bad += 1
    print('연결', sum(len(v) for v in L.values()), '곳, 문제', bad)
    sys.exit(1 if bad else 0)
