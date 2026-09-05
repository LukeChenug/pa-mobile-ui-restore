#!/usr/bin/env bash
# 安全拉取：有本地未提交改动时先 stash，pull 后再恢复，避免 SourceTree / git pull 因冲突拒绝合并。
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

BRANCH="$(git rev-parse --abbrev-ref HEAD)"
REMOTE="${1:-origin}"
STASHED=0

if [[ -n "$(git status --porcelain)" ]]; then
  STASH_MSG="auto-stash before safe-pull $(date +%Y%m%d-%H%M%S)"
  echo "→ 检测到本地改动，暂存中: ${STASH_MSG}"
  git stash push -u -m "${STASH_MSG}"
  STASHED=1
fi

echo "→ 拉取 ${REMOTE}/${BRANCH} ..."
if git pull --rebase --autostash "${REMOTE}" "${BRANCH}" 2>/dev/null; then
  :
elif git pull "${REMOTE}" "${BRANCH}"; then
  :
else
  echo "✗ 拉取失败。若已 stash，请执行: git stash pop"
  exit 1
fi

if [[ "${STASHED}" -eq 1 ]]; then
  echo "→ 恢复本地改动 ..."
  if git stash pop; then
    echo "✓ 拉取完成，本地改动已恢复。"
  else
    echo "⚠ 拉取成功，但恢复 stash 时有冲突，请手动解决后执行 git stash drop（若需要）。"
    exit 1
  fi
else
  echo "✓ 拉取完成。"
fi
