#!/bin/bash
# bl.sh <실험관 폴더> <html 경로> : 빌드 + 덮개. 실패하면 멈춤
cd "$(dirname "$0")/../../../.." && node --check _build/explore/$1/src/scene3d.js && python3 _build/explore/$1/build.py >/dev/null && python3 _build/theme/apply_content_theme.py $2 | tail -1
