#!/bin/sh
# AI가 작업을 끝내기 전에 ESLint와 타입을 검사한다. 종료 코드 2는 "이어서 고치라"는 뜻이다.
cd "$CLAUDE_PROJECT_DIR" || exit 0

# 이미 한 번 되돌려 보냈으면 그대로 끝낸다. 무한 반복을 막는다.
[ "$(jq -r '.stop_hook_active // false')" = "true" ] && exit 0

# 커밋하지 않은 코드 변경이 없으면 검사하지 않는다.
[ -n "$(git status --porcelain -- '*.ts' '*.tsx' '*.mjs')" ] || exit 0

# 실행 환경이 없으면 코드 문제가 아니므로 막지 않는다.
command -v node >/dev/null && [ -x node_modules/.bin/tsc ] || exit 0

if ! output=$(
  node_modules/.bin/eslint . 2>&1 &&
    node_modules/.bin/next typegen 2>&1 &&
    node_modules/.bin/tsc --noEmit 2>&1
); then
  printf '코드 검사에 실패했습니다. 아래 오류를 고치세요.\n%s\n' "$output" | head -c 6000 >&2
  exit 2
fi
