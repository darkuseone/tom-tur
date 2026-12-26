"""Текст поверх картинки-обложки (Grok рисует без букв): python3 tools/cover_text.py <src.jpg> <out.png> --size 1080x1920 --shift 120 --line "МЛАДШЕ,70,330,200,#ffffff" --line "МЫШИ?!,70,500,200,#ffe04a" [--badge "ВАТИКАН,70,1560,64"]
Строка: текст, x левого края (c — по центру), y центра, кегль, цвет. shift — опустить картинку и дотянуть однотонный верх. Рядом пишет <out>_mini.jpg 168 px — проверка «читается ли в ленте»."""
import argparse
from PIL import Image, ImageDraw, ImageFont
a = argparse.ArgumentParser(); a.add_argument('src'); a.add_argument('out'); a.add_argument('--size', default='1080x1920'); a.add_argument('--shift', type=int, default=0); a.add_argument('--line', action='append', default=[]); a.add_argument('--badge'); a.add_argument('--rot', type=float, default=2.0); a = a.parse_args()
W, H = map(int, a.size.split('x')); im = Image.open(a.src).convert('RGB'); k = max(W / im.width, H / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); im = im.crop(((im.width - W) // 2, (im.height - H) // 2, (im.width - W) // 2 + W, (im.height - H) // 2 + H))
if a.shift: o = Image.new('RGB', (W, H)); o.paste(im.crop((0, 0, W, 40)).resize((W, a.shift + 40)), (0, 0)); o.paste(im, (0, a.shift)); im = o
import glob; FN = next(f for f in glob.glob('assets/fonts/*') if 'swald' in f)
def font(z):
    f = ImageFont.truetype(FN, z)
    try: f.set_variation_by_axes([700])
    except Exception: pass
    return f
for s in a.line:
    t, x, y, z, c = s.rsplit(',', 4); f = font(int(z)); w = int(f.getlength(t)); pad = 60; L = Image.new('RGBA', (w + pad * 2, int(z) * 2)); d = ImageDraw.Draw(L); m = (L.width // 2, L.height // 2); sw = max(8, int(z) // 11)
    d.text((m[0] + sw // 2, m[1] + sw), t, font=f, fill=(20, 10, 6, 150), anchor='mm', stroke_width=sw, stroke_fill=(20, 10, 6, 150)); d.text(m, t, font=f, fill=c, anchor='mm', stroke_width=sw, stroke_fill='#160c08'); L = L.rotate(a.rot, Image.BICUBIC, expand=True)
    X = (W - L.width) // 2 if x == 'c' else int(x) - pad; im.paste(L, (X, int(y) - L.height // 2), L)
if a.badge: t, x, y, z = a.badge.rsplit(',', 3); f = font(int(z)); w = f.getlength(t); d = ImageDraw.Draw(im); X = (W - w) / 2 if x == 'c' else int(x) + 30; Y = int(y); d.rectangle((X - 34, Y - int(z) * .78, X + w + 34, Y + int(z) * .78), fill='#160c08', outline='#ffc83a', width=6); d.text((X + w / 2, Y), t, font=f, fill='#fff2d0', anchor='mm')
im.save(a.out); r = 168 / max(W, H) if W > H else 168 / W; im.resize((round(W * r), round(H * r)), Image.LANCZOS).save(a.out.rsplit('.', 1)[0] + '_mini.jpg', quality=88); print(a.out, im.size)
