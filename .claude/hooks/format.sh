#!/bin/sh
# AI가 수정한 파일을 ESLint와 Prettier로 정리한다. 남은 오류는 check.sh가 알려준다.
cd "$CLAUDE_PROJECT_DIR" || exit 0
file=$(jq -r '.tool_input.file_path // empty')

case "$file" in
  "$CLAUDE_PROJECT_DIR"/*) ;;
  *) exit 0 ;;
esac
[ -f "$file" ] || exit 0

case "$file" in
  *.js | *.mjs | *.ts | *.tsx) node_modules/.bin/eslint --fix "$file" >/dev/null 2>&1 ;;
esac
node_modules/.bin/prettier --write --ignore-unknown "$file" >/dev/null 2>&1
exit 0
