#!/usr/bin/env python3
"""업무 › T할일모아 처음 사용 안내 (2027-01-01 선생님 요청: '처음 사용 안내는 초등교사 홍지희 사이트에 메뉴 만들어서')

    python3 -B _build/todo/build.py        # → work/todo/index.html

앱(저장소 todo-hub2, 주소 APP)의 소개와 처음 쓰는 방법. 구글 심사에 내는 '앱 첫 화면' 주소이기도 해서 로그인 없이 열려야 하고,
앱 이름(T할일모아)·하는 일·개인정보 안내 링크·맨 아래 영어 소개를 빼면 안 됨. 그림 work/todo/img는 앱의 '예시로 둘러보기' 화면을 찍은 것.
"""
import pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT / '_build/work')); import shell
APP = 'https://hongjihee1005.github.io/todo-hub2/'
rd = lambda p: pathlib.Path(p).read_text(encoding='utf-8')

def build():
    s = rd(HERE / 'page.html').replace('{CSS}', shell.base() + '\n' + rd(HERE / 'todo.css')).replace('{APP}', APP)
    return shell.write('work/todo/index.html', shell.wrap(s, 'todo'))

if __name__ == '__main__':
    print('T할일모아 안내', '다시 만듦' if build() else '바뀐 것 없음')
