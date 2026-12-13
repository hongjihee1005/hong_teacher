#!/usr/bin/env python3
"""수학 목록 쪽(gradeN/math/semS*/index.html)의 활동지 카드를 기초·기본·심화 세 칸으로 (2026-12-13)

  기본형 카드 앞에 기초형 카드(파일이 있을 때만)를 넣고, 이름을 '기초'·'기본'·'심화'로 바꿉니다.
  (파일 이름의 '기본형'·'도전형'은 그대로 — 옛 링크가 깨지지 않게)
  4~6학년 gen_lists.py의 SHEET 틀도 같은 모양으로 바꿔 두었습니다.
  여러 번 돌려도 안전합니다. 고친 뒤 apply_theme.py.
"""
import glob
import os
import re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
BASIC = ('<a class="card" href="sheets/{f}_활동지_기초형.hwpx"><span class="tag" style="background:#7A8C1C">🖨️ 활동지</span>'
         '<span class="nm">📄 기초</span><span class="de">개념 따라 쓰기와 기초 문제 몇 개</span></a>\n')
OLD_RULER = re.compile(r'\s*맨 윗줄에 10 cm 눈금자가 있으니[^<]*?확인하시면 됩니다\.')


def fix(path):
    s = open(path, encoding='utf-8').read()
    o = s
    d = os.path.dirname(path)

    def rep(m):
        f = m.group(1)
        line = m.group(0)
        pre = ''
        if os.path.exists(os.path.join(d, 'sheets', f + '_활동지_기초형.hwpx')) and \
                ('sheets/%s_활동지_기초형.hwpx' % f) not in s:
            pre = BASIC.format(f=f)
        return pre + line
    s = re.sub(r'<a class="card" href="sheets/([^"]+?)_활동지_기본형\.hwpx">[^\n]*?</a>\n?', rep, s)
    s = re.sub(r'(_활동지_기본형\.hwpx"><span class="tag"[^>]*>[^<]*</span><span class="nm">📄 )기본형(</span>)', r'\1기본\2', s)
    s = re.sub(r'(_활동지_도전형\.hwpx"><span class="tag"[^>]*>[^<]*</span><span class="nm">📄 )도전형(</span>)', r'\1심화\2', s)
    s = OLD_RULER.sub('', s)
    s = s.replace('🖨️ 활동지(기본형·도전형)', '🖨️ 활동지(기초·기본·심화)')
    s = s.replace('<b>기본형</b>은 낱말 상자와 빈칸 문장으로 돕고, <b>도전형</b>은 도움을 빼고 서술형·심화를 더했습니다.',
                  '<b>기초</b>는 개념 따라 쓰기와 기초 문제 몇 개, <b>기본</b>은 낱말 상자와 빈칸 문장으로 돕고, <b>심화</b>는 도움을 빼고 서술형·심화를 더했습니다.')
    if s != o:
        open(path, 'w', encoding='utf-8').write(s)
        return True
    return False


if __name__ == '__main__':
    n = 0
    for p in sorted(glob.glob(os.path.join(ROOT, 'grade[3-6]/math/sem[12]*/index.html'))):
        if fix(p):
            n += 1
            print('고침', os.path.relpath(p, ROOT))
    print('바뀐 쪽', n)
