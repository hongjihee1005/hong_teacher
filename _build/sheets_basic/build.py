#!/usr/bin/env python3
"""수학 활동지 '기초형' 만들기 (2026-12-13 선생님 요청: 활동지를 기초·기본·심화 세 단계로,
'기초'는 문제 수도 조금이고 아주 기초적인 연산이나 개념 따라 쓰기 정도로)

차시마다 한 쪽:  머리 표(단원·차시·기초형·제목·반/번/이름) → '오늘 배울 것'
  → ① 따라 써요(개념 문장을 읽고 흐린 글씨 위에 따라 쓰기) → ② 풀어 봐요(기초 문제 3~4개) → 맨 끝 교사용 정답

자료  _build/sheets_basic/data/g<학년>s<학기>u<단원>.py
  UNIT  = '5. 길이와 시간'            # 단원 번호와 이름
  FILE  = '5단원_길이와시간'           # 기본형·도전형 파일 이름 앞부분과 같게
  LESSONS = [
    dict(no='2', title='cm보다 더 작은 단위', goal='1 mm를 알고 길이를 mm로 나타낼 수 있어요.',
         trace=['1 cm = 10 mm', '1 cm를 똑같이 10칸으로 나눈 한 칸은 1 mm예요.'],   # 따라 쓰기 1~2줄
         probs=[('3 cm = (   ) mm', '30'), ('4 cm 2 mm = (   ) mm', '42'), ('70 mm = (   ) cm', '7')]),
    …]
  문제 글에는 '(   )' 같은 빈칸을 넣어도 되고, 없으면 끝에 '답: (     )'이 붙습니다.

쓰는 법  python3 _build/sheets_basic/build.py [g3s1u5 …]   (인자 없으면 data/ 모두)
         → gradeN/math/semS/sheets/ 와 semS-soop/sheets/ 에 '…_활동지_기초형.hwpx'
         python3 _build/sheets_basic/build.py check          # 자료만 점검
"""
import importlib.util
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'grade4', 'math', '_build', 'sheets'))
import hwpxgen as H  # noqa: E402

CH_TRACE = 20        # 흐린 글씨(따라 쓰기)
CH_BIG = 21          # 따라 쓰기 본보기(검정)


class Basic(H.Sheet):
    def __init__(self, unit_label, grade_label):
        super().__init__(unit_label, level='기본형', grade_label=grade_label, seed=unit_label + '기초형')
        self.level = '기초형'

    def header_xml(self):
        h = super().header_xml()
        base = re.search(r'<hh:charPr height="1300"[^>]*id="14">.*?</hh:charPr>', h, re.S).group(0)
        tr = base.replace('id="14"', 'id="%d"' % CH_TRACE).replace('height="1300"', 'height="1600"') \
                 .replace('textColor="#000000"', 'textColor="#B8B8B8"', 1)
        bg = base.replace('id="14"', 'id="%d"' % CH_BIG).replace('height="1300"', 'height="1600"')
        h = h.replace('</hh:charProperties>', tr + bg + '</hh:charProperties>')
        return re.sub(r'<hh:charProperties itemCnt="(\d+)"',
                      lambda m: '<hh:charProperties itemCnt="%d"' % (int(m.group(1)) + 2), h, count=1)

    def goal(self, t):
        self.body[-1] = self.body[-1].replace('탐구 질문  ', '오늘 배울 것  ')
        for i in range(max(0, len(self.body) - 3), len(self.body)):
            self.body[i] = self.body[i].replace('S.O.O.P. 기초 다지기', '기초 다지기')

    def trace(self, lines):
        self.step('① 따라 써요', '읽고, 흐린 글씨 위에 따라 써요')
        for t in lines:
            self._add(self._para(t, CH_BIG))
            self._add(self._para(t, CH_TRACE))
            self._blank()

    def probs(self, ps):
        self.step('② 풀어 봐요')
        for i, (q, _a) in enumerate(ps):
            if re.search(r'\(\s*\)', q) or '□' in q:
                self._add(self._para('(%d) %s' % (i + 1, q), H.CH_ASK))
            else:
                self.ask('(%d) %s' % (i + 1, q))
            self._blank()


def load(path):
    spec = importlib.util.spec_from_file_location('d', path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def check(key, m):
    errs = []
    g, s = int(key[1]), int(key[3])
    if not re.match(r'^\d+\. \S', m.UNIT):
        errs.append('UNIT 꼴: ' + m.UNIT)
    for sub in ('sem%d' % s, 'sem%d-soop' % s):
        b = os.path.join(ROOT, 'grade%d' % g, 'math', sub, 'sheets', m.FILE + '_활동지_기본형.hwpx')
        if not os.path.exists(b):
            errs.append('기본형 파일 없음: ' + os.path.relpath(b, ROOT))
    if not m.LESSONS:
        errs.append('LESSONS 비어 있음')
    for L in m.LESSONS:
        for k in ('no', 'title', 'goal', 'trace', 'probs'):
            if k not in L:
                errs.append('%s차시 %s 없음' % (L.get('no'), k))
        if not 1 <= len(L.get('trace', [])) <= 2:
            errs.append('%s차시 trace는 1~2줄' % L.get('no'))
        if not 2 <= len(L.get('probs', [])) <= 4:
            errs.append('%s차시 probs는 2~4개' % L.get('no'))
        for t in L.get('trace', []):
            if len(t) > 34:
                errs.append('%s차시 따라 쓰기 줄이 김(34자 넘음): %s' % (L.get('no'), t))
        for q, a in L.get('probs', []):
            if not str(a).strip():
                errs.append('%s차시 정답 빔: %s' % (L.get('no'), q))
    return errs


def build(key, m):
    g, s = int(key[1]), int(key[3])
    sh = Basic('%d-%d 수학 %s' % (g, s, m.UNIT), '%d학년' % g)
    keys = []
    for L in m.LESSONS:
        sh.lesson(no=L['no'], soop='기초 다지기', title=L['title'], question=L['goal'])
        sh.goal(L['goal'])
        sh._blank()
        sh.trace(L['trace'])
        sh.probs(L['probs'])
        keys.append('%s차시  ' % L['no'] + '   '.join('(%d) %s' % (i + 1, a) for i, (q, a) in enumerate(L['probs'])))
    sh.answers('【교사용】 %s 활동지 정답 (기초형)' % m.UNIT, keys,
               note='기초형은 차시마다 한 쪽입니다. 맨 뒤 교사용 정답 쪽은 배부 전에 빼세요.')
    out = []
    for sub in ('sem%d' % s, 'sem%d-soop' % s):
        p = os.path.join(ROOT, 'grade%d' % g, 'math', sub, 'sheets', m.FILE + '_활동지_기초형.hwpx')
        sh.save(p)               # hwpxgen.save가 sheetfix(제목·쪽 나누기)도 돌림
        out.append(p)
    return out


if __name__ == '__main__':
    args = sys.argv[1:]
    only_check = bool(args) and args[0] == 'check'
    if only_check:
        args = args[1:]
    keys = args or sorted(f[:-3] for f in os.listdir(os.path.join(HERE, 'data')) if re.match(r'g\ds\du\d\.py$', f))
    bad = 0
    for k in keys:
        m = load(os.path.join(HERE, 'data', k + '.py'))
        e = check(k, m)
        if e:
            bad += 1
            print(k, '\n  ' + '\n  '.join(e))
            continue
        if not only_check:
            for p in build(k, m):
                print('만듦', os.path.relpath(p, ROOT))
    print('문제 있는 단원', bad)
    sys.exit(1 if bad else 0)
