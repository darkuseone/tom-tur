#!/usr/bin/env bash
# Полная версия длинного ролика для владельца: HEVC (hvc1) 1080p из мастера, 2 прохода, ≈ 365 МиБ (файл в чате — до 400 МиБ, проверено 25.12.2026). Запускать фоном.
#   tools/share_full.sh <эп>  → build/<эп>/<эп>_full.mp4
set -euo pipefail
cd "$(dirname "$0")/../build/$1"; O="$1_full.mp4"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 video.mp4)
BR=$(python3 -c "print(min(8000, int(365*8*1024*1024/$D/1000 - 230)))")
V=(-c:v libx265 -preset fast -b:v "${BR}k" -maxrate 10M -bufsize 20M -pix_fmt yuv420p -tag:v hvc1)
ffmpeg -y -v error -i video.mp4 -an "${V[@]}" -x265-params log-level=error:pass=1:stats=full265.log -f null -
ffmpeg -y -v error -i video.mp4 -i audio.m4a -map 0:v -map 1:a "${V[@]}" -x265-params log-level=error:pass=2:stats=full265.log -c:a copy -shortest -movflags +faststart "$O"
ls -la "$PWD/$O"
ffmpeg -hide_banner -ss 440 -t 20 -i "$O" -ss 440 -t 20 -i video.mp4 -lavfi "[0:v][1:v]ssim" -an -f null - 2>&1 | grep -o "All:.*" || true
