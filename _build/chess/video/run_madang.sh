#!/bin/bash
# 한 마당의 차시 영상을 모두 만들기: bash _build/chess/video/run_madang.sh m1 [출력폴더]
# 차시마다 make.js를 차례로 돌리고, 끝나면 한 줄씩 결과를 적음(실패해도 다음 차시로 넘어감)
M=${1:-m1}; HERE=$(cd "$(dirname "$0")" && pwd); OUT=${2:-$HERE/out/$M}
IDS=$(node -e "
const fs=require('fs'),vm=require('vm'),p=require('path');global.window=globalThis;
['rules.js','pieces.js'].forEach(f=>vm.runInThisContext(fs.readFileSync(p.join('$HERE/..',f),'utf8')));
if(fs.existsSync('$HERE/../${M}_data.js'))vm.runInThisContext(fs.readFileSync('$HERE/../${M}_data.js','utf8'));
if(+'$M'.slice(1)>=4)vm.runInThisContext(fs.readFileSync('$HERE/../ai.js','utf8'));
vm.runInThisContext(fs.readFileSync('$HERE/../$M.js','utf8'));
console.log(window.MADANG.units.flatMap(u=>u.lessons.map(l=>l.id)).join(' '))")
n=0; for id in $IDS; do n=$((n+1))
  if r=$(node "$HERE/make.js" "$M" "$id" "$OUT" 2>&1 | tail -1); then echo "$n $id: $r"; else echo "$n $id: 실패 $r"; fi
done
echo "끝"
