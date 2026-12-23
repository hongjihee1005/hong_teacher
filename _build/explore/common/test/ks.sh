#!/bin/bash
# ks.sh <html 경로> <출력 폴더(절대 경로, 새로 만듦)> <e1 e2 … home> : 실험마다 나눠 찍고(두 개씩) 실험마다 한 장으로 모음 → <출력 폴더>_e1.png
cd "$(dirname "$0")/../../../.."; f=$1; o=$2; shift 2; mkdir -p "$o"; rm -f "$o"/*.png
printf '%s\n' "$@" | xargs -P 2 -I{} timeout 170 node _build/explore/common/test/shots.js $f {} "$o"
for e in "$@"; do [ "$e" != home ] && python3 _build/explore/common/test/sheet.py "$o" ${e}_ "${o}_$e.png" 5 400; done; true
