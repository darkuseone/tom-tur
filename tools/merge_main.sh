#!/usr/bin/env bash
# Готовый выпуск → main без PR (разрешил владелец): состояние HEAD одним коммитом поверх origin/main. Сначала закоммитить и запушить ветку.
#   tools/merge_main.sh "<сообщение вместе с подписями коммита>" [исключить/папку …]
set -euo pipefail
cd "$(dirname "$0")/.."; M=$1; shift; SHA=$(git rev-parse HEAD); R=$PWD; W=$(mktemp -d)/wt; X=(); for x in "$@"; do X+=(":!$x"); done
git fetch -q origin main; git worktree add -q --detach "$W" origin/main; trap 'git -C "$R" worktree remove --force "$W"' EXIT
N=$(git diff --name-only --diff-filter=A "$SHA" origin/main | head -5); [ -z "$N" ] || echo "есть только в main (остаются): $N"
cd "$W"; git checkout "$SHA" -- . "${X[@]}"; git diff --cached --quiet && { echo "main уже совпадает"; exit 0; }
git commit -q -m "$M"; git push -q origin HEAD:main; echo "main: $(git log -1 --format='%h %s')"
