#!/usr/bin/env python3
"""Картинка через xAI (Grok Imagine 2.0; ключ XAI_API_KEY в окружении, не печатать).
  python3 tools/xai_image.py <out.jpg> <prompt.txt> [референс.png …до 5] [--res 1k|2k] [--q low|medium] [--n 1]
Цена за картинку: medium 1k $0.06, 2k $0.08. Порядок референсов = image 1, image 2 в промпте. Гайд: docs.x.ai → Image prompting guide (сначала предмет, потом свет, цвет, кадр)."""
import argparse, base64, io, json, os, sys, urllib.request, urllib.error
from pathlib import Path
from PIL import Image
a = argparse.ArgumentParser(description=__doc__); a.add_argument('out'); a.add_argument('prompt'); a.add_argument('refs', nargs='*'); a.add_argument('--res', default='2k'); a.add_argument('--q', default='medium'); a.add_argument('--n', type=int, default=1); a.add_argument('--ar', default='16:9'); a = a.parse_args()
def uri(p):
    im = Image.open(p).convert('RGB'); im.thumbnail((1600, 1600)); b = io.BytesIO(); im.save(b, 'JPEG', quality=93); return {'type': 'image_url', 'url': 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode()}
d = {'model': 'grok-imagine-image-2.0', 'prompt': Path(a.prompt).read_text().strip(), 'aspect_ratio': a.ar, 'resolution': a.res, 'quality': a.q, 'n': a.n, 'response_format': 'b64_json'}
if a.refs: r = [uri(p) for p in a.refs]; d.update({'image': r[0]} if len(r) == 1 else {'images': r})
q = urllib.request.Request('https://api.x.ai/v1/images/' + ('edits' if a.refs else 'generations'), json.dumps(d).encode(), {'Content-Type': 'application/json', 'Authorization': 'Bearer ' + os.environ['XAI_API_KEY'], 'User-Agent': 'curl/8'})
try: j = json.load(urllib.request.urlopen(q, timeout=240))
except urllib.error.HTTPError as e: sys.exit(f'{e.code} {e.read().decode()[:500]}')
for i, x in enumerate(j['data']):
    p = Path(a.out); p = p if i == 0 else p.with_stem(f'{p.stem}_{i + 1}'); im = Image.open(io.BytesIO(base64.b64decode(x['b64_json']))).convert('RGB'); im.save(p, quality=95); print(p, im.size)
print('usage:', j.get('usage'))
