#!/bin/bash
# merged.tsv에 적힌 갈래만 지움. 그 뒤 새 수정이 생겨 커밋 번호가 달라진 갈래는 건너뜀. 사용: clean.sh 지우기|확인만
cd "$(git rev-parse --show-toplevel)" || exit 1
declare -A now; while read -r s r; do now[${r#refs/heads/}]=$s; done < <(git ls-remote --heads origin)
[ ${#now[@]} -gt 0 ] || { echo "갈래 목록을 읽지 못했습니다."; exit 1; }
del=0 gone=0 skip=0 fail=0
while IFS=$'\t' read -r b s; do
  [[ -z $b || $b == \#* || $b == main ]] && continue
  if [ -z "${now[$b]}" ]; then gone=$((gone+1)); continue; fi
  if [ "${now[$b]}" != "$s" ]; then echo "건너뜀(새 수정 있음): $b"; skip=$((skip+1)); continue; fi
  if [ "$1" != "지우기" ]; then echo "지울 갈래: $b"; del=$((del+1)); continue; fi
  if git push -q --force-with-lease="refs/heads/$b:$s" origin ":refs/heads/$b" 2>/tmp/e; then echo "지움: $b"; del=$((del+1)); else echo "못 지움: $b"; tail -2 /tmp/e; fail=$((fail+1)); fi
done < _build/branches/merged.tsv
m="$([ "$1" = "지우기" ] && echo 지움 || echo '지울 갈래') $del · 이미 없음 $gone · 건너뜀 $skip · 못 지움 $fail"
echo "$m"; [ -n "$GITHUB_STEP_SUMMARY" ] && echo "$m" >> "$GITHUB_STEP_SUMMARY"
[ $fail -eq 0 ]
