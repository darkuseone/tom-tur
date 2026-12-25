#!/usr/bin/env bash
# Старт сессии: окружение ставится в фоне, в контекст — только короткая сводка (правила — в CLAUDE.md, он загружается сам).
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" || exit 0
mkdir -p build
if [ "${CLAUDE_CODE_REMOTE:-}" = true ] && { [ ! -x tools/bin/rhubarb/rhubarb ] || [ ! -d node_modules/hyperframes ]; }; then
  nohup bash tools/setup.sh > build/setup.log 2>&1 < /dev/null & echo "Окружение ставится в фоне (лог build/setup.log, в конце — «готово»); не запускать setup.sh второй раз, пока идёт."
fi
s=$(ls episodes | grep -E '^[0-9]{3}-' | sort | tail -1); l=$(ls episodes | grep -E '^L[0-9]{2}-' | sort | tail -1)
printf 'ТОМ-ТУР: последний шортс %s → следующий %03d; последний длинный %s → следующий L%02d.\n' "$s" $((10#${s:0:3} + 1)) "$l" $((10#${l:1:2} + 1))
echo "Что запускать: шортс → скил episode; 2+ тем → week; длинный → long; правки → fix; статистика → stats. Состояние — STATUS.md."
