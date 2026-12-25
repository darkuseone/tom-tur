#!/usr/bin/env bash
# Полная версия длинного ролика для владельца: H.264 1080p из мастера, 2 прохода, ≈ 470 МиБ (лимит файла в чате — 500 МиБ). Запускать фоном.
#   tools/share_full.sh <эп>  → build/<эп>/<эп>_full.mp4
set -euo pipefail
cd "$(dirname "$0")/../build/$1"; O="$1_full.mp4"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 video.mp4)
BR=$(python3 -c "print(min(8000, int(470*8*1024*1024/$D/1000 - 200)))")k
V=(-c:v libx264 -preset medium -b:v "$BR" -maxrate 12M -bufsize 24M -pix_fmt yuv420p -passlogfile full)
ffmpeg -y -v error -i video.mp4 -an "${V[@]}" -pass 1 -f null -
ffmpeg -y -v error -i video.mp4 -i audio.m4a -map 0:v -map 1:a "${V[@]}" -pass 2 -c:a copy -shortest -movflags +faststart "$O"
ls -la "$PWD/$O"
