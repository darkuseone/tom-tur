# python3 tools/cover_txt3.py <картинка> <out.jpg> "<строка 1>" "<строка 2>" [цвет панели] — обложка длинного ролика v3 (L02): объект слева
# вверху, лицо Тома справа, внизу слева цветная панель с двумя строками во всю её ширину. Рядом кладёт превью 168×94 для проверки.
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from pathlib import Path
src, out, a, b = sys.argv[1:5]; col = sys.argv[5] if len(sys.argv) > 5 else '#c81e14'
F = str(Path(__file__).resolve().parent.parent / 'assets/fonts/Oswald600.ttf')
im = Image.open(src).convert('RGB').resize((1280, 720), Image.LANCZOS)
y0, w0 = 386, 655
sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).polygon([(0, y0 + 10), (w0 + 10, y0 - 14), (w0 - 32, 720), (0, 720)], fill=(30, 8, 0, 170)); sh = sh.filter(ImageFilter.GaussianBlur(9)); im.paste(sh, (0, 0), sh)
d = ImageDraw.Draw(im); d.polygon([(0, y0), (w0, y0 - 24), (w0 - 42, 720), (0, 720)], fill=col); d.line([(0, y0), (w0, y0 - 24), (w0 - 42, 720)], fill='#140606', width=7)
def fit(s, w, h):
    lo, hi = 30, 500
    while hi - lo > 1:
        m = (lo + hi) // 2; q = d.textbbox((0, 0), s, font=ImageFont.truetype(F, m), stroke_width=8)
        lo, hi = (m, hi) if q[2] - q[0] <= w and q[3] - q[1] <= h else (lo, m)
    return ImageFont.truetype(F, lo)
def put(s, x, y, w, h, c):
    f = fit(s, w, h); q = d.textbbox((0, 0), s, font=f, stroke_width=8); X = x + (w - (q[2] - q[0])) // 2 - q[0]; Y = y + (h - (q[3] - q[1])) // 2 - q[1]
    d.text((X + 6, Y + 8), s, font=f, fill='#140606', stroke_width=8, stroke_fill='#140606'); d.text((X, Y), s, font=f, fill=c, stroke_width=8, stroke_fill='#140606')
put(a, 14, y0 + 6, 590, 150, '#ffffff'); put(b, 14, y0 + 162, 590, 162, '#ffe02a')
im.save(out, quality=93); im.resize((168, 94), Image.LANCZOS).save(str(out).replace('.jpg', '_168.png'))
