# Строки на обложку длинного: python3 tools/cover_lines.py <картинка> <out.jpg> [--gamma 1.2] "ТЕКСТ|x|y|w|h|#цвет" …  (координаты 1280×720; текст вписывается в рамку; рядом превью 168×94)
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter
a = sys.argv[1:]; g = 1.0
if '--gamma' in a: i = a.index('--gamma'); g = float(a[i + 1]); del a[i:i + 2]
F = str(Path(__file__).resolve().parent.parent / 'assets/fonts/Oswald600.ttf')
im = Image.open(a[0]).convert('RGB').resize((1280, 720), Image.LANCZOS)
if g != 1: im = im.point(lambda v: round(255 * (v / 255) ** (1 / g)))
for q in a[2:]:
    s, x, y, w, h, c = q.split('|'); x, y, w, h = map(int, (x, y, w, h)); m = 20
    d = ImageDraw.Draw(im); box = lambda m: d.textbbox((0, 0), s, font=ImageFont.truetype(F, m), stroke_width=max(5, m // 16))
    while (b := box(m + 2))[2] - b[0] <= w and b[3] - b[1] <= h: m += 2
    b = box(m); sw = max(5, m // 16); f = ImageFont.truetype(F, m); X = x + (w - b[2] + b[0]) // 2 - b[0]; Y = y + (h - b[3] + b[1]) // 2 - b[1]
    sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).text((X + m // 24, Y + m // 16), s, font=f, fill=(25, 5, 0, 190), stroke_width=sw, stroke_fill=(25, 5, 0, 190)); sh = sh.filter(ImageFilter.GaussianBlur(5)); im.paste(sh, (0, 0), sh)
    ImageDraw.Draw(im).text((X, Y), s, font=f, fill=c, stroke_width=sw, stroke_fill='#160503')
im.save(a[1], quality=93); im.resize((168, 94), Image.LANCZOS).save(a[1].replace('.jpg', '_168.png'))
