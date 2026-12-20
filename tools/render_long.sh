#!/usr/bin/env bash
# Длинный ролик (16:9, минуты): рендер кусками по CH секунд (по умолчанию 60) — кусок упал, остальные целы; повторный запуск
# дорендеривает только недостающие куски. Потом склейка без перекодирования → микс (tools/mix.py) → final.mp4 (YouTube) + chat.mp4.
# Обложку первым кадром НЕ вставляет (владелец 19.12.2026: обложка длинного ролика — отдельный файл).
#   tools/render_long.sh <эп> [CH]          # всё
#   tools/render_long.sh <эп> remix         # только звук и сборка из готового build/<эп>/video.mp4
set -euo pipefail
cd "$(dirname "$0")/.."
EP=$1; B=build/$EP; E=episodes/$EP; CH=60
python3 tools/build_data.py "$EP" > /dev/null
FPS=$(python3 -c "import json;e=json.load(open('$E/episode.json'));print(e.get('fps') or json.load(open('tools/config.json'))['render'].get('fps',24))")
DUR=$(python3 -c "import json;print(json.load(open('$E/times.json'))['DUR'])")
if [ "${2:-}" != remix ]; then
  [ -n "${2:-}" ] && CH=$2
  mkdir -p "$B/chunks"; : > "$B/chunks/list.txt"
  N=$(python3 -c "import math;print(math.ceil($DUR/$CH))")
  for ((k=0; k<N; k++)); do
    T0=$((k*CH)); L=$(python3 -c "print(round(min($CH, $DUR-$T0), 3))"); C="$B/chunks/c$(printf %02d $k).mp4"
    if [ ! -s "$C" ]; then
      python3 tools/mkpage.py "$EP" "$B/film_c" "$T0" "$L" > /dev/null
      echo "кусок $k/$N: $T0 с + $L с  $(date +%T)"
      npx hyperframes render "$B/film_c" -f "$FPS" -q high -w 4 --quiet -o "$C.tmp.mp4" && mv "$C.tmp.mp4" "$C"
    fi
    echo "file '$(realpath "$C")'" >> "$B/chunks/list.txt"
  done
  ffmpeg -y -v error -f concat -safe 0 -i "$B/chunks/list.txt" -c copy "$B/video.mp4"
  echo "склейка: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$B/video.mp4") с из $DUR"
fi
[ "${SKIPMIX:-}" = 1 ] && [ -s "$B/audio.m4a" ] || python3 tools/mix.py "$EP"      # SKIPMIX=1 — звук уже смикширован (mix на 400+ звуков ≈ 7 мин)
VIN=(-i "$B/video.mp4" -i "$B/audio.m4a")
# final.mp4 — для загрузки на YouTube: H.264 1080p30, CRF 19 с потолком 8 Мбит/с (один проход: 2 прохода на 7 мин — вдвое дольше)
ffmpeg -y -v error "${VIN[@]}" -map 0:v -map 1:a -c:v libx264 -preset medium -crf 19 -maxrate 8M -bufsize 16M -pix_fmt yuv420p -c:a copy -shortest -movflags +faststart "$E/final.mp4"
# chat.mp4 — копия для телефона: H.265 CRF 26, потолок 2,2 Мбит/с (≈ 100 МБ на 7 мин), hvc1 — играет на iPhone
ffmpeg -y -v error "${VIN[@]}" -map 0:v -map 1:a -c:v libx265 -preset fast -crf 26 -maxrate 2200k -bufsize 4400k -pix_fmt yuv420p -tag:v hvc1 -x265-params log-level=error -c:a aac -b:a 160k -shortest -movflags +faststart "$B/chat.mp4"
ls -la "$E/final.mp4" "$B/chat.mp4"
