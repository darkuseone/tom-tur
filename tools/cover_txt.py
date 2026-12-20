# python3 tools/cover_txt.py <картинка> <out.jpg> [плашка] — текст обложки длинного ролика (16:9)
# Текст обложки поверх картинки 1280×720: «РУХНУЛА / ЗА 8 ДНЕЙ?» + плашка «РОССИЙСКАЯ ИМПЕРИЯ»
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
src, out = sys.argv[1], sys.argv[2]; F = str(__import__('pathlib').Path(__file__).resolve().parent.parent / 'assets/fonts/Oswald600.ttf')
im = Image.open(src).convert('RGB').resize((1280, 720), Image.LANCZOS)
# затемнение слева-сверху под текст
g = Image.new('L', (1280, 720), 0); gd = ImageDraw.Draw(g)
for y in range(720):
    for x0 in range(0, 820, 20):
        a = max(0, 1 - x0 / 820) * max(0, 1 - y / 330); gd.rectangle([x0, y, x0 + 20, y], fill=int(150 * a))
g = g.filter(ImageFilter.GaussianBlur(30)); im = Image.composite(Image.new('RGB', im.size, (8, 6, 14)), im, g)
d = ImageDraw.Draw(im)
def txt(xy, s, size, fill, stroke=9, sh=True):
    f = ImageFont.truetype(F, size)
    if sh:
        sl = Image.new('RGBA', im.size, (0, 0, 0, 0)); sd = ImageDraw.Draw(sl)
        sd.text((xy[0] + 6, xy[1] + 8), s, font=f, fill=(0, 0, 0, 200), stroke_width=stroke, stroke_fill=(0, 0, 0, 200))
        im.paste(sl.filter(ImageFilter.GaussianBlur(5)), (0, 0), sl.filter(ImageFilter.GaussianBlur(5)))
    d.text(xy, s, font=f, fill=fill, stroke_width=stroke, stroke_fill=(12, 8, 10)); return d.textbbox(xy, s, font=f, stroke_width=stroke)
b1 = txt((34, -6), 'РУХНУЛА', 150, (255, 248, 235))
f2 = ImageFont.truetype(F, 150); x = 34
for part, col in (('ЗА ', (255, 210, 63)), ('8', (255, 62, 48)), (' ДНЕЙ?', (255, 210, 63))):
    bb = txt((x, 140), part, 150 if part != '8' else 172, col) if part != '8' else txt((x, 124), part, 172, col)
    x = bb[2] - 9 + (4 if part == '8' else 0)
# плашка снизу слева
f3 = ImageFont.truetype(F, 46); s3 = sys.argv[3] if len(sys.argv) > 3 else 'РОССИЙСКАЯ ИМПЕРИЯ · 1721–1917'; tb = d.textbbox((0, 0), s3, font=f3)
w3, h3 = tb[2] - tb[0], tb[3] - tb[1]; X, Y = 34, 628
d.rounded_rectangle([X - 4, Y - 14, X + w3 + 32, Y + h3 + 22], 10, fill=(150, 18, 22), outline=(255, 210, 63), width=4)
d.text((X + 14, Y - 6 - tb[1] + 6), s3, font=f3, fill=(255, 248, 235))
im.save(out, quality=93); print(out, b1, x)
