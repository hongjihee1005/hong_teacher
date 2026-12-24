"""메뉴 쪽에 '자주 쓰는 방 + 찾기 칸 + 묶음 탭'을 넣음(2026-12-24 선생님 요청).
쪽마다 PAGES에 자주 쓰는 방 주소(카드 href 그대로)·기록 열쇠·주소 조건(정규식)을 적고 돌리면 <!--mg-tabs--> 블록을 새로 넣음.
메뉴 쪽은 <h2 class="sec-h"> + (p.gsub) + .grid 묶음이어야 함. 여러 번 돌려도 안전. 돌린 뒤 apply_theme.py로 덮개를 다시 입힐 것."""
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
BLK = (Path(__file__).parent / 'block.html').read_text(encoding='utf-8')
PAGES = {
    'project/math/index.html': dict(fav=['../mathgame/index.html', '../daily/index.html', '../mathtools/index.html', '../escape/index.html', '../creative/index.html', '../mine/index.html'],
                                    key='hj-mathgame-tab', ph='분수, 시계, 방탈출', path=r'\/project\/math\/'),
    'project/index.html': dict(fav=['math/index.html', 'changche/index.html', 'goldenbell/index.html'],
                               key='hj-eduprog-tab', ph='체스, 독서, 안전', path=r'\/project\/(index\.html)?$'),
    'common/index.html': dict(fav=['study/index.html', '../project/daily/index.html', 'arith/index.html', 'dictation/index.html', 'hanja/index.html', 'steps/index.html'],
                              key='hj-basic-tab', ph='한자, 받아쓰기, 음악', path=r'\/common\/(index\.html)?$'),
    'tools/index.html': dict(fav=['../lesson-tools/capture.html', '../pdf/index.html', '../sign/index.html', '../label/index.html', '../cert/index.html', '../class/index.html'], key='hj-tools-tab', ph='PDF, 서명, 상장', path=r'\/tools\/(index\.html)?$'),
    'work/menu/index.html': dict(fav=[], key='hj-work-tab', ph='예산, 감염병, 반편성', path=r'\/work\/menu\/(index\.html)?$'),
    'break/index.html': dict(fav=[], key='hj-break-tab', ph='미로, 오목, 스도쿠', path=r'\/break\/(index\.html)?$'),
}
def main():
    for f, c in PAGES.items():
        p = ROOT / f; s = p.read_text(encoding='utf-8')
        b = BLK.replace('@FAV@', json.dumps(c['fav'])).replace('@KEY@', c['key']).replace('@PATH@', c['path']).replace('@PH@', c['ph'])
        s = re.sub(r'<!--mg-tabs-->.*?<!--/mg-tabs-->', '', s, flags=re.S)
        if '<!--hj-theme-->' not in s: sys.exit(f'{f}: 덮개 자리가 없음')
        s = s.replace('<!--hj-theme-->', b + '<!--hj-theme-->', 1)
        p.write_text(s, encoding='utf-8'); print('넣음', f)
if __name__ == '__main__': main()
