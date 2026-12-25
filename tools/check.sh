#!/usr/bin/env bash
# Быстрый контроль выпуска одной командой (экономно по выводу): сборка страницы, JS-ошибки, контакт-лист кадров.
#   tools/check.sh <эп> [t1 t2 …]        без времён — середины всех сцен; кадры → build/<эп>/shots/sheet.jpg
#   Больше 8 кадров — рисуются тремя браузерами параллельно (≈ втрое быстрее).
set -euo pipefail
cd "$(dirname "$0")/.."
EP=$1; shift; B=build/$EP
python3 tools/build_data.py "$EP" >/dev/null && python3 tools/mkpage.py "$EP" >/dev/null
TS="$*"; [ -z "$TS" ] && TS=$(python3 -c "import json;d=json.load(open('episodes/$EP/times.json'));print(' '.join(f'{(a+min(b,d[\"DUR\"]))/2:.2f}' for n,a,b in d['SCN']))")
rm -rf "$B/shots" "$B"/shots_p*; read -r -a A <<< "$TS"; N=${#A[@]}; J=1; [ "$N" -gt 8 ] && J=3
MS='/мс\/кадр/{ms=$2+0; if(ms>max)max=ms; s+=ms; n++} !/мс\/кадр/{print} END{if(n) printf "мс/кадр: средн %d, макс %d\n", s/n, max}'
if [ "$J" = 1 ]; then
  node tools/dbg.cjs "$B/film" $TS > "$B/dbg.log" 2>&1 & DBG=$!
  node tools/shot.cjs "$B/film" "$B/shots" $TS | awk "$MS"; wait $DBG || true; tail -2 "$B/dbg.log"
else                                                                  # кадр рисует и ловит ошибки сам shot.cjs — отдельный прогон dbg не нужен
  P=(); for j in 0 1 2; do PT=(); for ((i = j; i < N; i += 3)); do PT+=("${A[$i]}"); done; node tools/shot.cjs "$B/film" "$B/shots_p$j" "${PT[@]}" > "$B/shots_p$j.log" 2>&1 & P+=($!); done
  ERR=0; for p in "${P[@]}"; do wait "$p" || ERR=1; done; cat "$B"/shots_p*.log | awk "$MS" | grep -v "^ok:" || true
  mkdir -p "$B/shots"; mv "$B"/shots_p*/t*.png "$B/shots/"; rm -rf "$B"/shots_p?; python3 - "$B/shots" "${A[@]}" <<'P'
import sys; from pathlib import Path; from PIL import Image, ImageDraw, ImageFont
d = Path(sys.argv[1]); F = [(t, d / f't{float(t):.2f}.png') for t in sys.argv[2:]]; F = [(t, p) for t, p in F if p.exists()]
I = [Image.open(p).convert('RGB') for _, p in F]; land = I[0].width > I[0].height; w = 480 if land else 360; h = round(w * I[0].height / I[0].width); S = Image.new('RGB', (w * 4, h * -(-len(F) // 4)))
f = ImageFont.load_default(22)
for i, (im, (t, _)) in enumerate(zip(I, F)):
    q = im.resize((w, h)); g = ImageDraw.Draw(q); g.rectangle((0, h - 26, 74, h), fill=(0, 0, 0)); g.text((4, h - 26), t, font=f, fill=(255, 240, 0)); S.paste(q, (i % 4 * w, i // 4 * h))
S.save(d / 'sheet.jpg', quality=88); print(f'{len(F)} кадров → {d}/sheet.jpg')
P
  [ "$ERR" = 0 ] && echo "ok: без ошибок" || { echo "ЕСТЬ ОШИБКИ:"; grep -h ERR "$B"/shots_p*.log | head; }
fi
