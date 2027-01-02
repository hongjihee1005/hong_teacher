#!/bin/bash
# 앱을 만들어 점검을 한꺼번에: bash test/all.sh <앱 폴더> (playwright가 있는 곳에서, 그림이 나오니 임시 폴더에서 돌릴 것)
T=$(cd "$(dirname "$0")";pwd);rm -rf "$1";python3 -B $T/../build.py "$1" app||exit 1
python3 -m http.server 8791 -d "$1" >/dev/null 2>&1 & SV=$!;sleep 1;P=
for x in "n1.js A" "n1.js B" "n1.js C" s9.js v1.js c10.js c11.js;do (timeout 75 node -r $T/skip.js $T/$x 2>&1|grep "✗\|안 됨 [0-9]\|rror"|sed "s/^/$x /")& P="$P $!";done
timeout 75 node $T/home.js "$1" 2>&1|sed 's/^/home /' & P="$P $!";(timeout 75 node $T/app.js "$1" 2>&1|grep "✗\|안 됨 [0-9]\|rror"|sed 's/^/app /')& P="$P $!"
wait $P;kill $SV
