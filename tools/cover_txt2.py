# python3 tools/cover_txt2.py <картинка> <out.jpg> — обложка длинного ролика v2 (21.12.2026): светлая, ОДИН объект, огромный текст «8 ДНЕЙ».
# Урок L01: v1 (тёмная, много деталей, мелкая плашка) дала CTR 0,7 % — текст и объект должны читаться в превью 168×94.
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from pathlib import Path
src, out = sys.argv[1], sys.argv[2]; F = str(Path(__file__).resolve().parent.parent / 'assets/fonts/Oswald600.ttf')
im = Image.open(src).convert('RGB').resize((1280, 720), Image.LANCZOS)
# лёгкая подкраска низа слева, чтобы текст «сидел»
g = Image.new('L', (1280, 720), 0); gd = ImageDraw.Draw(g)
for y in range(720): gd.line([(0, y), (860, y)], fill=int(120 * max(0, (y - 330) / 390)))
g = g.filter(ImageFilter.GaussianBlur(40)); im = Image.composite(Image.new('RGB', im.size, (40, 4, 8)), im, g)
d = ImageDraw.Draw(im)
def txt(xy, s, size, fill, stroke=12, rot=0):
    f = ImageFont.truetype(F, size); bb = d.textbbox((0, 0), s, font=f, stroke_width=stroke); w, h = bb[2] - bb[0] + 60, bb[3] - bb[1] + 60
    layer = Image.new('RGBA', (w, h), (0, 0, 0, 0)); ld = ImageDraw.Draw(layer)
    ld.text((30 - bb[0] + 8, 30 - bb[1] + 10), s, font=f, fill=(0, 0, 0, 230), stroke_width=stroke + 2, stroke_fill=(0, 0, 0, 230)); layer = layer.filter(ImageFilter.GaussianBlur(4))
    ld = ImageDraw.Draw(layer); ld.text((30 - bb[0], 30 - bb[1]), s, font=f, fill=fill, stroke_width=stroke, stroke_fill=(14, 6, 6))
    if rot: layer = layer.rotate(rot, expand=True, resample=Image.BICUBIC)
    im.paste(layer, (xy[0], xy[1]), layer); return layer.size
def fit(s, w, stroke):   # размер шрифта, при котором надпись занимает ширину w
    lo, hi = 40, 700
    while hi - lo > 2:
        m = (lo + hi) // 2; bb = d.textbbox((0, 0), s, font=ImageFont.truetype(F, m), stroke_width=stroke)
        lo, hi = (m, hi) if bb[2] - bb[0] <= w else (lo, m)
    return lo
W0 = 585   # ширина левой зоны: правее лицо Тома
a = fit('8 ДНЕЙ', W0, 14); fa = ImageFont.truetype(F, a); w8 = int(d.textlength('8 ', font=fa))
txt((16, 262), '8', a, (255, 218, 30), 14); txt((16 + w8, 262), 'ДНЕЙ', a, (255, 255, 255), 14)   # «8» жёлтая, «ДНЕЙ» белые
b = fit('И ИМПЕРИИ НЕТ', W0 - 20, 8); txt((24, 262 + int(a * 1.18)), 'И ИМПЕРИИ НЕТ', b, (255, 224, 40), 8)
im.save(out, quality=93); print(out, a, b)
